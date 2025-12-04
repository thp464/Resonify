# Summary of AI Interactions

## AI Tools used:
- ChatGPT, Copilot

## Debugging help
- These AI tools helped us figure out issues relating to the project and our own implementation mistakes,
such as having extra imports, wrong syntax, or implementation issues themselves, especially with connecting setting up the queries for searching and filtering.

## Conceptual clarification
- We used these tools to clarify certain things we were unsure about and concepts that were unfamiliar to us,
such as how things work with SQLAlchemy queries.

## Code improvement
- We used AI tools to help improve our code, making it more efficient and, in particular, more readable. It would
help us trim down our code while achieving the same result.

## Alternative approaches
- AI also encourages you to look at different approaches to achieve the same results. For example, with the Google style search, AI suggested we utilize a scoring method to rank search results, which also ties back to conceptual understanding.

---

# Reflection on Use

## What specific improvements to your code or understanding came from this AI interaction?
- It helped us understand how to utilize SQLAlchemy with SQL commands to simulate searching and filtering.

## How did you decide what to keep or ignore from the AI’s suggestions?
- Sometimes, the AI would simply not make sense, or its suggestions didn't work with the rest of our
codebase. When this happened, we decided to ignore it.

## Did the AI ever produce an incorrect or misleading suggestion? How did you detect that?
- Yes. We detected this whenever the suggestion made no sense or if it didn't work if we implemented it.

---

# Evidence of Independent Work

## Paste a before-and-after snippet showing where you changed your own code in response to AI guidance.
Before:
genre_origin = [{"name": row["Origin"], "value" : row["n"]} for row in result] 

After:
genre_origin = [{"name": row.Origin, "value" : row.n} for row in result]

## In 2–3 sentences, explain what you learned by making this change.
Firstly, this change was a switch from dictionary access (`row["Origin"]`) to attribute access (`row.Origin`) for SQLAlchemy query results. When `.mappings()` is excluded from the query, it returns row objects that support attribute access rather than dictionary access. They both get the query results, but one treats results as mappings, while the other represents them as row objects with named attributes.
---

# Integrity Statement

"I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is my own work."
