# Guest Checkout Form Test Plan

## Application Overview

Site under test: https://practicesoftwaretesting.com (Toolshop v5.0, observed in Chromium).

Scope: only the "Continue as Guest" form on the /checkout page and the confirmation it shows. Search, login, registration, general cart behaviour, billing address and payment are out of scope.

**Safety rule for every scenario: stop before order submission.** Never continue into Billing Address or Payment, and never click or trigger an order-confirming button. The guest form's own "Continue as Guest" button does not place an order.

Seed and starting state: `tests/seed.spec.ts`. Its `guestCheckout` fixture (in `tests/fixtures.ts`) opens the site, adds the first in-stock product to the cart, opens the cart, proceeds, and selects the "Continue as Guest" tab. Each scenario starts from a fresh browser context in that state, so they can run in any order. Test IDs use the `data-test` attribute.

Form as observed:

| Field | data-test | Type | Required marker |
|---|---|---|---|
| Email address * | guest-email | email | `*` and aria-required |
| First name * | guest-first-name | text | `*` and aria-required |
| Last name * | guest-last-name | text | `*` and aria-required |
| Continue as Guest | guest-submit | submit | not applicable |

The form has `novalidate`, so validation messages come from the application. Error elements are `guest-email-error`, `guest-first-name-error` and `guest-last-name-error`. The form has no country, region or other dependent controls.

Confirmed requirement: names made only of spaces must be rejected. The site currently accepts them, so scenario 1.5 is expected to fail until this is fixed.

Unverified (assumptions):
- Submitting with ordinary non-blank names was not run. The accepted state was observed only with whitespace-only names, submitted with the Enter key.
- What "Proceed to checkout" opens, whether guest details survive reload or returning to the step, and whether they prefill later steps were not observed.
- Maximum field lengths, special or non-Latin characters in names, Firefox, WebKit and mobile layouts were not tested.

## Test Scenarios

### 1. Guest checkout form

**Seed:** `tests/seed.spec.ts`

#### 1.1. Empty submission shows all required-field errors

**File:** `tests/guest-checkout/required-fields.spec.ts`

**Steps:**
  1. Starting state: fresh seed state with all three fields empty. Focus Email address, First name and Last name in turn and tab out without typing.
    - expect: No error messages are shown
  2. Click 'Continue as Guest' (guest-submit).
    - expect: guest-email-error reads 'Email is required'
    - expect: guest-first-name-error reads 'First name is required'
    - expect: guest-last-name-error reads 'Last name is required'
    - expect: All three inputs have the is-invalid class and aria-invalid="true"
    - expect: The form stays on screen
  3. Stop. Do not continue to later checkout steps.
    - expect: No order is submitted

#### 1.2. Malformed email addresses are rejected

**File:** `tests/guest-checkout/invalid-email.spec.ts`

**Steps:**
  1. Starting state: fresh seed state. Leave First name and Last name empty throughout, so the form cannot be accepted.
    - expect: The guest form is visible
  2. For each value, fill Email address and click 'Continue as Guest': not-an-email, a@, @example.com, a b@example.com, a@@example.com, a@example..com, a.@example.com
    - expect: Each value shows 'Email format is invalid' in guest-email-error
    - expect: Both name fields show their required messages
  3. Fill Email address with three spaces and click 'Continue as Guest'.
    - expect: guest-email-error reads 'Email is required'
  4. Stop. Do not continue to later checkout steps.
    - expect: No order is submitted

#### 1.3. Field errors clear as the input is corrected

**File:** `tests/guest-checkout/error-clearing.spec.ts`

**Steps:**
  1. Starting state: fresh seed state. Click 'Continue as Guest' with all fields empty.
    - expect: All three required messages are shown
  2. Fill Email address with qa.guest@example.com (observed with a@example.com) without clicking the button.
    - expect: The email error disappears immediately and the email input loses is-invalid
    - expect: Both name errors remain
  3. Assumption, not observed: fill First name with Test, then Last name with Guest, without clicking the button.
    - expect: Each name error disappears as its field is filled
    - expect: The form is not submitted by typing alone
  4. Stop. Do not click the button again or continue to later checkout steps.
    - expect: No order is submitted

#### 1.4. Valid details show the guest confirmation

**File:** `tests/guest-checkout/valid-details.spec.ts`

**Steps:**
  1. Starting state: fresh seed state. Fill Email address with qa.guest@example.com, First name with Test and Last name with Guest.
    - expect: The fields contain the entered values
  2. Click 'Continue as Guest'.
    - expect: The text 'Continuing as guest:' is shown, including qa.guest@example.com
    - expect: A 'Proceed to checkout' button (proceed-2-guest) is shown
    - expect: The URL remains /checkout and the step indicator still marks 'Sign in' as current
    - expect: Assumption: ordinary names behave like the whitespace-only names used when this state was observed, and clicking behaves like pressing Enter
  3. Stop. Do not click 'Proceed to checkout'.
    - expect: No order is submitted

#### 1.5. Whitespace-only names are rejected (currently fails, known defect)

**File:** `tests/guest-checkout/whitespace-names.spec.ts`

**Steps:**
  1. Starting state: fresh seed state. Fill Email address with qa.guest@example.com and both name fields with three spaces.
    - expect: The fields contain the entered values
  2. Press Enter in the Last name field. This submits only the guest identity form, not an order.
    - expect: Required: guest-first-name-error reads 'First name is required', guest-last-name-error reads 'Last name is required', and the form stays on screen
    - expect: Known defect, observed: no name errors; the page shows 'Continuing as guest: (qa.guest@example.com)' with 'Proceed to checkout', and sessionStorage 'guestCheckout' holds the names as three spaces
  3. Stop. Do not click 'Proceed to checkout'.
    - expect: No order is submitted
