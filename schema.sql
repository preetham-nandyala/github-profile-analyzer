CREATE DATABASE IF NOT EXISTS github_analyzer;
USE github_analyzer;

CREATE TABLE IF NOT EXISTS github_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255),
    bio TEXT,
    company VARCHAR(255),
    location VARCHAR(255),
    followers INT DEFAULT 0,
    following INT DEFAULT 0,
    public_repos INT DEFAULT 0,
    account_created_at DATETIME,
    account_age_years DECIMAL(5,2),
    total_stars INT DEFAULT 0,
    total_forks INT DEFAULT 0,
    most_used_language VARCHAR(100),
    most_starred_repo VARCHAR(255),
    average_stars DECIMAL(10,2) DEFAULT 0,
    average_forks DECIMAL(10,2) DEFAULT 0,
    developer_score INT DEFAULT 0,
    analyzed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_developer_score (developer_score),
    INDEX idx_analyzed_at (analyzed_at)
);
