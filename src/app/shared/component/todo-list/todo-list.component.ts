import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ITodo } from '../../models/todo';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
 TodoArr !: Array<ITodo>
  constructor(private todoservice : TodoService,
    private snackbar : SnackbarService,
    private matDialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.todoservice.fetchtodos()
    .subscribe({
      next : data => this.TodoArr = data
    })
  }
  onremovetodo(todoid : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose =true
    config.data = `Are You Sure ? You Want To Remove This Id ${todoid}`
    let matref = this.matDialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.todoservice.onRemove(todoid)
        .subscribe({
          next : res => {
            this.snackbar.opensnackbar(res.msg)
          },
          error : err => {
            this.snackbar.opensnackbar(err.msg)
          }
        })
      }
    })
  }

  onEdit(todo : ITodo){
    this.todoservice.edittodosub$.next(todo)
  }

  trackByfunc(index : number, todo : ITodo){
    return todo.todoid
  }

}
