class BookDecorator {
    constructor(book) {
        this.book = book;
    }

    getDetails() {
        return this.book.getDetails();
    }
}

class ExtendedLoanBook extends BookDecorator {
    constructor(book, extraDays) {
        super(book);
        this.extraDays = extraDays;
    }

    getDetails() {
        return `${super.getDetails()}, Loan extended by ${this.extraDays} days`;
    }
}

class SpecialEditionBook extends BookDecorator {
    constructor(book, edition) {
        super(book);
        this.edition = edition;
    }

    getDetails() {
        return `${super.getDetails()}, Special Edition: ${this.edition}`;
    }
}

module.exports = { BookDecorator, ExtendedLoanBook, SpecialEditionBook };
