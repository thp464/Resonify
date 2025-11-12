# Resonify Technical Report - Phase II

**Team Members**: Nathan Tran, Andy Nguyen, Thai Pham, Aaron Zhao, Arnav Bhasin  
**Group**: 55090_03  
**Website**: https://www.resonify.me

---

## 1. Purpose/Motivation

Resonify serves as a central hub connecting music lovers with local, independent, and typically "underground" artists. The purpose of this platform is threefold:

1. **Increase Awareness**: Shine a spotlight on under-represented musical artists who lack mainstream visibility and struggle to reach wider audiences beyond algorithm-driven recommendations.

2. **Support Local Communities**: Connect users with live music events happening in their area, helping them discover concerts and festivals featuring independent artists.

3. **Expand Musical Horizons**: Help users discover new artists and genres authentically, moving beyond the echo chamber of mainstream streaming platforms.

The motivation stems from the difficulty independent artists face in reaching audiences and the challenge music enthusiasts encounter when trying to discover authentic, non-mainstream talent. By aggregating data from Spotify, Ticketmaster, and Last.fm, Resonify creates a comprehensive directory that benefits both artists seeking exposure and fans seeking discovery.

---

## 2. User Stories

We implemented 5 key user stories for Phase II:

We were given feedback on several aspects of the site that needed improvement. One of the main items was removing the term “underserved” from the artists page, so we updated the total count to simply display “artists” to keep the language neutral. Another task involved improving text readability against the multi-colored background, and we also made the About Us page consistent with the backgrounds on the other pages. We added a back button to all instance pages to make it easier for users to navigate and backtrack through links. Finally, we ensured that all clickable links now navigate to the top of each page so that page titles are visible first instead of random content.

---

## 3. API Documentation

The API documentation for Resonify was created using Postman and is accessible at the following locations:

- **Postman Documentation**:https://documenter.getpostman.com/view/47081287/2sB3QRondg
- **API Base URL**: `https://api.resonify.me/api`

The documentation includes detailed information for all endpoints with example requests and responses. All endpoints follow RESTful conventions and return consistent JSON structures with pagination metadata.

### Key Endpoints:

**Artists**:
- `GET /api/artists` - List all artists with pagination and filtering
- `GET /api/artists/{id}` - Get single artist details

**Events**:
- `GET /api/events` - List all events with pagination and filtering
- `GET /api/events/{id}` - Get single event details

**Genres**:
- `GET /api/genres` - List all genres with pagination
- `GET /api/genres/{id}` - Get single genre details

All collection endpoints support pagination with `page` and `per_page` parameters. Filter and sort parameters are documented for each endpoint in Postman.

---

## 4. Models

We have 3 core models on Resonify:

### Model 1: Artists

The Artists model represents musical artists, primarily independent and emerging talent from Spotify. 

**Attributes**:
- **Name**: Artist's display name
- **Popularity**: Spotify popularity score (0-100)
- **Genre**: Primary musical genre
- **Language**: Primary language of music
- **Upcoming_Event**: Boolean indicating if artist has scheduled events
- **Spotify_ID**: Unique Spotify identifier
- **Image_URL**: Artist profile image
- **Spotify_URL**: Link to Spotify profile
- **Followers**: Spotify follower count

**Connections**: Artists connect to Genres (by genre name) and Events (via Upcoming_Event flag and future junction tables).

### Model 2: Events

The Events model contains information about live music concerts and festivals from Ticketmaster.

**Attributes**:
- **Name**: Event/concert name
- **Date**: Event date and time
- **Venue_name**: Venue where event takes place
- **City**: City location
- **State**: State abbreviation (e.g., "TX")
- **Country**: Country code
- **Genre**: Musical genre of event
- **Min_price**: Minimum ticket price
- **Max_price**: Maximum ticket price
- **URL**: Ticketmaster purchase link
- **Image_URL**: Event promotional image

**Connections**: Events connect to Genres (by genre name) and Artists (future: through artist_events junction table showing which artists perform at which events).

### Model 3: Genres

The Genres model provides comprehensive information about musical genres from Last.fm.

**Attributes**:
- **Name**: Genre name (unique)
- **Reach**: Total listener reach/popularity metric
- **Total**: Number of artists in this genre
- **Wiki_summary**: Short Wikipedia description
- **Wiki_content**: Full Wikipedia article content

