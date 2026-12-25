import React from 'react';

function Awards() {
    return ( 
        <div className="container mt-5">
            <div className="row">
                <div className="col-6 p-5">
                    <img src='media/image/largestBroker.svg' alt='Largest Broker'/>
                </div>
                <div className="col-6 p-5">
                    <h1>Largest stock Broker in India</h1>
                    <p className='mb-5'>2+ million Zerodha Clients contribute to over 15% of the all Volume In India Daily by Trading and investing in:</p>
                    <div className = "row">
                        <div className='col-6'>
                            <ul>
                                <li>
                                    <p>Futures & Options</p>
                                </li>
                                <li>
                                    <p>Commodity Trading</p>    
                                </li>
                                <li>
                                    <p>Currency Trading</p>
                                </li>
                            </ul>

                        </div>
                        <div className="col-6">

                            <ul>
                                <li>
                                    <p>Stocks & Options</p>
                                </li>
                                <li>
                                    <p>Direct Mutual Funds</p>
                                </li>
                                <li>
                                    <p>Bonds and Government Securities</p>
                                </li>
                            </ul>
                            
                        </div>
                        <img src='media/image/pressLogos.png' style={{width: '90%'}} alt='Press Logos'/>
                    </div>


            </div>
        </div>
        </div>
     );
}

export default Awards;