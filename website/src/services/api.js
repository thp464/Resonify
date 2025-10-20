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
 * Fetch all artists from backend
 * Used by: Artists.jsx (grid page)
 * Returns: Array of artist objects
 */
export async function fetchAllArtists() {
  try {
    const response = await fetch(`${API_BASE_URL}/artists`);
    if (!response.ok) throw new Error('Failed to fetch artists');
    return await response.json();
  } catch (error) {
    console.error('Error fetching artists:', error);
    return [];
  }
}

/**
 * Fetch single artist by ID
 * Used by: ArtistPage.jsx (instance page)
 * Returns: Single artist object or null if not found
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
// CONCERT API CALLS (Placeholders)
// TODO: Implement after Ticketmaster integration
// ========================================

/**
 * Fetch all concerts from backend
 * Used by: Concerts.jsx (grid page)
 * Returns: Array of concert objects
 */
export async function fetchAllConcerts() {
  try {
    const response = await fetch(`${API_BASE_URL}/concerts`);
    if (!response.ok) throw new Error('Failed to fetch concerts');
    return await response.json();
  } catch (error) {
    console.error('Error fetching concerts:', error);
    return [];
  }
}

/**
 * Fetch single concert by ID
 * Used by: ConcertPage.jsx (instance page)
 * Returns: Single concert object or null if not found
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
// GENRE API CALLS (Placeholders)
// TODO: Implement after genre data structuring
// ========================================

/**
 * Fetch all genres from backend
 * Used by: Genres.jsx (grid page)
 * Returns: Array of genre objects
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
 * Fetch single genre by ID
 * Used by: GenrePage.jsx (instance page)
 * Returns: Single genre object or null if not found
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