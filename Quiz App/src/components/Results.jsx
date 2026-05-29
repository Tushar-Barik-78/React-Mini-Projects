import { Trophy } from 'lucide-react'
import React from 'react'

const Results = () => {
  return (
    <div className='max-w-4xl mx-auto'>
        <div className='bg-white rounded-2xl shadow-xl p-8 text-center'>
            {/* Header */}
            <div className='mb-8'>
                <div className='inline-flex items-center justify-center w-24 h-24 rounded-full mb-6'>
                    <Trophy className='w-12 h-12 '/>
                </div>
                <h1 className='text-4xl font-bold text-gray-800'>Quiz Completed!</h1>
                <p className='text-2xl font-semibold mb-6'>Performance Message</p>
            </div>

            {/* Cards */}
            <div className='grid md:grid-cols-3 gap-6 mb-8 '>
                <div className='bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded'>

                </div>
            </div>

        </div>
    </div>
  )
}

export default Results