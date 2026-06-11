const trainingPlan = {
  meta: {
    race: "Nobel Canyon 50k",
    location: "San Diego, CA",
    date: "September 5, 2026",
    elevation: "4,180 ft",
    temperature: "~80°F",
    startDate: "June 9, 2026",
    currentMpw: "20-25",
    peakMpw: "50-55",
    peakLongRun: "24 miles"
  },
  
  paceGuide: {
    easy: "10:30-12:00/mi",
    longRun: "11:00-11:30/mi",
    tempo: "8:30-9:00/mi",
    intervals: "8:00-8:30/mi",
    hillSprints: "Max effort (RPE 9)",
    raceFlats: "11:00-12:00/mi",
    raceUphills: "Power hike"
  },

  weeks: [
    {
      number: 1,
      dates: "June 8-14",
      phase: "base",
      miles: "20",
      vert: "1,500",
      focus: "Base week",
      days: [
        { day: "MON", date: "Jun 8", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Jun 9", type: "hills", workout: "Hill reps: 5×1 min hard uphill, easy jog down", miles: "3", vert: "300", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Jun 10", type: "easy", workout: "Easy run + strength", miles: "3", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Jun 11", type: "trail", workout: "Trail run w/ vert", miles: "3", vert: "400", details: ["Moderate effort, technical footing"] },
        { day: "FRI", date: "Jun 12", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Jun 13", type: "long", workout: "Easy trail long run", miles: "11", vert: "800", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Jun 14", type: "rest", workout: "Rest", miles: "0", details: ["Full recovery"] }
      ]
    },
    {
      number: 2,
      dates: "June 15-21",
      phase: "base",
      miles: "23",
      vert: "2,000",
      focus: "Base week",
      days: [
        { day: "MON", date: "Jun 15", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Jun 16", type: "hills", workout: "Hill reps: 6×1 min uphill", miles: "4", vert: "400", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Jun 17", type: "easy", workout: "Easy run + strength", miles: "3", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Jun 18", type: "trail", workout: "Trail run w/ vert", miles: "3", vert: "500", details: ["Moderate effort, technical footing"] },
        { day: "FRI", date: "Jun 19", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Jun 20", type: "long", workout: "Trail long run + vert", miles: "13", vert: "1,100", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Jun 21", type: "rest", workout: "Rest", miles: "0", details: ["Full recovery"] }
      ]
    },
    {
      number: 3,
      dates: "June 22-28",
      phase: "base",
      miles: "26",
      vert: "2,500",
      focus: "Base week",
      days: [
        { day: "MON", date: "Jun 22", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Jun 23", type: "hills", workout: "Hill reps: 4×3 min uphill", miles: "4", vert: "400", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Jun 24", type: "easy", workout: "Easy run + strength", miles: "3", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Jun 25", type: "trail", workout: "Trail run w/ vert", miles: "4", vert: "600", details: ["Moderate effort, technical footing"] },
        { day: "FRI", date: "Jun 26", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Jun 27", type: "long", workout: "Trail long run", miles: "15", vert: "1,500", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Jun 28", type: "rest", workout: "Rest", miles: "0", details: ["Full recovery"] }
      ]
    },
    {
      number: 4,
      dates: "June 29 - July 5",
      phase: "recovery",
      miles: "19",
      vert: "1,500",
      focus: "Recovery week",
      days: [
        { day: "MON", date: "Jun 29", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Jun 30", type: "tempo", workout: "Tempo: 2×8 min comfortably hard", miles: "3", vert: "200", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Jul 1", type: "easy", workout: "Easy run + strength", miles: "3", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Jul 2", type: "trail", workout: "Trail run w/ vert", miles: "2", vert: "300", details: ["Moderate effort, technical footing"] },
        { day: "FRI", date: "Jul 3", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Jul 4", type: "long", workout: "Easy long run (cutback)", miles: "11", vert: "1,000", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Jul 5", type: "rest", workout: "Rest", miles: "0", details: ["Full recovery"] }
      ]
    },
    {
      number: 5,
      dates: "July 6-12",
      phase: "base",
      miles: "28",
      vert: "3,000",
      focus: "Base week",
      days: [
        { day: "MON", date: "Jul 6", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Jul 7", type: "hills", workout: "Hill reps: 5×3 min uphill", miles: "5", vert: "500", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Jul 8", type: "easy", workout: "Easy run + strength", miles: "4", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Jul 9", type: "trail", workout: "Trail run w/ vert", miles: "3", vert: "500", details: ["Moderate effort, technical footing"] },
        { day: "FRI", date: "Jul 10", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Jul 11", type: "long", workout: "Trail long run + vert", miles: "16", vert: "2,000", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Jul 12", type: "rest", workout: "Rest", miles: "0", details: ["Full recovery"] }
      ]
    },
    {
      number: 6,
      dates: "July 13-19",
      phase: "build",
      miles: "32",
      vert: "3,500",
      focus: "Build week",
      days: [
        { day: "MON", date: "Jul 13", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Jul 14", type: "tempo", workout: "Tempo: 3×8 min comfortably hard", miles: "4", vert: "400", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Jul 15", type: "easy", workout: "Easy run + strength", miles: "2", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Jul 16", type: "rest", workout: "Rest (opt. 2–3 mi easy if fresh)", miles: "0", details: ["Protect the weekend back-to-backs"] },
        { day: "FRI", date: "Jul 17", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Jul 18", type: "long", workout: "Technical trail long run", miles: "18", vert: "2,200", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Jul 19", type: "b2b", workout: "B2B — easy, slow, tired legs", miles: "8", vert: "900", details: ["Go EMBARRASSINGLY slow — fatigue resistance, not pace"] }
      ]
    },
    {
      number: 7,
      dates: "July 20-26",
      phase: "build",
      miles: "35",
      vert: "4,000",
      focus: "Build week",
      days: [
        { day: "MON", date: "Jul 20", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Jul 21", type: "hills", workout: "Hill reps: 6×3 min uphill", miles: "4", vert: "400", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Jul 22", type: "easy", workout: "Easy run + strength", miles: "2", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Jul 23", type: "rest", workout: "Rest (opt. 2–3 mi easy if fresh)", miles: "0", details: ["Protect the weekend back-to-backs"] },
        { day: "FRI", date: "Jul 24", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Jul 25", type: "long", workout: "Big-vert trail long run", miles: "20", vert: "2,700", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Jul 26", type: "b2b", workout: "B2B — easy", miles: "9", vert: "900", details: ["Go EMBARRASSINGLY slow — fatigue resistance, not pace"] }
      ]
    },
    {
      number: 8,
      dates: "July 27 - August 2",
      phase: "recovery",
      miles: "25",
      vert: "2,500",
      focus: "Recovery week",
      days: [
        { day: "MON", date: "Jul 27", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Jul 28", type: "tempo", workout: "Tempo: 2×10 min", miles: "3", vert: "200", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Jul 29", type: "easy", workout: "Easy run + strength", miles: "2", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Jul 30", type: "trail", workout: "Trail run w/ vert", miles: "0", details: ["Moderate effort, technical footing"] },
        { day: "FRI", date: "Jul 31", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Aug 1", type: "long", workout: "Easy long run (cutback)", miles: "14", vert: "1,700", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Aug 2", type: "b2b", workout: "B2B — easy", miles: "6", vert: "600", details: ["Go EMBARRASSINGLY slow — fatigue resistance, not pace"] }
      ]
    },
    {
      number: 9,
      dates: "August 3-9",
      phase: "peak",
      miles: "38",
      vert: "4,500",
      focus: "Peak week",
      days: [
        { day: "MON", date: "Aug 3", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Aug 4", type: "hills", workout: "Hills up + controlled downhill reps", miles: "4", vert: "300", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Aug 5", type: "easy", workout: "Easy run + strength", miles: "2", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Aug 6", type: "rest", workout: "Rest (opt. 2–3 mi easy if fresh)", miles: "0", details: ["Protect the weekend back-to-backs"] },
        { day: "FRI", date: "Aug 7", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Aug 8", type: "long", workout: "Race-sim: technical + vert", miles: "22", vert: "3,200", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Aug 9", type: "b2b", workout: "B2B — easy", miles: "10", vert: "1,000", details: ["Go EMBARRASSINGLY slow — fatigue resistance, not pace"] }
      ]
    },
    {
      number: 10,
      dates: "August 10-16",
      phase: "peak",
      miles: "40",
      vert: "5,000",
      focus: "Peak week",
      days: [
        { day: "MON", date: "Aug 10", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Aug 11", type: "tempo", workout: "Tempo: 3×10 min", miles: "4", vert: "300", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Aug 12", type: "easy", workout: "Easy run + strength", miles: "2", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Aug 13", type: "rest", workout: "Rest (opt. 2–3 mi easy if fresh)", miles: "0", details: ["Protect the weekend back-to-backs"] },
        { day: "FRI", date: "Aug 14", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Aug 15", type: "long", workout: "PEAK long run — technical, big vert (full dress rehearsal)", miles: "23", vert: "3,700", details: ["Confidence run — everything you'll do on race day"] },
        { day: "SUN", date: "Aug 16", type: "b2b", workout: "B2B — easy", miles: "11", vert: "1,000", details: ["Go EMBARRASSINGLY slow — fatigue resistance, not pace"] }
      ]
    },
    {
      number: 11,
      dates: "August 17-23",
      phase: "sharpen",
      miles: "34",
      vert: "3,500",
      focus: "Sharpen week",
      days: [
        { day: "MON", date: "Aug 17", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Aug 18", type: "intervals", workout: "5×2 min hard", miles: "3", vert: "300", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Aug 19", type: "easy", workout: "Easy run + strength", miles: "2", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Aug 20", type: "rest", workout: "Rest (opt. 2–3 mi easy if fresh)", miles: "0", details: ["Protect the weekend back-to-backs"] },
        { day: "FRI", date: "Aug 21", type: "rest", workout: "Rest", miles: "0", details: ["Legs fresh for Saturday"] },
        { day: "SAT", date: "Aug 22", type: "long", workout: "Dress rehearsal: race shoes/vest/fuel/timing", miles: "20", vert: "2,500", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Aug 23", type: "b2b", workout: "B2B — easy", miles: "9", vert: "700", details: ["Go EMBARRASSINGLY slow — fatigue resistance, not pace"] }
      ]
    },
    {
      number: 12,
      dates: "August 24-30",
      phase: "taper",
      miles: "24",
      vert: "2,000",
      focus: "Taper week",
      days: [
        { day: "MON", date: "Aug 24", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Aug 25", type: "intervals", workout: "4×2 min snappy (keep legs sharp)", miles: "4", vert: "300", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Aug 26", type: "easy", workout: "Easy run + strength", miles: "3", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Aug 27", type: "rest", workout: "Rest", miles: "0", details: ["Recover for race"] },
        { day: "FRI", date: "Aug 28", type: "easy", workout: "Shakeout 2 mi easy", miles: "2", details: ["Easy/relaxed"] },
        { day: "SAT", date: "Aug 29", type: "long", workout: "Easy taper long run", miles: "13", vert: "1,500", details: ["MOST IMPORTANT SESSION — practice fuel + downhill quads"] },
        { day: "SUN", date: "Aug 30", type: "b2b", workout: "B2B — short easy", miles: "2", vert: "200", details: ["Go EMBARRASSINGLY slow — fatigue resistance, not pace"] }
      ]
    },
    {
      number: 13,
      dates: "August 31 - September 6",
      phase: "race",
      miles: "40",
      vert: "4,700",
      focus: "RACE WEEK",
      days: [
        { day: "MON", date: "Aug 31", type: "rest", workout: "Rest / cross-train", miles: "0", details: ["Bike, swim, mobility, or a climbing day"] },
        { day: "TUE", date: "Sep 1", type: "easy", workout: "30 min easy + 4×20 sec strides", miles: "4", details: ["Quality day — warm up & cool down included"] },
        { day: "WED", date: "Sep 2", type: "easy", workout: "Easy run + strength", miles: "3", details: ["Lower-body + core, 25–30 min"] },
        { day: "THU", date: "Sep 3", type: "rest", workout: "Rest", miles: "0", details: ["Recover for race"] },
        { day: "FRI", date: "Sep 4", type: "easy", workout: "Shakeout 2 mi easy + legs up", miles: "2", details: ["Easy/relaxed"] },
        { day: "SAT", date: "Sep 5", type: "race", workout: "RACE — Noble Canyon 50K (6:30 AM)", miles: "31", vert: "4,700", details: ["Power-hike climbs, run the runnable, send the descent"] },
        { day: "SUN", date: "Sep 6", type: "rest", workout: "Rest", miles: "0", details: ["Full recovery"] }
      ]
    }
  ],

  raceStrategy: {
    preRace: {
      title: "Pre-Race Morning (3-4 hours before start)",
      steps: [
        "Wake up 3-4 hours before gun time",
        "Breakfast: 2 cups oatmeal or white rice + 1 banana + 1 tbsp peanut butter + coffee (if you normally use it)",
        "Drink 16-20 oz water with breakfast",
        "Arrive 60-75 min early for packet pickup, bathroom, warmup",
        "Warmup: 10-min easy jog + dynamic stretches 20 min before start"
      ]
    },
    miles0to10: {
      title: "Miles 0-10: Start SLOW",
      strategy: [
        "11:00-11:30/mi on flats, hike all uphills",
        "You will be passed — that's OK",
        "Patience here saves miles 25-31",
        "Even if you feel great, hold back"
      ]
    },
    miles10to20: {
      title: "Miles 10-20: Find Your Rhythm",
      strategy: [
        "Maintain consistent EFFORT not PACE",
        "Hike uphills, push downhills",
        "Eat every 30-40 min regardless of hunger",
        "Drink at every aid station"
      ]
    },
    miles20to31: {
      title: "Miles 20-31: Stay Strong",
      strategy: [
        "Others fade; you stay steady",
        "Power hike when needed — no ego",
        "Run aid station to aid station mentally",
        "Note: your training prepared you for this"
      ]
    },
    heatManagement: {
      title: "Heat Protocol (~80°F)",
      tips: [
        "Pour water over head and wrists at every aid station",
        "Wear light-colored hat/visor",
        "Consider a cooling towel",
        "If you feel dizzy or stop sweating, slow down and drink immediately"
      ]
    }
  },

  nutritionGuide: {
    duringRuns: [
      "Any run > 60 min: carry water/sports drink",
      "Drink every 15-20 min",
      "Eat gel/chew/real food every 40-45 min starting at 45 min",
      "Practice exact race-day nutrition on long runs"
    ],
    preRun: [
      "60+ min runs: eat 200-300 cal 60-90 min before",
      "Options: oatmeal + banana, toast + PB, rice"
    ],
    realFood: [
      "Banana pieces",
      "Dates",
      "PB&J squares",
      "Rice balls",
      "Boiled potatoes with salt"
    ]
  },

  trainingNotes: {
    weeklyRules: [
      "Never increase mileage >10% week-over-week",
      "If something hurts (not soreness), skip the workout",
      "Sleep is training — 7-9 hours nightly",
      "Hydration: 80-100 oz water/day in July-August"
    ],
    recoveryTools: [
      "Foam rolling: 10 min post-run on calves, quads, IT band, hip flexors",
      "Ice legs after long runs >15 miles for 15 min",
      "Compression socks optional for recovery",
      "Salt tabs on runs >90 min in heat (1 tab every 45-60 min)"
    ],
    trailTips: [
      "Consider trekking poles — practice from Week 5 if using",
      "Trail shoes with good grip — break in by Week 5",
      "Preview Nobel Canyon course segments in Weeks 9-11 if possible",
      "Bring headlamp if race starts at dawn"
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = trainingPlan;
}
