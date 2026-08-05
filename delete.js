use("sample_database");

// Delete a sample entry
db.users.deleteOne({
    first_name: "Blake"
});

print("Entry deleted!");