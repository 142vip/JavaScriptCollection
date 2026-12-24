#!/bin/bash

awk '$9 == "404" && /Baiduspider/ {
  count++
}
END {
  print count + 0
}' nowcoder.txt
