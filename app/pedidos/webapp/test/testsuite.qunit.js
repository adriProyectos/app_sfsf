sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: pedidos",
		defaults: {
			page: "ui5://test-resources/pedidos/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "pedidos/",
				never: "test-resources/pedidos/"
			},
			loader: {
				paths: {
					"pedidos": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for pedidos"
			},
			"integration/opaTests": {
				title: "Integration tests for pedidos"
			}
		}
	};
});
