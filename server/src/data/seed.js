import bcrypt from "bcryptjs";
import connectDatabase from "../config/db.js";
import User from "../models/User.js";
import Item from "../models/Item.js";
import Claim from "../models/Claim.js";
import Notification from "../models/Notification.js";
import ActivityLog from "../models/ActivityLog.js";

const userSeed = [
  ["Campus Admin", "2023000001", "admin", "admin123"],
  ["Asha Verma", "2023001233", "student", "student123"],
  ["Rohan Iyer", "2023001456", "student", "student123"],
  ["Meera Pillai", "2023001890", "student", "student123"],
  ["Arjun Menon", "2023002345", "student", "student123"],
  ["Diya Sen", "2024001111", "student", "student123"],
  ["Kabir Khan", "2024001222", "student", "student123"],
  ["Sneha Rao", "2024001333", "student", "student123"],
  ["Nikhil Das", "2024001444", "student", "student123"],
  ["Priya Shah", "2024001555", "student", "student123"],
];

const itemTemplates = [
  ["Blue Scientific Calculator", "Electronics", "Casio calculator with a cracked top corner.", "lost", "Library", "Near second floor study cubicles", "2026-03-28"],
  ["Black Lenovo Laptop", "Electronics", "Laptop sleeve has a robotics club sticker.", "lost", "Computer Lab", "Lab 3 workstation area", "2026-03-30"],
  ["College ID Card", "ID Cards", "ID belongs to Asha Verma with red lanyard.", "found", "Main Gate", "Security desk pickup", "2026-03-29"],
  ["Grey Water Bottle", "Accessories", "Metal bottle with engraved initials RM.", "found", "Sports Complex", "Kept with basketball coach", "2026-03-31"],
  ["Operating Systems Textbook", "Books", "Brown cover notes inside chapter 4.", "lost", "Academic Block A", "Classroom A-204", "2026-03-25"],
  ["AirPods Case", "Electronics", "White case with a tiny star sticker.", "found", "Cafeteria", "Cash counter storage", "2026-03-26"],
  ["Blue Backpack", "Accessories", "Contains a math notebook and umbrella pocket.", "lost", "Hostel", "Hostel B lobby", "2026-03-27"],
  ["Silver Watch", "Accessories", "Analog watch with leather strap and scratch near dial.", "found", "Auditorium", "Backstage storage tray", "2026-03-24"],
  ["Data Structures Notebook", "Books", "Notebook with yellow sticky tabs and name Rohan.", "found", "Library", "Issue desk drawer", "2026-03-28"],
  ["Samsung Phone", "Electronics", "Blue case, lockscreen wallpaper of mountains.", "lost", "Parking Area", "Bike stand zone C", "2026-03-30"],
  ["USB Drive", "Electronics", "16GB black pen drive labeled Project Viva.", "found", "Computer Lab", "Lab assistant desk", "2026-03-30"],
  ["Purple Hoodie", "Accessories", "Club fest hoodie size M.", "lost", "Cafeteria", "Left on chair near juice stall", "2026-03-22"],
  ["Economics Workbook", "Books", "Workbook has roll number 2024001333 inside.", "lost", "Academic Block B", "Lecture hall B-105", "2026-03-20"],
  ["Hostel Room Key", "Others", "Keychain has a tiny turtle charm.", "found", "Hostel", "Warden office", "2026-03-21"],
  ["Graphics Tablet Pen", "Electronics", "Black stylus for Wacom tablet.", "lost", "Design Studio", "Studio cabinet area", "2026-03-18"],
  ["Red Umbrella", "Accessories", "Foldable umbrella with wooden handle.", "found", "Main Gate", "Security office", "2026-03-18"],
  ["Library Card Holder", "ID Cards", "Transparent holder with bus pass.", "lost", "Library", "Reading hall seat row 5", "2026-03-17"],
  ["Bluetooth Speaker", "Electronics", "Small JBL speaker with blue strap.", "found", "Hostel", "Hostel common room", "2026-03-19"],
  ["Chemistry Record", "Books", "Green practical record with lab stains.", "found", "Academic Block A", "Department office", "2026-03-23"],
  ["Prescription Glasses", "Accessories", "Black frame with rectangular case.", "lost", "Auditorium", "Seat row J", "2026-03-24"],
];

const run = async () => {
  await connectDatabase();

  await Promise.all([
    User.deleteMany({}),
    Item.deleteMany({}),
    Claim.deleteMany({}),
    Notification.deleteMany({}),
    ActivityLog.deleteMany({}),
  ]);

  const users = await Promise.all(
    userSeed.map(async ([name, rollNumber, role, password]) => ({
      name,
      rollNumber,
      role,
      password: await bcrypt.hash(password, 10),
    })),
  );

  const createdUsers = await User.insertMany(users);
  const students = createdUsers.filter((user) => user.role === "student");

  const items = itemTemplates.map(
    ([title, category, description, reportType, location, locationDetail, date], index) => ({
      title,
      category,
      description,
      reportType,
      status: reportType,
      date: new Date(date),
      location,
      locationDetail,
      storageLocation: reportType === "found" ? "Security Office" : "",
      contactPreference: "email",
      imageUrl: "",
      user: students[index % students.length]._id,
    }),
  );

  const createdItems = await Item.insertMany(items);

  const claims = await Claim.insertMany([
    {
      item: createdItems[2]._id,
      claimant: students[0]._id,
      proofDescription: "The card has my photo and a faded barcode on the back.",
      additionalNotes: "I can collect it from the gate office after class.",
      status: "pending",
    },
    {
      item: createdItems[5]._id,
      claimant: students[1]._id,
      proofDescription: "Star sticker on the case and left earbud has a dent.",
      additionalNotes: "",
      status: "approved",
    },
    {
      item: createdItems[8]._id,
      claimant: students[2]._id,
      proofDescription: "My name Rohan is on the first page.",
      additionalNotes: "",
      status: "pending",
    },
    {
      item: createdItems[13]._id,
      claimant: students[3]._id,
      proofDescription: "Turtle charm keychain belongs to my hostel room.",
      additionalNotes: "",
      status: "rejected",
    },
    {
      item: createdItems[17]._id,
      claimant: students[4]._id,
      proofDescription: "Blue strap has my initials etched inside.",
      additionalNotes: "",
      status: "pending",
    },
  ]);

  createdItems[5].status = "claimed";
  await createdItems[5].save();

  await Notification.insertMany([
    {
      user: students[0]._id,
      title: "Match found",
      message: "A found ID card may match your recent report.",
      type: "match",
      link: `/items/${createdItems[2]._id}`,
    },
    {
      user: students[1]._id,
      title: "Claim approved",
      message: "Your claim for the AirPods case was approved.",
      type: "claim",
      link: "/dashboard",
    },
    {
      user: students[2]._id,
      title: "Claim request received",
      message: "Someone requested to claim your notebook.",
      type: "claim",
      link: "/dashboard",
    },
  ]);

  await ActivityLog.insertMany([
    {
      actor: createdUsers[0]._id,
      action: "seed",
      details: "Seed data loaded for demo environment",
    },
    ...claims.map((claim, index) => ({
      actor: claim.claimant,
      action: "seed_claim",
      details: `Seed claim ${index + 1} created`,
    })),
  ]);

  console.log("Seed completed successfully");
  process.exit(0);
};

run().catch((error) => {
  console.error("Seed failed", error);
  process.exit(1);
});
