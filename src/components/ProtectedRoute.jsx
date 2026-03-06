import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
    const [isAuthenticated,setIsAuthenticated]=useState(null)
    const navigate=useNavigate()
    useEffect(()=>{
        checkUser()
    },[])
  return children

  async function checkUser() {
    try {
        const response=await axios.get("http://localhost:3000/users/checkUser",{
            withCredentials:true
        })
        setIsAuthenticated(true)
    } catch (error) {
        console.log(error)
        setIsAuthenticated(false)
        navigate('/login')
    }
  }

  if(isAuthenticated === null){
    return <p>Checking authentication...</p> 
  }
  if(isAuthenticated === false){
     return null
  }
     return children
}



export default ProtectedRoute