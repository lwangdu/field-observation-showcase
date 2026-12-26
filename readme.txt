=== Field Observation Showcase ===
Contributors: lobsangw
Tags: inaturalist, observations, biodiversity, maps, block
Requires at least: 6.5
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 0.2.13
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Display cached nature observations in WordPress with block editor support, observation cards, filters, stats, pagination, and a map view.

== Description ==

Field Observation Showcase displays iNaturalist observations on WordPress sites. It provides dynamic blocks for an observation grid and a compact observation map.

This plugin is an independent WordPress plugin that displays publicly available observation data from iNaturalist. It is not affiliated with, endorsed by, or sponsored by iNaturalist.

Features include:

* Dynamic iNaturalist Observations block.
* Dynamic iNaturalist Observations Map block.
* Per-block color setting: keep the plugin colors or match the active theme.
* Source options for iNaturalist project slug, project ID, place ID, or user/account login.
* Observation cards with photo, common name, scientific name, observation date, observer, and quality grade.
* Filters for all observations, birds, mammals, reptiles, amphibians, plants, insects, and fungi.
* Stats cards for observations shown on the current page and all-time source totals.
* Pagination for larger projects.
* Cached iNaturalist API requests using WordPress transients.
* Map view with reserve boundary and recent observation thumbnails.
* Optional setting for opening iNaturalist links in a new tab.
* Admin cache clearing.
* Admin-only CSV export for all observations from the configured source.

= Third-party services =

This plugin connects to third-party services to display observation and map data. These requests happen when a visitor views a page containing one of the plugin blocks, when an editor previews the block in the editor, when an administrator uses the CSV export, or when WordPress runs the plugin cache warmer.

* iNaturalist API and observation media: The plugin sends the configured iNaturalist source values, such as project slug, project ID, place ID, user ID/login, page number, per-page count, and selected taxon filter, to the public iNaturalist API. It uses these requests to retrieve observations, source statistics, project data, place data, place boundary geometry, and observation photo URLs. Front-end pages may load observation images from the image URLs returned by iNaturalist, including iNaturalist/Open Data storage URLs. No WordPress user account data is intentionally sent by the plugin. iNaturalist API documentation: https://api.inaturalist.org/v1/docs/ Terms: https://www.inaturalist.org/terms Privacy policy: https://www.inaturalist.org/privacy
* Esri ArcGIS World Topographic Map tiles: The map block loads terrain/topographic map tiles from Esri ArcGIS Online when a visitor or editor views the map block. Browser requests to Esri include normal web request data such as IP address, user agent, referring page, and requested map tile coordinates. Esri terms: https://www.esri.com/en-us/legal/terms/full-master-agreement Privacy statement: https://www.esri.com/en-us/privacy/overview

= Bundled third-party libraries =

This plugin bundles Leaflet 1.9.4 for the interactive map. Leaflet is licensed under the BSD 2-Clause License. The license is included at assets/vendor/leaflet/LICENSE. Leaflet project: https://leafletjs.com/

== Installation ==

1. Upload the plugin folder to the /wp-content/plugins/ directory, or install it through the WordPress Plugins screen.
2. Activate the plugin through the Plugins screen in WordPress.
3. Go to Settings > Field Observation Showcase to configure default source settings.
4. Add the iNaturalist Observations block or iNaturalist Observations Map block to a page.

The plugin creates draft starter iNaturalist Observations and Map of Observations pages on activation if those pages do not already exist. Review and publish those pages when ready.

== Frequently Asked Questions ==

= How do I match my theme's colors? =

1. Edit the page and select the iNaturalist Observations or iNaturalist Observations Map block.
2. In the settings sidebar, select the Block tab and expand Appearance.
3. Under Colors, choose Match theme to use colors from the active theme's palette. Choose Plugin defaults to keep or restore the original palette.
4. Preview the result, then save or update the page.

This setting applies only to the selected block. Existing blocks keep their original colors unless changed. Map tiles and observation pin colors do not change.

= How do I change the statistics card colors? =

