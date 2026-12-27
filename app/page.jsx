import Navigation from './Navigation';
import Footer from './Footer';
import Dialogs from './Dialogs';
import Interactions from './Interactions';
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Navigation />
      <main id="page-start">
        <Profile />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Dialogs />
      <Interactions />
    </>
  );
}