**Connections**: Genres connect to Artists (artists in that genre) and Events (events featuring that genre). Currently connected via string matching on genre names; future phases will use many-to-many junction tables.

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
- Direct link to Spotify profile
- Related events section (currently empty, Phase III will populate via junction tables)

**Example**: Arctic Monkeys (artist_id: 1)
- Shows popularity of 85, genre "Rock" (links to Rock genre page)
- Displays profile image from Spotify
- Links to their Spotify artist page
- Shows they have upcoming events

### Event Instance Pages

Event instance pages display:
- Event name and promotional image
- Date and time of event
- Venue name and full address
- City, state, and country
- Genre classification (clickable link to genre page)
- Ticket price range (minimum to maximum)
- Purchase link to Ticketmaster
- Related artists section (Phase III will show performing artists)

**Example**: Austin City Limits Music Festival (event_id: vvG1YZKS8xmKdI)
- Date: November 15, 2025
- Location: Zilker Park, Austin, TX
- Price range: $75 - $350
- Genre: Rock (links to Rock genre page)

### Genre Instance Pages

Genre pages include:
- Genre name
- Reach metric (popularity/listener count)
- Total number of artists in genre
- Wikipedia summary (short description)
- Full Wikipedia content (expandable for history and details)
- Related artists grid showing top artists in that genre
- Related events section (Phase III)

**Example**: Rock (genre_id: 1)
- Reach: 15,000,000 listeners
- Total: 145 artists
- Shows top rock artists like Arctic Monkeys, The Strokes
- Full Wikipedia article about rock music history

All instance pages include images and maintain consistent styling with hover effects and responsive design.

---

## 6. Toolchains

Our development toolchain consists of the following technologies:

### Frontend
- **React 18.x**: Component-based UI framework
- **Vite 4.x**: Fast build tool and development server with hot module replacement
- **Bootstrap 5**: CSS framework for responsive design
- **React Router v6**: Client-side routing between pages
- **JavaScript/ES6+**: Primary programming language
- **HTML5 & CSS3**: Markup and styling

### Backend
- **Python 3.10+**: Server-side programming language
- **Flask 3.x**: Lightweight web framework for RESTful API
- **SQLAlchemy 2.x**: ORM for database operations
- **PyMySQL**: MySQL database driver
- **Flask-CORS**: Cross-origin resource sharing middleware
- **python-dotenv**: Environment variable management

### Database
- **Google Cloud SQL**: MySQL database hosted in the cloud

### Development Tools
- **Node.js & npm**: JavaScript runtime and package manager
- **pip**: Python package manager
- **Git**: Version control system
- **GitLab**: Repository hosting and CI/CD
- **Postman**: API testing and documentation
- **VS Code**: Primary code editor
- **Docker**: Containerization for consistent environments

### Build & Deployment
- **Docker Compose**: Multi-container orchestration
- **AWS S3**: Static website hosting for frontend
- **AWS CloudFront**: Content delivery network (CDN)
- **AWS EC2/Elastic Beanstalk**: Backend server hosting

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

GitLab CI/CD pipeline automatically tests and deploys changes pushed to the main branch.

---

## 7. Hosting

### Frontend Hosting
The frontend is hosted on **AWS S3** as a static website with **AWS CloudFront** as the content delivery network.

**Configuration**:
- S3 Bucket: `resonify-website-bucket`
- Public read access enabled for website files
- Static website hosting enabled on bucket
- CloudFront distribution for global CDN with HTTPS
- Custom domain: `www.resonify.me`

**Deployment Process**:
1. Build production bundle: `npm run build` (creates optimized `dist/` folder)
2. Upload to S3: `aws s3 sync dist/ s3://resonify-website-bucket`
3. Invalidate CloudFront cache: `aws cloudfront create-invalidation --distribution-id E123456 --paths "/*"`
4. Changes appear on live site within 5-10 minutes

**Challenge**: CloudFront caches files for 24 hours by default, so changes don't appear immediately. We solved this by invalidating the cache after every deployment, though this incurs a small AWS cost per invalidation.

### Backend Hosting
The backend Flask API is currently running on an **AWS EC2** instance for development. For production, we plan to use **AWS Elastic Beanstalk** for easier scaling and management.

