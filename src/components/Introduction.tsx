import type { ReactNode } from "react";
import { HiArrowLongRight } from "react-icons/hi2";
import introImg from "../assets/images/headerimage-without-text.png.png";
import fullStarImg from "../assets/images/fullStar.png";
import halfStarImg from "../assets/images/halfStar.png";
import reviewPlatform1Img from '../assets/images/reviewPlatform1.png'
import reviewPlatform2Img from '../assets/images/reviewPlatform2.png'
import reviewPlatform3Img from '../assets/images/reviewPlatform3.png'
export default function Introduction() {
    const reviewRating = 4.44;
    function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault();
        const formData = new FormData(e.target);
        console.log(formData.get("emailInput"));
    }
    function generateStars(starsNum: number): ReactNode[] {
        const stars: ReactNode[] = [];
        for(let i=0;starsNum >= 0;i++) {
            stars.push(
                <img
                    src={starsNum-- >= 1 ? fullStarImg : halfStarImg}
                    alt="viewStarImg"
                    key={i++}
                ></img>,
            );
        }
        return stars;
    }
    return (
        <section className="introduction">
            <div className="container">
                <div className="center">
                    <div className="left">
                        <h2>Take ideas from better to best</h2>
                        <p>
                            Miro is your team's visual platform to connect,
                            collaborate, and create — together.
                        </p>
                        <form onSubmit={handleSubmit}>
                            <label htmlFor="emailInput">Your email</label>
                            <input
                                type="email"
                                placeholder="Enter your work email"
                                required
                                id="emailInput"
                                name="emailInput"
                            />
                            <button className="blueButton" type="submit">
                                <span>Sign up free</span>
                                <HiArrowLongRight className="arrow" />
                            </button>
                            <span>
                                Collaborate with your team within minutes
                            </span>
                        </form>
                        <div className="reviews">
                            <div className="totalReview">
                                <div className="stars">
                                    {generateStars(reviewRating)}
                                </div>
                                <span>Based on 5149+ reviews:</span>
                            </div>
                            <div className="right">
                                <img src={reviewPlatform1Img} alt="Logo for review platform" />
                                <img src={reviewPlatform2Img} alt="Logo for review platform" />
                                <img src={reviewPlatform3Img} alt="Logo for review platform" />
                            </div>
                        </div>
                    </div>
                    <img src={introImg} alt="" />
                </div>
            </div>
        </section>
    );
}
