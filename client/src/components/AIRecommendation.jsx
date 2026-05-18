import { useState } from "react";
import axios from "axios";

function AIRecommendation(){

    const [recommendation,setRecommendation] = useState("");

    const getRecommendation = async()=>{

        const employee = {
   name:"Saloni",
   performanceScore:95,
   skills:["AI","ML","React"]
};

        try{

            const res = await axios.post(
                "http://localhost:5000/api/ai/recommend",
                employee
            );

            setRecommendation(
                res.data.choices[0].message.content
            );

        }catch(err){

            console.log(err);

            alert("AI Error");

        }
    };

    return(
        <div>

            <h2>AI Recommendation</h2>

            <button onClick={getRecommendation}>
                Generate AI Recommendation
            </button>

            <p>{recommendation}</p>

        </div>
    );
}

export default AIRecommendation;