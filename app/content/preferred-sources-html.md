<script async type="application/javascript" src="{{env.SWG_JS_PUBLISHER_URL}}"></script>

# Favorites: Implement with HTML

The simplest method for integrating Google Favorites is zero-configuration automatic initialization using the `google-favorites-btn` attribute on any HTML element (`<span>`, `<div>`, `<button>`, etc.), with optional `data-label`, `data-theme`, and `data-lang` attributes.

### Try it out

#### Label variants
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

#### Styled call-out banner
You can also mount the button directly inside custom HTML framing or block containers without writing JavaScript:

<div style="border: 1px solid #ccc; padding: 16px; border-radius: 8px; background: #f9f9f9; max-width: 400px; margin: 20px 0;">
  <h4 style="margin-top: 0;">Support Our Journalism</h4>
  <p style="font-size: 14px; color: #555;">Add us to your favorites on Google for quick access to our latest articles.</p>
  <div google-favorites-btn data-label="source"></div>
</div>

---

## How to Implement

1. Include the `publisher.js` client library in your HTML page using `async` or `defer`.
2. Add the `google-favorites-btn` attribute to any HTML element (`<span>`, `<div>`, `<button>`, etc.) where you want the button to render. The legacy `google-add-preferred-source-btn` attribute remains supported for backwards compatibility.
3. Optionally configure `data-label` (`"default"`, `"source"`, or `"creator"`), `data-theme` (`"light"` or `"dark"`), and `data-lang`.
4. Upon load, the active-by-default runtime scans the page for the attribute, mounts the responsive button iframe inside your container, and handles all click and confirmation toast events automatically.

```html
<!DOCTYPE html>
<html>
  <head>
    <script async src="{{env.SWG_JS_PUBLISHER_URL}}"></script>
  </head>
  <body>
    <!-- Standalone button with default label ("Add to favorites") -->
    <span google-favorites-btn></span>

    <!-- Source ("Add source to favorites") and Creator ("Add creator to favorites") variants -->
    <span google-favorites-btn data-label="source"></span>
    <span google-favorites-btn data-label="creator"></span>

    <!-- Embedded inside a styled promo banner -->
    <div class="article-footer-promo">
      <h3>Never miss a breaking story</h3>
      <div google-favorites-btn data-label="source"></div>
    </div>
  </body>
</html>
```
