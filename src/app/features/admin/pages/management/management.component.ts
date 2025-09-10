import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NGODashboardComponent } from "../../../ngos/pages/dashboard/dashboard.component";
import { NgosComponent } from "../ngos/ngos.component";

@Component({
  selector: 'app-management',
  imports: [RouterModule],
  templateUrl: './management.component.html',
  styleUrl: './management.component.css'
})
export class ManagementComponent {

}
