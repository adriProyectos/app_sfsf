sap.ui.define([
	"./BaseController",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator"
], function (BaseController, Filter, FilterOperator) {
	"use strict";

	return BaseController.extend("pedidos.controller.Main", {

		// Cuando el usuario pulsa “Buscar”, UI5 genera un $filter OData y lo envía al backend.
		// CAP reenvía esa consulta a SuccessFactors. Por eso solo usamos campos filtrables en SFSF.
		onSearch: function () {
			const sValue = this.byId("userFilter").getValue();
			const oBinding = this.byId("usersTable").getBinding("items");

			if (sValue) {
				// OR entre campos: si coincide con cualquiera (userId, username, department o division) se devuelve.
				// Campos como defaultFullName/email no son filtrables en el EDMX, y pueden dar error 502.
				oBinding.filter([
					new Filter({
						filters: [
							new Filter("userId", FilterOperator.Contains, sValue),
							new Filter("username", FilterOperator.Contains, sValue),
							new Filter("department", FilterOperator.Contains, sValue),
							new Filter("division", FilterOperator.Contains, sValue)
						],
						and: false
					})
				]);
			} else {
				oBinding.filter([]);
			}
		}

	});
});
