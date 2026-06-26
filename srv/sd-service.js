const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    // this.before('CREATE', 'SalesOrders', async (req) => {
    //     req.data.ID = cds.utils.uuid();

    //     if (!req.data.orderNumber) {
    //         req.error(400, 'El número de pedido es obligatorio');
    //     }
    // });

    const salesSrv = await cds.connect.to('API_SALES_ORDER_SRV');

    this.on('READ', 'SalesOrders', async (req) => {

        const result = await salesSrv.run(
            SELECT.from('SalesOrder').limit(20)
        );

        return result;
    });
});