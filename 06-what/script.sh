# the icon service runs, but nothing in this user's session answers. What is there, and does a fresh Safari get further?
ps -axo pid,user,etime,command | grep -i -E "iconserv|lsd$|/lsd |storeuid|coreservicesd" | grep -v grep | cut -c1-150
launchctl print "gui/$(id -u)" 2>/dev/null | grep -i icon | head -5
P=$(pgrep -x iconservicesagent | head -3); for p in $P; do echo "agent $p"; sudo sample "$p" 1 -mayDie 2>/dev/null | sed -n '/Call graph/,/Total number/p' | cut -c1-150 | head -24; done
