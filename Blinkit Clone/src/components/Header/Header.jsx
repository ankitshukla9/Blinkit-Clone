import "./Header.css";
import  SearchLogo from "../../assets/photo/Searchlogo.png"
import  SearchLogo2 from "../../assets/photo/Searchlogo2.png"

function Header() {
  return (
    <>
    <header className="header">

      <div className="logo">
        Blink<span>it</span>
      </div>

      <div className="delivery">
        Delivery in 14 minutes
        <br />
        <small>Adarsh Nagar, Delhi</small>
      </div>

      <div className="search-box">
        <img src={SearchLogo} alt="Search" />

        <input
          type="text"
          placeholder="Search for products"
        />
      </div>


      <div className="login">
        <a href="/"><i class="fa-solid fa-user"></i></a>
      </div>

    </header>
    
    <header className="header-2">
      <div className="search-box-1">
        <img src={SearchLogo2} alt="Search2" />

        <input
          type="text"
          placeholder="Search for products"/>
      </div>
    </header>
</>
  );
}

export default Header;