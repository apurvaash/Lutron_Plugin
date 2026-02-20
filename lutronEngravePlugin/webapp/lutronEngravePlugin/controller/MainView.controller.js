sap.ui.define([
    'jquery.sap.global',
    "sap/dm/dme/podfoundation/controller/PluginViewController",
    "sap/ui/model/json/JSONModel"
], function (jQuery, PluginViewController, JSONModel) {
    "use strict";

    return PluginViewController.extend("lutron.custom.plugin.lutronEngravePlugin.lutronEngravePlugin.controller.MainView", {
        onInit: function () {
            PluginViewController.prototype.onInit.apply(this, arguments);



        },




        onAfterRendering: function(){

            //this.getView().byId("backButton").setVisible(this.getConfiguration().backButtonVisible);
            this.getView().byId("closeButton").setVisible(this.getConfiguration().closeButtonVisible);

            

        },

        onBeforeRenderingPlugin: function () {

            const oView = this.getView();
            if (!oView) {
                return;
            }

            var iframeHTML;

            //TODO get it from PPD
            const finalUrl = "https://fadstorage001.azureedge.net/filestorage/logik/lutronViertiBlueprint/vierti-layout-Text-1.0.svg";

            iframeHTML = '<iframe height="1000px" width="100%" src="' + finalUrl + '">';

            const oHtmlControl = this.byId("iFrameTag");
            if (oHtmlControl?.setContent) {
                oHtmlControl.setContent(iframeHTML);
            } else {
                console.error("iFrameTag control not found or doesn't support setContent.");
            }

        },

        isSubscribingToNotifications: function () {

            var bNotificationsEnabled = true;

            return bNotificationsEnabled;
        },


        getCustomNotificationEvents: function (sTopic) {
            //return ["template"];
        },


        getNotificationMessageHandler: function (sTopic) {

            //if (sTopic === "template") {
            //    return this._handleNotificationMessage;
            //}
            return null;
        },

        _handleNotificationMessage: function (oMsg) {

            var sMessage = "Message not found in payload 'message' property";
            if (oMsg && oMsg.parameters && oMsg.parameters.length > 0) {
                for (var i = 0; i < oMsg.parameters.length; i++) {

                    switch (oMsg.parameters[i].name) {
                        case "template":

                            break;
                        case "template2":


                    }



                }
            }

        },


        onExit: function () {
            PluginViewController.prototype.onExit.apply(this, arguments);


        }
    });
});