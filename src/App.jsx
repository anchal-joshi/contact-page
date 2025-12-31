import React from 'react'
import "./App.css"
import NavigationBar from './components/Navigation/NavigationBar';
import ContactHeader from './components/HeroSection/ContactHeader';
import ContactForm from './components/ContactForm/ContactForm';
const App = () => {
  return (
    <>
      <NavigationBar/>
      <main className='main_container'>
        <ContactHeader/>
        <ContactForm/>
      </main>
    </>
  );
};

export default App