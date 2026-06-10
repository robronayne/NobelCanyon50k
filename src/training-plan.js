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

  workoutGlossary: {
    mileageNotation: {
      title: "Understanding Mileage (~4 miles, etc.)",
      explanation: "The tilde (~) means 'approximately'. For example, '~4 miles' on a hill sprint day means the TOTAL workout distance including warmup, the hill work itself, and cooldown will be about 4 miles. The exact distance varies based on how far your hill is and your route."
    },
    dynamicDrills: {
      title: "Dynamic Drills (5 minutes)",
      description: "Active stretches done AFTER easy warmup jog, BEFORE hard efforts. These prepare your muscles for intense work.",
      exercises: [
        "Leg swings: 10 each leg (forward/back, then side-to-side)",
        "High knees: 30 seconds of running in place with knees high",
        "Butt kicks: 30 seconds of kicking heels to glutes",
        "A-skips: 2×20 meters of skipping with exaggerated knee drive",
        "Hip circles: 10 each direction (standing on one leg, circle the other)"
      ],
      totalTime: "3-5 minutes total"
    },
    powerHiking: {
      title: "Power Hiking",
      description: "On grades >8-10%, walk briskly with strong arm drive — faster than shuffling. Essential ultra skill: practice it on every trail long run. No ego — elite ultrarunners hike uphills too."
    },
    strides: {
      title: "Strides (What They Are & Exactly How To Do Them)",
      description: "Strides are short, controlled speed bursts done at the END of an easy run — not sprints, just smooth fast running. They keep your legs sharp without adding meaningful fatigue.",
      howTo: [
        "1. Finish your easy run, then find a flat 80-100 meter stretch (a straight road, park path, or track straightaway)",
        "2. Start jogging easy, then gradually accelerate over about 10 seconds until you feel fast but controlled — roughly your 5K effort (NOT a full sprint, think smooth and tall)",
        "3. Hold that pace for 5-10 seconds, then gradually ease off and come to a stop",
        "4. Walk back to your starting point — this is your rest (~60-90 seconds)",
        "5. Repeat 4 times total",
        "Total time added to your run: about 8-10 minutes"
      ],
      whatItShouldFeelLike: "Fast, smooth, and relaxed — like you're running efficiently, not straining. Your form should feel light. If you're gasping or forcing it, you went too hard.",
      whatToAvoid: "Don't sprint all-out. Don't do them at the start of a run. Don't skip the walk-back rest."
    }
  },

  weeks: [
    {
      number: 1,
      dates: "June 9-15",
      phase: "base",
      miles: "~25",
      focus: "Introduce hill work",
      days: [
        { day: "MON", date: "Jun 8", type: "rest", workout: "Pre-Plan", miles: "", details: ["Plan begins Tuesday", "Rest and prepare"] },
        { day: "TUE", date: "Jun 9", type: "hills", workout: "Hill Sprints", miles: "~4", details: ["WU: 1mi easy", "Dynamic drills: 5min", "6×20s uphill sprints (8-10% grade)", "Walk down between", "CD: 1mi easy"] },
        { day: "WED", date: "Jun 10", type: "easy", workout: "Easy Run", miles: "4", details: ["10:30-11:00/mi on flat roads", "Conversational effort", "Focus on relaxed form"] },
        { day: "THU", date: "Jun 11", type: "easy", workout: "Easy Run", miles: "4", details: ["10:30-11:00/mi", "Keep HR low"] },
        { day: "FRI", date: "Jun 12", type: "rest", workout: "Rest", miles: "", details: ["Stretch 10-15min", "Foam roll", "Hydrate"] },
        { day: "SAT", date: "Jun 13", type: "long", workout: "Long Run", miles: "10", details: ["Trail @ 11:00-11:30/mi", "500-700ft gain", "Eat at 45min & 90min", "Drink every 20min"] },
        { day: "SUN", date: "Jun 14", type: "easy", workout: "Recovery", miles: "3", details: ["11:30-12:00/mi very easy", "Run on tired legs"] }
      ]
    },
    {
      number: 2,
      dates: "June 16-22",
      phase: "base",
      miles: "~29",
      focus: "Add intervals",
      days: [
        { day: "MON", date: "Jun 15", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Jun 16", type: "easy", workout: "Easy Run", miles: "5", details: ["10:30-11:00/mi", "4 strides at end"] },
        { day: "WED", date: "Jun 17", type: "intervals", workout: "Intervals", miles: "~6", details: ["WU: 1.5mi easy", "4×800m @ 8:15-8:30/mi", "Rest 90s between", "CD: 1.5mi easy", "4 strides"] },
        { day: "THU", date: "Jun 18", type: "easy", workout: "Easy Run", miles: "4", details: ["11:00/mi easy"] },
        { day: "FRI", date: "Jun 19", type: "rest", workout: "Rest", miles: "", details: ["Foam roll, stretch"] },
        { day: "SAT", date: "Jun 20", type: "long", workout: "Long Run", miles: "12", details: ["Trail @ 11:00-11:30/mi", "700-900ft gain", "Practice power hiking >8%"] },
        { day: "SUN", date: "Jun 21", type: "easy", workout: "Easy Run", miles: "4", details: ["11:30/mi relaxed"] }
      ]
    },
    {
      number: 3,
      dates: "June 23-29",
      phase: "base",
      miles: "~33",
      focus: "First back-to-back",
      days: [
        { day: "MON", date: "Jun 22", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Jun 23", type: "easy", workout: "Medium Run", miles: "6", details: ["10:30/mi with rolling terrain", "4 strides at end"] },
        { day: "WED", date: "Jun 24", type: "hills", workout: "Hills + Tempo", miles: "~7", details: ["WU: 1mi easy", "8×20s uphill sprints", "Easy 5min jog", "2mi tempo @ 8:30-9:00/mi", "CD: 1.5mi"] },
        { day: "THU", date: "Jun 25", type: "easy", workout: "Easy Run", miles: "4", details: ["11:00/mi easy"] },
        { day: "FRI", date: "Jun 26", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "SAT", date: "Jun 27", type: "long", workout: "Long Run", miles: "14", details: ["Trail @ 11:00-11:30/mi", "1,200-1,500ft gain", "Power hike grades >8%", "Start 6-7am"] },
        { day: "SUN", date: "Jun 28", type: "b2b", workout: "Back-to-Back", miles: "4", details: ["11:30/mi easy on tired legs", "First B2B of plan"] }
      ]
    },
    {
      number: 4,
      dates: "June 30 - July 6",
      phase: "deload",
      miles: "~22",
      focus: "Recovery week — let training absorb",
      days: [
        { day: "MON", date: "Jun 29", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Jun 30", type: "easy", workout: "Easy Run", miles: "4", details: ["11:00/mi easy"] },
        { day: "WED", date: "Jul 1", type: "intervals", workout: "Light Intervals", miles: "~5", details: ["WU: 1mi", "3×800m @ 8:30/mi", "Rest 90s", "CD: 1mi"] },
        { day: "THU", date: "Jul 2", type: "easy", workout: "Easy Run", miles: "4", details: ["11:00/mi easy"] },
        { day: "FRI", date: "Jul 3", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "SAT", date: "Jul 4", type: "long", workout: "Long Run ↓", miles: "9", details: ["11:00-11:30/mi flat", "Minimal hills", "Run 9-10am for heat"] },
        { day: "SUN", date: "Jul 5", type: "rest", workout: "Rest", miles: "", details: ["Optional 3mi walk/jog"] }
      ]
    },
    {
      number: 5,
      dates: "July 7-13",
      phase: "build",
      miles: "~37",
      focus: "Build Phase 2 begins",
      days: [
        { day: "MON", date: "Jul 6", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Jul 7", type: "easy", workout: "Medium Run", miles: "6", details: ["10:30/mi rolling terrain", "4 strides"] },
        { day: "WED", date: "Jul 8", type: "intervals", workout: "Intervals", miles: "~8", details: ["WU: 1.5mi", "4×1mi @ 8:30-8:45/mi", "Rest 2min", "CD: 1.5mi", "4 strides"] },
        { day: "THU", date: "Jul 9", type: "easy", workout: "Easy Run", miles: "4", details: ["11:00/mi conversational"] },
        { day: "FRI", date: "Jul 10", type: "hills", workout: "Hill Session", miles: "~5", details: ["WU: 1mi + 5min drills", "8×30s uphill sprints (12-15%)", "2mi easy + 0.5mi CD"] },
        { day: "SAT", date: "Jul 11", type: "long", workout: "Long Run", miles: "16", details: ["Trail @ 11:00-11:30/mi", "1,500-2,000ft gain", "Start 6-7am", "Eat every 40min"] },
        { day: "SUN", date: "Jul 12", type: "b2b", workout: "Back-to-Back", miles: "4", details: ["Trail @ 11:30-12:00/mi"] }
      ]
    },
    {
      number: 6,
      dates: "July 14-20",
      phase: "build",
      miles: "~41",
      focus: "Heat training begins",
      days: [
        { day: "MON", date: "Jul 13", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Jul 14", type: "easy", workout: "Medium Run 🌡", miles: "7", details: ["10:30/mi", "Run 9:30am-12pm for heat", "Extra water"] },
        { day: "WED", date: "Jul 15", type: "tempo", workout: "Tempo + Hills", miles: "~7", details: ["WU: 1.5mi", "3×1mi tempo @ 8:30-9:00/mi", "6×30s hill sprints", "CD: 1mi"] },
        { day: "THU", date: "Jul 16", type: "easy", workout: "Easy Run", miles: "4", details: ["11:00/mi evening run"] },
        { day: "FRI", date: "Jul 17", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "SAT", date: "Jul 18", type: "long", workout: "Long Run", miles: "18", details: ["Trail @ 11:00-11:30/mi", "2,000-2,500ft gain", "Start 5:30-6am", "Carry 1.5-2L water"] },
        { day: "SUN", date: "Jul 19", type: "b2b", workout: "Back-to-Back", miles: "4", details: ["11:30-12:00/mi slow"] }
      ]
    },
    {
      number: 7,
      dates: "July 21-27",
      phase: "build",
      miles: "~46",
      focus: "Highest volume before 2nd de-load",
      days: [
        { day: "MON", date: "Jul 20", type: "rest", workout: "Rest", miles: "", details: ["Optional 2mi walk"] },
        { day: "TUE", date: "Jul 21", type: "easy", workout: "Medium Run", miles: "7", details: ["10:30/mi rolling hills", "4 strides"] },
        { day: "WED", date: "Jul 22", type: "intervals", workout: "Intervals", miles: "~8", details: ["WU: 1.5mi", "6×1,000m @ 8:15/mi", "Rest 90s", "CD: 1.5mi"] },
        { day: "THU", date: "Jul 23", type: "easy", workout: "Easy Heat Run 🌡", miles: "5", details: ["11:00/mi", "Run 10am-12pm", "Extra hydration"] },
        { day: "FRI", date: "Jul 24", type: "hills", workout: "Hill Session", miles: "~5", details: ["WU: 1mi + 5min drills", "10×30s uphill sprints", "2mi easy + 0.5mi CD"] },
        { day: "SAT", date: "Jul 25", type: "long", workout: "Long Run", miles: "20", details: ["Trail @ 11:00-11:30/mi", "2,500-3,000ft gain", "Start 5:30am", "Bring real food", "Power hike all uphills"] },
        { day: "SUN", date: "Jul 26", type: "b2b", workout: "Back-to-Back", miles: "5", details: ["12:00/mi trails slow"] }
      ]
    },
    {
      number: 8,
      dates: "July 28 - August 3",
      phase: "deload",
      miles: "~33",
      focus: "Second de-load before peak",
      days: [
        { day: "MON", date: "Jul 27", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Jul 28", type: "easy", workout: "Easy Run", miles: "5", details: ["11:00/mi easy"] },
        { day: "WED", date: "Jul 29", type: "intervals", workout: "Light Intervals", miles: "~6", details: ["WU: 1mi", "4×800m @ 8:30/mi", "CD: 1mi"] },
        { day: "THU", date: "Jul 30", type: "easy", workout: "Easy Run", miles: "6", details: ["11:00/mi conversational"] },
        { day: "FRI", date: "Jul 31", type: "rest", workout: "Rest", miles: "", details: ["Full rest, extra sleep"] },
        { day: "SAT", date: "Aug 1", type: "long", workout: "Long Run ↓", miles: "13", details: ["Trail @ 11:00-11:30/mi", "1,000-1,200ft gain", "Focus on form"] },
        { day: "SUN", date: "Aug 2", type: "easy", workout: "Easy Run", miles: "4", details: ["11:30/mi recovery"] }
      ]
    },
    {
      number: 9,
      dates: "August 4-10",
      phase: "peak",
      miles: "~52",
      focus: "First peak week — 22mi long run",
      days: [
        { day: "MON", date: "Aug 3", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Aug 4", type: "easy", workout: "Medium Run", miles: "7", details: ["10:30/mi rolling", "4 strides"] },
        { day: "WED", date: "Aug 5", type: "intervals", workout: "Intervals", miles: "~9", details: ["WU: 2mi", "5×1mi @ 8:30/mi", "Rest 2min", "CD: 2mi"] },
        { day: "THU", date: "Aug 6", type: "easy", workout: "Easy Heat Run 🌡", miles: "6", details: ["11:00/mi", "Run 10am-12pm", "Drink 16-20oz before"] },
        { day: "FRI", date: "Aug 7", type: "hills", workout: "Hill Session", miles: "~6", details: ["WU: 1mi + 5min drills", "10×30s uphill sprints", "2mi easy + 1mi CD"] },
        { day: "SAT", date: "Aug 8", type: "long", workout: "Long Run", miles: "22", details: ["Trail @ 11:00-11:30/mi", "3,000-3,500ft gain", "Start 5am — race simulation", "Wear race gear", "Full nutrition"] },
        { day: "SUN", date: "Aug 9", type: "b2b", workout: "Back-to-Back", miles: "5", details: ["12:00/mi trails easy"] }
      ]
    },
    {
      number: 10,
      dates: "August 11-17",
      phase: "peak",
      miles: "~55",
      focus: "Peak week — 24mi long run (peak)",
      days: [
        { day: "MON", date: "Aug 10", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Aug 11", type: "easy", workout: "Medium Run", miles: "7", details: ["10:30/mi rolling", "4 strides"] },
        { day: "WED", date: "Aug 12", type: "tempo", workout: "Tempo Intervals", miles: "~9", details: ["WU: 2mi", "3×2mi tempo @ 8:45-9:00/mi", "Rest 2min", "CD: 2mi"] },
        { day: "THU", date: "Aug 13", type: "easy", workout: "Easy Run", miles: "6", details: ["11:00/mi conversational"] },
        { day: "FRI", date: "Aug 14", type: "hills", workout: "Hill Session", miles: "~6", details: ["WU: 1mi + 5min drills", "12×30s uphill sprints", "2mi easy + 1mi CD"] },
        { day: "SAT", date: "Aug 15", type: "long", workout: "Long Run", miles: "24", details: ["Trail @ 11:00-12:00/mi", "3,500-4,000ft gain — near full race elevation", "Start 5am", "Peak long run", "Full race simulation", "Same shoes, pack, nutrition as race day"] },
        { day: "SUN", date: "Aug 16", type: "b2b", workout: "Back-to-Back", miles: "5", details: ["12:00/mi trails very easy"] }
      ]
    },
    {
      number: 11,
      dates: "August 18-24",
      phase: "peak",
      miles: "~52",
      focus: "Final peak week — 22mi long run",
      days: [
        { day: "MON", date: "Aug 17", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Aug 18", type: "easy", workout: "Medium Run", miles: "7", details: ["10:30/mi", "4 strides"] },
        { day: "WED", date: "Aug 19", type: "intervals", workout: "Intervals", miles: "~9", details: ["WU: 2mi", "6×1mi @ 8:30/mi", "Rest 2min", "CD: 2mi"] },
        { day: "THU", date: "Aug 20", type: "easy", workout: "Easy Heat Run 🌡", miles: "6", details: ["11:00/mi", "Final heat run 10am-12pm"] },
        { day: "FRI", date: "Aug 21", type: "hills", workout: "Hill Session", miles: "~6", details: ["WU: 1mi + 5min drills", "10×30s uphill sprints", "2mi easy + 1mi CD"] },
        { day: "SAT", date: "Aug 22", type: "long", workout: "Long Run", miles: "22", details: ["Trail @ 11:00-12:00/mi", "3,000-3,500ft gain", "Start 5am", "Focus on pacing discipline", "Start slower than feels natural"] },
        { day: "SUN", date: "Aug 23", type: "b2b", workout: "Back-to-Back", miles: "5", details: ["12:00/mi easy trails"] }
      ]
    },
    {
      number: 12,
      dates: "August 25-31",
      phase: "taper",
      miles: "~33",
      focus: "Taper — trust the training",
      days: [
        { day: "MON", date: "Aug 24", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Aug 25", type: "easy", workout: "Easy Run", miles: "5", details: ["10:30/mi", "Keep legs fresh"] },
        { day: "WED", date: "Aug 26", type: "intervals", workout: "Light Intervals", miles: "~7", details: ["WU: 1.5mi", "4×1mi @ 8:45/mi", "Rest 90s", "CD: 1.5mi", "4 strides"] },
        { day: "THU", date: "Aug 27", type: "easy", workout: "Easy Run", miles: "4", details: ["11:00/mi conversational"] },
        { day: "FRI", date: "Aug 28", type: "rest", workout: "Rest", miles: "", details: ["Focus on sleep & nutrition", "Start carb-loading"] },
        { day: "SAT", date: "Aug 29", type: "long", workout: "Medium-Long", miles: "13", details: ["Trail @ 11:00/mi easy", "1,000-1,200ft gain", "Last long run — keep it comfortable"] },
        { day: "SUN", date: "Aug 30", type: "easy", workout: "Easy Run", miles: "4", details: ["11:30/mi short & relaxed"] }
      ]
    },
    {
      number: 13,
      dates: "September 1-5",
      phase: "race",
      miles: "~6 + race",
      focus: "Race Week — stay fresh & confident",
      days: [
        { day: "MON", date: "Aug 31", type: "rest", workout: "Rest", miles: "", details: ["Full rest"] },
        { day: "TUE", date: "Sep 1", type: "easy", workout: "Shakeout", miles: "3", details: ["11:00/mi easy", "4 strides at end", "Lay out all race gear"] },
        { day: "WED", date: "Sep 2", type: "rest", workout: "Rest", miles: "", details: ["Full rest", "Confirm race logistics", "Prep drop bags"] },
        { day: "THU", date: "Sep 3", type: "rest", workout: "Rest", miles: "", details: ["Full rest", "Plan race morning timeline"] },
        { day: "FRI", date: "Sep 4", type: "easy", workout: "Shakeout", miles: "2", details: ["Morning only: 2mi @ 11:00/mi", "4 strides", "Carb-rich meals all day", "Sleep 9-9:30pm"] },
        { day: "SAT", date: "Sep 5", type: "race", workout: "RACE DAY", miles: "31", details: ["Nobel Canyon 50k", "Wake 3-4hrs before start", "Start SLOW", "Power hike uphills", "Stay cool & hydrated"] },
        { day: "SUN", date: "Sep 6", type: "rest", workout: "Celebrate!", miles: "", details: ["You did it! 🎉"] }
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
