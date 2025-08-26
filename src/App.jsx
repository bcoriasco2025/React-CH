import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar.jsx'
import ItemListContainer from './components/ItemListContainer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <ItemListContainer mensaje="Bienvenidos a mi pagina web en React"/>
    </>
  )
}

export default App
