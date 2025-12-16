import { searchShows } from "./api.js";
import { createShowCard, setStatus } from "./ui.js";

const form = document.getElementById("searchForm");
const input = document.getElementById("query");
const results = document.getElementById("results");
const status = document.getElementById("status");

form.addEventListener("submit", async e=>{
  e.preventDefault();
  results.innerHTML="";
  setStatus(status,"Buscando...");
  try{
    const data = await searchShows(input.value);
    if(!data.length){
      setStatus(status,"Sin resultados");
      return;
    }
    data.forEach(item=>results.appendChild(createShowCard(item.show)));
    setStatus(status,`${data.length} resultados`);
  }catch{
    setStatus(status,"Error al consultar la API");
  }
});
