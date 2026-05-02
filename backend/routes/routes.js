import express from 'express';
import sendEmailController from '../controller/controller.js';

const router = express.Router();

router.post('/sendEmail',sendEmailController)


export default router;


