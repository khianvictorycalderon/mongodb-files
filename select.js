use("sample_database");

// Equivalent of SELECT * FROM users
print(db.users.find().pretty()); // The pretty() just makes formatting clearer