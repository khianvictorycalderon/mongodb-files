use("sample_database");

// Inserting multiple entries
db.users.insertMany([
    {
        first_name: "John",
        last_name: "Doe"
    },
    {
        first_name: "Blake",
        last_name: "Doe"
    }
]);

print("Multiple entries inserted!");