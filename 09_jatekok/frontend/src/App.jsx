
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "./App.css"

import Navbar from './Navbar'
import Jatekok from './Jatekok/Jatekok'
import KeresAr from './Kereses/KeresAr'


function App() {
    return (
        <Router>
            <Navbar />

            <div className="container mt-3">
                <Routes>
                    <Route path="/" element={<Jatekok />} />
                    <Route path="/jatekok" element={<Jatekok />} />

                    <Route path="/keresAr" element={<KeresAr />} />
                    
                </Routes>
            </div>
        </Router>
    )
}

export default App
