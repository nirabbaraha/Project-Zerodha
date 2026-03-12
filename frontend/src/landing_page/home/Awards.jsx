import React from 'react'
function Awards() {
    return ( 
        <>
        <div className="container mt-5">
            <div className="row">
                <div className="col-6">
                    <img src="/media/images/largestBroker.svg" 
                    alt="" />
                </div>
                <div className="col-6 p-3">
                    <h2>Largest Broker Company in India</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit cupiditate ea, temporibus tenetur dignissimos deleniti!</p>

                    <div className="row">
                        <div className="col-6">
                            <ul>
                                <li>Award 1</li>
                                <li>Award 2</li>
                                <li>Award 3</li>
                            </ul>
                        </div>
                        <div className="col-6">
                             <ul>
                                <li>Award 4</li>
                                <li>Award 5</li>
                                <li>Award 6</li>
                            </ul>
                        </div>
                    </div>
                    <img src="/media/images/pressLogos.png" alt="" style={{ width: "50%", display: 'flex', alignItems: 'end' }} />
                </div>  
            </div>
        </div>
        </>
     );
}

export default Awards;