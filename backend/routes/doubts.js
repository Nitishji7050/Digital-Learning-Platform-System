const express = require('express');
const router = express.Router();
const {
  createDoubt,
  getDoubts,
  getDoubt,
  sendMessage,
  resolveDoubt,
  upvoteDoubt,
  changeStatus,
  pinDoubt,
  deleteDoubt
} = require('../controllers/doubtController');
const { auth, authorize } = require('../middleware/auth');


router.post('/', auth, authorize('student'), createDoubt);
router.get('/', auth, getDoubts);
router.get('/:id', auth, getDoubt);


router.post('/:id/message', auth, sendMessage);


router.post('/:id/upvote', auth, upvoteDoubt);


router.patch('/:id/status', auth, changeStatus);


router.patch('/:id/pin', auth, authorize('teacher'), pinDoubt);


router.delete('/:id', auth, deleteDoubt);

module.exports = router;
