import React from 'react'
import group34 from "../../assets/img/Group 3456.png"
import group33 from "../../assets/img/Group 3330.png"
import rio from "../../assets/img/rio_new 1.png"
import Logics from '../Logics/Logics'
import Button from '@mui/material/Button';
import ForSearch from '../ForSearch'
import Card from '../shared/Card'
import rectangle from "../../assets/img/Rectangle 438.png"
import rectangle4 from "../../assets/img/Rectangle 440.png"
import rectangle3 from "../../assets/img/Rectangle 439.png"
import png3 from "../../assets/img/pngwing 3.png"
import TextField from '@mui/material/TextField';
import Cards from '../shared/Cards'
import group35 from '../../assets/img/Group 3532.png'




const Main = () => {
  return (
    <>
      <main>
        <section className="max-w-386.25 w-[90%] m-auto flex items-center justify-between flex-col lg:flex-row py-10 rounded-[10px] bg-[#EDEEEE] my-10">
          <div className="flex flex-col gap-5 items-start pl-15">
            <img src={group34} />
            <h1 className="lg:text-[50px] text-[32px] md:w-150">Грандиозная распродажа тестового парка! </h1>
            <p className="text-[29px] text-[gray]">Узнай свою цену!</p>
            <img className="lg:mt-25 mt-10" src={group33} alt="" />
          </div>
          <div>
            <img className="mt-10 lg:mt-0" src={rio} alt="" />
          </div>
        </section>

        <section className="max-w-350 m-auto w-[90%]">
          <h1 className="lg:text-[40px] text-[30px] text-center">Автомобили в наличии с ПТС</h1>
          <Logics />
          <Button sx={{ display: { lg: "block", xs: "none" }, margin: "auto", marginTop: "40px", padding: "15px 80px", background: "#CA0100" }} variant="contained">Показать  еще</Button>
        </section>

        <section className="max-w-350 m-auto w-[90%] py-15">
          <ForSearch text={"Наши подборки"} />
          <div className="flex items-center justify-between overflow-auto gap-5 mt-5">
            <Card text={<>Семейные <br /> автомобили</>} img={rectangle} />
            <Card text={<>Автомобили для <br /> путешествий</>} img={rectangle4} />
            <Card text={<>Городские <br />автомобили</>} img={rectangle3} />
          </div>
        </section>

        <section className="bg-[#262626] flex items-center gap-10 max-w-350 m-auto w-[90%] flex-col md:flex-row rounded-3xl py-5 my-5">
          <div>
            <img src={png3} alt="" />
          </div>
          <div className="flex flex-col gap-8 text-white px-5">
            <div>
              <h1 className="lg:text-[30px] text-[24px] font-bold">Перебьем предложения от конкурентов!</h1>
              <p className="text-[20px] mt-3">Скидки <span className="text-[#CA0100]"> от 10 до 25% </span>на стоимость автомобиля </p>
            </div>
            <div className="flex lg:items-center gap-5 flex-col lg:flex-row">
              <TextField sx={{ background: "white", borderRadius: "5px", width: { lg: 369, sm: 320, xs: "100%" } }} id="outlined-basic" label="Ваш телефон" variant="outlined" />
              <Button sx={{ background: "#CA0100", height: 56, width: { lg: 369, sm: 320, xs: "100%" } }} variant="contained">Получить предложение</Button>
            </div>
            <p className="text-[13px] text-[gray]">Нажимая кнопку “Отправить” Вы даете согласие на обработку своих персональных данных</p>
          </div>
        </section>

        <section className="max-w-350 m-auto w-[90%] py-10">
          <ForSearch text={"Спецпредложения"} />
          <div className="flex items-center justify-between overflow-auto gap-5 mt-5">
            <Cards text={"Первый автомобиль"} name={"1,9% по льготной ставке"} img={group35} />
            <Cards text={"Семейный автомобиль"} name={"1,9% по льготной ставке"} img={group35} />
            <Cards text={"Экспресс-кредит"} name={"1,9% по льготной ставке"} img={group35} />
          </div>
        </section>
      </main>
    </>
  )
}

export default Main
