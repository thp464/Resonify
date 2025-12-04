# Resonify Technical Report - Phase III

**Team Members**: Nathan Tran, Andy Nguyen, Thai Pham, Aaron Zhao, Arnav Bhasin  
**Group**: 55090_03  
**Website**: https://www.resonify.me  
**API**: https://resonify.me/api  
**API Documentation**: https://documenter.getpostman.com/view/47081287/2sB3QRondg

---

## 1. Purpose/Motivation

Resonify serves as a central hub connecting music lovers with local, independent, and typically "underground" artists. The purpose of this platform is threefold:

1. **Increase Awareness**: Shine a spotlight on underrepresented musical artists who lack mainstream visibility and struggle to reach wider audiences beyond algorithm-driven recommendations.

2. **Support Local Communities**: Connect users with live music events happening in their area, helping them discover concerts and festivals featuring independent artists.

3. **Expand Musical Horizons**: Help users discover new artists and genres authentically, moving beyond the echo chamber of mainstream streaming platforms.

The motivation stems from the difficulty independent artists face in reaching audiences and the challenge music enthusiasts encounter when trying to discover authentic, non-mainstream talent. By aggregating data from Spotify, Ticketmaster, and Eventbrite, Resonify creates a comprehensive directory that benefits both artists seeking exposure and fans seeking discovery.

---

## 2. User Stories - Phase III

We implemented 5 key user stories for Phase III:

1. **"The user would like to be able to filter concerts by genre."**
   - **Implementation**: Added genre filter dropdown on the Concerts page that dynamically populates with all available genres from our database. Users can select a genre to view only concerts matching that genre.

2. **"The user would like to be able to search genres by mood."**
   - **Implementation**: Implemented search functionality on the Genres page that searches across all genre attributes including mood. When users type mood-related keywords (e.g., "energetic", "melancholic"), results are filtered to show matching genres.

3. **"The user would like to be able to search artists by genre."**
   - **Implementation**: Added genre-based search capability on the Artists page. Users can filter the artist grid by selecting a specific genre from the dropdown menu, showing only artists that belong to that genre.

4. **"This user is a bit confused about what to do on the home page. Adding some search suggestions would help the user to utilize the search bar on the home page."**
   - **Implementation**: Added placeholder text and example search queries below the search bar on the homepage. Examples include "Search for 'rock artists'", "Try 'concerts in Austin'", "Explore 'energetic genres'". This guides new users on how to effectively use the global search feature.

5. **"This user wants to be able to filter genres by their subtag."**
   - **Implementation**: Implemented subtag filter on the Genres page. Users can filter genres by their subtag classification (e.g., "Electronic", "Rock", "Pop", "Folk") to narrow down genre exploration.

**Phase III Feedback Implementation:**
We incorporated all feedback from Phase II, including improving the search result highlighting, fixing pagination issues on instance pages, and ensuring consistent styling across all search results whether on model pages or the global search page.

---

## 3. API Documentation

The API documentation for Resonify was updated for Phase III using Postman and is accessible at:

- **Postman Documentation**: https://documenter.getpostman.com/view/47081287/2sB3QRondg
- **API Base URL**: `https://resonify.me/api`

The documentation includes detailed information for all endpoints with example requests and responses. All endpoints follow RESTful conventions and return consistent JSON structures with pagination metadata.

### Key Endpoints:

**Artists**:
- `GET /api/artists` - List all artists with pagination, filtering, and sorting
  - **Query Parameters**:
    - `page` (integer): Page number (default: 1)
    - `per_page` (integer): Results per page (default: 9)
    - `search` (string): Search by artist name
    - `sort` (string): Sort by Popularity, Name, Followers, or Upcoming_Event
    - `genre` (string): Filter by genre name
    - `follow_min` (integer): Minimum follower count
    - `follow_max` (integer): Maximum follower count
- `GET /api/artists/{artist_id}` - Get single artist details with related event

