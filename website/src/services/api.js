import { getIsFiltered, getSortOptionAPI, getFilterOptionAPI } from "./filterAPI";

// ========================================
// API SERVICE LAYER
// ========================================

// Local backend
// REPLACE WITH 5000 FOR LOCAHOST, 8080 FOR DOCKER HOST
// const API_BASE_URL = "http://localhost:5000/api";

// Cloud backend
const API_BASE_URL = "https://www.resonify.me/api";

// ========================================
// ARTISTS
// ========================================
export async function fetchAllArtists(page = 1, perPage = 9, searchQuery = "") {
  try {
    let sortOption = "";
    const filters = getFilterOptionAPI();
    let filterParams = "";

    if (filters) {
      if (filters.genre) filterParams += `&genre=${filters.genre}`;
      if (filters.followersMin) filterParams += `&follow_min=${filters.followersMin}`;
      if (filters.followersMax) filterParams += `&follow_max=${filters.followersMax}`;
    }

    if (getIsFiltered()) sortOption = getSortOptionAPI();

    const res = await fetch(
      `${API_BASE_URL}/artists?page=${page}&per_page=${perPage}&sort=${sortOption}&search=${encodeURIComponent(
        searchQuery
      )}${filterParams}`
    );

    if (!res.ok) throw new Error("Failed to fetch artists");
    return res.json();
  } catch (err) {
    console.error("Error fetching artists:", err);
    return { artists: [], total_pages: 0, current_page: 1, total_items: 0 };
  }
}

export async function fetchArtistById(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/artists/${id}`);
    if (!res.ok) throw new Error("Artist not found");
    return res.json();
  } catch {
    return null;
  }
}

// ========================================
// CONCERTS
// ========================================
export async function fetchAllConcerts(page = 1, perPage = 9, searchQuery = "") {
  try {
    let sortOption = "";
    const filters = getFilterOptionAPI();
    let filterParams = "";

    if (filters) {
      if (filters.genre) filterParams += `&genre=${filters.genre}`;
      if (filters.city) filterParams += `&city=${filters.city}`;
      if (filters.state) filterParams += `&state=${filters.state}`;
      if (filters.status) filterParams += `&status=${filters.status}`;
      if (filters.startDate) filterParams += `&startDate=${filters.startDate}`;
      if (filters.endDate) filterParams += `&endDate=${filters.endDate}`;
    }

    if (getIsFiltered()) sortOption = getSortOptionAPI();

    const res = await fetch(
      `${API_BASE_URL}/concerts?page=${page}&per_page=${perPage}&sort=${sortOption}&search=${encodeURIComponent(
        searchQuery
      )}${filterParams}`
    );

    if (!res.ok) throw new Error("Failed to fetch concerts");
    return res.json();
  } catch (err) {
    console.error("Error fetching concerts:", err);
    return { concerts: [], total_pages: 0, current_page: 1, total_items: 0 };
  }
}

export async function fetchConcertById(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/concerts/${id}`);
    if (!res.ok) throw new Error("Concert not found");
    return res.json();
  } catch {
    return null;
  }
}

// ========================================
// GENRES
// ========================================
export async function fetchAllGenres(page = 1, perPage = 9, searchQuery = "") {
  try {
    let sortOption = "";
    const filters = getFilterOptionAPI() || {};
    let filterParams = "";

    if (filters.mood) filterParams += `&mood=${encodeURIComponent(filters.mood)}`;
    if (filters.origin) filterParams += `&origin=${encodeURIComponent(filters.origin)}`;
    if (filters.instrumentation)
      filterParams += `&instrumentation=${encodeURIComponent(filters.instrumentation)}`;
    if (filters.subtag) filterParams += `&subtag=${encodeURIComponent(filters.subtag)}`;

    if (getIsFiltered()) sortOption = getSortOptionAPI() || "";

    const res = await fetch(
      `${API_BASE_URL}/genres?page=${page}&per_page=${perPage}&sort=${sortOption}&search=${encodeURIComponent(
        searchQuery
      )}${filterParams}`
    );

    if (!res.ok) throw new Error("Failed to fetch genres");
    return res.json();
  } catch (err) {
    console.error("Error fetching genres:", err);
    return { genres: [], total_pages: 0, current_page: 1, total_items: 0 };
  }
}

