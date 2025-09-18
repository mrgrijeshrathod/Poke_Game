import PokeContext from "../context/PokeContext"
import {useContext,useEffect} from 'react'
import {fetchPokemon} from '../context/PokeService'
import {createContext,useReducer} from 'react'

const Cardd = ()=>{

const {pokemon,dispatch,visibility,score,chances} =useContext(PokeContext)
   
const getPokemon =async()=>{
   
    const data = await fetchPokemon()
setTimeout(()=>{
       dispatch({
        type:"GET_POKEMON",
        payload:data
    })
    dispatch({
        type:"TOGGLE_VISIBILITY"
    }) 
},1000)

}


    
useEffect(()=>{
 getPokemon()


},[score,chances])



if (score===1000) {
    return(
         <div className="broder border-gray-300 rounded-md p-4 flex item-center justify-center">
        <h1 className="text-center font-bold text-green-500 text-4xl">You won the  game</h1>
        </div>
    )
   
    
}
if (chances===0) {
   return(
         <div className="broder border-gray-300 rounded-md p-4 flex item-center justify-center">
        <h1 className="text-center font-bold text-red-500 text-4xl">You loose the  game</h1>
         <img className='h-52' src='https://i.pinimg.com/originals/15/3c/fb/153cfb7dcfb406a368a3dc4e35e37efb.gif'/>
        </div>
   )
    
}




if (!pokemon) {

      return(
        <div className="broder border-gray-300 rounded-md p-4 flex item-center justify-center">
          <img className='h-52' src='https://i.pinimg.com/originals/15/3c/fb/153cfb7dcfb406a368a3dc4e35e37efb.gif'/>
        </div>
      )
    
}

    return(
         <div className="broder border-gray-300 rounded-md p-4 flex item-center justify-center">
          <img className={!visibility? 'h-52 brightness-0':'h-52'} src={pokemon?.imageURL} alt='pokemon'/>
        </div>
    )
}


export default Cardd  