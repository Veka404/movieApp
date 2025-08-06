import { IoSearch } from "react-icons/io5";

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="w-full bg-light-100/5 px-4 py-3 rounded-lg mt-5 max-w-3xl mx-auto">
      <div className="relative flex items-center">
        <IoSearch className="text-white text-3xl absolute left-2" />
        <input
          type="text"
          className="w-full bg-transparent py-2 sm:pr-10 pl-10 text-base text-gray-200 placeholder-light-200 outline-hidden ml-2"
          placeholder="Search through thousands of movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
