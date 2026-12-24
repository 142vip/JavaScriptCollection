#!/bin/bash

awk '$1 == "tcp" {
  split($5, parts, ":")
  count[parts[1]]++
}
END {
  for (ip in count) print ip, count[ip]
}' nowcoder.txt | sort -k2,2nr -k1,1r
