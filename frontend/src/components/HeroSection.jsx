
const HeroSection = () => {
  return (
    <>
    <section className='heroSection'>
        <div className="heroSection-container">
            <div className="heroSection-banner-first">
                <div className="heroSection-largeBox">
                    <h1 className='heroSection-title'>Delicious</h1>
                </div>
                <div className="heroSection-combined-boxes">
                    <div className="imageBox">
                        <img src=".hero1.png" alt="hero1" />
                    </div>

                    <div className="heroSection-textAndLogo">
                        <div className="heroSection-textWithSvg">
                            <div className="tite">Food</div>
                            <div className="tite">Dishes</div>
                            <img src="/threelines.svg" alt="three" />
                        <img src="logo.svg" alt="logo" className='logo' />
                        </div>
                    </div>

                </div>
            </div>
            <div className="heroSection-banner-last">
                <div className="imageBox">
                    <img src=".hero2.png" alt="hero2" />
                </div>
                <h1 className='heroSection-title dishes_title'>Dishes</h1>
            </div>

        </div>
        
    </section>
      
    </>
  )
}

export default HeroSection
