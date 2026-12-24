#!/bin/bash

awk '{
  for (i = 1; i <= NF; i++) {
    if ($i !~ /[bB]/) print $i
  }
}' nowcoder.txt
