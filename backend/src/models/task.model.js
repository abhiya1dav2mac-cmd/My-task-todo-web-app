const mongoose = require("mongoose")

//schema

const taskSchema = new mongoose.Schema({
    title: String,
    description: String
})

//crud operation ka lea ham pahala model ho ga tab ja ka crud operation kar paya ga , then create a model

const taskModel = mongoose.model("task",taskSchema)

module.exports = taskModel