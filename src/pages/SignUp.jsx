import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import Section from '../components/Section.jsx';
import SignUpForm from '../components/SignUpForm.jsx';
import { ADDITIONAL_COSTS, CONFERENCES, PAYMENT_METHODS, PAYMENT_TERMS } from '../data/league.js';

export default function SignUp() {
  return (
    <>
      <Seo
        title="Sign Up"
        description="Register your team for the next Staten Island Alumni League season. Men's and women's conferences, pricing, game times and payment terms."
      />
      <PageHero title="Sign Up" image="/images/court.jpg" />

      <Section variant="dark" title="Conferences">
        <div className="pricing-grid">
          {CONFERENCES.map((c) => (
            <article key={c.name} className="price-card">
              <h3>{c.name}</h3>
              <p className="price">
                <span className="currency">$</span>
                {c.price}
                <span className="per">Per Team</span>
              </p>
              <ul>
                <li><span>Location</span>{c.location}</li>
                <li><span>Games</span>{c.games} Games GTD</li>
                <li><span>Time Slots</span>{c.slots}</li>
              </ul>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdwmGIBso81IhtxUK72TsSsGGULhTLlHI5ORI_enp7f3UmVig/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-block"
              >
                Sign Up
              </a>
            </article>
          ))}
        </div>
        <ul className="payment-terms">
          {PAYMENT_TERMS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section variant="light" title="Additional Costs">
        <ul className="cost-list">
          {ADDITIONAL_COSTS.map((c) => (
            <li key={c.label}>
              <strong>{c.amount}</strong>
              <span>{c.label}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section variant="court" title="Sign Up!" id="register">
        <div className="signup-layout">
          <div className="card signup-cta">
            <h3>Register Your Team</h3>
            <p>
              Fill out the sign up form below to reserve your team&rsquo;s spot for next season. Once it&rsquo;s
              submitted, send payment using one of the options listed.
            </p>
            <SignUpForm />
            <p className="signup-fineprint">
              *By signing up you are agreeing to the Staten Island Alumni League Rules and Payment Structure for your
              chosen Season Length
            </p>
          </div>
          <aside className="card payment-card">
            <h3>Payment</h3>
            <ul>
              {PAYMENT_METHODS.map((p) => (
                <li key={p.method}>
                  <span>{p.method}</span>
                  <strong>{p.value}</strong>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
