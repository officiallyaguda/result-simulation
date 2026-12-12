// Fill these in after following the setup guide. Nothing here is secret.
window.APP_CONFIG = {
  // From Google Cloud, Credentials, OAuth client ID (Web application). Looks like 123456-abc.apps.googleusercontent.com
  googleClientId: "915035451429-317tgdfng3jmocaud73p3v6es5kd8uuu.apps.googleusercontent.com",
  // From Apps Script, Deploy, Web app. Ends with /exec
  scriptUrl: "https://script.google.com/macros/s/AKfycbzU9NvkDzJwMBvrW0rO3CSMB3q8N0uggtHhDUiNTCVFkLze2CJ0zMUXcmgIqgLfJMkaww/exec",
  // Optional. Link to the Google Sheet, shown to administrators.
  sheetUrl: "https://docs.google.com/spreadsheets/d/1iybsJMMm6klTV7RSbKZNEtvkHvCgLJp_eocN2K8Ivu4/edit",
  // Optional. How often the page refreshes, in seconds.
  pollSeconds: 15,
  // Optional. Party logos and candidate photos for the party tiles. Upload the picture files to an images
  // folder in this repository and write their names exactly as uploaded. Anything you leave out is not shown.
  // Square pictures under 300 KB work best.
  logos: {
    APC: "images/apc logo.png", PDP: "images/pdp logo.png", ADC: "images/adc logo.png",
    NDC: "images/ndc logo.png", ADP: "images/adp logo.png", APM: "images/apm logo.png", APP: "images/app logo.png",
    SDP: "images/sdp logo.png", YPP: "images/ypp logo.png", ZLP: "images/zlp logo.png"
  },
  candidates: {
    // Add a photo with photo: "images/apc candidate.jpg" once you have the picture file.
    APC: { name: "Asuquo Ekpenyong", photo: "images/apc candidate.jpg" },
    PDP: { name: "Florence Inyang", photo: "images/pdp candidate.jpg" },
    ADC: { name: "Edet Joseph" },
    NDC: { name: "Egwu Egwu Arong", photo: "images/ndc candidate.jpg" },
    ADP: { name: "Francis Ayi Ukpanyang" },
    APM: { name: "Duke Edem Charles" },
    APP: { name: "Offiong Bassey" },
    SDP: { name: "Effanga Francis" },
    YPP: { name: "Edet Helen Ekanem" },
    ZLP: { name: "Enyenihi Christopher Young" }
  }
};
