import { FiSearch } from "react-icons/fi";

const Search = () => {
    return (
        <div className="search bg-gray-200 w-[600px] h-[50px] rounded-md relative">
            <input 
                type="text"
                placeholder="Procure algum produto aqui..."
                className="w-full h-full outline-none border-0 p-4"
            />
            <button className="flex items-center justify-center w-10 h-10 rounded-full absolute top-[5px] right-3 z-50 cursor-pointer hover:bg-gray-300 transition-all">
                <FiSearch size={20} />
            </button>
        </div>
    )
}

export default Search;