import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { MarkdownDocument } from '../../models/markdown.model';
import { MarkdownService } from '../../services/markdown.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  documents: MarkdownDocument[] = [];

  constructor(
    private markdownService: MarkdownService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDocuments();
  }

  loadDocuments(): void {
    this.documents = this.markdownService.getAll();
  }

  editDocument(id: string): void {
    this.router.navigate(['/editor', id]);
  }

  createNew(): void {
    this.router.navigate(['/editor', 'new']);
  }

  getPreview(content: string): string {
    return content.substring(0, 100) + (content.length > 100 ? '...' : '');
  }
}
