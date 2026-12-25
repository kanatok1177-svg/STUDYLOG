#!/bin/sh
# src を 1つの game.js にまとめる
cd "$(dirname "$0")" && npx esbuild src/main.js --bundle --format=iife --minify --target=safari15 --charset=utf8 --legal-comments=inline --outfile=game.js
