# Description

This repo is a POC of an application where different _variants_ of the application
can be chosen at build time. 

## What is a variant?

A variant is an alternative version of the application, where some components
have been either restyled or restructured.

## Choosing a variant

Run the `variant:select` script, either by passing in the name of the variant you 
want to use, or without, if you want to be prompted to select one of the existing variants.

E.g.
```sh
npm run variant:select alt # to select the "alt" variant
# or
npm run variant:select # to be prompted to select a variant
```

## Creating a variant

Run the `variant:create` script and pass in the name of the new variant to be created.
```sh
npm run variant:create some-new-variant
```

### Other docs
- [`./src/theme/readme.md`](./src/theme/readme.md)
- [`./src/variants/readme.md`](./src/variants/readme.md)
- [`./src/variants/empty/readme.md`](./src/variants/empty/readme.md)