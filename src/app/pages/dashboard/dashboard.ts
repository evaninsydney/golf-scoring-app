import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedData } from '../shared/sharedData';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {


  constructor(public sharedData: SharedData) {
    sharedData.isSuperAdmin = true;
    sharedData.isAdmin = true;
    sharedData.isPowerUser = true;
  }

}
