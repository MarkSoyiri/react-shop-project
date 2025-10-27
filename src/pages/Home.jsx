
import banner from '../images/kfcbanner.jpeg'
import { HomeHeadingNL,HomeHeadingWL } from '../components/HomeHeading';
import { Card,MiniCard} from '../components/Card';
import About from '../components/About';

function Home () {

    return(
            <>
                <img className='banner' src={banner} alt="banner" />

                <HomeHeadingWL heading="LIMITED TIME OFFER"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>
                
                <HomeHeadingWL heading="EXPLORE OUR MENU"/>
                <div className="PageContainer"> 
                    <a href="/menu" style={{textDecoration:"none",color:"black"}}><MiniCard/></a>
                </div>

                <About/>
            </>
    );
}

export default Home