import "./Footer.css"
import logo from "./img/logo.png"
import mail from "./img/pochta.png"
import fb from "./img/facebook.png"
import insta from "./img/instagram.png"
import tw from "./img/twitter.png"
import pin from "./img/pintrest.png"
import yt from "./img/youtube.png"
import line from "./img/Line.png"

function  Footer() {
    return (
    <footer>
        <div className="footer_left">
            <img src={logo}/>
            <p>All Rights Reserved</p>
        </div>
        <div className="footer_center">
            <div>
                <h1>Fresh Recipe</h1>
                <a href="#">Recipes</a>
                <a href="#">Winter salads</a>
                <a href="#">Organic chicken</a>
                <a href="#">Beef and Mutton</a>
                <a href="#">Flavoured Milk</a>
            </div>
            <div>
                 <h1>In News </h1>
                <a href="#">Our Blogs</a>
                <a href="#">Contests/Sweepsatkes</a>
                <a href="#">Video</a>
                <a href="#">New Releases</a>
                <a href="#">Newsletters</a>
            </div>
            <div>
                 <h1>About US</h1>
                <a href="#">FAQ</a>
                <a href="#">Our Board</a>
                <a href="#">Our Staff</a>
                <a href="#">Contact Us</a>
            </div>
        </div>
        <div className="footer_right">
            <h1>Join Our Newsletter</h1>
            <div className="footer_input">
                <input placeholder="   Email"/>
                <img src={line}/>
                <img className="pochta_img" src={mail} />
            </div>
            <div className="footer_icons">
                <img src={fb}/>
                <img src={insta}/>
                <img src={tw}/>
                <img src={pin}/>
                <img src={yt}/>
            </div>
        </div>
    </footer>
    )
}

export default Footer