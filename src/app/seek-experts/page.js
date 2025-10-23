import SideBar from "../components/SideBar";
import SearchInput from "../components/SearchInput";
import SearchResults from "../components/SearchResults";

export default function searchExperts() {
    return (
        <div className="" >
            <SideBar />
            <div className="p-7 flex flex-col items-center justify-center" >
                <SearchInput/>
                <h1 className="mt-5 text-xl md:text-3xl font-bold">Busque por especialistas de diversos setores que possam ajudar na sua evolução</h1>
                <img className="w-full md:w-2/5 " src="images/People search-rafiki.svg" />
                <SearchResults />
            </div>
        </div>
    )
}