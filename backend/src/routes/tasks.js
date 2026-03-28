const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { getAll, getOne, create, update, remove } = require('../controllers/taskController');

router.use(authenticate);
router.get('/', getAll);
router.post('/', authorize(['admin', 'user']), create);
router.get('/:id', getOne);
router.put('/:id', authorize(['admin', 'user']), update);
router.delete('/:id', authorize(['admin']), remove);

module.exports = router;
