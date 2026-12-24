#!/bin/bash

awk '{
  count[substr($4, 14, 5)]++
}
END {
  for (minute in count) print count[minute], minute
}' nowcoder.txt | sort -k1,1nr -k2,2r
