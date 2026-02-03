import React,{useEffect, useState} from 'react'
import axios from 'axios'

const App = () => {
   
  const [data, setdata] = useState([]) 
  
  function fetch(){
      axios.get('http://localhost:3000/api/task')
   .then((res)=>{
    setdata(res.data.task)
   })
  }
  
  useEffect(()=>{
    fetch()
  },[])


  function HandleSubmit(e){
     e.preventDefault()
    
     //user jo bhe leka ga wa ka ha jata hai e.target.element ka ander jo bhi input data hai is ma sa ham destructure kar ka title ,description ka value la laga or is ka use kar ka task create kara ga 

     const {Title,Description} = e.target.elements

     console.log(e.target.element)

     //api bana ya ga jo data create kar aga to axios ka use kar post method

     axios.post('http://localhost:3000/api/task',{
         title: Title.value,
         description: Description.value
     })
     .then((res)=>{
      alert(res.data.message)
      fetch()

     })

  }


  //ab task ko delete kar na ho ga to kasa 

  function HandleDelete(taskId){
    axios.delete("http://localhost:3000/api/task/"+taskId)
    .then((res)=>{
      console.log(res.data)
      alert("Task is Deleted")
      fetch()
    })
  }


  //jab click done button per

  function Done(){
    alert("Task is done ✅ ")
  }

  //ab task ka particular data may kuch update kar na hai to kasa kara ga 
  function HandleUpdate(e,Id){

        e.preventDefault()
       const {Title,Description} =  e.target.elements
       axios.put("http://localhost:3000/api/task/"+Id,{
         title: Title.value,
        description:Description.value
       })
       .then((res)=>{
        alert(res.data.message)
        fetch()
       })
  }


  return (
    <div>
      <h1>My Task : 📚</h1>
     <form onSubmit={ HandleSubmit }>
          <input name='Title' type="text" placeholder='Title' />
          <input name='Description' type="text" placeholder='Description' />
          <button>Add task</button>
        </form>
        <div className='alltask'>
            {data.map((elem,idx)=>{
              return  <div key={idx} className='task'>
              <h2>{elem.title}</h2>
              <h3>{elem.description}</h3>
              <button onClick={()=>{
                HandleDelete(elem._id)
              }} className='delete'><i class="ri-delete-bin-7-fill"></i></button>
              <button onClick={()=>{
                  Done()
              }} className='done'><i class="ri-check-fill"></i></button>
              <form className='update' onSubmit={(e)=>{
                HandleUpdate(e,elem._id)
              }} >
                <input id='in' type="text" name="Title" placeholder='Update-update' />
                <input id='in' type="text" name="Description" placeholder='Update-Description'/>
                <button className='up'>update</button>
              </form>
             </div>
            })}
        </div>
        <div className='lastfoot'>📖 Store a daily task 📑</div>
    </div>
  )
}

export default App