**Concerts (Events)**:
- `GET /api/concerts` - List all concerts with pagination, filtering, and sorting
  - **Query Parameters**:
    - `page` (integer): Page number (default: 1)
    - `per_page` (integer): Results per page (default: 9)
    - `search` (string): Search by event name
    - `sort` (string): Sort by Name, Date, Venue, City, or Country
- `GET /api/concerts/{event_id}` - Get single concert details with related artist and genre

**Genres**:
- `GET /api/genres` - List all genres with pagination, filtering, and sorting
  - **Query Parameters**:
    - `page` (integer): Page number (default: 1)
    - `per_page` (integer): Results per page (default: 9)
    - `search` (string): Search by genre name
    - `sort` (string): Sort by Name, Instrumentation, Origin, Mood, or Genre_ID
- `GET /api/genres/{genre_id}` - Get single genre details with related artists and concerts

All collection endpoints support pagination with `page` and `per_page` parameters. Filter and sort parameters are fully documented for each endpoint in Postman with example queries.

---

## 4. Models

We have 3 core models on Resonify with enhanced relationships implemented in Phase III:

### Model 1: Artists

The Artists model represents musical artists, primarily independent and emerging talent from Spotify.

**Attributes**:
- **artist_id**: Primary key (auto-increment integer)
- **Name**: Artist's display name
- **Popularity**: Spotify popularity score (0-100)
- **Genre**: Primary musical genre (string reference to Genre model)
- **Language**: Primary language of music (English/Non-English)
- **Upcoming_Event**: Boolean (0 or 1) indicating if artist has scheduled events
- **Followers**: Spotify follower count
- **Spotify_ID**: Unique Spotify identifier
- **spotify_url**: Link to Spotify profile
- **image_url**: Artist profile image
- **event_id**: Foreign key to next upcoming event (nullable)
- **genre_id**: Foreign key to Genre model (nullable)

**Connections**: 
- Artists connect to Genres via `genre_id` foreign key (many-to-one relationship)
- Artists connect to Events via `event_id` foreign key showing their next upcoming event (one-to-one relationship)
- Database enforces these relationships with foreign key constraints

### Model 2: Concerts (Events)

The Concerts model contains information about live music concerts and festivals from Ticketmaster and Eventbrite.

**Attributes**:
- **event_id**: Primary key (Ticketmaster/Eventbrite ID string)
- **Event_name**: Event/concert name
- **Date**: Event date and time (GMT timestamp)
- **Venue_name**: Venue where event takes place
- **City**: City location
- **State**: State abbreviation (nullable for international events)
- **Country**: Country name
- **url**: Ticketmaster/Eventbrite purchase link
- **Min_price**: Minimum ticket price (nullable)
- **Max_price**: Maximum ticket price (nullable)
- **event_image**: Event promotional image
- **artist_id**: Foreign key to Artist model (nullable)
- **genre_id**: Foreign key to Genre model (nullable)

**Connections**: 
- Events connect to Genres via `genre_id` foreign key (many-to-one relationship)
- Events connect to Artists via `artist_id` foreign key (many-to-one relationship)
- Genre instances display all related concerts
- Artist instances display their next upcoming concert

### Model 3: Genres

The Genres model provides comprehensive information about musical genres with enhanced metadata.

**Attributes**:
- **genre_id**: Primary key (auto-increment integer)
- **Name**: Genre name (unique)
- **Mood**: Genre mood/feeling (e.g., "Energetic", "Melancholic", "Upbeat")
- **Instrumentation**: Common instruments used in genre
- **Origin**: Geographic origin of genre
- **Subtag**: Genre subcategory classification

**Connections**: 
- Genres connect to Artists (one-to-many): Multiple artists can belong to one genre
- Genres connect to Events (one-to-many): Multiple events can feature one genre
- Genre instance pages display all related artists and concerts with counts

**Database Statistics**:
- Total Artists: 193
- Total Concerts: 57
- Total Genres: 99

---

## 5. Instances

Our instances provide detailed information when users click on a model card. Each instance page displays comprehensive information and links to related instances from other models.

