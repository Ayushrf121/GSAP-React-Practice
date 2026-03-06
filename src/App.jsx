
import './App.css'
import { Route,Routes,Link } from 'react-router-dom';
import Home from './Pages/Home';
import Agence from './Pages/Agence';
import Projects from './Pages/Projects'
import Contact from './Pages/Contact';
import Blog from './Pages/Blog';
function App() {

  return (
    <>
      <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/agence' element={<Agence/>} />
          <Route path='/projects' element={<Projects/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/blog' element={<Blog/>} />

      </Routes>
    </>
  )
}

export default App;