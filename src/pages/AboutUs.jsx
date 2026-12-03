import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <section className="landing-page">
      <div className="landing-content">
        <span className="landing-eyebrow">A little more green, every day</span>
        <h1>Paradise Nursery</h1>
        <p>
          We believe every home deserves a touch of nature. Paradise Nursery
          brings together thoughtfully selected houseplants that make it easier
          to create calm, welcoming spaces. Whether you are a first-time plant
          parent or a lifelong collector, our team is here to help you find a
          plant that feels at home with you.
        </p>
        <div className="landing-actions">
          <Link className="primary-button" to="/plants">
            Get Started <span aria-hidden="true">&nbsp;→</span>
          </Link>
        </div>
      </div>
      <footer className="site-footer">
        Grow a little happiness with Paradise Nursery.
      </footer>
    </section>
  );
}

export default AboutUs;