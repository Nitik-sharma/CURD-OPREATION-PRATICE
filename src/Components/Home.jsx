import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Home() {
    const [data,setData]=useState([])

    useEffect(() => {
        
        let fetchData =async () => {
           let res= await axios.get("http://localhost:3030/Products");
            setData(res.data)
        }
        fetchData()
    }, [])

    
    const handleDelete = (id) => {
        console.log(id)
        axios.delete(`http://localhost:3030/Products/${id}`);
        window.location.reload()
    }
  return (
    <div>
      <h1>All Products </h1>
      <button>
        <Link to={"/create"}>Create</Link>
      </button>
      <table border={"1px"}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Price</th>
            <th>Category</th>
            <th>Buttons</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => {
            const { id, price, category } = item;
            return (
              <tr key={id}>
                <td>{id}</td>
                <td>{price}</td>
                <td>{category}</td>
                <td>
                  <button>View</button>
                  <button>Update</button>
                  <button onClick={()=>{handleDelete(id)}}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Home