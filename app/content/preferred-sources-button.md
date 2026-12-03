<script async type="application/javascript" src="{{env.SWG_JS_PUBLISHER_URL}}"></script>

# Favorites: Implement with Button

The simplest method for integrating Google Favorites is zero-configuration automatic initialization using the `google-favorites-btn` attribute on an HTML element.

### Try it out
Below are live interactive Favorites buttons rendered automatically by `publisher.js`, demonstrating the three supported `data-label` variants (`default`, `source`, and `creator`):

<div class="demo-widget-container" style="margin: 20px 0; display: flex; flex-direction: column; gap: 12px;">
  <div>
    <strong>Default (<code>data-label="default"</code> or omitted):</strong>
    <div style="margin-top: 6px;"><span google-favorites-btn></span></div>
  </div>
  <div>
    <strong>Source (<code>data-label="source"</code>):</strong>
    <div style="margin-top: 6px;"><span google-favorites-btn data-label="source"></span></div>
  </div>
  <div>
    <strong>Creator (<code>data-label="creator"</code>):</strong>
    <div style="margin-top: 6px;"><span google-favorites-btn data-label="creator"></span></div>
  </div>
</div>

---

## How to Implement

1. Include the `publisher.js` client library in your HTML page using `async` or `defer`.
2. Place a `<span google-favorites-btn></span>` (or `<button google-favorites-btn></button>`) tag anywhere you want the interaction button to render. The legacy `google-add-preferred-source-btn` attribute remains supported for backwards compatibility.
3. Optionally set `data-label` to `"default"` (default), `"source"`, or `"creator"` to customize the button copy.
4. Upon load, the active-by-default runtime scans the page for the attribute, inserts an interactive iframe button, and handles all click and confirmation toast events automatically.

```html
<!DOCTYPE html>
<html>
  <head>
    <script async src="{{env.SWG_JS_PUBLISHER_URL}}"></script>
  </head>
  <body>
    <!-- Default label ("Add to favorites") -->
    <span google-favorites-btn></span>

    <!-- Source label ("Add source to favorites") -->
    <span google-favorites-btn data-label="source"></span>

    <!-- Creator label ("Add creator to favorites") -->
    <span google-favorites-btn data-label="creator"></span>
  </body>
</html>
```
