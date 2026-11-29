# BankFlow AI – Intelligent Banking Experience Optimizer

BankFlow AI is a simulated banking application that uses Flagsmith Experimentation to test different payment confirmation experiences and understand how interface design can influence user confidence and payment completion.

## Problem Statement

Banking applications need clear and trustworthy payment confirmation experiences. A confusing or incomplete confirmation can reduce user confidence.

BankFlow AI explores whether a detailed payment receipt can provide a better experience than a simple payment confirmation.

## Solution

BankFlow AI provides a simulated banking dashboard with a payment interface and dynamically assigned confirmation experiences using Flagsmith.

## Technology Stack

- React.js
- JavaScript
- Vite
- CSS
- Flagsmith Experimentation

## Experiment Design

**Experiment:** BankFlow AI - Payment Confirmation A/B Experiment

**Hypothesis:** A detailed payment confirmation experience will increase successful payment completions compared to a simple confirmation experience.

**Feature Flag:** `checkout_button`

### Variations

| Variation | Experience |
|---|---|
| Control | Basic confirmation |
| Variant 1 | Simple confirmation |
| Variant 2 | Detailed confirmation with transaction receipt |

**Traffic allocation:**
- Control: 34%
- Variant 1: 33%
- Variant 2: 33%

## Primary Metric

**Payment Completion Rate**

Event tracked: `payment_completed`

The experiment measures whether users complete the simulated payment after experiencing the assigned confirmation design.

## Key Features

- Banking dashboard interface
- Simulated payment transfers
- Dynamic confirmation experiences
- Flagsmith feature flag integration
- Experiment identity assignment
- Payment completion event tracking
- Detailed transaction receipt

## Run Locally

Clone the repository:

```bash
git clone https://github.com/hemanth-ghk/BankFlow-AI.git
cd BankFlow-AI
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_FLAGSMITH_ENVIRONMENT_KEY=YOUR_CLIENT_SIDE_ENVIRONMENT_KEY
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173/`.

## Experiment Status

The Flagsmith experiment is configured and running. Results are still being collected. No statistically significant winning variation has been established.

## Disclaimer

BankFlow AI is an experimental prototype created for hackathon demonstration purposes. All payments, account balances, and transaction details are simulated. No real money or banking information is involved.

## Author

Hemanth Kumar Garlapati

GitHub: https://github.com/hemanth-ghk