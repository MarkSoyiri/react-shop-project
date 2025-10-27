
import banner from '../images/kfcbanner.jpeg'
import { HomeHeadingNL } from '../components/HomeHeading';
import { Card,MiniCard} from '../components/Card';

function Menu () {

    return(
            <>
                <div className="viewIndicator">
                    <div className="ViewContainer">
                        <div className='viewingItem'>
                            <h1>PROMOTIONS</h1>
                            <h1>MEALS</h1>
                            <h1>BURGERS</h1>
                            <h1>DESSERTS</h1>
                            <h1>VALUE DEALS</h1>
                            <h1>TOASTED</h1>
                            <h1>DRINKS</h1>
                            <h1>SNACKS</h1>
                            <h1>PROMOTIONS</h1>
                            <h1>MEALS</h1>
                            <h1>BURGERS</h1>
                            <h1>DESSERTS</h1>
                            <h1>VALUE DEALS</h1>
                            <h1>TOASTED</h1>
                            <h1>DRINKS</h1>
                            <h1>SNACKS</h1>
                        </div>
                    </div>
                </div>
                

                <HomeHeadingNL heading="PROMOTIONS"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>
                
                <HomeHeadingNL heading="MEALS"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>

                <HomeHeadingNL heading="BURGERS"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>

                <HomeHeadingNL heading="DESSERTS"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>

                <HomeHeadingNL heading="VALUE DEALS"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>

                <HomeHeadingNL heading="TOASTED"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>

                <HomeHeadingNL heading="DRINKS"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>

                <HomeHeadingNL heading="SNACKS"/>
                <div className="PageContainer"> 
                    <Card/>
                </div>
            </>
    );
}

export default Menu