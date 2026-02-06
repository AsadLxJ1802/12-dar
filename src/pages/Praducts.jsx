import { useContext, useState } from "react"
import Modal from "../components/Modal";
import { Context } from "../context/Context";

function Praducts() {
  const { products, setProducts } = useContext(Context)
  const [newProduct, setNewProduct] = useState({
    img: "",
    name: "",
    price: "",
    categoryId: 1
  })
  const [showModal, setShowModal] = useState(false)

  function handleAdd() {
    setShowModal(true)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const product = { id: Date.now(), ...newProduct }
    setProducts(prev => [...prev, product])
    setNewProduct({ img: "", name: "", price: "", categoryId: 1 })
    setShowModal(false)
  }

  return (
    <>
      <div className="py-5 px-15 h-screen ">
        <div className="pb-5 border-b-2 flex justify-end"> 
          <button onClick={handleAdd} className="py-3 px-8 bg-green-600 rounded-2xl">+ADD</button>
        </div>
        <ul className="grid grid-cols-4 gap-10 pt-5">
          {products.map(item => (
            <li key={item.id} className="border-2">
              <div className="flex justify-center items-center bg-slate-500 h-75">
                <img className="w-full h-full object-cover" src={item.img} alt={item.name} width={250} height={250} />
              </div>
              <div className="p-5 flex flex-col">
                <strong className="mb-2.5">{item.name}</strong>
                <span className="text-end">{item.price}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Modal extraStyle="h-[300px]" showModal={showModal} setShowModal={setShowModal}>
        <form onSubmit={handleSubmit} className="flex items-center flex-col justify-center">
          <input className="w-full rounded-2xl mb-3 py-3 pl-2 border" type="text" placeholder="Img URL" value={newProduct.img} onChange={e => setNewProduct({...newProduct, img: e.target.value})}/>
          <input className="w-full rounded-2xl mb-3 py-3 pl-2 border" type="text" placeholder="Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})}/>
          <input className="w-full rounded-2xl mb-5 py-3 pl-2 border" type="text" placeholder="Price" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})}/>
          <button type="submit" className="py-3 px-8 bg-green-600 rounded-2xl text-white">+ add</button>
        </form>
      </Modal>
    </>
  )
}

export default Praducts
