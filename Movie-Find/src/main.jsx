import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MovieSearch from "./components/SearchBar";
import NavBar from "./components/NavBar";
import MoviePage from "./Movies";



createRoot(document.getElementById("root")).render(
  <StrictMode>
   <MoviePage/>
  </StrictMode>
);
