export default function SearchResults(){
    return (
        <div className="w-full" >   
            <h1 className="text-3xl font-bold text-center mb-2 " >Personal Trainer</h1>
            <hr></hr>
            <div className="flex flex-col md:flex-row mt-9 md:gap-40" > 
                <form className=" sticky fixed top-5 left-5 w-full md:w-1/5 flex flex-col gap-5 p-5 bg-fitness/80 backdrop-blur-md shadow-2xl rounded-xl font-bold transition-transform duration-500 transform translate-y-0 h-fit" >
                    <h1 className="text-4xl uppercase font-bold text-center mb-2">Filtro</h1>
                    <h1>Valor por hora:</h1>
                    <div className="flex gap-5" >
                        <input
                        className="border-1 bg-fitness/60 rounded-lg w-20 p-1"
                        placeholder="Min:"
                        />
                        <input
                        className="border-1 bg-fitness/60 rounded-lg w-20 p-1"
                        placeholder="Max:"
                        />
                    </div>
                 
                        <label htmlFor="local" > Localidade</label>
                        <input
                        className="border-1 bg-fitness/60 rounded-lg p-1"
                        placeholder="Localidade"
                        name="local"
                        />
                        <label htmlFor="distancia" > Distância</label>
                        <input
                        className="border-1 bg-fitness/60 rounded-lg p-1"
                        placeholder="Distância de Mim"
                        name="distancia"
                        />
             
                </form>
            <div className="flex flex-wrap gap-20" >
                    <div className="flex flex-col shadow-xl w-full md:w-102 h-auto justify-center items-center gap-5 p-2 relative flex flex-col my-6 
            shadow-3xl
            rounded-xl          
            p-6
            backdrop-blur-md     
            border-3 border-white/20
            mt-4
            md:mt-1" >
                    <img className="w-80 rounded-lg " src="images/pacholok.jpeg"  />
                    <p className="mr-auto text-xl font-bold " >Pacholok</p>
                    <p>Avaliações: 5.0 (5.0/5.0)</p>
                    <p>Anos de carreira como fisiculturista, fiz o Ramon Dino levar o Mr. Olympia para o Brasil.</p>
                    <div className="flex gap-5 mr-auto flex-wrap " >
                        <p className="bg-emerald-400 rounded-full p-2" >Personal</p>
                        <p className="bg-emerald-400 rounded-full p-2" >Preparador físico</p>
                        
                    </div>
                    <button className="bg-fitness p-3 rounded-lg w-3/5" > Ver Perfil </button>
                </div>
                <div className="flex flex-col shadow-xl w-full md:w-102 h-auto justify-center items-center gap-5 p-2 relative flex flex-col my-6 
            shadow-3xl
            rounded-xl          
            p-6
            backdrop-blur-md     
            border-3 border-white/20
            mt-4
            md:mt-1" >
                    <img className="w-80 rounded-lg " src="images/pacholok.jpeg"  />
                    <p className="mr-auto text-xl font-bold " >Pacholok</p>
                    <p>Avaliações: 5.0 (5.0/5.0)</p>
                    <p>Anos de carreira como fisiculturista, fiz o Ramon Dino levar o Mr. Olympia para o Brasil.</p>
                    <div className="flex gap-5 mr-auto flex-wrap " >
                        <p className="bg-emerald-400 rounded-full p-2" >Personal</p>
                        <p className="bg-emerald-400 rounded-full p-2" >Preparador físico</p>
                        
                    </div>
                    <button className="bg-fitness p-3 rounded-lg w-3/5" > Ver Perfil </button>
                </div>
                <div className="flex flex-col shadow-xl w-full md:w-102 h-auto justify-center items-center gap-5 p-2 relative flex flex-col my-6 
            shadow-3xl
            rounded-xl          
            p-6
            backdrop-blur-md     
            border-3 border-white/20
            mt-4
            md:mt-1" >
                    <img className="w-80 rounded-lg " src="images/pacholok.jpeg"  />
                    <p className="mr-auto text-xl font-bold " >Pacholok</p>
                    <p>Avaliações: 5.0 (5.0/5.0)</p>
                    <p>Anos de carreira como fisiculturista, fiz o Ramon Dino levar o Mr. Olympia para o Brasil.</p>
                    <div className="flex gap-5 mr-auto flex-wrap " >
                        <p className="bg-emerald-400 rounded-full p-2" >Personal</p>
                        <p className="bg-emerald-400 rounded-full p-2" >Preparador físico</p>
                        
                    </div>
                    <button className="bg-fitness p-3 rounded-lg w-3/5" > Ver Perfil </button>
                </div>
                  <div className="flex flex-col shadow-xl w-full md:w-102 h-auto justify-center items-center gap-5 p-2 relative flex flex-col my-6 
            shadow-3xl
            rounded-xl          
            p-6
            backdrop-blur-md     
            border-3 border-white/20
            mt-4
            md:mt-1" >
                    <img className="w-80 rounded-lg " src="images/pacholok.jpeg"  />
                    <p className="mr-auto text-xl font-bold " >Pacholok</p>
                    <p>Avaliações: 5.0 (5.0/5.0)</p>
                    <p>Anos de carreira como fisiculturista, fiz o Ramon Dino levar o Mr. Olympia para o Brasil.</p>
                    <div className="flex gap-5 mr-auto flex-wrap " >
                        <p className="bg-emerald-400 rounded-full p-2" >Personal</p>
                        <p className="bg-emerald-400 rounded-full p-2" >Preparador físico</p>
                        
                    </div>
                    <button className="bg-fitness p-3 rounded-lg w-3/5" > Ver Perfil </button>
                </div>
                  <div className="flex flex-col shadow-xl w-full md:w-102 h-auto justify-center items-center gap-5 p-2 relative flex flex-col my-6 
            shadow-3xl
            rounded-xl          
            p-6
            backdrop-blur-md     
            border-3 border-white/20
            mt-4
            md:mt-1" >
                    <img className="w-80 rounded-lg " src="images/pacholok.jpeg"  />
                    <p className="mr-auto text-xl font-bold " >Pacholok</p>
                    <p>Avaliações: 5.0 (5.0/5.0)</p>
                    <p>Anos de carreira como fisiculturista, fiz o Ramon Dino levar o Mr. Olympia para o Brasil.</p>
                    <div className="flex gap-5 mr-auto flex-wrap " >
                        <p className="bg-emerald-400 rounded-full p-2" >Personal</p>
                        <p className="bg-emerald-400 rounded-full p-2" >Preparador físico</p>
                        
                    </div>
                    <button className="bg-fitness p-3 rounded-lg w-3/5" > Ver Perfil </button>
                </div>  
            </div>
            
            </div>
        </div>
    )
}