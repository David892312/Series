export function setStatus(el,msg=""){ el.textContent = msg }

export function escapeHtml(str=""){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;");
}

export function createShowCard(show){
  const img = show.image?.medium || "https://via.placeholder.com/300x420?text=No+Image";
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <a href="show.html?id=${show.id}">
      <img class="card__img" src="${img}">
      <div class="card__body">
        <h3 class="card__title">${escapeHtml(show.name)}</h3>
        <p class="card__meta">⭐ ${show.rating?.average ?? "N/A"} · ${show.language}</p>
      </div>
    </a>`;
  return card;
}
