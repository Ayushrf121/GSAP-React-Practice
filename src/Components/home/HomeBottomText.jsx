import React from 'react'
import { Link } from 'react-router-dom'
function HomeBottomText() {
  return (
    <div className='text-white flex justify-center items-center gap-2'>
      <Link to='/projects' className='text-[5.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50]   leading-[5.5vw] uppercase border-2 px-14 pt-0  border-white rounded-full'>Projects</Link>
      <Link to='/agence' className='text-[5.5vw]  hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[5.5vw] uppercase border-2 px-14 pt-0 border-white rounded-full'>Agence</Link>
    </div>
  )
}

export default HomeBottomText
