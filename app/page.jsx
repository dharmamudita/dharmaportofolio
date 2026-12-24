import Portfolio from './Portfolio';
import Profile from './Profile';
import Projects from './Projects';
import Skills from './Skills';
import Experience from './Experience';
import Contact from './Contact';
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dharma Mudita',
  url: 'https://dharmamudita.my.id',
  image: 'https://dharmamudita.my.id/assets/pasfoto.jpeg',
  jobTitle: 'AI Engineer & Web Developer',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bandar Lampung',
    addressCountry: 'ID',
  },
  sameAs: [
    'https://github.com/dharmamudita',
    'https://www.linkedin.com/in/dharmamudita',
    'https://www.instagram.com/voltxdharma/',
    'https://youtube.com/@dharmamudita',
  ],
};

export default function Page() {
  return (
    <Portfolio>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Profile />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </Portfolio>
  );
}
