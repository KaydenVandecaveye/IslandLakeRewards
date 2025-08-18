run 
```
npx expo prebuild --platform ios --clean
cd ios && open BiteShare.xcworkspace
```

this will open up x code, go to where it says biteshare at the top (right next to the biteshare icon), go to edit scheme, go to run tab, Under the "Info" tab, change "Build Configuration" from "Debug" to "Release"

then run (click the play button). it will take a long fucking time to build and download. You'll need to enter developer mode for this (it walks you through it)
Once it downloads go to general on your phones settings, vpn and device management, and then click backend@biteshareinc.com and trust


export PATH="/Users/erikpeterson/.npm-global/bin:$PATH"
eas build --platform ios --profile production --non-interactive