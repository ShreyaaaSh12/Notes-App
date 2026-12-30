import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import Home from './components/Home'
import Notes from './components/Notes'
import ViewNote from './components/ViewNote'

const Route=createBrowserRouter(
  [
    {
      path:'/',
      element:
      <div>
        <NavBar />
        <Home />
      </div>
    },
    {
      path:'/notes',
      element:
      <div>
        <NavBar />
        <Notes />
      </div>
    },
    {
      path:'/notes/:id',
      element:
      <div>
        <NavBar />
        <ViewNote />
      </div>
    },
    {
      path:'*',
      element:
      <div>
        <p>404 NOT FOUND!!<br></br>Wong address babyyy</p>
      </div>
    }
  ]
)
function App() {

  return (
    <div className='bg-black text-white text-5xl'>
      Notes App
      <RouterProvider router={Route} />
    </div>
  )
}

export default App
