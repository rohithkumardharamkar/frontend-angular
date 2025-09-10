import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DonorsComponent } from "../donors/donors.component";

@Component({
  selector: 'app-campaign-donors',
  imports: [RouterModule, DonorsComponent],
  templateUrl: './campaign-donors.component.html',
  styleUrl: './campaign-donors.component.css'
})
export class CampaignDonorsComponent {

}
