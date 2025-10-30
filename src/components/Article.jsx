import { useContext } from 'react'
import { themeContext } from '../App'

const Article = ({title}) => {

    const [darkMode] = useContext(themeContext)

  return (
    <div className={`flex flex-col gap-3 border rounded-3xl p-4 w-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'}`}>
        <p className='text-3xl'>{title}</p>
        <p className='text-lg'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit, fugit velit! Natus cum perspiciatis a aliquid recusandae quod molestiae assumenda, sint temporibus reprehenderit numquam aut est fuga laboriosam veniam quibusdam!</p>
    </div>
  )
}

export default Article