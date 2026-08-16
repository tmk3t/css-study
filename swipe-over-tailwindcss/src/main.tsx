import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './SwipeOverImage'
import './index.css'
import SwipeOver from './SwipeOver'
import ZoomingImage from './ZoomingImage'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    {/* <App /> */}
    <ZoomingImage />
    <SwipeOver />
  </React.StrictMode>
)
