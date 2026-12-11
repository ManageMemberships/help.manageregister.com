---
sidebar_position: 5
---

# Work Order

Work Orders let you track repair jobs, gunsmithing services, and other labor-based work for customers.

---

## Creating a Work Order

1. Go to **Work Orders**.
2. Click **"New work order"**.
3. Fill in the details:
   - **Customer**: Select an existing member or create a new one inline.
   - **Status**: Starts as **Open** by default.
   - **Assigned To**: Choose the technician handling the work.
   - **Notes**: Add customer-facing or internal notes.

---

## Adding Firearms

Each work order can track one or more firearms:

- **Brand** and **Model**
- **Caliber**
- **Serial Number**
- **Condition**

---

## Adding Labor Items

Track labor with hourly billing:

- **Description**: What work is being performed.
- **Hours**: Time spent.
- **Rate**: Hourly rate.
- **Amount**: Automatically calculated from hours and rate.

---

## Status Workflow

Work orders move through these statuses:

| Status | Meaning |
|--------|---------|
| **Open** | Work order created, not yet started |
| **In Progress** | Work is actively being done |
| **Waiting on Parts** | Work is paused until parts arrive |
| **Ready for Pickup** | Work is done and the firearm is waiting for the customer |
| **Completed** | Work is finished |
| **Picked Up** | Customer has retrieved their item |
| **Cancelled** | Work order was cancelled |

The usual flow is **Open** → **In Progress** → **Ready for Pickup** → **Completed** → **Picked Up**. If the job has to wait for parts, move it from **In Progress** to **Waiting on Parts**, then back to **In Progress** when the parts arrive.

### Changing the Status

1. Open the work order.
2. Click **Update Status**.
3. Pick the **New Status**. Add a **Status Change Note** if you want one.

**Update Status** only offers the moves allowed from the current status:

| Current status | Can move to |
|----------------|-------------|
| **Open** | In Progress, Completed, Cancelled |
| **In Progress** | Back to Open, Waiting on Parts, Ready for Pickup, Completed, Cancelled |
| **Waiting on Parts** | Back to In Progress, Completed, Cancelled |
| **Ready for Pickup** | Back to In Progress, Completed, Cancelled |
| **Completed** | Picked Up, Back to In Progress |
| **Picked Up** | Nothing (this is the last step) |
| **Cancelled** | Reopen (goes back to Open) |

The **Started** date is set the first time a work order goes to **In Progress** and stays the same if it goes back to **In Progress** later. If a completed work order goes back to **In Progress**, its **Completed** date is cleared and set again when it is completed.

---

## Customer Notifications

When a work order enters a status, ManageRegister can tell the customer automatically by email, by text, or both. You choose which statuses send a message, and how, in [General Setting](./setting/general-setting.md#work-order-notifications).

### What is sent by default

| Status | Email | Text |
|--------|-------|------|
| **In Progress** | On | Off |
| **Waiting on Parts** | Off | Off |
| **Ready for Pickup** | On | Off |
| **Completed** | On | Off |
| **Picked Up** | Off | Off |
| **Cancelled** | Off | Off |

### How texts work

- Texts are sent through ManageMemberships and cost 1 cent each.
- A text only goes to a customer who is linked to a ManageMemberships member, has a mobile number and hasn't opted out of texts.
- Bundle (family) members and customers who aren't linked to ManageMemberships get email only.
- **Email is the backup for Text.** If a text can't be sent, an email goes instead when the customer has a valid email address, even if **Email** isn't ticked for that status.
- If only **Email** is ticked, no text is tried.
- If both **Email** and **Text** are ticked, the customer gets both.

### Each status is sent once

Each status is sent only once per work order, even if the work order moves back and forth. For example, moving a job from **In Progress** to **Waiting on Parts** and back to **In Progress** doesn't send the In Progress message again.

If nobody could be told (no valid email and no text sent), an **Internal** note of type **Customer contact** is added to the work order's **Timeline & Activity**, saying why. Fix the customer's details, and they are told the next time the work order enters that status.

### What the customer email looks like

The email shows:

- Your shop name and the new status
- A progress tracker: Received, In Progress, Ready for Pickup, Picked Up
- The work order number and details
- The firearm's brand, model, caliber and the work requested

The serial number is never included in the email or the text.

---

## Payment Prompt

When a payment pays off the work order's balance and the work order isn't completed yet, ManageRegister asks:

**Full payment complete. Mark work order complete?**

- **Yes** marks the work order **Completed** and adds the note "Marked complete after full payment" to its **Timeline & Activity**. The customer is told if Completed messages are turned on.
- **No** leaves the work order as it is.

You see this question:

- **At the Cashier**: On the work order, click **Payments** → **Collect Payment** and take the payment at the Cashier. You're brought back to the work order and the question appears there.
- **On a receivable**: Go to **Receivables** and click **Add payment**, either on the receivable's page or on its row in the list.

If the work order was already **Completed**, paying it off moves it to **Picked Up** automatically, as before, and the question doesn't appear.

---

## Quotes & Receipts

- Generate a **quote** to send to the customer before work begins.
- Generate a **receipt** once the work is **Ready for Pickup** or later.
- Both can be emailed directly to the customer.

---

## Work Order List

The list view shows:

- Work order ID
- Customer name
- Number of firearms
- Current status
- Assigned technician
- Quote and final totals
- Created date

By default the list shows all active jobs: **Open**, **In Progress**, **Waiting on Parts** and **Ready for Pickup**. Jobs that are Ready for Pickup stay in the list until they are completed. To see Completed, Picked Up or Cancelled work orders, change the **Status** filter.

---

## Tips

- Always assign a technician so you can track who handled each job.
- Use the notes field to document any special instructions or customer requests.
- Generate quotes before starting work to set expectations with the customer.
- Keep each customer's email address up to date, so status messages can reach them. A phone number typed in the email field can't receive email.
