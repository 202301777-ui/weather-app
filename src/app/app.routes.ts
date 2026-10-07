import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LocationsComponent } from './components/locations/locations.component';
import { MapComponent } from './components/map/map.component';


export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
  { path: 'location', component: LocationsComponent, title: 'Location' },
  { path: 'map', component: MapComponent, title: 'Map' },
  { path: '**', redirectTo: 'dashboard' }
];
