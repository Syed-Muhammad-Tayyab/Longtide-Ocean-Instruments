# Contributing to Longtide

> Developed by [Syed Muhammad Tayyab](https://syed-m-tayyab-portfolio.netlify.app/)

Thanks for wanting to improve Longtide! 🌊

## Workflow
1. **Fork** the repo and create a branch: `git checkout -b feat/your-idea`
2. Make your change in `src/`, then run `npm install` and `npm run build`.
3. Test on desktop **and** a phone-sized viewport, and with *reduced motion* turned on.
4. Commit with a clear message, such as `feat: ...` or `fix: ...`.
5. Push and open a **Pull Request** using the template.

## Guidelines
- Keep three.js as the only runtime library.
- Words, sizes and parts live in `src/data.js`, the four instruments in `src/models.js`, the canvas behind the page in `src/gl.js` and everything else in `src/main.js`.
- Every part name in `src/data.js` must match the name of its part in `src/models.js`.
- Never edit the root `index.html` or `src/images.js` by hand. Run `npm run build` and commit the result.
- Compress images before adding them, and credit the photographer.
- Use LF line endings (enforced by `.gitattributes`).

## Reporting bugs
Open an issue with the **Bug report** template and include your browser, device and steps to reproduce.
