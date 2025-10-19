import { supabase } from "../supabaseClient"

const getFilmById = async ({ params }) => {
    const { data, error } = await supabase.from('films').select('*').eq('id', params.filmId).single()
    return data
}

export default getFilmById