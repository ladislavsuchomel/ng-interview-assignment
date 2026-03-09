import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {delay} from 'rxjs/operators';

@Injectable({providedIn: 'root'})
export class DummyApiService {

  getLikes(): Observable<number> {
    return of(42).pipe(delay(500));
  }

  upvote(): Observable<number> {
    return of(43).pipe(delay(500));
  }
}
