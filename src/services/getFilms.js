import { supabase } from "../supabaseClient"

const getFilms = async () => {
    const { data, error } = await supabase.from('films').select()
    return data
}

export default getFilms