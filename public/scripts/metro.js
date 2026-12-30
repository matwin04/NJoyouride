import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";
import { initResize } from "./re-size.js";
// ==============================
// INIT
// ==============================

let maps = [];
let currentMap = null;
<<<<<<< HEAD
const listEl = document.getElementById("list");
=======
>>>>>>> parent of a193907 (d)
initResize();
loadMaps();
<<<<<<< HEAD

// ==============================
// HELPERS
// ==============================

function delayClass(scheduled, realtime) {
    if (!scheduled || !realtime) return "";
    const delayMin = (new Date(realtime) - new Date(scheduled)) / 60000;
    if (delayMin < 0) return "early";
    if (delayMin > 10) return "very-late";
    if (delayMin > 3) return "late";
    return "on-time";
}

function formatTime(iso) {
    if (!iso) return null;
    return new Date(iso).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });
}

function delayText(delaySec) {
    if (delaySec == null) return "Scheduled";
    const min = Math.round(delaySec / 60);
    if (min === 0) return "On time";
    return min > 0 ? `${min} min late` : `${-min} min early`;
}

// ==============================
// THEME
// ==============================

=======
initTabs();
initTheme();
>>>>>>> parent of a193907 (d)
function initTheme() {
    const btn = document.getElementById("theme-toggle");

    // load saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }

    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        const isDark = document.body.classList.contains("dark");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        // change icon
        btn.innerHTML = isDark
            ? '<span class="mdi mdi-weather-sunny"></span>'
            : '<span class="mdi mdi-weather-night"></span>';
    });
}

// ==============================
// LOAD SVG
// ==============================
async function loadMaps() {
    const res = await fetch("/api/maps");
    maps = await res.json();
    const select = document.getElementById("map-select");
    select.innerHTML = "";
    maps.forEach((map) => {
        const option = document.createElement("option");
        option.value = map.id;
        option.textContent = map.name;
        select.appendChild(option);
    });
    if (maps.length > 0) {
        loadSelectedMap(maps[0].id);
    }
    select.addEventListener("change", (e) => {
        loadSelectedMap(e.target.value);
    });

}
async function loadSelectedMap(mapId) {
    const map = maps.find(m => m.id === mapId);
    if (!map) return;

    currentMap = map;

    // clear previous map
    document.getElementById("svg-container").innerHTML = "";

    if (map.type === "svg") {
        loadSVG(map.file);
    }

    if (map.type === "api") {
        loadApiMap(map);
    }
}
async function loadSVG(url) {
    const svgDoc = await d3.xml(url);

    const svg = d3.select("#svg-container").node().appendChild(svgDoc.documentElement);

    const svgSel = d3.select(svg).attr("width", "100%").attr("height", "100%").style("cursor", "grab");

    const content = svgSel.append("g").attr("id", "map-layer");

    // Move all original SVG nodes into group
    while (svg.firstChild && svg.firstChild !== content.node()) {
        content.node().appendChild(svg.firstChild);
    }

    enableZoom(svgSel, content);
    hookMap(content);
}

// ==============================
// ZOOM / PAN
// ==============================

function initTabs() {
    const tabs = document.querySelectorAll(".tab");

    tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
            document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
        });
    });
}
function enableZoom(svg, content) {
    const zoom = d3
        .zoom()
        .scaleExtent([0.5, 10])
        .on("zoom", (event) => {
            content.attr("transform", event.transform);
        });

    svg.call(zoom);
}

// ==============================
// MAP INTERACTION
// ==============================

