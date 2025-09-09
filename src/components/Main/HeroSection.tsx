import { Link } from 'react-router-dom'
import "./HeroSection.scss";
const HeroSection = () => {
    return (
        <div className="hero container">
            <section className="hero-left">
                <h2>More than just shorter links</h2>
                <p>Build your brand's recognition and get detailed insights your links are performing.</p>
                <Link className="blue-button" to={"#/getstarted"}>Get Started</Link>
            </section>
            <div className="hero-right">
                <img src="/images/illustration-working.svg" alt="illustration working image" loading="lazy"/>
            </div>
        </div>
        )
}

export default HeroSection