import { createContext, useState } from "react";
import { Img1, Img10, Img2, Img3, Img4, Img5, Img6, Img7, Img8, Img9 } from "../assets/images";


const Context = createContext()

const PraductsContext = ({children}) => {
    const [products, setProducts] = useState([
        { id: 1, name: "iPhone 14", price: "350$", img:Img1, categoryId: 1 },
        { id: 2, name: "Samsung TV", price: "900$", img:Img2, categoryId: 1 },
      
        { id: 3, name: "Futbolka", price: "40.000sum", img:Img3, categoryId: 2 },
        { id: 4, name: "Futbolka", price: "50.000sum", img:Img4, categoryId: 2 },
      
        { id: 5, name: "Non", price: "5.000sum", img:Img5, categoryId: 3 },
        { id: 6, name: "Sut", price: "10.000sum", img:Img6, categoryId: 3 },
      
        { id: 7, name: "JavaScript Kitobi", price: "100,000sum", img:Img7, categoryId: 4 },
        { id: 8, name: "React Kitobi", price: "100.000sum", img:Img8,  categoryId: 4 },
      
        { id: 9, name: "Futbol to'pi", price: "50.000sum", img:Img9, categoryId: 5 },
        { id: 10, name: "Gantel", price: "400.000sum", img:Img10, categoryId: 5 },
      ]);
      
      const [categories, setCategories] = useState([
        { id: 1, name: "Elektronika" },
        { id: 2, name: "Kiyim" },
        { id: 3, name: "Oziq-ovqat" },
        { id: 4, name: "Kitoblar" },
        { id: 5, name: "Sport" },
      ]);


    return<Context.Provider value={{products,setProducts,categories,setCategories}}>{children}</Context.Provider>
}

export {Context , PraductsContext}