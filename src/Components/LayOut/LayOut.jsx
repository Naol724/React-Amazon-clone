import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import classes from './LayOut.module.css';

function LayOut({ children }) {
  return (
    <div className={classes.layout}>
      <Header />
      <main className={classes.main} id="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default LayOut;
