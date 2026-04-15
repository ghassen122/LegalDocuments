const express = require('express');
const templateRoute = express.Router();
const {
  getAllTemplates,
  getTemplateById,
  createTemplate,
  updateTemplate,
  deleteTemplate
} = require('../controllers/templateController');

// Routes pour /api/templates
templateRoute.get('/', getAllTemplates);
templateRoute.get('/:id', getTemplateById);
templateRoute.post('/', createTemplate);
templateRoute.put('/:id', updateTemplate);
templateRoute.delete('/:id', deleteTemplate);

module.exports = templateRoute;

