# GitHub Profile Analyzer

A Node.js & Express backend application that analyzes GitHub profiles, calculates meaningful developer insights, and stores the results in a MySQL database.

## Features

- Analyze GitHub profiles (Username, Bio, Location, Repos, Followers, etc.)
- Advanced insights:
  - Developer Score Calculation `(Followers × 2) + Public Repositories + Total Stars`
  - Total stars, forks, most used language, and most starred repository.
  - Average stars and forks per repository.
- REST API to list, search, and retrieve analyzed profiles.
- Supports pagination and sorting.

## Tech Stack

- **Backend Framework**: Node.js, Express.js
- **Database**: MySQL
- **HTTP Client**: Axios (for GitHub API)
- **Environment**: dotenv

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server

## Installation

1. Clone the repository or navigate to the source directory.
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory and add your MySQL credentials:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=github_analyzer
   GITHUB_TOKEN=your_github_personal_access_token
   ```
   > **Note**: `GITHUB_TOKEN` is optional but highly recommended to avoid GitHub's unauthenticated rate limits (60 requests/hr).

4. Setup Database:
   Execute the `schema.sql` script in your MySQL server to create the database and table.
   ```sql
   mysql -u root -p < schema.sql
   ```

5. Start the Server:
   ```bash
   npm run dev
   # OR
   node server.js
   ```

## API Documentation

### 1. Analyze Profile
- **URL**: `/api/profiles/analyze/:username`
- **Method**: `POST`
- **Description**: Fetch from GitHub, analyze and store/update in DB.

### 2. Get All Profiles
- **URL**: `/api/profiles?page=1&limit=10&sortBy=developer_score&order=desc`
- **Method**: `GET`
- **Description**: Returns all analyzed profiles with pagination and sorting.

### 3. Get Single Profile
- **URL**: `/api/profiles/:username`
- **Method**: `GET`
- **Description**: Returns data for a specific analyzed profile from DB.

### 4. Search Profiles
- **URL**: `/api/profiles/search?username=oct`
- **Method**: `GET`
- **Description**: Search for a profile stored in DB using partial username matches.

### 5. Re-analyze Profile
- **URL**: `/api/profiles/reanalyze/:username`
- **Method**: `PUT`
- **Description**: Refetches data from GitHub and updates the existing profile in DB.
