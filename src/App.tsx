import React from 'react'
import Header from './components/header/Header'
import Main from './components/main/Main'
import Footer from './components/footer/Footer'
import 'bootstrap/dist/css/bootstrap.min.css';
import Ex01 from './components/PTIT_CNTT_IT104_SS22_Ex01/Ex01';
import Ex02 from './components/PTIT_CNTT_IT104_SS22_Ex02/Ex02';
import Cart from './components/PTIT_CNTT_IT104_SS22_Ex03/Cart';
import UserDropdown from './components/PTIT_CNTT_IT104_SS22_Ex04/UserDropdown';
import AlertMessages from './components/PTIT_CNTT_IT104_SS22_Ex05/AlertMessagers';
import Spinners from './components/PTIT_CNTT_IT104_SS22_Ex06/Spinners';
import WarningToast from './components/PTIT_CNTT_IT104_SS22_Ex07/WarrningToasts';
import RegisterForm from './components/PTIT_CNTT_IT104_SS22_Ex08/RegisterForm';



export default function App() {
  return (
    <div>
      {/* <Header></Header>
      <Main></Main>
      <Footer></Footer> */}
      <Ex01></Ex01>
      <Ex02></Ex02>
      <Cart></Cart>
      <UserDropdown></UserDropdown>
      <AlertMessages></AlertMessages>
      <Spinners></Spinners>
      <WarningToast></WarningToast>
      <RegisterForm></RegisterForm>
    </div>
  )
}
