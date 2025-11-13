import { useEffect, useState } from 'react';
import '../styles/about.css';
import '../styles/global.css';
import teamMembers from '../data/teamInfo';
import { getFullMemberStats, getAllProjectStats } from '../api/gitLab';

function About() {
  const cardStyle = {
    border: 'none',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    height: '100%',
  };

  const [stats, setStats] = useState({
    commits: 0,
    issues: 0,
    merge_requests: 0,
  });

   const [team, setTeam] = useState([]);

  useEffect(() => {
    async function fetchStats() {
      const apiStats = await getAllProjectStats();
      setStats(apiStats);
    }
    fetchStats();
  }, []);

  useEffect(() => {
    async function fetchMemberStats() {
      const updatedTeam = await getFullMemberStats(teamMembers);
      setTeam(updatedTeam);
    }
    fetchMemberStats();
  }, []);

  const dataSources = [
    {
      name: 'Spotify API',
      url: 'https://developer.spotify.com/documentation/web-api',
      description: 'Artist information, songs, albums, and popularity metrics',
      scrapingMethod:"wow"
    },
    {
      name: 'SoundCloud API',
      url: 'https://developers.soundcloud.com/docs/api/guide',
      description: 'Independent artist tracks and profiles',
      scrapingMethod:"wow"
    },
    {
      name: 'Ticketmaster Discovery API',
      url: 'https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/',
      description: 'Live event information, venues, and ticket availability',
      scrapingMethod:"wow"
    },
    {
      name: 'Eventbrite API',
      url: 'https://www.eventbrite.com/platform/api',
      description: 'Community events and smaller venue concerts',
      scrapingMethod:"wow"
    }
  ];

const tools = [
    {
      category: 'Frontend',
      name: 'React',
      description: 'JavaScript library for building dynamic user interfaces with reusable component architecture',
      required: true
    },
    {
      category: 'Frontend',
      name: 'Bootstrap 5',
      description: 'CSS framework providing responsive grid system and pre-styled components for consistent UI design',
      required: true
    },
    {
      category: 'Backend',
      name: 'Flask',
      description: 'Python web framework for building RESTful APIs with routing, request handling, and middleware support',
      required: true
    },
    {
      category: 'Backend',
      name: 'Flask-CORS',
      description: 'Extension enabling Cross-Origin Resource Sharing for frontend-backend communication',
      required: true
    },
    {
      category: 'Database',
      name: 'SQLAlchemy',
      description: 'Python SQL toolkit and ORM for database operations with object-relational mapping',
      required: true
    },
    {
      category: 'Database',
      name: 'Flask-SQLAlchemy',
      description: 'Flask extension integrating SQLAlchemy for simplified database management in Flask apps',
      required: true
    },
    {
      category: 'Database',
      name: 'PyMySQL',
      description: 'Pure Python MySQL client library for connecting to MySQL/MariaDB databases',
      required: true
    },
    {
      category: 'DevOps',
      name: 'Gunicorn',
      description: 'Python WSGI HTTP server for running Flask applications in production environments',
      required: true
    },
    {
      category: 'DevOps',
      name: 'Docker',
      description: 'Containerization platform for packaging applications with dependencies into portable images',
      required: true
    },
    {
      category: 'Testing',
      name: 'Pytest',
      description: 'Python testing framework for writing and running unit tests with fixtures and assertions',
      required: true
    },
    {
      category: 'Testing',
      name: 'Pytest-Cov',
      description: 'Coverage plugin for pytest to measure code coverage and generate coverage reports',
      required: true
    },
    {
      category: 'Configuration',
      name: 'Python-Dotenv',
      description: 'Library for loading environment variables from .env files for secure configuration management',
      required: true
    },
    {
      category: 'API Tools',
      name: 'Postman',
      description: 'API development environment for testing endpoints, generating documentation, and sharing API collections',
      required: true
    },
    {
      category: 'DevOps',
      name: 'GitLab CI/CD',
      description: 'Version control and continuous integration pipeline for automated testing and deployment',
      required: true
    },
  ];
    


  return (
    <>
      <main className="flex-grow-1">
      {/* Site Description Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <h2 className="text-center mb-5 fw-bold">About Resonify</h2>
              <div className="card shadow-sm border-0 p-4 mb-4" style={cardStyle}>
                <div className="mb-4">
                  <h4 className="mb-3 text-primary">Purpose</h4>
                  <p className="lead mb-0">
                    Resonify is a music discovery platform that connects you with emerging artists
                    and local live music events. By combining personalized recommendations with
                    concert listings, we help you find your next favorite artist while supporting
                    the independent music scene in your community.
                  </p>
                </div>
                
                <hr className="my-4" />
                
                <div className="mb-4">
                  <h4 className="mb-3 text-primary">Description</h4>
                  <p className="lead mb-0">
                    Our platform uses your music preferences to recommend artists you'll love, 
                    then shows you when and where they're performing nearby. Whether you're into 
                    indie rock, jazz, hip-hop, or electronic music, Resonify helps you discover 
                    talented musicians before they hit the mainstream and experience their music live.
                  </p>
                </div>
                
                <hr className="my-4" />
                
                <div>
                  <h4 className="mb-4 text-primary">Intended Users</h4>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="d-flex">
                        <span className="text-primary me-2">•</span>
                        <div>
                          <strong>Music enthusiasts</strong> looking to discover new
                          and underrepresented artists
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex">
                        <span className="text-primary me-2">•</span>
                        <div>
                          <strong>Local concert-goers</strong> seeking affordable
                          live music events in their area
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex">
                        <span className="text-primary me-2">•</span>
                        <div>
                          <strong>Independent artist supporters</strong> who want to
                          support small and emerging musicians
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex">
                        <span className="text-primary me-2">•</span>
                        <div>
                          <strong>Genre explorers</strong> interested in discovering
                          music by specific genres, popularity, and language
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
        
        {/* Team Section */}
        <section className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center mb-4">Meet Our Team</h2>
            <div className="row g-4">
              {team.map((member, index) => (
                <div className="col-lg-4 col-md-6" key={index}>
                  <div className="card p-4 text-center" style={cardStyle}>
                    <div className="mb-3 d-flex justify-content-center">
                      <img 
                        src={member.photo} 
                        alt={`${member.name}'s photo`}
                        className="rounded-circle"
                        style={{
                          width: '150px',
                          height: '150px',
                          objectFit: 'cover',
                          border: '3px solid #000000ff'
                        }}
                      />
                    </div>
                    <h5>{member.name}</h5>
                    {member.bio && (<p className="text-muted small mb-2">{member.bio}</p>)}
                    <div>
                      <p>Responsibilities: {member.responsibilities}</p>
                      <p>
                        Commits: {member.commits ?? 0} | Issues: {member.issues ?? 0} | Unit Tests: {member.unitTests ?? 0}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Statistics */}
        <section className="py-5">
          <div className="container">
            <h2 className="text-center mb-5">Project Statistics</h2>
            <div className="row text-center">
              {[
                { label: 'Total Commits', value: stats.commits ?? 0 },
                { label: 'Total Issues', value: stats.issues ?? 0 },
                { label: 'Total Merge Requests', value: stats.merge_requests ?? 0 },
              ].map((stat, index) => (
                <div className="col-md-4" key={index}>
                  <div className="card p-4" style={cardStyle}>
                    <p className="mb-1">{stat.label}</p>
                    <h3 className="mb-0">{stat.value}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Data Sources */}
        <section className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center mb-5">Data Sources</h2>
            <div className="row g-4">
              {dataSources.map((source, index) => (
                <div className="col-lg-6" key={index}>
                  <div className="card p-4 h-100" style={cardStyle}>
                    <h5 className="mb-3">
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                        {source.name} 
                      </a>
                    </h5>
                    <p className="mb-3"><strong>Data:</strong> {source.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Data Integration Insights */}
        <section className="py-5">
          <div className="container">
            <h2 className="text-center mb-5">Data Integration Insights</h2>
            <div className="row">
              <div className="col-lg-10 mx-auto">
                <div className="card p-4" style={cardStyle}>
                  <h4 className="mb-3 text-primary">Connecting Music Discovery with Live Events</h4>
                  <p className="lead mb-4">
                    By integrating music streaming data with live event information, Resonify creates 
                    a unique discovery experience that bridges the gap between digital music consumption 
                    and real-world concert experiences.
                  </p>
                  
                  <div className="mb-4">
                    <h5 className="text-secondary mb-3">Key Integration Results:</h5>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="p-3 bg-light rounded">
                          <strong className="d-block mb-2">Artist-Event Matching</strong>
                          <p className="mb-0 small">
                            Cross-referencing Spotify/SoundCloud artist data with Ticketmaster/Eventbrite 
                            event listings reveals which emerging artists are actively touring, helping users 
                            discover performable talent rather than just studio recordings.
                          </p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="p-3 bg-light rounded">
                          <strong className="d-block mb-2">Genre-Location Patterns</strong>
                          <p className="mb-0 small">
                            Combining genre popularity metrics with venue location data exposes local music 
                            scene trends, showing users which genres thrive in their area and connecting them 
                            with community-specific music cultures.
                          </p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="p-3 bg-light rounded">
                          <strong className="d-block mb-2">Discovery Timing</strong>
                          <p className="mb-0 small">
                            Merging streaming popularity data with upcoming event schedules enables users to 
                            discover artists at optimal moments, when they're still emerging but have confirmed 
                            local shows, maximizing the chance of affordable, intimate performances.
                          </p>
                        </div>  
                      </div>
                      <div className="col-md-6">
                        <div className="p-3 bg-light rounded">
                          <strong className="d-block mb-2">Platform Complementarity</strong>
                          <p className="mb-0 small">
                            Independent artists on SoundCloud often perform at venues listed on Eventbrite 
                            rather than major platforms. This integration reveals a hidden concert ecosystem 
                            that mainstream apps typically miss.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tools Used */}
        <section className="py-5">
          <div className="container">
            <h2 className="text-center mb-2 fw-bold">Tools & Technologies</h2>            
            <div className="mb-5">
              <h4 className="mb-4" style={{ color: '#667eea' }}>
                <span className="badge bg-primary me-2">Required</span>
              </h4>
              <div className="row g-4">
                {tools.filter(tool => tool.required).map((tool, index) => (
                  <div className="col-lg-6" key={index}>
                    <div className="card p-4 h-100" style={cardStyle}>
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <h5 className="mb-1" style={{ color: '#667eea' }}>{tool.name}</h5>
                          <span className="badge" style={{ background: '#000000ff', color: '#ffffffff', fontSize: '0.75rem' }}>
                            {tool.category} Required
                          </span>
                        </div>
                      </div>
                      <p className="mb-0 mt-2">{tool.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4" style={{ color: '#28a745' }}>
                <span className="badge bg-success me-2">Optional</span>
              </h4>
              <div className="row g-4">
                {tools.filter(tool => !tool.required).map((tool, index) => (
                  <div className="col-lg-6" key={index}>
                    <div className="card p-4 h-100" style={cardStyle}>
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <h5 className="mb-1" style={{ color: '#28a745' }}>{tool.name}</h5>
                          <span className="badge" style={{ background: '#000000ff', color: '#ffffffff', fontSize: '0.75rem' }}>
                            {tool.category} Not Required
                          </span>
                        </div>
                      </div>
                      <p className="mb-0 mt-2">{tool.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Project Links */}
        <section className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center mb-5">Project Link</h2>
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div className="card p-4 text-center" style={cardStyle}>
                  <h5 className="mb-4">Repository & API</h5>
                  <div className="d-grid gap-3">
                    <a href="https://gitlab.com/cs373-group-55090_03/cs373-fall-2025-55090_03"
                    target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      View GitLab Repository
                    </a>
                    <a href="https://documenter.getpostman.com/view/47081287/2sB3QRondg" target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary">
                      Explore Postman API
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default About;