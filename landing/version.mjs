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
      "sha256": "ef16731d639e0329a83dca3e032da0b41fa8610fbe163aca40bb94630aa71dc0",
      "bytes": 143921059
    },
    {
      "platform": "Windows",
      "arch": "x64",
      "file": "Asterisk-Setup-0.76.0-win-x64.exe",
      "sha256": "7284238e32689f75d32eeff055935229de22ed3101465be636faa17f040703bd",
      "bytes": 127933266
    },
    {
      "platform": "Linux",
      "arch": "x64",
      "file": "Asterisk-0.76.0.AppImage",
      "sha256": "3e8b1df8ca2df8142e74027156e8a502d9c36b76225066710bbb52c1d9c7bac0",
      "bytes": 157148564
    },
    {
      "platform": "Linux",
      "arch": "x64",
      "file": "asterisk-desktop_0.76.0_amd64.deb",
      "sha256": "c30b539ffd20c19bd730e29dfd435554b0ef16fe56240ea56d2eae372cd9ff9a",
      "bytes": 156493078
    }
  ]
};
