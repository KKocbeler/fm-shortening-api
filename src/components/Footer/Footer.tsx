import { Link } from "react-router-dom";
import "./Footer.scss";

const footerList = [
    {title: "Features", listItem: ["link shortening", "branded links", "analytics"]},
    {title: "Resources", listItem: ["blog", "developers", "support"]},
    {title: "Company", listItem: ["about", "our team", "careers", "contact"]},
]

const mediaIcons = [
    {label: "Facebook", icon: "icon-facebook.svg", path: "https://facebook.com"},
    {label: "Twitter", icon: "icon-twitter.svg", path: "https://x.com"},
    {label: "Pinterest", icon: "icon-pinterest.svg", path: "https://pinterest.com"},
    {label: "Instagram", icon: "icon-instagram.svg", path: "https://instagram.com"},
];

const Footer = () => {
  return (
    <footer>
        <div className="footer-body container">
            <div className="footer-logo">
                <Link to={"/"}>
                    <img src="/images/logo.svg" alt="Shortly" />
                </Link>
            </div>
            <div className="footer-menu">
                <ul className="footer-menu__list">
                    {
                        footerList.map(list => (
                            <li className="footer-menu-list__item" key={list.title}>
                                <section>
                                    <h3>{list.title}</h3>
                                    <ul>
                                        {list.listItem.map(item => (
                                            <li key={item}>
                                                <Link to={`#/${item.replaceAll(" ", "-")}`}>{item}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            </li>
                        ))
                    }
                </ul>
            </div>
            <div className="footer-media">
                <ul className="footer-media__list">
                    {
                        mediaIcons.map(item => (
                            <li className="footer-media-list__item" key={item.path}>
                                <a href={item.path} title={item.label} aria-label={item.label} rel="nofollow noopener noreferrer">
                                    <img src={`/images/${item.icon}`} alt={`${item.label} icon`} />
                                </a>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    </footer>
  )
}

export default Footer