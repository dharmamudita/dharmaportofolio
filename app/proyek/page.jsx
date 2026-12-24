import Portfolio from '../Portfolio';
import Projects from '../Projects';

export const metadata = {
  title: 'Proyek | Dharma Mudita',
  alternates: { canonical: '/proyek' },
};

export default function Page() {
  return (
    <Portfolio path="/proyek">
      <Projects />
    </Portfolio>
  );
}
