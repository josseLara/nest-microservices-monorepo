# Architecture

This project follows a modular and scalable architecture using NestJS.

The application is organized by business modules, where each module encapsulates its own controllers, services, repositories, DTOs, entities, and API versions.

Main architectural principles:

* Modular Architecture
* Separation of Concerns
* API Versioning
* Reusable Business Logic
* Scalable Folder Structure
* Microservices Ready
* Clean Architecture Inspired

Structure overview:

src/modules/
├── users/
│    ├── clients/
│    ├── dto/
│    ├── entities/
│    ├── repositories/
│    ├── services/
│    ├── v1/
│    ├── v2/
│    └── users-core.module.ts

Architecture layers:

* Controllers
  Handle HTTP requests and responses only.

* Services
  Contain business logic and reusable application behavior.

* Repositories
  Encapsulate communication with databases or microservices.

* Clients
  Manage external service or microservice connections.

* DTOs
  Define validation and request/response contracts.

* Versioning
  API versions are isolated in v1/, v2/, etc., allowing backward compatibility without duplicating the entire business layer.

This architecture allows the project to scale cleanly while maintaining maintainability, testability, and clear responsibility separation.
