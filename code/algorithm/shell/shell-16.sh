#!/bin/bash

awk -F '.' '{
  if (NF != 4) {
    print "error"
    next
  }
  valid = 1
  for (i = 1; i <= 4; i++) {
    if ($i !~ /^[0-9]+$/ || $i < 0 || $i > 255) {
      valid = 0
      break
    }
  }
  print valid ? "yes" : "no"
}' nowcoder.txt
