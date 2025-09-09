import { useState } from 'react'
import "./ShortenSection.scss";

interface NewShortenType {
    link: string;
    shortenVersion: string
}

const ShortenSection = () => {
    const [shortenLinks, setShortenLinks] = useState([
        {link: "https://www.frontendmentor.io", shortenVersion: "https://rel.ink/k4lKyk"},
        {link: "https://twitter.com/frontendmentor", shortenVersion: "https://rel.ink/gxOxp9"},
        {link: "https://www.linkedin.com/company/frontend-mentor", shortenVersion: "https://rel.ink/gob3X9"},
    ])
    const [copiedLink, setCopiedLink] = useState("");
    const [newShorten, setNewShorten] = useState<NewShortenType>({
        link: "", shortenVersion: "https://rel.ink/k4lKyk"
    })
    const [error, setError] = useState(false); // yeni state

    const deleteLink = (link: string) => {
        setShortenLinks(prev => (
            prev.filter(item => item.link !== link)
        ))
    }

    const addLink = (newLink: {link: string, shortenVersion: string}) => {
        if(!newShorten.link) {
            setError(true);
            return;
        }

        setShortenLinks(prev =>
            prev.some(item => item.link === newLink.link) ? prev : [...prev, newLink]
        );

        setNewShorten({link: "", shortenVersion: "https://rel.ink/k4lKyk"})
        setError(false);
    }

    const fixText = (text: string, maxLength: number = 25) => {
        if(text.length <= maxLength) {
            return text
        }

        return text.slice(0, maxLength) + " ...";
    }

    return (
        <div className="shorten container">
            <div className="shorten-header">
                <picture>
                    <source media="(min-width: 768)" srcSet="/images/bg-shorten-mobile.svg"/>
                    <img src="/images/bg-shorten-desktop.svg" alt="Shorten background image" />
                </picture>
                <form action="">
                    <div className="input-box">
                        <input 
                            type="text" 
                            value={newShorten.link} 
                            onChange={(e) => setNewShorten({...newShorten, link: e.target.value})} 
                            aria-label="shorten it" 
                            placeholder="Shorten a link here..." 
                            className={error ? "red" : ""}
                        />
                        {error && <p className="error-message">Please enter a link</p>}
                    </div>
                    <button className="blue-button" type="button" onClick={() => addLink(newShorten)}>Shorten it!</button>
                </form>
            </div>
            <div className="shorten-links">
                <ul className="shorten-link-list">
                    {
                        shortenLinks.map((item) => (
                            <li key={item.link}>
                                <div className="shorten-link-item">
                                    <div className="real-link">
                                        <p>{fixText(item.link)}</p>
                                    </div>
                                    <div className="shorten-link">
                                        <p>{item.shortenVersion}</p>
                                        <div className="buttons">
                                            <button 
                                                className={`copy ${copiedLink === item.shortenVersion ? "copied" : "blue-button"}`} 
                                                type="button" 
                                                onClick={() => {
                                                    navigator.clipboard.writeText(item.shortenVersion)
                                                    .then(() => {
                                                        setCopiedLink(item.shortenVersion);
                                                    })
                                                    .catch(err => {
                                                        console.error("Kopyalama hatası:", err);
                                                    });
                                                }}
                                            >
                                                {copiedLink === item.shortenVersion ? "Copied" : "Copy"}
                                            </button>
                                            <button className="delete" type="button" onClick={() => deleteLink(item.link)}>X</button>
                                        </div> 

                                    </div>
                                </div>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}

export default ShortenSection
