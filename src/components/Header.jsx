import Logo from "/img/Logo.png";
import SearchIcon from "/img/SearchOutline.png";
import Avatar from "/img/Avatar.png";

function Header({ user = {name: 'John Doe', role: 'Admin'} }) {
    return (
        <div className="header">
            <div className="logo-container  ">
                <img src={Logo} alt="Logo" />
            </div>
            <div className="search-bar">
                <div className="search-input">
                    <img src={SearchIcon} alt="Search" />
                    <input type="text" placeholder="Search..." />
                </div>
            </div>
            <div className="profile-container">
                <div className="profile">
                    <img src={Avatar} alt="User Avatar" />
                    <div className="profile-details">
                        <span className="user-name">{user.name}</span>
                        <span className="user-role">{user.role}</span>
                    </div>
                </div>
                
            </div>
        </div>
    );
}

export default Header;