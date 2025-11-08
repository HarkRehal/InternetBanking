/**
 * todo.service.ts - Todo Data Service
 * 
 * Simpler service to demonstrate basic service concepts
 */

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdDate: Date;
  dueDate?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  
  private todos: Todo[] = [
    {
      id: 1,
      title: 'Learn Angular Components',
      description: 'Understand how to create and use Angular components',
      completed: true,
      priority: 'high',
      createdDate: new Date('2024-01-15'),
      dueDate: new Date('2024-01-20')
    },
    {
      id: 2,
      title: 'Master Angular Services',
      description: 'Learn dependency injection and service patterns',
      completed: false,
      priority: 'high',
      createdDate: new Date('2024-01-16'),
      dueDate: new Date('2024-01-25')
    },
    {
      id: 3,
      title: 'Explore Angular Router',
      description: 'Understand navigation and routing concepts',
      completed: false,
      priority: 'medium',
      createdDate: new Date('2024-01-17'),
      dueDate: new Date('2024-01-30')
    }
  ];
  
  private nextId = 4;
  
  getTodos(): Observable<Todo[]> {
    return of([...this.todos]).pipe(delay(300));
  }
  
  addTodo(todo: Omit<Todo, 'id' | 'createdDate'>): Observable<Todo> {
    const newTodo: Todo = {
      ...todo,
      id: this.nextId++,
      createdDate: new Date()
    };
    
    this.todos.push(newTodo);
    return of(newTodo).pipe(delay(200));
  }
  
  toggleTodo(id: number): Observable<Todo | null> {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
    return of(todo || null).pipe(delay(100));
  }
  
  deleteTodo(id: number): Observable<boolean> {
    const initialLength = this.todos.length;
    this.todos = this.todos.filter(t => t.id !== id);
    return of(this.todos.length < initialLength).pipe(delay(200));
  }
}