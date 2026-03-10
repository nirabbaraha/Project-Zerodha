import React from 'react'
function Hero() {
    return ( 
        <>
        <div class="container">

            <div className="row text-center p-5 mb-5">
                <img src="media/images/homeHero.png" alt="Hero Image" className="img-fluid mb-5" />
            <h1>Invest In Everything</h1>
            <p>Your Trusted Trading Platform Zerodha</p>
            <button 
            style={{ backgroundColor: '#007bff', 
            color: '#fff', 
            border: 'none', 
            padding: '10px 20px', 
            borderRadius: '5px',
            width:'20%',
            margin: '0 auto' }}>
                Sign Up
                </button>
            </div>
         
        </div>
        
        </>
      );
}

export default Hero;