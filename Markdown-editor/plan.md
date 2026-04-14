# Plan: Markdown Editor

## Phase 1: Project Setup
1. Create Angular 21 project
2. Install dependencies: ngx-markdown, marked, mermaid, primeng
3. Configure angular.json for mermaid script
4. Setup app config with provideMarkdown, provideRouter
5. Add PrimeNG styles and GitHub markdown CSS

## Phase 2: Home Screen
1. Create MarkdownListComponent (standalone)
2. Display markdown documents in PrimeNG Table
3. Show title + 2-line preview per item
4. Add Edit button linking to editor route

## Phase 3: Editor Screen
1. Create EditorComponent (standalone)
2. Implement PrimeNG Splitter (50/50 layout)
3. Left panel: Textarea for editing
4. Right panel: ngx-markdown preview with emoji & mermaid
5. Implement synchronized scrolling
6. Add Save button → calls API

## Phase 4: Data Layer
1. Create MarkdownService
2. Implement CRUD operations
3. Mock JSON file storage for development
4. Create initial sample markdown.json

## Phase 5: Routing & Navigation
1. Configure routes: `/` (home), `/editor/:id` (edit), `/editor/new` (create)
2. Add navigation between components
