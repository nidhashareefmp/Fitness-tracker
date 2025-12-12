import { Button } from "react-bootstrap";
import CountUp from "react-countup";
import "../pages/Home.css";


export default function Home() {
    return (
        <>
            {/* HERO SECTION */}
            <div className="home-hero">
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1>Track Your Fitness Journey</h1>
                        <p>Stay healthy, stay motivated, and achieve your goals.</p>
                        <Button variant="warning" size="lg">Get Started</Button>
                    </div>
                </div>
            </div>

            {/* ANIMATED NUMBERS SECTION */}
            <div className="stats-wrapper">
                <div className="stat-box">
                    <h2><CountUp end={150} duration={3} enableScrollSpy scrollSpyDelay={100} />+</h2>
                    <p>Runs Completed</p>
                </div>

                <div className="stat-box">
                    <h2><CountUp end={25} duration={3} enableScrollSpy scrollSpyDelay={100} />+</h2>
                    <p>Running Awards</p>
                </div>

                <div className="stat-box">
                    <h2><CountUp end={365} duration={3} enableScrollSpy scrollSpyDelay={100} /> Days</h2>
                    <p>Workout Streak</p>
                </div>

                <div className="stat-box">
                    <h2><CountUp end={89} duration={3} enableScrollSpy scrollSpyDelay={100} />%</h2>
                    <p>Diet Consistency</p>
                </div>
            </div>

        </>
    );
}
