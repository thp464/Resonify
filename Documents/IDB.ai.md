# Summary of AI Interactions

## AI Tools used:
- ChatGPT, Copilot

## Debugging help
- These AI tools helped us figure out issues relating to the project and our own implementation mistakes,
such as having extra imports, wrong syntax, or implementation issues themselves, such as with out GitLab API code.

## Conceptual clarification
- We used these tools to clarify certain things we were unsure about and things that were new to us,
such as how things work with CSS Bootstrap and how a pipeline to the AWS S3 servers work.

## Code improvement
- We used AI tools to help improve our code, making it more readable and more efficient. It would
help us trim down our code while achieving the same result.

## Alternative approaches
- The AI tools also helped us think of other ways to do things. For example with the GitLab API implementation,
it suggested different ways to pull and utlilize the API given to us. Thanks to the alternative approaches,
we were able to choose one and implement it.

---

# Reflection on Use

## What specific improvements to your code or understanding came from this AI interaction?
- It helped us understand how React and API interactions in Javascript work at a deeper level. Some of the
things we just didn't know.

## How did you decide what to keep or ignore from the AI’s suggestions?
- Sometimes, the AI would just not make sense, or its suggestions didn't work with the rest of our
codebase. When this happened, we decided to ignore it.

## Did the AI ever produce an incorrect or misleading suggestion? How did you detect that?
- Yes. We detected this whenever the suggestion made no sense or if it didn't work if we implemented it.

---

# Evidence of Independent Work

## Paste a before-and-after snippet showing where you changed your own code in response to AI guidance.
Before:
`
{['Nathan Tran', 'Thai Pham', 'Andy Nguyen', 'Aaron Zhao', 'Arnav Bhasin'].map((name, index) => ( 
  <div className="col-lg-4 col-md-6" key={index}> <div className="card p-4 text-center" style={cardStyle}>
  ...
`

After:
`
const teamMembers = [
  {
    name: 'Nathan Tran',
    responsibilities: 'Frontend development',
    commits: 15,
    issues: 3,
    unitTests: 8
  }, ...
`
## In 2–3 sentences, explain what you learned by making this change.
Orignally, we had a static array that held our names for the about page. Because of this, we could only
really display our names. Because we wanted to also display the commits, issues, and unit tests, it suggested
we change to an array of objects, allowing us to store these variables, edit them with the API, and display them.

---

# Integrity Statement

"I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is my own work."
