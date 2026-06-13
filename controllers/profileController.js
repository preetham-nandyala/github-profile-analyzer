const { analyzeProfile } = require('../services/githubService');
const ProfileModel = require('../models/profileModel');

const analyzeAndSaveProfile = async (req, res, next) => {
    try {
        const { username } = req.params;

        if (!username) {
            return res.status(400).json({ success: false, message: 'Username is required' });
        }

        // 1. Fetch data from GitHub and analyze
        const profileData = await analyzeProfile(username);

        // 2. Save or update to MySQL
        await ProfileModel.saveOrUpdateProfile(profileData);

        res.status(200).json({
            success: true,
            message: 'Profile analyzed successfully',
            data: profileData
        });
    } catch (error) {
        next(error);
    }
};

const getAllProfiles = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const sortBy = req.query.sortBy || 'analyzed_at';
        const order = req.query.order || 'desc';

        const offset = (page - 1) * limit;

        const result = await ProfileModel.getAllProfiles({ sortBy, order, limit, offset });

        res.status(200).json({
            success: true,
            count: result.data.length,
            total: result.total,
            page: page,
            totalPages: Math.ceil(result.total / limit),
            data: result.data
        });
    } catch (error) {
        next(error);
    }
};

const getSingleProfile = async (req, res, next) => {
    try {
        const { username } = req.params;

        const profile = await ProfileModel.getProfileByUsername(username);

        if (!profile) {
            const err = new Error('Profile not found in database');
            err.statusCode = 404;
            throw err;
        }

        res.status(200).json({
            success: true,
            data: profile
        });
    } catch (error) {
        next(error);
    }
};

const searchProfiles = async (req, res, next) => {
    try {
        const { username } = req.query;

        if (!username) {
            return res.status(400).json({ success: false, message: 'Search username query parameter is required' });
        }

        const profiles = await ProfileModel.searchProfiles(username);

        res.status(200).json({
            success: true,
            count: profiles.length,
            data: profiles
        });
    } catch (error) {
        next(error);
    }
};

const reanalyzeProfile = async (req, res, next) => {
    try {
        const { username } = req.params;

        // Check if exists first
        const existingProfile = await ProfileModel.getProfileByUsername(username);
        if (!existingProfile) {
            const err = new Error('Profile not found in database. Please analyze it first.');
            err.statusCode = 404;
            throw err;
        }

        // Re-analyze
        const profileData = await analyzeProfile(username);

        // Update database
        await ProfileModel.saveOrUpdateProfile(profileData);

        res.status(200).json({
            success: true,
            message: 'Profile re-analyzed successfully',
            data: profileData
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    analyzeAndSaveProfile,
    getAllProfiles,
    getSingleProfile,
    searchProfiles,
    reanalyzeProfile
};
