const express = require("express")

const taskModel = require("./models/task.model")

const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

//create api to create a new resource
app.post('/api/task', async(req,res)=>{
    const {title , description } = req.body
   const task =  await taskModel.create({
        title,description
    })
    res.status(201).json({
        message:"task is save."
    })
})

//get karna task data ko

app.get('/api/task', async(req,res)=>{
  const task =  await taskModel.find()
  res.status(200).json({
    message:"all task data",
    task
  })

})

//delete karana hai 

app.delete('/api/task/:id', async(req,res)=>{

     const id = req.params.id
    await taskModel.findByIdAndDelete(id)
    res.status(204).json({
        message:"particuler task is deleted"
    })
})

//task ka data may kuch change/update kar na hai to 

app.patch('/api/task/:id', async(req,res)=>{

         const id = req.params.id
         const {description} = req.body
       await  taskModel.findByIdAndUpdate(id,{description})
         res.status(200).json({
            message:"task description is update"
         })

})

//dono data ko update karna hai 

app.put('/api/task/:id', async(req,res)=>{
         
         const id = req.params.id
         const {title,description} = req.body
       await  taskModel.findByIdAndUpdate(id,{title,description})
         res.status(200).json({
            message:"task title and description is update"
         })
})

module.exports = app