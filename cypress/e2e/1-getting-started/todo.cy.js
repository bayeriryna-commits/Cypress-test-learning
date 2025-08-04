describe('Password Visibility Test', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/v1/');
  });

  it('Task #1 – Verify password is visible using static variables', () => {
    // ✅ TODO 1:
    // Declare a variable to store the known password value (e.g., 'secret_sauce')
    // ❓ Should this value change? Pick the right variable type.

    // TODO: password = '...';

    const password = 'secret_sauce';
    // ✅ TODO 2:
    // Declare a variable to represent the zero threshold for comparison.
    // ❓ Will this number change during the test?

    const zeroCount = 0;

    // ✅ TODO 3:
    // Use cy.contains() to find elements containing the password text
    // and assign the number of matches to another variable.
    // ❓ Do you expect this variable to be reassigned?

    let count;

    cy.contains(password).then(($elements) => {
      count = $elements.length;
      cy.log(`Found ${count} elements containing the password`);

      // ✅ TODO 4:
      // Assert that count is greater than the zero count
      // ❓ Think about how you’d write this assertion properly
      expect(count).to.be.greaterThan(zeroCount);
    });
  });

  it('Task #1a – Verify login is visible using static variables', () => {
    const user_name = 'performance_glitch_user';
    const zeroCount = 0;
    let count;
    cy.contains(user_name).then(($elements) => {
      count = $elements.length;
      cy.log(`Found ${count} elements containing the user name performance_glitch_user`);
      expect(count).to.be.greaterThan(zeroCount);
    });
  });

  it('Task #2 – Verify password is visible using dynamic DOM extraction', () => {
    // ✅ TODO 1:
    // Declare a variable to store the extracted password from the DOM.
    // Use `.invoke('text')` on `.login_password`, and extract the value.
    // ❓ Choose an appropriate variable type.

    let password = '';

    cy.get('.login_password')
      .invoke('text')
      .then((text) => {
        // Example: "Password for all users:\nsecret_sauce"
        // TODO: Extract password value from the text
        cy.log(`Text: |${text}|`);
        password =  text.split('\n')[2].trim();

        cy.log(`My Extracted password: |${password}|`);

        // ✅ TODO 2:
        // Declare a variable to represent zero count again
        // TODO: zeroCount = ...;
        const zeroCount = 0;
        // ✅ TODO 3:
        // Store the number of matched elements in another variable
        let count;

        cy.contains(password).then(($elements) => {git add
          count = $elements.length;
          cy.log(`Found ${count} elements containing the password`);

          // ✅ TODO 4:
          // Write an assertion to check count is greater than zero
          expect(count).to.be.greaterThan(zeroCount);
        });
      });
  });
});
 