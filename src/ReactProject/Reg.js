import React, { useState } from 'react';

const Reg = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    nickname: '',
    dob: '',
    favoriteColor: '',
    favoriteAnimal: '',
    favoritePerson: '',
    dreamClue: '',
    visionBoard: '',
    password: '',
    confirmPassword: '',
  });

  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if any field is empty
    for (let key in formData) {
      if (!formData[key]) {
        alert('Please fill in all fields.');
        return;
      }
    }

    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    // Save to localStorage
    //const userData = { ...formData };
    //delete userData.confirmPassword; // No need to store this
    //localStorage.setItem('dreamcapsule_user', JSON.stringify(userData));

    setSuccess(`Welcome, ${formData.nickname}! Registration successful.`);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Dream Capsule - Register</h2>

      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="nickname"
          placeholder="Nickname"
          value={formData.nickname}
          onChange={handleChange}
        /><br />

        <input
          type="date"
          name="dob"
          placeholder="Date of Birth"
          value={formData.dob}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="favoriteColor"
          placeholder="Favorite Color"
          value={formData.favoriteColor}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="favoriteAnimal"
          placeholder="Favorite Animal"
          value={formData.favoriteAnimal}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="favoritePerson"
          placeholder="Favorite Person"
          value={formData.favoritePerson}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="dreamClue"
          placeholder="Dream Life Clue"
          value={formData.dreamClue}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="visionBoard"
          placeholder="Vision Board"
          value={formData.visionBoard}
          onChange={handleChange}
        /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        /><br />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
        /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Reg;
