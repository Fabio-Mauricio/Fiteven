import { PrismaClient } from "@/generated/prisma";
import bcrypt from "bcryptjs";
import formidable from "formidable";
import fs from "fs";
import path, { parse } from "path";

const prisma = new PrismaClient();

export const config = {
  api: {
    bodyParser: false, 
    sizeLimit: "50mb",
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const form = formidable({
    multiples: false,
    uploadDir: path.join(process.cwd(), "public/uploads"),
    keepExtensions: true,
  });


  if (!fs.existsSync(path.join(process.cwd(), "public/uploads"))) {
    fs.mkdirSync(path.join(process.cwd(), "public/uploads"), { recursive: true });
  }

 
  form.parse(req, async (err, fields, files) => {
  if (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao processar upload" });
  }

  try {
    const { name, email, password, phone, cep, state, city, experiences } = fields;
    const specialities = JSON.parse(fields.specialities)

    const cleanEmail = Array.isArray(email) ? email[0] : email
    const cleanName = Array.isArray(name) ? name[0] : name
    const cleanPassword = Array.isArray(password) ? password[0] : password
    const cleanPhone = Array.isArray(phone) ? phone[0] : phone
    const cleanCep = Array.isArray(cep) ? cep[0] : cep
    const cleanState = Array.isArray(state) ? state[0] : state
    const cleanCity = Array.isArray(city) ? city[0] : city

        
     const fileData = files.file ? (Array.isArray(files.file) ? files.file[0] : files.file) : null;
const imageUrl = fileData ? `/uploads/${fileData.newFilename}` : null;


    const existingExpert = await prisma.expert.findUnique({ where: { email: cleanEmail } });
    if (existingExpert) {
      return res.status(400).json({ error: "Email já cadastrado." });
    }

    const hashedPassword = await bcrypt.hash(cleanPassword, 10);
    console.log("RAW fields.specialities:", fields.specialities);

    const newExpert = await prisma.expert.create({
      data: { 
        name: cleanName, 
        email: cleanEmail, 
        password: hashedPassword, 
        phone: cleanPhone, 
        city: cleanCity, 
        state: cleanState, 
        zipCode: cleanCep, 
        imageUrl,
        specialities: {
          connect: specialities.map(id => ({id})) 
        }
      },
      include: {
        specialities: true
      }
    });

    console.log(newExpert.specialities)

    const parsedExperiences = experiences
    ? JSON.parse(Array.isArray(experiences) ? experiences[0]: experiences)
    : []

    for (const exp of parsedExperiences) {
      await prisma.experiences.create({
        data: {
          category: exp.name,
          experienceDescription: exp.description,
          expertId: newExpert.id
        }
      })
    }

    return res.status(201).json({
      message: "Usuário cadastrado com sucesso!",
      expert: newExpert,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Erro ao cadastrar usuário" });
  }
});

}
