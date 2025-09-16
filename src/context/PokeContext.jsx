import {createContext,useReducer} from 'react'
import PokeReducer from './PokeReducer'
const PokeContext = createContext()


export const PokeProvider =({children})=>{
   
    const initialstate ={
        score:0,
        chances:3,
        pokemon:null,
        visibility: false

    }

    const [state,dispatch]=useReducer( PokeReducer,initialstate )

 return (
    <PokeContext.Provider value={{...state,dispatch}}>
        {children}
    </PokeContext.Provider>
 )
}



export default PokeContext 


