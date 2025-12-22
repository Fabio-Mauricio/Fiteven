export default async function handler(req, res) {
    
    if (req.method !== "POST") {
        return res.status(405).json({message: "Método não permitido"})
    }
        
    res.setHeader(
        "Set-Cookie",
         `token=; HttpOnly; Secure; Path=/; Max-Age=0; SameSite=Strict`
    )

    return res.status(200).json({
        message: "Logout feito com sucesso!"
    })
}   