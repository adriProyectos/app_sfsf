/* global QUnit */
sap.ui.define(["pedidos/controller/Main.controller"], function (MainController) {
	"use strict";

	QUnit.module("Main controller");

	QUnit.test("The MainController class has an onSearch method", function (assert) {
		assert.strictEqual(typeof MainController.prototype.onSearch, "function");
	});
});
