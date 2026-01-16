const express = require('express');
const router = express.Router();
const voyageController = require('../controllers/voyage.controller');

router.post('/', voyageController.createVoyage);
router.get('/', voyageController.getAllVoyages);
router.get('/prochains', voyageController.getProchainsVoyages);
router.get('/:id', voyageController.getVoyageById);
router.post('/:id/reserver', voyageController.reserverVoyage);

module.exports = router;
