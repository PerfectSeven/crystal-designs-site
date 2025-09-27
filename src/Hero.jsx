import React, { useRef } from 'react';
import useScrollAnimation from './hooks/useScrollAnimation';

function Hero(){
    const leftRef = useRef();
  const rightRef = useRef();
  const btn1Ref = useRef();
  const btn2Ref = useRef();

  useScrollAnimation(leftRef);
  useScrollAnimation(rightRef);
  useScrollAnimation(btn1Ref);
  useScrollAnimation(btn2Ref);

    

    return(
        <div className="Hero-section">
            <img src="/glasses pic.jpg" alt="washing-face"></img>
            <h1 className="sign1 slide-left hidden" ref={leftRef}>WE MAKE BRANDS <span className="highlight">truly</span></h1>
            <h1 className="sign2 slide-right hidden" ref={rightRef}>UNF<span className="emoji">😊</span>RGETTABLE</h1>
            <button className="lets-talk move-up hidden" ref={btn1Ref}>Let's Talk</button>
            <button className="portfolio-btn move-up hidden" ref={btn2Ref}>See Our Portfolio</button>
        </div>
    )
}
export default Hero