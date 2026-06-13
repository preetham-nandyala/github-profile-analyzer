const axios = require('axios');
const { calculateDeveloperScore } = require('../utils/helpers');

const getGithubHeaders = () => {
    const headers = {
        'Accept': 'application/vnd.github.v3+json'
    };
    if (process.env.GITHUB_TOKEN) {
        headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
    }
    return headers;
};

const fetchUserProfile = async (username) => {
    try {
        const response = await axios.get(`https://api.github.com/users/${username}`, {
            headers: getGithubHeaders()
        });
        return response.data;
    } catch (error) {
        if (error.response && error.response.status === 404) {
            const err = new Error('GitHub User not found');
            err.statusCode = 404;
            throw err;
        }
        if (error.response && error.response.status === 403) {
            const err = new Error('GitHub API rate limit exceeded');
            err.statusCode = 403;
            throw err;
        }
        throw error;
    }
};

const fetchUserRepos = async (username) => {
    try {
        const response = await axios.get(`https://api.github.com/users/${username}/repos?per_page=100`, {
            headers: getGithubHeaders()
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

const analyzeProfile = async (username) => {
    const user = await fetchUserProfile(username);
    const repos = await fetchUserRepos(username);

    let totalStars = 0;
    let totalForks = 0;
    let languages = {};
    let mostStarredRepo = null;
    let maxStars = -1;

    repos.forEach(repo => {
        totalStars += repo.stargazers_count;
        totalForks += repo.forks_count;

        if (repo.language) {
            languages[repo.language] = (languages[repo.language] || 0) + 1;
        }

        if (repo.stargazers_count > maxStars) {
            maxStars = repo.stargazers_count;
            mostStarredRepo = repo.name;
        }
    });

    let mostUsedLanguage = null;
    let maxLangCount = 0;
    for (const [lang, count] of Object.entries(languages)) {
        if (count > maxLangCount) {
            maxLangCount = count;
            mostUsedLanguage = lang;
        }
    }

    const publicReposCount = user.public_repos;
    const averageStars = publicReposCount > 0 ? (totalStars / publicReposCount).toFixed(2) : 0;
    const averageForks = publicReposCount > 0 ? (totalForks / publicReposCount).toFixed(2) : 0;

    const developerScore = calculateDeveloperScore(user.followers, publicReposCount, totalStars);

    return {
        username: user.login,
        name: user.name,
        bio: user.bio,
        company: user.company,
        location: user.location,
        followers: user.followers,
        following: user.following,
        public_repos: publicReposCount,
        account_created_at: user.created_at,
        total_stars: totalStars,
        total_forks: totalForks,
        most_used_language: mostUsedLanguage,
        most_starred_repo: mostStarredRepo,
        average_stars: parseFloat(averageStars),
        average_forks: parseFloat(averageForks),
        developer_score: developerScore
    };
};

module.exports = {
    fetchUserProfile,
    fetchUserRepos,
    analyzeProfile
};
