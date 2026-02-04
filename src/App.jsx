import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header'


function App() {
  const user = {
    name: "Chea",
    tell: "089079"
  }
  return (
    <div>
      <Header user={user} />
    </div>
  )
}

export default App;
