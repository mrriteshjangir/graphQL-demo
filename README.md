# Course API (GraphQL)

A small GraphQL API for courses, based on the LCO GraphQL starter project.

## Features

- Create a course with a mutation and read it with a query
- Enums, nested types and input types
- Resolver and HTTP tests

## Built with

Node.js (native ES modules), Express, GraphQL

## Run locally

```sh
npm ci
npm start
```

Run the tests:

```sh
node --test test/resolvers.test.cjs
node scripts/api-smoke.cjs
```

## Notes

- Courses are kept in memory and reset when the server stops.
