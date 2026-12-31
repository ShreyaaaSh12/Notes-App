import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import Home from './components/Home'
import Notes from './components/Notes'
import ViewNote from './components/ViewNote'
import { Toaster } from 'react-hot-toast';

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
        <p>404 NOT FOUND!!</p>
      </div>
    }
  ]
)
function App() {

  return (
    <div className='h-full w-full min-h-[1000px] bg-gray-800 text-white flex justify-center'>
      <RouterProvider router={Route} />
      <Toaster/>
    </div>
  )
}

export default App
