# FreshBite

**[Open the live demo](https://claritisoftek.github.io/FreshBite/)** · [Pakistani recipes](https://claritisoftek.github.io/FreshBite/#local) · [Meal planner](https://claritisoftek.github.io/FreshBite/#planner) · [Admin preview](https://claritisoftek.github.io/FreshBite/admin/)

Discover 22 recipes including nine Pakistani dishes, plan a week or month, turn meals into a grocery list, and follow timed cooking steps. The recipe editor controls the menu, imagery, per-serving costs, nutrition, home collections and theme.

![FreshBite on desktop with the daily recipe and popular dishes](docs/preview.jpg)

[Mobile layout](docs/mobile.jpg) · [Serving estimates](docs/detail.jpg) · [Nutrition dashboard](docs/nutrition.jpg)

Try [Chicken Karahi](https://claritisoftek.github.io/FreshBite/#detail/karahi). Change the servings, add the recipe to your meal plan, then create a grocery list. The GitHub Pages demo stores your changes in your browser. Its admin preview uses a screenshot. The [Hatchable recipe manager](https://freshbite.hatchable.site/admin) requires an authorized account.

## Start locally

Use Node.js 24 with npm.

```sh
npm ci
npm run release
npm test
npm run dev
```

Visit [FreshBite](http://127.0.0.1:5173/), [the manager](http://127.0.0.1:5173/admin) and [downloads](http://127.0.0.1:5173/downloads). The loopback server simulates an owner and resets its in-memory PGlite database and uploads on restart. Keep it off public networks.

## Cooking and planning

- Each ingredient quantity and cost is for one person. Change servings on the recipe page before adding a meal to your plan. Check the estimated PKR budget below the week or month.
- A planned period can populate your shopping list. Download all items or use WhatsApp to draft the unchecked items. Choose the recipient and confirm in WhatsApp.
- Cook mode runs the timer only on the current step. Logging the meal adds all selected servings. The 3D nutrient ring shows the relative contribution of protein, carbohydrate and fat to energy. Drag or use arrow keys to turn it.
- The initial profile and its meals, food photos, nutrition goal, ratings and prices are illustrative. Use the welcome tour to start a new profile. Your profile, favorites, grocery items and planning history are kept in this browser. The editor changes shared recipes only. A different browser starts with its own copy.
- Prices and nutrient values are estimates. Verify ingredients, dietary labels and food handling when preparing meals.

## Owner and deployment

For Hatchable, deploy the built public directory (including public/release), pages, api, lib, migrations and seed.sql. The service supplies the database, file storage and owner permissions. Never publish the temporary development server. The owner can open the manager through Settings. Archive a dish after replacing it on featured slides and in seasonal picks. Archived entries stay in the catalog for earlier plans. The app displays only active recipes in discovery. Catalog writes use a revision check to protect concurrent edits.

Run `npm run build` to compile the 3D module. Use `npm run pages` to create a static site at dist/pages with the original data. Use `npm run release` to rebuild all three editions and the download tools. The owner can export a current static snapshot at /downloads. Rebuild before deploying so the generated owner-only endpoint in api/admin/export.js matches the source revision. Unzip the Pages export at the publishing branch root, including .nojekyll. Its recipe data and photos are frozen at export. The offline HTML and static versions have no admin login or server dependency. The source ZIP uses the original data. The separate backup ZIP contains the edited catalog and uploaded artwork. Keep both for development.

## License and credits

FreshBite is free software. You may redistribute it and modify it under the terms of the [GNU General Public License](LICENSE) as published by the Free Software Foundation, either version 3 of the License, or any later version at your option (SPDX `GPL-3.0-or-later`). It is provided without warranty. Third-party components retain their respective licenses.

Adapted from the supplied FreshBite project and its recipe and testing modules. The new Pakistani recipes use AI-generated food illustrations. The server adapter, uploader and download utilities reuse components from Velvet Crumb under GPL-3.0-or-later (see LICENSE). Keep the original rights notices for the supplied materials. DM Sans and Fraunces use the SIL Open Font License. Three.js and fflate are MIT-licensed. Their notices are distributed with the build.
