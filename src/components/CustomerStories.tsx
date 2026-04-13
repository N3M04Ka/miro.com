import BlueButton from "./BlueButton";
import img1 from "../assets/images/vmware.svg.png";
import img2 from "../assets/images/docuSign.png";
import img3 from "../assets/images/Frog.png";
import img4 from "../assets/images/Mask_group-1.png.png";
import img5 from "../assets/images/Jane-Docusign-Testimonials_2x.png.png";
import img6 from "../assets/images/Mask_group.png.png";
interface Story {
    companyLogo: string;
    text: string;
    authorImg: string;
    authorName: string;
    jobPosition: string;
}
const arr: Story[] = [
    {
        companyLogo: img1,
        text: "“When the pandemic hit, those of us who thrive on in-person collaboration were worried that our creativity and productivity would suffer. Miro was the perfect tool to help us with collaboration, whiteboarding, and retrospectives while remote.”",
        authorImg: img4,
        authorName: "Roxanne Mustafa",
        jobPosition: "Design Team Lead at VMware",
    },
    {
        companyLogo: img2,
        text: "“Miro helps solve one of the major gaps in product design: how to manage tasks across product designers whose projects are in different tools.”",
        authorImg: img5,
        authorName: "Jane Ashley",
        jobPosition: "Head of Design at DocuSign",
    },
    {
        companyLogo: img3,
        text: "“As we used Miro we moved from skepticism to belief to innovation, and now we have a tool that’s at the core of what we do and will continue to extend into the future.”",
        authorImg: img6,
        authorName: "Laura Baird",
        jobPosition: "Associate Design Director at frog",
    },
];
export default function CustomerStories() {
    return (
        <section className="customerStories">
            <div className="container">
                <h2>Loved by the world's best teams</h2>
                <BlueButton text="See all customers stories" />
                <div className="stories">
                    {arr.map((el, id) => (
                        <div className="storie" key={id}>
                            <div className="div">
                                <div className="top">
                                    <img
                                        src={el.companyLogo}
                                        alt="Company logo from someone, who left a comment"
                                    />
                                    <p>{el.text}</p>
                                </div>
                                <div className="personInfo">
                                    <img
                                        src={el.authorImg}
                                        alt="Comment author's image"
                                    />
                                    <div className="about">
                                        <span>{el.authorName}</span>
                                        <span>{el.jobPosition}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
