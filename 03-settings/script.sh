"$AX" press Safari AXButton "Continue Session"; sleep 1
"$AX" menu Safari Safari "Settings"; sleep 2
shot 1-settings
"$AX" press Safari AXButton "=Extensions"; sleep 2
shot 2-extensions
tree Safari 2-extensions
