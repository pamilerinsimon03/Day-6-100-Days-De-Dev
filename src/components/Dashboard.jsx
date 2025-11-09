import React from "react";
import cardsDets from "../cardsDets"
import Cards from "./Cards";

function Dashboard() {
    return (
        <div className="dashboard">
            <h1>Dashboard Overview</h1>
            <div className="card-container">
                {cardsDets.map((card) => (
                    <Cards
                        key={card.id}
                        icon={card.icon}
                        alt={card.alt}
                        title={card.title}
                        trendIcon={card.trendIcon}
                        trendAlt={card.trendAlt}
                        value={card.value}
                        percentClass={card.percentClass}
                        percent={card.percent}
                    />
                ))}
            </div>
        </div>
    );
}

export default Dashboard;