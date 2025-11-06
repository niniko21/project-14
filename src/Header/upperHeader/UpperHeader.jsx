import React from "react";
import'./upperHeaderStyle.css'
import logo from '../../assets/logo.png'
import menu from '../../assets/Menu.png'
import { Link } from "react-router-dom";

function UpperHeader(){

return(
    <>
 <div className="upperheader">
    <div className="upperheader-block">
     <img src={logo} alt="Logo"  className="logo"/>
     <div className="BTNitems">
 
     <Link to="/Cariers"> <button className="upperHeaderBtn">კარიერა</button></Link>

     <button className="upperHeaderBtn">ჩვენ შესახებ</button>

     <button>EN</button>
      <img src={menu} alt="Menu"  className="menuburger"/>
</div>

    </div>


 </div>

    </>
)
}

export default UpperHeader