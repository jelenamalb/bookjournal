import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MainPage = () => {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    review: "",
    readingMethod: "",
    rating: "",
    favouriteChar: "",
    newWords: "",
  });

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          console.error('No token found, please log in');
          return;
        }
        const response = await axios.get('http://localhost:5000/books', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setBooks(response.data);
      } catch (error) {
        console.error('Error fetching books:', error);
        setBooks([]);
      }
    };

    fetchBooks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newBook = {
      title: formData.title,
      author: formData.author,
      review: formData.review,
      readingMethod: formData.readingMethod,
      rating: formData.rating,
      favouriteChar: formData.favouriteChar,
      newWords: formData.newWords,
    };

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No token found, please log in');
        return;
      }
      const response = await axios.post('http://localhost:5000/books', newBook, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      setBooks([...books, response.data]);

      setFormData({
        title: "",
        author: "",
        review: "",
        readingMethod: "",
        rating: "",
        favouriteChar: "",
        newWords: "",
      });
    } catch (error) {
      console.error('Error submitting book:', error);
    }
  };

  const handleDelete = async (bookId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No token found, please log in');
        return;
      }
      await axios.delete(`http://localhost:5000/books/${bookId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setBooks(books.filter(book => book._id !== bookId));
    } catch (error) {
      console.error('Error deleting book:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '20px', fontFamily: 'Arial, sans-serif', position: 'absolute', top: '20px', left: '20px', width: '100%' }}>
      <h2 style={{ marginBottom: '20px' }}>Dodaj novu knjigu</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '10px', marginBottom: '40px' }}>
        <label htmlFor="title" style={{ textAlign: 'right' }}>Knjiga:</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          style={{ padding: '5px' }}
        />

        <label htmlFor="author" style={{ textAlign: 'right' }}>Autor/i:</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          required
          style={{ padding: '5px' }}
        />

        <label htmlFor="review" style={{ textAlign: 'right' }}>Recenzija:</label>
        <input
          type="text"
          name="review"
          value={formData.review}
          onChange={handleChange}
          required
          style={{ padding: '5px' }}
        />

        <label htmlFor="favouriteChar" style={{ textAlign: 'right' }}>Najdraži lik/ovi:</label>
        <input
          type="text"
          name="favouriteChar"
          value={formData.favouriteChar}
          onChange={handleChange}
          required
          style={{ padding: '5px' }}
        />

        <label htmlFor="newWords" style={{ textAlign: 'right' }}>Nove naučene riječi:</label>
        <input
          type="text"
          name="newWords"
          value={formData.newWords}
          onChange={handleChange}
          required
          style={{ padding: '5px' }}
        />

        <label style={{ textAlign: 'right' }}>Način čitanja knjige:</label>
        <div>
          {['audio', 'citanje'].map((method) => (
            <label key={method} style={{ marginRight: '10px' }}>
              <input
                type="radio"
                name="readingMethod"
                value={method}
                checked={formData.readingMethod === method}
                onChange={handleChange}
              />
              {method.charAt(0).toUpperCase() + method.slice(1)}
            </label>
          ))}
        </div>

        <label style={{ textAlign: 'right' }}>Ocjena knjige:</label>
        <div>
          {[1, 2, 3, 4, 5].map((rating) => (
            <label key={rating} style={{ marginRight: '10px' }}>
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={formData.rating === String(rating)}
                onChange={handleChange}
              />
              {rating}
            </label>
          ))}
        </div>

        <div style={{ gridColumn: '1 / 3', textAlign: 'center' }}>
          <button type="submit" style={{ padding: '10px 20px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px' }}>
            Dodaj Knjigu
          </button>
        </div>
      </form>

      <div style={{ width: '100%' }}>
        <h2 style={{ textAlign: 'center' }}>Moja Polica</h2>
        {Array.isArray(books) && books.map((book, index) => (
          <div key={index} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
            <h3>{book.title}</h3>
            <p><strong>Autor:</strong> {book.author}</p>
            <p><strong>Recenzija:</strong> {book.review}</p>
            <p><strong>Metoda čitanje:</strong> {book.readingMethod}</p>
            <p><strong>Ocjena:</strong> {book.rating}</p>
            <p><strong>Najdraži lik:</strong> {book.favouriteChar}</p>
            <p><strong>Nove naučene riječi:</strong> {book.newWords}</p>
            <button onClick={() => handleDelete(book._id)} style={{ padding: '5px 10px', background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '3px' }}>
              Izbriši
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainPage;
