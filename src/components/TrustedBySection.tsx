import img1 from '../assets/images/walmart.png'
import img2 from '../assets/images/cisco1.jpg'
import img3 from '../assets/images/volvo1.jpg'
import img4 from '../assets/images/deloitte.png'
import img5 from '../assets/images/okta.png'
const images=[img1,img2,img3,img4,img5];
export default function TrustedBy() {
  return (
    <section className="trustedBy">
        <div className="container">
            <span>Trusted by 45M+ users</span>
            <div className="images">
                {images.map((el,id)=>(
                    <img src={el} key={id} alt="partersImg"/>
                ))}
            </div>
        </div>
    </section>
  );
}
