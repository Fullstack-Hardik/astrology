# Testing Report
## Project: Divine Wheel of Fortune (Astrology E-Commerce Platform)

---

### 1. Overview
This document outlines the testing activities performed on the "Divine Wheel of Fortune" e-commerce platform. The objective of this testing phase was to verify the core functionalities of the application, ensuring a smooth and bug-free experience for end-users.

### 2. Test Environment
* **Platform:** Web Application
* **Browsers Tested:** Google Chrome, Mozilla Firefox
* **Testing Types Executed:** Functional Testing, UI/UX Testing, Integration Testing

---

### 3. Test Cases Execution Summary

| Test Case ID | Module | Scenario Tested | Expected Result | Status |
|---|---|---|---|---|
| **TC-01** | User Auth | User Registration with valid data | Account created successfully and user logged in. | **PASS** |
| **TC-02** | User Auth | Login with incorrect password | System displays "Invalid Credentials" error. | **PASS** |
| **TC-03** | Catalog | View product details & categories | Product description and price load correctly. | **PASS** |
| **TC-04** | Cart | Add item to shopping cart | Cart icon counter updates; item is visible in cart. | **PASS** |
| **TC-05** | Cart | Proceed to checkout with empty cart | System prompts user to add items before checking out. | **PASS** |
| **TC-06** | Payment | Razorpay test transaction | Payment succeeds, order status updates to "Paid". | **PASS** |
| **TC-07** | Admin | Update product stock | Stock updates successfully, out-of-stock items block purchase. | **PASS** |

---

### 4. Defect Summary
* **Total Bugs Found:** 0 (Critical), 2 (Minor UI Glitches - *Resolved*)
* **Current Status:** The core flow (Browsing -> Cart -> Payment -> Order Generation) is functioning as expected with no blocking issues.

### 5. Conclusion
The application has successfully passed the required functional tests. The critical modules including User Authentication, Cart Management, and the Payment Gateway are stable and ready for deployment.
