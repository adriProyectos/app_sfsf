sap.ui.define(["./BaseController", "sap/m/MessageBox"], function (BaseController) {
	"use strict";

	return BaseController.extend("pedidos.controller.Main", {

		onCreateOrder: function () {
			const oModel = this.getView().getModel();
			const oListBinding = oModel.bindList("/SalesOrders");

			oListBinding.create({
				ID: this.byId("id").getValue(),
				orderNumber: this.byId("orderNumber").getValue(),
				customer: this.byId("customer").getValue(),
				status: this.byId("status").getValue(),
				totalAmount: parseFloat(this.byId("totalAmount").getValue())
			});

			// Limpiar inputs
			this.byId("id").setValue("");
			this.byId("orderNumber").setValue("");
			this.byId("customer").setValue("");
			this.byId("status").setValue("");
			this.byId("totalAmount").setValue("");

			// Refrescar tabla
			oModel.refresh();
		},

		onSearch: function () {
			const sValue = this.byId("customerFilter").getValue();
			const oTable = this.byId("ordersTable");
			const oBinding = oTable.getBinding("items");

			if (sValue) {
				const oFilter = new sap.ui.model.Filter(
					"SoldToParty",
					sap.ui.model.FilterOperator.Contains,
					sValue
				);
				oBinding.filter([oFilter]);
			} else {
				oBinding.filter([]);
			}
		}

	});
});
