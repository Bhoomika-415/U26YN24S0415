let students=[
    {id:1,name:'anand',course:'BCA'},
    {id:2,name:'kiran',course:'BBA'}
]
const express=require("express")
const app=express()
app.use(express.json())
app.get("/students",(req,resp)=>{
    resp.json(students)
})
app.get("/students/:id",(req,resp)=>{
    let sid=req.params.id
    let s=students.find((s)=>{return s.id==sid})
    if(s){
        resp.json(s)
    }else{
        resp.status(404).json({"message":"student record not found"})
    }
})
app.post("/students",(req,resp)=>{
    let id=req.body.id
    let name=req.body.name
    let course=req.body.course
    let s={id:id,name:name,course:course}
    students.push(s)
    resp.status(201).json({"message":"student record inserted","student":s})

})
app.put("/students",(req,resp)=>{
    let sid=req.params.id
    let name=req.body.name
    let course=req.body.course
    let s={id:id,name:name,course:course}
    let index=students.findIndex((s)=>{return s.id==sid})
    if(index!=-1){
        students[index]=s
        resp.json()
       resp.json({"message":"student record updated","student":s})
    }else{
          resp.status(404).json({"message":"student record not found"})
    }
})
app.delete("/students/:id",(req,resp)=>{
    let sid=req.params.id
     let s=students.find((s)=>{return s.id==sid})
     if(s){
        students=students.filter((s)=>{return s.id!=sid})
        resp.json({"message":"student record deleted"})
     }else{
        resp.status(404).json({"message":"student record not found"})
     }
})
app.listen(3000,()=>{console.log("Server started")})