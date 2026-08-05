use("sample_database");

// Equivalent UPDATE FROM users SET blah blah blah...
db.users.updateOne(
    { first_name: "Blake" },
    {
        $set: {
            age: 21
        },
        $inc: {
            life_span: 1
        }
    }
);

print("Users updated!");