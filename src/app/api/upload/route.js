import { writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const formData = await req.formData()
        const file = formData.get('file')

        if(!file) {
            return NextResponse.json({ error: "Nenhum arquivo enviado" }, { status: 400 });
        }

        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        const filename = `${Date.now()}-${file.name}`;
        const filepath = path.join(process.cwd(), "public", "uploads", filename);

        await writeFile(filepath, buffer)

        const imageUrl = `/uploads/${filename}`;

        return NextResponse.json({message: "upload concluído ", imageUrl})
    } catch (error) {
    console.error("Erro no upload:", error);
    return NextResponse.json({ error: "Falha no upload" }, { status: 500 });
  }
}