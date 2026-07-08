using {SFSF_ODATA_V2 as ext} from './external/SFSF_ODATA_V2';

service SDService {
    @readonly
    entity Users as select from ext.User {
        key userId,
            username,
            defaultFullName,
            firstName,
            lastName,
            email,
            department,
            division,
            title,
            status,
            city,
            country,
            hireDate
    };
}
