import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { appRouting } from './routers/appRouting.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouting} ></RouterProvider>
  </StrictMode>,
)
