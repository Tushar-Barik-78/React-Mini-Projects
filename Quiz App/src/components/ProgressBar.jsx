import React from 'react'
import Timer from './Timer'

const ProgressBar = () => {
  return (
    <div className='max-w-3xl bg-white shadow-2xl grid grid-cols-2 '>
      <div className='w-full'>
        <div className='flex justify-between text-gray-700'>
          <span >Question {} to {}</span>
          <span >{}%</span>
        </div>
        <div className='h-3 w-full rounded-full overflow-hidden bg-gray-200'>
          <div className='w-[25%] h-full bg-linear-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-400 ease-out shadow-sm'></div>
        </div>

      </div>

      <Timer/>

    </div>
  )
}

export default ProgressBar