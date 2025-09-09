import React from 'react'

const Top = ({ onOpenForm }) => {
  return (
    <div className='bg-[#10243c] text-center py-2 text-white font-medium'>
      <button
        onClick={onOpenForm}
        className=' text-white hover:text-amber-100 transition duration-500 focus:outline-none cursor-pointer'
      >
        START YOUR 30 DAY FREE TRIAL
      </button>
    </div>
  )
}

export default Top