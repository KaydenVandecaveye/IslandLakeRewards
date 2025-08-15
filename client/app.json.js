export default {
  "expo": {
    "name": "IslandLakeRewards",
    "slug": "client",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "client",
    "userInterfaceStyle": "automatic",
    "newArchEnabled": true,
    "extra": {
          "EXPO_PUBLIC_FIREBASE_API_KEY": process.env.FIREBASE_API_KEY,
          "EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN": process.env.FIREBASE_AUTH_DOMAIN,
          "EXPO_PUBLIC_FIREBASE_PROJECT_ID": process.env.FIREBASE_PROJECT_ID,
          "EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET": process.env.FIREBASE_STORAGE_BUCKET,
          "EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID": process.env.FIREBASE_MESSAGING_SENDER_ID,
          "EXPO_PUBLIC_FIREBASE_APP_ID": process.env.FIREBASE_APP_ID,
          "EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID": process.env.FIREBASE_MEASUREMENT_ID
        },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.islandlake.app"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "edgeToEdgeEnabled": true,
      "package": "com.islandlakerewards.app"
    },
    "web": {
      "bundler": "metro",
      "output": "static",
      "favicon": "./assets/images/favicon.png"
    },
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 200,
          "resizeMode": "contain",
          "backgroundColor": "#ffffff"
        }
      ]
    ],
    "experiments": {
      "typedRoutes": true
    },
    "extra": {
      "router": {},
      "eas": {
        "projectId": "c40ca85a-d1f9-45b3-a918-60af50372359"
      }
    }
  }
}
