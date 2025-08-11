Initial Setup and installation


Playwright Official website 
----------------------------------

https://playwright.dev/docs/intro

Pre-requisites:
1. Download and install node js software
2. Download and install vs code studio
3. Create empty folder
4. Open this folder in vs code 
5. Goto terminal and type the following

Installation:
----------------
npm init playwright@latest

 note: This will create package.json file as well as node modules and dummy examples and config.js file. This will also install browsers to run your tests. 
This will initially ask whether you want typescript or javascript 

Run commands:
-----------------

npx playwright test
    Runs the end-to-end tests.

  npx playwright test --ui
    Starts the interactive UI mode.

  npx playwright test --project=chromium
    Runs the tests only on Desktop Chrome.

  npx playwright test example
    Runs the tests in a specific file.

  npx playwright test --debug
    Runs the tests in debug mode.

  npx playwright codegen
    Auto generate tests with Codegen.

