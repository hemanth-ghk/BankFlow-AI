import { useState } from 'react';
import flagsmith from '@flagsmith/flagsmith';
import {
  FlagsmithProvider,
  useExperiment,
  useFlagsmith,
} from '@flagsmith/flagsmith/react';
import './App.css';

const environmentKey = import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_KEY;

function BankingApp() {
  const sdk = useFlagsmith();
  const experiment = useExperiment('checkout_button');

  const [amount, setAmount] = useState('500');
  const [payment, setPayment] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  const variation = experiment?.value;

  const isDetailed = variation === 'detailed_confirmation';
  const isSimple = variation === 'simple_confirmation';

  function makePayment(e) {
    e.preventDefault();

    if (!amount || Number(amount) <= 0) {
      alert('Enter a valid payment amount.');
      return;
    }

    const id = 'BF' + Math.random().toString(36).slice(2, 10).toUpperCase();

    setTransactionId(id);
    setPayment(true);

    // Record the conversion event for the current experiment identity.
    sdk.trackEvent('payment_completed');
  }

  function resetPayment() {
    setPayment(false);
    setTransactionId('');
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">BankFlow<span>AI</span></div>
        <div className="nav-right">
          <span className="secure">● Secure Demo</span>
          <div className="avatar">H</div>
        </div>
      </nav>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR DIGITAL BANKING EXPERIENCE</p>
            <h1>Welcome back, Hemanth 👋</h1>
            <p className="muted">Manage your money with confidence.</p>
          </div>
          <div className="account-tag">Demo Account</div>
        </section>

        <section className="balance-card">
          <div>
            <p>Available balance</p>
            <h2>₹ 48,250.00</h2>
            <span>•••• •••• •••• 2048</span>
          </div>
          <div className="balance-icon">₹</div>
        </section>

        <section className="content-grid">
          <div className="payment-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">QUICK TRANSFER</p>
                <h2>Make a payment</h2>
              </div>
              <span className="payment-icon">↗</span>
            </div>

            {!payment ? (
              <form onSubmit={makePayment}>
                <label>Recipient</label>
                <div className="input-box">
                  <span>👤</span>
                  <input value="Demo Recipient" readOnly />
                </div>

                <label>Account / UPI ID</label>
                <div className="input-box">
                  <span>▣</span>
                  <input value="demo@bankflow" readOnly />
                </div>

                <label>Payment amount</label>
                <div className="amount-box">
                  <span>₹</span>
                  <input
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>

                <button className="pay-button" type="submit">
                  Continue to payment →
                </button>
                <p className="demo-note">This is a simulated payment. No real money is transferred.</p>
              </form>
            ) : (
              <div className="success-panel">
                <div className="success-icon">✓</div>

                {isDetailed ? (
                  <>
                    <p className="eyebrow">DETAILED CONFIRMATION</p>
                    <h2>Payment successful!</h2>
                    <p className="muted">Your simulated transaction is complete.</p>
                    <div className="receipt">
                      <div><span>Amount paid</span><strong>₹{Number(amount).toFixed(2)}</strong></div>
                      <div><span>Recipient</span><strong>Demo Recipient</strong></div>
                      <div><span>Transaction ID</span><strong>{transactionId}</strong></div>
                      <div><span>Status</span><strong className="green">Successful</strong></div>
                      <div><span>Date</span><strong>{new Date().toLocaleString()}</strong></div>
                    </div>
                  </>
                ) : (
                  <>
                    <h2>Payment successful!</h2>
                    <p>₹{Number(amount).toFixed(2)} sent successfully.</p>
                    <p className="muted">Transaction ID: {transactionId}</p>
                  </>
                )}

                <button className="pay-button" onClick={resetPayment}>
                  Make another payment
                </button>
              </div>
            )}
          </div>

          <aside className="insights-card">
            <p className="eyebrow">BANKFLOW INSIGHTS</p>
            <h2>Smarter banking starts here.</h2>
            <p className="muted">
              We're testing different payment confirmation experiences to
              understand which one gives users greater confidence.
            </p>

            <div className="insight-item">
              <span>⚡</span>
              <div><strong>Fast payments</strong><p>Simple simulated transfers</p></div>
            </div>
            <div className="insight-item">
              <span>🔒</span>
              <div><strong>Secure experience</strong><p>Designed with user trust in mind</p></div>
            </div>
            <div className="insight-item">
              <span>📊</span>
              <div><strong>Experiment-driven</strong><p>Improving through real event measurement</p></div>
            </div>
          </aside>
        </section>

        <section className="experiment-info">
          <div>
            <span className="live-dot"></span>
            <strong>Live A/B Experiment</strong>
          </div>
          <p>
            Assigned experience: {
              isDetailed ? 'Detailed confirmation' :
              isSimple ? 'Simple confirmation' :
              'Control / loading'
            }
          </p>
          <small>Powered by Flagsmith Experimentation</small>
        </section>

        <footer>BankFlow AI © 2026 · Experimental banking prototype · No real transactions</footer>
      </main>
    </div>
  );
}

export default function App() {
  const identity = localStorage.getItem('bankflow_identity') ||
    (() => {
      const id = 'bankflow_user_' + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('bankflow_identity', id);
      return id;
    })();

  if (!environmentKey) {
    return <div className="error">Missing Flagsmith environment key. Check your .env file.</div>;
  }

  return (
    <FlagsmithProvider
      flagsmith={flagsmith}
      options={{
        environmentID: environmentKey,
        identity,
        enableEvents: true,
      }}
    >
      <BankingApp />
    </FlagsmithProvider>
  );
}