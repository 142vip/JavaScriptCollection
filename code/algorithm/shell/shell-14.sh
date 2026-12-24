#!/bin/bash

awk '
NR == 1 { n = $0; next }
{ sum += $0 }
END { printf "%.3f\n", sum / n }
' nowcoder.txt
