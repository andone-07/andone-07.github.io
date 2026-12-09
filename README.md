# Jiawen Zhu Homepage

Personal academic homepage built with Vue 3, TypeScript, and Vite.

## Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run build
npm audit
```

## Content

Most editable homepage content lives in `src/data/profile.ts`. Update that file
when adding news, publications, research areas, or social links.

Static files copied as-is by Vite live in `public/`.

## Images and Fonts

Publication raster thumbnails have 800px and 1600px WebP variants. Set their
`image`, `imageSrcset`, `imageWidth`, and `imageHeight` fields in `profile.ts` when
adding a paper; use the actual dimensions and never upscale a smaller source.
Keep the original scientific figure when checking compression, especially small
labels and arrows. The current images use Pillow's Lanczos resize and WebP
quality 95 / method 6 with transparency preserved. SKILL-KD uses lossless WebP;
Dynamic TMoE's 1600px variant preserves the existing WebP unchanged.

The original publication images can be recovered from commit `8c02962`, for
example `git show 8c02962:public/poem.png > /tmp/poem-source.png`. Keep source
images outside `public/` unless they should also be included in the deployment.
The favicon contains 16px, 32px, and 48px ICO images, with a separate 180px Apple
touch icon; the source artwork remains in `src/assets/logo.png`.

`fonts.css` loads Latin subsets generated from the original TTF files retained
beside it. The subsets cover U+0000–024F, U+2000–206F, U+20A0–20CF, U+2100–214F,
U+2190–21FF, and U+2200–22FF where the source font contains those characters.
FontTools subsetting preserves all name records (including copyright and OFL
license metadata), layout features, glyph names, and variable font axes. When
adding content in another script, regenerate an appropriate subset or ensure
that the system font fallback covers it. Keep WOFF2 and `font-display: swap` for
the deployed fonts.
