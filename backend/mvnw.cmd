@echo off
set MVN_VERSION=3.9.6
set MVN_DIR=%USERPROFILE%\.m2\wrapper\dists\maven-3.9.6
if not exist "%MVN_DIR%" (
    echo [Maven Wrapper] Downloading Apache Maven %MVN_VERSION%...
    mkdir "%MVN_DIR%"
    powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://archive.apache.org/dist/maven/maven-3/%MVN_VERSION%/binaries/apache-maven-%MVN_VERSION%-bin.zip' -OutFile '%TEMP%\maven.zip'"
    echo [Maven Wrapper] Extracting Apache Maven...
    powershell -Command "Expand-Archive -Path '%TEMP%\maven.zip' -DestinationPath '%MVN_DIR%' -Force"
    del "%TEMP%\maven.zip"
)

:: Find the bin path
set MVN_BIN=""
for /d %%d in ("%MVN_DIR%\*") do (
    if exist "%%d\bin\mvn.cmd" (
        set MVN_BIN="%%d\bin\mvn.cmd"
    )
)

if %MVN_BIN% == "" (
    echo [Maven Wrapper] Error: Maven binary not found in %MVN_DIR%
    exit /b 1
)

call %MVN_BIN% %*