function hookMap(map) {
    map.selectAll("g.station")
        .style("cursor", "pointer")

<<<<<<< HEAD
            const stopId = station.attr("id");
            const agencyId = station.attr("data-agency-id");
            console.log("Agency:", agencyId);
            console.log("Stop:", stopId);
            await getStopTimes(stopId);
=======
        .on("click", async function () {
            const stationId = d3.select(this).attr("id");

            // ======================
            // STATION INFO
            // ======================
            const infoRes = await fetch(`/api/station-info?stationId=${stationId}`);
            const infoData = await infoRes.json();
            renderStationInfo(stationId, infoData);

            // ======================
            // ACCESS INFO (NEW)
            // ======================
            const accessRes = await fetch(`/api/station-info/access?stationId=${stationId}`);
            const accessData = await accessRes.json();
            renderAccess(accessData);
            const discoveryRes = await fetch(`/api/station-info/discovery?stationId=${stationId}`);
            const discoveryData = await discoveryRes.json();
            renderDiscovery(discoveryData);
            // ======================
            // DEPARTURES
            // ======================
            const etaRes = await fetch(`/api/eta?stationId=${stationId}`);
            const etaData = await etaRes.json();
            renderDepartures(etaData);

            loadBikeShare(stationId);
>>>>>>> parent of a193907 (d)
        })

        .on("mouseenter", function () {
            d3.select(this).selectAll("rect").attr("fill", "#ffcc00");
        })

        .on("mouseleave", function () {
            d3.select(this).selectAll("rect").attr("fill", "white");
        });
}
async function getStopTimes(stopId) {

<<<<<<< HEAD
    listEl.innerHTML = '<div class="state-message">Loading…</div>';

    const now = new Date().toISOString();
    const url =
        `https://api.transitous.org/api/v6/stoptimes` +
        `?stopId=${encodeURIComponent(stopId)}` +
        `&time=${encodeURIComponent(now)}` +
        `&arriveBy=false` +
        `&n=20` +
        `&language=en`;
    console.log(url);
    try {
        const response = await fetch(url);
        const data = await response.json();
        renderDepartures(data);
    } catch (err) {
        listEl.innerHTML = `<div class="state-message">Couldn't load departures.<br>${err.message}</div>`;
    }
}
function renderDepartures(data) {
    const stopTimes = data.stopTimes || [];

    const stopName = stopTimes[0]?.place?.name;
    document.getElementById("stopName").textContent = stopName || "Departures";

    listEl.innerHTML = "";

    if (!stopTimes.length) {
        listEl.innerHTML = '<div class="state-message">No upcoming departures.</div>';
        return;
    }

    stopTimes.slice(0, 6).forEach((item) => {
        const scheduled = item.place?.scheduledDeparture;
        const realtime = item.place?.departure || scheduled;
        const cls = delayClass(scheduled, realtime);

        const div = document.createElement("div");
        div.className = "departure";
        div.innerHTML = `
        <div class="row-top">
          <span class="route">${item.routeLongName || "—"}</span>
          <span class="destination">${(item.tripTo?.name || "—").trim()}</span>
          
        </div>
        <div class="row-bottom">
          <span class="rt">${item.realtime}</span><br>
          <span class="sched">Sched ${formatTime(scheduled)}</span>
          <span class="live ${cls}">Live ${formatTime(realtime)}</span>
          
        </div>
      `;
        listEl.appendChild(div);
    });
}
=======
// ==============================
// FETCH FUNCTIONS
// ==============================

// ==============================
// RENDER STATION INFO
// ==============================
async function loadBikeShare(stationId) {
    const container = document.getElementById("bikeshare");
    container.innerHTML = "Loading bikes...";

    const res = await fetch(`/api/station-info/bikeshare?stationId=${stationId}`);
    const stations = await res.json();

    if (!stations || stations.length === 0) {
        container.innerHTML = "No bikeshare available";
        return;
    }

    container.innerHTML = "";

    stations.forEach((data) => {
        const bikes = data.status.num_bikes_available;
        const ebikes = data.status.num_ebikes_available;
        const capacity = data.info.capacity;

        const percent = Math.round(((bikes + ebikes) / capacity) * 100);

        const card = document.createElement("div");
        card.className = "bikeshare-card";
        const total = bikes + ebikes;
        const docks = capacity - total;

        const bikesPercent = (bikes / capacity) * 100;
        const ebikesPercent = (ebikes / capacity) * 100;
        card.innerHTML = `
            <div class="bike-card-grid">

                <div class="bike-name">
                    ${data.name}
                </div>

                <!-- SPLIT METER -->
                <div class="bike-meter">
                    <div class="bike-fill bike-classic" style="width:${bikesPercent}%"></div>
                    <div class="bike-fill bike-ebike" style="width:${ebikesPercent}%"></div>
                </div>

                <!-- STATS -->
                <div class="bike-stat classic">
                    <span class="mdi mdi-bicycle"></span>
                    <span>${bikes}</span>
                </div>

                <div class="bike-stat ebike">
                    <span class="mdi mdi-bicycle-electric"></span>
                    <span>${ebikes}</span>
                </div>

                <div class="bike-stat docks">
                    <span class="mdi mdi-parking"></span>
                    <span>${docks}</span>
                </div>

            </div>
        `;
        container.appendChild(card);
    });
}
function renderDiscovery(data) {
    const container = document.getElementById("discover");
    container.innerHTML = "";
    const station = data.root.stations.station;
    const getHTML = (field) =>
        field && field["#cdata-section"] ? field["#cdata-section"] : "<p>No information available</p>";
    container.innerHTML = `
        <div class="info-group">
            <h3>${station.name}</h3>
        </div>
        <div class="info-group">
            <h4>
             <span class="mdi mdi-information-variant"></span> Intro </h4>
            ${getHTML(station.intro)}
        </div>
        <div class="info-group">
            <h4>
             <span class="mdi mdi-information-variant"></span> Food </h4>
            ${getHTML(station.food)}
        </div>
        <div class="info-group">
            <h4>
             <span class="mdi mdi-map-marker"></span> Cross Streets </h4>
            ${getHTML(station.cross_street)}
        </div>
        <div class="info-group">
            <h4>
             <span class="mdi mdi-shopping"></span> Shopping </h4>
            ${getHTML(station.shopping)}
        </div>
        <div class="info-group">
            <h4>
             <span class="mdi mdi-ticket"></span> Attractions </h4>
            ${getHTML(station.shopping)}
        </div>
    </div>
    `;
}
function renderAccess(data) {
    const container = document.getElementById("info");
    container.innerHTML = "";

    const station = data.root.stations.station;

    // helper to safely extract HTML
    const getHTML = (field) =>
        field && field["#cdata-section"] ? field["#cdata-section"] : "<p>No information available</p>";

    container.innerHTML = `
        <div class="info-group">
            <h3>${station.name}</h3>
        </div>

        <div class="info-group">
            <h4>
             <span class="mdi mdi-human"></span> Station Access</h4>
            ${getHTML(station.entering)}
        </div>

        <div class="info-group">
            <h4><span class="mdi mdi-parking"> Parking</h4>
            ${getHTML(station.parking)}
        </div>

        <div class="info-group">
            <h4>
             <span class="mdi mdi-bike"></span> Bike / Lockers</h4>
            ${getHTML(station.lockers)}
        </div>

        <div class="info-group">
            <h4><span class="mdi mdi-subway-variant"></span> Transit Connections</h4>
            ${getHTML(station.transit_info)}
        </div>
    `;
}
function renderStationInfo(stationId, data) {
    document.getElementById("station-id").innerHTML = stationId;
    document.getElementById("station-name").innerHTML = data.root.stations.station.name;
    document.getElementById("station-addr").innerHTML = data.root.stations.station.address;
}
// ==============================
// RENDER DEPARTURES (MAIN)
// ==============================

