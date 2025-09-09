export const ResultCard = ({ activity, setLoadFavorites, loadFavorites }) => {
    
    const handleAddFavorite = async () => {
        console.log(activity)
        try {
            const response = await fetch("/api/favorites", {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: activity.activity,
                    random_id: activity.key,
                })
            })
            if (response.ok) setLoadFavorites(loadFavorites + 1)
        } catch(err) {
            console.error(err)
        }
    }

    return(
        <div>
            <h2>{activity.activity}</h2>
            {activity.activity && <button onClick={handleAddFavorite}>favorite this activity</button>}
        </div>
    )
}