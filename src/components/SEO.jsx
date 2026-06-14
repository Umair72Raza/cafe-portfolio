import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords }) => {
  const defaultTitle = 'The Daily Grind | Shoreditch Café, London';
  const defaultDescription = 'Proper coffee, baked fresh, served with heart in the heart of Shoreditch, London. Visit The Daily Grind for specialty coffee, homemade pastries, and a warm community vibe.';
  const defaultKeywords = 'specialty coffee, shoreditch cafe, london coffee shop, pastries, brunch, local business';

  return (
    <Helmet>
      <title>{title ? `${title} | The Daily Grind` : defaultTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title ? `${title} | The Daily Grind` : defaultTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:url" content={window.location.href} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title ? `${title} | The Daily Grind` : defaultTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
    </Helmet>
  );
};

export default SEO;
