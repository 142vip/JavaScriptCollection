#!/bin/bash

awk '{ sum += $6 } END { print sum }' nowcoder.txt
