import img1 from "../assets/images/hybridwork.png.png";
import img2 from "../assets/images/M3_integrations_all_integrations.png.png";
import { RiArrowRightLine } from "react-icons/ri";
export default function features() {
    return (
        <section className="features">
            <div className="container">
                <div className="feature">
                    <div className="text">
                        <h3>Work together, wherever you work</h3>
                        <p>In the office, remote, or a mix of the two, with Miro, your team can connect, collaborate, and co-create in one space no matter where you are.</p>
                        <button>
                            <span>Learn more</span>
                            <RiArrowRightLine className="arrow"/>
                        </button>
                    </div>
                    <img src={img1} alt="feature Image" />
                </div>
                <div className="feature">
                    <img src={img2} alt="feature Image" />
                    <div className="text">
                        <h3>Connect your tools, close your tabs</h3>
                        <p>Whether you want to edit your Google Docs, resolve Jira issues, or collaborate over Zoom, Miro has 100+ integrations with tools you already use and love.</p>
                        <button>
                            <span>Learn more</span>
                            <RiArrowRightLine className="arrow"/>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
