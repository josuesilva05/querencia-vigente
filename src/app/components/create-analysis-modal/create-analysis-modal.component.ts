import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faXmark, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-create-analysis-modal',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatIconModule, FaIconComponent],
  templateUrl: './create-analysis-modal.component.html',
  styleUrl: './create-analysis-modal.component.css'
})
export class CreateAnalysisModalComponent {
  faXmark = faXmark;
  faMagnifyingGlass = faMagnifyingGlass;
  currentStep = signal(1);

  constructor(public dialogRef: MatDialogRef<CreateAnalysisModalComponent>) {}

  close() {
    this.dialogRef.close();
  }
}
