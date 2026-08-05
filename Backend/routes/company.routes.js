import express from 'express'

import authenticateToken from '../middleware/isAuthenticated.js'
import { getAllCompanies, getCompanyById, registerCompany, updateCompany } from '../controllers/company.controller.js'

const router = express.Router()

router.post('/register',authenticateToken,registerCompany)
router.get('/get/:id',authenticateToken,getCompanyById)
router.get('/get',authenticateToken,getAllCompanies)
router.put('/update/:id',authenticateToken,updateCompany)

export default router