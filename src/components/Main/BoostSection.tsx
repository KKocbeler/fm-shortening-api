import "./BoostSection.scss";

const BoostSection = () => {
    return (
    <div className="boost">
        <picture>
            <source media="(min-width: 768px)" srcSet="/images/bg-boost-desktop.svg"/>
            <img src="/images/bg-boost-mobile.svg" alt="boost image" />
        </picture>
        <div className="boost-content">
            <h2>Boost your links today</h2>
            <a className="blue-button" href="#/get-started">Get Started</a>
        </div>
    </div>
    )
}

export default BoostSection