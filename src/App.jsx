import { BrowserRouter,Routes,Route } from 'react-router-dom'

import SignUp from './pages/SignUp'
import Home from './pages/home'
import Profile from './pages/profile'
import About from './pages/about'
import SignIn from './pages/signIn'
import Header from './components/Header'

function App() {

  return (
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/signIn' element={<SignIn/>}/>
      <Route path='/signUp' element={<SignUp/>}/>
     
    </Routes>
    </BrowserRouter>

  )
}

export default App

