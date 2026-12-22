# Clean Edge

Serve the repository root as a static site. No runtime, environment variables or build step are required. Use HTTPS for location and clipboard support.

The estimate form creates a draft on the visitor’s device. It does not collect leads on a server. Visitors send the draft with their messaging app or copy the message. Geolocation is optional and distances are calculated locally from downtown Paducah.

## Updating the site

Edit build.cjs for shared content and service pages. From the repository root, run this command with Node.js installed.


    node build.cjs

Commit the regenerated HTML alongside the source changes. Styles and browser behavior are in style.css and site.js.

The logo was provided by Clean Edge. The yard and service illustrations are generated, illustrative photos. Replace assets/yard.webp, lawn.webp, landscape.webp and wash.webp with actual photography when available. Font and icon licenses accompany the assets.


## Service areas

Edit areas.json and run node build.cjs to regenerate the directory and individual pages. City coordinates are projected to the coverage.svg viewBox, centered at x=340 and y=264 at five units per mile. Cape Girardeau is listed separately by request. The map uses county boundaries from the Plotly US Census county GeoJSON and town locations from https://simplemaps.com/data/us-cities.
