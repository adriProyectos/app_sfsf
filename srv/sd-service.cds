// using sd from '../db/schema';

using {API_SALES_ORDER_SRV as ext} from './external/API_SALES_ORDER_SRV';


service SDService {
    entity SalesOrders as projection on ext.SalesOrder
}
