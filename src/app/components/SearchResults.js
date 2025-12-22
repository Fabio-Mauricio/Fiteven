import Link from "next/link"

export default function SearchResults({ status, data, category }) {
    return (
        <div className={`w-full flex flex-col ${status}`} >
            <div className="flex flex-col md:flex-col  mt-10 md:gap-40 p-5" >
          
                <div className="flex items-center justify-center flex-wrap gap-20" >
                    {data && data.length > 0 ? (   
                          data.map((exp) => {
                            const ratings = exp.ratings || []

                            const media = 
                            ratings.length > 0
                            ? ratings.reduce((soma, r) => soma + r.rating, 0) / ratings.length
                            : null
                            return (
                            <div key={exp.id} className="flex flex-col gap-4 items-center">
                                <img className="w-80 bg-slate-400/30 rounded-lg flex flex-col items-center"
                                    src={
                                        exp.imageUrl && exp.imageUrl.trim() !== "" && exp.imageUrl !== "null" && exp.imageUrl !== "undefined" && exp.imageUrl !== "/uploads/undefined"
                                            ? (exp.imageUrl.startsWith("/uploads/")
                                                ? exp.imageUrl
                                                : `/uploads/${exp.imageUrl}`)
                                            : "/images/default.jpg"
                                    }
                                    alt={exp.name || "Especialista"}
                                />
                                <p className="mr-auto text-xl font-bold " >{exp.name}</p>
                                <p>Avaliações: {media ? media.toFixed(1)+"/5" : "Sem avaliações"}</p>
                                <div className="flex gap-5 mr-auto flex-wrap " >
                                    {exp.specialities.map((spec) => (
                                        <p key={spec.id} className="bg-emerald-400 rounded-full p-2" >{spec.name}</p>
                                    ))}
                                </div>
                                <Link href={{ pathname: 'profile-expert', query: { id: exp.id, fromLink: "true" } }} className="bg-fitness flex items-center justify-center text-center p-3 rounded-lg w-3/5" > Ver Perfil </Link>
                            </div>
                            )
})
                    ) : (
                       
                       <div className="flex flex-col justify-center items-center font-bold text-lg p-5 w-full" >
                            <h1>Não encontramos um profissional com o nome e especialidade pesquisados</h1>
                            <img src="images/question.svg" className="w-60" alt="Resultados não encontrados" />
                        </div>
                    )}
                    

                </div>
            </div>
        </div>
    )
}