import React from "react";
import './Header.css';

const header = () => {
    return (
        <header className="head" style={{ display: 'flex', height: '10vh', backgroundColor: 'cornflowerblue', width: '100%' }}>
            <div style={{ width: '50%' }}>
                <h1>BookVault</h1>
            </div>
            <div style={{ width: '50%' }}>
                <ul style={{ display: 'flex', justifyContent: 'space-around', listStyleType: 'none', padding: 0, margin: 0 }}>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>

                </ul>
            </div>
        </header>
    )
}

export default header;