export async function fetchGenreById(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/genres/${id}`);
    if (!res.ok) throw new Error("Genre not found");
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchGenreByName(genreName) {
  try {
    const res = await fetch(`${API_BASE_URL}/genres/name/${genreName}`);
    if (!res.ok) throw new Error("Genre not found");
    return res.json();
  } catch {
    return null;
  }
}

// ========================================
// DISTINCT LOOKUPS (FIXED: using API_BASE_URL)
// ========================================
export const fetchDistinctGenres = async () => {
  const res = await fetch(`${API_BASE_URL}/distinct/genres`);
  return res.json();
};

export const fetchDistinctSubtags = async () => {
  const res = await fetch(`${API_BASE_URL}/genres/subtags`);
  return res.json();
};

export const fetchDistinctCountries = async () => {
  const res = await fetch(`${API_BASE_URL}/distinct/countries`);
  return res.json();
};

// ========================================
// SEARCH
// ========================================
export async function searchAll(query) {
  try {
    const res = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error("Search failed");
    return res.json();
  } catch {
    return { artists: [], concerts: [], genres: [] };
  }
}

export async function fetchGenreCounts() {
  try {
    const res = await fetch(`${API_BASE_URL}/genre-counts`);
    if (!res.ok) throw new Error("Failed to fetch genre counts");
    return res.json();
  } catch (err) {
    console.error("Error fetching genre counts:", err);
    return [];
  }
}

export async function fetchGenreOrigin() {
  try {
    const res = await fetch(`${API_BASE_URL}/genre-origin`);
    if (!res.ok) throw new Error("Failed to fetch genre counts");
    return res.json();
  } catch (err) {
    console.error("Error fetching genre counts:", err);
    return [];
  }
}

export async function fetchConcertInstrumentation() {
  try {
    const res = await fetch(`${API_BASE_URL}/concert-instrumentation`);
    if (!res.ok) throw new Error("Failed to fetch genre counts");
    return res.json();
  } catch (err) {
    console.error("Error fetching genre counts:", err);
    return [];
  }
}

export async function fetchCrimeType() {
  try {
    const res = await fetch(`https://api.bevoguard.me/locations`);
    if (!res.ok) throw new Error("Failed to fetch genre counts");
    const json = await res.json();
    const allRisks = json.items.flatMap(item =>
      item.risk
        ? item.risk.split(",").map(r => r.trim())
        : [] 
    );

    const riskCounts = allRisks.reduce((acc, risk) => {
      acc[risk] = (acc[risk] || 0) + 1;
      return acc;
    }, {});

    return riskCounts;

  } catch (err) {
    console.error("Error fetching genre counts:", err);
    return [];
  }
}

export async function fetchSeverityLevels() {
  try {
    const res = await fetch(`https://api.bevoguard.me/events?per_page=200`);
    if (!res.ok) throw new Error("Failed to fetch genre counts");
    const json = await res.json();
    const allSeverities = json.items.map(item => item.severity);

    const severityCounts = allSeverities.reduce((acc, level) => {
      if (!level) return acc; 
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(severityCounts).map(([name, value]) => ({ name, value }));

  } catch (err) {
    console.error("Error fetching genre counts:", err);
    return [];
  }
}
export async function fetchStatusTypes() {
  try {
    const res = await fetch(`https://api.bevoguard.me/events?per_page=200`);
    if (!res.ok) throw new Error("Failed to fetch genre counts");
    const json = await res.json();
    const allstatus = json.items.map(item => item.status);

    const statusCounts = allstatus.reduce((acc, level) => {
      if (!level) return acc; 
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

  } catch (err) {
    console.error("Error fetching genre counts:", err);
    return [];
  }
}
