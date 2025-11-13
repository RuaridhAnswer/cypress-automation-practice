const successUserNames = [
  "standard_user",
  "problem_user",
  "performance_glitch_user",
  "visual_user",
  "error_user"
]

describe("Successful Login", () => {
  beforeEach(() => {
    cy.visit("www.saucedemo.com");
  });

  successUserNames.forEach((successUserName) => {
    it("As a valid user, when I enter the correct username and password, then I can log in and view the inventory page", () => {
      cy.loginUserUI(successUserName, "secret_sauce");
      //Assert
      cy.url().should("eq", "https://www.saucedemo.com/inventory.html");
    });
  });
});

describe("Unsuccessful Logins & Error Messaging", () => {
  beforeEach(() => {
    cy.visit("www.saucedemo.com");
  });
  it("As a locked user, when I enter my credentials correctly, then I receive an error", () => {
    cy.loginUserUI("locked_out_user", "secret_sauce");
    //Assert
    cy.getByTestId("error").should(
      "have.text",
      "Epic sadface: Sorry, this user has been locked out."
    );
  });

  it("As a user, when I enter my credentials incorrectly, then I receive an error", () => {
    cy.loginUserUI("not_a_username", "secret_sauce");
    //Assert
    cy.getByTestId("error").should(
      "have.text",
      "Epic sadface: Username and password do not match any user in this service"
    );
  });

  it("As a user, when I select to login without a username, then I receive an error", () => {
    cy.getByTestId("password").type("secret_sauce");
    cy.getByTestId("login-button").click();
    //Assert
    cy.getByTestId("error").should(
      "have.text",
      "Epic sadface: Username is required"
    );
  });

      it("As a user, when I select to login without a password, then I receive an error", () => {
    cy.getByTestId("username").type("standard_user");
    cy.getByTestId("login-button").click();
    //Assert
    cy.getByTestId("error").should(
      "have.text",
      "Epic sadface: Password is required"
    );
  });

    it("As a user, when I select to login without a username or password, then I receive an error", () => {
    cy.getByTestId("login-button").click();
    //Assert
    cy.getByTestId("error").should(
      "have.text",
      "Epic sadface: Username is required"
    );
  });
});