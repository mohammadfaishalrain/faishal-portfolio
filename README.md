# Mohammad Faishal Rain — Portfolio

A responsive React portfolio built with Vite, CSS, Lucide React and locally bundled Inter fonts.

## Run locally

Install Node.js 20.19+ or 22.12+. From this directory run

    npm install
    npm run dev

Open the local URL shown by Vite. To build and preview the production site run

    npm run build
    npm run preview

The production files are in dist/.

## Edit content

Edit src/data.js to update the email, phone, social URLs, skills and projects. The email and phone come from the earlier project brief. Confirm them before publishing. Social URLs are empty until you provide your own. Project repository and demo URLs are also empty. Set the github and demo values when those links exist and update the status only after development and testing.

The two dashboard images are original illustrative concept previews. They do not represent completed applications.

The contact form opens the visitor's email application with a draft. It does not send mail from a backend. Connect an email delivery service if server-side submission is needed.

## Profile photo

The hero uses the supplied photo, cropped and optimized as public/mohammad-faishal-rain.jpg. Replace this file to update the portrait.

## Résumé

The Resume button downloads the included PDF. It lists the supplied skills and project concepts. Regenerate it after editing the profile or skills with

    node scripts/create-resume.js

The résumé generator uses a simple one-page layout. Review it after making substantial content changes.

## Structure

- src/App.jsx contains the page sections and navigation.
- src/components contains illustrations and skill badges.
- src/data.js contains editable content.
- src/styles.css contains responsive styling.
- public contains the favicon and résumé.
- scripts contains the résumé generator.

