#!/bin/bash

awk '$4 ~ /\[23\/Apr\/2020:2[0-3]/ {
  ip[$1] = 1
}
END {
  print length(ip)
}' nowcoder.txt
