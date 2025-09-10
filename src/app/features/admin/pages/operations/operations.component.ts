import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DocumentApproveComponent } from "../document-approve/document-approve.component";

@Component({
  selector: 'app-operations',
  imports: [RouterModule, DocumentApproveComponent],
  templateUrl: './operations.component.html',
  styleUrl: './operations.component.css'
})
export class OperationsComponent {

}
