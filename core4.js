// Original questions, part 4: scanning, lane use, intersections, turns, passing, hills,
// night and weather, vulnerable road users, large vehicles, emergencies, vehicle care,
// driver condition, parking, alcohol and drugs, and newer vehicle technology.
CORE.push(
// ---------- Seeing and scanning ----------
["safety","","How far ahead should you look when driving in town?",["About 12 to 15 seconds ahead","Only at the car in front","About 2 seconds ahead","As far as the horizon only"],"Looking far ahead gives you time to spot and avoid problems."],
["safety","","What is the best way to keep your eyes moving while driving?",["Scan ahead, to the sides and in your mirrors every few seconds","Stare at the center of your lane","Watch only the car ahead","Look at the dashboard often"],"A fixed stare makes you miss hazards at the edges."],
["safety","","Before you slow down or stop, you should check:",["Your rearview mirror for traffic behind you","Your fuel gauge","The radio","Your phone"],"Knowing what is behind you helps avoid rear-end crashes."],
["safety","","A blind spot is:",["An area around your vehicle you can't see in your mirrors","The area right in front of your bumper only","A dark stretch of road","A spot where signs are missing"],"Turn your head to check blind spots before changing lanes."],
["safety","","Before backing up, why should you walk around your vehicle when possible?",["Small children or objects may be hidden behind it","It warms the engine","It is required at every stop","It cleans the mirrors"],"Rear cameras and mirrors can't show everything."],
["safety","","When approaching an intersection, you should look:",["Left, ahead, right, and left again","Only straight ahead","Only to the right","Only at the signal"],"Traffic from the left reaches you first."],
["safety","","Why are intersections especially dangerous?",["Many vehicles and people cross paths there","Speed limits are higher there","Roads are always wider there","Signs are not allowed there"],"A large share of crashes happen at intersections."],
["safety","","When your view at a corner is blocked by a building or parked cars, you should:",["Stop, then creep forward slowly until you can see","Speed through quickly","Honk and go","Back up and try another road"],"Edge forward until you can see cross traffic clearly."],
["safety","","Peripheral (side) vision helps you:",["Notice movement at the sides while looking ahead","Read signs far away","See in the dark","Judge your speed exactly"],"Keep your eyes moving so side vision can work."],
["safety","","Before entering a crosswalk area, a careful driver watches for:",["Pedestrians who may step out, including from behind stopped cars","Only vehicles","Only bicycles","Only traffic signals"],"People can be hard to see between parked cars."],

// ---------- Lane position and lane changes ----------
["rules","","When changing lanes, you should signal:",["Before you start to move, and check mirrors and blind spot","After you are in the new lane","Only on freeways","Only when other cars are close"],"Signals tell others what you plan to do."],
["rules","","How should you change lanes on a multi-lane road?",["One lane at a time, signaling for each move","Cross several lanes at once","Without signaling if traffic is light","Only when stopped"],"Crossing several lanes at once surprises other drivers."],
["rules","","Weaving in and out of traffic:",["Increases the chance of a crash and saves little time","Is the fastest legal way to travel","Is safe at low speeds","Is required in heavy traffic"],"Steady driving is safer and less stressful."],
["rules","","On a two-lane road, where should you normally drive?",["In the right lane, close to the center of your lane","On the center line","On the shoulder","In the left lane"],"Stay in your lane and away from oncoming traffic."],
["rules","","When may you drive across a solid white line?",["Generally only when necessary and safe, since it discourages lane changes","Any time","Never, even to avoid a crash","Only at night"],"Solid white lines discourage crossing; double solid white lines prohibit it."],
["rules","","A shared center left-turn lane may be used for:",["Starting or finishing left turns","Passing slower cars","Driving long distances","Parking"],"Enter it only shortly before your turn."],
["rules","","When two left-turn lanes exist side by side, you should:",["Stay in your lane through the whole turn","Drift into the other turn lane","Turn wide into any lane","Change lanes in the middle of the turn"],"Turn into the matching lane on the new street."],
["rules","","If you are in the wrong lane to make a turn, you should:",["Continue on and find a safe way to come back","Cut across lanes at the last moment","Stop and back up","Turn from the wrong lane"],"Missing a turn is better than causing a crash."],
["rules","","Driving in the left lane of a multi-lane highway when not passing:",["Can block traffic and is illegal in many states","Is always required","Saves fuel","Is the safest lane for slow drivers"],"Keep right except to pass."],
["rules","","When a lane ends and you must merge, you should:",["Signal, adjust speed and merge smoothly into a safe gap","Stop at the end of the lane and wait","Speed up and force your way in","Drive on the shoulder"],"Cooperation keeps merging smooth."],

// ---------- Turns and intersections ----------
["rules","","When making a right turn, you should turn into:",["The right-hand lane of the new street","The left lane of the new street","Any lane","The center lane"],"Stay close to the right curb."],
["rules","","When making a left turn from a one-way street onto a two-way street, start from:",["The far-left lane","The right lane","The center of the street","Any lane"],"Turn into the lane just right of the center line."],
["rules","","Where should you stop when a crosswalk is marked but there is no stop line?",["Before the crosswalk","In the crosswalk","Past the crosswalk","At the curb line of the next street"],"Leave the crosswalk clear for pedestrians."],
["rules","","While turning, you should:",["Keep both hands on the wheel and use hand-over-hand or push-pull steering","Steer with one finger","Let the wheel spin freely","Look down at the wheel"],"Smooth steering keeps control."],
["rules","","A three-point turn should be used:",["Only when the street is too narrow for a U-turn and traffic is clear","On busy highways","On curves","Near hilltops"],"Make sure you can see well in both directions."],
["rightofway","","You are turning left and an oncoming car is also turning left. Usually you should:",["Turn in front of each other, passing driver's side to driver's side","Wait until it is gone","Turn wide behind it","Honk and go"],"Follow lane markings when they show a different path."],
["rightofway","","At a roundabout, traffic moves:",["Counterclockwise, to the right of the center island","Clockwise","In any direction","Straight across the center"],"Always enter to the right."],
["rightofway","","At a roundabout entrance, you must yield to:",["Pedestrians in the crosswalk and traffic already in the circle","Only trucks","No one","Traffic waiting to enter behind you"],"Enter when there is a safe gap."],
["rightofway","","Inside a multi-lane roundabout, you should:",["Choose your lane before entering based on your exit and not change lanes inside","Change lanes freely","Stop to let others in","Pass large vehicles"],"Signs and markings show which lane to use."],
["rightofway","","You arrive at a stop sign and a pedestrian is about to cross in front of you. You should:",["Stop and let the pedestrian cross first","Go first since you stopped","Honk to warn them","Drive around them"],"Pedestrians in crosswalks have the right-of-way."],
["rightofway","","Two cars stop at a four-way stop at the same time, facing each other. One goes straight and one turns left. Who goes first?",["The car going straight","The car turning left","The larger car","The car on the left"],"Left turns yield to oncoming traffic."],
["rightofway","","Entering a road from a private road or driveway, you must:",["Stop and yield to traffic and pedestrians","Go first if you signal","Yield only to trucks","Use the horn and enter"],"Traffic already on the road has the right-of-way."],
["rightofway","","When a blind pedestrian is waiting at a corner, you should:",["Stop and let them cross, and don't honk","Honk to tell them to go","Drive around them","Flash your lights"],"Noise can confuse someone who relies on hearing."],
["rightofway","","When you hear a siren and see an emergency vehicle behind you at an intersection, you should:",["Clear the intersection, then pull right and stop","Stop in the middle of the intersection","Speed up","Turn on your hazard lights and stay put"],"Never stop inside an intersection."],

// ---------- Passing ----------
["rules","","Before passing on a two-lane road, you must be sure:",["You have enough clear space to pass and return safely","The other car is slower than 30 mph","It is daytime","You can exceed the limit"],"Never begin a pass you can't finish."],
["rules","","Passing is especially dangerous:",["Near hills, curves, intersections and railroad crossings","On straight roads","In daylight","On dry pavement"],"You can't see oncoming traffic in these places."],
["rules","","You should not pass when:",["Your view of oncoming traffic is blocked","The road is straight and clear","The center line is broken","The driver ahead signals you"],"Only pass with a clear view."],
["rules","","When a driver is trying to pass you, you should:",["Stay in your lane and keep a steady speed or slow down","Speed up","Move toward the center line","Flash your lights"],"Help them get by safely."],
["rules","","How do you know it is safe to return to your lane after passing?",["You can see the passed vehicle's headlights in your rearview mirror","You have passed its front bumper","You hear its engine fade","After five seconds"],"Then signal and move back."],
["rules","","May you pass a vehicle that has stopped at a crosswalk to let someone cross?",["No","Yes, if you are in another lane","Yes, if you honk","Yes, at low speed"],"Someone may be crossing in front of it."],

// ---------- Hills, curves, mountains ----------
["speed","","Why can brakes fail on a long downhill grade?",["Constant braking overheats them","They get too cold","The road is too smooth","Engines produce less power"],"This is called brake fade."],
["speed","","Runaway truck ramps on mountain roads are for:",["Vehicles whose brakes have failed","Parking","Passing slow trucks","Turning around"],"Never stop or park on them."],
["speed","","On a narrow mountain road with a blind curve, you should:",["Slow down, keep right and be ready to stop","Drive in the center","Speed up to get through","Use high beams in daylight"],"Oncoming vehicles may cross into your lane."],
["speed","","When driving up a steep mountain road, the vehicle going uphill:",["Generally has the right-of-way on a narrow road","Must always back up for vehicles coming down","Should drive in the center","Should stop at each curve"],"Backing up a steep road is harder than backing down."],
["speed","","When entering a curve, you should brake:",["Before the curve, then steer smoothly through it","In the middle of the curve","Only after leaving the curve","Hard at the sharpest point"],"Braking in a curve can cause a skid."],
["speed","","At high altitude, your vehicle may:",["Have less engine power for climbing and passing","Brake better","Use less fuel on hills","Go faster uphill"],"Allow more room to pass."],

// ---------- Night, weather and visibility ----------
["speed","","Driving at night is more dangerous mainly because:",["You can't see as far or as clearly","Speed limits are higher","Roads are narrower","Signs are turned off"],"Slow down and increase your following distance."],
["speed","","Parking lights alone should be used:",["Only when parked, not while driving","Instead of headlights in fog","In rain","At dusk"],"Use headlights when driving."],
["speed","","When starting on snow or ice, you should:",["Accelerate slowly and gently","Spin the wheels to clear the snow","Use high gear and full power","Brake and accelerate at the same time"],"Gentle pressure keeps the tires gripping."],
["speed","","In snow, your stopping distance:",["Can be many times longer than on dry pavement","Is the same as on dry roads","Is shorter","Depends only on your brakes"],"Leave far more space ahead."],
["speed","","Before driving in snow or frost, you must:",["Clear all windows, mirrors and lights","Clear only a small spot on the windshield","Use the wipers to scrape ice","Drive until the defroster works"],"You need a full view in every direction."],
["speed","","If your windshield fogs up inside, you should:",["Use the defroster and air conditioning or open a window","Wipe it with your hand while driving","Ignore it","Turn off all fans"],"Clear vision comes first."],
["speed","","Smoke from a wildfire across the road means you should:",["Slow down, turn on headlights and be ready to stop","Speed through quickly","Turn off your lights","Stop in the road"],"Visibility can drop suddenly."],
["speed","","A strong gust of wind pushes your car. You should:",["Keep a firm grip on the wheel and slow down","Brake hard","Turn sharply against it","Speed up"],"Watch for gusts on bridges and open areas."],

// ---------- Freeways and highways ----------
["rules","","When entering a freeway, you should look for a gap:",["While on the on-ramp, before reaching the end of the merge area","Only after stopping at the end of the ramp","After driving onto the shoulder","Only in your rearview mirror"],"Check your mirror and blind spot as you merge."],
["rules","","When you are on the freeway and see cars merging from an on-ramp, you should:",["Move over a lane if safe, or adjust your speed to let them in","Speed up to block them","Stop in your lane","Honk at them"],"Help merging traffic when you safely can."],
["rules","","An exit ramp's posted speed is often lower because:",["Ramps often have sharp curves","It saves fuel","Ramps are toll roads","Ramps are always uphill"],"Slow down on the exit ramp, not on the freeway."],
["rules","","Why should you avoid driving next to other vehicles on a multi-lane road for long?",["You may be in their blind spot and have no room to escape","It is illegal","It wastes fuel","It confuses radar"],"Move ahead or drop back."],
["rules","","A highway interchange is:",["A connection where roads cross with ramps instead of an intersection","A rest area","A toll booth","A traffic light"],"Plan your exit early."],
["rules","","At a toll plaza, you should:",["Slow down early and choose the correct lane for your payment type","Change lanes at the last moment","Stop in any lane","Speed through cash lanes"],"Watch for cars changing lanes."],

// ---------- Work zones ----------
["speed","","In a work zone, fines for traffic violations:",["Are often higher, sometimes doubled","Are lower","Don't apply","Apply only at night"],"Workers are close to traffic."],
["speed","","When approaching a work zone, you should:",["Slow down, merge early and watch for workers and equipment","Speed up to get through faster","Change lanes at the last second","Use your phone to check traffic"],"Expect sudden stops."],
["speed","","Speed limits in work zones apply:",["Whenever posted, even if you don't see workers","Only when workers are visible","Only during the day","Only on weekends"],"Hazards like lane shifts remain even when workers are gone."],
["sharing","","A flagger in a work zone has the same authority as:",["A traffic sign or signal","A suggestion only","A parking sign","No authority"],"Follow the flagger's directions."],

// ---------- Vulnerable road users ----------
["sharing","","Before turning right across a bike lane, you should:",["Check for bicyclists and yield to them","Speed up to turn first","Turn from the left lane","Honk to clear the lane"],"Cyclists may be coming up on your right."],
["sharing","","A dooring crash happens when:",["Someone opens a car door into a bicyclist's path","A door is left unlocked","Two cars hit at a doorway","A car door falls off"],"Look back before opening your door."],
["sharing","","When riding at night, a bicyclist should have:",["A front white light and a rear red reflector or light","No lights at all","Only a bell","Only reflective shoes"],"Watch for cyclists who may not be lit."],
["sharing","","Children on bicycles:",["May behave unpredictably, so drive slowly and give extra space","Always follow traffic laws","Ride only on sidewalks","Don't need any space"],"Be especially careful near schools and parks."],
["sharing","","Motorcyclists often change position within their lane because:",["They avoid road hazards and stay visible","They are lost","They are passing illegally","They want to race"],"Give them their full lane."],
["sharing","","Following a motorcycle at night, you should:",["Use low beams and keep extra distance","Use high beams","Follow closely so they can see you","Pass immediately"],"Motorcycles can stop quickly."],
["sharing","","Mopeds and scooters:",["Often travel slowly, so be patient and pass safely","Are always as fast as cars","Can't use public roads","Have the right-of-way at all times"],"Give them room as you would a bicycle."],
["sharing","","Electric scooters and e-bikes:",["Can be quick and quiet, so look carefully for them","Are always on sidewalks","Make loud noise","Never ride at night"],"Check mirrors and blind spots for small riders."],
["sharing","","A person in a wheelchair is crossing the street. You should:",["Stop and give them the time and space they need","Drive around them","Honk to hurry them","Flash your lights"],"Treat them as pedestrians with the right-of-way."],
["sharing","","When you see children playing near the road, you should:",["Slow down and be ready to stop","Honk and continue","Speed up to pass quickly","Move to the center line"],"Children can run into the road without looking."],
["sharing","","Joggers and walkers on a road with no sidewalk:",["Need extra room when you pass","Must get out of your way","Have no rights on the road","Should walk with traffic"],"Slow down and pass with care."],
["sharing","","Older pedestrians may:",["Need more time to cross the street","Always cross quickly","Not need right-of-way","Ignore signals"],"Be patient and wait."],

// ---------- Large vehicles and buses ----------
["sharing","","The No-Zones around a large truck are:",["Blind spots where the driver can't see you","Places where trucks can't drive","Toll lanes","Truck parking areas"],"Don't linger beside or right behind a truck."],
["sharing","","When a truck is backing up, you should:",["Never pass behind it, and stay clear","Pass behind it quickly","Honk and pass","Pull close to guide it"],"The driver may not see you."],
["sharing","","Why should you stay farther back when following a large truck?",["To see around it and give it room to stop or back up","Trucks are always slow","It's required by all states","To save fuel"],"Close following hides the road ahead."],
["sharing","","A city bus signals to pull out from a stop. You should:",["Be ready to let it pull out","Speed up to pass it","Honk at it","Block it"],"Many states require drivers to yield to buses re-entering traffic."],
["sharing","","Vehicles carrying hazardous materials can be recognized by:",["Diamond-shaped placards with numbers or symbols","Blue license plates","Flashing green lights","Black flags"],"Many must stop at railroad crossings."],
["sharing","","Why do trucks often slow down on long uphill grades?",["Their weight makes climbing slower","They are low on fuel","Drivers are resting","They must by law stop on hills"],"Be patient and pass only when safe."],

// ---------- Railroad crossings ----------
["rules","","Never stop your vehicle:",["On railroad tracks","Behind a stop line","Before a crosswalk","At a stop sign"],"Wait until there is room on the other side before crossing."],
["rules","","Why is it hard to judge a train's speed?",["Its large size makes it seem slower than it is","Trains always move slowly","Trains are quiet","Trains blink their lights"],"Always assume a train is closer and faster than it looks."],
["rules","","If you get stuck on railroad tracks with no train coming, you should:",["Get everyone out and call the number on the blue sign","Stay in the car and wait","Try to push the car alone forever","Ignore it"],"The blue sign gives the emergency number and crossing ID."],
["rules","","At a railroad crossing without lights or gates, you should:",["Slow down, look and listen both ways, and be ready to stop","Drive across at normal speed","Honk and cross","Stop on the tracks to look"],"Treat every track as active."],

// ---------- Emergencies and crashes ----------
["safety","","If your front wheels skid, you should:",["Ease off the gas and let the wheels regain grip, then steer","Brake hard","Turn the wheel sharply","Accelerate"],"Ease off and steer where you want to go."],
["safety","","If your vehicle begins to leave the road, it is usually best to:",["Slow down gradually and steer back when safe","Jerk the wheel back","Brake hard immediately","Speed up"],"Over-steering can cause a rollover."],
["safety","","If you are about to be hit from behind, you should:",["Brace yourself against your headrest and be ready to brake","Turn around to look","Unbuckle your belt","Speed into the car ahead"],"A properly set headrest protects your neck."],
["safety","","After a crash, if your car can be moved and no one is hurt, many states require you to:",["Move it out of the travel lanes","Leave it exactly where it is","Drive home","Wait in the lane"],"Clearing lanes prevents more crashes."],
["safety","","Someone is injured in a crash you are involved in. You should:",["Call 911 and not move them unless they are in danger","Move them right away","Give them food or water","Drive them to the hospital in any case"],"Moving an injured person can worsen injuries."],
["safety","","If a crash involves a vehicle leaking fuel, you should:",["Keep people away and not smoke or use flares nearby","Light flares next to it","Try to drive it away","Pour water on the fuel"],"Fuel can ignite."],
["safety","","When an animal darts in front of you, the safest choice is usually to:",["Brake firmly and stay in your lane rather than swerve","Swerve hard into another lane","Speed up","Close your eyes"],"Swerving can cause a worse crash."],
["safety","","Deer are most active:",["Around dawn and dusk","At noon","Only in winter","Only at midnight"],"Where you see one, more may follow."],
["safety","","If your vehicle starts to overheat in traffic, you can:",["Turn off the air conditioning and pull over safely if it continues","Open the radiator cap while hot","Keep driving fast","Pour cold water on the hot engine"],"Opening a hot radiator can cause burns."],

// ---------- Vehicle condition ----------
["safety","","Worn wiper blades should be replaced because:",["They streak and reduce visibility in rain","They use more fuel","They make noise only","They drain the battery"],"Check them before bad weather."],
["safety","","Uneven tire wear can be a sign of:",["Wheels that are out of alignment or improper inflation","A full gas tank","New brakes","A clean car"],"Have it checked."],
["safety","","A spongy or soft brake pedal means:",["The brakes need service right away","The brakes are new","You are braking correctly","The tires are full"],"Don't wait to fix brake problems."],
["safety","","Your car pulls to one side when braking. This may mean:",["The brakes need adjustment or repair","The radio is on","The trunk is open","It is normal"],"Have the brakes checked."],
["safety","","Why should you keep your windows and mirrors clean?",["Dirt and glare reduce what you can see","It saves fuel","It is required by all states","It protects the paint"],"Clean them inside and out."],
["safety","","Tires should be checked for pressure:",["When they are cold, using the vehicle's recommended pressure","Only after long drives","Using the maximum number on the tire","Once a year"],"The recommended pressure is on a label inside the door."],
["safety","","Bald tires are dangerous mainly because:",["They lose grip, especially on wet roads","They are noisy","They are heavier","They make the car slower"],"Worn tread increases hydroplaning."],
["safety","","Both turn signals and brake lights:",["Must work so others know what you are doing","Are optional","Are needed only at night","Are only for trucks"],"Check them regularly."],
["safety","","If your vehicle's check engine light starts flashing, you should:",["Have it checked soon, since a serious problem may exist","Ignore it","Cover it with tape","Drive faster"],"A flashing light can mean damage is happening."],

// ---------- Driver condition ----------
["safety","","Which is the best way to prevent drowsy driving?",["Get enough sleep before driving","Drink coffee and keep going","Open the window","Turn up the radio"],"Only sleep cures tiredness."],
["safety","","Microsleep is:",["A short lapse of a few seconds when a tired driver falls asleep","A long nap","A type of road","A dashboard warning light"],"At highway speed, a few seconds covers a long distance."],
["safety","","A driver with a cold or allergies who takes medicine should:",["Read the label for warnings about drowsiness","Always drive normally","Drive faster to get home","Ignore the label"],"Many medicines can impair driving."],
["safety","","Emotions such as anger or grief can:",["Distract you and make driving riskier","Make you a better driver","Have no effect","Improve reaction time"],"Calm down before driving."],
["safety","","Eating while driving:",["Is a distraction that can take your hands and eyes away from driving","Is always safe","Improves alertness","Is required on long trips"],"Stop to eat if you can."],
["safety","","Reaching for an item that fell on the floor while driving:",["Is dangerous; wait until you are safely stopped","Is fine if quick","Is safer at higher speed","Is legal only at night"],"Keep your eyes on the road."],
["safety","","Inexperienced drivers can lower their crash risk by:",["Avoiding distractions, limiting passengers and practicing in varied conditions","Driving faster to keep up","Driving only at night","Using their phone for directions while driving"],"Experience builds skill over time."],
["safety","","Vision problems such as poor night vision:",["Should be checked by an eye doctor and may require driving limits","Never affect driving","Improve at night","Are fixed by high beams"],"Get regular eye exams."],

// ---------- Parking ----------
["parking","","When parallel parking, you should signal:",["Before you stop and back into the space","Only after you are parked","Never","Only on one-way streets"],"Let drivers behind you know you are parking."],
["parking","","In a parking lot, you should drive:",["Slowly and watch for pedestrians and cars backing out","As fast as the road outside","Diagonally across spaces","Without signaling"],"Parking lots are full of people on foot."],
["parking","","When parking, always set:",["The parking brake","The cruise control","The hazard lights","The high beams"],"It keeps the car from rolling."],
["parking","","Parking in a fire lane is:",["Illegal, because emergency vehicles need access","Legal for short stops","Legal at night","Legal with hazards on"],"Fire lanes are often marked in red."],
["parking","","Before you back out of a parking space, you should:",["Check behind you and back out slowly","Back out quickly","Rely only on your mirrors","Honk and go"],"Watch for pedestrians and other cars."],
["parking","","When parking on a hill, you should leave the car:",["In park (or in gear for a manual) with the parking brake set","In neutral","With the engine running","Without the parking brake"],"Turning the wheels also helps if it rolls."],

// ---------- Alcohol and drugs ----------
["alcohol","","Alcohol is absorbed into the blood:",["Within minutes after drinking","Only after several hours","Only if you eat","Only after you sleep"],"Effects start quickly."],
["alcohol","","Which is true about a person's BAC after they stop drinking?",["It can keep rising for a while","It drops immediately","It stays the same","It goes to zero after one hour"],"Alcohol still being absorbed raises BAC."],
["alcohol","","Which is a sign that another driver may be impaired?",["Weaving, drifting between lanes or very wide turns","Using turn signals","Keeping a steady speed","Stopping at red lights"],"Keep your distance and call police when safe."],
["alcohol","","A person who has been drinking may feel fine but:",["Still have impaired judgment and reaction time","Can drive safely","Has a BAC of zero","Is always sober"],"Feeling okay is not a reliable test."],
["alcohol","","Underage drinking and driving:",["Brings strict penalties because of zero-tolerance laws","Is allowed below 0.08","Is legal with a parent","Has no license penalty"],"Drivers under 21 face penalties at very low BAC levels."],

// ---------- Technology and newer vehicles ----------
["safety","","Driver-assist features like lane-keeping assist:",["Help but do not replace an alert driver","Make the car fully self-driving","Mean you can use your phone","Work perfectly in all weather"],"Keep your hands on the wheel and eyes on the road."],
["safety","","Backup cameras:",["Help you see behind, but you should still look around","Show everything behind the car","Make mirrors unnecessary","Work best when dirty"],"Turn and look as well."],
["safety","","Blind spot warning systems:",["Can help, but you should still check over your shoulder","Remove all blind spots","Work in all conditions","Mean you don't need mirrors"],"Technology can miss things."],
["safety","","Adaptive cruise control:",["Adjusts speed to the car ahead but still needs your attention","Lets you nap","Works on ice","Replaces braking"],"Be ready to take over."],
["safety","","Electric and hybrid vehicles can be very quiet, so:",["Pedestrians may not hear them coming","They don't need to stop for people","They can't be driven at night","They are always slow"],"Drivers of quiet cars must watch for people."],
["safety","","Automatic emergency braking:",["May help avoid or reduce crashes but can't prevent all of them","Means you never need to brake","Works through any obstacle","Is only for trucks"],"Stay alert and keep space."]
);