### Artist Instance Pages

When users click an artist card, they see a detailed page with:
- Full artist name and profile image
- Spotify popularity score and follower count
- Primary genre (clickable link to genre page)
- Language
- "Has Upcoming Events" indicator
- Next upcoming event details (if available):
  - Event name, date, venue
  - Event location with city and country
  - Link to event instance page
  - Event promotional image
- Direct link to Spotify profile
- Back button to return to Artists page

**Example**: HammerFall (artist_id: 2)
- Popularity: 53, Followers: 692,944
- Genre: "power metal" (links to power metal genre page)
- Language: Non-English
- Next Event: "HELLOWEEN" on October 24, 2025 at O2 Arena in Praha 9, Czech Republic
- All links navigate to proper instance pages

### Concert Instance Pages

Concert instance pages display:
- Event name and promotional image
- Date and time of event (formatted for readability)
- Venue name
- City, state (if applicable), and country
- Associated artist information (if matched):
  - Artist name with link to artist page
  - Artist image
  - Spotify profile link
  - Popularity score
  - Language
- Genre classification with additional details (if matched):
  - Mood
  - Instrumentation
  - Origin
- Ticket price range (if available)
- Purchase link to Ticketmaster/Eventbrite
- Back button to return to Concerts page

**Example**: Between Friends (event_id: Z7r9jZ1A7bNJ4)
- Date: Thursday, October 23, 2025
- Location: Trees, Dallas, TX, USA
- Artist: BETWEEN FRIENDS (Popularity: 60, links to artist instance)
- Direct purchase link to Ticketmaster
- No price information available (displayed as "Price: TBA")

### Genre Instance Pages

Genre pages include:
- Genre name
- Mood descriptor (e.g., "Energetic", "Upbeat")
- Instrumentation details
- Geographic origin
- Subtag classification
- Artist count: Total number of artists in this genre
- Concert count: Total number of upcoming concerts for this genre
- Related artists grid showing artists in that genre:
  - Artist images
  - Artist names (clickable links)
  - Popularity scores
  - Paginated display
- Related concerts section:
  - Concert names, dates, and cities
  - Concert images
  - Links to concert instance pages
- Back button to return to Genres page

**Example**: drum and bass (genre_id: 22)
- Mood: Energetic
- Instrumentation: Synthesizer, Bass, Drums
- Origin: UK
- Subtag: Electronic
- Artist count: 3 artists (goddard., High Contrast, Nu-La)
- Concert count: 1 upcoming concert (Joe Goddard in Denver, November 1, 2025)

All instance pages maintain consistent styling with hover effects, responsive design, and proper image loading. The "Related Instances" sections properly query the database using foreign key relationships established in Phase III.

---

## 6. Search, Sort, and Filter Implementation

Phase III introduced comprehensive search, sort, and filter functionality across all model pages and a global search feature.

### Model-Specific Searching and Filtering

**Artists Page**:
- **Search**: Full-text search across artist names
- **Filter Options**:
  - Genre dropdown (filters artists by selected genre)
- **Sort Options**:
  - Name (A-Z, Z-A)
  - Popularity (High to Low, Low to High)
  - Followers (High to Low, Low to High)
  - Upcoming Event (Yes/No)

**Concerts Page**:
- **Search**: Full-text search across event names
- **Filter Options**:
  - Status dropdown (filters by event status)
- **Sort Options**:
  - Name (A-Z, Z-A)
  - Date (Upcoming first, Latest first)
  - Venue (A-Z, Z-A)
  - City (A-Z, Z-A)
  - Country (A-Z, Z-A)

**Genres Page**:
- **Search**: Full-text search across genre names, moods, instrumentation, and origin
- **Filter Options**:
  - Subtag dropdown (Electronic, Rock, Pop, Folk, etc.)
- **Sort Options**:
  - Name (A-Z, Z-A)
  - Instrumentation (A-Z, Z-A)
  - Origin (A-Z, Z-A)
  - Mood (A-Z, Z-A)
  - Genre_ID (Ascending, Descending)

