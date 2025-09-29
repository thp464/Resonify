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


  return (
    <>
      <main className="flex-grow-1">
        {/* Site Description Section */}
        <section>
          <div className="container">
            <div className="row">
              <div className="col-lg-8 mx-auto">
                <h2 className="text-center mb-5">What We Do</h2>
                <p className="lead text-center mb-4">Purpose</p>
                <p className="text-muted text-center mb-4">Description of site</p>
                <div className="text-center">
                  <h5>Intended Users:</h5>
                  <ul className="list-unstyled">
                    {/* Add items here */}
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
            <div className="row">
              <div className="col-lg-6 mb-4">
                <div className="card p-4" style={cardStyle}>
                  {/* Data source content here */}
                </div>
              </div>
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