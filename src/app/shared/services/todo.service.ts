import { Injectable } from '@angular/core';
import { ITodo, Itodores } from '../models/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  edittodosub$ : Subject<ITodo> = new Subject<ITodo>()
TodoArr : Array<ITodo> = [
        {
            todoid: '1',
            title: "delectus aut autem facilis et officia qui",
            completed: false
        },
        {
            todoid: '2',
            title: "quis ut nam facilis et officia qui",
            completed: true
        },
        {
            todoid: '3',
            title: "fugiat veniam minus facilis et officia qui  ",
            completed: false
        },
        {
            todoid: '4',
            title: "et porro tempora facilis et officia qui",
            completed: true
        },
        {
            todoid: '5',
            title: "laboriosam mollitia et enim quasi adipisci quia provident illum",
            completed: false
        },
        {
            todoid: '6',
            title: "qui ullam ratione quibusdam voluptatem quia omnis",
            completed: true
        }
    ]
  constructor() { }

  fetchtodos(): Observable<ITodo[]> {
    return of(this.TodoArr)
  }
    addtodos(todo : ITodo) : Observable<Itodores>{
    this.TodoArr.push(todo)
    let res = {
      msg : `New Todo Item Is ${todo.todoid} Is Added successfully`,
      data : todo
    }
    return of(res)
  }

  onRemove(todoid : string):Observable<Itodores>{
    let getindex = this.TodoArr.findIndex(s => s.todoid === todoid)
    let removeid = this.TodoArr.splice(getindex,1)
    return of({
      msg : `The Todo Item Is Removed successfully !!`,
      data : removeid[0]
    })
  }

  onUpdatetodo(updatedobj : ITodo) : Observable<Itodores>{
     let getindex = this.TodoArr.findIndex(s => s.todoid === updatedobj.todoid)
     this.TodoArr[getindex] = updatedobj
     return of({
      msg  : `The Todo Is  ${updatedobj.todoid} Updated Successfully !!`,
      data : updatedobj
      
     })
    
  }
}