### Global Search Implementation

Implemented a dedicated search page accessible from the homepage that searches across all three models simultaneously.

**Search Algorithm**:

**Search Fields by Model**:
- **Artists**: Name, Genre, Language
- **Concerts**: Event_name, Venue_name, City, Country
- **Genres**: Name, Mood, Instrumentation, Origin, Subtag

**Search Results Display**:
- Results grouped by model type (Artists, Concerts, Genres) with clear section headers
- Each result card displays:
  - Model type badge for easy identification
  - Instance image
  - Primary attributes (name, location, popularity, etc.)
  - Highlighted matching text (yellow background)
  - Clickable link to full instance page
- Pagination: 9 results per page per model
- Results maintain identical card styling as model pages (component code reuse)
- Total result count displayed for each model type

### Highlighting Implementation

### Backend API Implementation


All sorting and filtering options are fully documented in the Postman API documentation with example queries and expected responses.

---

## 7. Toolchains

Our development toolchain consists of the following technologies:

### Frontend
- **React 18.x**: Component-based UI framework for building interactive user interfaces
- **Vite 4.x**: Fast build tool and development server with hot module replacement
- **Bootstrap 5**: CSS framework for responsive design and pre-built components
- **React Router v6**: Client-side routing for navigation between pages
- **JavaScript/ES6+**: Primary programming language
- **Axios**: HTTP client for making API requests
- **React Testing Library**: Component testing framework
- **Jest**: JavaScript testing framework for unit tests
- **Selenium WebDriver**: Browser automation for acceptance testing
- **HTML5 & CSS3**: Markup and styling

### Backend
- **Python 3.10+**: Server-side programming language
- **Flask 3.x**: Lightweight web framework for building RESTful API
- **SQLAlchemy 2.x**: ORM (Object-Relational Mapping) for database operations
- **PyMySQL**: MySQL database driver for Python
- **Flask-CORS**: Cross-origin resource sharing middleware
- **python-dotenv**: Environment variable management for configuration
- **pytest**: Python testing framework for backend tests
- **unittest**: Built-in Python testing module

### Database
- **MySQL 8.0**: Relational database management system
- **Google Cloud SQL**: Cloud-hosted MySQL database instance
- **Foreign Key Constraints**: Database-level enforcement of relationships between models

### Testing Tools
- **Postman**: API endpoint testing and documentation generation
- **Newman**: Command-line Postman test runner for CI/CD integration
- **Jest**: Frontend unit testing (10+ tests implemented)
- **Selenium**: Frontend acceptance testing (10+ tests implemented)
- **pytest**: Backend endpoint testing (15+ tests implemented)

### Development Tools
- **Node.js & npm**: JavaScript runtime and package manager
- **pip**: Python package manager
- **Git**: Version control system
- **GitLab**: Repository hosting and CI/CD platform
- **GitLab CI/CD**: Automated testing and deployment pipeline
- **VS Code**: Primary code editor
- **Docker**: Containerization for consistent development environments
- **Docker Compose**: Multi-container orchestration for local development

### Build & Deployment
- **AWS S3**: Static website hosting for frontend
- **AWS CloudFront**: Content delivery network (CDN) for global distribution
- **AWS EC2**: Backend server hosting
- **Nginx**: Reverse proxy and load balancer
- **Gunicorn**: WSGI HTTP server for serving Flask application
- **SSL/TLS**: HTTPS encryption via Let's Encrypt

### Makefile Commands

We created a Makefile to simplify common development tasks:
```makefile
install:
    npm install
    pip install -r requirements.txt

dev:
    npm run dev

build:
    npm run build

run-backend:
    python app.py

docker-up:
    docker-compose up --build

docker-down:
    docker-compose down
```

GitLab CI/CD pipeline automatically tests and deploys changes pushed to the main branch, running all unit tests, acceptance tests, and API tests before deployment to ensure code quality and prevent regressions.

---

## 8. Hosting

