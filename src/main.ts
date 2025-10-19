import { series } from "./data.js";
import { Serie } from "./Serie.js";

function renderSeriesTable(seriesData: Serie[]): void {
  const tbody = document.getElementById("series-tbody") as HTMLElement;
  tbody.innerHTML = "";

  seriesData.forEach((s: Serie) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <th scope="row">${s.id}</th>
      <td><button class="btn btn-link p-0 series-link" data-id="${s.id}">${s.name}</button></td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>
    `;
    tbody.appendChild(tr);
  });
}

function getAverageSeasons(seriesData: Serie[]): number {
  const total = seriesData.reduce((acc, s) => acc + s.seasons, 0);
  return seriesData.length
    ? Math.round((total / seriesData.length) * 100) / 100
    : 0;
}

function renderAverage(seriesData: Serie[]): void {
  const avg = getAverageSeasons(seriesData);
  const avgContainer = document.getElementById("avg-container") as HTMLElement;
  avgContainer.textContent = `Seasons average: ${avg}`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderSeriesTable(series);
  renderAverage(series);
  setupDetailsInteraction(series);
});

function setupDetailsInteraction(seriesData: Serie[]): void {
  const tbody = document.getElementById("series-tbody");
  const detail = document.getElementById("series-detail") as HTMLElement;
  if (!tbody || !detail) return;

  tbody.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const btn = target.closest(".series-link") as HTMLElement | null;
    if (!btn) return;
    const id = Number(btn.getAttribute("data-id"));
    const s = seriesData.find((x) => x.id === id);
    if (!s) return;
    renderSeriesDetail(s, detail);
  });
}

function renderSeriesDetail(s: Serie, container: HTMLElement): void {
  container.innerHTML = `
    <div class="card">
      <img src="${s.poster}" class="card-img-top" alt="${s.name} poster" />
      <div class="card-body">
        <h5 class="card-title">${s.name}</h5>
        <p class="card-text">${s.description}</p>
        <a href="${s.website}" target="_blank">${s.website}</a>
      </div>
    </div>
  `;
}
