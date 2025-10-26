/*
* File:researchersController.js
* Author:Szücs Gyöngyi
* Copyright: 2025, Szücs Gyöngyi
* Date: 2025-10-26
* Web: 
* Licenc: MIT
*
*/
const ResearchersController = {
    index: (req, res) => {
        res.json({            
            name: "Szücs Gyöngyi, II-E, 2025-10-26",
            success: "true",
            crud: "read",
            endpoint: "/api/researchers",
            success: true
        })
    },
    store: (req, res) => {
        res.json({            
            name: "Szücs Gyöngyi, II-E, 2025-10-26",
            success: "true",
            crud: "create",
            endpoint: "/api/researchers"
        })
    },
    update: (req, res) => {
        res.json({            
            name: "Szücs Gyöngyi, II-E, 2025-10-26",
            success: "true",
            crud: "update",
            endpoint: "/api/researchers"
        })
    },
    destroy: (req, res) => {
        res.json({            
            name: "Szücs Gyöngyi, II-E, 2025-10-26",
            success: "true",
            crud: "delete",
            endpoint: "/api/researchers"
        })
    },
}

export default ResearchersController