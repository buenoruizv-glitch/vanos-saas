@echo off
echo ========================================================
echo 🚀 INICIANDO DESPLIEGUE A PRODUCCION: VanOS 2.0
echo ========================================================
echo.
echo Empaquetando todos los cambios recientes...
git add .

echo.
echo Registrando los cambios (Commit)...
git commit -m "🚀 Deploy: Preparativos finales para produccion (Legal eIDAS, Stripe, UI fixes)"

echo.
echo Subiendo el codigo a GitHub (Push)...
git push

echo.
echo ========================================================
echo ✅ ¡EXCELENTE! Cambios subidos a GitHub con exito.
echo.
echo ☁️  Vercel esta detectando los cambios e iniciando 
echo     el despliegue automatico a Produccion en este momento.
echo.
echo Recuerda asegurarte de tener las variables de entorno
echo configuradas en Vercel (.env.local).
echo ========================================================
echo.
pause
