import { useState } from 'react'

import './App.css'

import PocetnaStr from './page/PocetnaStr.jsx'
import SignUp from './page/SignUp.jsx'
import SignIn from './page/SignIn.jsx'
import { BrowserRouter as Router, Route, Link, Routes, BrowserRouter, Navigate } from 'react-router-dom';
import MainPage from './page/MainPage.jsx'



function App() {
  
  return (
   
     <Router>
    <>
      
        <Routes>
        <Route exact path="/" element={<PocetnaStr />} />
      
          <Route
          exact
          path="/SignUp"
          element={<SignUp />} />
          <Route exact path="/SignIn" element={<SignIn />} />
          <Route exact path="/MainPage" element={<MainPage />} />
          
        </Routes>
       
      </>
     </Router>
    
  )
}

export default App
