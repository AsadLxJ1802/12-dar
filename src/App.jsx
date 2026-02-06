import Dashboard from "./modules/Dashboard"
import Navbar from "./modules/Navbar"


function App() {

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Navbar/>
        <Dashboard/>
      </div>
    </>
  )
}

export default App
