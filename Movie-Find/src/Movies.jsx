import React from "react";
import NavBar from "./components/NavBar";
import MovieSearch from "./components/SearchBar";
import Footer from "./components/Footer";


function MoviePage () {
    return (
        <>
        <div className="min-h-screen bg-figmaBg border-b border-white/10">
   <NavBar/>
   <MovieSearch/>
   <Footer/>
   </div>
   </>

      );
}

export default MoviePage ;