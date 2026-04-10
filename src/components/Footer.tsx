import type { ReactNode } from "react";
import { HiArrowLongRight } from "react-icons/hi2";
import { FaApple,FaGooglePlay,FaTwitter,FaFacebook,FaInstagram,FaYoutube} from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import img from '../assets/images/footerlogo.png';
interface FooterColumn {
    label: string;
    links: string[];
    bottomLink?: ReactNode;
}
type FooterLink = string | ReactNode;
const arr: FooterColumn[] = [
    {
        label: "Product",
        links: [
            "Online whiteboard",
            "Apps & Integrations",
            "Templates",
            "Miroverse",
            "Miro Developer Platform",
            "Miro for Devices",
            "Security & Compliance",
            "Accessibility",
            "Changelog",
        ],
        bottomLink: (
            <a href="#" className="lastLink">
                <span>View demo</span>
                <HiArrowLongRight className="arrow" />
            </a>
        ),
    },
    {
        label: "Solutions",
        links: [
            "Meetings and Workshops",
            "Brainstorming & Ideation",
            "Agile Workflows",
            "Diagramming",
            "Research & Design",
            "Strategy & Planning",
            "Mind Map",
            "Concept Map",
            "Online Sticky Notes",
            "Flowchart",
            "Wireframing",
        ],
    },
    {
        label: "Resources",
        links: [
            "Miro Academy",
            "Help Center",
            "Blog",
            "Status",
            "Miro Community",
            "Miro Professional Network",
            "Miro Experts Directory",
            "Miro Events",
        ],
    },
    {
        label: "Company",
        links: [
            "About us",
            "Careers 🚀",
            "Miro in the News",
            "Customer Stories",
        ],
    },
    {
        label: "Plans and Pricing",
        links: [
            "Pricing",
            "Business",
            "Enterprise",
            "Consultants",
            "Education",
            "Startups",
            "NPOs",
        ],
        bottomLink: (
            <a href="#" className="lastLink">
                <span>Contact sales</span>
                <HiArrowLongRight className="arrow" />
            </a>
        ),
    },
];
const arr1:FooterLink[]=[<FaTwitter className="icon"/>,<FaFacebook className="icon"/>,<FaLinkedin className="icon"/>,<FaInstagram className="icon"/>,<FaYoutube className="icon"/>,"© 2022 Miro","Terms of Service","Pricacy Policy","Manage Cookies"]
export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="top">
                    {arr.map((el, id) => (
                        <div className="column" key={id}>
                            <span>{el.label}</span>
                            {el.links.map((el, id) => (
                                <a href="#" key={id}>
                                    {el}
                                </a>
                            ))}
                            {el.bottomLink}
                        </div>
                    ))}
                </div>
                <div className="bottom">
                    <div className="left">
                        {arr1.map((el,id)=>(
                            <a href="#" key={id}>{el}</a>
                        ))}
                    </div>
                    <div className="right">
                        <a href="#" className="downloadLink">
                            <FaApple className="logo"/>
                            <div className="text">
                                <div className="topT">Download on the </div>
                                <div className="bottomT">App Store</div>
                            </div>
                        </a>
                        <a href="#" className="downloadLink">
                            <FaGooglePlay className="logo"/>
                            <div className="text">
                                <div className="topT">GET IT ON</div>
                                <div className="bottomT">Google Play</div>
                            </div>
                        </a>
                        <a href="#">
                            <img src={img} alt="footer logo" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
