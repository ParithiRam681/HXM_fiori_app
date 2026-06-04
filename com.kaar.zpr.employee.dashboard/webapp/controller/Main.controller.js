sap.ui.define(["./BaseController", "sap/m/MessageBox"], function (BaseController, MessageBox) {
	"use strict";

	return BaseController.extend("com.kaar.zpr.employee.dashboard.controller.Main", {
		sayHello: function () {
			MessageBox.show("Hello World!");
		}
	});
});
