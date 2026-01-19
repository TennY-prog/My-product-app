import React from 'react';
import Product from './product';
import { Image as BootstrapImage } from 'react-bootstrap';

function Image() {
  return <BootstrapImage src={Product.image} fluid rounded />;
}

export default Image;
