use("sample_database");

// Equivalent of SELECT * FROM users WHERE = ? something...
print(db.users.findOne({ _id: ObjectId('6a72800a789e1e5feb2250ea') }));
// Returns the user with that ID.