const mongoose = require('mongoose');

// Schema pour les champs
const fieldSchema = new mongoose.Schema({
  id: { type: String, required: true },
  label: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['text', 'date', 'email', 'number', 'textarea', 'select'],
    default: 'text'
  },
  placeholder: { type: String, default: '' },
  required: { type: Boolean, default: false },
  options: [String]
}, { _id: false });

// Schema pour les templates
const templateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: '📄'
  },
  category: {
    type: String,
    default: 'Autre'
  },
  content: {
    type: String,
    required: [true, 'Le contenu est requis']
  },
  fields: [fieldSchema],
  originalFileName: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Créer le modèle
const Template = mongoose.model('Template', templateSchema);

// GET - Tous les templates
exports.getAllTemplates = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const templates = await Template.find(query).sort({ createdAt: -1 });
    res.json(templates);
  } catch (error) {
    console.error('Error getting templates:', error);
    res.status(500).json({ error: error.message });
  }
};

// GET - Un template par ID
exports.getTemplateById = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID invalide' });
    }
    
    const template = await Template.findById(id);
    
    if (!template) {
      return res.status(404).json({ error: 'Template non trouvé' });
    }
    
    res.json(template);
  } catch (error) {
    console.error('Error getting template:', error);
    res.status(500).json({ error: error.message });
  }
};

// POST - Créer un template
exports.createTemplate = async (req, res) => {
  try {
    const { name, description, icon, category, content, fields, originalFileName } = req.body;
    
    const template = new Template({
      name,
      description: description || '',
      icon: icon || '📄',
      category: category || 'Autre',
      content,
      fields: fields || [],
      originalFileName: originalFileName || ''
    });
    
    const savedTemplate = await template.save();
    console.log(`✅ Template créé: ${savedTemplate.name}`);
    res.status(201).json(savedTemplate);
  } catch (error) {
    console.error('Error creating template:', error);
    res.status(400).json({ error: error.message });
  }
};

// PUT - Modifier un template
exports.updateTemplate = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID invalide' });
    }
    
    const template = await Template.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!template) {
      return res.status(404).json({ error: 'Template non trouvé' });
    }
    
    console.log(`✅ Template mis à jour: ${template.name}`);
    res.json(template);
  } catch (error) {
    console.error('Error updating template:', error);
    res.status(400).json({ error: error.message });
  }
};

// DELETE - Supprimer un template
exports.deleteTemplate = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID invalide' });
    }
    
    const template = await Template.findByIdAndDelete(id);
    
    if (!template) {
      return res.status(404).json({ error: 'Template non trouvé' });
    }
    
    console.log(`✅ Template supprimé: ${template.name}`);
    res.json({ message: 'Template supprimé avec succès', id });
  } catch (error) {
    console.error('Error deleting template:', error);
    res.status(500).json({ error: error.message });
  }
};
