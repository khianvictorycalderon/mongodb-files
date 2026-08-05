use("sample_database");

db.users.deleteMany({
  age: { $lt: 18 }
});

print("Age with less than 18 is deleted!");