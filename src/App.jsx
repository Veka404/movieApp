import { RxAvatar } from "react-icons/rx";
import Search from "./components/Search";
import { useState } from "react";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main className="min-h-screen relative bg-primary">
      <div className="bg-hero-pattern w-full h-screen bg-center bg-cover absolute z-0">
        <div className="fixed top-0 left-0 w-full bg-blue-950 text-white z-50">
          <div className="flex max-w-[90%] mx-auto justify-between items-center h-16">
            <div>
              <p className="text-3xl font-bold">movieApp</p>
            </div>
            <div className="flex items-center gap-2 bg-cyan-900 rounded-3xl px-2 py-1 min-w-[10%] justify-end cursor-pointer">
              <p className="text-xl font-bold">name</p>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-5xl font-bold">
                <RxAvatar />
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <img
            src="/src/assets/images/hero.png"
            alt="Hero Banner"
            className="w-full max-w-lg h-auto object-contain mx-auto drop-shadow-md"
          />
          <h1 className="mx-auto max-w-4xl text-center font-bold leading-tight tracking-[-1%] text-white sm:text-[64px] sm:leading-[76px]">
            Find{" "}
            <span className="bg-gradient-to-r from-[#D6C7FF] to-[#AB8BFF] bg-clip-text text-transparent">
              Movies
            </span>{" "}
            You'll Enjoy Without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        
      </div>
    </main>
  );
};

export default App;
