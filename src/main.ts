import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { TableViewComponent } from './app/components/table-view/table-view';
import { DetailsViewComponent } from './app/components/details-view/details-view';


const routes: Routes = [
  { path: '', component: TableViewComponent },
  { path: 'details', component: DetailsViewComponent },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
}).catch(err => console.error(err));
