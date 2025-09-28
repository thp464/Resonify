const PROJECT_ID = 74701795;

const TEMPLATE = `https://gitlab.com/api/v4/projects/${encodeURIComponent(PROJECT_ID)}`;

export async function getMemberStats() {
  try {
    const response = await fetch(`${TEMPLATE}/repository/contributors`);

    if (!response.ok) {
      throw new Error("Could not fetch gitlab statistics");
    }

    return await response.json();
  } catch (e) {
    console.log("getMemberStats() Error");
    return [];
  }
}

async function getIssues(username) {
  try {
    const response = await fetch(`${TEMPLATE}/issues_statistics?author_username=${username}`);

    if (!response.ok) {
      throw new Error("Could not fetch gitlab issues");
    }
    return await response.json();
  } catch (e) {
    console.log("getIssues() Error")
    return [];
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
        return {issues: 0};
      })
  );

  return await Promise.all(promises);
}