import React from 'react'
function Hero() {
    return ( 
        <div className='container p-5'>
            <div className="row text-center">
                <img src="media/images/homeHero.png" className='mb-5' alt="hero"></img>
                <h1 className='mt-5'>Invest in Everything</h1>
                <p>Online platform to invset stocks,derivatives,mutual funds, and more</p>
                <button className='p-2 btn btn-primary d-block mx-auto fs-5' style={{width:"30%"}}>Signup Now</button>                
            </div>

        </div>
     );
}

export default Hero;