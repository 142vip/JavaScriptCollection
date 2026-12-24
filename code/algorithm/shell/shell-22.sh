#!/bin/bash

awk -F ':' '{
  if (!($1 in values)) {
    order[++n] = $1
    values[$1] = $2
  } else {
    values[$1] = values[$1] "\n" $2
  }
}
END {
  for (i = 1; i <= n; i++) {
    print "[" order[i] "]"
    print values[order[i]]
  }
}' nowcoder.txt
