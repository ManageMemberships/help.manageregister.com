---
sidebar_position: 5.5
---

# Cancelling a Card Reader Payment

You can stop a card payment from the Cashier while the card reader is still waiting for the customer's card.

:::note
This is for stores that take cards with a **Stripe** card reader (WisePOS E). Other card terminals work as before and have no **Cancel payment** button.
:::

---

## How to Cancel

1. While the screen shows **WAITING FOR CUSTOMER**, click **Cancel payment**. The button changes to **Cancelling…**.
2. Wait for **Payment cancelled**. The reader clears and the waiting screen closes.
3. The items stay in the cart, so you can take the payment again when you're ready.

On your screen, only the **Cancel payment** button cancels. Clicking anywhere else does nothing.

The customer can also cancel on the reader. You'll then see **Customer cancelled**, and the items stay in the cart.

If the card was already approved when you clicked **Cancel payment**, the sale is saved as normal. To give the money back, open the sale in [Selling History](./selling-history.md) and use **Issue Refund**. If you don't see **Issue Refund**, ask the owner or a manager to do it.

---

## While a Payment Is Waiting

- No other payment can be taken on that page, including cash.
- The keyboard and barcode scanner are paused until the card payment ends.
- In a [split payment](./split-payment.md), cancelling the card part keeps the parts you already added, such as cash.
- If nobody taps a card for 3 minutes, the payment is cancelled automatically.

:::warning
Don't refresh or close the page while a payment is waiting. The reader may keep asking for the card.
:::

---

## What the Messages Mean

| Message | What to do |
|---------|------------|
| "Payment cancelled" | The payment was cancelled. Take payment again when you're ready. |
| "Customer cancelled" | The customer cancelled on the reader. Take payment again when you're ready. |
| "The card is being processed. Wait a moment and try again." | The card is being approved right now. Wait. If the screen still shows **WAITING FOR CUSTOMER**, click **Cancel payment** again. |
| "Timed out waiting for the card reader. The payment was cancelled." | Nobody tapped a card for 3 minutes, so the payment was cancelled. Take payment again when you're ready. |
| "Could not confirm the cancel with Stripe…" | The cancel hasn't gone through yet. Wait a moment, then click **Cancel payment** again. |
| "Card payment in progress" | A card payment is still open on this page. If you see **WAITING FOR CUSTOMER**, wait for the card or click **Cancel payment**. If that screen is gone, don't charge again yet. Check [Selling History](./selling-history.md). If the sale is there, refresh the page. If it isn't, ask the owner to check the payment in Stripe first. |
| "The card was charged (payment …), but the sale may not have been saved…" | Don't charge the customer again. Check [Selling History](./selling-history.md) for the sale. If it isn't there, give the payment number in the message to the owner, so they can check it in Stripe. |
