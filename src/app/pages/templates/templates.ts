import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './templates.html',
  styleUrl: './templates.css',
})
export class Templates {
  // Filters
  startDate = '07/04/2020';
  endDate = '07/04/2021';
  region = '';

  // Table data
  rows = [
    { id: 'T01', name: 'US-FDA-01', region: 'USA', by: 'CuneSoft Support', on: '01-01-1970' },
    { id: 'T02', name: 'US-FDA-02', region: 'USA', by: 'CuneSoft Support', on: '01-01-1970' },
    { id: 'T03', name: 'Europe-CESP-01', region: 'Europe', by: 'CuneSoft Support', on: '01-01-1970' },
  ];

  /* ---------- MODAL STATE ---------- */
  isCreateTemplateOpen = false;

  // Modal fields
  tplName = 'UK-MHRA-01';
  tplRegion = 'UK';

  // Folder animation
  isAnimating = false;

  openCreateTemplate() {
    this.isCreateTemplateOpen = true;
    this.isAnimating = false;
    setTimeout(() => (this.isAnimating = true), 50);
  }

  closeCreateTemplate() {
    this.isCreateTemplateOpen = false;
    this.isAnimating = false;
    setTimeout(() => (this.isAnimating = true), 50);
  }

  startStructureAnimation() {
    this.isAnimating = false;
    setTimeout(() => (this.isAnimating = true), 50);
  }

  saveTemplate() {
    this.closeCreateTemplate();
  }
}
