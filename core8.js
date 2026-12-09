// Original questions, part 8: signals, tricky right-of-way, lanes, parking technique, and less common road users.
CORE.push(
// ---------- Signals ----------
["signals","","A ramp meter at a freeway entrance shows red. You should:",["Stop at the line and wait for green","Merge right away","Use the shoulder to pass","Honk to change it"],"Ramp meters space out merging cars."],
["signals","","A ramp meter usually lets how many vehicles go per green?",["One vehicle per lane, unless a sign says otherwise","Ten vehicles","Unlimited vehicles","Only trucks"],"Wait for your own green."],
["signals","","A pedestrian signal shows a countdown number. That number tells walkers:",["How many seconds remain to finish crossing","How fast to walk","The street number","How many people may cross"],"Drivers should still watch for late walkers."],
["signals","","A pedestrian beacon above a crosswalk shows a steady red light. Drivers must:",["Stop and stay stopped","Slow down only","Proceed with caution","Turn right"],"A pedestrian is crossing."],

// ---------- Right-of-way scenarios ----------
["rightofway","","Two drivers reach an uncontrolled intersection at the same time from roads at right angles. Who goes first?",["The driver on the right","The driver on the left","The faster driver","The bigger vehicle"],"When in doubt, yield."],
["rightofway","","In a two-lane roundabout, you want to take the third exit. You should usually enter from:",["The left lane, unless signs say otherwise","The right lane","Either lane, then cut across","The shoulder"],"Follow lane arrows before entering."],
["rightofway","","Traffic in your lane is merging because a lane ends ahead. The polite and safe method is:",["Take turns and let cars merge smoothly","Block cars trying to merge","Speed up to close gaps","Stop completely in the lane"],"A zipper merge keeps traffic moving."],
["rightofway","","At an intersection, a light-rail train is crossing in front of you. You should:",["Wait until it has fully passed and the way is clear","Drive around the end of it","Follow right behind it","Turn in front of it"],"Trains can't swerve or stop quickly."],

// ---------- Lanes and road rules ----------
["rules","","A reversible lane is a lane where:",["The direction of travel changes at different times of day","Only U-turns are allowed","Only buses may drive","Parking is allowed at night"],"Watch overhead lane signals."],
["rules","","A diamond symbol painted in a lane usually marks:",["A carpool, bus or other special-use lane","A school zone","A bike lane","A passing lane"],"Signs tell you who may use it and when."],
["rules","","Shared lane markings, with a bicycle and two chevrons, mean:",["Cyclists may use the full lane; share it with care","Bikes are banned","Cars may not use the lane","It's a parking area"],"They also show cyclists where to ride."],
["rules","","On a freeway, a solid white line between lanes means:",["Lane changes are discouraged or not allowed","You must change lanes","Passing is required","The lane is closed"],"Stay in your lane until the line breaks."],
["rules","","Driving through a parking lot to avoid a traffic light is:",["Illegal in many places and unsafe","Always allowed","Required in traffic","A smart shortcut"],"Lots are full of pedestrians."],
["rules","","When driving in a toll lane marked for electronic payment only, you need:",["A working toll transponder or an account","Cash","Coins","Nothing"],"Otherwise you may be billed by mail."],
["rules","","A vehicle displaying a slow-moving vehicle triangle is ahead on a two-lane road. You should:",["Slow down and pass only when it's safe and legal","Honk until it pulls over","Pass on the shoulder","Tailgate it"],"These vehicles often go 25 mph or less."],
["rules","","You're about to be passed on a two-lane road. You should:",["Stay in your lane and don't speed up","Speed up","Move toward the center line","Brake hard"],"Help the passing driver get by."],

// ---------- Speed and space ----------
["speed","","Which of these increases your stopping distance?",["Worn tires, wet roads and higher speed","New tires","Dry pavement","Driving slowly"],"Leave more room when conditions are poor."],
["speed","","When merging onto a freeway, you should:",["Use the ramp to match the speed of traffic","Stop at the end of the ramp","Merge at 20 mph","Cross several lanes at once"],"Find a gap and blend in."],
["speed","","A vehicle is following you too closely. The safest response is to:",["Increase the space in front of you and let it pass","Brake suddenly","Speed up a lot","Wave it away"],"More room ahead protects you both."],
["speed","","When pulling a trailer, you should:",["Allow more following distance and stopping room","Drive faster","Make sharper turns","Change lanes more often"],"The extra weight takes longer to stop."],
["speed","","When your view ahead is blocked by a hill or curve, you should:",["Slow down and be ready to stop","Speed up to get past it","Move to the center","Use high beams"],"Something may be just out of sight."],

// ---------- Parking technique ----------
["parking","","When parking in an angled space, you should:",["Signal, check for pedestrians and turn into the center of the space","Back in diagonally","Park across two spaces","Stop on the line"],"Straighten your wheels when stopped."],
["parking","","When you park and leave your car, you should:",["Set the parking brake, take the key and lock the doors","Leave the engine running","Leave the keys inside","Leave windows open"],"This helps prevent theft and rolling."],
["parking","","Using a parking brake when parked on level ground is:",["A good habit","Illegal","Bad for the car","Never necessary"],"It keeps the car from rolling if bumped."],

// ---------- Sharing the road ----------
["sharing","","A moped or scooter rider ahead is going slower than traffic. You should:",["Pass with plenty of room when safe","Honk to move them","Follow very closely","Pass in the same lane"],"Riders are easy to miss and hurt."],
["sharing","","Electric scooters and e-bikes can be hard to judge because:",["They may move faster and more quietly than you expect","They're always slow","They're loud","They only use sidewalks"],"Look twice at intersections."],
["sharing","","When a streetcar stops in the street to let passengers off and there's no safety island, you should:",["Stop behind it until passengers are clear","Pass on the right","Honk","Drive through the passengers"],"Riders step into the street."],
["sharing","","A delivery truck is double-parked ahead. As you pass it, you should watch for:",["Workers and pedestrians stepping out","Nothing","Only parked cars","Birds"],"Slow down near stopped trucks."],
["sharing","","A pedestrian is walking along a road with no sidewalk. You should:",["Slow down and give them plenty of room","Honk","Drive close to them","Speed up"],"Pedestrians should walk facing traffic."],
["sharing","","A cyclist signals by holding their left arm straight out. They plan to:",["Turn left","Turn right","Stop","Speed up"],"Cyclists use the same hand signals as drivers."],
["sharing","","A cyclist holds their left arm bent downward. They are:",["Slowing or stopping","Turning left","Turning right","Waving hello"],"Be ready to slow down."],

// ---------- Alcohol and drugs ----------
["alcohol","","Before driving after taking a new prescription, you should:",["Ask your doctor or pharmacist how it may affect driving","Drive as usual","Double the dose","Drink coffee"],"Some medicines are as impairing as alcohol."],
["alcohol","","Your body removes alcohol at about:",["One standard drink per hour","Five drinks per hour","Ten drinks per hour","It never leaves"],"Only time sobers you up."],

// ---------- Emergencies and vehicle problems ----------
["safety","","A winter emergency kit should include:",["Blanket, flashlight, scraper, water and snacks","Only sunscreen","Only a spare key","Nothing"],"Be ready for cold breakdowns."],
["safety","","If you're stranded in snow, you should:",["Stay with your vehicle and keep the exhaust pipe clear","Walk away in the storm","Run the engine with snow blocking the exhaust","Sleep with windows shut and engine on"],"Carbon monoxide can build up."],
["safety","","Black ice is most likely to form:",["On bridges, overpasses and shaded areas","On sunny pavement","In parking garages","On gravel only"],"It's hard to see."],
["safety","","When jump-starting a car, the last cable connection should be:",["To an unpainted metal part away from the battery","To the dead battery's positive post","To the good battery's negative post","Anywhere"],"This reduces the risk of sparks near the battery."],
["safety","","If you have a flat tire on a highway, you should:",["Pull completely off the road before changing it","Change it in the lane","Keep driving on it","Stop on a curve"],"Turn on hazard lights."],
// ---------- Vehicle care, weather, everyday situations ----------
["safety","","A quick way to check tire tread is to put a penny upside down in a groove. If you can see all of Lincoln's head, the tread is:",["Too worn; replace the tire","Fine","Too new","Overinflated"],"Worn tread raises the risk of hydroplaning."],
["safety","","Your head restraint should be adjusted so it's:",["Level with the back of your head","At your neck","Below your shoulders","Removed"],"It helps prevent whiplash in rear-end crashes."],
["safety","","The shoulder belt should cross:",["The middle of the chest and shoulder, away from the neck","Behind the back","Under the arm","Across the neck"],"Never tuck it behind you."],
["safety","","A rear-facing child seat must never be placed:",["In front of an active passenger airbag","In the back seat","Behind the driver","In the middle of the back seat"],"The airbag can strike the seat."],
["safety","","A pet riding loose in your lap while driving:",["Can distract you and interfere with steering","Is always safe","Helps you focus","Is required"],"Use a carrier or a pet restraint."],
["safety","","Which is the only real cure for drowsiness while driving?",["Sleep","Loud music","Cold air","Chewing gum"],"Coffee helps only briefly."],
["safety","","If an aggressive driver follows you, you should:",["Drive to a police station or busy public place and call 911","Drive home","Stop and confront them","Pull onto a quiet road"],"Never lead them to your home."],
["safety","","In a desert or hot area, if your car overheats you should:",["Pull over, turn off the engine and let it cool before checking","Remove the radiator cap at once","Keep driving fast","Pour cold water on the engine"],"Carry water when driving in hot areas."],
["safety","","Driving on mountain roads, you should use the horn:",["Before sharp curves where you can't see oncoming traffic","Constantly","Never","Only in tunnels"],"Some states require it on narrow roads."],
["safety","","On a narrow mountain road, when two vehicles meet and one must back up, it is usually:",["The vehicle going downhill","The vehicle going uphill","The faster vehicle","The bigger vehicle"],"Backing uphill is harder."],
["safety","","Driving at high altitude can affect drivers by:",["Causing tiredness and slower thinking","Improving reaction time","Making you more alert","Lowering speed"],"Thinner air has less oxygen."],
["safety","","Many newer cars have rear cameras. When backing up, you should:",["Use the camera along with mirrors and a look over your shoulder","Use only the camera","Close your eyes","Use only the mirror"],"Cameras have blind spots."],
["safety","","Fuel economy usually gets better when you:",["Accelerate smoothly and keep a steady speed","Speed up and brake hard","Idle for long periods","Drive with underinflated tires"],"Smooth driving is also safer."],
["safety","","Idling your engine for long periods:",["Wastes fuel and creates pollution","Saves gas","Is required in winter","Cleans the engine"],"Turn off the engine when parked."],
["safety","","Pumping gas while the engine is running is:",["Unsafe, and banned at many stations","Safe","Required","Faster"],"Turn off the engine and don't smoke."],
["safety","","Talking with passengers while driving can be distracting. Teen drivers are especially at risk when:",["Carrying several teen passengers","Driving alone","Driving with a parent","Driving at noon"],"That's why many states limit teen passengers."],
["safety","","Sunglasses should not be worn while driving:",["At night or in tunnels","On sunny days","On highways","In summer"],"They reduce what you can see in low light."],
["safety","","During a lightning storm, the safest place is usually:",["Inside a hard-topped vehicle","Under a tree","On a motorcycle","Standing beside the car"],"Avoid touching metal parts."],
["safety","","If a tornado is nearby and you can't get to a building, you should:",["Get out of the car and lie low in a ditch, covering your head","Outrun it at any cost","Shelter under an overpass","Stay in the car on a bridge"],"Overpasses can be deadly."],
["sharing","","When driving near a playground or park, you should:",["Slow down and watch for children who may run into the street","Speed up","Honk often","Use high beams"],"Children can dart out without looking."],
["sharing","","Snowplows can be dangerous to pass because:",["They throw snow and may turn or stop suddenly","They are fast","They have no lights","They are small"],"Stay well back."],
["sharing","","People using wheelchairs or mobility scooters in crosswalks:",["Have the same right-of-way as other pedestrians","Must yield to cars","Can't use crosswalks","Must use the road"],"They may cross more slowly."],
["sharing","","A cyclist is riding in the middle of a narrow lane. This may be because:",["The lane is too narrow to share safely","They're breaking the law","They want to race","They're lost"],"Pass only when you can give enough room."],
["sharing","","Motorcycles often slow down without using brakes, so their brake light:",["May not come on","Always flashes","Turns green","Stays on"],"Keep a safe following distance."],
["sharing","","Large trucks traveling downhill:",["May pick up speed, so give them room","Always slow down a lot","Can stop very quickly","Use less space"],"Don't cut in front of them."],
["rules","","When must you use turn signals?",["Before every turn and lane change","Only on highways","Only when other cars are close","Never in parking lots"],"Signal even if you think no one is around."],
["rules","","A road shoulder is meant for:",["Emergencies and stopped vehicles, not passing","Passing slow cars","Speeding","Parking overnight"],"Some shoulders are open to buses or traffic at set times only when signed."],
["rules","","If you move, you usually must update your driver's license address:",["Within a short time set by your state","Never","Every 10 years","Only if asked by police"],"Many states allow updates online."],
["rules","","Most states require that a new resident get a local driver's license:",["Within a set time after moving there","Never","Only after 10 years","Only if they buy a car"],"Check your new state's deadline."],
["speed","","At higher speeds, your field of vision:",["Narrows","Widens","Stays the same","Doubles"],"You see less to the sides."],
["speed","","When roads first get wet after a dry spell, they're extra slippery because:",["Oil and dust rise to the surface","Water is sticky","Tires get warmer","The paint dries"],"The first half hour of rain is worst."],
["speed","","On a gravel road, you should:",["Drive slower, since stopping and steering take longer","Drive faster","Brake hard often","Follow closely"],"Gravel gives less traction."],
["speed","","When it's hard to judge whether a gap in traffic is big enough, you should:",["Wait for a bigger gap","Go anyway","Close your eyes","Honk"],"Patience prevents crashes."],
["parking","","Parking so your car blocks a driveway is:",["Illegal","Allowed for a few minutes","Allowed at night","Allowed with hazards on"],"Your car may be towed."],
["signals","","Lights flashing at a crossing after a train passes mean:",["Another train may be coming; keep waiting","You may go now","The crossing is closed forever","Pedestrians only"],"Wait until the lights stop."],
["alcohol","","Energy drinks mixed with alcohol:",["Can hide how drunk you feel","Sober you up","Lower your BAC","Make driving safe"],"You're still impaired."],
["rightofway","","When two vehicles meet on a steep road where neither can pass, the one going downhill should usually:",["Yield to the vehicle going uphill","Go first","Honk","Stop in the middle"],"Uphill vehicles have a harder time starting again."]
);
