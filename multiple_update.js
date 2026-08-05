use("sample_database");

db.users.updateMany(
    { last_name: "Doe" },
    {
        $set: {
            age: 21
        },
        $inc: {
            life_span: -1
        }
    }
);

print("Multiple entries updated!");