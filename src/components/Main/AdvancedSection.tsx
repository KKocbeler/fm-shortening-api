import { useEffect, useState } from "react";
import "./AdvancedSection.scss";

const features = [
    {
        title: "Brand Recognition", 
        desc:"Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.",
        icon: "/images/icon-brand-recognition.svg"
    },
    {
        title: "Detailed Records", 
        desc:"Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.",
        icon: "/images/icon-detailed-records.svg"
    },
    {
        title: "Fully Customizable", 
        desc:"Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
        icon: "/images/icon-fully-customizable.svg"
    },
]

const AdvancedSection = () => {
    const [isMobile, setIsMobile] = useState<boolean>()
    useEffect(() =>{
        const checkWith = () => {
            if(window.innerWidth < 768) {
                setIsMobile(false)
            } else {
                setIsMobile(true)
            }
        }
        checkWith();
        window.addEventListener("resize", checkWith);

        return () => {
            window.removeEventListener("resize", checkWith);
        }
    }, [])
    return (
        <div className="advanced-statistics container">
            <div className="header">
                <h2>Advanced Statistics</h2>
                <p>Track how your performing across the web with our advanced statistic dashboard.</p>
            </div>
            <div className="content">
                <ul className="content-list">
                    {
                        features.map((feature, index) => (
                            <li className="content-list__item" key={index} style={{marginTop: isMobile ? `${50 * (index + 1)}px` : "" }}>
                                <h3>{feature.title}</h3>
                                <p>{feature.desc}</p>
                                <div className="item-img">
                                    <img src={feature.icon} alt={`${feature.title} image`}/>
                                </div>
                            </li>
                        ))
                    }
                </ul>
            </div>
        
        </div>
    )
}

export default AdvancedSection