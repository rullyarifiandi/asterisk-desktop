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
      "sha256": "1f9a833c12115e0c719c51c9cdd912013baee6664218b4b4a8002c130d1aca42",
      "bytes": 52056496
    },
    {
      "platform": "Windows",
      "arch": "x64",
      "file": "Asterisk-Setup-0.76.0-win-x64.exe",
      "sha256": "2226d4093ebcc104e0eb1427102c0f37139c37aa4b16c3d946b98201612743df",
      "bytes": 126209214
    },
    {
      "platform": "Linux",
      "arch": "x64",
      "file": "Asterisk-0.76.0.AppImage",
      "sha256": "2c14cd0c0c9de7ea8044f427e14f67961e73bb539d789f6504931b1e039cadca",
      "bytes": 153700811
    },
    {
      "platform": "Linux",
      "arch": "x64",
      "file": "asterisk-desktop_0.76.0_amd64.deb",
      "sha256": "15046719a2926a734f1560134d6d9f4505e80ec96b15afe4fe73ae8adf52afee",
      "bytes": 153056978
    }
  ]
};
