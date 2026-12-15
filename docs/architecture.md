# DSH aihong architecture

The package exports a single host entry and a single prebuilt Web client factory. Both Desktop and Web load the same client. The host entry provides no services. The client uses the host's React instance via the client module loader and registers its only preferences page through the `settings.section` slot. The slot remains available when the default appearance is selected.

## Build boundary

`tsdown.config.ts` reads the identity, palette, stage CSS and baked WebP/PNG files for each additional scene. The virtual modules bind those inputs to the shared client code at build time. They never import another skin package at runtime. No remote artwork, postinstall hook, sibling checkout or external manager is required. The six card thumbnails are embedded in the JS bundle. The source map omits embedded source copies.

## State and switching

The collection defaults to Lin Pianpian. Each window holds a reference-counted controller. It keeps only one active scene and owns that scene's cleanup. Switching releases listeners, animation frames, CSS, scheduled visibility updates, object URLs and owned nodes. If a scene fails to mount, the controller tries the previous selection and falls back to the host UI. A detected conflicting legacy skin pauses the collection until disabled.

`dsh.aihong.preferences.v1` stores only the selected id and per-skin options on the current origin. If that key is absent, the plugin reads compatible fields from `dsh.skin-manager.preferences.v2` without writing back. Invalid selections fall back to Lin Pianpian. An unavailable storage backend leaves in-memory controls usable. Cross-midnight visibility intervals use local time.

Desktop uses `dsh-app:`, native settings positioning and CSS blob URLs with owned disposal. Web offers opt-in settings centering. The phase, pane, attachment, sidebar and composer selectors are version-sensitive. Recheck both platforms before extending compatibility.
