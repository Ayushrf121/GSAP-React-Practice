import React from 'react'
import Video from './Video'
function HomeHeroText() {
  return (
    <div className='font-sans pt-5 text-center'>
      {/* leading is for line height */}
      <div className='text-[9.5vw] uppercase leading-[9.1vw] flex justify-center items-center'>The Spark</div>
      <div className='text-[9.5vw] uppercase leading-[9.1vw] flex justify-center items-center'>
        Who
        <div className='h-[8vw] w-[16vw] overflow-hidden rounded-4xl'>
          <video className=' rounded-4xl' autoPlay loop muted src="293788_large.mp4"></video>
        </div>
        Generates
      </div>
      <div className='text-[9.5vw] uppercase leading-[9.1vw] flex justify-center items-center'>Creativity</div>
    </div>
  )
}

export default HomeHeroText
