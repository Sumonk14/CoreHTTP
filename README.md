
---



```md
# CoreHTTP

CoreHTTP is a minimal HTTP server built using Node.js core modules.  
The goal of this project is to understand how HTTP servers work internally without relying on frameworks like Express.

## Tech Stack
- Node.js
- HTTP core module
- JavaScript

## Features
- Handles GET and POST requests
- Basic routing based on URL and HTTP method
- Parses JSON request bodies
- Sends JSON responses with proper headers
- Simple middleware-style request logging

## What I Learned
- HTTP request–response lifecycle
- How Node.js handles incoming requests
- Parsing request bodies using streams
- Setting status codes and headers manually
- Why frameworks like Express exist

## Setup
```bash
git clone <repo-url>
cd corehttp
node src/server.js
