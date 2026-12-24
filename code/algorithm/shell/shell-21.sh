#!/bin/bash

awk '{
  num = $0
  result = ""
  while (length(num) > 3) {
    result = "," substr(num, length(num) - 2) result
    num = substr(num, 1, length(num) - 3)
  }
  print num result
}' nowcoder.txt
