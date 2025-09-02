import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { nanoid } from 'nanoid'
import reactlogo from './assets/react.svg'
import show from './assets/show.png'
import hidepic from './assets/hide.png'
function App() {

const itemsArray = localStorage.getItem('info')? JSON.parse(localStorage.getItem('info')):[]
const [info,setInfo] = useState(itemsArray)
function add(){
  if(document.getElementById("text").value!=""){
    const date = new Date().getDay()
const data = {
    id: nanoid(),
    text: document.getElementById("text").value,
    deleted: false,
    checked: false,
    date: date === 1? "Monday" : date === 2? "Tuesday" : date === 3? "Wednesday" : date === 4? "Thursday": date === 5? "Friday" : date === 6? "Saturday" : "Sunday",
    textArea: true,
    textAreaText: "",
    image: ""
  }
  document.getElementById("text").value = ""
  setInfo(prev =>([...prev,data]))
  }
}
function Delete(id){
setInfo(prev => prev.map(
  data => id === data.id? {...data, deleted:true} : data
))
}
function Update(id){
  setInfo(prev => prev.map(
    data => id === data.id? {...data, checked:!data.checked} : data
  ))
  
}


function restore(){
  setInfo(prev =>prev.map(
    data => ({...data, deleted: false})
  ))
}
console.log(info)

useEffect(()=>{
  localStorage.setItem('info',JSON.stringify(info))
},[info])

function change(e,id){
  setInfo(prev => prev.map(
    data => id === data.id? {...data,textAreaText: e} : data
  ))
}
function hide(id){
  setInfo(prev => prev.map(
    data => id === data.id? {...data,textArea: !data.textArea} : data
  ))
}

function changeImg(e,id){
  const reader = new FileReader()
  reader.addEventListener('load',()=>{
    setInfo(prev => prev.map(
    data => id === data.id? {...data, image: reader.result}: data
  ))
  })
  reader.readAsDataURL(e.target.files[0])
  
}

  return (
    <div className="todo-container">
      <h1 className='todo-title'>Todo App</h1>
      <div 
        className="todo-input-row"
        style={{display:"flex", gap:"30px", justifyContent:"center"}}>
        <input type="text" id='text' className="todo-input" />
        <button onClick={add} className='todo-add-btn'>+</button>
      </div>
      <div className="todo-list">
        {info ? info.map(
          data => (
            (!data.deleted) ? (
              <>
              <div
                className={`todo-item${data.checked ? ' completed' : ''}`}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "30px", margin: "0 auto" }}
                key={data.id}
              >
                <button onClick={()=>hide(data.id)} style={{borderRadius:"5px", border:"0px solid grey",fontWeight:"bold", backgroundColor:"white", cursor:"pointer"}}> <img src={data.textArea === true?hidepic:show} style={{width:"50px", height:"50px"}} alt="" /></button>
                <input className="todo-checkbox" type="checkbox" onChange={() => { Update(data.id) }} checked={data.checked ? true : false} style={{cursor:"pointer"}}/>
                <p key={data.id} style={{ textDecoration: data.checked ? "line-through" : "none" }}>{data.text} <b>({data.date})</b> </p>
                <button className="todo-delete-btn" onClick={() => { Delete(data.id) }}>Delete</button>
              </div>
              {data.textArea?
  <>
    <textarea
      onChange={(e)=>{change(e.target.value,data.id)}}
      placeholder="You can write your details here"
      value={data.textAreaText}
    />
    <label htmlFor={`picture-${data.id}`} className="upload-label">
      Upload Picture as Note
    </label>
    <input
      type="file"
      id={`picture-${data.id}`}
      onChange={(e)=>{ changeImg(e,data.id) }}
    />
    {data.image ? (
      <img
        src={data.image}
        style={{
          width: "100px",
          height: "100px",
          margin: "0 auto",
          border: "1px solid green",
          borderRadius:"15px"
        }}
        alt=""
      />
    ) : null}
  </>
: null}
              </>
              
              
            ) : null
          )
        ) : null}
      </div>
      <button onClick={restore}style={{
        width:"max-content",
        margin:"0 auto",
        padding:"10px",
        cursor:"pointer",
        border:"0",
        color:"white",
        borderRadius:"5px",
        fontWeight:"bold"
      }}
      className='restore'
      >Restore All</button>
    </div>
  )
}

export default App
