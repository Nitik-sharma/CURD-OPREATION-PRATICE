import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Create() {
    const [formData, setFormData] = useState({
        id: "",
        price: "",
        category:""
    })
    const navigate=useNavigate()
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Hello")
        console.log(formData)

        axios.post("http://localhost:3030/Products", formData);
        navigate("/")
    }
  return (
      <div>
          <form action="" onSubmit={handleSubmit}>
              <input type="text" name="id" id="" onChange={(e)=>setFormData({...formData,id:e.target.value})}/>
              <input type="number" name="price" id="" placeholder='enter price in number 'onChange={(e)=>{setFormData({...formData,price:e.target.value})}} />
              <input type="text" name="cateegory" id="" onChange={(e)=>{setFormData({...formData,category:e.target.value})}}/>
              <button type='submit'>Submit</button>
          </form>
    </div>
  )
}

export default Create