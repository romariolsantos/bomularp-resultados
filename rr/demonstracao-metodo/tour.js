"use strict";

const links = Array.from(document.querySelectorAll('nav[aria-label="Etapas"] a'));
const sections = links.map(link => document.querySelector(link.hash));
const entry = document.querySelector(".tour-entry");
const tourHeader = document.querySelector("[data-tour-header]");
const actions = document.querySelector(".tour-actions");
const progress = document.querySelector("#tour-progress");
const previous = document.querySelector("[data-tour-prev]");
const next = document.querySelector("[data-tour-next]");
let guided = new URLSearchParams(location.search).get("tour") === "1";

function renderTour(focus) {
    const index = Math.max(0, sections.findIndex(section => "#" + section.id === location.hash));
    sections.forEach((section, i) => {
        section.hidden = guided && i !== index;
        if (guided && i === index) {
            links[i].setAttribute("aria-current", "step");
        } else {
            links[i].removeAttribute("aria-current");
        }
    });
    entry.hidden = guided;
    tourHeader.hidden = actions.hidden = !guided;
    progress.textContent = `Etapa ${index + 1} de ${sections.length} · ${links[index].textContent}`;
    previous.disabled = index === 0;
    next.textContent = index === sections.length - 1 ? "Concluir tour" : "Próxima →";
    if (guided && focus) {
        const heading = sections[index].querySelector("h2");
        heading.tabIndex = -1;
        heading.focus({preventScroll: true});
        sections[index].scrollIntoView({block: "start"});
    }
    return index;
}

function openStep(index) {
    const url = new URL(location.href);
    url.searchParams.set("tour", "1");
    url.hash = sections[index].id;
    history.pushState(null, "", url);
    guided = true;
    renderTour(true);
}

function closeTour(event) {
    if (event) event.preventDefault();
    const url = new URL(location.href);
    url.searchParams.delete("tour");
    url.hash = "";
    history.pushState(null, "", url);
    guided = false;
    renderTour(false);
    document.querySelector("[data-tour-start]").focus();
}

document.querySelector("[data-tour-start]").addEventListener("click", () => openStep(0));
document.querySelector("[data-tour-exit]").addEventListener("click", closeTour);
previous.addEventListener("click", () => openStep(renderTour(false) - 1));
next.addEventListener("click", () => {
    const index = renderTour(false);
    if (index + 1 === sections.length) closeTour();
    else openStep(index + 1);
});
links.forEach((link, index) => link.addEventListener("click", event => {
    if (guided && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        openStep(index);
    }
}));
window.addEventListener("popstate", () => {
    guided = new URLSearchParams(location.search).get("tour") === "1";
    renderTour(guided);
});
renderTour(false);

const snapshots = JSON.parse(document.querySelector("#front-snapshots").textContent);
const select = document.querySelector("#snapshot");
const snapshotPrev = document.querySelector("#snapshot-prev");
const snapshotNext = document.querySelector("#snapshot-next");
const table = document.querySelector("#snapshot-points");
const summary = document.querySelector("#snapshot-summary");
const canvas = document.querySelector("#front-canvas");
const axisFormat = new Intl.NumberFormat("pt-BR");
const decimal = new Intl.NumberFormat("pt-BR", {minimumFractionDigits: 2, maximumFractionDigits: 2});
const points = snapshots.flatMap(snapshot => snapshot.points);
const xMax = Math.ceil(Math.max(...points.map(point => point.f1)) / 20000) * 20;
const yMin = Math.floor(Math.min(...points.map(point => point.f2)) / 200) * 200;
const yMax = Math.ceil(Math.max(...points.map(point => point.f2)) / 200) * 200;

function drawFront(selected) {
    const ctx = canvas.getContext("2d");
    const left = 79, right = 736, top = 56, bottom = 350;
    const x = value => left + value / xMax * (right - left);
    const y = value => bottom - (value - yMin) / (yMax - yMin) * (bottom - top);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "17px system-ui";
    ctx.fillStyle = "#142c42";
    ctx.fillText("Distância das MMUs (km)", left, 26);
    ctx.fillText("Deslocamento das usuárias (mil usuárias·km)", left, 415);
    function gridLine(x1, y1, x2, y2) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }
    ctx.strokeStyle = "#dbe5ea";
    for (let value = 0; value <= xMax; value += 20) {
        gridLine(x(value), top, x(value), bottom);
        ctx.textAlign = "center";
        ctx.fillText(axisFormat.format(value), x(value), bottom + 25);
    }
    for (let value = yMin; value <= yMax; value += 200) {
        gridLine(left, y(value), right, y(value));
        ctx.textAlign = "right";
        ctx.fillText(axisFormat.format(value), left - 10, y(value) + 6);
    }
    function line(front, color, dashed) {
        const ordered = [...front].sort((a, b) => a.f1 - b.f1 || a.f2 - b.f2);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2.5;
        ctx.setLineDash(dashed ? [6, 5] : []);
        ctx.beginPath();
        ordered.forEach((point, i) => {
            const px = x(point.f1 / 1000), py = y(point.f2);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ordered.forEach(point => {
            ctx.beginPath();
            ctx.arc(x(point.f1 / 1000), y(point.f2), 5.5, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.setLineDash([]);
    }
    line(snapshots[0].points, "#8a9aa7", true);
    line(selected, "#136f63", false);
}

function renderSnapshot() {
    const index = Number(select.value);
    const {evaluations, points: front} = snapshots[index];
    const ordered = [...front].sort((a, b) => a.f1 - b.f1 || a.f2 - b.f2);
    summary.textContent = `${axisFormat.format(evaluations)} avaliações · ${front.length} pontos registrados`;
    table.replaceChildren(...ordered.map(({f1, f2}) => {
        const row = document.createElement("tr");
        [f1, f2].forEach(value => {
            row.insertCell().textContent = decimal.format(value);
        });
        return row;
    }));
    snapshotPrev.disabled = index === 0;
    snapshotNext.disabled = index === snapshots.length - 1;
    drawFront(front);
}

select.addEventListener("change", renderSnapshot);
snapshotPrev.addEventListener("click", () => {
    select.selectedIndex--;
    renderSnapshot();
});
snapshotNext.addEventListener("click", () => {
    select.selectedIndex++;
    renderSnapshot();
});
renderSnapshot();
