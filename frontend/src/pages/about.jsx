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
    },
    {
      name: 'SoundCloud API',
      url: 'https://developers.soundcloud.com/docs/api/guide',
      description: 'Independent artist tracks and profiles',
    },
    {
      name: 'Ticketmaster Discovery API',
      url: 'https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/',
      description: 'Live event information, venues, and ticket availability',
    },
    {
      name: 'Eventbrite API',
      url: 'https://www.eventbrite.com/platform/api',
      description: 'Community events and smaller venue concerts',
    }
  ];


  return (
    <>
      <main className="flex-grow-1">
        {/* Site Description Section */}
        <section className="py-5">
          <div className="container">
            <div className="row">
              <div className="col-lg-10 mx-auto">
                <h2 className="text-center mb-5">About Resonify</h2>
                <div className="card p-4 mb-4" style={cardStyle}>
                  <h4 className="mb-3">Purpose</h4>
                  <p className="lead">
                    Resonify is a music discovery platform that connects you with emerging artists
                    and local live music events. By combining personalized recommendations with
                    concert listings, we help you find your next favorite artist while supporting
                    the independent music scene in your community.
                  </p>
                  <h4 className="mb-3">Description</h4>
                  <p className="lead text-center mb-4">Our platform uses your music preferences to
                    recommend artists you'll love, then shows you when and where they're performing
                    nearby. Whether you're into indie rock, jazz, hip-hop, or electronic music,
                    Resonify helps you discover talented musicians before they hit the mainstream and
                    experience their music live.</p>
                  <h4 className="mt-4 mb-3">Intended Users</h4>
                  <ul className="list-unstyled ps-3">
                    <li className="mb-2"><strong>Music enthusiasts</strong> looking to discover new
                    and underrepresented artists</li>
                    <li className="mb-2"><strong>Local concert-goers</strong> seeking affordable
                    live music events in their area</li>
                    <li className="mb-2"><strong>Independent artist supporters</strong> who want to 
                    support small and emerging musicians</li>
                    <li className="mb-2"><strong>Genre explorers</strong> interested in discovering
                    music by specific genres, popularity, and language</li>
                  </ul>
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
                        src={member.photo || 'https://via.placeholder.com/150'} 
                        alt={`${member.name}'s photo`}
                        className="rounded-circle"
                        style={{
                          width: '150px',
                          height: '150px',
                          objectFit: 'cover',
                          border: '3px solid #dee2e6'
                        }}
                      />
                    </div>
                    <h5>{member.name}</h5>
                    <p>Information</p>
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

        {/* Tools Used */}
        <section className="py-5">
          <div className="container">
            <h2 className="text-center mb-5">Tools & Technologies</h2>
            {/* Add tools list here */}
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
                    <a href="https://gitlab.com/your-repo-link" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      View GitLab Repository
                    </a>
                    <a href="https://postman.com/your-api-link" target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary">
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