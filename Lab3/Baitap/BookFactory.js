class Book {
    constructor(title, author, category) {
      this.title = title;
      this.author = author;
      this.category = category;
    }
  
    getDetails() {
      return `${this.title} by ${this.author}, Category: ${this.category}`;
    }
  }
  
  class PaperBook extends Book {
    constructor(title, author, category, pages) {
      super(title, author, category);
      this.pages = pages;
    }
  
    getDetails() {
      return `${super.getDetails()}, Pages: ${this.pages}`;
    }
  }
  
  class EBook extends Book {
    constructor(title, author, category, fileSize) {
      super(title, author, category);
      this.fileSize = fileSize;
    }
  
    getDetails() {
      return `${super.getDetails()}, File size: ${this.fileSize}MB`;
    }
  }
  
  class AudioBook extends Book {
    constructor(title, author, category, duration) {
      super(title, author, category);
      this.duration = duration;
    }
  
    getDetails() {
      return `${super.getDetails()}, Duration: ${this.duration} hours`;
    }
  }
  
  class BookFactory {
    static createBook(type, title, author, category, extra) {
      switch (type) {
        case 'paper':
          return new PaperBook(title, author, category, extra);
        case 'ebook':
          return new EBook(title, author, category, extra);
        case 'audiobook':
          return new AudioBook(title, author, category, extra);
        default:
          throw new Error('Unknown book type');
      }
    }
  }
  
  module.exports = { BookFactory, PaperBook, EBook, AudioBook };
  