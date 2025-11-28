import React from 'react'
import {useForm} from 'react-hook-form'
import {useNavigate} from 'react-router-dom'

const AddProduct = () => {

    const{register,handleSubmit,reset}=useForm()
    const navigate=useNavigate()

    const onSubmit = async (data)=>{
        console.log(data)
        const response =await fetch("http://fakestoreapi.com/products",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(data)
        })
        if(!response.ok){
          throw new error("Failed to add product")
        }

        alert('Product Added!')
        reset()
        navigate('products')
    }
  return (
    <div className='flex justify-center items-center min-h-screen bg-indigo-200'>
        <form className="bg-fuchsia-100 p-6 rounded-lg shadow-md w-96 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <h2 className='text-x1 font-semibold text-center'>Add product</h2>
            

            <input placeholder='Enter our product name' 
            className ='w-full border p-2 rounded'
            {...register("name")}   
            />

            <input placeholder='Enter our product price' 
            className ='w-full border p-2 rounded'
            {...register("price")}
            />

            <input placeholder='Enter our product image' 
            className ='w-full border p-2 rounded'
            {...register("image")}
            />

            <textarea placeholder='Enter our product category' 
            className ='w-full border p-2 rounded'
            {...register("category")}
            />

            <button className='w-full bg-purple-300 hover:bg-indigo-500 text -white py-2 rounded'>Add Product
            </button>
            </form> 
            
            </div>
  )
}

export default AddProduct
