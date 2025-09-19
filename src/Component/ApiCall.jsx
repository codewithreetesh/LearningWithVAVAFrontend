import React, { useEffect, useState } from 'react';
import axios from 'axios';

const HelloComponent = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:7454')
      .then(res => setMessage(res.data))
      .catch(err => console.error(err));
  }, []);

  return <h1>{message}</h1>;
};

export default HelloComponent;
