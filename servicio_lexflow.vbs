' =====================================================================
' LexFlow Colombia - Servicio Silencioso de Fondo
' Ejecuta el Supervisor Daemon de forma 100% oculta en segundo plano
' =====================================================================
Set WshShell = CreateObject("WScript.Shell")
Set FileSystem = CreateObject("Scripting.FileSystemObject")
rootDir = FileSystem.GetParentFolderName(WScript.ScriptFullName)

WshShell.CurrentDirectory = rootDir
WshShell.Run """" & WshShell.ExpandEnvironmentStrings("%ProgramFiles%") & "\nodejs\node.exe"" daemon.js", 0, False
