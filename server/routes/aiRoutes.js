const router = require("express").Router();
const axios = require("axios");

router.post("/recommend", async(req,res)=>{

    const employee = req.body;

    try{

        const prompt = `
        Employee Name: ${employee.name}
        Performance Score: ${employee.performanceScore}
        Skills: ${employee.skills}

        Give:
        1. Promotion recommendation
        2. Training suggestion
        3. Feedback
        `;

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model:"openai/gpt-3.5-turbo",
                messages:[
                    {
                        role:"user",
                        content:prompt
                    }
                ]
            },
            {
                headers:{
                    Authorization:"Bearer YOUR_API_KEY",
                    "Content-Type":"application/json"
                }
            }
        );

        res.json(response.data);

    }catch(err){
        res.status(500).json(err.message);
    }
});

module.exports = router;