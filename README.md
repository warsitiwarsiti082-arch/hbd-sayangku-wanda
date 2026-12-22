# HBD Wanda — birthday surprise website

A Next.js birthday mini-site inspired by the supplied reference video: vintage cream/burgundy invitation, six selectable secret-key buttons, incorrect/correct dialogs, birthday greeting, letter, photo gallery, and closing page.

## Secret key
The correct key is `12-12-26`. To change it, edit `secretKey` in `lib/birthday.ts`. The six visible choices are in `components/Birthday.tsx`.

## Photos
The five user-provided Wanda photos are stored in `public/photos/`. The generated vintage floral celebration artwork is in `public/images/`.

## Run locally
```bash
npm install
npm run dev
```

## Deploy
Push the entire project to the GitHub repository and import it in Vercel as a Next.js project. Keep the project root as `./` and use the default build command.

Note: the music toggle is a visual placeholder. Browsers require an actual audio file and a user gesture before music can play; no copyrighted song is bundled.
