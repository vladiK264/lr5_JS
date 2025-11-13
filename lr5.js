class Project07 {
  constructor(title, author, deadline) {
    this.title = title;
    this.author = author;
    this.deadline = new Date(deadline);
    this.tasks = [];
    this.isSubmitted = false;
  }

  addTask(taskName, hoursRequired) {
    this.tasks.push({ taskName, hoursRequired, completed: false });
  }

  markTaskCompleted(taskName) {
    const task = this.tasks.find(t => t.taskName === taskName);
    if (task) task.completed = true;
  }

  submitProject() {
    if (this.tasks.every(t => t.completed)) {
      this.isSubmitted = true;
      console.log(`✅ Проект "${this.title}" отправлен.`);
    } else {
      console.log(`⚠️ Не все задачи завершены. Отправка невозможна.`);
    }
  }

  getSummary() {
    return {
      title: this.title,
      author: this.author,
      deadline: this.deadline.toLocaleDateString(),
      totalTasks: this.tasks.length,
      completedTasks: this.tasks.filter(t => t.completed).length,
      status: this.isSubmitted ? "Отправлен" : "В работе"
    };
  }
}


const myProject = new Project07("Автоматизация расписания", "Владислав", "2025-12-01");

myProject.addTask("Сбор требований", 5);
myProject.addTask("Разработка интерфейса", 8);
myProject.markTaskCompleted("Сбор требований");

console.log(myProject.getSummary());

myProject.submitProject();
myProject.markTaskCompleted("Разработка интерфейса");
myProject.submitProject(); 