### Frontend Hosting
The frontend is hosted on **AWS S3** as a static website with **AWS CloudFront** as the content delivery network.

**Configuration**:
- S3 Bucket: `resonify-website-bucket`
- Public read access enabled for website files
- Static website hosting enabled on bucket
- CloudFront distribution for global CDN with HTTPS support
- Custom domain: `www.resonify.me` and `resonify.me`

**Deployment Process**:
1. Build production bundle: `npm run build` (creates optimized `dist/` folder)
2. Upload to S3: `aws s3 sync dist/ s3://resonify-website-bucket`
3. Invalidate CloudFront cache: `aws cloudfront create-invalidation --distribution-id E123456 --paths "/*"`
4. Changes appear on live site within 5-10 minutes

**Challenge**: CloudFront caches files for 24 hours by default, so changes don't appear immediately. We solved this by invalidating the cache after every deployment, though this incurs a small AWS cost per invalidation.

### Backend Hosting
The backend Flask API is hosted on an **AWS EC2** instance.

**Configuration**:
- EC2 instance type: t2.micro (free tier)
- Running Gunicorn with 4 worker processes
- Nginx reverse proxy for port 80/443 handling
- API accessible at: `https://resonify.me/api`

**Security**:
- SSL/TLS encryption enabled via Let's Encrypt
- Automatic certificate renewal configured
- Security groups restrict access to necessary ports only
- Environment variables stored securely, not in version control

### Database Hosting
The MySQL database is hosted on **Google Cloud SQL**.

**Configuration**:
- Cloud SQL instance with MySQL 8.0
- Private IP connectivity for enhanced security
- Automated daily backups
- Connection pooling for efficient resource usage

**Security**:
- Database credentials stored in `.env` file (not committed to Git)
- Production secrets managed securely
- Authorized networks: Only EC2 backend servers can connect
- Encrypted connections via SSL/TLS

---

## 9. Backend Implementation

We implemented our backend using **Flask** as our web framework and **MySQL** as our database, hosted on Google Cloud SQL.

### Database Setup

**Database Schema**:
- Created MySQL database with 3 main tables: `artist`, `concert`, and `genres`
- Used SQLAlchemy for ORM (Object-Relational Mapping) to interact with database
- Connection string stored in environment variable for security
- Database schema designed with proper data types and constraints:
  - `artist_id` (INT, auto-increment primary key)
  - `event_id` (VARCHAR, Ticketmaster/Eventbrite ID as primary key)
  - `genre_id` (INT, auto-increment primary key)
- Foreign key relationships established:
  - Artists reference Genres via `genre_id`
  - Artists reference Events via `event_id` (next upcoming event)
  - Events reference Artists via `artist_id`
  - Events reference Genres via `genre_id`

### RESTful API Design

**API Principles**:
- All endpoints follow REST conventions (GET for retrieval)
- Consistent JSON response format with pagination metadata:
```json
{
  "current_page": 1,
  "total_pages": 6,
  "total_items": 193,
  "artists": [...]
}
```
- Error responses include descriptive error messages and proper HTTP status codes (400, 404, 500)
- CORS enabled for frontend communication from different origin

### Pagination Implementation

**Pagination Features**:
- Every collection endpoint supports pagination with `page` and `per_page` query parameters
- Default: 9 instances per page (matching frontend grid layout)
- Implemented using SQL LIMIT and OFFSET:
```python
offset = (page - 1) * per_page
query = query.limit(per_page).offset(offset)
```
- Response includes:
  - `current_page`: Current page number
  - `total_pages`: Calculated total number of pages
  - `total_items`: Total count of matching items
  - Enables frontend to build pagination controls

---

## 10. Data Scraping

We scraped data from 3 external sources to populate our database with real, up-to-date information.

### Source 1: Spotify Web API

**Implementation**: Used `api/spotifyAPI.py` script

**Authentication**: OAuth2 client credentials flow with API key

**Data Collected**: Artist names, genres, popularity scores, images, follower counts, Spotify URLs

