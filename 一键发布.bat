@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   Publish: Git repo + Netlify website
echo ============================================
echo.

echo [1/4] Sync PDF from site\ to repo root...
if exist "site\*.pdf" (
    copy /Y "site\*.pdf" ".\" >nul 2>nul
    echo   OK
) else (
    echo   WARN: no pdf in site\  -- skipped
)
echo.

echo [2/4] Git commit...
git add -A
git commit -m "chore: update site content" >nul 2>nul
if errorlevel 1 (
    echo   nothing to commit
) else (
    echo   committed
)
echo.

echo [3/4] Push to remote...
git push origin master
git push github master >nul 2>nul
if errorlevel 1 echo   (github remote not configured, skipped)
echo.

echo [4/4] Deploy to Netlify...
pushd "%~dp0site"
call netlify deploy --prod --dir .
if errorlevel 1 (
    echo   retry with npx ...
    call npx netlify-cli deploy --prod --dir .
)
popd
echo.

echo ============================================
echo   Done.  https://chenhongcai.netlify.app/
echo   Tip: press Ctrl+F5 in browser to bypass cache
echo ============================================
start "" "https://chenhongcai.netlify.app/"
pause
