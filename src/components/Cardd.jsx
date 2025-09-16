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
        </div>
   )
    
}




if (!pokemon) {
      <div className="broder border-gray-300 rounded-md p-4 flex item-center justify-center">
          <img className='h-52' src='https://in.images.search.yahoo.com/images/view;_ylt=AwrKAQ18n8do2gkGlB69HAx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkAzJjZjU3MDZhZmQ3MGU2YmYxMDJkMzVlYWMyN2Q0NTcwBGdwb3MDMTEEaXQDYmluZw--?back=https%3A%2F%2Fin.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Dpokemon%2Bloading%2Bgif%26type%3DE210IN885G0%26fr%3Dmcafee%26fr2%3Dpiv-web%26tab%3Dorganic%26ri%3D11&w=800&h=600&imgurl=i.pinimg.com%2Foriginals%2F8a%2F4a%2F72%2F8a4a7213b43f4ec4f99db406be655f9e.gif&rurl=https%3A%2F%2Fbr.pinterest.com%2Fpin%2F484488872429482281%2F&size=1292KB&p=pokemon+loading+gif&oid=2cf5706afd70e6bf102d35eac27d4570&fr2=piv-web&fr=mcafee&tt=Pikachu+-+GIF+%7C+Motion+design+animation%2C+Character+design+animation+...&b=0&ni=21&no=11&ts=&tab=organic&sigr=ULuMwVzUqVBT&sigb=5TUNTmDiuu_k&sigi=TQEFZyB7Modk&sigt=v5bJoDyzVKsX&.crumb=JtFCm3loDPH&fr=mcafee&fr2=piv-web&type=E210IN885G0'/>
        </div>
    
}

    return(
         <div className="broder border-gray-300 rounded-md p-4 flex item-center justify-center">
          <img className={!visibility? 'h-52 brightness-0':'h-52'} src={pokemon?.imageURL} alt='pokemon'/>
        </div>
    )
}


export default Cardd  