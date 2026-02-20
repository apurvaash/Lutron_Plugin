sap.ui.jsview("lutron.custom.plugin.lutronEngravePlugin.lutronEngravePlugin.view.MainView", {

    getControllerName: function () {
        return "lutron.custom.plugin.lutronEngravePlugin.lutronEngravePlugin.controller.MainView";
    },

    createContent: function (oController) {
        return new sap.m.Panel(this.createId("panel"), {
            accessibleRole: sap.m.PanelAccessibleRole.Region,
            backgroundDesign: sap.m.BackgroundDesign.Transparent,
            content: [
                new sap.m.VBox(this.createId("panelVBox"), {
                    width: "100%",
                    items: [
                        new sap.m.HBox(this.createId("buttonHbox"), {
                            items: [
                                new sap.m.Button("engrave", {
                                    text: "Engrave",
                                    icon: "sap-icon://fob-watch",
                                    type: sap.m.ButtonType.Emphasized,
                                    visible: true,
                                    //press: oController.engravePressed.bind(oController)
                                }),
                                new sap.m.Button("closeButton", {
                                    text: "Close",
                                    //icon: "sap-icon://fob-watch",
                                    type: sap.m.ButtonType.Emphasized,
                                    visible: true,
                                    //press: oController.engravePressed.bind(oController)
                                }).addStyleClass("sapUiSmallMarginBegin")
                            ]
                        }),


                        new sap.ui.core.HTML(this.createId("iFrameTag"))
                    ]
                })
            ]
        })
    }
})