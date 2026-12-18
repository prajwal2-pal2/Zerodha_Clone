import React from 'react';

function Hero() {
    return ( 
        <div className="container p-5 mb-5">
            <div className="row text-center">
                <img src='media/image/homeHero.png' alt="Hero Image" className="mb-5"/>
                <h1>Invest in everything</h1>
                <p>Invest in stocks, mutual funds, ETFs, and more. All from one account.</p>
                <button className='p-2 btn btn-primary fs-5 mb-5' style={{width: "20%", margin: "0 auto"}}>Sign Up Now</button>

            </div>
        </div>
     );
}

export default Hero;
