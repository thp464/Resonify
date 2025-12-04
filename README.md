# Canvas / Slack group number
- 55090_03

# Team Members
| Member | EID | GitLab ID |
| ------ | ------ | ------ |
| **Nathan Tran** | ndt567 | @nathantr |
| **Andy Nguyen** | abn677 | @abn677 |
| **Thai Pham** | thp464 | @thp464 |
| **Aaron Zhao** | yz28676 | @ybz777 |
| **Arnav Bhasin** | ab78845 | @arnav.b7 |

**Website Link:**
 www.resonify.me

 **Backend API Link**
 https://resonify.me/api

 **API Documentation Link**
 https://documenter.getpostman.com/view/47081287/2sB3QRondg

# Phase 4

**Git SHA:** 7db8247ada67f256733b2c42121e4ecfe02516e1  

**GitLab Pipeline:** https://gitlab.com/cs373-group-55090_03/cs373-fall-2025-55090_03/pipelines

**Phase Leader:** Aaron Zhou  
*Responsibilities:*
- Facilitating communication within grooup
- Spearheading responsibilities
- Organizing presentation


# Completion Time
| Member | Estimated (hours) | Actual (hours) |
| ------ | ------ | ------ |
| **Nathan Tran** | 2 | 2 |
| **Andy Nguyen** | 2 | 2 |
| **Thai Pham** | 2 | 2 |
| **Aaron Zhao** | 2 | 2 |
| **Arnav Bhasin** | 2 | 2 |  

# Phase 3

**Git SHA:** 27344cbbb23ea2dbb3e276fa364b87aa438d859c

**GitLab Pipeline:** https://gitlab.com/cs373-group-55090_03/cs373-fall-2025-55090_03/pipelines

**Phase Leader:** Thai Pham  
*Responsibilities:*
- Organizing meetings and responsibilities
- Creating issues and keeping track of features
- Facilitating communication within group
- Specifically repsonsible for refining all unit test, API, and API documentation.


# Completion Time
| Member | Estimated (hours) | Actual (hours) |
| ------ | ------ | ------ |
| **Nathan Tran** | 6 | 5 |
| **Andy Nguyen** | 8 | 9 |
| **Thai Pham** | 6 | 5 |
| **Aaron Zhao** | 7 | 9 |
| **Arnav Bhasin** | 7 | 0 |  

**User Stories**  
- Expected time: 4 hours
- Actual time: 4 hours

# Comments
Testing the new filter, search, and sorting features to ensure they worked correctly ended up being
the biggest time sink. Additionally, refining the old unit tests to reflect changes in the current
implementation and making sure all test cases passed took up most of the time as well.

# Phase 2

**Git SHA:** 8ba1596570438ddd523d2f48f4287fc74a423905

**GitLab Pipeline:** https://gitlab.com/cs373-group-55090_03/cs373-fall-2025-55090_03/pipelines

**Phase Leader:** Andy Nguyen  
*Responsibilities:*
- Organizing meetings and managing team tasks
- Creating issues and tracking project features
- Facilitating communication within the group
- Specifically responsible for integrating the database, designing and managing instance pages,and ensuring smooth data flow between backend and frontend systems


# Completion Time
| Member | Estimated (hours) | Actual (hours) |
| ------ | ------ | ------ |
| **Nathan Tran** | 10 | 20 |
| **Andy Nguyen** | 10 | 30 |
| **Thai Pham** | 9 | 23 |
| **Aaron Zhao** | 8 | 21 |
| **Arnav Bhasin** | 7 | 1 |  

**User Stories**  
- Expected time: 4 hours
- Actual time: 3 hours

# Comments
Setting up the database and making sure it worked correctly on the AWS-deployed site ended up being
the biggest time sink. Debugging connection issues, configuring the environment, and ensuring the
backend API communicated properly with the frontend took up most of the time as well.

# Phase 1

**Git SHA:** 0b611e596d7701abdc9724876b8b5d4abb8ad0ff

**GitLab Pipeline:** https://gitlab.com/cs373-group-55090_03/cs373-fall-2025-55090_03/pipelines

**Phase Leader:** Nathan Tran  
*Responsibilities:*
- Organizing meetings and responsibilities
- Creating issues and keeping track of features
- Facilitating communication within group
- Specifically responsible for AWS deployment and hosting, GitLab API integration, and GitLab CI/CD


# Completion Time
| Member | Estimated (hours) | Actual (hours) |
| ------ | ------ | ------ |
| **Nathan Tran** | 8 | 10 |
| **Andy Nguyen** | 10 | 11 |
| **Thai Pham** | 9 | 11 |
| **Aaron Zhao** | 8 | 10 |
| **Arnav Bhasin** | 7 | 1 |  

**User Stories**  
- Expected time: 3 hours
- Actual time: 2 hours

# Comments
Learning React and Bootstrap on the go was signifcant a time consumer. The most sigificnat time consumer was definetly styling pages and debugging.

# Proposal

## Name of the Project (alphanumeric, no spaces, max 32 chars; this will also be your URL)
Resonify


## The Proposed Project
Resonify (resonate and amplify) is a project that enables users to discover musical artists they may enjoy and attend live music events in their area, supporting small artists and engaging users in their local live music scene.


## URLs of at least three data sources that you will programmatically scrape (at least one must be a RESTful API) (be very sure about this)
- Spotify API (Artists, songs, albums): https://developer.spotify.com/documentation/web-api
- SoundCloud API (Artists, songs): https://developers.soundcloud.com/docs/api/guide
- Ticketmaster API (Local events): https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/
- Last.fm API (Genres and Tags): https://www.last.fm/api


## At least three models
- Genre
- Artist
- Concerts/Events


## Estimate of the number of instances of each model
- Genre: ~ 20
- Artist: ~ 200
- Concert/Event/Venue: ~ 100


## Describe five of those attributes for each model that will be on the cards, and that you can filter or sort by

### Genre
- Origin/Era/Cultural
- Name
- Instrumentation (acoustic, electric, ensemble)
- Subtag (e.g., indie rock, lo-fi, etc..)
- Mood/Vibes (Tags?)

### Artist
- Name
- Genre
- Upcoming Events (existence of upcoming events)
- Followers
- Popularity

### Concerts/Event
- Location
- Time
- Ticket purchase/availability
- Capacity/Size of Venue
- Name


## Instances of each model must connect to instances of at least two other models

### Genre
- Artists: Genres that artists create
- Concerts/Events: Genres that will be played at a concert/event


### Artist
- Genre: Artists that play specific genres
- Concerts/Events: Concerts/Events that will play specific genres


### Concert/Event
- Genre: Concerts/Events that will play specific genres
- Artists: Concerts/Events that an artist will perform at


## Describe two types of media for each model
- Genre: Musical samples, pictures, videos
- Artist: Musical samples, pictures, videos
- Concerts/Events: Pictures, videos, maps, links to ticket purchasing


## Describe three questions that your site will answer
- Which small and independent artists in my city are performing live, and where can I find them?
- How can I discover new music from underrepresented artists by metrics such as genre, popularity, and language?
- What affordable and accessible live events feature these underrepresented artists, and how can I attend?