**Challenges**: 
- Rate limiting (1000 requests/hour) required adding delays between requests
- Not all artists have complete metadata, needed null value handling

**Result**: Collected 193 artist instances across multiple genres

### Source 2: Ticketmaster and Eventbrite APIs

**Implementation**: Used `api/ticketmasterAPI.py` and similar scripts

**Authentication**: API key in query parameter

**Data Collected**: Event names, dates, venues, locations, pricing, genres, images, purchase URLs

**Challenges**: 
- Inconsistent price data (not all events have prices listed)
- Timezone conversions required for standardized date storage
- Matching event data to existing artists/genres required fuzzy string matching

**Result**: Collected 57 concert instances across multiple locations

### Source 3: Last.fm API

**Implementation**: Used `api/lastfmAPI.py` script

**Authentication**: API key in query parameter

**Data Collected**: Genre names, popularity metrics, mood, instrumentation, origin, subtags

**Challenges**: 
- Not all genres have complete metadata, required manual curation
- Needed to standardize genre names for matching with artists/events

**Result**: Collected 99 genre instances with comprehensive metadata

### Data Pipeline Process

1. Run scraping scripts: `python api/spotifyAPI.py`, etc.
2. Scripts fetch data from external APIs with rate limiting
3. Parse JSON responses and extract needed fields
4. Validate data (check for required fields, handle missing values)
5. Transform data to match our database schema
6. Insert into MySQL database using SQLAlchemy ORM
7. Log success/failure for each insertion for debugging
8. Handle duplicates using UPSERT logic (insert or update if exists)

### Data Quality Measures

- **Deduplication**: Used unique IDs from source APIs (spotify_id, event_id from Ticketmaster)
- **Validation**: Checked for required fields before insertion, skipped incomplete records
- **Cleaning**: Removed special characters, trimmed whitespace, standardized formats
- **Image URLs**: Validated URLs to ensure they return valid images
- **Relationship Matching**: Implemented fuzzy matching algorithms to connect artists, events, and genres

---

## 11. Challenges and Solutions

Throughout Phase III development, we encountered several technical challenges that required creative problem-solving.

### Challenge 1: Google-Like Search Implementation

**Problem**: Implementing a relevance-based search algorithm that mimics Google's behavior was complex. We needed to:
- Match exact phrases with highest priority
- Handle multi-word queries intelligently
- Rank results by relevance
- Search across multiple models and fields simultaneously

**Solution**: We developed a custom relevance scoring system:
1. Split search queries into individual terms and preserve the full phrase
2. Search each model's text fields using SQL ILIKE for case-insensitive matching
3. Assign relevance scores based on match type:
   - Exact phrase match: 100 points
   - All words present (non-contiguous): 75 points
   - Individual word matches: 50 points per word
4. Aggregate results from all models, sort by relevance score
5. Group results by model type for clear presentation

This approach gave us Google-like search results where the most relevant matches appear first.

### Challenge 2: Database Query Optimization

**Problem**: Our initial implementation of filtering and sorting caused issues:
- Some queries were returning incorrect results
- Complex joins between artists, events, and genres were slow
- Inconsistent handling of NULL values in foreign keys
- Pagination was breaking when combined with multiple filters

**Solution**: We restructured our database queries:
1. **Fixed NULL Handling**: Added explicit NULL checks in SQL queries:
```python
query = query.filter((Artist.genre_id == genre_id) | (Artist.genre_id.is_(None)))
```

2. **Optimized Joins**: Instead of complex multi-table joins, we:
   - Used separate queries for related data
   - Cached frequently accessed relationships
   - Added database indexes on foreign key columns

This resolved our query issues and significantly improved search performance.

## 12. Architecture and Navigation

### Website Architecture

Our website follows a **cyclical graph structure** with interconnected models:
- **Home Page** (`/`): Entry point with hero section, featured artists, and upcoming events
- **Artists Page** (`/artists`): Grid of 25 artist cards per page
  - Clicking an artist → **Artist Instance Page** (`/artists/{id}`)
  - Artist instance links to → Genre page and related events
