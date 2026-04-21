import React from 'react'
import Button from '@mui/material/Button';


const Card = ({ text,img }) => {
    return (
        <div style={{ backgroundImage: `url(${img})` }} className="bg-cover bg-center  min-w-110 h-79">
            <div className=" flex items-center justify-around pt-60">
                <h1 className="text-white text-[20px] font-bold">{text}</h1>
                <Button sx={{background:"#CA0100" , padding:"10px 30px"}} variant="contained">Посмотреть</Button>
            </div>
        </div>
    )
}

export default Card
