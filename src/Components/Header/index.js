import './index.css'
import {FaFacebook, FaInstagram, FaTwitter} from 'react-icons/fa'

const Header = () => {
    return(
        <nav className='nav-container'>
            <div>
                <h1 className="nav-heading">Foodieland</h1>  
            </div>
            <div class="nav-links">
                <a href='#Home' >Home</a>
                <a href='#Home' >Recipes</a>
                <a href='#Home' >Blog</a>
                <a href='#Home' >Contact</a>
                <a href='#Home' >About Us</a>
            </div>
            <div className='icons'>
                <FaInstagram size={30} color='black'/>
                <FaTwitter size={30} color='black' />
                <FaFacebook size={30} color='black' />
            </div>
        </nav>
    )
}

export default Header