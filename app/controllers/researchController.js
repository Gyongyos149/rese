
/*
* File:researchController.js
* Author:Szücs Gyöngyi
* Copyright: 2025, Szücs Gyöngyi
* Date: 2025-10-26
* Web: 
* Licenc: MIT
*
*/
const ResearchController = {
    index: (req, res) => {
        res.json({            
            name: "Szücs Gyöngyi, II-E, 2025-10-26",
            status: "success",
            crud: "read",
            endpoint: "/api/researches",
            success: true
        })
    },
    store: (req, res) => {
        res.json({            
            name: "Szücs Gyöngyi, II-E, 2025-10-26",
            success: "true",
            crud: "create",
            endpoint: "/api/researches"
        })
    },
    update: (req, res) => {
        res.json({            
            name: "Szücs Gyöngyi, II-E, 2025-10-26",
            success: "true",
            crud: "update",
            endpoint: "/api/researches"
        })
    },
    destroy: (req, res) => {
        res.json({            
            name: "Szücs Gyöngyi, II-E, 2025-10-26",
            success: "true",
            crud: "delete",
            endpoint: "/api/researches"
        })
    },
}

export default ResearchController