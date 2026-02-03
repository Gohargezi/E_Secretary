import express from 'express';
import PatientsController from '../controllers/Patients.controller.js' ;
import SearchController from '../controllers/Search.controller.js' ;
import DoctorsController from '../controllers/Doctors.controller.js' ;
import Appointments from '../models/AppointmentsModel.model.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.render('pages/home', {
    title: 'Home Page' ,
    user : req.patient ,
    flashMessages : null
  });
});

router.get('/login', (req, res) => {
  res.render('pages/login', {
    title: 'login Page' ,
    user : req.patient ,
    flashMessages : null
  });
});

router.get('/register', (req, res) => {
  res.render('pages/register', {
    title: 'register Page' ,
    user : req.patient ,
    flashMessages : null
  });
});

router.post('/register', PatientsController.patientRegister ) ;

router.post('/login', PatientsController.patientLogin );

router.get('/about', (req, res) => {
  res.render('pages/about', {
    title: 'درباره ما' ,
    user : req.patient ,
    flashMessages : null
  });
});

router.get('/contact', (req, res) => {
  res.render('pages/contact', {
    title: 'تماس با ما' ,
    user : req.patient ,
    flashMessages : null
  });
});

router.get('/search' , SearchController.search) ;

router.get('/doctors/:id', DoctorsController.showDoctor);

router.get('/account' , async (req , res ) => {
  const appointments = await Appointments.getAppointmentsByPatient(req.patient.patient_id) ;
  res.render('pages/appointments-dashboard', {
  user: req.patient,
  flashMessages: null,
  appointments : appointments
  });
});

router.get('/reserve/success', (req, res) => {
  const appointmentId = req.query.appointment_id || 'نامشخص';
  
  res.render('pages/reserve-success', {
    user: req.patient,
    flashMessages: null,
    appointmentId
  });
});

export default router;

