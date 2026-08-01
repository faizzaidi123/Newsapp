import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './AuthContext'
import { ThemeProvider } from './ThemeContext'
import ProtectedRoute from './ProtectedRoute'
import Navbar from './Navbar'
import Footer from './Footer'
import Home from './Home'
import Login from './Login'
import Signup from './Signup'
import ForgotPassword from './ForgotPassword'
import VideoNews from './VideoNews'
import CityNews from './CityNews'
import ScrollToTop from './ScrollToTop'

export default function App() {
  let [language, setLanguage] = useState("hi")
  let [search, setSearch] = useState("")
  function changeLanguage(input) {
    setLanguage(input)
  }
  function changeSearch(input) {
    setSearch(input)
  }
  return (
    <ThemeProvider>
    <AuthProvider>
      <BrowserRouter>
        <Navbar changeLanguage={changeLanguage} changeSearch={changeSearch} />
        <Routes>
          <Route path='' element={<ProtectedRoute><Home search={search} language={language} q="All" /></ProtectedRoute>} />
          <Route path='/All' element={<ProtectedRoute><Home search={search} language={language} q="All" /></ProtectedRoute>} />
          <Route path='/Politics' element={<ProtectedRoute><Home search={search} language={language} q="Politics" /></ProtectedRoute>} />
          <Route path='/Crime' element={<ProtectedRoute><Home search={search} language={language} q="Crime" /></ProtectedRoute>} />
          <Route path='/Science' element={<ProtectedRoute><Home search={search} language={language} q="Science" /></ProtectedRoute>} />
          <Route path='/Technology' element={<ProtectedRoute><Home search={search} language={language} q="Technology" /></ProtectedRoute>} />
          <Route path='/Entertainment' element={<ProtectedRoute><Home search={search} language={language} q="Entertainment" /></ProtectedRoute>} />
          <Route path='/Sports' element={<ProtectedRoute><Home search={search} language={language} q="Sports" /></ProtectedRoute>} />
          <Route path='/Cricket' element={<ProtectedRoute><Home search={search} language={language} q="cricket" /></ProtectedRoute>} />
          <Route path='/IPL' element={<ProtectedRoute><Home search={search} language={language} q="IPL" /></ProtectedRoute>} />
          <Route path='/Economics' element={<ProtectedRoute><Home search={search} language={language} q="Economics" /></ProtectedRoute>} />
          <Route path='/International' element={<ProtectedRoute><Home search={search} language={language} q="International" /></ProtectedRoute>} />
          <Route path='/India' element={<ProtectedRoute><Home search={search} language={language} q="India" /></ProtectedRoute>} />
          <Route path='/Jokes' element={<ProtectedRoute><Home search={search} language={language} q="Jokes" /></ProtectedRoute>} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/video-news' element={<ProtectedRoute><VideoNews /></ProtectedRoute>} />
          <Route path='/city-news' element={<ProtectedRoute><CityNews /></ProtectedRoute>} />
          <Route path='/*' element={<ProtectedRoute><Home search={search} q="All" /></ProtectedRoute>} />
        </Routes>
        <Footer />
        <ScrollToTop />
      </BrowserRouter>
    </AuthProvider>
    </ThemeProvider>
  )
}
