import {Component, inject, Input, OnDestroy, OnInit} from '@angular/core';
import {FormControl} from '@angular/forms';
import {DummyApiService} from './dummy-api.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'like-counter',
  template: `
    <button (click)="onClick()">👍</button>
    <span>{{ control.value }}</span>
  `,
  imports: [
    NgIf
  ]
})
export class LikeCounterComponent implements OnInit, OnDestroy {
  @Input() control!: FormControl<any>;

  constructor(private api: DummyApiService) {
  }

  ngOnInit(): void {
    this.api.getLikes().subscribe(count => this.control.setValue(count));
  }

  onClick(): void {
    this.control.setValue(this.control.value + 1);
    this.api.upvote().subscribe();
  }

  ngOnDestroy() {
    this.control.reset();
  }
}
