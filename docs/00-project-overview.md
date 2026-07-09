# PROJECT OVERVIEW

## Project

**Anabellecipes**

A very small web application for storing and reading recipes.

This project is intentionally minimal. Every implementation decision should favor simplicity over flexibility.

---

# Initial Persistence

This project intentionally starts without a backend.

All recipe data should be stored in memory using an in-memory repository.

The application architecture should make it easy to replace the repository with Supabase later.

Do not implement database code until explicitly requested.

# Goals

* Extremely small codebase.
* Easy to understand.
* Easy to maintain.
* Fast to implement.
* Minimal AI token usage.
* Minimal dependencies.
* Reuse components whenever possible.

---

# Users

There are approximately:

* 2 administrators
* 10 readers

Traffic is extremely low.

Performance optimizations are unnecessary.

Scalability is not a concern.

---

# Future Features

These features are intentionally postponed:

- Supabase
- Authentication
- Images
- Categories
- Tags
- Favorites
- Comments
- Ratings
- Ingredient search
- Sharing

Do not implement them until explicitly requested.

---

# Scope

The application only allows:

* listing recipes
* searching recipes by title
* reading recipe details
* creating recipes
* editing recipes
* deleting recipes

Nothing else.

---

# Recipe Model

A recipe contains only:

* id
* title
* description
* ingredients
* steps

Ingredients are stored as a list of strings.

Steps are stored as a list of strings.

No additional fields should be added unless explicitly requested.

---

# Out of Scope

Do NOT implement:

* images
* uploads
* categories
* tags
* ratings
* favorites
* comments
* nutritional information
* servings
* preparation time
* difficulty
* sharing
* collections
* notifications
* pagination
* infinite scrolling
* analytics
* dashboards
* settings pages
* user profiles
* registration
* authentication flows
* role management UI
* localization
* themes
* dark mode
* offline support
* caching
* drag & drop
* autosave

---

# UI

Only three screens exist:

1. Recipe List
2. Recipe Details
3. Create/Edit Recipe

No additional screens should be created.

---

# Design Principles

Always prefer:

* fewer files
* fewer components
* fewer abstractions
* fewer dependencies
* readable code
* reusable components
* simple layouts

Avoid premature optimization.

Avoid unnecessary architecture.

Avoid generic solutions for future features.

---

# Search

Only search by recipe title.

Case insensitive.

Partial matching is enough.

---

# Components

Reuse the same components whenever possible.

Examples:

* Button
* TextField
* RecipeCard
* SectionTitle

Avoid creating components that are only used once.

---

# State Management

Keep state as local as possible.

Do not introduce complex state management libraries unless explicitly requested.

---

# Styling

Keep styling simple.

Use a warm orange color palette.

Prefer spacing and typography over decorative effects.

Avoid animations except basic button feedback.

---

# Code Guidelines

Code should prioritize readability over cleverness.

Prefer explicit code.

Avoid unnecessary abstractions.

Avoid over-engineering.

Implement only what is required today.

---

# AI Agent Instructions

When implementing this project:

* choose the simplest working solution
* do not anticipate future requirements
* do not add optional features
* do not create helper classes unless they clearly reduce duplication
* do not introduce design patterns unless explicitly requested
* do not generate placeholder functionality
* reuse existing code before creating new code
* minimize file count whenever reasonable
* minimize total lines of code
* keep implementations straightforward and predictable

When in doubt, choose the option that produces less code while remaining readable and maintainable.
