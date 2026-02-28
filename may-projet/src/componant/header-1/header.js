
import './header.css';

function Header() {
    return (
        <div className="header font-serif scroll-smooth ">
            <div className="nav flex items-center justify-between bg-zinc-800 text-white p-5 rounded-lg m-5">
                <div className="logo font-bold text-2xl text-lime-200 ">
                    <h1>ABDELAZIZ <br/>ID-LAHCEN</h1>
                </div>
                <div className="menu text-2xl ">
                    <ul className="flex justify-evenly gap-4 pr-5">
                        <li><a className='hover:text-lime-200' href="#">Home</a></li>
                        <li><a className='hover:text-lime-200' href="#">About</a></li>
                        <li><a className='hover:text-lime-200' href="#">Services</a></li>
                        <li><a className='hover:text-lime-200' href="#">Contact</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Header;