import BlueButton from "./BlueButton";
import img from "../assets/images/section.png";
export default function RelationshipWithWork() {
    return (
        <section className="relationshipsWithWork">
            <div className="container">
                <div className="center">
                    <div className="textIns">
                        <h3>
                            The Ways <br /> We Work
                        </h3>
                        <p>How has our relationship with work changed?</p>
                        <BlueButton text="View the report" />
                    </div>
                </div>
                <div className="textOut">
                    <h3>
                        The Ways <br /> We Work
                    </h3>
                    <p>How has our relationship with work changed?</p>
                    <BlueButton text="View the report" />
                </div>
            </div>
        </section>
    );
}
