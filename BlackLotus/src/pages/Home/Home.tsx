
import "./Home.css";
import { Link } from "wouter";

const Home = () => {
  return (
    <main className="rb-home">
      <section className="rb-hero">
        <div className="rb-hero-content">
          <div className="rb-eyebrow">
            <span className="rb-gold-line" />
            MINNESOTA STATE UNIVERSITY, MANKATO
          </div>

          <h1>
            Better communication.
            <span>A more connected campus.</span>
          </h1>

          <p className="rb-hero-description">
            Robobite is a campus messaging platform designed
            to bring classrooms, offices, and university teams
            together through a centralized communication
            experience.
          </p>

          <div className="rb-hero-actions">
            <Link href="/Login" className="rb-primary-btn">
              Get started <span>→</span>
            </Link>

            <Link href="/About" className="rb-secondary-btn">
              Learn more
            </Link>
          </div>
        </div>

        <div className="rb-preview-wrap">
          <div className="rb-preview">
            <div className="rb-preview-header">
              <div className="rb-window-dots">
                <span />
                <span />
                <span />
              </div>
              <strong>Robobite</strong>
              <span className="rb-preview-tag">
                Demo preview
              </span>
            </div>

            <div className="rb-messaging-layout">
              <aside className="rb-conversations">
                <h3>Conversations</h3>

                <div className="rb-search-preview">
                  Search messages...
                </div>

                <div className="rb-conversation selected">
                  <div className="rb-avatar">SE</div>
                  <div>
                    <strong>Course Team</strong>
                    <small>Documentation is ready.</small>
                  </div>
                </div>

                <div className="rb-conversation">
                  <div className="rb-avatar">OA</div>
                  <div>
                    <strong>Office Admin</strong>
                    <small>Meeting update</small>
                  </div>
                </div>

                <div className="rb-conversation">
                  <div className="rb-avatar">IT</div>
                  <div>
                    <strong>IT Support</strong>
                    <small>Thank you!</small>
                  </div>
                </div>

                <div className="rb-conversation">
                  <div className="rb-avatar">LB</div>
                  <div>
                    <strong>Library</strong>
                    <small>Room availability</small>
                  </div>
                </div>
              </aside>

              <div className="rb-chat">
                <div className="rb-chat-heading">
                  <div className="rb-avatar">SE</div>
                  <div>
                    <strong>Course Team</strong>
                    <small>Project conversation</small>
                  </div>
                </div>

                <div className="rb-chat-body">
                  <div className="rb-chat-date">Today</div>

                  <div className="rb-bubble incoming">
                    The project documentation is ready
                    for review.
                  </div>
                  <small className="rb-time">10:24 AM</small>

                  <div className="rb-bubble outgoing">
                    Perfect. I'll review it before our
                    meeting.
                  </div>
                  <small className="rb-time right">10:26 AM</small>

                  <div className="rb-bubble incoming">
                    Sounds good. Thank you!
                  </div>
                </div>

                <div className="rb-compose-preview">
                  <span>Message preview...</span>
                  <span className="rb-send-preview">➤</span>
                </div>
              </div>
            </div>
          </div>

          <p className="rb-preview-note">
            Illustrative messaging interface · Sample data
          </p>
        </div>
      </section>

      <section className="rb-features">
        <div className="rb-section-heading">
          <span>DESIGNED FOR CAMPUS</span>
          <h2>Communication with purpose.</h2>
          <p>
            A simpler way to envision communication
            across the university.
          </p>
        </div>

        <div className="rb-feature-grid">
          <article className="rb-feature-card">
            <div className="rb-feature-icon">
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.7">
                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8A8.5
                  8.5 0 0 1 12.5 20a8.4 8.4 0 0 1-3.8-.9
                  L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8
                  8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0
                  1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>
              </svg>
            </div>
            <h3>Campus messaging</h3>
            <p>
              Designed to organize communication between
              classrooms, offices, and university teams.
            </p>
          </article>

          <article className="rb-feature-card">
            <div className="rb-feature-icon">
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.7">
                <circle cx="9" cy="7" r="4"/>
                <path d="M2 21v-2a6 6 0 0 1 6-6h2a6
                  6 0 0 1 6 6v2M17 3a4 4 0 0 1 0 8
                  M22 21v-2a6 6 0 0 0-4-5.6"/>
              </svg>
            </div>
            <h3>Connected teams</h3>
            <p>
              A centralized environment for campus
              collaboration and information sharing.
            </p>
          </article>

          <article className="rb-feature-card">
            <div className="rb-feature-icon">
              <svg viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.7">
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6
                  c0 7 8 11 8 11z"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
            </div>
            <h3>Privacy-conscious design</h3>
            <p>
              Developed with the goal of supporting
              responsible access and secure communication.
            </p>
          </article>
        </div>
      </section>

      <footer className="rb-footer">
        <div>
          <strong>Robobite</strong>
          <p>Campus Messaging Project</p>
        </div>
        <span>
          Minnesota State University, Mankato · {new Date().getFullYear()}
        </span>
      </footer>
    </main>
  );
};

export default Home;
