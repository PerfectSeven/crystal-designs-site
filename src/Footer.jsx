import React from 'react';
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6"

function Footer(){


    return(
    <div className="Contact-us">
            <div className="logos">
                <h1 className="footlogo">Crystal</h1>
                <p className="footlogob"> designs</p>
                <div className="icons">
                <FaFacebookF className="fb-icon"/>
                <FaXTwitter className="X-icon"/>
                <FaInstagram className="IG-icon"/>
                </div>
            </div>
            <div className="navigation">
                <h3>Navigate</h3>
                <ul className="links">
                <li>
                <a href="#">Home</a>
                </li>
                <li>
                <a href="#">About</a>
                </li>
                <li>
                <a href="#">Contact</a>
                </li>
                </ul>
            </div>
        <div className="form-container">
            <h3>Sign up for great deals</h3>
            <form action="/submit" method="POST">
                <label for="name">Name 
                <input type="text" name="myname" required></input>
                </label>
                <label for="email">Email 
                <input type="text" name="Email" required></input>
                </label>
                
                <input type="submit" value="Submit" />
            </form>
        </div>
    </div>
    );
}
export default Footer