import React, { useState, useEffect } from 'react'
import Sidebar from './components/sidebar'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Chatbox from './components/chatbox'
import Credits from './pages/credits'
import Community from './pages/community'
import { assets } from './assets/assets'
import './assets/prism.css'
import Loading from './pages/loading'
import Login from './pages/login'
import { useAppContext } from './context/AppContext'


const App = () => {

  const { user } = useAppContext()

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { pathname } = useLocation()

  const navigate = useNavigate()


  // Show loading page when application starts
  useEffect(() => {

    if (pathname === '/') {

      const hasLoaded =
        sessionStorage.getItem('quickgpt-loaded')

      if (!hasLoaded) {

        sessionStorage.setItem('quickgpt-loaded', 'true')

        navigate('/loading', { replace: true })

      }

    }

  }, [pathname, navigate])


  // Loading page
  if (pathname === '/loading') {
    return <Loading />
  }


  return (
    <>

      {!isMenuOpen && (

        <img
          src={assets.menu_icon}
          className='absolute top-3 left-3 w-8 h-8 cursor-pointer md:hidden not-dark:invert'
          onClick={() => setIsMenuOpen(true)}
          alt=""
        />

      )}


      {user ? (

        <div className='dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white'>

          <div className='flex h-screen w-screen'>

            <Sidebar
              isMenuOpen={isMenuOpen}
              setIsMenuOpen={setIsMenuOpen}
            />

            <Routes>

              <Route
                path='/'
                element={<Chatbox />}
              />

              <Route
                path='/credits'
                element={<Credits />}
              />

              <Route
                path='/community'
                element={<Community />}
              />

              <Route
                path='/login'
                element={<Login />}
              />

            </Routes>

          </div>

        </div>

      ) : (

        <div className='bg-gradient-to-b from-[#242124] to-[#000000] flex items-center justify-center h-screen w-screen'>

          <Login />

        </div>

      )}

    </>
  )
}


export default App