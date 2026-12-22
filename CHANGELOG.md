# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-12-22

### Added
- Option "Use page name as search term": targets are also found by the beginning of their category, landing page or product name in the customer's language, without maintaining search terms. Enabled by default for new targets, disabled for existing ones

### Changed
- The language of a search term is now optional. Search terms without a language match in all languages
- Updated READMEs and plugin descriptions to the current behavior
- The plugin now declares its dependency on `shopware/storefront`
- Image styles of the suggestions moved from the template to SCSS (classes `bepo-turbo-suggest-image` and `bepo-turbo-suggest-image-media`)
- Migrated service configuration to YAML and resolved all `shopware-cli extension validate` findings

### Fixed
- Save button of a search target no longer stays on the checkmark after saving
- Changes made right after creating a search target, without reloading the page, are now saved
- Dialog for new search terms now shows the title "Add search term"
- Saving a duplicate search term for the same language now shows a clear message

## [0.1.3] - 2026-12-22

### Changed
- Replace plugin icon with the new corporate style

## [0.1.2] - 2026-01-27

### Fixed
- "Show all results" link now visible when both turbo targets and products exist

## [0.1.1] - 2025-11-02

### Fixed
- **Product version field**: Added Required flag to ReferenceVersionField to ensure product_version_id is automatically populated when saving product references from Admin

## [0.1.0] - 2025-11-01

### Added
- Product pages as third search target type
- Product selector in Admin detail form with mutual exclusivity handling
- Product association loading in SearchTargetLoader
- Product URL generation in storefront search suggest template
- Database migration to add product_id column with foreign key constraint
- English and German translations for product-related fields

### Changed
- Updated all field descriptions to include "products" alongside categories and landing pages
- Enhanced mutual exclusivity logic to support three target types (category, landing page, product)
- Updated help texts to reflect three-way mutual exclusivity
- Category selector now displays full breadcrumb path (e.g., "Home / Clothing / T-Shirts")
- Product selector now displays product number instead of product name

### Fixed
- Updated unit tests to match current implementation with product associations

## [0.0.12] - 2025-10-30

### Fixed
- Create a plugin media folder Turbo Suggest Targets and load new media into this folder

## [0.0.11] - 2025-10-28

### Fixed
- Changed details (app favicon, error handling) as requested by Shopware QA

## [0.0.10] - 2025-10-26

### Fixed
- Reverted to sw-text-field for teaserText for better compatibility with Shopware 6.6.0+

## [0.0.9] - 2025-10-26

### Changed
- Replaced CmsPage references with LandingPageEntity for correct entity handling
- Updated all PHP entity classes, definitions, and templates to use landing_page instead of cms_page
- Renamed database column from cms_page_id to landing_page_id
- Updated admin component translations and labels for consistency

## [0.0.8] - 2025-10-23

### Changed
- Removed exact match logic in favor of priority-based sorting for all prefix matches

## [0.0.7] - 2025-10-21

### Fixed
- With multiple matches only one target was shown

## [0.0.6] - 2025-10-21

### Fixed
- Limit search terms to sales channels

## [0.0.5] - 2025-10-20

### Fixed
- v-model for teaserText

## [0.0.4] - 2025-10-20

### Added
- Optional display image for search targets

### Fixed
- Creation of search targets now only possible in system default language

## [0.0.3] - 2025-10-14

### Fixed
- **MariaDB compatibility**: Removed foreign key constraints for category and cms_page tables due to versioning issues
- Added indexes for category_id and cms_page_id to maintain query performance
- Merged all migrations into single migration file for clean fresh installations

## [0.0.1] - 2025-10-13

### Added
- Initial plugin release
- Core functionality: Display categories and landing pages in search suggestions
- Two-tier search matching (exact match and prefix match)
- Translatable title and teaser text fields
- Language-specific search terms
- Sales channel specific configuration
- Priority-based sorting
- Active/inactive toggle for search terms
- Admin UI for managing search targets and terms
- Language switcher support in Admin
- Storefront template for displaying search suggestions
- Database migrations for entity structure
- Comprehensive README documentation (English and German)
- MIT License file
- .gitignore file for plugin development
- Complete unit test suite for SearchTargetLoader and SuggestPageLoadedSubscriber
- Smart search logic with automatic prefix matching
- Shortest term length prioritization
- Support for both Shopware 6.6 and 6.7
- Fully translatable Admin interface (English and German)
- Bootstrap-based storefront styling
