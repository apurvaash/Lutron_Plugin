sap.ui.jsview("lutron.custom.plugin.lutronEngravePlugin.lutronEngravePlugin.view.MainView", {

	getControllerName: function () {
		return "lutron.custom.plugin.lutronEngravePlugin.lutronEngravePlugin.controller.MainView";
	},

	createContent: function (oController) {
        return new sap.m.Panel(this.createId("panel"),{
            accessibleRole: sap.m.PanelAccessibleRole.Region,
            backgroundDesign: sap.m.BackgroundDesign.Transparent,
            content: [
                new sap.m.VBox(this.createId("panelVBox"),{
                    width: "100%",
                    items: [
                        new sap.ui.core.HTML(this.createId("iFrameTag"))
                    ]
                })
            ]
        })
    }
})