- **Events Page** (`/events`): Grid of 25 event cards per page
  - Clicking an event → **Event Instance Page** (`/events/{id}`)
  - Event instance links to → Genre page and related artists
- **Genres Page** (`/genres`): Grid of 25 genre cards per page
  - Clicking a genre → **Genre Instance Page** (`/genres/{id}`)
  - Genre instance shows → Related artists and events
- **About Page** (`/about`): Team information and GitLab statistics
- **Navigation Bar**: Present on every page, provides quick access to all model pages and home/about pages. Responsive design collapses to hamburger menu on mobile.

**Instance Relationships**:
- Every artist instance has a genre → links to that genre's page
- Every event instance has a genre → links to that genre's page
- Every genre instance shows related artists → links to artist pages
- Future: Artists will link to events they're performing at (via junction tables)

This creates a web of interconnected content where users can naturally explore related instances across models.

**Folder Structure**:
```
frontend/
├── public/          # Static assets (images, icons)
├── src/
│   ├── api/         # API service layer
│   ├── components/  # Reusable React components (Navbar, Cards, SearchBar)
│   ├── pages/       # Page components (Artists, Concerts, Genres, Home, About, Search)
│   ├── styles/      # CSS stylesheets
│   ├── App.jsx      # Main application component with routing
│   └── main.jsx     # Application entry point
├── index.html       # HTML template
└── package.json     # Dependencies and scripts
```
---

**13. Testing**
Phase III implemented comprehensive testing across all layers of the application to ensure reliability and correctness.
**Frontend Unit Tests (Jest/React Testing Library)**
Implemented 10+ unit tests covering:
-   Component rendering tests
-   Search functionality tests
-   Filter and sort logic tests
-   Pagination component tests
-   API service layer tests
-   State management tests

**Frontend Acceptance Tests (Selenium)**
Implemented 10+ acceptance tests covering:
- User navigation flows
- Search functionality end-to-end
- Filter and sort interactions
- Pagination navigation
- Instance page navigation
- Cross-model linking verification

**Backend Unit Tests (pytest)**
Implemented 15+ backend tests covering:
- All API endpoints (GET requests)
- Pagination functionality
- Filter and sort query parameters
- Database query logic
- Error handling (404, 400, 500 responses)
- Data validation

**API Tests (Postman/Newman)**
Implemented comprehensive Postman collection with 20+ tests covering:
- All GET endpoints for each model
- Query parameter validation
- Response schema validation
- Error response testing
- Performance benchmarking
- Search functionality
- Filter and sort combinations

## 14. Visualizations
In the backend, we have a file called visualizationData.py containing three helper functions.
The helpers, getGenreTypeCount, getGenreOrigin, and getConcertInstrumentation, all open their
own SQLAlchemy connections and run a query over the genre data, and return the objects. These
are called as part of some flask endpoints that query the data and return a jsonstring of the result.

In the frontend, we take these calls into some wrappers (fetchGenreCounts, fetchGenreOrigin, fetchConcertInstrumentation), which call the endpoints and return the json. These wrappers 
are called within Visualization.jsx and ProviderVisualization.jsx, which have react hooks to
fetch and render the data into different graphs.

The visualizations themselves are reusable d3 components, with a bar chart for the genre counts
by subtag, pie chart for genre origins, and a single stacked bar chart for percentages of
instrumentation. The components receive the array of names to values as props, then bind to
specific svg images with custom axes and scales. Additionally, we made sure to eliminate any
sync or caching issues by always clearing the svg before rendering data again if changes were
made. We also made sure to handle large amounts of data by dynamically sizing the graphs to top
n categories.


15. Conclusion
Resonify Phase III successfully delivered a comprehensive music discovery platform with advanced search, filter, and sort capabilities. We implemented a Google-like search algorithm that searches across all three models (Artists, Concerts, Genres) with relevance-based ranking and result highlighting.



