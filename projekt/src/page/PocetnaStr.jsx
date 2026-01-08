import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Link, Routes, useNavigate } from 'react-router-dom';


function PocetnaStr() {
  const [date, setDate] = useState(new Date());
  const [greeting, setGreeting] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const timerID = setInterval(() => tick(), 1000);
    return () => clearInterval(timerID);
  }, []);

  const tick = () => {
    const hours = new Date().getHours();
    let newGreeting;

    if (hours >= 5 && hours < 12) {
      newGreeting = 'Dobro jutro';
    } else if (hours >= 12 && hours < 18) {
      newGreeting = 'Dobar dan';
    } else {
      newGreeting = 'Dobro večer';
    }

    setDate(new Date());
    setGreeting(newGreeting);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{greeting}</h1>
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => navigate('/signin')} style={buttonStyle}>Sign In</button>
        <button onClick={() => navigate('/signup')} style={buttonStyle}>Sign Up</button>
      </div>
    </div>
  );
}

const buttonStyle = {
  marginRight: '10px',
  padding: '10px 20px',
  backgroundColor: '#4CAF50',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  transition: 'background-color 0.3s',
};

export default PocetnaStr;
