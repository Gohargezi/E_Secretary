import Doctors from '../models/DoctorsModel.model.js';
import DoctorSchedules  from '../models/DoctorSchedulesModel.model.js' ;
import Appointments from '../models/AppointmentsModel.model.js';

class DoctorsController {
    static showDoctor = async (req , res ) =>{
        const doctor = await Doctors.getById(Number(req.params.id));
        const Schedule = await DoctorSchedules.getSchedulesByDoctor(Number(req.params.id));
        const Appointment = await Appointments.getActiveAppointments(Number(req.params.id));
        res.render('pages/doctor-profile', {
        user: req.patient,
        flashMessages: null,
        doctor : doctor,
        schedule : Schedule,
        appointments : Appointment
        });
    }
}

export default DoctorsController ;