import { Component, OnInit, ViewChild } from '@angular/core';
import { ITodo, Itodores } from '../../models/todo';
import { Observable, of } from 'rxjs';
import { NgForm } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
isInEditMode : boolean = false
editTodo !: ITodo
@ViewChild('TodoFrom') TodoFrom !: NgForm
  constructor(private todoservice : TodoService,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.ontodopatch()
  }
  ontodosubmit(){if(this.TodoFrom.valid){
    let todoobj : ITodo = {
      ...this.TodoFrom.value,todoid : Date.now().toString()
    }
    this.TodoFrom.reset()
    this.todoservice.addtodos(todoobj).subscribe({
      next : data => this.snackbar.opensnackbar(data.msg),
      error : err => this.snackbar.opensnackbar(err.msg)
    })
  }
  }

  ontodopatch(){
    this.todoservice.edittodosub$.subscribe({
      next : data => {
        this.editTodo = data
        this.isInEditMode = true
        this.TodoFrom.form.patchValue(data)
      }
    })
  }
  onUpdate(){
    if(this.TodoFrom.valid){
      let Updatedobj : ITodo = {
        ...this.TodoFrom.value,todoid : this.editTodo.todoid
      }
      this.todoservice.onUpdatetodo(Updatedobj)
      .subscribe({
      next : data => {
        this.snackbar.opensnackbar(data.msg)
        this.TodoFrom.reset()
        this.isInEditMode = false
      }
      })
    }
  }


}
