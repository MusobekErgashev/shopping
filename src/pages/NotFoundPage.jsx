import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <div className='text-center mt-30 flex flex-col gap-3 items-center'>
      <h1 className='text-red-700 font-semibold text-3xl'>Your are in wrong directory my nigga</h1>
      <Link to="/" className='text-[22px] border text-green-900 font-medium border-green-900 px-4 rounded w-max'>Go back to Home page sucker</Link>
    </div>
  )
}

export default NotFoundPage