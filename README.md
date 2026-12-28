# TronicsHub Commerce — Public Demo

![Public demonstration workflow](assets/workflow.svg)

**Arabic RTL · Interactive catalog · Requisition cart · Simulated checkout · Mock operations dashboard**

This is a standalone public portfolio demonstration inspired by the actual TronicsHub commerce platform's storefront, catalog filtering, product details, cart and administrative dashboard workflows. The original application and its complete source are separate and private. This preview preserves the project's technical visual identity (light work surfaces, cobalt actions, navy headers, inventory signals and compact technical tables), but it is deliberately implemented as an isolated static experience rather than distributing the live application.

> [!IMPORTANT]
> All product illustrations, quantities, prices and order identifiers are **synthetic demonstration fixtures**. No live database, credentials, authentication, customer information, payment data, contact details, purchase, reservation, remote analytics or API is present. Nothing here represents actual store availability or commercial offers.

## Experience the workflow

[**Open the live interactive demo →**](https://boodybo.github.io/tronicshub-commerce-demo/) — verified catalog filtering, cart, simulated checkout, mock operations dashboard and reset on the deployed GitHub Pages site.

Open [index.html](index.html) in a browser. For an HTTP-based local preview, open a terminal in this repository and run:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8080`. All assets are relative and the same root entry point is compatible with GitHub Pages. No installation or build is required.

| Step | Try it |
|---|---|
| **01 · Browse** | Use one of five component categories, or search by Arabic/English name or synthetic SKU. |
| **02 · Inspect** | Open a component's detail panel to review its illustrative specifications and stock label. |
| **03 · Requisition** | Add items to the cart, adjust quantities, and review calculated fictional totals. |
| **04 · Checkout** | Choose one of two fictitious delivery scenarios without names, addresses, payment or phone numbers, then confirm the local simulation. |
| **05 · Operations** | Inspect dashboard KPIs, adjust fictional stock quantities, and change fictitious order status. |
| **06 · Reset** | Reset the mock data from the operations view (refreshing the page also resets it). |

## Flow & architecture

```mermaid
flowchart TD
    A["Public static entry · HTML / CSS"] --> B["Synthetic fixture catalog"]
    B --> C["Search · filters · product detail"]
    C --> D["In-memory cart · quantity validation"]
    D --> E["Mock checkout · no personal info"]
    E --> F["Local demo order and stock adjustment"]
    B --> G["Synthetic operations view"]
    F --> G
    G --> H["Reset to fictional fixtures"]
    H --> B
    classDef input fill:#123B40,stroke:#00BFA6,color:#F4F6F8
    classDef process fill:#193B60,stroke:#60A5FA,color:#F4F6F8
    classDef state fill:#443C29,stroke:#F1BC66,color:#F4F6F8
    classDef output fill:#194B36,stroke:#4ADE80,color:#F4F6F8
    class A,B input
    class C,D,E process
    class F,H state
    class G output
```

**Color key:** Teal = input · Blue = UI / processing · Amber = temporary state · Green = output.

| File | Responsibility |
|---|---|
| [index.html](index.html) | Semantic RTL structure, navigation, accessible dialog, demo notice and restrictive Content Security Policy |
| [style.css](style.css) | Responsive design system using the project's established visual palette and local system fonts |
| [app.js](app.js) | Independent synthetic dataset, conceptual SVG component illustrations and simulated interaction/state transitions |
| [assets/workflow.svg](assets/workflow.svg) | Original conceptual flow illustration for this public demonstration |

### Security & limits

- No network operations: the page declares `connect-src 'none'` and uses no API, third-party script, remote image, analytics, or external font.
- No form submission or personal information fields. The public demonstration implements no login, payment or account functionality.
- Application state exists **only in JavaScript memory**; closing or refreshing the page resets it.
- The static demo includes only the public preview code. It does not reproduce the private application's backend, data, authorization implementation, proprietary admin source or deployment configuration.
- The original commerce platform includes storefront, administrative and application service layers. This public demo illustrates selected interaction flows; it does not claim production deployment, security validation or commercial functionality.

## Verification

The isolated preview was exercised successfully using headless Chromium with a local-only HTTP server. Verified desktop (1440 px), mobile (390 px and 320 px) viewport overflow checks for both storefront and operations; keyboard Enter/Escape detail dialog; search, no-results reset, category/availability filters and price sorting; cart quantity limits, quantity updates and removal; simulated checkout and generated local order; inventory/status updates and the reset operation. No runtime errors or requests outside the local demo origin were observed. This is a software UI verification, not a test of the original commerce platform or a real transaction.

The illustrations are conceptual vectors drawn for this demo, not photographs or representations of actual stock.
