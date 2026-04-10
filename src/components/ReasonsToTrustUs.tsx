
interface gridEl{
    label:string,
    text:string,
}
const arr:gridEl[]=[
    {
        label:"ISO",
        text:"ISO-27001 enterprise-grade security compliant",
    },
    {
        label:"#1",
        text:"Visual Collaboration Platform on G2",
    },
    {
        label:"99%",
        text:"of the Fortune 100 are customers",
    },
    {
        label:"1,000+",
        text:"community- and expert-built templates",
    },
    {
        label:"45M+",
        text:"users around the world",
    },
    {
        label:"100+",
        text:"integrations with technology partners",
    },
];
export default function ReasonsToTrustUs() {
  return (
    <section className="reasonsToTrustUs">
        <div className="container">
            <h2>Why companies large
 and small trust Miro</h2>
            <a href="#">Contact Sales to request a demo</a>
            <div className="gridLayout">
                {arr.map((el,id)=>(
                    <div className="gridEl" key={id}>
                        <span>{el.label}</span>
                        <p>{el.text}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}
