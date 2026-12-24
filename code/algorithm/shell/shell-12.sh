#!/bin/bash

awk '{
  line = $0
  gsub(/[^1-5]/, "", line)
  count = length(line)
  printf "line%d number: %d\n", NR, count
  total += count
}
END {
  print "sum is " total
}' nowcoder.txt
