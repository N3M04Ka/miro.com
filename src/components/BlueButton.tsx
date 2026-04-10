import { HiArrowLongRight } from "react-icons/hi2";
interface props{
    text:string
}
export default function BlueButton({text}:props) {
    return (
        <button className="blueButton">
            <span>{text}</span>
            <HiArrowLongRight className="arrow" />
        </button>
    );
}
