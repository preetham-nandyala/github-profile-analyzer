const pool = require('../config/db');
const { calculateAccountAge } = require('../utils/helpers');

class ProfileModel {
    static async saveOrUpdateProfile(profileData) {
        const {
            username, name, bio, company, location, followers, following,
            public_repos, account_created_at, total_stars, total_forks,
            most_used_language, most_starred_repo, average_stars, average_forks,
            developer_score
        } = profileData;

        const accountAgeYears = calculateAccountAge(account_created_at);
        const analyzedAt = new Date();

        const sql = `
            INSERT INTO github_profiles (
                username, name, bio, company, location, followers, following,
                public_repos, account_created_at, account_age_years, total_stars, total_forks,
                most_used_language, most_starred_repo, average_stars, average_forks,
                developer_score, analyzed_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                name = VALUES(name),
                bio = VALUES(bio),
                company = VALUES(company),
                location = VALUES(location),
                followers = VALUES(followers),
                following = VALUES(following),
                public_repos = VALUES(public_repos),
                account_created_at = VALUES(account_created_at),
                account_age_years = VALUES(account_age_years),
                total_stars = VALUES(total_stars),
                total_forks = VALUES(total_forks),
                most_used_language = VALUES(most_used_language),
                most_starred_repo = VALUES(most_starred_repo),
                average_stars = VALUES(average_stars),
                average_forks = VALUES(average_forks),
                developer_score = VALUES(developer_score),
                analyzed_at = VALUES(analyzed_at)
        `;

        const values = [
            username, name, bio, company, location, followers, following,
            public_repos, new Date(account_created_at), accountAgeYears, total_stars, total_forks,
            most_used_language, most_starred_repo, average_stars, average_forks,
            developer_score, analyzedAt
        ];

        const [result] = await pool.execute(sql, values);
        return result;
    }

    static async getAllProfiles({ sortBy = 'analyzed_at', order = 'DESC', limit = 10, offset = 0 }) {
        const allowedSortColumns = ['followers', 'developer_score', 'analyzed_at', 'total_stars', 'public_repos'];
        const sortColumn = allowedSortColumns.includes(sortBy) ? sortBy : 'analyzed_at';
        const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

        const sql = `SELECT * FROM github_profiles ORDER BY ${sortColumn} ${sortOrder} LIMIT ? OFFSET ?`;
        const [rows] = await pool.query(sql, [Number(limit), Number(offset)]);
        
        const countSql = `SELECT COUNT(*) as total FROM github_profiles`;
        const [countResult] = await pool.execute(countSql);
        
        return {
            data: rows,
            total: countResult[0].total
        };
    }

    static async getProfileByUsername(username) {
        const sql = `SELECT * FROM github_profiles WHERE username = ?`;
        const [rows] = await pool.execute(sql, [username]);
        return rows.length > 0 ? rows[0] : null;
    }

    static async searchProfiles(usernameSearch) {
        const sql = `SELECT * FROM github_profiles WHERE username LIKE ? ORDER BY followers DESC`;
        const [rows] = await pool.execute(sql, [`%${usernameSearch}%`]);
        return rows;
    }
}

module.exports = ProfileModel;
