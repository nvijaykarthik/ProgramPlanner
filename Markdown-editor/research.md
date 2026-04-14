# Research: Markdown Editor with Angular 21

## Technology Stack Research

### 1. ngx-markdown (v21.1.0)
- **Purpose**: Angular library for markdown parsing
- **Dependencies**: Marked v17, Prism.js, Emoji-Toolkit, KaTeX, Mermaid, Clipboard.js
- **Installation**: `npm install ngx-markdown marked@^17.0.0 --save`
- **Features**:
  - `[data]` binding for inline markdown content
  - `[disableSanitizer]="true"` for rendering HTML safely
  - Built-in emoji support with `[emoji]="true"`
  - Built-in mermaid support with `[mermaid]="true"`

### 2. Mermaid Integration
- **Installation**: `npm install mermaid@^11.0.0 --save`
- **Configuration**: Add `node_modules/mermaid/dist/mermaid.min.js` to angular.json scripts
- **Usage**: Use `[mermaidOptions]` for global configuration
- **Code blocks**: Wrap mermaid diagrams in ```mermaid blocks

### 3. PrimeNG Splitter Component
- **Import**: `import { SplitterModule } from 'primeng/splitter';`
- **Usage**: `<p-splitter>` with nested `<ng-template #panel>`
- **Features**: Resizable panels, horizontal layout

### 4. Synchronized Scrolling
- Track scroll position of editor textarea
- Calculate percentage-based scroll
- Apply same percentage to preview container

## Architecture Decisions

### Standalone Components (Angular 21 Style)
- Use standalone components with `bootstrapApplication`
- Use `provideMarkdown()` function for ngx-markdown configuration

### Data Storage
- JSON file for markdown documents storage
- Service layer to handle operations

### Project Structure
```
src/
├── app/
│   ├── components/
│   │   ├── home/
│   │   ├── editor/
│   ├── services/
│   │   └── markdown.service.ts
│   └── app.routes.ts
├── assets/
│   └── data/
│       └── markdown.json
```
