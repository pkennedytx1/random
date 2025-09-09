import { useEffect, useState } from "react"

export const Favorites = ({ loadFavorites }) => {
    const [favorites, setFavorites] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    // 1sr arg -> callback, 2nd arg -> dependency array
    useEffect(() => {
        setIsLoading(true)
        setError("")
        getFavorites()
    }, [loadFavorites])
    // if dependency array is [] then we only run the code in the useEffect once on mount

    const getFavorites = async () => {
        try {
            const response = await fetch('/api/favorites')
            const data = await response.json()
            setFavorites(data)
        } catch (err) {
            setError("An error has occurred")
        } finally {
            setIsLoading(false)
        }
    }
    
    return(
        <>
            <h1>Favorites</h1>
            {isLoading && <h2>Loading...</h2>}
            {error && <h2>{error}</h2>}
            {favorites.map((fav) => {
                return(
                    <div key={fav.id}>
                        <h2>{fav.name || 'No name'}</h2>
                    </div>
                )
            })}
        </>
    )
}