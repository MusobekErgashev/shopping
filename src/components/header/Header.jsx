import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { headerLinks } from './HeaderLinks'

const Header = ({ search, setSearch, isDark, setIsDark }) => {
  const navigate = useNavigate()

  return (
    <div className='flex py-4 justify-between items-center gap-5'>
      <Link to="/" className='text-green-600 font-bold text-[28px]'>Logo</Link>

      <form className='flex items-center gap-2 w-full min-w-80' onSubmit={(e) => e.preventDefault()}>
        <Link to="categories" className="px-4 h-9 flex items-center rounded cursor-pointer bg-green-600 text-white font-semibold">Categories</Link>

        <input onClick={() => navigate('/search')} onChange={(e) => setSearch(e.target.value)} value={search} type="text" className={`outline-0 border border-green-600 rounded p-2 h-9 w-full ${isDark ? 'text-white' : 'text-black'}`} placeholder='Search' />
      </form>

      <ul className="flex items-center gap-5 whitespace-nowrap text-[17px] font-normal">
        {
          headerLinks.map((item, index) => {
            return (
              <NavLink to={item.path} key={index} className={({ isActive }) => `hover:text-green-600 transition ${isActive ? 'text-green-600' : isDark ? 'text-white' : 'text-black' }`}>
                {item.title}
              </NavLink>
            )
          })
        }

        <button onClick={() => setIsDark(prev => !prev)} className={`h-9 px-4 rounded cursor-pointer font-medium ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}>{isDark ? 'Light mode' : 'Dark mode'}</button>
      </ul>
    </div>
  )
}

export default Header