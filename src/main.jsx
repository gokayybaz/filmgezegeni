import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router';
import getFilms from './services/getFilms.js';
import Layout from './Layout.jsx';
import FilmDetail from './FilmDetail.jsx';
import getFilmById from './services/getFilmById.js';


const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: App, loader: getFilms },
      {
        path: ":filmId",
        Component: FilmDetail,
        loader: getFilmById
      },
    ],
  },


]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
