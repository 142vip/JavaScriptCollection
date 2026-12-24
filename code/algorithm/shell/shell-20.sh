#!/bin/bash

awk '{
  line = $0
  gsub(/[^0-9]/, "", line)
  if (length(line) == 1) print $0
}' nowcoder.txt
