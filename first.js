// First file to run for demo

// Auto-creates a database, kind of equivalent of CREATE DATABASE sample_database
use("sample_database");

// Equivalents of INSERT INTO users
db.users.insertOne({
    first_name: "Jake",
    last_name: "Doe"
});

print("Database users insert complete!");