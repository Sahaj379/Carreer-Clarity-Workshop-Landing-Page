import React from 'react';

const topics = [
  { title: 'Find direction', text: 'Identify your next career goal.' },
  { title: 'Plan your steps', text: 'Create a practical action plan.' },
  { title: 'Tell your story', text: 'Frame your skills with clarity.' },
];

export default function LearningSection() {
  return (
    <section className="learn container" id="about" aria-labelledby="learn-title">
      <h2 id="learn-title">What you will learn</h2>
      <ul className="cards">
        {topics.map((topic) => (
          <li className="card" key={topic.title}>
            <h3>{topic.title}</h3>
            <p>{topic.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
