import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Dashboard from './dashboard'
import Profile from './profile'
import Setting from './Setting'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/setting' element={<Setting />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
