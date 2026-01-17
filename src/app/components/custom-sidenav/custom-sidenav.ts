import { Component, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
interface MenuItem {
  path: string;
  icon: string;
  label: string;
}
@Component({
  selector: 'app-custom-sidenav',
  imports: [MatIconModule,RouterLink, RouterLinkActive],
  templateUrl: './custom-sidenav.html',
  styleUrl: './custom-sidenav.scss',
})
export class CustomSidenav {
  items = signal<MenuItem[]>([
    { path: '/home/category', icon: 'dashboard', label: 'Categorias' },
    { path: '/home/videos', icon: 'video_library', label: 'Videos' },
    { path: '/home/analytics', icon: 'bar_chart', label: 'Analytics' },
    { path: '/home/settings', icon: 'settings', label: 'Settings' },
  ]);

  collapsed = input.required<boolean>();
}