function renderDepartures(etaData) {
    const container = document.getElementById("departures");
    container.innerHTML = "";

    const station = etaData.root.station[0];
    const etdList = station?.etd || [];

    if (etdList.length === 0) {
        container.innerHTML = "<p>No departures</p>";
        return;
    }

    etdList.forEach((route) => {
        const group = createDepartureGroup(route);
        container.appendChild(group);
    });

}

// ==============================
// CREATE GROUP (DESTINATION BLOCK)
// ==============================

function createDepartureGroup(route) {
    const group = document.createElement("div");
    group.className = "departure-group";

    const header = createDepartureHeader(route);
    const times = createDepartureTimes(route);
    const meta = createDepartureMeta(route);
    group.addEventListener("click", () => {
        highlightRoute(route);
    });

    group.appendChild(header);
    group.appendChild(times);
    group.appendChild(meta);
    return group;
}
function resetHighlight() {
    const svg = d3.select("#svg-container svg");

    svg.selectAll("path")
        .classed("dimmed", false)
        .classed("active-line", false)
        .style("opacity", 1)
        .style("stroke-width", 5);

    svg.selectAll("g.station").classed("active-station", false).style("opacity", 1);
}
function highlightRoute(route) {
    const routeClass = route.estimate[0]?.color;

    const svg = d3.select("#svg-container svg");

    svg.selectAll("path").classed("dimmed", true).classed("active-line", false);

    svg.selectAll(`path.${routeClass}`).classed("dimmed", false).classed("active-line", true);
} // HEADER (DESTINATION + COLOR)
// ==============================
function createDepartureHeader(route) {
    const header = document.createElement("div");
    header.className = "departure-header";

    const color = route.estimate[0]?.hexcolor || "#ccc";
    const routename = route.estimate[0]?.color;
    header.innerHTML = `
        <img class="route-icon" src="/public/icons/BAY/${routename}.svg" alt="${routename}">
        <strong>${route.destination}</strong>
    `;

    return header;
}

// ==============================
// TIMES ROW
// ==============================

function createDepartureTimes(route) {
    const times = document.createElement("div");
    times.className = "departure-times";

    route.estimate.forEach((est) => {
        const t = document.createElement("span");

        // BART's `delay` field is seconds off the original schedule.
        const delaySeconds = parseInt(est.delay, 10) || 0;
        const delayMinutes = Math.round(delaySeconds / 60);
        const isCancelled = est.cancelflag === "1";

        let status = "on-time";
        if (isCancelled) {
            status = "cancelled";
        } else if (delayMinutes >= 10) {
            status = "delay-major";
        } else if (delayMinutes >= 1) {
            status = "delay-minor";
        }

        t.className = `train-etd ${status}`;

        const label = est.minutes === "Leaving" ? "Leaving" : `${est.minutes} min`;

        let tag = "";
        if (isCancelled) {
            tag = `<span class="delay-tag">Cancelled</span>`;
        } else if (delayMinutes > 0) {
            tag = `<span class="delay-tag">+${delayMinutes} late</span>`;
        }

        t.innerHTML = `${label}${tag}`;

        times.appendChild(t);
    });

    return times;
}

// ==============================
// META (PLATFORM + DIRECTION)
// ==============================

function createDepartureMeta(route) {
    const meta = document.createElement("div");
    meta.className = "departure-meta";

    const first = route.estimate[0];

    meta.innerHTML = `<b>Platform ${first.platform}</b> • ${first.direction} • ${first.length} car`;

    return meta;
}
>>>>>>> parent of a193907 (d)
