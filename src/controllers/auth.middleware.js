import Patients from '../models/PatientsModel.model.js'

export async function authUser (req, res, next) {

    try {
        const token = req.session.auth_token;
        let patient = await Patients.getPatientByToken(token);
        req.patient = patient;
        next();
    } 
    catch (err) {
        req.patient = null ;
        next();
    }
    
}