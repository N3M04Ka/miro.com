import Header from "./components/header/HeaderComponent";
import Introduction from "./components/Introduction";
import ReasonsToCollaborate from "./components/ReasonsToCollaborate";
import TrustedBy from "./components/TrustedBySection";
import Features from './components/Features'
import RelationshipWithWork from "./components/RelationshipsWithWork";
import WaysToUse from "./components/waysToUse/WaysTouUse";
import ReasonsToTrustUs from "./components/ReasonsToTrustUs";
import CustomerStories from "./components/CustomerStories";
import JoinUs from "./components/JoinUs";
import Footer from "./components/Footer";
function App() {
    return (
        <>
            <Header />
            <main>
                <Introduction/>
                <TrustedBy/>
                <ReasonsToCollaborate/>
                <Features/>
                <RelationshipWithWork/>
                <WaysToUse/>
                <ReasonsToTrustUs/>
                <CustomerStories/>
                <JoinUs/>
            </main>
            <Footer/>
        </>
    );
}

export default App;
