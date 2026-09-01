#!/bin/bash

# Greet µüÓ¹nµó×ëê¯¨¹È
curl -X POST http://localhost:8080/greet.v1.GreetService/Greet \
  -H "Content-Type: application/json" \
  -d '{"name": "World"}'
