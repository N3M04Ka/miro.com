import { useState, useEffect } from "react";
import logoImg from "../../assets/images/logo.png";
import BlueButton from "../BlueButton";
import HeaderDropMenu from "./HeaderDropMenu";
import { BiMenu } from "react-icons/bi";
import { IoMdClose } from "react-icons/io";

const listItems = ["item1", "item2", "item3", "item4"];
const leftLinks = ["Product", "Solutions", "Resources"];
export default function Header() {
    const [burgerMenuIsOpen, setBurgerMenuIsOpen] = useState<boolean>(false);
    useEffect(() => {
        document.body.classList.toggle("fixed");
    }, [burgerMenuIsOpen]);
    useEffect(() => {
        function handleResize() {
            if (window.innerWidth >= 1100)
                setBurgerMenuIsOpen((p) => (p ? false : p));
        }
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);
    return (
        <header>
            <div className="container">
                <div className="left">
                    <a href="#" className="logoHolder">
                        <img
                            src={logoImg}
                            alt="Miro.com logo"
                            className="logo"
                        />
                    </a>
                    <nav>
                        <ol>
                            {leftLinks.map((el, id) => (
                                <HeaderDropMenu
                                    text={el}
                                    listItems={listItems}
                                    iconOnTheLeft={false}
                                    key={id}
                                />
                            ))}
                            <li>
                                <a href="#">Enterprice</a>
                            </li>
                            <li>
                                <a href="#">Pricing</a>
                            </li>
                        </ol>
                    </nav>
                </div>
                <div className="right">
                    <ol>
                        <HeaderDropMenu
                            iconOnTheLeft={true}
                            listItems={["RU", "CH", "IT", "FR"]}
                        />
                        <li>
                            <a href="#">Contact Sales</a>
                        </li>
                        <li>
                            <a href="#">Login</a>
                        </li>
                    </ol>
                    <BlueButton text="Sign up free" />
                </div>
                    <button
                        className="burgerMenuButton"
                        onClick={() => setBurgerMenuIsOpen(true)}
                    >
                        <BiMenu className=".icon" />
                    </button>
            </div>
            <div
                className="burgerMenu"
                style={{ right: burgerMenuIsOpen ? "0" : "-300px" }}
            >
                <button
                    className="close"
                    onClick={() => setBurgerMenuIsOpen(false)}
                >
                    <IoMdClose className="icon" />
                </button>
                <div className="left">
                    <nav>
                        <ol>
                            {leftLinks.map((el, id) => (
                                <HeaderDropMenu
                                    text={el}
                                    listItems={listItems}
                                    iconOnTheLeft={false}
                                    key={id}
                                />
                            ))}
                            <li>
                                <a href="#">Enterprice</a>
                            </li>
                            <li>
                                <a href="#">Pricing</a>
                            </li>
                        </ol>
                    </nav>
                </div>
                <div className="right">
                    <ol>
                        <HeaderDropMenu
                            iconOnTheLeft={true}
                            listItems={["RU", "CH", "IT", "FR"]}
                        />
                        <li>
                            <a href="#">Contact Sales</a>
                        </li>
                        <li>
                            <a href="#">Login</a>
                        </li>
                    </ol>
                    <BlueButton text="Sign up free" />
                </div>
            </div>
        </header>
    );
}
