import express from 'express'
import authenticateToken from '../middleware/isAuthenticated.js'
import { applyJob, getApplicants, getAppliedJobs, updateStatus } from '../controllers/application.controller.js'

const router = express.Router()

router.get('/apply/:id',authenticateToken,applyJob)
router.get('/get',authenticateToken,getAppliedJobs)
router.get('/:id/applicants',authenticateToken,getApplicants)
router.put('/status/:id/update',authenticateToken,updateStatus)

export default router