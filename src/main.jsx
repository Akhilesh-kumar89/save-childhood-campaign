import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'
import './index.css'
createRoot(document.getElementById('root')).render(
  <HelmetProvider><BrowserRouter><LanguageProvider><ThemeProvider><MotionConfig reducedMotion="user"><App /></MotionConfig></ThemeProvider></LanguageProvider></BrowserRouter></HelmetProvider>
)
