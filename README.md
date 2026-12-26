# Field Observation Showcase

Field Observation Showcase displays observations from an iNaturalist project on WordPress using cached API requests and an intuitive Gutenberg block editor interface. Designed for organizations that manage iNaturalist projects, the plugin makes it easy to showcase project observations on their own website.

The plugin retrieves observations from the iNaturalist API, caches responses using WordPress Transients to improve performance and reduce API requests, and renders a customizable Gutenberg block featuring observation cards, project statistics, filters, and pagination. With a simple block-based interface, you can add dynamic iNaturalist observation displays anywhere on your site.

This plugin is an independent WordPress plugin that displays publicly available observation data from iNaturalist. It is not affiliated with, endorsed by, or sponsored by iNaturalist.

## Features

- Dynamic `iNaturalist Observations` block.
- Dynamic `iNaturalist Observations Map` block.
- Per-block color setting: keep the plugin colors or match the active theme.
- iNaturalist source options for project slug, project ID fallback, place ID, or user/account login.
- Observation cards with photo, common name, scientific name, observation date, observer, and quality grade.
- Filters for all observations, birds, mammals, reptiles, amphibians, plants, insects, and fungi.
- Stats cards for observations shown on the current page and all-time source totals.
- Pagination for larger projects, with 100 observations per page by default.
- Optional setting for opening iNaturalist links in a new tab.
- Admin cache clearing for refreshing stale iNaturalist data.
- Cached iNaturalist API requests to reduce page-load and API pressure.
- Bounded pagination and remote response sizes to reduce resource-exhaustion risk.

## Usage

1. Activate the plugin in WordPress.
2. Open or create an `iNaturalist Observations` page.
3. Add the `iNaturalist Observations` block.
4. Use the WordPress page title and a normal paragraph block for the page heading and intro text.
5. Configure the iNaturalist source in the block sidebar:
   - `Project slug` for an iNaturalist project slug.
   - `Project ID fallback` when a numeric project ID is needed.
   - `Place ID` for reserve boundary-based feeds.
   - `User ID or login` for account-based feeds.
   - `Observations per page` for pagination size.
   - `Open iNaturalist links in a new tab` for per-block link behavior.

The plugin creates draft starter `iNaturalist Observations` and `Map of Observations` pages on activation if they do not already exist. Review and publish those pages when ready.

## Block Colors

### Match the active theme

1. Edit the page and select the **iNaturalist Observations** or **iNaturalist Observations Map** block.
2. In the settings sidebar, select the **Block** tab and expand **Appearance**.
3. Under **Colors**, choose **Match theme** to use colors from the active theme's palette. Choose **Plugin defaults** to keep or restore the original palette.
4. Preview the result, then save or update the page.

The setting applies only to the selected block. Existing blocks keep their original colors unless changed. Map tiles and observation pin colors stay the same in both modes.

### Customize the statistics cards

1. Select the **iNaturalist Observations** block. These controls aren't available on the map block.
2. In the **Block** sidebar, expand **Statistics colors**. It's a separate panel from **Appearance**.
3. Use the picker for the part you want to change: **Showing on this page background**, **All-time source background**, **Stats headings and labels**, or **Stats numbers and project link**.
4. Check that the text is easy to read against both backgrounds, then save or update the page.

Custom statistics colors override the selected color mode only for the controls you change. Use **Clear** on a picker to return that color to **Plugin defaults** or **Match theme**, whichever is selected under **Appearance → Colors**.

## Map Page

Use the `iNaturalist Observations Map` block to show a compact map of recent georeferenced observations with a small recent-observations photo strip underneath.

The starter pages inherit the source configured in Settings > Field Observation Showcase, so the same plugin can be used across different reserves.

## Third-party Services

This plugin connects to third-party services to display observation and map data.

- iNaturalist API and observation media: sends configured source values such as project slug, project ID, place ID, user ID/login, page number, per-page count, and selected taxon filter to retrieve observations, stats, project data, place data, place boundary geometry, and observation photo URLs. Front-end pages may load observation images from the image URLs returned by iNaturalist, including iNaturalist/Open Data storage URLs. No WordPress user account data is intentionally sent by the plugin. API documentation: <https://api.inaturalist.org/v1/docs/>. Terms: <https://www.inaturalist.org/terms>. Privacy policy: <https://www.inaturalist.org/privacy>.
- Esri ArcGIS World Topographic Map tiles: the map view loads terrain/topographic map tiles from Esri ArcGIS. Browser requests to Esri include normal web request data such as IP address and user agent. Terms: <https://www.esri.com/en-us/legal/terms/full-master-agreement>. Privacy statement: <https://www.esri.com/en-us/privacy/overview>.

## Bundled Libraries

- Leaflet 1.9.4 is bundled locally in `assets/vendor/leaflet/` for the interactive map. Leaflet is licensed under the BSD 2-Clause License. The license is included at `assets/vendor/leaflet/LICENSE`.

## Settings

Global defaults are available under:

`Settings > Field Observation Showcase`

These defaults are used by blocks unless page-specific block settings override them. New installs start without a reserve source, so each site can be configured for its own reserve.

Use `Clear iNaturalist cache` on the settings page when source settings change or when cached observations need to refresh immediately.

## Accessibility

The rendered blocks use semantic sections, labeled filter and pagination navigation, accessible names and visible keyboard focus for the map and recent-observations rail, informative image alt text, and screen-reader text for external iNaturalist links that open in a new tab. Interface transitions and carousel scrolling also respect reduced-motion preferences.

Latest local check:

```sh
/Users/lwangdu/.npm-global/bin/pa11y http://localhost:8896/inaturalist-observations/
```

Result: no issues found.

## Development Checks

Install development dependencies:

```sh
composer install
```

Run PHP syntax checks:

```sh
composer lint:php
```

Run JavaScript syntax check:

```sh
composer lint:js
```

Run automated WordPress Coding Standards checks with the `WordPress-Core` ruleset:

```sh
composer phpcs
```

## Changelog

### 0.2.13

- Added editor color controls for the two observation statistics card backgrounds, headings and labels, and numbers and project link. Clearing a custom color restores the selected block color mode.
- Fixed a WordPress coding standards issue in the statistics card markup.
- Made the observation statistics and recent mapped observations named groups for assistive technology.
- Improved contrast for the enabled Previous arrow in the Recent Observations carousel when using Plugin defaults.

### 0.2.12

- Added Plugin defaults and Match theme color options to both blocks. Existing colors remain the default, and map tiles and pins are unchanged.
- Fixed the Recent Observations carousel arrows in the block editor without changing the front-end carousel behavior.

### 0.2.11

- Linked the full-project button to the canonical iNaturalist project page when a project slug is configured.
- Declared compatibility with WordPress 7.2 after testing the observation grid, filters, pagination, map, Interactivity API behavior, and iframe editor previews.
- Refreshed cached source statistics so project-link changes appear immediately.

### 0.2.10

- Limited remote response sizes and pagination input to reduce resource-exhaustion risk.
- Normalized cache keys to the request parameters used by each endpoint.
- Kept observation filters available when a request returns no results or an error.
- Added accessible names and visible keyboard focus for the map and recent-observations rail.
- Added reduced-motion support for carousel scrolling and interface transitions.

See [`readme.txt`](readme.txt) for the complete release history.
