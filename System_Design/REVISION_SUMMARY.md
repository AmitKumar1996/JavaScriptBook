# System Design — Revision Summary

## Framework for Any System Design Interview

```
1. Clarify Requirements (5 min)
   - Functional: what the system must DO
   - Non-functional: scale, latency, availability, consistency

2. Estimate Scale (2 min)
   - DAU, QPS (read vs write), storage, bandwidth

3. High-Level Design (10 min)
   - Draw components: Client → LB → API Servers → Cache → DB

4. Deep Dive (15 min)
   - Pick 2-3 components to detail (DB schema, caching strategy, etc.)

5. Bottlenecks & Trade-offs (5 min)
   - Single points of failure, scalability limits, consistency model
```

---

## Key Numbers to Know

| Metric | Value |
|---|---|
| L1 cache ref | ~1 ns |
| Main memory ref | ~100 ns |
| SSD read | ~100 µs |
| HDD seek | ~10 ms |
| Network round trip (same DC) | ~0.5 ms |
| Network round trip (cross-continent) | ~150 ms |

---

## Common Components & When to Use

| Component | Use Case |
|---|---|
| **Load Balancer** | Distribute traffic; eliminate single point of failure |
| **CDN** | Static assets, geo-distributed caching |
| **Cache (Redis)** | Read-heavy; reduce DB load; session storage |
| **Message Queue (Kafka/SQS)** | Async processing, decouple services, event streaming |
| **SQL DB** | ACID transactions, relational data, complex queries |
| **NoSQL (DynamoDB/Cassandra)** | Horizontal scale, flexible schema, high write throughput |
| **Object Storage (S3)** | Files, images, videos |
| **Search (Elasticsearch)** | Full-text search, log analysis |

---

## Database Design Principles

- **Normalization**: eliminate redundancy (1NF → 3NF)
- **Denormalization**: flatten for read performance
- **Indexing**: B-tree for range queries; hash for equality; composite for multi-column
- **Sharding**: horizontal partitioning by key (user_id % N)
- **Replication**: primary-replica for read scaling; multi-master for write scaling
- **CAP Theorem**: pick 2 of Consistency, Availability, Partition Tolerance

---

## Caching Strategies

| Strategy | Description |
|---|---|
| Cache-Aside (Lazy) | App checks cache first; writes to DB on miss, then caches |
| Write-Through | Write to cache AND DB simultaneously |
| Write-Behind | Write to cache; async write to DB |
| Read-Through | Cache handles miss automatically |

**Cache Eviction**: LRU (most common), LFU, FIFO

---

## Classic System Design Problems

| System | Key Concepts |
|---|---|
| URL Shortener | Base62 encoding, DB + KV store, redirect |
| Rate Limiter | Token bucket / sliding window, Redis |
| Design Twitter | Fan-out on write vs read, timeline generation |
| Design YouTube | Video encoding pipeline, CDN, chunked upload |
| WhatsApp / Chat | WebSocket, message queue, delivery receipts |
| Uber / Ride-sharing | Geospatial indexing (S2), matching algo |
| Google Search | Inverted index, PageRank, crawling |
| Design a Cache (LRU) | HashMap + Doubly Linked List |
| Notification System | Push/pull, message broker, user preferences |
| Distributed ID Generator | Snowflake ID, UUID, auto-increment |

---

## Microservices Patterns (relevant to your fitness-microservice project)

- **API Gateway**: single entry point; handles auth, routing, rate limiting
- **Service Discovery**: Eureka/Consul — services register and discover each other
- **Circuit Breaker**: prevent cascading failures (Resilience4j / Hystrix)
- **Saga Pattern**: distributed transactions via events (choreography vs orchestration)
- **CQRS**: separate read and write models

---

## Files in This Folder

> Add design docs here. Follow naming:
> `Design_<SystemName>_<Focus>.md`
> Example: `Design_URLShortener_HighLevel.md`
