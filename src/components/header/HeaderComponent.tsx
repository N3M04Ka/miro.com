import logoImg from "../../assets/images/logo.png";
import BlueButton from "../BlueButton";
import HeaderDropMenu from "./HeaderDropMenu";

const listItems = ["item1", "item2", "item3", "item4"];
const leftLinks = ["Product", "Solutions", "Resources"];
export default function Header() {
    return (
        <header>
            <div className="container">
                <div className="left">
                    <a href="#" className="logoHolder">
                        <img src={logoImg} alt="Miro.com logo" className="logo" />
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
                <ol className="right">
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
                    <BlueButton text="Sign up free"/>
                </ol>
            </div>
        </header>
    );
}
