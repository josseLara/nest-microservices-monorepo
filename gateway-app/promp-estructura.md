Este proyecto utiliza una arquitectura modular y escalable basada en NestJS.

Estructura principal:

src/modules/
├── module-name/
│
│    ├── clients/
│    ├── dto/
│    ├── entities/
│    ├── repositories/
│    ├── services/
│    ├── v1/
│    ├── v2/
│    └── module-core.module.ts

Reglas de arquitectura:

1. Controllers

* Deben ser pequeños.
* Solo manejan requests/responses HTTP.
* No contienen lógica de negocio.
* Las versiones de API viven en v1/, v2/, etc.

2. Services

* Contienen la lógica de negocio.
* Reutilizables entre versiones.
* Nunca acceder directamente a HTTP.

3. Repositories

* Encapsulan acceso a datos o microservicios.
* Aquí se manejan Prisma, TypeORM, ClientProxy, APIs externas, etc.

4. Clients

* Contienen configuración de microservicios externos.
* Ejemplo: TCP, Redis, NATS, RabbitMQ.

5. DTOs

* Validaciones y tipado de entrada/salida.
* Cada versión puede tener DTOs propios.

6. Versionado

* Las APIs usan versionado URI:
  /v1/users
  /v2/users

* Solo se versionan controllers y DTOs cuando existen breaking changes.

* Services y repositories deben compartirse siempre que sea posible.

7. Core Module

* Cada módulo tiene un module-core.module.ts.
* Exporta providers compartidos.
* Evita duplicación entre versiones.

8. Principios

* Modular Architecture
* Separation of Concerns
* Reusable Services
* Scalable Structure
* Enterprise Backend Style
* Clean Architecture inspired

Cuando generes código:

* Respeta esta estructura.
* No dupliques lógica innecesariamente.
* Mantén controllers livianos.
* Usa tipado fuerte.
* Usa buenas prácticas de NestJS.
* Mantén compatibilidad con microservicios y APIs versionadas.
