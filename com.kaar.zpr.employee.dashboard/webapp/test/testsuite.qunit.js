sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: com.kaar.zpr.employee.dashboard",
		defaults: {
			page: "ui5://test-resources/com/kaar/zpr/employee/dashboard/Test.qunit.html?testsuite={suite}&test={name}",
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
				only: "com/kaar/zpr/employee/dashboard/",
				never: "test-resources/com/kaar/zpr/employee/dashboard/"
			},
			loader: {
				paths: {
					"com/kaar/zpr/employee/dashboard": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for com.kaar.zpr.employee.dashboard"
			},
			"integration/opaTests": {
				title: "Integration tests for com.kaar.zpr.employee.dashboard"
			}
		}
	};
});
