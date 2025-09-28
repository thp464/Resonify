import { useEffect, useState } from 'react';
import '../styles/about.css';
import '../styles/global.css';
import teamMembers from '../data/teamInfo';
import { getMemberStats, getAllIssues } from '../api/gitLab';
import { useState, useEffect } from "react";

function About() {

  const [team, setTeamMember] = useState(teamMembers);

  useEffect(() => {
    async function fetchStats() {
      try {
        const commits = await getMemberStats();
        const issues = await getAllIssues(teamMembers);

        const updatedTeam = teamMembers.map(member => {
          const commitStat = commits.find(s => s.email === member.gitlab.email);
          const issueStat = issues.find(s => s.username === member.gitlab.username);

          return {
            ...member,
            commits: commitStat?.commits ?? 0,
            issues: issueStat?.issues ?? 0
          };
        });

        setTeamMember(updatedTeam);
      } catch (e) {
        console.error("Failed to fetch member stats:", e);
      }
    }

    fetchStats();
  }, []);


  const cardStyle = {
    border: 'none',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    height: '100%',
  };

  const [stats, setStats] = useState({
    commits: 0,
    issues: 0,
    merge_request: 0,
  });

  const GITLAB_TOKEN = import.meta.env.VITE_GITLAB_TOKEN;
  const PROJECT_PATH = import.meta.env.VITE_GITLAB_PROJECT;
  useEffect(() => {
  if (!GITLAB_TOKEN || !PROJECT_PATH) {
    console.warn('GitLab token or project path missing');
    return;
  }

  const encodedProject = encodeURIComponent(PROJECT_PATH);
  const API_BASE = `https://gitlab.com/api/v4/projects/${encodedProject}`;

  Promise.all([
    fetch(`${API_BASE}/repository/commits`, {
      headers: { "PRIVATE-TOKEN": GITLAB_TOKEN },
    }).then(res => res.json()),
    fetch(`${API_BASE}/issues`, {
      headers: { "PRIVATE-TOKEN": GITLAB_TOKEN },
    }).then(res => res.json()),
    fetch(`${API_BASE}/merge_requests`, {
      headers: { "PRIVATE-TOKEN": GITLAB_TOKEN },
    }).then(res => res.json()),
  ])
    .then(([commits, issues, mergeRequests]) => {
      setStats({
        commits: commits.length,
        issues: issues.length,
        merge_requests: mergeRequests.length,
      });
    })
    .catch(console.error);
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
                    <h5>{member.name}</h5>
                    <p>Information</p>
                    <div>
                      <p>Responsibilities: {member.responsibilities}</p>
                      <p>Commits: {member.commits ?? 0} | Issues: {member.issues ?? 0} | Unit Tests: {member.unitTests ?? 0}</p>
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
                { label: 'Total Commits', value: stats.commits },
                { label: 'Total Issues', value: stats.issues },
                { label: 'Total Merge Requests', value: stats.merge_requests },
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