import { useState } from "react";
import axios from "axios";

function EmployeeForm() {

  const [form, setForm] = useState({
    name:"",
    email:"",
    department:"",
    skills:"",
    performanceScore:"",
    experience:""
  });

  const handleSubmit = async(e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/employees",
        {
          ...form,
          skills: form.skills.split(",")
        }
      );

      alert("Employee Added Successfully");

    } catch(err) {

      console.log(err);

      alert("Error Adding Employee");

    }
  };

  return (

    <div>

      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Name"
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />

        <br/><br/>

        <input
          placeholder="Email"
          onChange={(e)=>setForm({...form,email:e.target.value})}
        />

        <br/><br/>

        <input
          placeholder="Department"
          onChange={(e)=>setForm({...form,department:e.target.value})}
        />

        <br/><br/>

        <input
          placeholder="Skills"
          onChange={(e)=>setForm({...form,skills:e.target.value})}
        />

        <br/><br/>

        <input
          placeholder="Performance Score"
          onChange={(e)=>setForm({...form,performanceScore:e.target.value})}
        />

        <br/><br/>

        <input
          placeholder="Experience"
          onChange={(e)=>setForm({...form,experience:e.target.value})}
        />

        <br/><br/>

        <button type="submit">
          Add Employee
        </button>

      </form>

    </div>
  );
}

export default EmployeeForm;