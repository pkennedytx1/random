import { Favorites } from "./Favorites"
import { ResultCard } from "./ResultCard"
import { SearchInput } from "./SearchInput"
import { useState } from "react"
import { UserInfo } from "./UserInfo"

export const RandomSearch = () => {
    // State exists in this component
    const [activity, setActivity] = useState([])
    const [loadFavorites, setLoadFavorites] = useState(0)
    
    console.log(activity)
    return(
        <div>
            <UserInfo />
            <h1>Activities Randomized</h1>
            {/* SearchInput is a child component of RandomSearch */}
            <SearchInput
                // Passing the setter to the child - SearchInput
                setActivity={setActivity}
            />
            {/* ResultCard is a child component of RandomSearch */}
            <ResultCard
                activity={activity}
                setLoadFavorites={setLoadFavorites}
                loadFavorites={loadFavorites}
            />
            <Favorites loadFavorites={loadFavorites} />
        </div>
    )
}