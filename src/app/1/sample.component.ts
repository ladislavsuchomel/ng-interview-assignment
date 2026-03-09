import {Component} from '@angular/core';
import {TableComponent} from './table.component';
import {
  NeuralNetworkAInterface,
  NeuralNetworkBInterface,
  NeuralNetworkCInterface,
  NeuralNetworkDInterface,
  NeuralNetworkEInterface,
} from './neural-network.interfaces';

@Component({
  selector: 'app-sample-component',
  imports: [TableComponent],
  template: `
    <app-table-component [data]="dataA" [headers]="{paramA: 'Param A', paramB: 'param B', paramC: 'param C', paramD: 'param D'}"></app-table-component>
    <app-table-component [data]="dataB" [headers]="{paramE: 'Param E', paramF: 'param F', paramH: 'param H', paramG: 'param G'}"></app-table-component>
    <app-table-component [data]="dataC"></app-table-component>
    <app-table-component [data]="dataD"></app-table-component>
    <app-table-component [data]="dataE"></app-table-component>
  `
})
export class SampleComponent {

  dataA: NeuralNetworkAInterface[] = [
    {paramA: 1, paramB: 2, paramC: 3, paramD: 4},
    {paramA: 5, paramB: 6, paramC: 7, paramD: 8},
    {paramA: 9, paramB: 10, paramC: 11, paramD: 12},
  ];

  dataB: NeuralNetworkBInterface[] = [
    {paramE: 4, paramF: 128, paramG: 32, paramH: 16},
    {paramE: 8, paramF: 256, paramG: 64, paramH: 32},
    {paramE: 12, paramF: 512, paramG: 128, paramH: 64},
  ];

  dataC: NeuralNetworkCInterface[] = [
    {paramI: 100, paramJ: 16, paramK: 3, paramL: 1},
    {paramI: 200, paramJ: 32, paramK: 5, paramL: 2},
    {paramI: 300, paramJ: 64, paramK: 7, paramL: 3},
  ];

  dataD: NeuralNetworkDInterface[] = [
    {paramM: 1, paramN: 2, paramO: 512, paramP: 3},
    {paramM: 4, paramN: 5, paramO: 256, paramP: 6},
    {paramM: 7, paramN: 8, paramO: 128, paramP: 9},
  ];

  dataE: NeuralNetworkEInterface[] = [
    {paramQ: 784, paramR: 10, paramS: 64, paramT: 128, WeightA: 5},
    {paramQ: 512, paramR: 5, paramS: 32, paramT: 64, WeightA: 3},
    {paramQ: 256, paramR: 2, paramS: 16, paramT: 32, WeightA: 8},
  ];
}
