# Understanding Variants

A variant is an alternative version of the application which can be chosen at 
build time by running the [`select-variant.ts`]('/scripts/select-variant.ts) script 
or by running (e.g. `npm run select-variant`).

The purpose of a variant is to allow components to be re-styled or restructured, 
without affecting the default variant.

Each variant can optionally override anything that the default variant has, either 
by providing an entirely different implementation of a component, or just by providing a 
stylesheet that the default component will use.

Each variant must have:
- an `overrides.scss` file which exposes an `$overrides` map, even if the map is empty. 
- a `components/index.ts` file, which exports all components from the default variant
and also exports any components defined within itself

See the [`theme`](/src/theme/) folder for info on how the default variant and 
linked variant are merged.

## The default variant

This is the baseline implementation of the application. All components that are used 
by the default implementation should be added here.

## Other variants

New variants can be added in this folder and will become a valid option to provide/select
when running `select-variant`.

## Selecting a variant

As mentioned earlier, you can run `npm run select-variant` to select whichever variant
you want to run. This will create a symlink folder at `<root>/linked` which vite aliases as `@variant`.

## Component Structure

### Tokens

Each component should have an SCSS file ending in `.tokens.scss`, and this is where the styles are defined. They are defined in a map that matches the name of the component as kebab case. E.g.
```scss
// Header.tokens.scss
$header: (
    height: 120px,
);
```

### Module

The component should define a SCSS module, which is where the styles (tokens, as per above) are used.
The module should import tokens from `~/theme/tokens`, which takes care of any overrides.

Styles are applied by taking values out of the relevant token map, e.g.
```scss
// Header.module.scss
@use "sass:map";
@use "~/theme/tokens" as vars;

$header-vars: map.get(vars.$tokens, header);

.header {
    height: map.get($header-vars, height);
}
```

## Importing components

React components should always be imported from `@variant/components`, which takes of 
deciding whether the default component or any overridden components are used.

