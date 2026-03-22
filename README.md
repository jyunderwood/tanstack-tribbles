# Tanstack Tribbles

When your problems keep multiplying...

This is a bare-bones, "production-ready" [Tanstack Start](https://tanstack.com/start/) app made for debug deployment issues.

## Issues

### Missing Styles

One issue I had was the pre-rendered pages included a stylesheet that didn't exist which caused an unstyled flash before the client code loaded.

- You need to [explicitly register your source](https://tailwindcss.com/docs/detecting-classes-in-source-files#explicitly-registering-sources) in your stylesheet or there will be different computed hash.
- `@tailwindcss/vite` apparently needs to be first in the plugins list so SSR and client have the same computed hashes
