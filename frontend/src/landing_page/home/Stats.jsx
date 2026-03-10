import React from 'react'

function Stats() {
    return ( 
        <>
       <div className="container mt-5">
        <div className="row p-5">
         <div className="col-6 p-5">
            <h3>Trust with confidence</h3>

            <h3 className='mt-5'>Customer-first always</h3>
            <p>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
            
            
            <h3>No spam or gimmicks</h3>
            <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <span style={{color:'blue',fontWeight:'550'}}>Our philosophies</span>.</p>

            <h3>The Zerodha universe</h3>
            <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

            <h3>Do better with money</h3>
            <p>With initiatives like <span style={{color:'blue',fontWeight:'550'}}>Nudge</span> and <span style={{color:'blue',fontWeight:'550'}}>Kill Switch</span>, we don't just facilitate transactions, but actively help you do better with your money.</p>
            </div>

            <div className="col-6 d-flex flex-column align-items-center justify-content-center">
                <img src="/media/images/ecosystem.png" alt="" style={{width:'100%'}} />
                <div className="text-center">
                    <a href="#" style={{textDecoration: 'none'}}>Explore<i class="fa-solid fa-arrow-right"></i></a>
                    <a href="#" style={{textDecoration: 'none'}}>Try Kite<i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
            </div>
        </div>
      
        </>
     );
}

export default Stats;