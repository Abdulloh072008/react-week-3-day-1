import React from 'react'
import vector from "../../assets/img/Vector (50).png"
import group from "../../assets/img/Group 673.png"
import group1 from "../../assets/img/Group 3442.png"
import group10 from "../../assets/img/Group (10).png"
import vector51 from "../../assets/img/Vector (51).png"
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import PhoneIcon from '@mui/icons-material/Phone';
import MenuIcon from '@mui/icons-material/Menu';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { Button } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search';

const Header = () => {
    return (
        <>
            <header>
                <nav className='bg-[#EFF0F0]'>
                    <div className='max-w-386.25 m-auto w-[90%] lg:flex items-center justify-between py-3 md:hidden'>
                        <div className='lg:flex items-center gap-40 hidden'>
                            <div className='flex items-center gap-2'>
                                <LocationOnOutlinedIcon sx={{ fontSize: "17px" }} />
                                <p>Россия, Москва, 38КМ МКАД, 6Бс1</p>
                            </div>
                            <div className='flex items-center gap-2'>
                                <ScheduleOutlinedIcon sx={{ fontSize: "17px" }} />
                                <p>Россия, Москва, 38КМ МКАД, 6Бс1</p>
                            </div>
                        </div>
                        <div className="lg:flex hidden items-center gap-2">
                            <img src={vector} alt="" />
                            <p className="underline">Whatsapp</p>
                        </div>

                        <div className='md:hidden flex items-center justify-between py-3'>
                            <p>+7 (800) 551-94-31</p>
                            <div className='flex items-center gap-1'>
                                <PhoneIcon sx={{ color: "#CA0100" }} />
                                <p className='text-[#CA0100]'>Обратный звонок</p>
                            </div>
                        </div>
                    </div>
                </nav>

                <nav className='max-w-386.25 m-auto w-[90%] flex items-center justify-between py-3'>
                    <div className='flex items-center gap-4'>
                        <MenuIcon sx={{ fontSize: { lg: 28, xs: 20 }, }} />
                        <img className='lg:w-49.5 w-31.75' src={group} alt="" />
                        <hr className='h-8.5 w-0 border hidden lg:block text-[gray]' />
                        <img className='hidden lg:block' src={group1} alt="" />
                    </div>
                    <div className='lg:flex items-center gap-5 hidden'>
                        <p className='text-[14px] hover:text-[#CA0100]'>Подбор авто</p>
                        <p className='text-[14px] hover:text-[#CA0100]'>О компании</p>
                        <p className='text-[14px] hover:text-[#CA0100]'>Техцентр</p>
                        <p className='text-[14px] hover:text-[#CA0100]'>Отзывы</p>
                        <p className='text-[14px] hover:text-[#CA0100]'>Контакты</p>
                    </div>
                    <div className='flex items-center gap-5'>
                        <div className=' items-start gap-2 hidden lg:flex'>
                            <img className='mt-1' src={group10} alt="" />
                            <div className='w-fit text-end'>
                                <h1 className='hidden md:block lg:text-[24px] md:text-[18px] font-bold'>+7 (800) 551-94-31</h1>
                                <p className='hidden lg:block'>+7 (495) 292-18-67</p>
                            </div>
                        </div>
                        <div className='hidden lg:block'>
                            <Button sx={{ padding: "15px 20px", background: "#CA0100" }} variant="contained">Обратный звонок</Button>
                        </div>
                    </div>
                    <div className='flex items-center gap-6 lg:hidden'>
                        <div className='flex items-center gap-2 mr-5'>
                            <img className='mt-1 hidden md:block' src={group10} alt="" />
                            <div className='w-fit text-end'>
                                <h1 className='hidden md:block lg:text-[24px] md:text-[18px] font-bold'>+7 (800) 551-94-31</h1>
                                <p className='hidden lg:block'>+7 (495) 292-18-67</p>
                            </div>
                        </div>
                        <FavoriteBorderIcon sx={{ color: "gray" }} />
                        <img src={vector51} alt="" />
                        <SearchIcon sx={{ color: "gray" }} />
                    </div>
                </nav>

                <nav className='max-w-386.25 m-auto w-[90%] lg:flex items-center justify-between py-4 hidden'>
                    <p>Каталог авто</p>
                    <p>Авто с пробегом</p>
                    <p>Кредит и рассрочка</p>
                    <p>Спецпредложения</p>
                    <p>Такси в кредит</p>
                    <div className='flex items-center gap-5'>
                        <FavoriteBorderIcon sx={{ color: "gray" }} />
                        <img src={vector51} alt="" />
                        <SearchIcon sx={{ color: "gray" }} />
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Header
