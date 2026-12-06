import React, { useEffect } from 'react';
import LayOut from '../../Components/LayOut/LayOut';
import Carousel from '../../Components/Carousel/Carousel';
import Category from '../../Components/Category/Category';
import Product from '../../Components/Product/Product';
import classes from './Landing.module.css';

function Landing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <LayOut>
      <section className={classes.hero_brand} aria-label="NEXORA welcome">
        <div className={classes.hero_brand_inner}>
          <p className={classes.eyebrow}>Modern commerce</p>
          <h1>NEXORA</h1>
          <p className={classes.tagline}>
            Premium shopping for electronics, fashion, and everyday essentials.
          </p>
        </div>
      </section>
      <Carousel />
      <Category />
      <Product />
    </LayOut>
  );
}

export default Landing;
