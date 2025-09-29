import React from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {addToCart,removeFromCart} from './Cartaction'
const Ui = () => {
    const dispatch=useDispatch()
    const cartdata=useSelector((state)=>state.item);
  const products = [
    { id: 1, productname: "car", price: "$1000",image:"https://cdn.mos.cms.futurecdn.net/mLGyQznyWPWqFjFAwHMWE4.jpg" },
    { id: 2, productname: "bike", price: "$444",image:"https://www.saranmotors.in/wp-content/uploads/2024/06/royal-enfield-showroom-in-vizag-1.jpg" },
    { id: 3, productname: "mobile", price: "$100",image:"https://static01.galaxus.com/productimages/2/9/0/3/0/4/3/4/9/1/4/8/3/7/6/9/2/3/0/01993298-82bf-7b12-8a73-94bcea6ea130_720.jpeg" },
    {id:4,productname:"Choco",price:"$3",image:"https://deq64r0ss2hgl.cloudfront.net/images/opt/products_gallery_images/ferrero-rocher-premium-24pcs-300g-57048071985417.jpg?v=1478"},
    {id:5,productname:"icecream",price:"$5",image:"https://icecreamlovers.ph/cdn/shop/products/MAGNUMCoverNew_1500x.jpg?v=1737521198"}
    
  ]
  const isInCart = (id) => cartdata.some(item => item.id === id);
  console.log(cartdata)
  
                                                            
  return (
    <>
    {/* <body> */}
    <div style={{backgroundImage:"url('https://i.pinimg.com/736x/3f/50/25/3f5025fd87ef91cffd3d035face2610c.jpg')",
        backgroundSize: "cover",
        textAlign:"center"
    }}>
      <h1>Product List</h1>
      {products.map((item) => (
          <div key={item.id}
            style={{
                backgroundColor:"pink",
                padding:"20px",
                margin:"5px"
            }}>
              <img src={products.image} alt={products.productname} style={{width:"200px",borderRadius:"8px",height:"100px"}}/>
            <strong>{item.productname}</strong> - ₹{item.price}
            <button onClick={()=>dispatch(addToCart(item))}>ADD TO CART</button>
            
            {isInCart(item.id) && (
            <button
              onClick={() => dispatch(removeFromCart(item.id))}>
              REMOVE
            </button>
          )}
            </div>
          
        ))}
      {/* </body>*/}
      </div>
    </>
  )
}

export default Ui
