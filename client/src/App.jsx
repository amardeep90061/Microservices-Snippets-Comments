import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import CreateSnippet from './components/CreateSnippet'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="container mx-auto max-w-4xl">
     <Navbar/>
     <CreateSnippet/> 
    </main>
  )
}

export default App
