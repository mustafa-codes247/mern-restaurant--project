import React from 'react'
import './App.css';
import {Route, Routes} from 'react-router-dom'
import {Toaster} from 'react-hot-toast'
import Home from './pages/Home';
import Success from './pages/Success';
import NotFound from './pages/NotFound';

const App = () => {
  return ( 
    <>
      <Routes>
          <Route path='/' element={<Home/>}> </Route>
          <Route path='/success' element={<Success/>}> </Route>
          <Route path='/*' element={<NotFound/>}> </Route>
      </Routes>
    </>
  )
}

export default App
