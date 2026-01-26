class SearchStrategy {
    search(books, query) {
      throw new Error('Method search() must be implemented');
    }
  }
  
  class SearchByTitle extends SearchStrategy {
    search(books, query) {
      return books.filter(book => book.title.toLowerCase().includes(query.toLowerCase()));
    }
  }
  
  class SearchByAuthor extends SearchStrategy {
    search(books, query) {
      return books.filter(book => book.author.toLowerCase().includes(query.toLowerCase()));
    }
  }
  
  class SearchByCategory extends SearchStrategy {
    search(books, query) {
      return books.filter(book => book.category.toLowerCase().includes(query.toLowerCase()));
    }
  }
  
  class BookSearch {
    constructor(strategy) {
      this.strategy = strategy;
    }
  
    setStrategy(strategy) {
      this.strategy = strategy;
    }
  
    searchBooks(books, query) {
      return this.strategy.search(books, query);
    }
  }
  
  module.exports = { SearchStrategy, SearchByTitle, SearchByAuthor, SearchByCategory, BookSearch };
  