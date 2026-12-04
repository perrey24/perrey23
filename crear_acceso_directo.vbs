Set wsh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
desktop = wsh.SpecialFolders("Desktop")
rootDir = fso.GetParentFolderName(WScript.ScriptFullName)
Set s = wsh.CreateShortcut(desktop & "\LexFlow Colombia.lnk")
s.TargetPath = "wscript.exe"
s.Arguments = """" & rootDir & "\abrir_lexflow.vbs"""
s.WorkingDirectory = rootDir
s.Description = "LexFlow Colombia - Plataforma Inteligente de Gestion Juridica y Vigilancia Judicial"
s.IconLocation = "shell32.dll,264"
s.Save
