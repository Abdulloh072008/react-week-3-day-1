import React from 'react'
import { Button } from '@mui/material';

const Cards = ({text,name,img}) => {
  return (
    <div className="bg-cover bg-center min-w-110 h-49 bg-linear-to-r from-[#EFF0F0]" style={{backgroundImage:`url(${img})`}}>
      <div className="pl-7 pt-5">
        <h1 className="text-[20px] font-bold">{text}</h1>
        <p className="text-[14px] text-[gray]">{name}</p>
        <Button sx={{background:"#D8D9DA",boxShadow:"0px 0px 0px" ,marginTop:"70px", color:"black"}} variant="contained">Узнать больше</Button>
      </div>
    </div>
  )
}

export default Cards
