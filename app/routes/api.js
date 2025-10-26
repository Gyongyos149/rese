/*
* File:api.js
* Author:Szücs Gyöngyi
* Copyright: 2025, Szücs Gyöngyi
* Date: 2025-10-26
* Web: 
* Licenc: MIT
*
*/
import Router from 'express'
import ResearchController from '../controllers/researchController.js'
import ResearchersController from '../controllers/researchersControllers.js'

const router = Router()

router.get('/researches', ResearchController.index)
router.post('/researches', ResearchController.store)
router.put('/researches', ResearchController.update)
router.delete('/researches', ResearchController.destroy)

router.get('/researchers', ResearchersController.index)
router.post('/researchers', ResearchersController.store)
router.put('/researchers', ResearchersController.update)
router.delete('/researchers', ResearchersController.destroy)

export default router