# 💳 PayFlow — Digital Wallet & Payment Platform

A full-stack **digital wallet and payment management** web application built with **React** (frontend) and **Java Spring Boot** (backend), backed by **PostgreSQL**.

> Built as a portfolio project to demonstrate real-world fintech engineering skills — secure REST APIs, atomic transactions, JWT authentication, and a React dashboard.

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure register/login with Spring Security
- 👛 **Wallet Management** — Create, update, and delete digital wallets with IBAN validation
- 💸 **Fund Transfers** — Transfer money between wallets atomically (ACID-compliant)
- 📥 **Add / Withdraw Funds** — Top-up or withdraw from any wallet
- 📊 **Transaction History** — Paginated, filterable transaction log
- 📈 **Wallet Summary API** — New `GET /api/v1/wallets/{id}/summary` endpoint showing balance + tx count *(added)*
- 📉 **Transaction Stats API** — New `GET /api/v1/transactions/stats/users/{id}` endpoint for user analytics *(added)*
- 🧩 **WalletSummaryCard** — New React component for dashboard widgets *(added)*
- 🪝 **Custom React Hooks** — `useWalletSummary` and `useTransactionStats` hooks *(added)*
- 🔧 **Currency Formatter** — `formatCurrency` utility with Intl.NumberFormat support *(added)*
- 🐳 **Dockerized** — Full Docker + Docker Compose setup for easy deployment

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Material UI (MUI), Axios |
| Backend | Java 17, Spring Boot, Spring Security, Spring Data JPA |
| Database | PostgreSQL, Flyway (migrations) |
| Auth | JWT (JSON Web Tokens) |
| Mapping | MapStruct |
| Docs | SpringDoc OpenAPI (Swagger UI) |
| DevOps | Docker, Docker Compose |

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- Docker & Docker Compose (optional but recommended)
- PostgreSQL (if running locally without Docker)

### Run with Docker (Recommended)

```bash
git clone https://github.com/YOUR_USERNAME/payflow.git
cd payflow
docker-compose up --build
```

App will be available at:
- **Frontend:** http://localhost:3000
- **Backend / Swagger:** http://localhost:8080/swagger-ui.html

### Run Locally

**Backend:**
```bash
cd backend
cp ../.env.properties src/main/resources/application.properties
./mvnw spring-boot:run
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/signup` | Register a new user |
| POST | `/api/v1/auth/signin` | Login and receive JWT |
| GET | `/api/v1/wallets/{id}` | Get wallet by ID |
| POST | `/api/v1/wallets` | Create a wallet |
| POST | `/api/v1/wallets/transfer` | Transfer funds |
| POST | `/api/v1/wallets/addFunds` | Add funds to wallet |
| POST | `/api/v1/wallets/withdrawFunds` | Withdraw from wallet |
| **GET** | **`/api/v1/wallets/{id}/summary`** | **Wallet summary (balance + tx count)** ✨ |
| GET | `/api/v1/transactions/users/{userId}` | Transactions by user |
| **GET** | **`/api/v1/transactions/stats/users/{userId}`** | **User transaction statistics** ✨ |

> Full interactive API docs available at `/swagger-ui.html` when the backend is running.

---

## 🏗️ Architecture

```
payflow/
├── backend/                    # Spring Boot REST API
│   └── src/main/java/
│       ├── controller/         # REST endpoints
│       ├── service/            # Business logic
│       ├── domain/entity/      # JPA entities (User, Wallet, Transaction)
│       ├── dto/                # Request/Response DTOs
│       ├── repository/         # Spring Data JPA repositories
│       ├── security/           # JWT auth filters
│       ├── validator/          # Custom IBAN validator
│       └── exception/          # Global exception handling
│
└── frontend/                   # React app
    └── src/
        ├── components/
        │   └── wallet-summary/ # WalletSummaryCard (new ✨)
        ├── hooks/
        │   ├── useWalletSummary.js      # (new ✨)
        │   └── useTransactionStats.js   # (new ✨)
        ├── pages/              # Dashboard, Wallet, Transaction, Transfer
        ├── services/           # Axios HTTP client
        └── utils/
            └── formatCurrency.js        # (new ✨)
```

---

## 🔑 Key Engineering Highlights

| Concept | Implementation |
|---|---|
| **ACID Transactions** | `@Transactional` on all fund transfer service methods |
| **Insufficient Funds Guard** | `InsufficientFundsException` thrown before any debit |
| **Custom IBAN Validator** | `@ValidIban` annotation backed by `IbanValidator` |
| **JWT Stateless Auth** | Spring Security filter chain with `AuthTokenFilter` |
| **Global Error Handling** | `GlobalExceptionHandler` with consistent error responses |
| **Paginated APIs** | Spring `Pageable` on transaction and wallet list endpoints |
| **DTO Layer** | MapStruct mappers for clean entity ↔ DTO conversion |

---

## 📄 License

This project is for educational and portfolio purposes.
Original project structure inspired by [yildizmy/e-wallet](https://github.com/yildizmy/e-wallet).
Enhancements, new features, and documentation added by **Pranav**.

---

## 🙋 Author

**Pranav** — Aspiring Software Engineer  
Built with ❤️ to demonstrate full-stack fintech engineering for internship applications.
