import { Routes } from '@angular/router';
import {SampleComponent} from './1/sample.component';
import {LikePageComponent} from './2/like-page.component';

export const routes: Routes = [
  {path: '', component: SampleComponent},
  {path: 'like-page', component: LikePageComponent}
];
