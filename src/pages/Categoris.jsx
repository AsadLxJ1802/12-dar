import { useContext } from "react"
import { Context } from "../context/Context"

function Categoris() {
  const { categories } = useContext(Context)
    
  return (
    <div className="py-5 px-6  flex  items-center gap-10 ">
      {categories.map(item => (
        <div className="border py-3 px-5 rounded-2xl"  key={item.id}>{item.name}</div>
      ))}
    </div>
  )
}

export default Categoris
