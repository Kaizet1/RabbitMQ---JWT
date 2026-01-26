// Observer (Thành viên trong nhóm)
class Observer {
    update() {
      throw new Error('Method update() must be implemented');
    }
  }
  
  // Subject (Công việc)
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
  
  // ConcreteSubject (Công việc cụ thể)
  class Task extends Subject {
    constructor(name, status) {
      super();
      this.name = name;
      this.status = status;
    }
  
    getStatus() {
      return this.status;
    }
  
    setStatus(status) {
      this.status = status;
      this.notify();
    }
  }
  
  // ConcreteObserver (Thành viên nhóm cụ thể)
  class TeamMember extends Observer {
    constructor(name, task) {
      super();
      this.name = name;
      this.task = task;
      task.register(this);
    }
  
    update() {
      console.log(`${this.name} nhận thông báo: Tình trạng công việc '${this.task.name}' đã thay đổi thành '${this.task.getStatus()}'.`);
    }
  }
  
  // Test Task
  const task1 = new Task('Phát triển tính năng A', 'Đang xử lý');
  const member1 = new TeamMember('Thành viên 1', task1);
  const member2 = new TeamMember('Thành viên 2', task1);
  
  // Thay đổi tình trạng công việc và thông báo cho các thành viên
  task1.setStatus('Hoàn thành');
  task1.setStatus('Bị hoãn');
  