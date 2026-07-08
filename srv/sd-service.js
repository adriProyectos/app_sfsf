const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    // 1. Conectar con SuccessFactors (servicio externo definido en package.json)
    const oSuccessFactors = await cds.connect.to('SFSF_ODATA_V2');

    // 2. Interceptar las lecturas de "Users" (lo que pide el frontend)
    this.on('READ', 'Users', async (req) => {

        // 3. req.query = consulta OData que llega desde UI5 (CAP la traduce a objeto).
        //    Incluye lo que mande el frontend: $top, $skip, $filter, $orderby, $select...
        //    Ejemplo de filtro desde el input de búsqueda:
        //    $filter=contains(userId,'admin') or contains(username,'admin') or ...
        const oQuery = req.query;

        // 4. Reenviar la misma consulta a SuccessFactors (entidad remota: User).
        //    Aquí es donde podrías modificar la lógica antes de llamar al remoto:
        //    - forzar un .limit(20)
        //    - quitar filtros en campos no filtrables
        //    - mapear búsquedas por nombre a firstName/lastName
        //    - filtrar en memoria después del run() si SFSF no lo permite
        const aUsers = await oSuccessFactors.run(oQuery);

        // 5. Devolver el resultado al frontend (la tabla se actualiza sola)
        return aUsers;
    });
});
