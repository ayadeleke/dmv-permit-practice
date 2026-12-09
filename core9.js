// Original questions, part 9: "All of the above" and "None of the above" style.
// The page always shows these two options last, whatever the shuffle.
CORE.push(
// ---------- All of the above is correct ----------
["safety","","Which of these can impair your driving?",["All of the above","Alcohol","Some prescription medicines","Lack of sleep"],"Any of them can slow your reactions and judgment."],
["safety","","Which of these are distractions while driving?",["All of the above","Texting","Eating a meal","Programming a GPS"],"Anything that takes your eyes, hands or mind off driving is a distraction."],
["speed","","You should increase your following distance when:",["All of the above","The road is wet","You're following a motorcycle","Someone is tailgating you"],"More space gives you more time to react."],
["rules","","Before changing lanes, you should:",["All of the above","Check your mirrors","Signal","Look over your shoulder at your blind spot"],"Mirrors alone leave blind spots."],
["sharing","","Which pedestrians need extra caution from drivers?",["All of the above","Young children","Older adults","People using a white cane"],"They may be harder to see or slower to cross."],
["safety","","Hydroplaning is more likely when:",["All of the above","You drive fast on wet roads","Your tires are worn","Water is standing on the road"],"Slow down and keep good tires."],
["sharing","","Where are a large truck's blind spots?",["All of the above","Directly behind it","Along both sides","Right in front of the cab"],"If you can't see the driver in their mirror, they can't see you."],
["safety","","Which of these can be signs of carbon monoxide poisoning?",["All of the above","Headache","Drowsiness","Nausea"],"Open a window and get fresh air, and have the exhaust checked."],
["alcohol","","Which of these may be signs of an impaired driver ahead?",["All of the above","Weaving between lanes","Driving far below the limit","Braking for no reason"],"Keep your distance and report them when it's safe."],
["safety","","Which of these help you avoid road rage?",["All of the above","Leaving early so you aren't rushed","Not tailgating","Ignoring rude gestures"],"Stay calm and let others go."],
["safety","","Which of these make night driving harder?",["All of the above","Glare from oncoming lights","Fatigue","Reduced visibility"],"Slow down and leave more space at night."],
["safety","","Before driving after a snowfall, you should:",["All of the above","Clear snow off the roof","Scrape all the windows","Clean your headlights and taillights"],"Snow sliding off your roof can blind you or others."],
["safety","","Which of these can cause a skid?",["All of the above","Braking too hard","Turning too sharply","Speeding up too quickly"],"Smooth inputs keep your tires gripping."],
["safety","","Seat belts help to:",["All of the above","Keep you in your seat during a crash","Keep you in control of the vehicle","Reduce serious injuries"],"Buckle up on every trip."],
["rules","","Which of these are forms of aggressive driving?",["All of the above","Tailgating","Running red lights","Weaving in and out of lanes"],"Aggressive driving causes many crashes."],
["safety","","Which of these can be signs of a tire problem?",["All of the above","Vibration","Pulling to one side","A thumping sound"],"Have your tires checked soon."],
["safety","","If your vehicle breaks down on a highway, you should:",["All of the above","Pull as far off the road as you can","Turn on your hazard lights","Set out warning triangles or flares if it's safe"],"Then stay clear of traffic while you wait for help."],
["signals","","Which of these let other drivers know what you're about to do?",["All of the above","Turn signals","Brake lights","Hand signals"],"Signal early so others can react."],
["sharing","","Which of these road users are most vulnerable in a crash?",["All of the above","Pedestrians","Bicyclists","Motorcyclists"],"They have little protection, so give them extra room."],
["speed","","You need extra space around your vehicle when:",["All of the above","Merging onto a highway","Driving near large trucks","Crossing railroad tracks"],"Space gives you room to react."],

// ---------- None of the above is correct ----------
["safety","","Which of these is a reliable way to stay awake on a long drive?",["None of the above","Turning up the radio","Opening a window","Drinking coffee and pushing on"],"These help only briefly. Stop and rest when you're tired."],
["alcohol","","Which of these will sober you up faster?",["None of the above","Black coffee","A cold shower","Exercise"],"Only time lowers your blood alcohol."],
["rightofway","","Which of these is allowed when pedestrians are in a crosswalk?",["None of the above","Driving through while they cross","Honking to hurry them","Stopping your car on the crosswalk"],"Stop before the crosswalk and wait."],
["rules","","Which of these is a safe place to pass another vehicle?",["None of the above","Near the top of a hill","In an intersection","On a curve with limited view"],"Pass only where you can see far enough ahead and it's legal."],
["parking","","Which of these is allowed directly in front of a fire hydrant?",["None of the above","Parking for five minutes","Parking with your hazard lights on","Parking while you stay in the car"],"Hydrants must be kept clear for firefighters."],
["alcohol","","Which of these drinks is safe to have before driving?",["None of the above","One strong cocktail","A large beer","A big glass of wine"],"Any amount of alcohol can affect you; the safest choice is not to drink."],
["safety","","Which of these is a safe thing to do while driving?",["None of the above","Reading a text at a red light","Holding a phone to your ear","Watching a video"],"Put the phone away until you're parked."],
["rules","","Which of these is a legal reason to drive on the shoulder to pass?",["None of the above","Traffic is moving slowly","You're late","The car ahead is turning left"],"Shoulders are for emergencies, not passing."],

// ---------- All of the above is the trap ----------
["signals","","A steady green light means:",["Go if the way is clear","Go without looking","Speed up to make the light","All of the above"],"Still yield to pedestrians and cars already in the intersection."],
["rules","","A solid yellow line on your side of the center line means:",["Don't pass","You may pass freely","The lane is for turning only","All of the above"],"A broken line on your side means you may pass when safe."],
["signs","","An orange diamond-shaped sign usually warns of:",["A work zone ahead","A school zone","A hospital nearby","All of the above"],"Orange signs are for construction and maintenance areas."],
["safety","","When a police officer stops you, you should:",["Keep your hands where the officer can see them","Get out and walk to the officer","Reach under your seat for papers","All of the above"],"Wait for the officer's instructions."],
["safety","","In fog, you should:",["Use low-beam headlights","Use high beams","Follow the taillights ahead closely","All of the above"],"High beams reflect off fog and make it harder to see."],
["signs","","Which shape is used only for stop signs?",["Octagon","Triangle","Pentagon","All of the above"],"Triangles mean yield; pentagons mark school zones."],

// ---------- None of the above is the trap ----------
["rightofway","","An emergency vehicle with its siren on comes up behind you. You should:",["Pull to the right edge and stop","Speed up to stay ahead","Stop where you are, even in an intersection","None of the above"],"Clear the intersection first, then pull right and stop."],
["sharing","","A ball rolls into the street ahead of you. You should:",["Slow down and watch for a child","Honk and keep going","Swerve around it at speed","None of the above"],"A child may run after it."],
["speed","","In good conditions, a safe following distance is at least:",["3 seconds","1 second","Half a car length","None of the above"],"Use more time in bad weather."],
["rightofway","","At a railroad crossing with no lights or gates, you should:",["Slow down, look and listen for trains","Speed up to cross quickly","Stop on the tracks to look","None of the above"],"Be ready to stop if a train is coming."]
);
