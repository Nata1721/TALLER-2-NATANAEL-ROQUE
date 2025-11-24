import { useState } from 'react'
import { Route, Routes } from 'react-router'
import PerritosContainer from './containers/PerritosContainer'
import { Menubar } from 'primereact/menubar'
import Home from './containers/Home'


function App() {
  const items = [
    {label:"Home", url:"/"},
    {label:"Perritos", url:"implementacion"}
  ]

  return (
    <>
      <div>
        <Menubar model={items}/>
      </div>

      <div className='mt-4'>
        <Routes>
          <Route path='/' element={<Home/>}  />
          <Route path='implementacion' element={<PerritosContainer/>}/>
        </Routes>
      </div>
    </>
  )
}

export default App
