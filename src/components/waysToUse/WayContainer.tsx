import { useState, type ReactNode } from "react";
import { HiArrowLongRight } from "react-icons/hi2";

interface props {
    header: string;
    buttonsText: string[];
    img: string;
    reactComponent1?: ReactNode;
    reactComponent2?: ReactNode;
}
export default function WayContainer({
    header,
    buttonsText,
    img,
    reactComponent1,
    reactComponent2,
}: props) {
    const [active,setActive] =useState<number>(-1);
    function handleClick(id:number){
        setActive(p=>p!=id?id:-1);
    }
    return (
        <div className="wayContainer">
            <h3>{header}</h3>
            <div className="buttons">
                {buttonsText.map((el, id) => (
                    <button key={id} onClick={()=>handleClick(id)} className={active==id?'active':''}>{el}</button>
                ))}
            </div>
            <div className="block">
                <div className="left">
                    {reactComponent1}
                    <button>
                        <span>Learn more</span>
                        <HiArrowLongRight className="arrow" />
                    </button>
                    {reactComponent2}
                </div>
                <img
                    src={img}
                    alt="Image that shows how we can use this product"
                />
            </div>
        </div>
    );
}
