import React, { Component } from 'react';
import Header from './components/Header';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Testimonials from  './components/Testimonials';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import resumeData from './resumeData';
class App extends Component {
  componentDidMount() {
    for (const src of ['/js/plugins.js', '/js/main.js']) {
      if (document.querySelector(`script[src="${src}"]`)) continue;

      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onerror = () => console.error(`Failed to load theme script: ${src}`);
      document.head.appendChild(script);
    }
  }

  render() {
    return (
      <div className="App">
        <Header resumeData={resumeData}/>
        <About resumeData={resumeData}/>
        <Resume resumeData={resumeData}/>
        <Portfolio resumeData={resumeData}/>
        {/* <Testimonials resumeData={resumeData}/> */}
        <ContactUs resumeData={resumeData}/>
        <Footer resumeData={resumeData}/>
      </div>
    );
  }
}

export default App;