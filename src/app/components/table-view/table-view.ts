import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../services/data';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-table-view',
  standalone: true,
   imports: [CommonModule, FormsModule],
  templateUrl: './table-view.html',
  styleUrls: ['./table-view.scss']
})
export class TableViewComponent implements OnInit {
  data: any[] = [];
  headers: string[] = [];
  editingRow: number | null = null;
  backupRow: any = {};

  constructor(private dataService: DataService, private router: Router) {}

  ngOnInit() {
    this.dataService.getData().subscribe((res) => {
      this.data = res;
      if (res.length > 0) {
        this.headers = Object.keys(res[0]);
      }
    });
  }
  editing: { [rowIndex: number]: any } = {};
backup: { [rowIndex: number]: any } = {};

startEdit(rowIndex: number) {
  this.backup[rowIndex] = { ...this.data[rowIndex] }; // keep a copy
  this.editing[rowIndex] = true;
}

saveEdit(rowIndex: number) {
  delete this.editing[rowIndex];
  delete this.backup[rowIndex];
}

cancelEdit(rowIndex: number) {
  this.data[rowIndex] = { ...this.backup[rowIndex] }; // restore original
  delete this.editing[rowIndex];
  delete this.backup[rowIndex];
}


//   startEdit(rowIndex: number) {
//     this.editingRow = rowIndex;
//     this.backupRow = { ...this.data[rowIndex] };
//   }

//   saveEdit(rowIndex: number) {
//     this.editingRow = null;
//     this.backupRow = {};
//   }

//   cancelEdit() {
//     if (this.editingRow !== null) {
//       this.data[this.editingRow] = { ...this.backupRow };
//     }
//     this.editingRow = null;
//     this.backupRow = {};
//   }
//   cancelEdit(rowIndex: number) {
//   delete this.editing[rowIndex];
// }

  goToDetails(row: any) {
    this.router.navigate(['/details'], { state: { item: row } });
  }
}
