# lco-graphql
A standard babel setup
Starter project setup for upcoming crash courses

## Local setup

```sh
npm ci
npm start
```

This is a learning example based on the original LCO GraphQL starter project. It demonstrates schema definitions, queries, mutations and resolvers. Course records are stored in memory and reset when the process stops. An unknown course ID returns `null`. Do not use this demo as a production service.

## Runtime and validation

The maintained demo runs as native JavaScript modules on a current Node.js LTS release (Node 22 or later recommended). Babel is no longer required. `npm start` retains the development watcher. Run `node --test test/resolvers.test.cjs` and `node scripts/api-smoke.cjs` for resolver and actual HTTP query/mutation checks. Course data remains in memory and resets on restart.