1. Select the iNaturalist Observations block. These controls are not available on the map block.
2. In the Block sidebar, expand Statistics colors. It is a separate panel from Appearance.
3. Choose a color for Showing on this page background, All-time source background, Stats headings and labels, or Stats numbers and project link.
4. Check that the text is easy to read against both backgrounds, then save or update the page.

Custom statistics colors override the selected color mode only for the controls you change. Use Clear on a picker to return that color to Plugin defaults or Match theme, whichever is selected under Appearance > Colors.

= Does this plugin require an iNaturalist API key? =

No. It uses public iNaturalist API endpoints.

= Does this plugin store observation data permanently? =

The plugin caches API responses in WordPress transients to reduce page-load time and API pressure. The cache can be cleared from the plugin settings page.

== Screenshots ==

1. Observation grid with filters, stats, cards, and pagination.
2. Observation map with reserve boundary, pins, and recent observation thumbnails.

== Changelog ==

= 0.2.13 =
* Added editor color controls for the two observation statistics card backgrounds, headings and labels, and numbers and project link. Clearing a custom color restores the selected block color mode.
* Fixed a WordPress coding standards issue in the statistics card markup.
* Made the observation statistics and recent mapped observations named groups for assistive technology.
* Improved contrast for the enabled Previous arrow in the Recent Observations carousel when using Plugin defaults.

= 0.2.12 =
* Added Plugin defaults and Match theme color options to both blocks. Existing colors remain the default, and map tiles and pins are unchanged.
* Fixed the Recent Observations carousel arrows in the block editor without changing the front-end carousel behavior.

= 0.2.11 =
* Linked the full-project button to the canonical iNaturalist project page when a project slug is configured.
* Declared compatibility with WordPress 7.2 after testing the observation grid, filters, pagination, map, Interactivity API behavior, and iframe editor previews.
* Refreshed cached source statistics so project-link changes appear immediately.

= 0.2.10 =
* Limited remote response sizes and pagination input to reduce resource-exhaustion risk.
* Normalized cache keys to the request parameters used by each endpoint.
* Kept observation filters available when a request returns no results or an error.
* Added accessible names and visible keyboard focus for the map and recent-observations rail.
* Added reduced-motion support for carousel scrolling and interface transitions.

= 0.2.9 =
* Added Reptiles and Amphibians observation filters.
* Declared compatibility with WordPress 7.1.

= 0.2.8 =
* Renamed the plugin to Field Observation Showcase and updated the plugin slug to avoid trademark concerns.
* Kept compatibility aliases for previously saved block names.

= 0.2.7 =
* Renamed the plugin for WordPress.org review clarity.
* Updated plugin slug, text domain, and third-party service disclosure for iNaturalist and Esri ArcGIS Online.

= 0.2.6 =
* Stream admin CSV exports for large iNaturalist datasets and avoid HTML error output in CSV files.
* Removed legacy shortcode support so the plugin is block-only.
* Cleaned unused code and plugin-check warnings before submission.

= 0.2.5 =
* Added an admin-only CSV export button that exports all observations from the configured source.

= 0.2.4 =
* Cached the resolved cache-warmer source list and narrowed source discovery to posts containing plugin blocks.

= 0.2.3 =
* Added stale cache fallback and short-lived API error caching for better cold-cache resilience.
* Warm caches for sources found in saved blocks instead of only the settings default.
* Track cache keys so cache clearing works with persistent object caches.
* Removed hardcoded reserve source defaults and added block metadata, JavaScript translations, prefixed Leaflet handles, and uninstall cleanup.

= 0.2.2 =
* Removed the hardcoded demo-project boundary override so all project boundaries use the generic iNaturalist lookup path.
* Added background cache warming and transient locks to reduce cold-cache API pressure.
* Increased map marker loading for closer parity with iNaturalist map views.

= 0.2.1 =
* Added observation map block.
* Added reserve boundary display and terrain map tiles.
* Added recent observations carousel with WordPress Interactivity API enhancements.
* Added pagination prefetch/loading state with the WordPress Interactivity API.
* Bundled Leaflet locally and documented third-party services.
* Starter pages are created as drafts for review before publishing.

= 0.1.1 =
* Added cached iNaturalist observation block, filters, stats, pagination, and admin settings.
