import './App.css'
import { createContext, useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Main from './components/Main'


export const themeContext = createContext(null)

function App() {

  const [darkMode, setDarkMode] = useState(false)


  return (
    <themeContext.Provider value={[darkMode, setDarkMode]}>
      <div className='flex flex-col min-h-screen'>
        <Navbar />
        <div className="flex">
          <Sidebar />
          <Main />
        </div>
      </div>
    </themeContext.Provider>
  )
}

export default App
