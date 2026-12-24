#!/bin/bash

n=5
for ((i = 1; i <= n; i++)); do
  for ((j = 1; j <= n - i; j++)); do
    printf ' '
  done
  for ((j = 1; j <= i; j++)); do
    if ((j == 1)); then
      printf '*'
    else
      printf ' *'
    fi
  done
  printf '\n'
done
