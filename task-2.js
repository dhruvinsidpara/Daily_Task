// Destructing Assignment:

const apiResponse = {
  status: 200,
  data: {
    user: {
      profile: { firstName: "Jane", lastName: "Doe", contact: { email: "jane@example.com" } },
      settings: { theme: "dark", notifications: true }
    },
    meta: { requestId: "abc-123", timestamp: 1706457326 }
  }
};


const {
    data: {
    user: {
        profile: {
            firstName,
            contact: { email }
        },
        settings: { theme: currentTheme = "light" }
    }
}
} = apiResponse;

console.log(firstName, email, currentTheme);
