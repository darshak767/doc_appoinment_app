import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

import userModel from "./models/userModel.js";
import doctorModel from "./models/doctorModel.js";
import appointmentModel from "./models/appointmentModel.js";

const seedDemoData = async () => {
    try {
        console.log("Starting demo data seed...");

        await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`);

        console.log("MongoDB connected");

        // ----------------------------------------------------
        // 1. Find seeded doctors
        // ----------------------------------------------------

        const doctor1 = await doctorModel.findOne({
            email: "richard.james@prescripto.com"
        });

        const doctor2 = await doctorModel.findOne({
            email: "emily.larson@prescripto.com"
        });

        const doctor3 = await doctorModel.findOne({
            email: "sarah.patel@prescripto.com"
        });

        if (!doctor1 || !doctor2 || !doctor3) {
            throw new Error(
                "Doctors not found. Run node seedDoctors.js first."
            );
        }

        // ----------------------------------------------------
        // 2. Create sample patients
        // ----------------------------------------------------

        const patientData = [
            {
                name: "Aarav Shah",
                email: "patient1@prescripto.com",
                password: "patient123",
                phone: "9876543210",
                gender: "Male",
                dob: "15_04_1998",
            },
            {
                name: "Priya Patel",
                email: "patient2@prescripto.com",
                password: "patient123",
                phone: "9876543211",
                gender: "Female",
                dob: "21_08_1996",
            },
            {
                name: "Rahul Mehta",
                email: "patient3@prescripto.com",
                password: "patient123",
                phone: "9876543212",
                gender: "Male",
                dob: "10_02_1995",
            },
            {
                name: "Neha Shah",
                email: "patient4@prescripto.com",
                password: "patient123",
                phone: "9876543213",
                gender: "Female",
                dob: "05_11_1999",
            },
            {
                name: "Karan Patel",
                email: "patient5@prescripto.com",
                password: "patient123",
                phone: "9876543214",
                gender: "Male",
                dob: "19_06_1997",
            }
        ];

        const patients = [];

        for (const patient of patientData) {

            let existingPatient = await userModel.findOne({
                email: patient.email
            });

            if (existingPatient) {
                console.log(`Patient already exists: ${patient.email}`);
                patients.push(existingPatient);
                continue;
            }

            const hashedPassword = await bcrypt.hash(
                patient.password,
                10
            );

            existingPatient = await userModel.create({
                name: patient.name,
                email: patient.email,
                password: hashedPassword,
                phone: patient.phone,
                gender: patient.gender,
                dob: patient.dob,
                address: {
                    line1: "Ahmedabad",
                    line2: "Gujarat"
                }
            });

            console.log(`Created patient: ${patient.name}`);

            patients.push(existingPatient);
        }

        // ----------------------------------------------------
        // 3. Appointment dates
        // Format required by Prescripto:
        // DD_MM_YYYY
        // ----------------------------------------------------

        const today = new Date();

        const getDateString = (daysFromToday) => {
            const date = new Date(today);
            date.setDate(date.getDate() + daysFromToday);

            const day = String(date.getDate()).padStart(2, "0");
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const year = date.getFullYear();

            return `${day}_${month}_${year}`;
        };

        // ----------------------------------------------------
        // 4. Create appointment helper
        // ----------------------------------------------------

        const createAppointment = async ({
            patient,
            doctor,
            slotDate,
            slotTime,
            payment,
            isCompleted,
            cancelled
        }) => {

            const existing = await appointmentModel.findOne({
                userId: patient._id.toString(),
                docId: doctor._id.toString(),
                slotDate,
                slotTime
            });

            if (existing) {
                console.log(
                    `Appointment already exists: ${patient.name} → ${doctor.name}`
                );
                return existing;
            }

            const appointment = await appointmentModel.create({
                userId: patient._id.toString(),
                docId: doctor._id.toString(),

                slotDate,
                slotTime,

                userData: {
                    _id: patient._id,
                    name: patient.name,
                    email: patient.email,
                    image: patient.image,
                    phone: patient.phone,
                    gender: patient.gender,
                    dob: patient.dob,
                    address: patient.address
                },

                docData: {
                    _id: doctor._id,
                    name: doctor.name,
                    email: doctor.email,
                    image: doctor.image,
                    speciality: doctor.speciality,
                    degree: doctor.degree,
                    experience: doctor.experience,
                    about: doctor.about,
                    fees: doctor.fees,
                    address: doctor.address,
                    available: doctor.available
                },

                amount: doctor.fees,
                date: Date.now(),

                cancelled,
                payment,
                isCompleted
            });

            console.log(
                `Created appointment: ${patient.name} → ${doctor.name}`
            );

            return appointment;
        };

        // ----------------------------------------------------
        // 5. Four appointments for Dr. Richard James
        // ----------------------------------------------------

        await createAppointment({
            patient: patients[0],
            doctor: doctor1,
            slotDate: getDateString(-10),
            slotTime: "10:00 AM",
            payment: true,
            isCompleted: true,
            cancelled: false
        });

        await createAppointment({
            patient: patients[1],
            doctor: doctor1,
            slotDate: getDateString(-5),
            slotTime: "11:00 AM",
            payment: true,
            isCompleted: true,
            cancelled: false
        });

        await createAppointment({
            patient: patients[2],
            doctor: doctor1,
            slotDate: getDateString(-2),
            slotTime: "02:00 PM",
            payment: true,
            isCompleted: false,
            cancelled: false
        });

        await createAppointment({
            patient: patients[3],
            doctor: doctor1,
            slotDate: getDateString(2),
            slotTime: "04:00 PM",
            payment: false,
            isCompleted: false,
            cancelled: false
        });

        // ----------------------------------------------------
        // 6. One additional appointment for another doctor
        // ----------------------------------------------------

        await createAppointment({
            patient: patients[4],
            doctor: doctor2,
            slotDate: getDateString(-3),
            slotTime: "12:00 PM",
            payment: true,
            isCompleted: true,
            cancelled: false
        });

        // ----------------------------------------------------
        // 7. Update doctor booked slots
        // ----------------------------------------------------

        const updateSlots = async (doctor) => {

            const appointments = await appointmentModel.find({
                docId: doctor._id.toString()
            });

            const slotsBooked = {};

            appointments.forEach((appointment) => {

                if (!slotsBooked[appointment.slotDate]) {
                    slotsBooked[appointment.slotDate] = [];
                }

                if (
                    !slotsBooked[appointment.slotDate].includes(
                        appointment.slotTime
                    )
                ) {
                    slotsBooked[appointment.slotDate].push(
                        appointment.slotTime
                    );
                }
            });

            await doctorModel.findByIdAndUpdate(
                doctor._id,
                {
                    slots_booked: slotsBooked
                }
            );
        };

        await updateSlots(doctor1);
        await updateSlots(doctor2);
        await updateSlots(doctor3);

        console.log("");
        console.log("==================================");
        console.log("Demo data seeded successfully!");
        console.log("==================================");
        console.log("Patients: 5");
        console.log("Appointments: 5");
        console.log("Dr. Richard James: 4 appointments");
        console.log("Dr. Emily Larson: 1 appointment");
        console.log(`Richard earnings: ₹${doctor1.fees * 3}`);
        console.log("==================================");

    } catch (error) {

        console.error("");
        console.error("SEED ERROR:");
        console.error(error);

    } finally {

        await mongoose.connection.close();

        console.log("MongoDB connection closed");
    }
};

seedDemoData();