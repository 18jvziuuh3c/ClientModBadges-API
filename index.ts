import definePlugin from "@utils/types"; 

// src/userplugins/ClientModBadges-API/index.ts

// ... (No app.get() code needed) ...

export default definePlugin({
    name: "ClientModBadgesAPI", 
    description: "An API client for the custom badges system.",

    start() {
        console.log("ClientModBadgesAPI started!");
        // If you wanted to open the link when the plugin starts:
        // window.open("https://github.com/domi-btnr/ClientModBadges-API", "_blank"); 
    },

    stop() {
        console.log("ClientModBadgesAPI stopped!");
    },
});
