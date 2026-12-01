
import { Link } from "wouter"
import logo from "../../assets/mnsu-logo.png"
import "./About.css"

const About = () => {
    return (
        <main className="rb-about">

            <section className="rb-about-hero">
                <span>OUR PURPOSE</span>
                <h1>Connecting our campus.</h1>
                <p>
                    Bringing people, classrooms, and university
                    offices closer through thoughtful communication.
                </p>
            </section>

            <section className="rb-about-content">

                <div className="rb-about-story">
                    <span className="rb-about-label">
                        THE ROBObITE EXPERIENCE
                    </span>

                    <h2>Communication should be simple.</h2>

                    <p>
                        Robobite began with an idea: to create a more
                        connected campus where communication between
                        classrooms, offices, and university teams
                        feels effortless.
                    </p>

                    <p>
                        Our vision is to establish a centralized,
                        privacy-conscious messaging experience that
                        supports the everyday communication needs
                        of a university community.
                    </p>

                    <p>
                        Developed at Minnesota State University,
                        Mankato, Robobite brings software engineering
                        and practical problem-solving together to
                        explore a better approach to campus
                        communication.
                    </p>

                    <Link href="/Login" className="rb-about-button">
                        Get started →
                    </Link>
                </div>

                <div className="rb-about-university">
                    <img src={logo} alt="MNSU logo" />
                    <span>BUILT WITH PURPOSE</span>
                    <h2>Inspired by our campus.</h2>
                    <p>
                        Minnesota State University, Mankato
                    </p>
                    <div className="rb-about-gold-line" />
                </div>

            </section>

            <section className="rb-about-values">
                <h2>What guides us</h2>

                <div className="rb-about-value-grid">
                    <article>
                        <span>01</span>
                        <h3>Simplicity</h3>
                        <p>
                            Communication should be intuitive,
                            accessible, and easy to navigate.
                        </p>
                    </article>

                    <article>
                        <span>02</span>
                        <h3>Privacy</h3>
                        <p>
                            Responsible handling of information
                            should guide every design decision.
                        </p>
                    </article>

                    <article>
                        <span>03</span>
                        <h3>Connection</h3>
                        <p>
                            Technology should bring people
                            together and support collaboration.
                        </p>
                    </article>
                </div>
            </section>

            <footer className="rb-about-footer">
                Robobite · Minnesota State University, Mankato
            </footer>
        </main>
    )
}

export default About
