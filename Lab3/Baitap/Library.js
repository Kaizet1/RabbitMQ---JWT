class Library {
    constructor() {
      if (Library.instance) {
        return Library.instance;
      }
      this.books = [];
      this.subscribers = [];
      Library.instance = this;
    }
  
    addBook(book) {
      this.books.push(book);
    }
  
    getBooks() {
      return this.books;
    }
  
    subscribe(observer) {
      this.subscribers.push(observer);
    }
  
    notifySubscribers(message) {
      this.subscribers.forEach(subscriber => subscriber.update(message));
    }
  }
  
  module.exports = Library;
  