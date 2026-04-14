import { Injectable } from '@angular/core';
import { MarkdownDocument } from '../models/markdown.model';

@Injectable({
  providedIn: 'root'
})
export class MarkdownService {
  private documents: MarkdownDocument[] = [];
  private readonly STORAGE_KEY = 'markdown_documents';
  private initialized = false;

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      this.documents = JSON.parse(stored);
    } else {
      this.fetchInitialData();
    }
    this.initialized = true;
  }

  private async fetchInitialData(): Promise<void> {
    try {
      const response = await fetch('/assets/data/markdown.json');
      this.documents = await response.json();
      this.saveToStorage();
    } catch {
      this.documents = [];
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.documents));
  }

  getAll(): MarkdownDocument[] {
    return this.documents.map(doc => ({
      ...doc,
      content: doc.content.substring(0, 100)
    }));
  }

  getById(id: string): MarkdownDocument | undefined {
    return this.documents.find(doc => doc.id === id);
  }

  save(document: MarkdownDocument): MarkdownDocument {
    const existingIndex = this.documents.findIndex(doc => doc.id === document.id);
    if (existingIndex >= 0) {
      document.updatedAt = new Date().toISOString();
      this.documents[existingIndex] = document;
    } else {
      document.id = this.generateId();
      document.createdAt = new Date().toISOString();
      document.updatedAt = document.createdAt;
      this.documents.push(document);
    }
    this.saveToStorage();
    return document;
  }

  create(): MarkdownDocument {
    return {
      id: '',
      title: 'Untitled',
      content: '# New Document\n\nStart writing here...',
      createdAt: '',
      updatedAt: ''
    };
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }
}
