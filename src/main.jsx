import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, createBrowserRouter } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/home/home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import { RouterProvider } from 'react-router-dom'
 export const router  = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {
        path: "hhh",
        element: <Home />
      },
      {
        path: "/about",
        element: <About/>

      },
      {
        path:"/contact",
        element: <Contact/>
      }
    ]
  }
 
] )

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    
     <RouterProvider router={router} >
      <App />
     </RouterProvider>
        

    
  </StrictMode>,
)
