import { series } from "./data.js";
import { Serie } from "./Serie.js";

function renderSeriesTable(seriesData: Serie[]): void {
  const tbody = document.getElementById("series-tbody") as HTMLElement;
  tbody.innerHTML = "";

  seriesData.forEach((s: Serie) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <th scope="row">${s.id}</th>
      <td><a href="${s.website}" target="_blank">${s.name}</a></td>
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
});
