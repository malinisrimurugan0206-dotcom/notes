import { Link } from 'react-router-dom';
import '../styles/About.css';

const features = [
  { title: 'Create & edit', text: 'Add notes with a title, description and colour. Dates are added automatically.' },
  { title: 'Instant search', text: 'Find any note by its title or description as you type.' },
  { title: 'Safe deletes', text: 'A confirmation dialog appears before anything is removed.' },
  { title: 'Auto-save', text: 'Notes are stored in your browser and stay after refreshing or closing it.' },
  { title: 'Dark mode', text: 'Switch between light and dark themes. Your choice is remembered.' },
  { title: 'Responsive', text: 'Works on mobile, tablet and desktop screens.' },
];

const techStack = ['React 18', 'Vite', 'React Router', 'React Hooks', 'CSS3', 'Local Storage'];

function About() {
  return (
    <div className="page about-page">
      <section className="about-hero">
        <p className="eyebrow">About the project</p>
        <h1>NoteNest is a simple, fast notes manager.</h1>
        <p className="about-lead">
          It was built from scratch with React and Vite to practise components, hooks, routing and
          browser storage. Nothing is sent to a server: your notes stay on your device.
        </p>
      </section>

      <section>
        <h2 className="about-heading">Features</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <div key={feature.title} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="about-heading">Built with</h2>
        <ul className="tech-list">
          {techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>

      <section className="about-cta">
        <h2>Ready to write something?</h2>
        <Link to="/notes" className="btn btn-primary btn-lg">
          Go to my notes
        </Link>
      </section>
    </div>
  );
}

export default About;
