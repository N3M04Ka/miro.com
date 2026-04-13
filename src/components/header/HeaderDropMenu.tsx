import { useState } from "react";
import { VscGlobe } from "react-icons/vsc";
import { RiArrowDownSLine } from "react-icons/ri";
interface Prop {
    text?: string;
    listItems?: string[];
    iconOnTheLeft: boolean;
}
export default function HeaderDropMenu({
    text,
    listItems,
    iconOnTheLeft,
}: Prop) {
    const [dropMenuIsOpen, setDropMenuIsOpen] = useState<boolean>(false);
    const [language, setLanguage] = useState<string>("EN");
    return (
        <li
            className="headerDropMenu"
            onClick={() => setDropMenuIsOpen((p) => !p)}
        >
            {!iconOnTheLeft ? (
                <>
                    <div className="top">
                        <span>{text}</span>
                        <RiArrowDownSLine
                            className="arrow"
                            style={{
                                transform: dropMenuIsOpen
                                    ? "rotate(180deg)"
                                    : "rotate(0deg)",
                            }}
                        />
                    </div>
                    <div
                        className="content"
                        style={{ display: dropMenuIsOpen ? "flex" : "none" }}
                    >
                        {listItems!.map((el, id) => (
                            <a href="#" key={id}>
                                {el}
                            </a>
                        ))}
                    </div>
                </>
            ) : (
                <>
                    <div className="top">
                        <VscGlobe className="globe" />
                        <span>{language}</span>
                    </div>
                    <div
                        className="content"
                        style={{ display: dropMenuIsOpen ? "flex" : "none" }}
                    >
                        {listItems!.map((el, id) => (
                            <span key={id} onClick={() => setLanguage(el)}>
                                {el}
                            </span>
                        ))}
                    </div>
                </>
            )}
        </li>
    );
}
