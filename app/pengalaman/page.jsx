import Portfolio from '../Portfolio';
import Experience from '../Experience';

export const metadata = {
  title: 'Pengalaman | Dharma Mudita',
  alternates: { canonical: '/pengalaman' },
};

export default function Page() {
  return (
    <Portfolio path="/pengalaman">
      <Experience />
    </Portfolio>
  );
}
