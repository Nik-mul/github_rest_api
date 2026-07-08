GitHub Profile Finder & Battle 

A web application that allows users to search GitHub profiles, view user details, explore latest repositories, and compare two GitHub users based on their repository stars.

 Features
 GitHub Profile Search
Search any GitHub user by username.
Displays:
Profile avatar
Name
Bio
Account creation date
GitHub profile link

Latest Repositories:-
Fetches user's repositories using GitHub API.
Shows the latest 5 repositories.
Displays:
Repository name
Repository link
Number of stars ⭐

GitHub Battle:
Compare two GitHub users.
Calculates total repository stars.
Declares a winner based on total stars.
Displays winner and loser cards.

User Experience:
Loading spinner while fetching data.
Error handling for invalid usernames.
Responsive layout for different screen sizes.


📁 Project Structure
GitHub-Battle/
│
├── index.html
├── style.css
├── script.js
└── README.md
⚙️ How to Run Locally
Clone the repository:
git clone <repository-url>
Open the project folder.
Open:
index.html

in your browser.

No installation or setup required

🔗 API Used

This project uses the GitHub REST API:

https://api.github.com/users/{username}

Used endpoints:

User profile:
GET /users/{username}
User repositories:
GET /users/{username}/repos
📸 Application Flow
Enter Username
        |
        ↓
Fetch GitHub API Data
        |
        ↓
Display Profile
        |
        ↓
Fetch Repositories
        |
        ↓
Show Latest Repositories

Battle Flow:

Enter Two GitHub Users
        |
        ↓
Fetch Both Profiles
        |
        ↓
Fetch Repositories
        |
        ↓
Calculate Total Stars
        |
        ↓
Declare Winner
🔮 Future Improvements
Add GitHub authentication for higher API limits.
Add repository language statistics.
Add follower/following comparison.
Add contribution graph.
Add more battle metrics:
Followers
Forks
Contributions
Repository count
👨‍💻 Author

Nikhil Multani

GitHub Profile Finder & Battle built using JavaScript and GitHub API
