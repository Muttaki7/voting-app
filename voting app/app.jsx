import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function App() {
    return (
        <div style={{ padding: 20 }}>
            <header>
                <h1>Realtime Polls</h1>
                <nav>
                    <Link to="/">Home</Link> | <Link to="/create">Create Poll</Link>
                </nav>
            </header>

            {/* This renders child routes */}
            <Outlet />
        </div>
    );
}


