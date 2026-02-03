import Patients from '../models/PatientsModel.model.js'

class PatientsController {
    static  patientLogin = async (req, res) => {
        try {
            const { phone, password } = req.body;
            if (!phone || !password) {
                return res.status(400).render('pages/login', {
                    user : null ,
                    flashMessages : {
                        type: 'error',
                        message: 'شماره تلفن و رمز عبور الزامی است'
                        }
                });
            }
            const patient = await Patients.checkPatientLogin(phone, password);
            if (!patient) {
                return res.status(401).render('pages/login', {
                    user: null ,
                    flashMessages : {
                        type: 'error',
                        message: 'شماره تلفن یا رمز عبور اشتباه است'
                        }
                });
            }
            req.session.auth_token = patient.auth_token;
            return res.status(200).render('pages/home', {
                    user: patient ,
                    flashMessages : {
                        type: 'success',
                        message: 'با موفقیت وارد شدید'
                        }
            });

        }
        catch (error) {
            console.error('خطا در لاگین بیمار:', error);
            return res.status(500).render('pages/login', {
                user: null ,
                flashMessages : {
                    type: 'error',
                    message: 'خطایی در سرور رخ داد. دوباره تلاش کنید.'
                    }
            });
        }
    };

    static patientRegister = async (req , res ) => {
        try {
            const patient =  await Patients.addPatient(req.body);
            return res.status(200).render('pages/home', {
                user: patient ,
                flashMessages : {
                    type: 'success',
                    message: 'ثبت نام با موفقیت انجام شد'
                    }
            });
        } 
        catch (error) {
            console.error('Register : ', error);
            return res.status(500).render('pages/register', {
            user: null ,
            flashMessages : {
                type: 'error',
                message: 'خطایی در سرور رخ داد. دوباره تلاش کنید.'
                }
            });
        }
    }
}
export default PatientsController ;