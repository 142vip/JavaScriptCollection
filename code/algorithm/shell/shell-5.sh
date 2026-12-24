#!/bin/bash

awk 'NF == 0 { print NR }' nowcoder.txt
