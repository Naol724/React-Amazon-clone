import React from 'react';
import Classes from './Category.module.css';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

function CategoryCard({ data }) {
  return (
    <article className={Classes.category}>
      <Link to={`/category/${data.name}`} aria-label={`Shop ${data.title}`}>
        <div className={Classes.category_media}>
          <img src={data.imgLink} alt={data.title} loading="lazy" />
        </div>
        <div className={Classes.category_body}>
          <h2>{data.title}</h2>
          {data.description && <p className={Classes.category_desc}>{data.description}</p>}
          <span className={Classes.shop_now}>
            Shop now <FiArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

export default CategoryCard;
