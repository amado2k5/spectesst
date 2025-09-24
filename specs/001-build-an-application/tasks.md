# Tasks: Photo Album Organizer

**Input**: Design documents from `/Users/ahmedabdelaal/specproject1/timelineThis/specs/001-build-an-application/`
**Prerequisites**: plan.md (required)

## Execution Flow (main)
```
1. Load plan.md from feature directory
   → Extract: tech stack, libraries, structure
2. Generate tasks by category:
   → Setup: project init, dependencies, linting
   → Tests: integration tests, UI tests
   → Core: models, services, drag-and-drop, pagination
   → Integration: DB connection, metadata handling
   → Polish: unit tests, performance, docs
3. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → Tests before implementation (TDD)
4. Number tasks sequentially (T001, T002...)
5. Generate dependency graph
6. Create parallel execution examples
7. Validate task completeness
```

## Phase 3.1: Setup
- [X] T001 Create Vite project structure in `src/`
- [X] T002 Initialize JavaScript project with Vite and minimal dependencies
- [X] T003 [P] Configure linting and formatting tools (ESLint, Prettier)

## Phase 3.2: Tests First (TDD)
- [X] T004 [P] Integration test: album creation and grouping by date in `tests/integration/album_grouping.test.js`
- [X] T005 [P] Integration test: drag-and-drop album reordering in `tests/integration/album_reorder.test.js`
- [X] T006 [P] Integration test: photo tile grid preview in `tests/integration/photo_grid.test.js`
- [X] T007 [P] Integration test: pagination for large albums in `tests/integration/album_pagination.test.js`
- [X] T008 [P] Integration test: prompt for missing photo metadata in `tests/integration/photo_metadata_prompt.test.js`

## Phase 3.3: Core Implementation
- [X] T009 [P] Album model in `src/models/album.js`
- [X] T010 [P] Photo model in `src/models/photo.js`
- [X] T011 Album service for grouping and merging by date in `src/services/albumService.js`
- [X] T012 Drag-and-drop UI for album reordering in `src/components/AlbumDragDrop.js`
- [X] T013 Tile grid UI for photo preview in `src/components/PhotoGrid.js`
- [X] T014 Pagination logic for large albums in `src/components/AlbumPagination.js`
- [X] T015 Metadata prompt UI in `src/components/PhotoMetadataPrompt.js`

## Phase 3.4: Integration
- [X] T016 SQLite DB connection and schema setup in `src/db/sqlite.js`
- [X] T017 Metadata handling logic in `src/services/metadataService.js`

## Phase 3.5: Polish
- [X] T018 [P] Unit tests for models and services in `tests/unit/`
- [X] T019 [P] Performance test for album loading in `tests/performance/album_loading.test.js`
- [X] T020 [P] Documentation and usage guide in `docs/`

## Parallel Execution Examples
- T003, T004, T005, T006, T007, T008, T009, T010 can run in parallel
- T018, T019, T020 can run in parallel

## Dependency Notes
- Setup tasks (T001-T003) must be completed before any implementation
- Integration tests (T004-T008) must be written and fail before core implementation (TDD)
- Models (T009-T010) before services (T011, T017)
- Services before UI components (T012-T015)
- DB setup (T016) before metadata logic (T017)
- Polish tasks (T018-T020) after all implementation

---
