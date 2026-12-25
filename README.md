# Stock Master

Stock Master is a JavaScript web app for tracking inventory, issuing invoices and reviewing sales. A shop owner can check which products are running low and compare sales by product.

**Stack** · Node.js · Express · MongoDB · Mongoose

## Follow a product through the app

| Task | Where to look in [server.js](./server.js) |
| --- | --- |
| Add a product and update its details | `POST /api/products` and `PUT /api/products/:id` |
| Check stock levels | `GET /api/dashboard/low-stock` |
| Create and retrieve an invoice | `POST /api/invoices` and `GET /api/invoices/:id` |
| Compare product sales | `GET /api/reports/product-sales` |

Start with the [browser interface](./public), then follow a request into the Express handlers above. The [database module](./database.js) defines how users, products and invoices are stored.

## Local demo

Use a disposable local database and fictional data. This prototype needs an authentication and data privacy review before use with real customers.

1. Install Node.js and npm, then clone this repository.
2. In the project directory, run `npm ci` to install the locked dependencies.
3. Review [.env.example](./.env.example) and [database.js](./database.js). Configure a local `.env` for your test database and keep it out of version control.
4. Run `node server.js` and open [localhost:3000](http://localhost:3000) unless you set a different `PORT`.

## Manual check

Create a test account, add a sample product and confirm it appears in the product list. Create an invoice for that item, then compare the invoice with the product sales report.
