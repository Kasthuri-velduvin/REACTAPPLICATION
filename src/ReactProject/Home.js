import React, { useEffect, useState } from 'react';
import './Style.css'


const Home = () => {
  const [nickname, setNickname] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('dreamcapsule_user'));
    if (user && user.nickname) {
      setNickname(user.nickname);
    }
  }, []);

  return (
    <body className="homeContainer">
      <h1>🌙 Dream Capsule</h1>

      <p>Welcome to your personal space for capturing dreams, thoughts, and memories.</p>

      {nickname ? (
        <h2>Hello, {nickname}! ✨</h2>
      ) : (
        <h2>Hello, Dreamer! ✨</h2>
      )}

      <p>This app helps you:</p>
      <ul>
        <li>📥 Write down your dreams and thoughts</li>
        <li>📆 Lock them until a future date</li>
        <li>🔓 Reveal them when the time is right</li>
        <li>🎨 Reflect on your emotions, clues, and vision</li>
      </ul>

      <p>Start by registering, then create your first dream capsule!</p>
      
    </body>
  );
};

export default Home;
