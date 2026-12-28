import arrow from "./img/strelka.png"
import search from "./img/poisk.png"
import logo from "./img/CP-Logo 1.png"
import cart from "./img/korzina.png"
import user from "./img/Profile.png"

import "./Header.css"


function  Header() {
    return (
        <header>
            <div className="header_logo">
                <img src={logo}/>
            </div>
            <div className="header_search">
                <div>
                    <button className="head_categories_btn">All Categories <img src={arrow}/></button>
                    <input placeholder="Search" />
                    <button className="head_search_btn"><img src={search}/></button>
                </div>
            </div>
            <div className="header_profile">
                <button><img src={cart}/></button>
                <div>
                    <img src={user}/>
                    <div className="menu">
                       
                    
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header