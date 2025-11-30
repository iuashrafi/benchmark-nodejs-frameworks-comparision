# Benchmark Report: Express vs Fastify vs NestJS (Express) vs NestJS (Fastify)

Machine: MacBook Air M2 (8 GB RAM)

Date: 2025

# 1. Overview

This benchmark compares the performance of:

1. Express (Standalone)

2. Fastify (Standalone)

3. NestJS with Express Adapter

4. NestJS with Fastify Adapter

### Two tests were executed:

#### Test 1: GET /ping

#### Test 2: POST /echo with JSON body

Load tool: Autocannon<br/>
Load: 200 connections, duration 20 seconds, pipelining 10.

# 2. System Information

Component Specification<br/>
Device MacBook Air M2<br/>
RAM 8 GB<br/>
OS macOS<br/>
Node.js Benchmark Tool Autocannon<br/>
Node.js Version v22.13.0

# 3. Test Endpoints

Test 1: GET /ping

Simple endpoint returning "pong".

Test 2: POST /echo

JSON body:

{ "msg": "hello" }

Response: echoes back the same JSON.

# 4. Raw Benchmark Results (Test 1 – GET /ping)

📌 Express

Req/sec: 22,169 avg

Latency p50: 75 ms

Latency p99: 471 ms

Errors: 58

📌 Fastify

Req/sec: 88,060 avg

Latency p50: 18 ms

Latency p99: 55 ms

Errors: 10

📌 NestJS + Express

Req/sec: 20,352 avg

Latency p50: 86 ms

Latency p99: 175 ms

Errors: 0

📌 NestJS + Fastify

Req/sec: 85,238 avg

Latency p50: 18 ms

Latency p99: 40 ms

Errors: 1

# 5. Raw Benchmark Results (Test 2 – POST /echo)

📌 Express

Req/sec: 19,792 avg

Latency p50: 97 ms

Latency p99: 407 ms

Errors: 66

📌 Fastify

Req/sec: 39,617 avg

Latency p50: 41 ms

Latency p99: 101 ms

Errors: 0

📌 NestJS + Express

Req/sec: 13,114 avg

Latency p50: 137 ms

Latency p99: 156 ms

Errors: 170 timeouts

📌 NestJS + Fastify

Req/sec: 38,718 avg

Latency p50: 44 ms

Latency p99: 302 ms

Errors: 97

# 6. Combined Comparison

⚡ Average RPS (GET + POST)<br/>
Framework GET RPS POST RPS Combined Avg RPS<br/>
Fastify 88,060 39,617 63,838<br/>
NestJS + Fastify 85,238 38,718 61,978<br/>
Express 22,169 19,792 20,980<br/>
NestJS + Express 20,352 13,114 16,733

# 7. Latency Comparison (p50)

Framework GET p50 POST p50<br/>
Fastify 18 ms 41 ms<br/>
NestJS + Fastify 18 ms 44 ms<br/>
Express 75 ms 97 ms<br/>
NestJS + Express 86 ms 137 ms<br/>

# 8. Conclusion & Observations

## 🥇 Winner: Fastify

Fastest in GET & POST

Lowest latency

Most stable

Minimal errors

## 🥈 Best Framework Choice: NestJS + Fastify

Only ~3% slower than raw Fastify

Gives structure + DI + modularity

Good latency

Recommended for real-world apps

## 🥉 Express

Simpler but significantly slower

High latency

Error-prone under heavy load

❌ Avoid: NestJS + Express for High-Throughput APIs

Slowest and least stable

170+ timeouts in POST test

High latency due to Nest overhead + Express bottlenecks

# 9. Final Recommendation

For production systems that require:

✔ High throughput<br/>
✔ Low latency<br/>
✔ API-first architecture<br/>
✔ Stability under load<br/>

### Use → NestJS + Fastify

This gives you 95% of Fastify’s performance with an enterprise-grade framework.

If performance is the absolute top priority:

### Use → Raw Fastify

Avoid for heavy loads:

NestJS (Express Adapter)

# 10. Appendix

🔧 Test Command Used
GET Tes

```bash
autocannon -c 200 -d 20 -p 10 http://localhost:<PORT>/ping
```

POST Test

```bash
autocannon -c 200 -d 20 -p 10 -m POST -b '{"msg":"hello"}' \
 -H "Content-Type: application/json" http://localhost:<PORT>/echo
```
