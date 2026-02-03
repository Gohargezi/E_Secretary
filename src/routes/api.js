import express from 'express';
import cors from 'cors';
import CityModel from '../models/CityModel.model.js'
import Doctors from "../models/DoctorsModel.model.js"
import Appointments from '../models/AppointmentsModel.model.js';
import AppointmentController from '../controllers/Appointments.controller.js'
import DoctorSchedules from '../models/DoctorSchedulesModel.model.js'

const router = express.Router();
router.use(cors());
router.use(express.json());


router.get('/cities', async (req, res) => {
  const { province } = req.query;
  res.json(await CityModel.getByProvince(province )) ;
});

router.get('/searchresult', async (req, res) => {
  res.json(await Doctors.searchDoctors(req.query.cityId ,req.query.specialtyId , req.query.name )) ;
});

router.post('/reserve' ,async (req , res ) => {
  req.body.patient_id = req.patient.patient_id ;
  const s = await  Appointments.addAppointment(req.body) ;
  res.json(s) ;
})

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Invalid data' });
  }
  res.json({ message: 'Login success' });
});

router.get('/appointments' , AppointmentController.AppointmentsByDoctorAndDate) ;

export default router;



