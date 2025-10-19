import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useLoaderData } from 'react-router';
import HlsPlayer from './components/HlsPlayer';

const FilmDetail = () => {

    const [filmDetail, setFilmDetail] = useState({})
    let gFilmDetail = useLoaderData();

    useEffect(() => {
        setFilmDetail(gFilmDetail)
    }, [])

    return (
        <div className='flex flex-col gap-4'>
            {/* <h1>Oynatmak için Film Posterine Tıklayınız!</h1> */}
            {/* <img width={400} height={400} src={filmDetail.filmPosterUrl} alt={filmDetail.filmName + "Posteri"} /> */}
            <div className=''>
                <HlsPlayer src="/videos/arog/master.m3u8"
                    autoPlay={false} />
            </div>

            <div className='flex items-center md:items-start gap-4 flex-col md:flex-row'>
                <img width={200} height={400} src={filmDetail.filmPosterUrl} alt={filmDetail.filmName + "Posteri"} />

                <p className='text-center md:p-4 md:text-start mt'>{filmDetail.filmDescriptionText}</p>
            </div>
        </div>
    )
}

export default FilmDetail