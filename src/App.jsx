import { RandomSearch } from "./components/RandomSearch"
import { UserProvider } from "./contexts/UserContext"

function App() {
  
  return (
    <>
      <UserProvider>
        <RandomSearch />
      </UserProvider>
    </>
  )
}

export default App
