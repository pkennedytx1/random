import { Button } from "react-bootstrap"

export const SearchInput = ({ setActivity }) => {
    
    const getRandomActivity = async () => {
        const response = await fetch("random-api/random")
        const activity = await response.json()
        setActivity(activity)
    }

    return(
        <>
            <Button
                variant="outline-secondary"
                id="button-addon2"
                onClick={getRandomActivity}
            >
                Find Activity
            </Button>
        </>
    )
}