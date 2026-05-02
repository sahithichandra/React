import React from "react";
import "./Footer.css";

// Footer component
export default function Footer() {
    const date = new Date().getFullYear(); // Get the current year
    return(
        <footer className="footer">     
        copyright &copy; {date} ThreadHive. All rights reserved.
        </footer>
    )
}