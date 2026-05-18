const router = require("express").Router();
const Employee = require("../models/Employee");

router.post("/", async(req,res)=>{
    try{
        const employee = new Employee(req.body);
        await employee.save();

        res.json(employee);
    }catch(err){
        res.status(500).json(err);
    }
});

router.get("/", async(req,res)=>{
    const employees = await Employee.find();
    res.json(employees);
});

router.get("/search", async(req,res)=>{
    const department = req.query.department;

    const employees = await Employee.find({
        department
    });

    res.json(employees);
});

router.put("/:id", async(req,res)=>{
    const updated = await Employee.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(updated);
});

router.delete("/:id", async(req,res)=>{
    await Employee.findByIdAndDelete(req.params.id);

    res.json({
        message:"Deleted"
    });
});

module.exports = router;