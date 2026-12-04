$desktopPath = [System.Environment]::GetFolderPath('Desktop')
$wsh = New-Object -ComObject WScript.Shell

$rootDir = $PSScriptRoot
$shortcutPath = Join-Path $desktopPath "LexFlow Colombia.lnk"
$shortcut = $wsh.CreateShortcut($shortcutPath)
$shortcut.TargetPath = "wscript.exe"
$shortcut.Arguments = "`"$rootDir\abrir_lexflow.vbs`""
$shortcut.WorkingDirectory = $rootDir
$shortcut.Description = "LexFlow Colombia - Plataforma Inteligente de Gestión Jurídica"
$shortcut.IconLocation = "C:\Windows\System32\imageres.dll,15"
$shortcut.Save()

Write-Output "Acceso directo creado con exito en: $shortcutPath"
