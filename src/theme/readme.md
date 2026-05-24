# Understanding this directory

The `theme` directory is essentially a place that merges the default variant 
([`<root>/src/variants/default`](../variants/default)) with the linked variant (`<root>/linked`).

### `defaults.scss`

This exposes a `$defaults` map which contains an entry for each component within the `default` variant.
These styles can be considered as the base implementation, which other variants can optionally override.

Whenever a new component is added, this file will need to be updated.

### `tokens.scss`

This takes care of merging the defaults with the linked variant. It should not need to change.