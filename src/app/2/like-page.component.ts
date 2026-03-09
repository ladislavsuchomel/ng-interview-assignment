import {Component, OnInit} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {LikeCounterComponent} from './like-counter.component';

@Component({
  selector: 'like-page',
  template: `<h1>Welcome to like counter</h1><like-counter [control]="likes"></like-counter>`,
  imports: [LikeCounterComponent, ReactiveFormsModule],
})
export class LikePageComponent implements OnInit {
  likes!: FormControl;

  ngOnInit() {
    this.likes = new FormControl<number>(0, {nonNullable: true})
  }
}
