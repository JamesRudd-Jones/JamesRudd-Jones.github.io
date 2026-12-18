// src/App.js
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// import Talks from './components/Talks';

const Home = lazy(() => import('./components/Home'));
const Publications = lazy(() => import('./components/Publications'));
const Packages = lazy(() => import('./components/Packages'));
const Projects = lazy(() => import('./components/Projects'));
const Writings = lazy(() => import('./components/Writings'));
const Musics = lazy(() => import('./components/Musics'));

const ProjectPageWindChime1 = lazy(() => import('./assets/projects/wind_chime_1/project_page-wind_chime_1'));  // TODO can I make this better to import?
const ProjectPageInternationalOneMetre1 = lazy(() => import('./assets/projects/iom_1/project_page-iom_1'));

const WritingPageDubstepLack = lazy(() => import('./assets/writings/dubstep_lack/writing_page-dubstep_lack'));
const WritingPagePolachekDesire = lazy(() => import('./assets/writings/polachek_desire/writing_page-polachek_desire'));
const WritingPageChurchDorian = lazy(() => import('./assets/writings/church_dorian/writing_page-church_dorian'));

const MusicPageWhatsGoodPiano = lazy(() => import('./assets/music/whats_good_piano/music_page-whats_good_piano')); 

const importAll = (r) => r.keys().map(r);

const backgroundImages = importAll(require.context('./assets/images/background_images', false, /\.(png|jpe?g|svg|JPG)$/));

// The production build (optimise-build.mjs) saves a smaller '-small.avif' copy of each background
// for phones. In development the images are still the original .jpg files, so nothing changes.
const getBackgroundUrl = (url, isMobile) => (isMobile ? url.replace(/\.avif$/, '-small.avif') : url);

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const MaxWidthPage = "1800px"; // Set the maximum width for the page
  const CornerRadius = "6px"; // Shared by the navbar and the content box so that their corners line up
  // Laid out like a garden bed (the content) with a path (the picture) down each side. The bed is the golden
  // ratio squared (2.618) times as wide as one path, so the content is 56.7% of the page and each side 21.7%
  const GoldenRatio = (1 + Math.sqrt(5)) / 2;
  const GoldenPercent = `${(100 / (1 + 2 / GoldenRatio ** 2)).toFixed(2)}%`;
  // On small tablets that is too narrow for the navbar links, so stay near 620px (at most 77%) until it fits
  const ContentWidth = isMobile ? "100%" : `max(${GoldenPercent}, min(77%, 620px))`;
  // The fixed navbar is sized from the window, not the page, so cap it at the content's widest size
  const navbarMaxWidth = isMobile ? "100%" : `calc(${MaxWidthPage} * ${parseFloat(GoldenPercent) / 100})`;
  // const [currentBg, setCurrentBg] = useState(backgroundImages[0]);
  // Chosen once on load, so rotating or resizing does not trigger a second download
  const [currentBg] = useState(() =>
    getBackgroundUrl(backgroundImages[Math.floor(Math.random() * backgroundImages.length)], isMobile)
  );

  useEffect(() => {
    // const randomIndex = Math.floor(Math.random() * backgroundImages.length);
    // setCurrentBg(backgroundImages[randomIndex]);

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const styles = {
    backgroundFill: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(240, 240, 240, 1.0)', 
      alignItems: 'center',
    },  
    navbarContainer: {
      // fontFamily: 'Garamond, sans-serif',
      fontFamily: 'Helvetica',
      // fontFamily: 'EB Garamond',
      fontSize: '13px',
      position: 'fixed', // Make the navbar fixed to the top
      top: '0px', 
      left: '50%',
      transform: 'translateX(-50%)',
      width: ContentWidth,
      maxWidth: navbarMaxWidth,
      zIndex: 2, // Ensure it's above other content

      transition: 'all 0.4s ease-in-out',
    },  
    container: {
      // fontFamily: 'Garamond, sans-serif',
      fontFamily: 'Helvetica',
      // fontFamily: 'EB Garamond',
      // fontWeight: "italic",
      lineHeight: "1.4",
      // fontWeight: "10",
      fontSize: '14px',
      color: '#111',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minHeight: '100vh', 
      maxWidth: MaxWidthPage,
      position: 'relative',
      margin: '0 auto', 
      backgroundImage: `url(${currentBg})`, 
      backgroundSize: '100% auto',
    },
    overlay: {
      position: 'relative',
      // marginTop: '30px',
      marginTop: isMobile ? '0px' : '30px',
      width: ContentWidth,
      minHeight: "100vh",  // Ensures the translucent overlay covers entire page even if content is too short
      zIndex: 0,
      transition: 'all 0.4s ease-in-out',
    },
    // The overlay's colour is painted by a panel that sticks to the top of the window, so its rounded corners
    // stay lined up with the navbar's instead of scrolling away and leaving square edges behind it. The track
    // cuts the panel off at the end of the page, which is where the rounded bottom corners come into view
    overlayBackgroundTrack: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      overflow: 'clip', // Not 'hidden', as that would stop the panel from sticking
      borderRadius: `0 0 ${CornerRadius} ${CornerRadius}`,
    },
    overlayBackgroundSticky: {
      position: 'sticky',
      top: 0,
      height: 0, // Takes up no room, so it can stay stuck right to the end of the page
    },
    overlayBackground: {
      height: '200vh', // Taller than any window, the track trims off the excess
      // backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backgroundColor: 'rgba(245, 250, 245, 0.92)',
      borderRadius: `${CornerRadius} ${CornerRadius} 0 0`,
    },
    contentWrapper: {
      position: 'relative', 
      zIndex: 1, // Ensure content is above the background and overlay
      display: 'flex',
      left: '50%', 
      transform: 'translateX(-50%)', 
      flexDirection: 'column', 
      paddingTop: '50px',
      paddingBottom: '50px', // adds some bottom padding if we remove the minheight feature from the overlay
      width: "90%"
    },
  };

  return (
    <Router>
      <div style={styles.backgroundFill}></div>
      <div style={styles.navbarContainer}>
        <Navbar cornerRadius={CornerRadius} />
      </div>
      <div style={styles.container}>
        <div style={styles.overlay}>
          <div style={styles.overlayBackgroundTrack}>
            <div style={styles.overlayBackgroundSticky}>
              <div style={styles.overlayBackground}></div>
            </div>
          </div>
          <div style={styles.contentWrapper}>
            <Suspense fallback={<div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} /> 
                <Route path="/publications" element={<Publications />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/projects" element={<Projects />} />
                {/* <Route path="/talks" element={<Talks />} /> */}
                <Route path="/writings" element={<Writings />} />
                <Route path="/musics" element={<Musics />} />

                {/* project page links below for Link routing */}
                <Route path="/wind_chime_1" element={<ProjectPageWindChime1 />} />
                <Route path="/iom_1" element={<ProjectPageInternationalOneMetre1 />} />

                {/* writing page links below for Link routing */}
                <Route path="/dubstep_lack" element={<WritingPageDubstepLack />} />
                <Route path="/polachek_desire" element={<WritingPagePolachekDesire />} />
                <Route path="/church_dorian" element={<WritingPageChurchDorian />} />

                {/* music page links below for Link routing */}
                <Route path="/whats_good_piano" element={<MusicPageWhatsGoodPiano />} />

              </Routes>
            </Suspense>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;