import React from 'react'

export default function MoveLinks(props) {
    return (
        <>

            <div className='moveLink absolute flex top-0 bg-[#D3FD50] text-black items-center justify-center'>
                <div className='moveX flex  items-center'>
                    <h2 className='whitespace-nowrap font-sans leading-[0.8] pt-2 pb-3 text-center text-[7.5vw] uppercase'>{props.title}</h2>
                    <img className='h-32 rounded-full shrink-0 pt-1 w-80 object-cover ' src={props.img1} alt="" />
                    <h2 className='whitespace-nowrap font-sans leading-[0.8] pt-2 pb-3 text-center text-[7.5vw] uppercase'>{props.title}</h2>
                    <img className='h-32 rounded-full shrink-0 pt-1 w-80 object-cover ' src={props.img2} alt="" />
                </div>
                <div className='moveX flex  items-center'>
                    <h2 className='whitespace-nowrap font-sans leading-[0.8] pt-2 pb-3 text-center text-[7.5vw] uppercase'>{props.title}</h2>
                    <img className='h-32 rounded-full shrink-0 pt-1 w-80 object-cover ' src={props.img1} alt="" />
                    <h2 className='whitespace-nowrap font-sans leading-[0.8] pt-2 pb-3 text-center text-[7.5vw] uppercase'>{props.title}</h2>
                    <img className='h-32 rounded-full shrink-0 pt-1 w-80 object-cover ' src={props.img2} alt="" />
                </div>
            </div>

        </>
    )
}
