# Resonify RESTful API Design Overview

The Resonify API provides structured access to genres, artists, and concerts/events. It follows RESTful design principles and returns data in JSON format. The API will serve as the middle layer between the frontend and external APIs (Spotify, SoundCloud, Ticketmaster, Eventbrite).

## Models & Endpoints

### 1. Genre

#### Get All Genres

**Endpoint:** `GET /genres`

**Goal:** Retrieve all available genres for discovery and filtering.

**Input Parameters:** None

**Sample Output:**

```json
[
  {
    "id": 1,
    "name": "Indie Rock",
    "originEra": "1980s",
    "instrumentation": "electric",
    "subtag": "lo-fi",
    "mood": "chill"
  },
  {
    "id": 2,
    "name": "Jazz",
    "originEra": "1920s",
    "instrumentation": "acoustic",
    "subtag": "bebop",
    "mood": "energetic"
  }
]
```

### 2. Artist

#### Get All Artists

**Endpoint:** `GET /artists`

**Goal:** Fetch all artists in the system.

**Input Parameters:** Optional query filters:
- `genreId` → integer (filter by genre)
- `language` → string (filter by language)

**Sample Output:**

```json
[
  {
    "id": 5,
    "name": "Alice and the Waves",
    "genreId": 1,
    "language": "English",
    "popularity": 78,
    "upcomingEvents": true
  },
  {
    "id": 6,
    "name": "Café Noir Quartet",
    "genreId": 2,
    "language": "French",
    "popularity": 65,
    "upcomingEvents": false
  }
]
```

#### Create Artist

**Endpoint:** `POST /artists`

**Goal:** Add a new artist (via external APIs or manually).

**Input (Request Body):**

```json
{
  "name": "Alice and the Waves",     // string, required
  "genreId": 1,                      // integer, links to Genre
  "language": "English",             // string
  "popularity": 78,                  // integer (0–100)
  "upcomingEvents": true             // boolean
}
```

**Output (Response):**

```json
{
  "id": 5,
  "name": "Alice and the Waves",
  "genreId": 1,
  "language": "English",
  "popularity": 78,
  "upcomingEvents": true
}
```

### 3. Concert/Event

#### Get Concerts

**Endpoint:** `GET /concerts`

**Goal:** Retrieve a list of concerts, optionally filtered by location, date, or genre.

**Input Parameters:**
- `city` → string (optional)
- `date` → string, format YYYY-MM-DD (optional)
- `genreId` → integer (optional)

**Sample Output:**

```json
[
  {
    "id": 12,
    "name": "Indie Night",
    "artistId": 5,
    "genreId": 1,
    "location": "Austin Live Hall",
    "time": "2025-10-12T19:00:00Z",
    "ticketsAvailable": true,
    "venueCapacity": 800
  },
  {
    "id": 13,
    "name": "Jazz Evening",
    "artistId": 6,
    "genreId": 2,
    "location": "New Orleans Theater",
    "time": "2025-10-15T20:00:00Z",
    "ticketsAvailable": false,
    "venueCapacity": 1200
  }
]
```