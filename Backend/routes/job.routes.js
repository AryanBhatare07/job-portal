import express from 'express'
import authenticateToken from '../middleware/isAuthenticated.js'
import { getAdminJobs, getAllJobs, getJobById, postJob } from '../controllers/job.controller.js'

const router = express.Router()

router.post('/post',authenticateToken,postJob)
router.get('/get/:id',authenticateToken,getJobById)
router.get('/get',authenticateToken,getAllJobs)
router.get('/getadminjobs',authenticateToken,getAdminJobs)

export default router