import Head from "next/head";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");

    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <>
      <Head>
        <title>ShooliniGigs – Freelancing Agency</title>
      </Head>

      <header className="navbar">
        <div className="logo">
          <Image
            src="/logo.png"
            alt="ShooliniGigs Logo"
            width={55}
            height={55}
            style={{ borderRadius: "50%" }}
          />
          <span>ShooliniGigs</span>
        </div>
        <nav>
          <a href="#services">Services</a>
          <a href="#team">Team</a>
          <a href="#cases">Case Studies</a>
          <a href="#whyus">Why Us</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero reveal">
          <h1>Hire Talented Freelancers for Your Projects</h1>
          <p>
            ShooliniGigs connects you with skilled developers, designers,
            marketers, and content creators.
          </p>
          <a href="#contact" className="cta-btn">
            Get Started
          </a>
        </section>

        {/* SERVICES */}
        <section id="services" className="services reveal">
          <h2>Our Services</h2>

          <div className="service-grid">
            <div className="service-card">
              <h3>Web Development</h3>
              <p>
                Custom websites, dashboards, e-commerce systems, and full-stack
                solutions.
              </p>
            </div>

            <div className="service-card">
              <h3>UI / UX Design</h3>
              <p>Clean, intuitive designs that feel timeless and delightful.</p>
            </div>

            <div className="service-card">
              <h3>Digital Marketing</h3>
              <p>SEO, social media, branding, and launch strategies.</p>
            </div>

            <div className="service-card">
              <h3>Content Creation</h3>
              <p>Blogs, articles, scripts, reels, ads, and creative storytelling.</p>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section id="team" className="team reveal">
          <h2>Meet the Team</h2>

          <div className="team-grid">
            <div className="team-card">
              <Image
                src="/team1.jpg"
                alt="Rahul Sharma"
                width={120}
                height={120}
              />
              <h3>Rahul Sharma</h3>
              <p>Lead Developer</p>
            </div>

            <div className="team-card">
              <Image
                src="/team2.jpg"
                alt="Simran Kaur"
                width={120}
                height={120}
              />
              <h3>Simran Kaur</h3>
              <p>UI/UX Designer</p>
            </div>

            <div className="team-card">
              <Image
                src="/team3.jpg"
                alt="Arjun Verma"
                width={120}
                height={120}
              />
              <h3>Arjun Verma</h3>
              <p>Marketing Specialist</p>
            </div>

            <div className="team-card">
              <Image
                src="/team4.jpg"
                alt="Priya Gupta"
                width={120}
                height={120}
              />
              <h3>Priya Gupta</h3>
              <p>Content Writer</p>
            </div>
          </div>
        </section>

        {/* CASE STUDIES */}
        <section id="cases" className="cases reveal">
          <h2>Case Studies</h2>

          <div className="project-grid">
            <div className="project-card">
              <span className="date">June 2024</span>
              <h3>E-Commerce Store</h3>
              <div className="sub">How we transformed an online fashion brand</div>
              <div className="divider"></div>
              <p>
                A complete redesign and development of a growing fashion brand’s
                e-commerce website, improving conversion rate and retention.
              </p>
              <a href="#">Read More →</a>
            </div>

            <div className="project-card">
              <span className="date">April 2024</span>
              <h3>Brand Identity Design</h3>
              <div className="sub">
                Crafting a timeless look for a young startup
              </div>
              <div className="divider"></div>
              <p>
                We created a premium brand identity including logo, color
                system, typography, and marketing templates.
              </p>
              <a href="#">Read More →</a>
            </div>

            <div className="project-card">
              <span className="date">January 2024</span>
              <h3>SEO Growth Campaign</h3>
              <div className="sub">Improving visibility for a local business</div>
              <div className="divider"></div>
              <p>
                Our SEO strategy boosted organic traffic by 320% and dramatically
                increased leads within three months.
              </p>
              <a href="#">Read More →</a>
            </div>
          </div>
        </section>

        {/* WHY US */}
        <section id="whyus" className="whyus reveal">
          <h2>Why Choose ShooliniGigs?</h2>
          <ul>
            <li>✔ Skilled & professional freelancers</li>
            <li>✔ Transparent pricing</li>
            <li>✔ On-time delivery</li>
            <li>✔ Personalized project execution</li>
          </ul>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact reveal">
          <h2>Get in Touch</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea
              name="message"
              placeholder="Tell us about your project"
              required
            />
            <button type="submit">
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
            {status === "success" && (
              <p style={{ marginTop: "8px", color: "green" }}>
                Message sent successfully!
              </p>
            )}
            {status === "error" && (
              <p style={{ marginTop: "8px", color: "red" }}>
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </section>
      </main>

      <footer>
        <p>© 2025 ShooliniGigs • All Rights Reserved</p>
      </footer>
    </>
  );
}
