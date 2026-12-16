
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import "./App.css"

import Navbar from './Navbar'
import Jatekok from './Jatekok/Jatekok'
import KeresAr from './Kereses/KeresAr'
import KeresSzo from './Kereses/KeresSzo'

//Admin funkciok
import FelvitelJatek from './Felvitel/FelvitelJatek'
import Modosit2 from './Modosit2/Modosit2'

function App() {
    return (
        <Router>
            <Navbar />

            <div className="container mt-3">
                <Routes>
                    <Route path="/" element={<Jatekok />} />
                    <Route path="/jatekok" element={<Jatekok />} />

                    <Route path="/keresAr" element={<KeresAr />} />
                    <Route path="/keresSzo" element={<KeresSzo />} />

                    <Route path="/felvitelJatek" element={<FelvitelJatek />} />
                    <Route path="/modosit2" element={<Modosit2 />} />
                    
                </Routes>
            </div>
        </Router>
    )
}

export default App
