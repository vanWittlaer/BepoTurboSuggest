# Turbo Search Suggests

Enhance your Shopware search experience by displaying categories, landing pages and products prominently in the search suggestions, making it easier for customers to find what they're looking for.

## What does this plugin do?

When customers use your shop's search function, they typically only see product suggestions. With **Turbo Search Suggests**, you can also show relevant **categories**, **landing pages** and hand-picked **products** at the top of the search dropdown.

### Example

Your customer types "shi" into the search bar:
- **Without this plugin**: Only shows product results
- **With this plugin**: Shows your "Shirts" category prominently at the top, followed by product suggestions

This helps customers navigate directly to the right category, landing page or product, improving their shopping experience and increasing conversion rates.

## Features

- Display categories in search suggestions
- Display landing pages in search suggestions
- Display selected products in search suggestions
- Optional display image for each target
- Fully translatable titles and teaser texts
- Use the page name as search term automatically, no manual search terms required
- Automatic prefix matching (suggestions appear while the customer is typing)
- Priority-based sorting (show most important results first)
- Sales channel specific configuration
- Search terms for all languages or for a specific one
- Active/inactive toggle for individual search terms
- Easy-to-use administration interface

## Installation

### Via Shopware Extension Store

1. Open your Shopware Administration
2. Navigate to **Extensions → My extensions**
3. Search for "Turbo Search Suggests"
4. Click **Install** and then **Activate**

### Via Shopware Administration (Manual Upload)

1. Download the plugin ZIP file
2. Open your Shopware Administration
3. Navigate to **Extensions → My extensions**
4. Click **Upload extension**
5. Select the downloaded ZIP file
6. Click **Install** and then **Activate**

### Via Composer

```bash
composer require bepo/turbo-suggest
bin/console plugin:refresh
bin/console plugin:install --activate BepoTurboSuggest
```

## How to Use

### 1. Access the Plugin

In your Shopware Administration, navigate to:
**Marketing → Turbo Search Suggests**

### 2. Create a Search Target

Click **"Add new target"** (only available in the system default language) and configure:

- **Title** (optional): Override the category, landing page or product name shown in suggestions
- **Teaser Text** (optional): Add a short description below the title
- **Display Image** (optional): Image shown next to the suggestion
- **Category, Landing Page OR Product**: Select exactly one of the three
- **Sales Channel**: Choose which sales channel this target applies to
- **Priority**: Higher numbers appear first in search results (e.g., 100 appears before 50)
- **Use page name as search term**: Also shows the target when customers type the beginning of the category, landing page or product name in their language. Enabled by default for new targets

### 3. Add Search Terms (optional)

If the page name is not enough, for example for synonyms, add your own search terms. After saving your target, scroll to the **"Search Terms"** section:

1. Click **"Add search term"**
2. Enter the search term (e.g., "shirts", "mens", "socks")
3. Select a language (optional): without a language, the term matches in all languages
4. Toggle **"Active"** on/off
5. Save

**Tip**: Use complete words as search terms (e.g., "shirts", "t-shirts") - the plugin automatically matches partial inputs like "sh", "shi", or "shirt" against them. Only add multiple terms for different word variations.

### 4. Language Support

Both the target (title and teaser text) and search terms support multiple languages:

- Use the **language switcher** in the top bar to add translations
- Leave the language of a search term empty to use it in all languages, or create separate terms per language
- Translations are automatically displayed based on the customer's selected language

## How Search Matching Works

A target is shown when one of its search terms **starts with** the customer's input. If **Use page name as search term** is enabled, the name of the category, landing page or product is treated like a search term too. An exact match counts as well, but gets no special treatment.

- The input "shi" finds the search terms "shirt" and "shirts"
- The input "shirts" does **not** find the search term "shirt", because the input is longer than the term

Only **active** search terms that have no language or match the customer's current language are considered, and only targets assigned to the current sales channel.

When multiple targets match, all of them are shown, sorted by **priority** (highest first).

## Examples

### Example 1: Category Suggestion

**Target Configuration:**
- Category: "Men's Clothing"
- Priority: 100
- Search Terms: "men", "mens", "herren" (German)

**Result**: When customers type "men", they see "Men's Clothing" at the top of suggestions.

### Example 2: Landing Page Promotion

**Target Configuration:**
- Landing Page: "Summer Sale 2025"
- Title: "☀️ Summer Sale"
- Teaser Text: "Up to 50% off on selected items"
- Priority: 200
- Search Terms: "summer", "sale", "sommer" (German)

**Result**: When customers type "sum", they see your prominent summer sale landing page with the custom title and teaser.

### Example 3: Multiple Categories

**Target 1:**
- Category: "Women's Shirts"
- Priority: 80
- Search Terms: "shirt"

**Target 2:**
- Category: "Men's Shirts"
- Priority: 70
- Search Terms: "shirt"

**Result**: When customers type "shirt", both categories appear, with "Women's Shirts" first (higher priority).

## Best Practices

1. **Use meaningful priorities**: Reserve high numbers (100+) for your most important categories or promotions
2. **Use complete words as search terms**: The plugin matches prefixes automatically, so "shirts" will match "sh", "shi", "shirt", etc. Only add separate terms for different word variations (e.g., "shirts" and "t-shirts")
3. **Keep teaser texts short**: One sentence is usually enough
4. **Test in multiple languages**: Make sure page names are translated and each language has appropriate search terms
5. **Use the active toggle**: Temporarily disable search terms for seasonal campaigns without deleting them

## Requirements

- Shopware 6.6.10 or higher (6.6.x), or Shopware 6.7.x

## Support

For questions, feature requests, or bug reports, please contact:
- Website: https://www.poensgen.de
- Support: https://www.poensgen.de/support

## License

This plugin is licensed under the MIT License. See LICENSE file for details.

## Credits

Developed by Benny Poensgen
Copyright (c) 2025 B. Poensgen IT-Dienstleistungen
