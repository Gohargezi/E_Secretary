import Specialty from '../models/SpecialtyModel.model.js'
import Province from '../models/ProvinceModel.model.js'

class SearchController {
    static search = async (req , res ) => {
        res.render('pages/search', {
        user: req.patient,
        flashMessages: null,
        specialties: await Specialty.getActiveSpecialties() ,
        provinces: await Province.getAll(),
        query: req.query,
        results : null
        });
    }
}

export default SearchController ; 