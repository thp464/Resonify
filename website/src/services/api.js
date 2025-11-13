import { getIsFiltered, getSortOptionAPI, getFilterOptionAPI } from "./filterAPI";
// ========================================
// API SERVICE LAYER
// Centralized place for all API calls
// If API URL changes, only update it here!
// ========================================

// Base URL for backend API
// Reads from .env file, falls back to localhost
// const API_BASE_URL =
//   (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_URL)
//     ? import.meta.env.VITE_API_URL
//     : process.env.VITE_API_URL || "https://resonify.me/api";

//const API_BASE_URL = 'https://resonify.me/api';
  const API_BASE_URL = 'http://localhost:5000/api';


// ========================================
// ARTIST API CALLS
// ========================================

/**
 * Fetch all artists from backend WITH PAGINATION
 * Used by: Artists.jsx (grid page)
 * @param {number} page - Page number (default: 1)
 * @param {number} perPage - Items per page (default: 9)
 * @returns {Promise<Object>} Object with artists, total_pages, current_page, total_items
 */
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

    if (getIsFiltered()) {
      sortOption = getSortOptionAPI();
    }
    const response = await fetch(
  `${API_BASE_URL}/artists?page=${page}&per_page=${perPage}&sort=${sortOption}&search=${encodeURIComponent(searchQuery)}${filterParams}`
);
    if (!response.ok) throw new Error('Failed to fetch artists');
    return await response.json();
  } catch (error) {
    console.error('Error fetching artists:', error);
    return {
      artists: [],
      total_pages: 0,
      current_page: 1,
      total_items: 0
    };
  }
}

/**
 * Fetch single artist by ID
 * Used by: ArtistPage.jsx (instance page)
 * @param {number} id - Artist ID
 * @returns {Promise<Object|null>} Single artist object or null if not found
 */
export async function fetchArtistById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/artists/${id}`);
    if (!response.ok) throw new Error('Artist not found');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching artist ${id}:`, error);
    return null;
  }
}

// ========================================
// CONCERT API CALLS
// ========================================

/**
 * Fetch all concerts from backend WITH PAGINATION
 * Used by: Concerts.jsx (grid page)
 * @param {number} page - Page number (default: 1)
 * @param {number} perPage - Items per page (default: 9)
 * @returns {Promise<Object>} Object with concerts, total_pages, current_page, total_items
 */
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

    if (getIsFiltered()) {
      sortOption = getSortOptionAPI();
    }    
    const response = await fetch(
  `${API_BASE_URL}/concerts?page=${page}&per_page=${perPage}&sort=${sortOption}&search=${encodeURIComponent(searchQuery)}${filterParams}`
);
    if (!response.ok) throw new Error('Failed to fetch concerts');
    return await response.json();
  } catch (error) {
    console.error('Error fetching concerts:', error);
    return {
      concerts: [],
      total_pages: 0,
      current_page: 1,
      total_items: 0
    };
  }
}

/**
 * Fetch single concert by ID
 * Used by: ConcertPage.jsx (instance page)
 * @param {string} id - Concert/Event ID (Ticketmaster uses strings)
 * @returns {Promise<Object|null>} Single concert object or null if not found
 */
export async function fetchConcertById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/concerts/${id}`);
    if (!response.ok) throw new Error('Concert not found');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching concert ${id}:`, error);
    return null;
  }
}

// ========================================
// GENRE API CALLS (UPDATED FOR PHASE 2)
// ========================================

/**
 * Fetch all genres from backend WITH PAGINATION
 * Used by: Genres.jsx (grid page)
 * @param {number} page - Page number (default: 1)
 * @param {number} perPage - Items per page (default: 9)
 * @returns {Promise<Object>} Object with genres, total_pages, current_page, total_items
 */
export async function fetchAllGenres(page = 1, perPage = 9, searchQuery = "") {
  try {
    let sortOption = "";
    const filters = getFilterOptionAPI() || {};
    let filterParams = "";

    // read filters from global store
    if (filters.mood) filterParams += `&mood=${encodeURIComponent(filters.mood)}`;
    if (filters.origin) filterParams += `&origin=${encodeURIComponent(filters.origin)}`;
    if (filters.instrumentation) filterParams += `&instrumentation=${encodeURIComponent(filters.instrumentation)}`;
    if (filters.subtag) filterParams += `&subtag=${encodeURIComponent(filters.subtag)}`;

    if (getIsFiltered()) {
      sortOption = getSortOptionAPI() || "";
    }

    const response = await fetch(
      `${API_BASE_URL}/genres?page=${page}&per_page=${perPage}&sort=${sortOption}&search=${encodeURIComponent(searchQuery)}${filterParams}`
    );

    if (!response.ok) throw new Error("Failed to fetch genres");
    return await response.json();
  } catch (error) {
    console.error("Error fetching genres:", error);
    return {
      genres: [],
      total_pages: 0,
      current_page: 1,
      total_items: 0,
    };
  }
}

/**
 * Fetch single genre by ID
 * Used by: GenrePage.jsx (instance page)
 * @param {number} id - Genre ID
 * @returns {Promise<Object|null>} Genre object with name, stats, and description
 */
export async function fetchGenreById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/genres/${id}`);
    if (!response.ok) throw new Error('Genre not found');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching genre ${id}:`, error);
    return null;
  }
}

/**
 * Fetch genre by name (alternative method)
 * Used by: GenrePage.jsx when accessing via genre name instead of ID
 * @param {string} genreName - Genre name (e.g., "rock", "pop")
 * @returns {Promise<Object|null>} Genre object with artists in that genre
 */
export async function fetchGenreByName(genreName) {
  try {
    const response = await fetch(`${API_BASE_URL}/genres/name/${genreName}`);
    if (!response.ok) throw new Error('Genre not found');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching genre ${genreName}:`, error);
    return null;
  }
}


export async function searchAll(query) {
  const res = await fetch(
    `${API_BASE_URL}/search?q=${encodeURIComponent(query)}`
  );

  if (!res.ok) {
    console.error("Search API error:", await res.text());
    return { artists: [], concerts: [], genres: [] };
  }

  return res.json();
}


export const fetchDistinctGenres = async () => {
  const res = await fetch(`${API_BASE_URL}/distinct/genres`);
  return res.json();
};

export const fetchDistinctSubtags = async () => {
  const res = await fetch(`${API_BASE_URL}/distinct/subtags`);
  return res.json();
};

export const fetchDistinctCountries = async () => {
  const res = await fetch(`${API_BASE_URL}/distinct/countries`);
  return res.json();
};





/**
 *   Search functionality
 * 
 * */

export async function searchArtists(query) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/search?q=${encodeURIComponent(query)}`
    );
    if (!response.ok) throw new Error("Search failed");
    return await response.json();
  } catch (error) {
    console.error("Error searching:", error);
    return { query, artists: [], concerts: [], genres: [] };
  }
}
