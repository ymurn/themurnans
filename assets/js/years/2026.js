/* 2026, month by month, in David's words: whole sentences from his posts,
   cut down but never reworded. Two trips are the exception, as there were no
   posts of his to hand: October 17 to 18 and October 31 were written from the
   photographs, and Yinja chose to keep them. So is the line in
   September's "map" for Scotts Bluff and Fort Laramie.

   A month's "label" replaces the "One trip" count beside its name, for a
   month whose entry is not a trip. A trip's "highlight" is the page that tells
   it at length; the home page's map would send people there if this year were
   ever hidden again (see years/index.js). A trip's "map" is what the home
   page's map says at each of its stops, for a trip told here as one
   short piece: it never shows on this page.

   Photos: each slot is { "src": "...", "cap": "..." }. "src" is a picture in
   assets/photos/2026/, or a path from assets/ like
     "continued_trips/2026-06-yosemite/2026-06-yosemite-05.jpg"
   "pos" moves the crop when the people sit off to one side ("right", "70% 50%").
   A slot without "src" shows as a placeholder, with "cap" as the hint.
   Three to five slots per month reads best. */
window.MW_YEAR = {
 "year": "2026",
 "from": 1,

 "facts": [
  { "k": "A new citizen", "v": "10:30 am", "s": "February 4, at the courthouse in Brooklyn. Yinja came out a citizen and a Murnan." },
  { "k": "Big birthdays", "v": "30", "s": "Yinja turned 30 on June 10, in the redwoods at Muir Woods." },
  { "k": "National parks", "v": "10", "s": "From the Everglades in January to the Badlands in September." },
  { "k": "Evergrain stops", "v": "3", "s": "The brewery on the drive home, in January, March and May." }
 ],

 "months": [
  {
   "month": 1,
   "trips": [
    {
     "dates": "January 1 to 4",
     "place": "Key West, the Everglades, Congaree & Humpback Rocks",
     "text": [
      "We quickly learned on day 1 at Everglades that we could do everything in twoish days, and as we were there for three days decided to visit Key West! We saw the “southernmost point in the USA”, we enjoyed amazing Cuban food at El Siboney, and visited the Key West Gardens! So, on Friday morning we stopped at Miccosukee Airboat Rides to complete an incredible airboat tour! Before the tour started Yinja got to hold a baby alligator, and after that we boarded the airboat.",
      "Unlike in November, January brought moody Congaree back! Under a light rain, we took in the sights and sounds along the various trails before continuing north to near Shenandoah. Just south of the park along the Blue Ridge Parkway, we did some hiking up to the Humpback Rocks and we were treated to some awesome views!"
     ],
     "map": {
      "Key West": "We saw the “southernmost point in the USA”, we enjoyed amazing Cuban food at El Siboney, and visited the Key West Gardens! We also saw countless roosters (I mean, we could have counted them but we chose not to).",
      "The Everglades": "So, on Friday morning we stopped at Miccosukee Airboat Rides to complete an incredible airboat tour! Before the tour started Yinja got to hold a baby alligator, and after that we boarded the airboat.",
      "Congaree": "After spending the night in Jacksonville, we decided to visit Congaree! Unlike in November, January brought moody Congaree back!",
      "Humpback Rocks": "Just south of the park along the Blue Ridge Parkway, we did some hiking up to the Humpback Rocks and we were treated to some awesome views!"
     }
    },
    {
     "dates": "January 16 to 19",
     "place": "Washington, DC",
     "text": [
      "We went to the DMV for MLK Day weekend! First, David took Yinja to the Udvar-Hazy Center for the first time and we enjoyed seeing all the planes and the space shuttle! Then on Monday, we first had lunch at Chercher before visiting the zoo, seeing a ton of animals including the pandas, then heading to Quarry House Tavern for Burger Monday to close out the trip."
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-01-florida-keys/2026-01-florida-keys-02.jpg", "cap": "New Year's Day in Key West" },
    { "src": "continued_trips/2026-01-florida-keys/2026-01-florida-keys-01.jpg", "cap": "The Southernmost Point, Key West" },
    { "src": "continued_trips/2026-01-everglades/2026-01-everglades-02.jpg", "cap": "Yinja holds a baby alligator in the Everglades" },
    { "src": "continued_trips/2026-01-congaree/2026-01-congaree-01.jpg", "cap": "Congaree in the rain" },
    { "src": "continued_trips/2026-01-congaree/2026-01-congaree-07.jpg", "cap": "On top of Humpback Rocks" },
    { "src": "continued_trips/2026-01-dc/2026-01-dc-06.jpg", "cap": "Lunch at Chercher in Washington, DC", "pos": "40% 50%" }
   ]
  },
  {
   "month": 2,
   "label": "One big day",
   "trips": [
    {
     "dates": "February 4",
     "place": "Yinja's citizenship, Brooklyn, NY",
     "highlight": "highlights-citizenship.html",
     "text": [
      "As of 10:30 am this morning, Yinja officially became both a U.S. citizen and a Murnan. I truly hope all of you feel as proud and excited for him as we do.",
      "I’m so happy for my Tiger, and congrats on accomplishing so many goals so quickly!"
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-02-citizenship/2026-02-citizenship-01.jpg", "cap": "Outside the courthouse in Brooklyn, straight after the oath" }
   ]
  },
  {
   "month": 3,
   "trips": [
    {
     "dates": "March 28 to 31",
     "place": "Hocking Hills, Columbus & Cincinnati, OH",
     "text": [
      "First, we stopped in Columbus to go for a glorious run along the Scioto before having dinner at Walter’s for some glorious German food! The next day, we drove to Hocking Hills! David had heard many nice things from friends about the area, and while the state park was cool with plenty of waterfalls, what made the area truly special was all of the other smaller state preserves nearby that elevated the overall experience. We especially thought Cantwell Cliffs was really cool as one does not generally expect steep cliffs in Ohio.",
      "Then, we checked into our Postcard Cabin, which while small had a fire pit, firewood, fire starter, and a smores kit. We absolutely made a fire and had smores. It was glorious. On Monday, we went for a run before heading to Cincinnati to meet our newest nephew for the first time!"
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-03-columbus-hocking-hills/2026-03-columbus-hocking-hills-06.jpg", "cap": "At Cedar Falls in Hocking Hills" },
    { "src": "continued_trips/2026-03-columbus-hocking-hills/2026-03-columbus-hocking-hills-02.jpg", "cap": "Upper Falls at Old Man's Cave" },
    { "src": "continued_trips/2026-03-columbus-hocking-hills/2026-03-columbus-hocking-hills-01.jpg", "cap": "Dinner at Walter's in Columbus" },
    { "src": "continued_trips/2026-03-columbus-hocking-hills/2026-03-columbus-hocking-hills-07.jpg", "cap": "Looking out of Rock House" },
    { "src": "continued_trips/2026-03-columbus-hocking-hills/2026-03-columbus-hocking-hills-10.jpg", "cap": "The fire pit at the cabin", "pos": "70% 50%" }
   ]
  },
  {
   "month": 4,
   "trips": [
    {
     "dates": "April 17 to 20",
     "place": "Cincinnati, OH & Mammoth Cave, KY",
     "text": [
      "We returned to Cincinnati for David’s birthday! Once there, we joined Eric and Jen at the Cincinnati Zoo! We enjoyed the zoo with them and then had a nice dinner and beer at Shift in Bright.",
      "Mammoth Cave! We did the River Styx tour and then the Violet City Lantern Tour, which honestly was really cool touring the caves by lantern. It was a fun trip, and we really enjoyed our time back in Cincinnati/KY!"
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-04-cincy/2026-04-cincy-02.jpg", "cap": "At the Mammoth Cave visitor center" },
    { "src": "continued_trips/2026-04-cincy/2026-04-cincy-01.jpg", "cap": "Meerkats at the Cincinnati Zoo" },
    { "src": "continued_trips/2026-04-cincy/2026-04-cincy-04.jpg", "cap": "A pool inside Mammoth Cave" },
    { "src": "continued_trips/2026-04-cincy/2026-04-cincy-06.jpg", "cap": "A waterfall inside Mammoth Cave" },
    { "src": "continued_trips/2026-04-cincy/2026-04-cincy-09.jpg", "cap": "Wings with family in Cincinnati" }
   ]
  },
  {
   "month": 5,
   "trips": [
    {
     "dates": "May 16 to 17",
     "place": "Ricketts Glen, Worlds End & Hersheypark, PA",
     "text": [
      "In mid May, we did a weekend trip to do some fun activities in Pennsylvania! On Saturday, we first arrived at Ricketts Glen State Park where we saw a ton of waterfalls! After seeing some really cool falls, we traveled to Worlds End where we had some great BBQ before doing a hike to a nice view. We had a blast at Hersheypark and when we were done having a blast we went to get a beer and snack at Troegs then dinner at Evergrain!"
     ]
    },
    {
     "dates": "May 21 to 25",
     "place": "San Diego, Coronado & Encinitas, CA",
     "text": [
      "We went to San Diego over Memorial Day weekend! It only took a three hour weather delay to get there at 2:30AM but we made it! After waking up, we met David’s brother Jake and his boyfriend Matt for a lovely time at the zoo, and everyone enjoyed the zoo adventure! Yinja especially liked seeing the pandas!",
      "The next day, we traveled to Coronado and explored the sights and sounds! We visited the Hotel, walked the beach, and enjoyed strolling the Main Street. The next and last full day we took the Coaster Train to Encinitas to explore! During our exploration we visited some scenic views and also a Meditation Garden!"
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-05-pennsylvania/2026-05-pennsylvania-03.jpg", "cap": "Under the falls at Ricketts Glen" },
    { "src": "continued_trips/2026-05-pennsylvania/2026-05-pennsylvania-08.jpg", "cap": "The view at Worlds End" },
    { "src": "continued_trips/2026-05-pennsylvania/2026-05-pennsylvania-09.jpg", "cap": "Hersheypark" },
    { "src": "continued_trips/2026-05-san-diego/2026-05-san-diego-01.jpg", "cap": "At the San Diego Zoo with Jake and Matt" },
    { "src": "continued_trips/2026-05-san-diego/2026-05-san-diego-04.jpg", "cap": "On Coronado Beach" },
    { "src": "continued_trips/2026-05-san-diego/2026-05-san-diego-12.jpg", "cap": "The Meditation Garden in Encinitas" }
   ]
  },
  {
   "month": 6,
   "trips": [
    {
     "dates": "June 4 to 15",
     "place": "Kings Canyon, Sequoia, Yosemite, Sonoma & Lake Tahoe, CA",
     "highlight": "highlights-yinjas-30th.html",
     "text": [
      "For Yinja’s 30th birthday,  we flew to Fresno (by way of SLC to do a California Adventure! After a night in town, we drove to our first stop: Kings Canyon National Park! The next stop on our trip was Sequoia National Park! Yosemite has been Yinja’s number one bucket list National Park, and after Sequoia we made it to Wawona in Yosemite!",
      "Happy 30th to him! We got up early and drove to our reservation at Muir Woods! We did a rather beautiful and pensive hike through the Redwoods, then headed to the Russian River Valley to visit Russian River Vineyards for an awesome lunch consisting of Sonoman Wines and nice sandwiches. The following day, we parked in Incline Village and hiked to Monkey Rock then down to Hidden Beach. California was such an awesome trip. Epic hikes, amazing views, great food, and awesome drinks."
     ],
     "map": {
      "Kings Canyon": "After a night in town, we drove to our first stop: Kings Canyon National Park!",
      "Sequoia": "The next stop on our trip was Sequoia National Park! We immediately went to look at some sequoias on a less traveled path, and then headed up the mountain to Moro Rock where Yinja made it to the top (too treacherous at the top for David).",
      "Yosemite": "Yosemite has been Yinja’s number one bucket list National Park, and after Sequoia we made it to Wawona in Yosemite! Very early the next morning we parked in Curry Village and hiked the Mist Trail first to a relatively not busy Vernal Falls and other than the view experienced quite the mist before continuing to the top of Nevada Falls! On the return hike it was quite busier, but at Vernal Falls we were treated to a double rainbow!",
      "Muir Woods": "We got up early and drove to our reservation at Muir Woods! We did a rather beautiful and pensive hike through the Redwoods, then headed to the Russian River Valley to visit Russian River Vineyards for an awesome lunch consisting of Sonoman Wines and nice sandwiches.",
      "Russian River Valley": "What does one do first when arriving in Santa Rosa? Well, for us, it was to go to Russian River for dinner, and it was such a lovely dinner of pizza and beer.",
      "Lake Tahoe": "The following day, we parked in Incline Village and hiked to Monkey Rock then down to Hidden Beach. Both locales had great views, and after the hike we drove to Olympic Valley to hike Shirley Canyon! It was a popular hike along a creek, and after most everyone turned around we continued farther up the mountain, eventually even hiking through snow to reach the Palisades Tram Summit!",
      "Napa Valley": "California was such an awesome trip. Epic hikes, amazing views, great food, and awesome drinks. It was truly a lovely trip!"
     }
    },
    {
     "dates": "June 19 to 21",
     "place": "Baltimore, MD",
     "text": [
      "We took a June trip to Baltimore! We ran a bunch along the Inner Harbor, we had brunch at Bunny’s and walked throughout the city, but the star of the trip was Real Chesapeake Oyster Company! We also got to see Adam! We visited Sherwood Gardens and had lunch at the Mount Washington Tavern!"
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-06-yosemite/2026-06-yosemite-05.jpg", "cap": "The double rainbow at Vernal Falls, Yosemite" },
    { "src": "continued_trips/2026-06-kings-canyon/2026-06-kings-canyon-02.jpg", "cap": "Mist Falls in Kings Canyon" },
    { "src": "continued_trips/2026-06-sonoma/2026-06-sonoma-02.jpg", "cap": "Muir Woods on Yinja's 30th" },
    { "src": "continued_trips/2026-06-lake-tahoe/2026-06-lake-tahoe-02.jpg", "cap": "At Lake Tahoe" },
    { "src": "continued_trips/2026-06-baltimore/2026-06-baltimore-02.jpg", "cap": "Sherwood Gardens, Baltimore" },
    { "src": "continued_trips/2026-06-baltimore/2026-06-baltimore-09.jpg", "cap": "The Inner Harbor, Baltimore" }
   ],
   "folders": ["2026-06-sequoia", "2026-06-napa"]
  },
  {
   "month": 7,
   "trips": [
    {
     "dates": "July 3 to 5",
     "place": "Camel's Hump & Mount Hunger, VT",
     "text": [
      "For the 4th, we returned to Vermont! On the 3rd it was rather toasty so we visited Marsh Billings Rockefeller National Historic Park and saw a very historic mansion, then visited a few breweries, with the new good ones being Frost Brew Works and Hill Farmstead Brewing! On the 4th we hiked Mt Hunger which on a hot day was rather brutal.",
      "The 5th though, was quite the highlight!  We hiked Camels Hump which was nowhere near as brutal as Mt Hunger and had lovely people who explained that Mt Hunger is in fact a “stairmaster” hike. Vermont was a fun trip and always such a good time."
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-07-vermont/2026-07-vermont-07.jpg", "cap": "On top of Mount Hunger" },
    { "src": "continued_trips/2026-07-vermont/2026-07-vermont-03.jpg", "cap": "The view from Mount Hunger" },
    { "src": "continued_trips/2026-07-vermont/2026-07-vermont-08.jpg", "cap": "Ridgelines from Camel's Hump" },
    { "src": "continued_trips/2026-07-vermont/2026-07-vermont-01.jpg", "cap": "The porch at Marsh-Billings-Rockefeller" },
    { "src": "continued_trips/2026-07-vermont/2026-07-vermont-09.jpg", "cap": "A rest on the way down" }
   ]
  },
  {
   "month": 8,
   "trips": [
    {
     "dates": "July 31 to August 4",
     "place": "The Thousand Islands, the Finger Lakes & Niagara Falls, NY",
     "text": [
      "Yinja’s parents came to visit, and after some time seeing NYC we took them Upstate! The first stop upstate was the Thousand Islands and from Alexandria Bay we did a boat tour! It was a lovely ride up the St Lawrence to  Singer Castle where we were treated to a very interesting and informative tour! We took Yinja’s parents to see waterfalls! Taughannock, Buttermilk, Lucifer, Triphammer, and Itchaca! Surprise! We took Yinja’s parents on an unplanned (to them) trip to Niagara Falls! It was TRULY awesome!"
     ],
     "map": {
      "The Thousand Islands": "The first stop upstate was the Thousand Islands and from Alexandria Bay we did a boat tour! It was a lovely ride up the St Lawrence to  Singer Castle where we were treated to a very interesting and informative tour!",
      "The Finger Lakes": "We took Yinja’s parents to see waterfalls! Taughannock, Buttermilk, Lucifer, Triphammer, and Itchaca!",
      "Letchworth": "Letchworth’s High and Middle Falls, and all the falls in Rickett’s Glen State Park! Truly so many waterfalls!",
      "Ricketts Glen": "Letchworth’s High and Middle Falls, and all the falls in Rickett’s Glen State Park! Truly so many waterfalls!",
      "Niagara Falls": "Surprise! We took Yinja’s parents on an unplanned (to them) trip to Niagara Falls! They were blown away by all the sights at the Falls, but we took them on the Cave of the Winds Tour."
     }
    },
    {
     "dates": "August 9 to 12",
     "place": "Shenandoah, Luray Caverns, VA & Washington, DC",
     "text": [
      "To close out Yinja’s parents’ adventures in the USA, we took them to Washington DC! But before we did this, we stopped in Shenandoah National Park to take them along Skyline Drive! They took in the views and after seeing enough of them we drove to Luray Caverns where we did the cave tour! They absolutely loved the cave tour and it was as always a lovely cave tour. Following the Cave Tour, we took them to Buc-ee’s for a true American experience before heading north to DC.",
      "In DC, we did a lot of fun things! Museums, the Zoo, sights and sounds! They saw so much and ate so much. Chercher, Ambar, Nandos’, it was all lovely and they enjoyed all the food they had. David is so happy that they really enjoyed Chercher! Everyone should love Ethiopian food! It was wonderful having them visit and we hope they enjoyed their time here as much as we enjoyed our time with them!"
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-08-thousand-islands/2026-08-thousand-islands-01.jpg", "cap": "On the boat tour, with Boldt Castle behind" },
    { "src": "continued_trips/2026-08-thousand-islands/2026-08-thousand-islands-05.jpg", "cap": "With Yinja's parents at Singer Castle" },
    { "src": "continued_trips/2026-08-niagara-falls/2026-08-niagara-falls-02.jpg", "cap": "Rain ponchos and a rainbow at the Cave of the Winds, Niagara Falls" },
    { "src": "continued_trips/2026-08-finger-lakes/2026-08-finger-lakes-06.jpg", "cap": "At the foot of Taughannock Falls" },
    { "src": "continued_trips/2026-08-luray-caverns/2026-08-luray-caverns-05.jpg", "cap": "Inside Luray Caverns" },
    { "src": "continued_trips/2026-08-dc/2026-08-dc-03.jpg", "cap": "At the Washington Monument, Washington, DC" }
   ],
   "folders": ["2026-08-letchworth", "2026-08-ricketts-glen", "2026-08-shenandoah"]
  },
  {
   "month": 9,
   "label": "One road trip",
   "trips": [
    {
     "dates": "September 12 to 21",
     "place": "The Dakotas, Wyoming & Nebraska",
     "text": [
      "As long as David and Yinja have been together, David has always spoken about a Badlands trip. Well, we finally made it! We first were treated to Prairie Dog Metropolis before crossing over I-94 into a wonderland of colorful hills and amazing views. We even got to see buffalo! Devil’s Tower was a very cool place to visit. After Mount Rushmore, we visited the Crazy Horse Memorial. Wind Cave is a magical place.",
      "The Badlands have quite a few trails and we honestly were able to essentially do them all, save for the Notch Trail which was closed. Our favorite trail was the Saddle Pass trail as it looked awesome and had a more challenging climb!"
     ],
     "map": {
      "Theodore Roosevelt": "We first were treated to Prairie Dog Metropolis before crossing over I-94 into a wonderland of colorful hills and amazing views. We even got to see buffalo!",
      "Spearfish Canyon": "The next morning we headed south and did a hike at Bear Butte in South Dakota where the wind was howling and it got to a narrow section where the wind was so strong we elected not to continue.",
      "Devils Tower": "Devil’s Tower was a very cool place to visit. The tower is truly an impressive monolith, and even though we never saw a UFO arrive, we did see some amazing views of not only the tower but also the valley around the tower.",
      "Mount Rushmore": "After Mount Rushmore, we visited the Crazy Horse Memorial.",
      "The Needles": "From Prairie Dog taproom, we drove down the Iron Mountain Highway and David was infatuated with the loops along the road! After Iron Mountain, we traveled to the Needles Highway and that drive was quite impressive.",
      "Jewel Cave": "Jewels! Well, gypsum crystals really. Jewel Cave had a lot of them, and we saw a lot of interesting formations in the Cave!",
      "Black Elk Peak": "The next morning, we had a quick breakfast at the lodge and then began our hike into the Black Elk Wilderness. As we ascended, we saw many amazing sights and views, but the highlight was absolutely at the top of the trail which happens to be the summit of Black Elk Peak, the tallest mountain in South Dakota.",
      "Wind Cave": "Wind Cave is a magical place. According to Lakota tradition, it is where they emerged from the underworld and lived prior to the creation of the world.",
      "Badlands": "The Badlands have quite a few trails and we honestly were able to essentially do them all, save for the Notch Trail which was closed. Our favorite trail was the Saddle Pass trail as it looked awesome and had a more challenging climb! After Badlands, we decided to stop at Wall Drug because why not, and then went to an awesome brewery outside Rapid City called Hairy Cow brewing!",
      "Scotts Bluff": "The next day took us to Agate Fossil Beds and Scotts Bluff in Nebraska and Fort Laramie in Wyoming, with a rainbow on the drive north.",
      "Fort Laramie": "The next day took us to Agate Fossil Beds and Scotts Bluff in Nebraska and Fort Laramie in Wyoming, with a rainbow on the drive north."
     }
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-09-theodore-roosevelt/2026-09-theodore-roosevelt-09.jpg", "cap": "Scrambling on the Caprock Coulee trail", "pos": "85% 50%" },
    { "src": "continued_trips/2026-09-devils-tower-deadwood/2026-09-devils-tower-deadwood-04.jpg", "cap": "At Devils Tower" },
    { "src": "continued_trips/2026-09-custer-black-elk-peak/2026-09-custer-black-elk-peak-05.jpg", "cap": "Cathedral Spires, off the Needles Highway", "pos": "35% 50%" },
    { "src": "continued_trips/2026-09-custer-black-elk-peak/2026-09-custer-black-elk-peak-19.jpg", "cap": "On top of Black Elk Peak", "pos": "95% 50%" },
    { "src": "continued_trips/2026-09-badlands/2026-09-badlands-08.jpg", "cap": "A bison in the Badlands" },
    { "src": "continued_trips/2026-09-scotts-bluff-fort-laramie/2026-09-scotts-bluff-fort-laramie-04.jpg", "cap": "A covered wagon at Scotts Bluff", "pos": "30% 50%" }
   ],
   "folders": ["2026-09-bear-butte-spearfish", "2026-09-rushmore-crazy-horse", "2026-09-jewel-cave", "2026-09-wind-cave"]
  },
  {
   "month": 10,
   "trips": [
    {
     "dates": "October 17 to 18",
     "place": "Shenandoah National Park, VA",
     "text": [
      "We went back to Shenandoah for the fall color! We drove Skyline Drive with the leaves turning, hiked to the top of Hawksbill, the highest peak in the park, and stopped at Dark Hollow Falls."
     ]
    },
    {
     "dates": "October 31",
     "place": "The Finger Lakes, NY",
     "text": [
      "We spent Halloween in the Finger Lakes, with the hills all red and orange. We took in the view at Treman State Park and ended the day beside Cayuga Lake at Taughannock."
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-10-shenandoah/2026-10-shenandoah-03.jpg", "cap": "An overlook on Skyline Drive, Shenandoah", "pos": "45% 50%" },
    { "src": "continued_trips/2026-10-shenandoah/2026-10-shenandoah-05.jpg", "cap": "On top of Hawksbill, Shenandoah", "pos": "95% 50%" },
    { "src": "continued_trips/2026-10-shenandoah/2026-10-shenandoah-06.jpg", "cap": "Dark Hollow Falls, Shenandoah" },
    { "src": "continued_trips/2026-10-finger-lakes/2026-10-finger-lakes-02.jpg", "cap": "Fall color in the Finger Lakes" },
    { "src": "continued_trips/2026-10-finger-lakes/2026-10-finger-lakes-03.jpg", "cap": "A red maple near Cayuga Lake" }
   ]
  },
  {
   "month": 11,
   "label": "Thanksgiving",
   "trips": [
    {
     "place": "Atlanta, GA & Little River Canyon, AL",
     "text": [
      "As we entered the Holiday Season, we spent Thanksgiving in Georgia and saw our Aunt Maureen, Uncle Dan, and cousins Brock, Carissa, Hadley and Hannah! We also hiked a bit in Little River National Preserve and did a Cave Tour at Cathedral Caverns in Alabama! Finally, we spent a day in Atlanta and did various touristy things such as the Zoo (pandas!), World of Coke, and Georgia Aquarium!"
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-11-atlanta/2026-11-atlanta-01.jpg", "cap": "Dinner near Atlanta", "pos": "55% 50%" },
    { "src": "continued_trips/2026-11-atlanta/2026-11-atlanta-03.jpg", "cap": "The panda at Zoo Atlanta", "pos": "80% 50%" },
    { "src": "continued_trips/2026-11-atlanta/2026-11-atlanta-05.jpg", "cap": "A beluga at the Georgia Aquarium", "pos": "50% 45%" },
    { "src": "continued_trips/2026-11-alabama/2026-11-alabama-01.jpg", "cap": "The falls at Little River Canyon" },
    { "src": "continued_trips/2026-11-alabama/2026-11-alabama-05.jpg", "cap": "Inside Cathedral Caverns, Alabama" },
    { "src": "continued_trips/2026-11-blue-ridge/2026-11-blue-ridge-02.jpg", "cap": "On the Blue Ridge in Virginia", "pos": "70% 50%" }
   ]
  },
  {
   "month": 12,
   "label": "The holidays",
   "trips": [
    {
     "place": "Cincinnati, OH, New Orleans, LA & Savannah, GA",
     "text": [
      "For Christmastime, we returned to Cincinnati to see family and friends! We also got to run a lot on the Shaker Trace trail as the weather was great on Monday and Tuesday before Christmas! After Christmas, we headed south to Louisiana and had a bit of a bayou adventure doing swamp tours, the Tobasco Factory tour, and eating our way through New Orleans! We then drove east along the Gulf Coast to see the beach sights before doing a trail and glass bottom boat tour near Gainesville Florida! Finally, we are ringing in 2027 in Savannah!"
     ]
    }
   ],
   "photos": [
    { "src": "continued_trips/2026-12-cincy/2026-12-cincy-04.jpg", "cap": "Christmas Eve lunch with family in Cincinnati", "pos": "50% 72%" },
    { "src": "continued_trips/2026-12-honey-island-swamp/2026-12-honey-island-swamp-02.jpg", "cap": "Two raccoons on the swamp tour outside New Orleans", "pos": "45% 60%" },
    { "src": "continued_trips/2026-12-lake-martin-avery-island/2026-12-lake-martin-avery-island-02.jpg", "cap": "Cypress trees on Lake Martin, Louisiana", "pos": "80% 50%" },
    { "src": "continued_trips/2026-12-new-orleans/2026-12-new-orleans-08.jpg", "cap": "Bourbon Street, New Orleans" },
    { "src": "continued_trips/2026-12-new-orleans/2026-12-new-orleans-07.jpg", "cap": "Dinner at Mr. B's Bistro, New Orleans", "pos": "65% 50%" },
    { "src": "continued_trips/2026-12-gulf-coast/2026-12-gulf-coast-01.jpg", "cap": "White sand at Pensacola Beach, Florida", "pos": "60% 50%" }
   ],
   "folders": ["2026-12-tupelo"]
  }
 ],

 "letter": {
  "date": "January 1, 2027",
  "place": "Savannah, GA",
  "title": "A letter from the Murnan Family",
  "envelope": true,
  "paras": [
   "Happy 2027! Over the last year, the biggest event of the year occurred on February 4th, when Yinja both became a Murnan and a Citizen! Our newest nephew entered the world! He is truly a cutie! Yinja also turned 30 this year and he finally got to see Yosemite, amongst many other natural beauties in California for his birthday trip! On top of all this, Yinja’s parents came to visit in August and we took them on many trips, but the best two for them was a surprise trip to Niagara Falls where we did the Cave of the Winds tour (highly recommended), and also a tour of Luray Caverns!",
   "We also did other fun trips this year, including a Memorial Day Weekend trip to San Diego where we got to meet up at the zoo with David’s brother Jake and his partner Matt (after a very eventful flight to SAN the night before), a fun 4th of July weekend trip to Vermont, a Black Hills trip full of sights, caves, and wildlife, and fall! Towards the end of the year we got to see family and friends both in Georgia and Cincinnati!",
   "Here’s to a great 2027! May it be filled with friends, family, and plenty of adventures!"
  ]
 }
};
