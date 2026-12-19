// Display edition metadata (Asterisk Desktop 0.76 "APEL ROYAL").
export const edition = {
  version: "0.76",
  tag: "v0.76",
  codename: "APEL ROYAL",
  full: '0.76 "APEL ROYAL"',
};

// Published installers must match the checksums verified by the Pages workflow.
export const build = {
  "tag": "v0.76.0",
  "assets": [
    {
      "platform": "macOS",
      "arch": "arm64",
      "file": "Asterisk-0.76.0-arm64.dmg",
      "sha256": "a342dd4ca0ecd3863fa4ff9cd5fbee048645550c122058b714af1e1bde91c81e",
      "bytes": 143962191
    },
    {
      "platform": "Windows",
      "arch": "x64",
      "file": "Asterisk-Setup-0.76.0-win-x64.exe",
      "sha256": "343a41ee0be23322b382de3bba84a021e09652dad69a1973204efc27a8a026e7",
      "bytes": 127956550
    },
    {
      "platform": "Linux",
      "arch": "x64",
      "file": "Asterisk-0.76.0.AppImage",
      "sha256": "e58226c7e8f70cc645ddfa296f1e2c991682e7516f2a6c44d9ae9f9a35a67830",
      "bytes": 157169067
    },
    {
      "platform": "Linux",
      "arch": "x64",
      "file": "asterisk-desktop_0.76.0_amd64.deb",
      "sha256": "1798073ea3b9a2e0be6f036cca5472b630ba12a5ae90261c0e851c17eb2cb147",
      "bytes": 156516344
    }
  ]
};
