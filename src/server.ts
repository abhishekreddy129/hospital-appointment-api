import "dotenv/config";
import express from "express";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
}

const app = express();
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

app.use(express.json());

// Home
app.get("/", (req, res) => {
    res.json({
        message: "Hospital Appointment API is running",
    });
});

// Get all patients
app.get("/patients", async (req, res) => {
    try {
        const patients = await prisma.patients.findMany();
        res.json(patients);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Failed to fetch patients",
        });
    }
});

// Get all doctors
app.get("/doctors", async (req, res) => {
    try {
        const doctors = await prisma.doctors.findMany();
        res.json(doctors);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Failed to fetch doctors",
        });
    }
});

// Get all appointments
app.get("/appointments", async (req, res) => {
    try {
        const appointments = await prisma.appointments.findMany();
        res.json(appointments);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Failed to fetch appointments",
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});