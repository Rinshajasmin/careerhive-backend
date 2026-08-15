export class GoogleAccountNotFoundError extends Error {
  code = "google_account_not_found";

  constructor() {
    super(
      "No CareerHive account found with this Google account. Please sign up first."
    );

    this.name = "GoogleAccountNotFoundError";
  }
}