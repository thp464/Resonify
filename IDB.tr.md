# Technical Report

# Website Overview, Purposes, and Motivation:
    Resonify is website that serve as a central hub to connect music-lovers to their local, typically "underground" artist. The motivation is to increase awareness for under-represented musical artist, support the local community, and expand an user music catalog. Read through the README for more description regrading Resonify.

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

# Tool Chains:
    Resonify is built using React and Bootstrap for the frontend, and Javascript for the backend and API. The website requires npm, vite bundler, and node.js to run. Look at the Makefile for install and run commands. We use GitLab to house and version control our codebase.

# API & Documentation
    For the About page, we utilized GitLab's API and React's useEffect and useState hooks in order to
    live update the page when it loads with data from the GitLab API, such as number of commits and 
    number of issues per person/the entire project. We fetch the data nd store it in state, so the page
    can update in real-time. The Resonify API is RESTful and returns JSON data, providing three main
    endpoints: GET /artist (fetch artists, with optional filters by genre or language), POST /artist
    (add a new artist with details like name, genre, and popularity), and GET /concerts (retrieve
    concerts filtered by city, date, or genre). These endpoints support building features like artist
    discovery, event listings, and personalized recommendations.


# Hosting
    The frontend is hosted on AWS S3 as a static website and we use CloudFront as our content delivery network.
    Because of this, we often have to invalidate the CloudFront cache in order to update the public website
    whenever we make changes.

# Challenges and Future Challenges

    1. UI/UX design is always the most tedious part of frontend design. For us, it requires patiences to get the correct style we want on our webpages. We also decide to keep follow a theme to keep the website consistent.

    2. ALOT of code. There are many pages and will be many more pages in the future. For now, we are hardcode models and instances to get an idea. However, in the future, we will need templates for both models and instances to reduce bloat. In addition, try to find shortcuts and add React components when possible. For example, we knew that the navigation bar will be common asset throughout the website so we decide to add it as a resuseable component.

    3. As more instance are added to website, we need a way to filter and search instances on the a particular model. This will require some extra backend logic.