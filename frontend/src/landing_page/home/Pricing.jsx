import React from 'react'

function Pricing() {
    return ( 
        <>
        <div className="container p-5">
            <div className="row p-5">
                <div className="col-5">
                    <h3>Unbeatable pricing</h3>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href="#">See Plan <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className="col-7 d-flex align-items-center justify-content-around">
                    <div className="pricingBox d-flex flex-row align-items-center justify-content-center g" style={{}}>
                          <img src="/media/images/pricing0.svg" alt="" style={{width:'130px',marginRight:'-20px'}} /> 
                          <p style={{fontSize:'10px',marginTop:'30px'}}>Free account <br /> opening</p>
                    </div>
                    <div className="pricingBox d-flex flex-row align-items-center justify-content-center">
                          <img src="/media/images/pricingEquity.svg" alt="" style={{width:'130px',marginRight:'-20px'}} /> 
                          <p style={{fontSize:'10px',marginTop:'30px'}}>Free equity delivery <br /> and direct mutual funds</p>
                    </div>
                    <div className="pricingBox d-flex flex-row align-items-center justify-content-center">
                          <img src="/media/images/pricingMF.svg" alt=""  style={{width:'130px',marginRight:'-20px'}}/> 
                          <p style={{fontSize:'10px',marginTop:'30px'}}>Direct mutual funds</p>
                    </div>
                    
                    
                   
                </div>
            </div>
        </div>
        </>
     );
}   
export default Pricing;
