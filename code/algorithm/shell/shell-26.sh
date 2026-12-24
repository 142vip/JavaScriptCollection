#!/bin/bash

awk '$1 == "192.168.1.22" {
  count[$7]++
}
END {
  for (url in count) print count[url], url
}' nowcoder.txt | sort -k1,1nr
