import React from 'react'
import arrow from "../assets/img/arrows1.png"

const ForSearch = ({text}) => {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="lg:text-[40px] text-[30px] font-bold">{text}</h1>
        <img className="hidden lg:block" src={arrow} alt="" />
      </div>
    </>
  )
}

export default ForSearch
