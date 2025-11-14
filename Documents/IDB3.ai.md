# Summary of AI Interactions

## AI Tools used:
- ChatGPT, Copilot

## Debugging help
- These AI tools helped us figure out issues relating to the project and our own implementation mistakes,
such as having extra imports, wrong syntax, or implementation issues themselves, such as with connecting setting up the
queries for searching and filtering.

## Conceptual clarification
- We used these tools to clarify certain things we were unsure about and things that were new to us,
such as how things work with SQLAlchemy queries.

## Code improvement
- We used AI tools to help improve our code, making it more readable and more efficient. It would
help us trim down our code while achieving the same result.

## Alternative approaches
- The AI tools also helped us think of other ways to do things. For example with the Google style search,
it suggested we utilize a scoring method to rank search results.

---

# Reflection on Use

## What specific improvements to your code or understanding came from this AI interaction?
- It helped us understand how to utilize SQLAlchemy with SQL commands to simulate searching and filtering.

## How did you decide what to keep or ignore from the AI’s suggestions?
- Sometimes, the AI would just not make sense, or its suggestions didn't work with the rest of our
codebase. When this happened, we decided to ignore it.

## Did the AI ever produce an incorrect or misleading suggestion? How did you detect that?
- Yes. We detected this whenever the suggestion made no sense or if it didn't work if we implemented it.

---

# Evidence of Independent Work

## Paste a before-and-after snippet showing where you changed your own code in response to AI guidance.
Before:
total_items = conn.execute(text("SELECT COUNT(*) FROM genre")).scalar()

After:
total_items = conn.execute(
                text("""
                    SELECT COUNT(*) FROM genre
                    WHERE Name LIKE :search
                    OR Instrumentation LIKE :search
                    OR Subtag LIKE :search
                    OR Origin LIKE :search
                    OR Mood LIKE :search
                """),
                {"search": search}
            ).scalar()     

## In 2–3 sentences, explain what you learned by making this change.
In our Flask backend, we tried to think of ways to collect the total count of items based on a search.
Our code was pretty different, so it helped us figure out how to change our code to allow for this.
---

# Integrity Statement

"I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is my own work."
