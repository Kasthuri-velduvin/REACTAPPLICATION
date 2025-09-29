//import React from 'react'
import {ADD_TO_CART} from './Cartaction';

 const initial={
    item:[]
 }
 const CartReducer=(state=initial,action)=>{
   switch (action.type){
        case ADD_TO_CART:
            return {...state,item:[...state.item,action.payload]

            }
            case "REMOVE_FROM_CART":
      return {
        ...state,
        item: state.item.filter(product => product.id !== action.payload),
      };

            default:
                return state
   }
 }



export default CartReducer
