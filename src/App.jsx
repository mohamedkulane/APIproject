import axios from "axios"
import { useEffect, useState } from "react"

function App(){


  const [Data, setData]=useState([])

  function handleReaddata(){
    axios.get("https://jsonplaceholder.typicode.com/posts").then((response) => {
      setData(response.data)

    })
  }
  useEffect(()=>{
    handleReaddata()
  },[])
  return <>
  <div>
    <table className="mt-10 ml-10 w-[85%]">
      <thead className="bg-teal-500 text-3xl font-semibold text-center ">
        <tr>
          <td className="px-12 py-3">userId</td>
          <td className="px-12 py-3">ID</td>
          <td className="px-12 py-3 ">Title</td>
          <td className="px-12 py-3">Body</td>
        </tr>
      </thead>
      {
        Data.map((item)=>{
          return       <tbody>
        <tr>
          <td className="  text-center border-black border-b-2 text-2xl border-l-2">{item.userId}</td>
          <td className=" text-center border-black border-b-2 text-2xl border-l-2">{item.id}</td>
          <td className=" text-center border-black border-b-2 text-2xl border-l-2">{item.title}</td>
          <td className=" text-center border-black border-b-2 text-2xl border-l-2 border-r-2">{item.body}</td>
        </tr>
      </tbody>
        })
      }

    </table>
  </div>
  
  
  
  
  
  
  
  </>
}
export default App