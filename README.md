# Grocery catalog

Run the product API locally with sample products. From backend run npm ci, node --test and node server.js --demo. The demo uses fictional prices and no database.

Try [searching for apples](http://127.0.0.1:5000/api/products?q=apple) or use GET /api/products/:id with a returned identifier. Search accepts literal text. Pagination defaults to 40 products, with limit from 1 to 100 and a zero-based offset. Invalid IDs return 400 and missing products return 404.

For local MongoDB set MONGO_URI and omit --demo. The server binds to loopback. Configure FRONTEND_ORIGIN for a different web client. The mobile application, authentication and checkout are unfinished. No payments or orders are processed.

## Cart demo

From frontend run node --test cart.test.js. Quantity changes update the subtotal in cents and removing the last unit drops the line. Closing the app clears the cart. The mobile screens require a React Native host. For an Android emulator use adb reverse tcp:5000 tcp:5000 to reach the loopback catalog. This source snapshot does not include a native build project.

## Cap each cart line at 99 units

At 99 units the add button becomes inactive. Remove one unit to enable it again.

For the Android emulator, use adb reverse tcp:5000 tcp:5000 to route the sample client to the loopback API. This source demo does not include a complete native build. Run node --test backend/catalog.test.js frontend/cart.test.js from the repository root to check both parts without a phone.
