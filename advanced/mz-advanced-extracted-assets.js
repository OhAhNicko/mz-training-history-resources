// Extracted compatible constants from van.mz.playerAdvanced v4.28.
// These are included so you can host/review the parts used by the Training History fork.

export const VAN_MZ_ADVANCED_SOCCER_BALLS = {
  "green": "data:image/gif;base64,R0lGODlhDAAKAJEDAP///8zM/wAA/////yH5BAEAAAMALAAAAAAMAAoAAAIk3CIpYZ0BABJtxvjMgojTIVwKpl0dCQbQJX3T+jpLNDXGlDUFADs=",
  "red": "data:image/gif;base64,R0lGODlhDAAKAJEDAP////8AAMyZmf///yH5BAEAAAMALAAAAAAMAAoAAAIk3BQZYp0CAAptxvjMgojTEVwKpl0dCQrQJX3T+jpLNDXGlDUFADs=",
  "blue": "data:image/gif;base64,R0lGODlhDAAKAJEDAP///5mZmQAAAP///yH5BAEAAAMALAAAAAAMAAoAAAIk3CIpYZ0BABJtxvjMgojTIVwKpl0dCQbQJX3T+jpLNDXGlDUFADs=",
  "purple": "data:image/gif;base64,R0lGODlhDAAKAJEDAP///5lm/5kzzP///yH5BAEAAAMALAAAAAAMAAoAAAIk3CIpYZ0BABJtxvjMgojTIVwKpl0dCQbQJX3T+jpLNDXGlDUFADs=",
  "x-marker": "data:image/gif;base64,R0lGODlhBgAKAJEDAJnMZpmZmQAAAP///yH5BAEAAAMALAAAAAAGAAoAAAIRXCRhApAMgoPtVXXS2Lz73xUAOw=="
};

export const VAN_MZ_ADVANCED_HOCKEY_BALLS = {
  "green": "data:image/gif;base64,R0lGODlhDAAKALMNAOnt/+Xr/9ri/6/A/6G1/73L/52x/8/Z/4Wf/32Z/1x9/0Rr/x9N/////wAAAAAAACH5BAEAAA0ALAAAAAAMAAoAAAQwsDXD2FJB6sot0UnHLYckdoJ5VmmzWoi0nAuxSIEyW0qxJBrFAAAYKCoaSYgD1EQAADs=",
  "red": "data:image/gif;base64,R0lGODlhDAAKANUkAOXq//8pKunt//ZTVPz19dXZ+tzk/+NAV+bl+Ojs//4wMeWkreXp/f4tLvRMT+Dm/+Xr/7lra/4vMepKSv7///ZRUvz8/tmHhs/Z/+xKSfVeYNCJkfhFRPUxOuBUZvRsb9ri//39//hDQv8oKf///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACH5BAEAACQALAAAAAAMAAoAAAZCQBLpMhqJMgiLkEQoOkeDwnLzdIowwuoTlNUWDRSSF/oIkUQBZ6BRAWiEkIlopPgsEhzPMgIQCBgOEiNLQh1PB4RBADs=",
  "blue": "data:image/gif;base64,R0lGODlhDAAKAMQUALW1teLi4oCAgMDAwB0dHevr6+3t7aCgoDMzM9nZ2bOzs0pKSszMzC0tLX9/f19fXz8/P5qamhISEgAAAP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACH5BAEAABQALAAAAAAMAAoAAAU1IEUpkgQ5hahObNsAatTOTyLOMxHcOKvzvcdB1Oi9FqKCA1I6MR4RlWBgMAwEiIlKJGtFVSEAOw==",
  "purple": "data:image/gif;base64,R0lGODlhDAAKALMNAOnt/+Xr/9ri/6/A/6G1/73L/52x/8/Z/4Wf/32Z/1x9/4tQ/30+/////wAAAAAAACH5BAEAAA0ALAAAAAAMAAoAAAQwsDXD2FJB6sot0UnHLYckdoJ5VmmzWoi0nAuxSIEyW0qxJBrFAAAYKCoaSYgD1EQAADs=",
  "x-marker": "data:image/gif;base64,R0lGODlhBgAKAJEDAJnMZpmZmQAAAP///yH5BAEAAAMALAAAAAAGAAoAAAIRXCRhApAMgoPtVXXS2Lz73xUAOw=="
};

export const VAN_MZ_ADVANCED_TRAINING_LEVEL_WEIGHTS = {
  "t1": 0.645,
  "t2": 1.1,
  "t3": 2.1,
  "t4": 3.4,
  "t5": 4.8,
  "t6": 6.666,
  "t7": 9.1,
  "t8": 12.8,
  "t9": 18.18,
  "t10": 24.0
};

export const VAN_MZ_ADVANCED_SCOUT_CSS = `
/* Extracted compatible styles from van.mz.playerAdvanced that this Training History fork mirrors. */
.gm_scout_h { font-weight: bold; }
.gm_s1 { color: red; }
.gm_s2 { color: darkgoldenrod; }
.gm_s3 { color: blue; }
.gm_s4 { color: fuchsia; }

/* Equivalent classes used by MZ - Player Training History */
.th-skill-potential-hp1, .th-skill-potential-lp1 { color: red; }
.th-skill-potential-hp2, .th-skill-potential-lp2 { color: darkgoldenrod; }
.th-skill-potential-hp3, .th-skill-potential-lp3 { color: blue; }
.th-skill-potential-hp4, .th-skill-potential-lp4 { color: fuchsia; }
.th-skill-potential-hp1, .th-skill-potential-hp2, .th-skill-potential-hp3, .th-skill-potential-hp4 { font-weight: bold; }

`;

export const VAN_MZ_ADVANCED_TRAINING_MARKER_REGEXES = {
  bar_itc: /bar_itc_(\d+)/,
  bar_ycc: /bar_ycc_(\d+)/,
  bar_pos: /bar_pos_(\d+)/,
  bar_neg: /bar_neg_(\d+)/,
  trainingType: /&t=([^)]+)/
};
