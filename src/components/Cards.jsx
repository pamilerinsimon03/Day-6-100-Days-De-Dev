function Cards({ icon, alt, title, trendIcon, trendAlt, value, percentClass, percent }) {
    return (
        <div className="card">
            <div className="card-content">
                <div className="card-header">
                    <img src={icon} alt={alt} />
                    <span className="card-title">{title}</span>
                </div>
                <div className="card-info">
                    <img src={trendIcon} alt={trendAlt} />
                    <span className="card-value">{value}</span>
                </div>
                <span className="card-percent">
                    <span className={percentClass}>{percent}</span> from last month
                </span>
            </div>
        </div>
    );
}

export default Cards;