**Configuration**:
- EC2 instance type: t2.micro (free tier)
- Running Gunicorn with 4 workers
- Nginx reverse proxy for port 80/443
- API accessible at: `https://api.resonify.me`

### Database Hosting
The MySQL database is hosted on **Google Cloud**.

**Configuration**:

**Security**:
- Database credentials stored in `.env` file (not committed to Git)
- Production secrets managed via AWS Secrets Manager
- Security group allows connections only from EC2 backend servers
- Encrypted connections via SSL/TLS

### Domain Configuration


The website automatically updates every time we push changes to the main branch of our GitLab repository through the CI/CD pipeline. If there are deployment issues, we see them in the AWS Amplify/EC2 dashboard with error logs for debugging.

---

## 8. Architecture of Website
# Architecture
  Folder/File Structure: 
      The "frontend" folder (really need to think a better name) contain all the actual code that makes up the website. Everything else is either configuration files or documentation.

  Inside "frontend":
      ./index.html - is the html page that our React files use to display content on the website via routes.

      ./public - a folder containing shared meida used on the website. Currently, it contain profile picture of group members

      ./src - a folder containing the source code (API logic, React components, CSS styles, ect...)

      ./src/api - a folder containing API logic

      ./src/components - a folder containing commonly used website components (i.e. navbar)

      ./src/data - a folder containing data use by our React files

      ./src/pages - a folder containing individual pages of Resonify

      ./src/styles - a folder containing CSS styles

      ./app.jsx, ./main.jsx - main two react files that render and connect our react files to index.html
      
### Navigation Structure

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

**Navigation Bar**: Present on every page, provides quick access to all model pages and home/about pages. Responsive design collapses to hamburger menu on mobile.

**Instance Relationships**:
- Every artist instance has a genre → links to that genre's page
- Every event instance has a genre → links to that genre's page
- Every genre instance shows related artists → links to artist pages
- Future: Artists will link to events they're performing at (via junction tables)

This creates a web of interconnected content where users can naturally explore related instances across models.

---

## 9. Challenges
- Some challenges we faced were just how finicky some of the hosting tools were. Setting up MySQL on Google Cloud
and allowing for other to utilize took a while, and so did hosting our backend on AWS Elastic Beanstalk and allow it
to communicate the api to anything that needed it. While these took a while and were challenging to navigate,
we were able to overcome them by trying different things until they worked.

### Backend Implementation

We implemented our backend using **Flask** as our web framework and **MySQL** as our database, hosted on Google Cloud.

**Database Setup**:
- Created MySQL database with 3 main tables: `artist`, `event`, and `genres`
- Used SQLAlchemy for ORM (Object-Relational Mapping) to interact with database
- Connection string stored in environment variable for security
- Database schema designed with proper data types and constraints:
  - `artist_id` (INT, auto-increment primary key)
  - `event_id` (VARCHAR, Ticketmaster ID as primary key)
  - `genre_id` (INT, auto-increment primary key)

**RESTful API Design**:
- All endpoints follow REST conventions (GET for retrieval)
- Consistent JSON response format with pagination metadata:
```json
{
  "page": 1,
  "per_page": 25,
  "total": 150,
  "total_pages": 6,
  "data": [...]
}
```
- Error responses include descriptive error messages and proper HTTP status codes (400, 404, 500)
- CORS enabled for frontend communication

**Pagination Implementation**:
- Every collection endpoint supports pagination with `page` and `per_page` query parameters
- Default: 25 instances per page (max 100)
- Implemented using SQL LIMIT and OFFSET:
```python
offset = (page - 1) * per_page
query = query.limit(per_page).offset(offset)
```
- Response includes total count and calculated total_pages for frontend pagination controls

### Data Scraping

We scraped data from 3 sources to populate our database:

**Source 1: Spotify Web API**
- **Implementation**: Used `api/spotifyAPI.py` script
- **Authentication**: OAuth2 client credentials flow with API key
- **Data Collected**: Artist names, genres, popularity scores, images, follower counts, Spotify URLs
- **Method**: 
  1. Search for artists by genre: `/v1/search?type=artist&q=genre:rock&limit=50`
  2. For each artist, fetch detailed info: `/v1/artists/{id}`
  3. Extract relevant fields and store in list
  4. Write to database using SQLAlchemy insert statements
