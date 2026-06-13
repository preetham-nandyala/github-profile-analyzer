/**
 * Calculate developer score based on custom formula:
 * (Followers × 2) + Public Repositories + Total Stars
 */
const calculateDeveloperScore = (followers, publicRepos, totalStars) => {
    return (followers * 2) + publicRepos + totalStars;
};

/**
 * Calculate account age in years given the creation date string
 */
const calculateAccountAge = (createdAt) => {
    const createdDate = new Date(createdAt);
    const currentDate = new Date();
    const diffTime = Math.abs(currentDate - createdDate);
    const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);
    return parseFloat(diffYears.toFixed(2));
};

module.exports = {
    calculateDeveloperScore,
    calculateAccountAge
};
