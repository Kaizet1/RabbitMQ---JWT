// Observer (Nhà đầu tư)
class Observer {
    update() {
        throw new Error('Method update() must be implemented');
    }
}

// Subject (Cổ phiếu)
class Subject {
    constructor() {
        this.observers = [];
    }

    register(observer) {
        this.observers.push(observer);
    }

    remove(observer) {
        this.observers = this.observers.filter(o => o !== observer);
    }

    notify() {
        this.observers.forEach(observer => observer.update());
    }
}

// ConcreteSubject (Cổ phiếu cụ thể)
class Stock extends Subject {
    constructor(symbol, price) {
        super();
        this.symbol = symbol;
        this.price = price;
    }

    getPrice() {
        return this.price;
    }

    setPrice(price) {
        this.price = price;
        this.notify();
    }
}

// ConcreteObserver (Nhà đầu tư cụ thể)
class Investor extends Observer {
    constructor(name, stock) {
        super();
        this.name = name;
        this.stock = stock;
        stock.register(this);
    }

    update() {
        console.log(`${this.name} nhận thông báo: Giá cổ phiếu ${this.stock.symbol} đã thay đổi thành ${this.stock.getPrice()}.`);
    }
}

// Test Cổ phiếu
const appleStock = new Stock('AAPL', 150);
const investor1 = new Investor('Nhà đầu tư 1', appleStock);
const investor2 = new Investor('Nhà đầu tư 2', appleStock);

// Thay đổi giá cổ phiếu và thông báo cho các nhà đầu tư
appleStock.setPrice(155);
appleStock.setPrice(160);
