import { getShowWithEpisodes, getCast } from "./api.js";
import { escapeHtml, setStatus } from "./ui.js";

const detail = document.getElementById("showDetail");
const castEl = document.getElementById("cast");
const episodesEl = document.getElementById("episodes");
const status = document.getElementById("status");

const id = new URLSearchParams(location.search).get("id");

async function load(){
  setStatus(status,"Cargando...");
  try{
    const [show, cast] = await Promise.all([
      getShowWithEpisodes(id),
      getCast(id)
    ]);

    detail.innerHTML = `
      <div class="detail__header">
        <img class="detail__img" src="${show.image?.medium}">
        <div>
          <h1 class="detail__title">${escapeHtml(show.name)}</h1>
          <p class="detail__meta">⭐ ${show.rating?.average ?? "N/A"} · ${show.language}</p>
          <a class="detail__cta" href="${show.url}" target="_blank">Sitio oficial</a>
        </div>
      </div>
      <div class="detail__summary">${show.summary || ""}</div>
    `;

    cast.slice(0,10).forEach(c=>{
      const img = c.person.image?.medium || "https://via.placeholder.com/300";
      castEl.innerHTML += `
        <article class="card card--mini">
          <img class="card__img" src="${img}">
          <div class="card__body">
            <h3 class="card__title">${escapeHtml(c.person.name)}</h3>
            <p class="card__meta">${escapeHtml(c.character.name)}</p>
          </div>
        </article>`;
    });

    show._embedded.episodes.slice(0,20).forEach(ep=>{
      episodesEl.innerHTML += `
        <li class="episodes__item">
          <span class="episodes__code">S${ep.season}E${ep.number}</span>
          <span>${escapeHtml(ep.name)}</span>
          <span class="episodes__date">${ep.airdate}</span>
        </li>`;
    });

    setStatus(status,"");
  }catch{
    setStatus(status,"Error cargando información");
  }
}

load();
