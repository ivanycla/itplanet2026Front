import { useState } from 'react'
import { Route,BrowserRouter,Routes } from 'react-router-dom'


import './App.css'
import RegPage from './pages/regPage/ui/RegPage'
import Login from './pages/Login/Login'
import MainPage from './pages/MainPage/MainPage'
import Admin from './pages/Admin/Admin'
import Profile from './pages/Profile/Profile'
import DetailVacationPage from './pages/DetailVacationPage/DetailVacationPage'




function App() {


  return (
    <>
       <BrowserRouter basename='/'>
      {/* Показываем BitrixChat только если авторизован */}
      
      
      <Routes>
        <Route path='/' element={<MainPage/>}/>

        <Route path='/registration' element={<RegPage/>}/>
        <Route path ='/login' element={<Login/>}/>
        <Route path ='/admin' element={<Admin/>}/>
        <Route path ='/profile' element={<Profile/>}/>
        <Route path ='/vacation/:id' element={<DetailVacationPage/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
