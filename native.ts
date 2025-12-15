// src/userplugins/ClientModBadges-API/native.ts

import * as fs from 'fs';
import * as path from 'path';

/**
 * Attempts to read local user data from a JSON file using Node.js fs.
 * This runs ONLY in the native desktop client environment.
 * @param userId The ID of the user.
 * @returns {Promise<Object | null>} The local badge data object, or null if an error occurs.
 */
export async function getLocalUserData(userId: string): Promise<Object | null> {
    const filePath = path.join(__dirname, "users", `${userId}.json`);
    
    if (fs.existsSync(filePath)) {
        try {
            // Use promises API for async reading, matching modern async code
            const data = await fs.promises.readFile(filePath, "utf8");
            return JSON.parse(data);
        } catch (error) {
            console.error(`Error reading local badge file for ${userId}:`, error);
            return null;
        }
    }
    
    return null;
}

/**
 * Checks and serves a local badge image file if it exists.
 * Note: Returning a path string might need further processing in your main index.ts file 
 * to actually display the image depending on your framework's capabilities.
 * @param clientMod The name of the client mod.
 * @param badgeName The name of the badge.
 * @returns {string | null} The local file path if found, or null.
 */
export function getLocalBadgeImagePath(clientMod: string, badgeName: string): string | null {
    const filePath = path.join(__dirname, "badges", clientMod.toLowerCase(), `${badgeName.split(" ")[0]}.png`);
    
    if (fs.existsSync(filePath)) {
        return filePath;
    } else {
        return null;
    }
}
