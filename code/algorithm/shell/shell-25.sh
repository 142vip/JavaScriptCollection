#!/bin/bash

awk '{
  count[$1]++
}
END {
  for (ip in count) {
    if (count[ip] > 3) print count[ip], ip
  }
}' nowcoder.txt | sort -k1,1nr
