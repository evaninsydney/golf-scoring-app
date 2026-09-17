import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class NavigationComponent {
  navItems = [
    { label: 'Player Dashboard', route: '/player-dashboard' },
    { label: 'Reports', route: '/reports' },
    { label: 'User Management', route: '/user-management' },
    { label: 'Course Management', route: '/course-management/add' },
    { label: 'Competition Dashboard', route: '/competition-dashboard' }
  ];
}
