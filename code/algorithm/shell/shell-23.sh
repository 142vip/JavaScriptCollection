#!/bin/bash

awk '$4 ~ /23\/Apr\/2020/ {
  count[$1]++
}
END {
  for (ip in count) print count[ip], ip
}' nowcoder.txt | sort -k1,1nr
