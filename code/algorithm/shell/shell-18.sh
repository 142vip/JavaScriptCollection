#!/bin/bash

awk -F '/' 'NF >= 3 {
  count[$3]++
}
END {
  for (domain in count) print count[domain], domain
}' nowcoder.txt | sort -k1,1nr
