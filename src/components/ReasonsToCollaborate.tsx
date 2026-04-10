import type { ReactNode } from "react";
import BlueButton from "./BlueButton";

interface Reason {
    reason: string;
    explanation: ReactNode;
}
const arr: Reason[] = [
    {
        reason: "Free forever",
        explanation:
            <>Free forever Our free plan gives you unlimited team members, 3 boards, and 300+ expert-made templates. Signing up with your work email lets you bring in your team faster. See our <span>pricing plans</span> for more features.</>,
    },
    {
        reason: "Easy integrations",
        explanation:
            <>Miro has 100+ powerful integrations with tools you already use like G Suite, Slack, and Jira, so your workflow is seamless. View the full list in our <span>Marketplace</span>.</>,
    },
    {
        reason: "Security first",
        explanation:
            <>We treat your data like you would — with the utmost care. We follow industry-leading security standards and give you tools to protect intellectual property. Learn more at our <span>Trust Center</span>.</>,
    },
];
export default function ReasonsToCollaborate() {
    return (
        <section className="reasonsToCollaborate">
            <div className="container">
                <h2>Collaborate without constraints</h2>
                <span>YOUR IDEA STARTS HERE</span>
                <div className="reasons">
                    {arr.map((el,id)=>(
                        <div className="reason" key={id}>
                            <h3>{el.reason}</h3>
                            <p>{el.explanation}</p>
                        </div>
                    ))}
                </div>
                <BlueButton text="Sign up free"/>
            </div>
        </section>
    );
}
