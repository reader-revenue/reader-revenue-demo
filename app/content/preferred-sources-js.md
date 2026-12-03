<script async preferred-sources-control="manual" type="application/javascript" src="{{env.SWG_JS_PUBLISHER_URL}}"></script>

# Favorites: Implement with JS

When you need programmatic control over runtime settings (such as dark theme formatting, label variants, or multi-language localization), or wish to manually trigger the Favorites flow from a custom user interface, you can integrate via JavaScript using traditional IIFE callback queues.

### Try it out
This demo uses `preferred-sources-control="manual"` to suppress automatic DOM scanning, sets a custom dark theme and source label via `preferredSource.init({theme: 'dark', label: 'source'})`, and connects a custom styled HTML button to manually fire `preferredSource.addPreferredSource()`:

<div style="margin: 20px 0; display: flex; gap: 12px; align-items: center;">
  <div google-favorites-btn id="custom-iife-button-container"></div>
  <button id="custom-trigger-btn" class="btn btn-primary">Manually Trigger Flow via JS</button>
</div>

---

## How to Implement
1. Include `publisher.js` with the `preferred-sources-control="manual"` attribute.
2. Push an initialization callback onto the global `self.PREFERRED_SOURCE` queue.
3. Call `preferredSource.init(options)` with your configuration options (`theme`, `label`, `lang`) and bind custom buttons via `.onclick = () => { preferredSource.addPreferredSource(); }`.

```html
<script async preferred-sources-control="manual" src="{{env.SWG_JS_PUBLISHER_URL}}"></script>
<script>
  (self.PREFERRED_SOURCE = self.PREFERRED_SOURCE || []).push(function(preferredSource) {
    // 1. Initialize buttons with explicit dark styling and source label
    preferredSource.init({ theme: 'dark', label: 'source' });

    // 2. Programmatically launch flow on custom button click via onclick
    const triggerBtn = document.querySelector('#custom-trigger-btn');
    triggerBtn.onclick = () => {
      preferredSource.addPreferredSource();
    };
  });
</script>
```
