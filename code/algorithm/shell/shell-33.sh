#!/bin/bash

awk '{
  if ($0 ~ /Server version:/) {
    sub(/.*Server version:/, "")
    print "serverVersion:" $0
  } else if ($0 ~ /Server number:/) {
    sub(/.*Server number:/, "")
    print "serverName:" $0
  } else if ($0 ~ /OS Name:/) {
    sub(/.*OS Name:/, "")
    split($0, os, ", OS Version:")
    print "osName:" os[1]
    print "osVersion:" os[2]
  }
}' nowcoder.txt
