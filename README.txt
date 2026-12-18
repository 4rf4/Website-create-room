CREATE ROOM (formerly Whimsy) — HOBBY DISCOVERY & CREATIVE COMMUNITY
Version 3.0

FILES
- index.html: website structure and page sections
- style.css: bright pink/blue visual design, responsive layout and animations
- app.js: hobby catalogue, project guides, interactions and local data storage

HOW TO RUN
1. Extract the ZIP folder.
2. Open index.html in a modern browser (Chrome, Edge or Firefox).
3. Internet connection is recommended for Google Fonts and the Unsplash images used on the home page. The core hobby catalogue and tools work without those external assets.

WHAT'S INCLUDED
- Home page with hobby discovery pathways and featured hobbies.
- Searchable, filterable hobby library with 26 detailed hobby entries.
- Hobby detail pages with overview, starting materials, approximate cost and time, techniques, first project, common beginner mistakes, FAQs and learning suggestions.
- Hobby finder quiz, random hobby picker, mood/category discovery, sorting and hobby comparison.
- Learning roadmaps with lesson completion tracking and XP.
- Project library with project steps, materials, levels, time estimates and personal project planner/tracker.
- Community gallery, likes, comments, sample creator profiles and local follow controls.
- Daily and themed creative challenges, XP, levels and achievement badges.
- Creative tools: random project ideas, colour palette generator, writing prompts and moodboard builder.
- Personal space: saved hobbies, journal, supplies inventory, activity timeline and progress dashboard.
- Responsive navigation, search shortcut (/), animated page transitions and hover interactions.

SAVING & LIMITATIONS
Personal progress, saved hobbies, project lists, community demo posts, comments, moodboards, journal entries and supplies are stored in this browser using localStorage. They do not sync to another device or another person's browser.
The community profiles and feed are demo/local prototype features. Real public accounts, shared uploads, cross-device sync, notifications, moderation, secure image storage and live leaderboards require a backend, database, authentication and moderation system. Whimsy does not claim those server-side services are live.
External tutorial links open searches on third-party sites; they are not hosted by Whimsy.

CUSTOMIZATION
Edit HOBBIES and PROJECTS near the top of app.js to add or update hobby and project content. Change the CSS variables at the top of style.css to adjust the palette.


VERSION 4 PHOTO + BRAND UPDATE
- Added the user's AR floral logo as a transparent local brand asset in the header, footer and selected brand moments.
- Replaced hobby, project, category and learning-path emoji placeholders with real photographic images loaded from Unsplash image URLs.
- Expanded hobby detail pages into practical field guides with starter kits, technique practice, a seven-day beginner plan, troubleshooting and external learning/inspiration links.
- Internet access is required for remote Unsplash photographs and Google Fonts; the logo asset is bundled locally.

PHOTO SOURCES
Remote hobby and project photographs are loaded from Unsplash image CDN URLs. Images are not bundled in the ZIP; an internet connection is required to display them. The supplied AR logo is included locally in assets/.


VERSION 5 — ORIGINAL AR MARK + CREATIVE EXPANSION
- Header and footer now use the exact AR monogram image supplied by the user (original PNG preserved, including its black background and white glow).
- Expanded the hobby library by 12 new hobbies, each with a practical starter guide and its own photo mapping.
- Expanded the project library by 15 guided projects.
- Added an interactive Project Remix Lab: choose a creative direction, time budget and mood to receive a project plus a suggested creative twist.
- Added smoother page entrances, staggered card reveals, image zoom, refined hover/press feedback and reduced-motion accessibility support.
- Remote Unsplash photos still require an internet connection.


VERSION 6 — FULL-PAGE GUIDES, TUTORIALS, INTEREST QUIZ, ANIMATED MENUS
New files: upgrade.js and upgrade.css (layered on app.js; every v5 feature is kept).
- Hobby and project modals are replaced by full-window pages with breadcrumbs, a sticky section navigator, a back link that restores scroll position, and shareable #hobby/Name and #project/Name URLs.
- Hobby pages: overview, branches, skills ladder, equipment with affordable alternatives, techniques, roadmap (shares progress with the Learn page), exercises, common mistakes, project library, inspiration gallery, resource directory, related hobbies.
- Project pages: overview, materials with alternatives, preparation, numbered steps with tick-off progress, techniques, troubleshooting, variations, next project; Quick start / Complete guide / Deep dive views.
- Resource directory: named sites per subject area with what they teach, level and bookmarking (saved in My space). Pricing is only shown where stated.
- Interest Discovery Quiz (5 steps): multi-select interests, working style, motivation, budget/time/equipment/difficulty; shows a persona, interest bars, three combined projects with reasons, and hobbies that fit. Combinations can be saved or started as projects.
- Navigation: Discover, Learn and Projects now have animated mega-menus anchored to a caret icon, with staggered sections, expanding submenus, keyboard (Esc) support and a mobile accordion.
- Fixed: the home "Find my hobby" button previously pointed to a page that did not exist.

