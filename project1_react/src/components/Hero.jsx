const Hero = () =>
{
    return (
        <main className="hero">
            <div className="hero-content">
                <h1>YOUR FEET DESERVE THE BEST </h1>
                <p>YOUR FEET DESERVE THE BEST AND WE'RE HERE TO
                    TO HEP YOU WITH OUR SHOES,YOUR FEET DESERVE THE BEST AND WE'RE HERE 
                    TO HELP YOU WITH OUR SHOES
                </p>
                <div className="hero-button">
                    <button> Shop Now </button>
                    <button className="second"> Category </button>
                </div>
                <div className="shopping">
                    <p>Also Available On</p>
                    <div className="brand-icons">
                        <img src="/images/amazon_logo.jpg" alt="amazon logo" width="20px"/>
                        <img src="/images/flipkart_logo.jpeg" alt="flipkart logo" width="20px" />
                    </div>

                </div>
            </div>
            <div className="hero-img">
                <img src="/images/shoe.png" width="460px"></img>
            </div>

        </main>
    )

}
export default Hero;