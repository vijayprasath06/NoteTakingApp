import express from 'express';
import { getAllNotes, createNotes, UpdateNotes, DeleteNotes ,getNotesById} from '../controllers/notesControllers.js';

const router= express.Router();
router.get('/',getAllNotes);
router.get('/:id', getNotesById);
router.post('/',createNotes);
router.put('/:id',UpdateNotes);
router.delete('/:id',DeleteNotes);
export default router;

