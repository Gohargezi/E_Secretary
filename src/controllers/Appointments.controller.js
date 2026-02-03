import Appointments from '../models/AppointmentsModel.model.js';
import Patients from '../models/PatientsModel.model.js'

class AppointmentController {
    static AppointmentsByDoctorAndDate = async (req, res) => {
        try {
                const doctorId = req.query.doctorId;
                const date = req.query.date;
                let appointments = await Appointments.getAppointmentsByDoctorAndDate(doctorId, date);
                for (const appointment of appointments) {
                    const patient = await Patients.findById(appointment.patient_id);
                    if (patient) {
                        appointment.first_name = patient.first_name;
                        appointment.last_name = patient.last_name;
                    } else {
                        appointment.first_name = null;
                        appointment.last_name = null;
                    }
                }
            res.json(appointments);
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ error: "مشکل در دریافت نوبت‌ها" });
        }
    }
}

export default AppointmentController ;