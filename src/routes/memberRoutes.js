const express = require('express');
const router = express.Router();
const MemberController = require('../controllers/memberController');

// CREATE MEMBER
router.post('/', MemberController.createMember);

// GET ALL MEMBERS
router.get('/', MemberController.getAllMembers);

// GET MEMBER BY ID
router.get('/:id', MemberController.getMemberById);

// UPDATE MEMBER
router.put('/:id', MemberController.updateMember);

module.exports = router;
