const PROJECT_ID = 74701795;

const TEMPLATE = `https://gitlab.com/api/v4/projects/${encodeURIComponent(PROJECT_ID)}`;

export async function getTotalCommits() {
  try {
    const response = await fetch(`${TEMPLATE}/repository/commits`);
    if (!response.ok) throw new Error("Could not fetch commits");
    const commits = await response.json();
    return commits.length;
  } catch (e) {
    console.error("getTotalCommits() Error", e);
    return 0;
  }
}

export async function getTotalIssues() {
  try {
    const response = await fetch(`${TEMPLATE}/issues`);
    if (!response.ok) throw new Error("Could not fetch issues");
    const issues = await response.json();
    return issues.length;
  } catch (e) {
    console.error("getTotalIssues() Error", e);
    return 0;
  }
}

export async function getTotalMergeRequests() {
  try {
    const response = await fetch(`${TEMPLATE}/merge_requests`);
    if (!response.ok) throw new Error("Could not fetch merge requests");
    const mergeRequests = await response.json();
    return mergeRequests.length;
  } catch (e) {
    console.error("getTotalMergeRequests() Error", e);
    return 0;
  }
}

export async function getAllProjectStats() {
  const [commits, issues, mergeRequests] = await Promise.all([
    getTotalCommits(),
    getTotalIssues(),
    getTotalMergeRequests(),
  ]);

  return {
    commits,
    issues,
    merge_requests: mergeRequests,
  };
}

export async function getMemberStats() {
  try {
    const response = await fetch(`${TEMPLATE}/repository/contributors`);
    if (!response.ok) throw new Error("Could not fetch contributors");
    return await response.json();
  } catch (e) {
    console.error("getMemberStats() Error", e);
    return [];
  }
}

async function getIssues(username) {
  try {
    const response = await fetch(`${TEMPLATE}/issues_statistics?author_username=${username}`);
    if (!response.ok) throw new Error("Could not fetch issues");
    const data = await response.json();
    return data.statistics?.counts?.all ?? 0;
  } catch (e) {
    console.error(`getIssues() Error for ${username}`, e);
    return 0;
  }
}

export async function getAllIssues(usernames) {
  const promises = usernames.map(member =>
    getIssues(member.gitlab.username)
      .then(data => ({
        username: member.gitlab.username,
        issues: data.statistics?.counts?.all ?? 0
      }))
      .catch(error => {
        console.error(`Couldn't fetch issues for ${member.username}`, error);
        return {username: member.gitlab.username, issues: 0};
      })
  );  
  return await Promise.all(promises);
}

export async function getFullMemberStats(teamMembers) {
  // Fetch all contributors once
  const contributors = await getMemberStats();

  const promises = teamMembers.map(async (member) => {
    const username = member.gitlab.username;

    // Match contributor by username OR email
    const contributor = contributors.find(
      (c) => c.username === username || c.email === member.gitlab.email
    );

    const commits = contributor?.commits ?? 0;

    // Fetch issues per user
    let issues = 0;
    if (username) {
      try {
        const data = await getIssues(username);
        // Use optional chaining in case API response is missing
        issues = data?.statistics?.counts?.all ?? 0;
      } catch (e) {
        issues = 0;
      }
    }

    return {
      ...member,
      commits,
      issues,
      unitTests: member.unitTests ?? 0,
    };
  });

  return Promise.all(promises);
}