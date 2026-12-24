#!/bin/bash

awk '$1 == "tcp" && $6 == "ESTABLISHED" {
  split($5, parts, ":")
  if (parts[2] == "3306") count[parts[1]]++
}
END {
  for (ip in count) print count[ip], ip
}' nowcoder.txt | sort -k1,1nr
