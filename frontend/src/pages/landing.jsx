import React from 'react'
import "../App.css"
import { Link, useNavigate } from 'react-router-dom'
export default function LandingPage() {


    const router = useNavigate();

    return (
        <div className='landingPageContainer'>
            <nav>
                <div className='navHeader'>
                    <h2>🎥 Zoom Clone</h2>
                </div>
                <div className='navlist'>
                    <p onClick={() => {
                        router("/auth")

                    }}>Register</p>
                    <div onClick={() => {
                        router("/auth")

                    }} role='button'>
                        <p>Login</p>
                    </div>
                </div>
            </nav>


            <div className="landingMainContainer">
                <div>
                    <h1><span style={{ color: "#FFD700" }}>Connect</span> with your loved ones</h1>

                    <p>Experience seamless video conferencing with crystal clear quality</p>
                    <p style={{ fontSize: '1rem', opacity: 0.8, marginTop: '1rem' }}>🔒 Sign in to start or join a meeting</p>
                    <div role='button'>
                        <Link to="/auth">Get Started →</Link>
                    </div>
                </div>
                <div>

                    <img src="/mobile.png" alt="Video Call Illustration" />

                </div>
            </div>



        </div>
    )
}
