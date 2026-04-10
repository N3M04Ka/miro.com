import type { ReactNode } from "react";
import img1 from "../../assets/images/Brainstormwithoutshadow.jpg.png";
import img2 from "../../assets/images/uxdesignwithoutshadow.jpg.png";
import img3 from "../../assets/images/Vector.png";
import img4 from "../../assets/images/Vector (1).png";
import img5 from "../../assets/images/Vector (2).png";
import { IoMdCheckmark } from "react-icons/io";
import WayContainer from "./WayContainer";
interface props {
    header: string;
    buttonsText: string[];
    img: string;
    reactComponent1?: ReactNode;
    reactComponent2?: ReactNode;
}
const arr: props[] = [
    {
        header: "Built for the way you work",
        buttonsText: [
            "Brainstorming",
            "Diagramming",
            "Meetings & Workshops",
            "ScrumEvents",
            "Mapping",
            "Reaserch & Design",
            "Strategic Planning",
        ],
        img: img1,
        reactComponent1: (
            <>
                <h4>BrainStorming</h4>
                <p>
                    Unleash creative ideas and build on them with the help of
                    sticky notes, images, mind maps, videos, drawing
                    capabilities — the list goes on.
                </p>
            </>
        ),
    },
    {
        header: "Built for all kinds of teams",
        buttonsText: [
            "UX & Design",
            "Marketing",
            "Product Management",
            "Engineering",
            "Consultants",
            "Agile Coaches",
            "Sales",
        ],
        img: img2,
        reactComponent1: (
            <div className="pros">
                <div className="pro">
                    <IoMdCheckmark className="mark" />
                    <span>Build low-fi wireframes</span>
                </div>
                <div className="pro">
                    <IoMdCheckmark className="mark" />
                    <span>Involve stakeholders in the design process</span>
                </div>
                <div className="pro">
                    <IoMdCheckmark className="mark" />
                    <span>Run engaging design workshops</span>
                </div>
            </div>
        ),
        reactComponent2: (
            <div className="integrateTools">
                <span>Integrate your favorite tools</span>
                <div>
                    <img src={img3} alt="" />
                    <span className="img">Xd</span>
                    <img src={img4} alt="" />
                    <img src={img5} alt="" />
                </div>
            </div>
        ),
    },
];
export default function WaysToUse() {
    return (
        <section className="waysToUse">
            <div className="container">
                {arr.map((el, id) => (
                    <WayContainer
                        header={el.header}
                        buttonsText={el.buttonsText}
                        img={el.img}
                        reactComponent1={el.reactComponent1}
                        reactComponent2={el.reactComponent2}
                        key={id}
                    />
                ))}
            </div>
        </section>
    );
}
