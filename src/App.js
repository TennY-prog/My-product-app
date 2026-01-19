import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Card } from 'react-bootstrap';

import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

const firstName = "John"; // Change or leave blank

function App() {
  return (
    <Container className="mt-4">
      <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Name />
          <Price />
          <Description />
          <Image />
        </Card.Body>
      </Card>
      <div className="mt-3">
        {firstName ? (
          <>
            <p>Hello, {firstName}</p>
            <img src="https://via.placeholder.com/100" alt="User" />
          </>
        ) : (
          <p>Hello, there!</p>
        )}
      </div>
    </Container>
  );
}

export default App;
