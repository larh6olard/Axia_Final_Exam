import express from 'express';
import upload from '../middleware/upload.middleware.js';
import {
  uploadSingle,
  uploadArray,
  uploadMultipleFields
} from '../controllers/upload.controller.js';

const router = express.Router();

// Single file upload
router.post('/upload/single', upload.single('file'), uploadSingle);

// Multiple files for one field
router.post('/upload/array', upload.array('files', 10), uploadArray);

// Multiple fields with multiple files
router.post(
  '/upload/multiple-fields',
  upload.fields([
    { name: 'images', maxCount: 5 },
    { name: 'documents', maxCount: 5 }
  ]),
  uploadMultipleFields
);

export default router;
