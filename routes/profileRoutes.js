const express = require('express');
const router = express.Router();

const {
    analyzeAndSaveProfile,
    getAllProfiles,
    getSingleProfile,
    searchProfiles,
    reanalyzeProfile
} = require('../controllers/profileController');

// @route   POST /api/profiles/analyze/:username
// @desc    Analyze a GitHub profile and store in DB
// @access  Public
router.post('/analyze/:username', analyzeAndSaveProfile);

// @route   GET /api/profiles
// @desc    Get all analyzed profiles (supports pagination and sorting)
// @access  Public
router.get('/', getAllProfiles);

// @route   GET /api/profiles/search
// @desc    Search profiles by partial username
// @access  Public
router.get('/search', searchProfiles);

// @route   GET /api/profiles/:username
// @desc    Get a single analyzed profile from DB
// @access  Public
router.get('/:username', getSingleProfile);

// @route   PUT /api/profiles/reanalyze/:username
// @desc    Re-analyze an existing profile and update DB
// @access  Public
router.put('/reanalyze/:username', reanalyzeProfile);

module.exports = router;
