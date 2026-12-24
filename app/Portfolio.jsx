import { ViewTransition } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import Dialogs from './Dialogs';
import Interactions from './Interactions';

export default function Portfolio({ children, path = '/' }) {
  return (
    <>
      <Navigation path={path} />
      <ViewTransition name="portfolio">
        <div className={path !== '/' ? 'route-page' : 'home-page'}>
          <main id="page-start">{children}</main>
          <Footer />
        </div>
      </ViewTransition>
      <Dialogs />
      <Interactions />
    </>
  );
}
