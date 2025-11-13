describe("Inventory Usage", () => {
  beforeEach(() => {
    cy.visit("www.saucedemo.com");
  });
  it("As a valid user, when I enter my credentials correctly, then I can login and view the inventory page", () => {
    cy.loginUserUI("standard_user", "secret_sauce");
    //Assert
    cy.url().should("eq", "https://www.saucedemo.com/inventory.html");
  });
});

// To select each item and see it in the basket
// Use a for each