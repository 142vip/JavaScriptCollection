#!/bin/bash

awk '{
  count[$2]++
}
END {
  for (word in count) {
    if (count[word] > 1) print count[word], word
  }
}' nowcoder.txt | sort -k1,1n -k2,2
