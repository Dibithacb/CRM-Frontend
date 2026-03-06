import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const [customers,setCustomers]=useState([])
    const [loading,setLoading]=useState(true)
    const navigate=useNavigate()

    useEffect(()=>{
        const fetchCustomers=async () => {
            try {
                const response=await axios.get("http://localhost:3000/customers")
                if(response.data.success){
                    setCustomers(response.data.data)
                }
                setLoading(false)
            } catch (error) {
                console.error("Failed to fetch customers",error)
                setLoading(false)
            }
        }
        fetchCustomers()
    },[])

    if(loading){
        return <div className="text-center mt-10">Loading customers ...</div>
    }
  return (
    <div className='min-h-screen bg-gray-100 p-8'>
        <h1 className='text-3xl font-bold mb-6'>All customers</h1>
            <button onClick={()=>navigate("/add-customer")} className='mb-4 bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded'>
                Add New Customer
            </button>
            {customers.length === 0 ? (
                <div>
                    No customers found.
                </div>
            ):(
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {customers.map((customer) =>(
                        <div key={customer._id} className='bg-white p-4 rounded shadow hover:shadow-lg transition'>
                            <h2 className='text-xl font-semibold'>{customer.name}</h2>
                            <p>Email: {customer.email}</p>
                            <p>Phone: {customer.phone}</p>
                            <p>Company: {customer.company}</p>
                            <div className='mt-2 flex gap-2'>
                                <button onClick={()=>navigate(`/customers/${customer._id}`)}
                                    className='bg-blue-500 hover:bg-blue-700 text-white px-2 py-1 rounded'>
                                        View
                                </button>
                                <button onClick={async ()=>{
                                    if(window.confirm(`Are you sure you want to delete ${customer.name}?`)){
                                        try {
                                            await axios.delete(`http://localhost:3000/customers/${customer._id}`)
                                            setCustomers(customers.filter((c)=>c._id != customer._id))
                                        } catch (error) {
                                             console.error("Delete failed", error);
                                        }
                                    }
                                }} className="bg-red-500 hover:bg-red-700 text-white px-2 py-1 rounded">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}

                </div>
            )}
    </div>
  )
}

export default Home
