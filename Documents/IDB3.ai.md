# Summary of AI Interactions

## AI Tools used:
- ChatGPT, Copilot

## Debugging help
- These AI tools helped us figure out issues relating to the project and our own implementation mistakes,
such as having extra imports, wrong syntax, or implementation issues themselves, such as with connecting our Flask app
to our database on Google Cloud

## Conceptual clarification
- We used these tools to clarify certain things we were unsure about and things that were new to us,
such as how things work with connecting our AWS S3 frontend and our Flask backend.

## Code improvement
- We used AI tools to help improve our code, making it more readable and more efficient. It would
help us trim down our code while achieving the same result.

## Alternative approaches
- The AI tools also helped us think of other ways to do things. For example with the Docker Files, it
recommended we utilize gunicorn to run the app when we make the Docker container. Thanks to the alternative approaches,
we were able to choose one and implement it.

---

# Reflection on Use

## What specific improvements to your code or understanding came from this AI interaction?
- It helped us understand how to utilize Flask as our backend and connect it with our MySQL databse. Some of the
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
In our Flask app, we originally had our paths for the api as set paths, like "/api/artists" or "/api/genres".
However because of this about because of our path "/api", paths that ended in a "/" just wouldn't work and would
instead lead you to our frontend. ChatGPT suggested we utlize the line "strict_slashes = False" to allow
these paths to lead to the correct place.

---

# Integrity Statement

"I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is my own work."
