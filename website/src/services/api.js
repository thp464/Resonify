// ========================================
// API SERVICE LAYER
// Centralized place for all API calls
// If API URL changes, only update it here!
// ========================================

// Base URL for backend API
// Reads from .env file, falls back to localhost
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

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
export async function fetchAllArtists(page = 1, perPage = 9) {
  try {
    const response = await fetch(`${API_BASE_URL}/artists?page=${page}&per_page=${perPage}`);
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
export async function fetchAllConcerts(page = 1, perPage = 9) {
  try {
    const response = await fetch(`${API_BASE_URL}/concerts?page=${page}&per_page=${perPage}`);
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
// GENRE API CALLS
// ========================================

/**
 * Fetch all genres from backend
 * Used by: Genres.jsx (grid page)
 * @returns {Promise<Array>} Array of genre objects
 */
export async function fetchAllGenres() {
  try {
    const response = await fetch(`${API_BASE_URL}/genres`);
    if (!response.ok) throw new Error('Failed to fetch genres');
    return await response.json();
  } catch (error) {
    console.error('Error fetching genres:', error);
    return [];
  }
}

/**
 * Fetch single genre by name
 * Used by: GenrePage.jsx (instance page)
 * @param {string} genreName - Genre name (e.g., "pop", "rock")
 * @returns {Promise<Object|null>} Object with genre name and associated artists
 */
export async function fetchGenreByName(genreName) {
  try {
    const response = await fetch(`${API_BASE_URL}/genres/${genreName}`);
    if (!response.ok) throw new Error('Genre not found');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching genre ${genreName}:`, error);
    return null;
  }
}