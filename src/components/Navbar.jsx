import React, { useContext } from 'react'
import { themeContext } from '../App'

const Navbar = () => {

    const [darkMode, setDarkMode] = useContext(themeContext)

    const onThemeChange = ()=>{
        setDarkMode(!darkMode)
    }

  return (
    <div className='flex p-2 gap-2 text-xl'>
        <a href="">home</a>
        <a href="">conatct</a>
        <a href="">about us</a>
        <div className='border rounded p-2 flex gap-1'>
            <input onChange={onThemeChange} type="checkbox"/>
            <p>dark mode</p>
        </div>
    </div>
  )
}

export default Navbar