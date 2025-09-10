import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-main-page',
  imports: [CommonModule, RouterModule,FooterComponent],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.css'
})
export class MainPage {
    user_data!:any
    constructor(private store:Store<any>){}
    ngOnInit(): void {
      this.store.select('user').subscribe((data)=>
      {
        this.user_data=data.user_role
      })
      
      
    }
  

}
