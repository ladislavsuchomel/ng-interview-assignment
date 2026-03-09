import {Component, Input} from '@angular/core';
import {KeyValuePipe} from '@angular/common';

@Component({
  selector: 'app-table-component',
  templateUrl: './table.component.html',
  imports: [
    KeyValuePipe
  ]
})
export class TableComponent<T extends Record<string, any>> {
  @Input() data: T[] = [];
  @Input() headers!: Record<keyof T, string>;
}
