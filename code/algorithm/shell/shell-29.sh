#!/bin/bash

awk '$1 == "tcp" {
  count[$6]++
}
END {
  for (state in count) print state, count[state]
}' nowcoder.txt | sort -k2,2nr