STILL TO DO: per-hobby hand-written tutorials and step photos (content is generated from category and hobby data), project search, budget/time filters, real accounts and a backend. External links have not been browser-tested; check them before publishing.


VERSION 7 — MOTION SYSTEM + CREATIVE STUDIO
New files: motion.css, motion.js, studio.js (layered on app.js and upgrade.js; all earlier features are kept).
ANIMATION (organic, fluid, balanced; all respect "reduce motion")
- Buttons: light sweep, glow, press and ripple. Text links draw an underline. Arrows stay still.
- Navigation: one sliding pill follows the active section; menus unfold from their icon and dim the page behind them.
- Quick-create button (bottom right): morphs into a close icon and fans out Surprise me / Find my combo / Search / Journal.
- Cards expand into their full pages (shared-element view transition, with a fade back); falls back to a normal switch in older browsers.
- Hobby and project cards: image zoom, colour overlay and a soft pointer spotlight. Slow gradient backgrounds, scroll reveals and number count-ups.
- Journal tabs: sliding indicator and directional content slides.
FEATURES
- Skill Map on every hobby page (tick skills, suggested next skill) and Studio Notes with "continue where you stopped".
- Universal search (Ctrl/Cmd+K, the ⌕ button, or the quick-create menu): hobbies, projects and resources, understands "under $10", "beginner", "quick".
- Comparison Lab: compare up to three hobbies with expandable explanations.
- Creative Journal with photos, timeline and private portfolio; export and import backup.
- Material substitution assistant (Tools page), weekly challenge with history, "projects I could start with my supplies" and skill-based achievements (My space).
- Community page is now labelled as demo content.
NOT BUILT YET: accounts/sync, real community, hand-researched content per hobby, verified links, video tutorials, inspiration explorer, collaborative workshops, shareable portfolio.


VERSION 8 - CREATIVE UPGRADE (cr8.css, cr8.js)
- Every decorative symbol (stars, flowers, hearts, arrows, shuffle, search) replaced with a consistent CSS-mask SVG icon set (.ic); floating collage symbols removed.
- New homepage in 8 sections: Hero, Find your thing, Play something, Make something, Unexpected discoveries, Challenge yourself, Explore creative worlds, Community showcase.
- Creative Playground: Pattern Studio, Colour Lab (harmonies + contrast test), Logo Maker (SVG download), Doodle Studio, Moodboard Maker, Random Constraint.
- Creative Personality Map, Project Builder (with animated progress tracker), Challenges Arena (themes, submissions, voting, history), Hobby Worlds (Photography, Drawing, Gardening, Programming, Pottery), My Creative Life.
- Palette: pink, cobalt, cream, orange. Data stays in this browser (localStorage).

VERSION 9 — MOBILE + INTERACTION REBUILD (based on the supplied v12 ZIP)
- Preserved the existing hobby catalogue, guides, quiz, learning paths, project planner, challenges, creative toolbox, journal, skill map, comparison lab, backup/import and local progress systems.
- Added Studio to the primary navigation; it opens the existing Creative Toolbox / Studio page rather than duplicating the tools.
- Added interaction.css and interaction.js as a final enhancement layer, leaving the existing feature scripts intact.
- Added a page transition wrapper that preserves the existing router and animates the outgoing and incoming pages.
- Added global tactile ripple feedback to buttons and button-like controls, animated disclosure panels, smoother dialog expansion, and a mobile navigation panel that unfolds instead of appearing instantly.
- Added accessible expanded-state labels, Escape/outside-click closing for mobile navigation, focus-visible styling and reduced-motion support.
- Added mobile-specific fixes for tabs, comparison tables, moodboard forms, dense cards and navigation spacing.
- Existing localStorage behaviour and prototype community limitations remain. Real accounts, cross-device sync and a live shared community still require a backend.

HOW TO RUN
Extract the ZIP and open cr8/create_room_v7/index.html. Internet is recommended for remote photos and fonts. On GitHub Pages, publish the contents of cr8/create_room_v7 as the site root.
