/**
 * todo-list.component.ts - Simple Todo List Component
 */

import { Component, OnInit } from '@angular/core';
import { TodoService, Todo } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  
  todos: Todo[] = [];
  newTodoTitle = '';
  
  constructor(private todoService: TodoService) {}
  
  ngOnInit(): void {
    this.loadTodos();
  }
  
  loadTodos(): void {
    this.todoService.getTodos().subscribe(todos => {
      this.todos = todos;
    });
  }
  
  addTodo(): void {
    if (!this.newTodoTitle.trim()) return;
    
    const newTodo = {
      title: this.newTodoTitle,
      completed: false,
      priority: 'medium' as const
    };
    
    this.todoService.addTodo(newTodo).subscribe(todo => {
      this.todos.push(todo);
      this.newTodoTitle = '';
    });
  }
  
  toggleTodo(id: number): void {
    this.todoService.toggleTodo(id).subscribe(todo => {
      if (todo) {
        const index = this.todos.findIndex(t => t.id === id);
        if (index >= 0) {
          this.todos[index] = todo;
        }
      }
    });
  }
  
  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id).subscribe(success => {
      if (success) {
        this.todos = this.todos.filter(t => t.id !== id);
      }
    });
  }
  
  /**
   * TrackBy function for *ngFor performance optimization
   */
  trackByTodoId(index: number, todo: Todo): number {
    return todo.id;
  }
}