function MenuItems({ className = 'nav-item', src, alt = 'Navigation Icon', navText }) {
    return (
        <div className="menu-nav-items">
            <a href="#" className={className}>
                <img src={src} alt={alt} />
                <span className="nav-text">{navText}</span>
            </a>
        </div>
    );
}

export default MenuItems;