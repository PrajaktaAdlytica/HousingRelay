import React from "react";
import "./team.css";

const people = [
  {
    "name": "Ilze Vītoliņa",
    "role": "Housing Operations Lead",
    "bio": "Maps how a repair moves from the first resident report through inspection, scheduling, and follow-up.",
    "image": "/team-portraits/ilze-vitolina.jpg"
  },
  {
    "name": "Kārlis Ozoliņš",
    "role": "Field Workflow Lead",
    "bio": "Defines what crews need to record at each visit so the next person can pick up the repair with context.",
    "image": "/team-portraits/karlis-ozolins.jpg"
  },
  {
    "name": "Oksana Rudenko",
    "role": "Evidence Systems Lead",
    "bio": "Connects inspection notes, photos, and work-order changes so reviewers can follow the history of a repair.",
    "image": "/team-portraits/oksana-rudenko.jpg"
  },
  {
    "name": "Emīls Okafors",
    "role": "Product Designer",
    "bio": "Designs the repair timeline around the current owner, the next action, and the evidence behind it.",
    "image": "/team-portraits/emils-okafors.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-housingrelay" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Riga, Latvia</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the HousingRelay team</Heading>
          <p>The perspectives behind HousingRelay’s work on repair evidence and accountable handoffs.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="744" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
