# SocialPulse Dashboard
A responsive Social Media Dashboard built with vanilla HTML5, CSS3, and ES6+, JavaScript that consumes live REST API data from JSONPlaceholder without using any external frameworks or hardcoded data.
## Features
- **Posts Feed:** Displays dynamic post cards with author names, excerpts, search by title, and author filtering.
- **Post Details & Comments:** View full post content alongside user comments with clean navigation back to the feed.
- **User Directory & Profiles:** Browse all  users and inspect individual user details along with their published posts.
- **Todo Tracker:** View tasks with completion badges, status filter(All, Completed, Pending), and live summary counters.
## Project Structure
- `index.html` - Semantic dashboard layout and section containers
- `css/style.css` - Custom responsive styling using CSS Grid and Flexbox
- ` js/api.js` - Resuable `fetchData()` wrapper with HTTP status and netwrok error handling
- `js/posts.js` - Posts rendering, in-memory filtering, and post details/comments view
- `js/users.js` - User cards and individual user profile view
- `js/todos.js` - Todo rendering, status filtering, and summary counters
- `js/app.js`   - Tab navigation and application initialization