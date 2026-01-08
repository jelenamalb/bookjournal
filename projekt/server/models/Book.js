import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  review: { type: String, required: true },
  readingMethod: { type: String, required: true },
  rating: { type: String, required: true },
  favouriteChar: { type: String, required: true },
  newWords: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Add user ID reference
});

const Book = mongoose.model('Book', bookSchema);

export default Book;
