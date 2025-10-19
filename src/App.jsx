import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HlsPlayer from './components/HlsPlayer'
import { useEffect } from 'react'
import { supabase } from './supabaseClient'
import { Link, useLoaderData } from 'react-router'
// component
function App() {
  const [filmList, setFilmList] = useState([])
  let gFilmList = useLoaderData();
  useEffect(() => {
    setFilmList(gFilmList)
  }, [])

  // filmgezegenidb
  // FilmGezegeni01

  return (

    <>
      <h1 className="text-4xl font-bold mb-4">Film Gezegenine Hoş Geldin ✨</h1>
      <ul className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8'>
        {
          filmList?.map(film => (<li key={film.id}>
            <Link to={"/" + film.id}>
              <div className='px-0 pb-4 cursor-pointer h-[350px] md:h-[500px] flex flex-col gap-4 items-center justify-center bg-white/20 hover:bg-white/30 rounded-lg border border-white/30 transition'>
                <img width={400} height={400} src={film.filmPosterUrl} alt={film.filmName + "Posteri"} />
                <h1 className='text-xl font-semibold'>{film.filmName}</h1>
              </div></Link>
          </li>))
        }
      </ul>
    </>

  )
}

export default App
