import express from 'express'
import { getAllCategory, getAllCategories, getAllStaffs, getAllNurses,  getAllPatients, getAllRequests, getAllFeedbacks, getDashboardStats, getNurseJobStats, getFeedbacksByNurseId, getFeedbacksByPatientId} from '../controllers/getServices.js'


const router= express.Router()

router.get('/getAllNurses', getAllNurses)
router.get('/getAllCategory', getAllCategory)
router.get('/getAllStaff', getAllStaffs)
router.get('/getAllPatients', getAllPatients)
router.get('/getAllCategories', getAllCategories)
router.get('/getAllRequests', getAllRequests)
router.get('/getAllFeedbacks', getAllFeedbacks)
router.get('/dashboard-stats', getDashboardStats)
router.get('/:nurseId/job-stats', getNurseJobStats);
router.get('/:id/feedbacks', getFeedbacksByNurseId);
router.get('/:id/patient-feedbacks', getFeedbacksByPatientId);




export default router