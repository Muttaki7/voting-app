import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import CreatePoll from './pages/CreatePoll'
import PollPage from './pages/PollPage'


createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />}>
                    <Route index element={<Home/>} />
                    <Route path="create" element={<CreatePoll/>} />
                    <Route path="poll/:id" element={<PollPage/>} />
                </Route>
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
)