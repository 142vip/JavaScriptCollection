#!/bin/bash

awk '{
  vsz += $5
  rss += $6
}
END {
  printf "MEM TOTAL\n"
  printf "VSZ_SUM:%.6gM,RSS_SUM:%.6gM\n", vsz / 1024, rss / 1024
}' nowcoder.txt
