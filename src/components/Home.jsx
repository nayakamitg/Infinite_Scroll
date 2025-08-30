import axios from 'axios'
import React, { use, useEffect, useState } from 'react'
import Card from './UI/Card'
import "../assets/home.css"
import { Loader } from 'lucide-react'

const Home = () => {
const [data,setData]=useState([])
// let data=[];
const [error,setError]=useState(null)
const [loading,setLoading]=useState(true)
const [page,setPage]=useState(1)

let image=[]

const getFromApi=async(page)=>{
    try{
        setLoading(true)
    const res=await axios.get(`https://openlibrary.org/search.json?q=the+lord+of+the+rings&page=${page}`);
    // data.push(res.data.docs)
    // data.concat(res.data.docs)
    setData((pre)=>[...pre,...res.data.docs])
    }
    catch (error){
        setError(error)
    }
    finally{
        setLoading(false)
    }
}
    console.log("Data",data)
const getImageFromApi=async(id)=>{
    try{
        setLoading(true)
    const res=await axios.get(`https://covers.openlibrary.org/b/id/${id}-L.jpg`);
    image.push(res.data);
    console.log(res)
    }
    catch (error){
        setError(error)
    }
    finally{
        setLoading(false)
    }
}
//   useEffect(()=>{
//     data?.map((book)=>{
//    console.log(book?.cover_i)
//    getImageFromApi(book?.cover_i)
   
// })

//   },[]) 
console.log(image)

window.addEventListener("scroll",()=>{
    console.log(document.documentElement.scrollHeight)
    console.log(document.documentElement.scrollTop)
    console.log(window.innerHeight)
    if(window.innerHeight+document.documentElement.scrollTop+1>=document.documentElement.scrollHeight)
    {
        setPage(page+1)
    }
})
console.log("Page",page)

useEffect(()=>{
    getFromApi(page);
    },[page])
console.log(data)
console.log(error)


  return (
    <>

    <div className="nav"></div>
    <div className="MainContainer">
        <div className="MainContainerForCards">
   {
    
    data?.map((book)=><Card author={book?.author_name} first_publish_year={book?.first_publish_year} title={book.title}/>)
   }



   </div>
   {loading && <Loader color='white' size={60} />}
   </div>
   </>
  )
}

export default Home
