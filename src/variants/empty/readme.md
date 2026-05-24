# Example empty variant

This is just an example of the bare minimum content a variant must have in order to function. 
This is the equivalent of what you would get if you run the `npm run variant:create empty` script.

## Overrides

We have an [`overrides.scss`](./overrides.scss) file which simply exports an empty `$overrides` map.

## Components index

We have a barrel file at [`components/index.ts`]('./components/index.ts) which simply exports
all of the default components.

# Summary

This variant does nothing. It exists, it can be selected and used, but it overrides nothing. 
Using this variant will simply use all of the default components.