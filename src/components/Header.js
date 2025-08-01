import React from 'react';
import '../styles.css'; // Import the styles for the header

export default function Header() {
    return (
        <div className="header">
            <img className="logo" src="logo.png" alt="MovieDux Logo" />
            <h2 className="app-subtitle">Welcome to MovieDux, It's time to grab a popcorn and enjoy the show!</h2>
         </div>
    );
}