- **Challenges**: Rate limiting (1000 requests/hour), required adding delays between requests
- **Result**: Collected ~150 artist instances across multiple genres

**Source 2: Ticketmaster Discovery API**
- **Implementation**: Used `api/ticketmasterAPI.py` script
- **Authentication**: API key in query parameter
- **Data Collected**: Event names, dates, venues, locations, pricing, genres, images, purchase URLs
- **Method**:
  1. Search events by location: `/discovery/v2/events?city=Austin&classificationName=music`
  2. Loop through result pages (20 events per page)
  3. Parse embedded venue data for location details
  4. Extract price ranges from priceRanges array
  5. Insert into database with event_id as primary key
- **Challenges**: Inconsistent price data (not all events have prices), timezone conversions
- **Result**: Collected ~87 event instances in Texas area

**Source 3: Last.fm API**
- **Implementation**: Used `api/lastmfAPI.py` script
- **Authentication**: API key in query parameter
- **Data Collected**: Genre names, popularity metrics (reach/listeners), Wikipedia content
- **Method**:
  1. Fetch top tags (genres): `/2.0/?method=chart.getTopTags&limit=100`
  2. For each tag, get detailed info: `/2.0/?method=tag.getInfo&tag={name}`
  3. Extract reach (listener count) and wiki content
  4. Clean HTML formatting from wiki text
  5. Insert into genres table
- **Challenges**: Not all genres have Wikipedia content, required handling null values
- **Result**: Collected ~78 genre instances with metadata

**Data Pipeline Process**:
1. Run scraping scripts: `python api/spotifyAPI.py`, etc.
2. Scripts fetch data from external APIs
3. Parse JSON responses and extract needed fields
4. Validate data (check for required fields, handle missing values)
5. Transform data to match our database schema
6. Insert into MySQL database using SQLAlchemy
7. Log success/failure for each insertion
8. Handle duplicates using UPSERT logic (insert or update if exists)

**Data Quality**:
- Deduplication: Used unique IDs from source APIs (spotify_id, event_id from Ticketmaster)
- Validation: Checked for required fields before insertion
- Cleaning: Removed special characters, trimmed whitespace, standardized formats
- Image URLs: Validated URLs return 200 status before storing

### Frontend Implementation

**Component Architecture**:
- Built reusable components in `src/components/` for consistency
- Page components in `src/pages/` use these building blocks
- Service layer in `src/services/api.js` centralizes all API calls

**State Management**:
- Used React's `useState` hook for component state (pagination, filters, data)
- Used `useEffect` hook for data fetching on component mount
- Example from Artists.jsx:
```javascript
const [artists, setArtists] = useState([]);
const [page, setPage] = useState(1);
const [filters, setFilters] = useState({});

useEffect(() => {
  fetchAllArtists({ page, ...filters }).then(data => {
    setArtists(data.data);
  });
}, [page, filters]);
```

**Routing**:
- React Router v6 for client-side navigation
- Route definitions in `App.jsx`:
```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/artists" element={<Artists />} />
  <Route path="/artists/:id" element={<ArtistPage />} />
  <Route path="/events" element={<Events />} />
  <Route path="/events/:id" element={<EventPage />} />
  <Route path="/genres" element={<Genres />} />
  <Route path="/genres/:id" element={<GenrePage />} />
  <Route path="/about" element={<About />} />
</Routes>
```

**Related Instances**:
- Artist pages link to genre page (click on genre name)
- Genre pages display grid of related artists (up to 20 artists per genre)
- Event pages link to genre page
- Future: Artist pages will show events they're performing at (Phase III with junction tables)
- Implementation: Fetch related data in instance page's `useEffect`, pass artist IDs or event IDs to API call

**Responsive Design**:
- Bootstrap grid system for responsive layouts
- Custom media queries for mobile optimization
- Tested on desktop (1920x1080), tablet (768x1024), and mobile (375x667) resolutions

---

## Conclusion

Resonify successfully connects music lovers with independent artists and live events through a comprehensive web platform. We implemented a full-stack solution with React frontend, Flask backend, and MySQL database, scraped data from three major APIs, and deployed to AWS infrastructure.

Phase II delivered core functionality including pagination, filtering, sorting, and model relationships. Future phases will implement many-to-many relationships via junction tables, search functionality, user accounts, and personalized recommendations.

For questions or to contribute, visit our GitLab repository or contact the team.