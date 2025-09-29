const PROJECT_ID = 74701795;

const TEMPLATE = `https://gitlab.com/api/v4/projects/${encodeURIComponent(PROJECT_ID)}`;

// Gets the total number of commits done in the project/repo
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

// Get the total number of issues created in the project/repo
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

// Gets the total number of merge requests in the project/repo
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

// Calls each "Total" function, for use for total project stats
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

// Fetches the json from the GitLab API for the number of commits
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

// Gets the number of issues from a specific person
async function getIssues(username) {
  try {
    const response = await fetch(`${TEMPLATE}/issues_statistics?author_username=${username}`);
    if (!response.ok) throw new Error("Could not fetch issues");
    const data = await response.json();
    return data.statistics?.counts?.all ?? 0;
  } catch (e) {
    // Couldn't fetch
    console.error(`getIssues() Error for ${username}`, e);
    return 0;
  }
}

// Get all stats of team members (commits, issues)
export async function getFullMemberStats(teamMembers) {
  // Fetch all contributors once
  const contributors = await getMemberStats();

  const promises = teamMembers.map(async (member) => {
  const username = member.gitlab.username;

    // Match contributor by username OR email
    const contributor = contributors.find(
      (c) => c.email === member.gitlab.email || c.username === username
    );

    const commits = contributor?.commits ?? 0;

    // Fetch issues per user
    let issues = 0;
    if (username) {
      issues = await getIssues(username);
    }

    return {
      ...member,
      commits,
      issues,
    };
  });

  return Promise.all(promises);
}