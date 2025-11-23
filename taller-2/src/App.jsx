import { useState } from 'react'
import { Route, Routes } from 'react-router'
import PerritosContainer from './containers/PerritosContainer'
import { Menubar } from 'primereact/menubar'


function App() {
  const items = [
    {label:"Home", url:"/"},
    {label:"Perritos", url:"perritos"}
  ]

  return (
    <>
      <div>
        <Menubar model={items}/>
      </div>

      <div className='mt-4'>
        <Routes>
          <Route path='/' element={<PerritosContainer/>}  />
          <Route path='perritos' element={<PerritosContainer/>}/>
        </Routes>
      </div>
    </>
  )
}

export default App
