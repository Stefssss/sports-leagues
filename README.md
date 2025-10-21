# 🚀 How to Run

**Implemented using Node.js v25**

```bash
npm install
npm run dev
```

Then open your browser at http://localhost:5173 or the URL shown in the terminal.

All available commands (development, testing, coverage) are configured as scripts in the **`package.json`** file.

🤖 AI Usage
Used ChatGPT to assist with design ideas, gather UI/UX patterns, and generate initial code snippets.
All outputs were reviewed, adjusted, tested, and refactored to fit project needs.
Other AI coding tools (e.g., Copilot, Claude) were not used, as they were overkill for this scope.

🛠️ Design & Implementation
CSS Grid was used for flexible and responsive layout control.
Component structure was kept simple and modular to meet functionality goals within the limited time.
Libraries like Redux or Tanstack Query were avoided to keep the stack lightweight and avoid unnecessary complexity.

🧠 Caching
In-memory caching was implemented to skip repeated API calls for season badges, as required.
Cache invalidation was intentionally omitted to reduce scope, since it wasn’t essential for this use case.

📝 Notes
There’s room for further improvement, including:
 - UI/UX polish and accessibility enhancements
 - Error handling for failed API calls
 - Cache lifecycle management
 - Routing (not needed in current layout, but useful in expanded views)
 - State persistence (e.g., filters in local storage or URL)
 - Test coverage for components and logic
