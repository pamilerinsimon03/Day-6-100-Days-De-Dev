import MenuItems from "./MenuItems";
import * as navs from "../navs";

function Sidebar() {
    return (
        <div className="sidebar">
            <div className="top-menu">
                <div className="menu-items">
                    <h3>Menu</h3>
                    <div className="menu-container">
                        {navs.menuNavs.map((item) => (
                            <MenuItems
                                key={item.id}
                                className={item.className}
                                src={item.src}
                                alt={item.alt}
                                navText={item.navText}
                            />
                        ))}
                    </div>
                </div>
                <div className="general-items">
                    <h3>General</h3>
                    <div className="menu-container">
                        {navs.generalNavs.map((item) => (
                            <MenuItems
                                key={item.id}
                                className={item.className}
                                src={item.src}
                                alt={item.alt}
                                navText={item.navText}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div className="menu-nav-items log-out">
                <a href="#" className="nav-item">
                    <img src="/img/logout.svg" alt="Log Out" />
                    <span className="nav-text">Log Out</span>
                </a>
            </div>
        </div>
    );
}

export default Sidebar;