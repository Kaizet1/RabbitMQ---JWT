const Library = require('./Library');
const { BookFactory } = require('./BookFactory');
const { SearchByTitle, SearchByAuthor, SearchByCategory, BookSearch } = require('./SearchStrategy');
const Subscriber = require('./Subscriber');
const { ExtendedLoanBook, SpecialEditionBook } = require('./Decorator');

// Tạo thư viện Singleton
const library = new Library();

// Thêm sách vào thư viện
const book1 = BookFactory.createBook('paper', 'JavaScript for Beginners', 'John Doe', 'Programming', 300);
const book2 = BookFactory.createBook('ebook', 'Learn Node.js', 'Jane Smith', 'Programming', 5);
library.addBook(book1);
library.addBook(book2);

// Tạo người quan sát (Subscriber)
const subscriber1 = new Subscriber('Alice');
library.subscribe(subscriber1);

// Tạo chiến lược tìm kiếm
const searchByTitle = new SearchByTitle();
const bookSearch = new BookSearch(searchByTitle);

// Tìm kiếm sách theo tên
console.log(bookSearch.searchBooks(library.getBooks(), 'JavaScript'));

// Thực hiện các tính năng Decorator
const extendedBook = new ExtendedLoanBook(book1, 7);
console.log(extendedBook.getDetails());

const specialEditionBook = new SpecialEditionBook(book2, 'Deluxe Edition');
console.log(specialEditionBook.getDetails());

// Thông báo cho người quan sát khi có sách mới
library.notifySubscribers('New book added: Learn Node.js');
