
/*
* File:index.js
* Author:Szücs Gyöngyi
* Copyright: 2025, Szücs Gyöngyi
* Date: 2025-10-26
* Web: 
* Licenc: MIT
*
*/
import express from 'express'
import router from './routes/api.js'
import dotenv from 'dotenv'
dotenv.config()

const app = express()

app.use('/api', router)
const PORT = process.nextTick.APP_PORT ||8000
app.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`)
})