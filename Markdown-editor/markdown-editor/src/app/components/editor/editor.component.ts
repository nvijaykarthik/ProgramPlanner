import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SplitterModule } from 'primeng/splitter';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { MarkdownService } from 'ngx-markdown';
import { MarkdownDocument } from '../../models/markdown.model';
import { MarkdownService as AppMarkdownService } from '../../services/markdown.service';

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SplitterModule,
    ButtonModule,
    InputTextModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.scss'
})
export class EditorComponent implements OnInit, AfterViewInit {
  @ViewChild('editorTextarea') editorTextarea!: ElementRef<HTMLTextAreaElement>;
  @ViewChild('previewContainer') previewContainer!: ElementRef<HTMLDivElement>;

  document: MarkdownDocument = {
    id: '',
    title: '',
    content: '',
    createdAt: '',
    updatedAt: ''
  };

  renderedMarkdown: string = '';
  
  private isScrolling = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appMarkdownService: AppMarkdownService,
    private markdownService: MarkdownService,
    private cdr: ChangeDetectorRef,
    private primengMessageService: MessageService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id === 'new') {
      this.document = this.appMarkdownService.create();
      this.renderMarkdown();
    } else if (id) {
      const existing = this.appMarkdownService.getById(id);
      if (existing) {
        this.document = { ...existing };
        this.renderMarkdown();
      } else {
        this.router.navigate(['/']);
      }
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.editorTextarea?.nativeElement) {
        this.editorTextarea.nativeElement.addEventListener('scroll', this.onEditorScroll.bind(this));
      }
    }, 0);
  }

  onContentChange(): void {
    this.renderMarkdown();
  }

  private async renderMarkdown(): Promise<void> {
    if (this.document.content) {
      const html = await this.markdownService.parse(this.document.content, {
        mermaid: true,
        disableSanitizer: true
      });
      this.renderedMarkdown = html;
      
      setTimeout(() => {
        this.renderMermaid();
        this.cdr.detectChanges();
      }, 100);
    } else {
      this.renderedMarkdown = '';
    }
  }

  private renderMermaid(): void {
    if (typeof (window as any).mermaid !== 'undefined') {
      const mermaid = (window as any).mermaid;
      const mermaidElements = this.previewContainer?.nativeElement?.querySelectorAll('.mermaid');
      if (mermaidElements && mermaidElements.length > 0) {
        mermaid.run({ nodes: Array.from(mermaidElements) });
      }
    }
  }

  private onEditorScroll(event: Event): void {
    if (this.isScrolling) return;
    
    const textarea = event.target as HTMLTextAreaElement;
    const scrollPercentage = textarea.scrollTop / (textarea.scrollHeight - textarea.clientHeight);
    
    if (this.previewContainer?.nativeElement) {
      this.isScrolling = true;
      const preview = this.previewContainer.nativeElement;
      preview.scrollTop = scrollPercentage * (preview.scrollHeight - preview.clientHeight);
      setTimeout(() => this.isScrolling = false, 50);
    }
  }

  save(): void {
    this.appMarkdownService.save(this.document);
    this.primengMessageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Document saved successfully!'
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
