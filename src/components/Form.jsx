import React, {useState,useContext} from "react"
import PokeContext from "../context/PokeContext"

const Form =()=>{


    const {pokemon,dispatch,score,chances} =useContext(PokeContext)

    const [answer,setAnswer] = useState('')


    const handleSubmit =(e)=>{
        e.preventDefault()
      if(answer.toLocaleLowerCase()===pokemon.name){

        dispatch({
            type: "INCREASE_SCORE"
        })
        
         dispatch({
        type:"TOGGLE_VISIBILITY"
    })


      }else{
        dispatch({
           type:"DECREASE_LIFE" 
        })
      }
setAnswer("")


    }



    if (score===1000||chances===0) {
    return(
         <div className="broder border-gray-300 rounded-md p-4 flex item-center justify-center">
                 <button onClick={()=>window.location.href='/'} className='my-2 rounded-md bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full py-2 text-white font-bold'>Play again</button>

        </div>
    )
   
    
}







    return (
        <form onSubmit={handleSubmit} className="my-4 border border-gray-300 rounded-md p-4">
  <input value={answer} onChange={(e)=>setAnswer(e.target.value)} className='border border-gray-400 rounded-md p-2.5 w-full' type='text' placeholder='Enter Pokemon Name ' required />
  <button className='my-2 rounded-md bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full py-2 text-white font-bold'>Submit Answer</button>


</form>
    )
}


export default Form