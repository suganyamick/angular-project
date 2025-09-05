import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-details-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details-view.html',
  styleUrls: ['./details-view.scss']
})
export class DetailsViewComponent {
  item: any;

  constructor(private location: Location, private router: Router) {
    const nav = history.state;
    this.item = nav?.item || {};
  }

  goBack() {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      this.router.navigate(['/']); // fallback to table view
    }
  }
}
