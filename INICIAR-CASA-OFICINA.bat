@echo off
cd /d "%~dp0"
title Casa Oficina - Servidor local
if not exist "node_modules" pnpm install
pnpm dev
pause
