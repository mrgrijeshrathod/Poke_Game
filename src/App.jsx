import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Scoreboard from './components/Scoreboard'
import Navbar from './components/Navbar'

import Form from './components/Form'
import Cardd from './components/Cardd'
import {PokeProvider} from './context/PokeContext'

const App = ()=> {
  

  return (
    <PokeProvider>
    
<Navbar/>

<div className="p-8">
  <h1 className="mt-2 mb-6 text-center font-bold text-2xl my-4">who's That Pokemon</h1>
    <Scoreboard/>
    <Cardd/>
    <Form/>   
</div>
    </PokeProvider>
  )
}

export default App
