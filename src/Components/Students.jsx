import React from 'react'

export const Students = () => {
  return (
    <div className='max-w-7xl  mx-auto'>
        <div className='pt-7 border-b border-gray-300 pb-6'>
            <h2 className='text-center text-5xl text-blue-950 font-semibold'>Student Managment App</h2>
        </div>
        <div>
            <h2>Add New Student</h2>
            <form>
                <input type="text" placeholder='Enter Name' />
                <input type="text" placeholder='Enter Email' />
                <button>Add Student</button>
            </form>
        </div>
        </div>
  )
}
