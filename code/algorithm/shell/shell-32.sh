#!/bin/bash

awk '$1 == "tcp" && $6 == "ESTABLISHED" {
  split($5, parts, ":")
  if (parts[2] == "3306") {
    ips[parts[1]] = 1
    total++
  }
}
END {
  print "TOTAL_IP", length(ips)
  print "ESTABLISHED", total
  print "TOTAL_LINK", total
}' nowcoder.txt
