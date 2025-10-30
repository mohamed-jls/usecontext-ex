import { useContext } from 'react'
import Article from './Article'
import { themeContext } from '../App'

const Main = () => {

    const [darkMode] = useContext(themeContext)

  return (
    <div className={`flex flex-col gap-3 w-full p-3 ${darkMode ? 'bg-gray-500' : 'bg-white '}`}>
        <Article title='title1'/>
        <Article title='title2'/>
        <Article title='title3'/>
        <Article title='title4'/>
        <Article title='title5'/>
        <Article title='title6'/>
    </div>
  )
}

export default Main