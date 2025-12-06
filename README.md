
# SauceDemo Automated Checkout Flow – Playwright

This project automates the complete end-to-end checkout flow on the SauceDemo website using Playwright and TypeScript. It is designed to demonstrate a scalable, maintainable test architecture with randomized data selection.

**Created as part of an automation assignment.**

---

## Author
**Shailesh Waghole**

---

## Key Features
* **Page Object Model (POM):** Ensures clean separation of test logic and UI actions.
* **Randomized Testing:** Dynamically selects 3 random products during every run to ensure robust coverage.
* **Data-Driven:** Login credentials and checkout data are managed via external JSON files.
* **Reusable Fixtures:** Custom fixtures used for efficient page object instantiation.
* **HTML Reporting:** Integrated reporting with screenshots and videos on failure.

---

## Tech Stack

| Component | Technology |
| :--- | :--- |
| **Language** | TypeScript |
| **Automation Tool** | Playwright Test |
| **Design Pattern** | Page Object Model (POM) |
| **Reporting** | Playwright HTML Reporter |
| **Package Manager** | npm |

---

## Project Structure

```text
src/
├── data/
│   └── testData.json        # Login credentials & user details
├── pages/
│   ├── loginPage.ts         # Login actions
│   ├── productsPage.ts      # Product selection logic
│   ├── cartPage.ts          # Cart verification
│   └── checkoutPage.ts      # Checkout flow
├── tests/
│   └── checkoutFlow.spec.ts # Main test execution file
├── utils/
│   └── testBase.ts          # Custom fixtures
playwright.config.ts         # Configuration settings
package.json                 # Dependencies
README.md                    # Documentation
````

-----

## Setup & Installation

**1. Clone the repository**

```bash
git clone https://github.com/shailesh6363/saucedemo-checkout-automation.git
cd saucedemo-automation
```

**2. Install dependencies**

```bash
npm install
```

**3. Install Playwright Browsers**

```bash
npx playwright install
```

-----

## Execution Commands

| Action | Command |
| :--- | :--- |
| **Run All Tests (Headless)** | `npx playwright test` |
| **Run with UI (Headed)** | `npx playwright test --headed` |
| **Run Specific Test File** | `npx playwright test src/tests/checkoutFlow.spec.ts` |
| **Run on Chromium Only** | `npx playwright test --project=chromium` |
| **View Report** | `npx playwright show-report` |

-----

## Test Scenario Covered

**Objective:** Validate successful checkout of random items (Positive Flow).

1.  **Login:** Authenticate using valid credentials.
2.  **Selection:** Identify all available items and select **3 random products**.
3.  **Cart:** Add items to cart and validate the cart badge count.
4.  **Checkout:** Enter user details (First Name, Last Name, Zip).
5.  **Completion:** Finish the transaction.
6.  **Validation:** Assert the success message: *"Thank you for your order\!"*

-----

## Reporting

The framework generates a static HTML report after execution.

  * **Success:** detailed logs of steps.
  * **Failure:** captures screenshots and video traces automatically.

To open the report manually:

```bash
npx playwright show-report
```

-----

## Future Enhancements

  * [ ] Add negative test scenarios (e.g., Locked Out User).
  * [ ] Integrate CI/CD pipeline (GitHub Actions).
  * [ ] Enable multi-browser execution (Firefox, WebKit).
  * [ ] Dockerize the test execution environment.
  * [ ] Integrate Allure Reporting for advanced metrics.

-----

```
```