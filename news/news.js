/*
 * What's new, on the CEA Atlas website. Made by tools/news.py from the extension's own page: change it there.
 *
 * To add a version, put it at the top of NEWS. Keep each line to what someone would notice. A version with "show" gets a
 * drawing beside each of its items; the drawings are at the bottom of whats-new.css.
 */
(() => {
  'use strict';
  const NEWS = [
    { v: '0.83', t: 'Health brief', items: [
      ['users', 'One entry for each person', 'CEA’s health conditions report, sorted out: each person’s conditions, medication and dietary needs together, with the most serious first.', '', 'Open <b>Reports</b>, then <b>Atlas Reports</b>, then <b>Health brief</b>'],
      ['list-check', 'Lists for the day', 'A medication list that starts with people who don’t self-medicate, and a kitchen sheet with food needs and allergies only.', '', 'Press <b>Medication list</b> or <b>For the kitchen</b>'],
      ['table', 'Report buttons back in one row', 'The bar above every CEA report had stretched into a tall block with a black box in it. That’s fixed.', '', ''],
    ] },
    { v: '0.82', t: 'Steadier when things go wrong', items: [
      ['wifi', 'A dropped connection won’t sign you out', 'CEA signs you out if the Wi-Fi blinks. Atlas now waits for it to come back, and what you’ve typed stays on the page.', '', ''],
      ['print', 'Pages print properly', 'Print any page and you get its words and tables in ink on white, without the menus, search boxes or blank sheets.', '', 'Press <b>Ctrl</b> and <b>P</b>'],
      ['sliders', 'Settings you can see at once', 'The window from the Atlas icon now fits the main choices first, with the rest under More settings.', '', 'Press the <b>Atlas</b> icon in your toolbar'],
    ] },
    { v: '0.81', t: 'Start something', items: [
      ['plus', 'Start from the menu', 'Each menu now has buttons for the jobs people do most, like New activity, New Sentinel report and Print a roll. You only see the ones that suit you.', '', 'Press the arrow beside <b>People</b> or <b>Activities</b>'],
      ['location-dot', 'The Command map stays put', 'Turning the model or pressing the zoom buttons at a unit no longer jumps you in close.', '', 'Open <b>Reports</b>, then <b>Command map</b>'],
      ['clock', 'A quicker, tidier Atlas', 'Home opens with less work for your computer, and small faults are fixed on phones and report cards.', '', ''],
    ] },
    { v: '0.80', t: 'Joining and leaving', items: [
      ['users', 'Who came and who went', 'See how many people joined and how many left, by month, quarter or year, for up to ten years.', '', 'Open <b>Reports</b>, then <b>Joining and leaving</b>'],
      ['clock', 'How long people stay', 'Atlas reads a sample of the people who left, and shows how long they’d been in, how old they were, and where they left from.', '', 'Press <b>Read 60 of them</b>'],
      ['chart-column', 'Joined, unit by unit', 'Pick a region or a unit, and count who joined each one. Keep it all as a PDF or in Excel.', '', 'Press <b>Count</b>'],
    ] },
    { v: '0.79', t: 'Command map, polished', items: [
      ['users', 'Adults count too', 'Every state, region and unit now shows its adults beside its cadets, with their ranks. See which units have no adults, or a lot of cadets to each one.', '', 'Open <b>Reports</b>, then <b>Command map</b>'],
      ['location-dot', 'The map stays where you put it', 'Press a unit and a card opens, without the map zooming. Fly to its site when you’re ready.', '', 'Press any light on the map'],
      ['chart-column', 'More for the columns to show', 'Everyone, adults, units, the average unit, and how many cadets have been promoted.', '', 'Press <b>Columns show</b>'],
    ] },
    { v: '0.78', t: 'Who’s current', items: [
      ['circle-check', 'Am I current?', 'What’s run out, what runs out next and what’s fine, from your own record. Put the dates in your calendar, with a reminder a month before.', '', 'Open <b>Learning</b>, then <b>Am I current?</b>'],
      ['list-check', 'Who’s current in your unit', 'Training and requirements has a new name. Start your list from what CEA asks for when someone joins, if your menu has it, then add your own.', '', 'Open <b>People</b>, then <b>Who’s current</b>'],
      ['upload', 'Everyone on the same list', 'Save your list as a file and send it on. Whoever opens it has the same list as you. There’s nobody’s name in it.', '', 'Press <b>Change the list</b>'],
    ] },
    { v: '0.77', t: 'Training setup', items: [
      ['circle-check', 'See what needs fixing', 'Programs past their end date, rules that ask for something that’s turned off, and more. Each one says how to fix it.', '', 'Open <b>Learning</b>, then <b>Training setup</b>'],
      ['compass', 'Rules in plain words', 'Who can start each program, what’s in it and what it gives. Press a qualification to see where it comes from and what needs it.', '', ''],
      ['users', 'What leads to what', 'A map of the programs that open the way to others, and what each kind of member needs to join.', '', ''],
    ] },
    { v: '0.76', t: 'Sentinel trends', items: [
      ['compass', 'WHS events over time', 'How many events are in CEA’s Sentinel list, by month, quarter or year, beside the same time a year earlier.', '', 'Open <b>Reports</b>, then <b>Sentinel trends</b>'],
      ['users', 'Unit by unit', 'Every area side by side. Press one to look inside it, right down to a single unit.', '', ''],
      ['clock', 'What isn’t finished', 'How many reports are still open, and how many were saved but never sent in. The PDF and Excel copies have totals only.', '', ''],
    ] },
    { v: '0.75', t: 'A clearer Sentinel form', items: [
      ['compass', 'See where you’re up to', 'All six steps are listed down the side, with the one you’re on marked. On a phone it’s a bar across the top.', '', 'Open the Sentinel form in CEA and press <b>Add</b>'],
      ['file-lines', 'Notes you can read', 'The opening notes are a comfortable width, and what to do about Comcare stands out. Policy, security and privacy notes open with a press.', '', ''],
      ['circle-check', 'Bigger buttons', 'Yes, No, Next and Back are easy to see and to press. If Next is missing, the form says why.', '', ''],
    ] },
    { v: '0.74', t: 'Strength breakdown', items: [
      ['users', 'Count people any way you like', 'By unit, rank, gender, age, or cadet and adult. Split one by another, such as rank by gender.', '', 'Open <b>Strength breakdown</b> from Atlas tools'],
      ['compass', 'Look closer', 'Press a unit to look inside it, or a rank to see only those people. Everyone is read once, and then every filter is instant.', '', ''],
      ['file-lines', 'Keep a copy', 'A PDF or an Excel file, with totals only. Numbers under five can be left as “Under 5”.', '', 'Press <b>PDF</b> or <b>Excel</b>'],
    ] },
    { v: '0.73', t: 'Activity flyers', items: [
      ['image', 'A poster for the wall', 'One page with when, where and a code to scan. The steps to nominate and send in the consent form are printed beside it.', '', 'Open an activity and press <b>Flyer</b>'],
      ['file-lines', 'Handouts to cut up', 'The same flyer, four to a page. Give them out on parade night.', '', 'Pick <b>Handouts</b> on the flyer'],
      ['compass', 'Cadets don’t need Atlas', 'The code opens the activity in CEA. Scan it yourself before you print a stack.', '', ''],
    ] },
    { v: '0.72', t: 'My next steps', items: [
      ['compass', 'What to do next, for cadets', 'One page with your forms, what you can join, what you’re going to and your training. The thing to do first is at the top.', '', 'Press <b>See my next steps</b> on Home'],
      ['user-plus', 'Put your name down', 'Activities that are open to you, with when they close and the button to nominate. Say why you’d like to go, and your unit gets it.', '', 'Open <b>My next steps</b>'],
      ['pen', 'Consent forms in three steps', 'Get the form, get it signed, send it in. A clear photo of it is fine. The steps are on the activity’s own page as well.', '', 'Open <b>My next steps</b>, or the activity'],
      ['house', 'A simpler Home for cadets', 'It starts with what’s next. If you’ve arranged your own Home, it stays as you left it.', '', ''],
    ] },
    { v: '0.71', t: 'Shorter menus', items: [
      ['bars', 'Fewer links, in plain groups', 'Each menu at the top now holds the pages people use most, sorted by what you’re doing. Nothing has gone: press Everything in People, or another section, for the rest.', '', 'Rest the mouse on a heading, or press the arrow beside it'],
      ['compass', 'More', 'Workflow history, all pages, Atlas tools, help and this page, in one place at the end. The toolbox is in there too, for the people who have one.', '', 'Press <b>More</b>'],
      ['clock', 'One workflow history', 'Members, units, activities and learning are one press apart, across the top of the page. Turning 18 and Cadets over 18 work the same way.', '', 'Open <b>More</b>, then <b>Workflow history</b>'],
    ] },
    { v: '0.70', t: 'Your unit over time', items: [
      ['clock', 'Year by year', 'Parade nights, activities, nights away and people who joined, for the last 3, 5 or 10 years. Press a year to see what happened in it.', '', 'Open <b>Reports</b>, then <b>Unit over time</b>'],
      ['users', 'Look further back', 'How strong the unit was each month, who joined and left, and how long cadets stay. Atlas says how many records it needs before it starts.', '', 'Press <b>Find them</b>'],
      ['medal', 'Who’s led it', 'Everyone CEA has in the unit’s key positions, on one timeline.', '', ''],
      ['play', 'Show it or hand it on', 'As slides with a voice over to read, as a PDF, or in Excel. Names stay out unless you turn them on.', '', 'Press <b>Present</b>'],
    ] },
    { v: '0.69', t: 'The map comes alive', items: [
      ['compass', 'Command map', 'A 3D map of Australia with a column of cadets for each state and a light for every unit. Press one to fly in, or press Fly through and watch.', '', 'Open <b>Reports</b>, then <b>Command map</b>'],
      ['location-dot', 'All the way down to a unit', 'See where it parades, its elements, and who runs it, with their photo and rank slide.', '', 'Press a state, an area, then a unit'],
      ['cube', 'Atlas Experiences', 'Every map, model and story in one place, with how long each takes to arrive.', '', 'Open <b>Reports</b>, then <b>Atlas Experiences</b>'],
      ['eye', 'A quick look at big areas', 'Activity risk now says how much there is to read before it starts. For a big area it offers a sample of 150 activities first.', '', 'Open <b>Activities</b>, then <b>Activity risk</b>'],
    ] },
    { v: '0.68', t: 'How risky, and is it changing', items: [
      ['chart-column', 'Activity risk', 'The ratings on your activities’ risk assessments, before and after controls, by month, quarter or year, going back up to five years.', '', 'Open <b>Activities</b>, then <b>Activity risk</b>'],
      ['arrow-down-short-wide', 'The hazards, ranked', 'See which come up most, which are still high after controls, and which the controls barely change.', '', 'Change <b>Rank by</b>'],
      ['table', 'Side by side', 'Compare kinds of activity, areas and units. It prints, and opens in Excel.', '', ''],
      ['clock', 'Stop and come back', 'Atlas reads a few risk assessments at a time from CEA, newest first. It remembers finished months, so it carries on where it left off.', '', ''],
    ] },
    { v: '0.67', t: 'Who’s out of date', items: [
      ['list-check', 'See whose training has expired', 'Make a list of what people must have, such as first aid. Atlas shows what’s expired, what runs out in the next 90 days, and who’s never had it, for one unit or everything under it.', '', 'Open <b>People</b>, then <b>Training and requirements</b>'],
      ['user-check', 'Cadets over 18', 'Who’s aging out this year, who’s on an extension, whose extension is running out, and anyone past their end date.', '', 'Open <b>People</b>, then <b>Cadets over 18</b>'],
      ['file-lines', 'Share the totals without the names', 'Both new reports print with or without names, and open in Excel.', '', 'Press <b>PDF</b>, then untick <b>Names</b>'],
      ['cards', 'Photo board is in the menus now', 'It was only on the Atlas Reports page before. Commander’s brief, People map and Results that didn’t go through were missing from the menus too.', '', 'Open <b>People</b> or <b>Units</b>, then <b>Photo board</b>'],
      ['expand', 'Fill the screen', 'Maps, charts and reports have a <b>Full screen</b> button, and so does everything in Atlas Reports. Press <b>Esc</b> to leave.', '', ''],
    ] },
    { v: '0.66', t: 'See your people', items: [
      ['cards', 'A photo board worth printing', 'Everyone in a unit with their photo, rank slide and position, by rank, by section or A to Z. Print it on A4, or on A3 for a wall.', '', 'Open <b>Units</b>, then <b>Photo board</b>'],
      ['sitemap', 'A map of your people', 'Move around a unit by rank or by section. Press someone for their details, or search and it takes you to them.', '', 'Open <b>Units</b>, then <b>People map</b>'],
      ['cube', 'Stand them up in 3D', 'One press tips the map back and everyone stands up on it. If your computer finds that hard going, it offers to go back to flat.', '', 'On the People map, press <b>3D</b>'],
      ['image', 'Huge photos don’t hold you up', 'Some photos in CEA are 10 to 30 MB. Atlas stops those downloads early and uses the small copy inside the file, and shows you which ones need replacing.', '', ''],
    ] },
    { v: '0.65', t: 'Results that didn’t go through', items: [
      ['triangle-exclamation', 'Find results that faulted', 'One list of every result CEA started and never finished, across all the activities you can see. Atlas checks each one and names the people who still need it, then takes you to CEA’s Resubmit button.', '', 'Open <b>Activities</b>, then <b>Results that didn’t go through</b>'],
      ['users', 'Did everyone get theirs?', 'Learning track can now check a whole unit’s activities, person by person. It finds anyone whose result failed, who was never given one, or who wasn’t enrolled.', '', 'In <b>Learning track</b>, press <b>Check everyone</b>'],
    ] },
    { v: '0.64', t: 'Learning that makes it onto the record', items: [
      ['award', 'Learning track', 'See what an activity taught, who came, and who still doesn’t have a result. It tells you what’s in the way, such as a roll that isn’t finished or somebody who isn’t enrolled, and takes you to the right page to fix it.', '', 'Open an activity you run, then press <b>Learning track</b>'],
      ['list-check', 'Check before you go', 'The same page works before an activity. It lists anyone who isn’t in a learning group or isn’t enrolled, while there’s still time to sort it out.', '', 'Try it on something you have coming up'],
      ['circle-question', 'Results nobody gave', 'Look back over a unit’s activities and find the ones that finished without the learning being awarded.', '', 'Open <b>Activities</b>, then <b>Learning track</b>'],
    ] },
    { v: '0.63', t: 'Everything Atlas does, in one place', items: [
      ['compass', 'Atlas tools', 'One page with every tool you can use, grouped by what you’re trying to do, such as running an activity or looking after your unit. You only see what your role lets you use.', '', 'Press your name at the top right, then <b>Atlas tools</b>'],
      ['print', 'The same buttons everywhere', 'Every tool now has its Excel and PDF buttons in the same spot, with the same names.', '', 'Look at the top right of any tool'],
      ['flag', 'Your unit stays picked', 'Choose a unit in one tool and the next tool starts with it too, until you refresh CEA.', '', 'Try it in <b>Turning 18</b>, then <b>Who holds what</b>'],
    ] },
    { v: '0.62', t: 'Your cadets on the map', items: [
      ['compass', 'A command report', 'Head counts drawn on a map of Australia, with places filled, unit sizes, ranks and more. Show it full screen, or keep it as a PDF or a PowerPoint you can edit, with a script to read out. It’s for people whose CEA menu has the strength report.', '', 'Open <b>Reports</b>, then <b>Atlas builder</b>, then <b>Command report</b>'],
    ] },
    { v: '0.61', t: 'Who’s in every position', items: [
      ['users', 'A position report, for system admins', 'Every cadet force position in one place: how full each region is, which are empty, and any with more than one person in them. It prints, and opens in Excel.', '', 'Open <b>More</b>, then <b>Position report</b>'],
    ] },
    { v: '0.60', t: 'Find the page you need', items: [
      ['magnifying-glass', 'Find knows more of CEA', 'Type “emergency contacts”, “parade address” or “mark roll” and Find lists that part, on whatever you have open or on your own record or unit. It only lists what CEA lets you open, and it lists how-to guides too.', '', 'Press <b>Find</b> at the top, or Ctrl K'],
      ['inbox', 'CEA’s emails and page text, for system admins', 'CEA keeps them in several places, under code names. They’re now in one list, with plain names, a preview and when each was last changed.', '', 'Open <b>More</b>, then <b>Emails and wording</b>'],
    ] },
    { v: '0.59', t: 'Reports that fill the screen', items: [
      ['chart-column', 'Reports use the whole width', 'CEA’s reports now grow to the edges of the box, whatever size your screen is.', '', 'For a smaller one, pick <b>Page size</b> above the report'],
      ['users', 'Your role, set when you sign in', 'If you hold more than one role, Atlas asks which one CEA’s older pages should use. It remembers, and tells you next time if it worked.', '', 'Look at the bottom right after you sign in'],
      ['shirt', 'A better unit list on uniform orders', 'Type part of a unit’s name to find it, instead of scrolling through a long plain list.', '', 'Open <b>Logistics</b>, then uniform orders'],
      ['compass', 'A map of CEA, for system admins', 'Every page CEA has, drawn as a tree. Move around it, search it, and see how to get to each page.', '', 'Open <b>More</b>, then <b>CEA map</b>'],
      ['calendar-days', 'Leave pages, for system admins', 'CEA has pages for time away that its menus don’t link to. The toolbox now lists them, with a note that leave looks turned off.', '', 'Open <b>More</b>, then <b>All of the toolbox</b>'],
    ] },
    { v: '0.58', t: 'Logistics', items: [
      ['boxes-stacked', 'Uniforms and stores in one place', 'Uniform orders first, then assets, ICT assets, firearms and facilities. Each page has a name that says what it’s for.', 'lgn', 'Press <b>Logistics</b> at the top of any page'],
      ['clock', 'Better on a slow day', 'When CEA is slow or has a fault, Atlas waits, says so and offers to try again. Before, some screens fell back to CEA’s plain page.', '', 'You don’t need to do anything'],
    ] },
    { v: '0.57', t: 'Pick your role first', items: [
      ['users', 'Work as', 'If you hold more than one role, pick the one CEA’s older pages should use before you open them.', '', 'Press your name at the top right, then <b>Work as</b>'],
    ] },
    { v: '0.56', t: 'New rank slides', items: [
      ['medal', 'Drawn for all three services', 'Embroidered slides for Army, Navy and Air Force cadets. They show when CEA has no picture of its own for a rank.', 'rkn', 'Open anyone’s record, or print a <b>Service record</b>'],
    ] },
    { v: '0.55', t: 'Help for volunteers', items: [
      ['coins', 'Your days on Home', 'Days you have left, days you haven’t claimed yet, and days with an approver.', 'vdn', 'On <b>Home</b>, if CEA has a volunteer pay tier for you'],
      ['timeline', 'Where’s my claim?', 'Who has each claim now, how long they’ve had it, and whether it was sent back.', 'vtn', 'Open <b>My claims</b>'],
      ['chart-column', 'My volunteer year', 'Your days by month and by what they were for. Print it, or open it in Excel.', 'vyn', 'Open <b>My claims</b>, then <b>My volunteer year</b>'],
      ['clock', 'Payments that got stuck', 'For staff. Claims still waiting on someone, longest wait first.', '', 'Open <b>Atlas builder</b> from Reports'],
    ] },
    { v: '0.54', t: 'Every role on one map', items: [
      ['table', 'Role map', 'For system admins. What every role can do in CEA and on the older pages, side by side.', 'rmn', 'Open <b>More</b>, then <b>Role map</b>'],
      ['coins', 'Roles by CVP tier', 'Which roles get each tier, which have none set, and what changes soon.', 'cvn', 'Open <b>Role map</b>, then <b>CVP tiers</b>'],
      ['magnifying-glass', 'Worth a look', 'Roles that do the same thing, roles that do nothing, and permissions nobody uses.', 'wln', 'Open <b>Role map</b>, then <b>Worth a look</b>'],
    ] },
    { v: '0.53', t: 'Faster reports, and activities you can sort', items: [
      ['list-check', 'Sort your activities', 'Tell Atlas what’s a parade night, what’s field and what’s community. Every report uses it.', 'kdn', 'Open <b>Year planner</b>, then <b>Sort them one by one</b>'],
      ['arrow-up-right-from-square', 'Quicker to load', 'Reports that read a lot of records now read up to three at once.', 'fsn', 'Open any report. There’s nothing to turn on'],
      ['clock', 'You can see it working', 'The commander’s brief says what it’s getting and how far along it is.', 'ldn', 'Open <b>Units</b>, then <b>Commander’s brief</b>'],
      ['table', 'Tidier old pages', 'Buttons, search boxes and tables line up on the pages CEA hasn’t rebuilt.', 'oln', 'Open one of CEA’s older pages'],
    ] },
    { v: '0.52', t: 'What’s next, what’s stopping you, and who’s on duty', items: [
      ['clock', 'Duty roster board', 'One day at a time, with the gaps, the groups with two duties at once, and anyone in both.', 'dtn', 'Open an activity, then <b>Conduct</b>, <b>Roster</b> and <b>By day</b>'],
      ['flag', 'My path', 'The way to your next rank as a trail, with what’s done and what’s left.', 'mpn', 'Open <b>Learning</b>, then <b>My path</b>'],
      ['circle-question', 'Why can’t I do this?', 'Each action says what it’s for. If CEA won’t let you, it says why.', 'wyn', 'Open a person’s record, then <b>Actions</b>'],
      ['print', 'Duty roster to print', 'A page for each day to put on the wall, with who’s in each group if you want it.', 'dpn', 'Open <b>Atlas builder</b>, then <b>Duty roster</b>'],
    ] },
    { v: '0.51', t: 'Know your people, and look back well', items: [
      ['award', 'Who holds what', 'A unit’s qualifications on one grid. See who has first aid, who doesn’t, and whose runs out soon.', 'hwn', 'Open <b>People</b>, then <b>Who holds what</b>'],
      ['clipboard-check', 'After the activity', 'How it went, on a page or two: who came, what was learned, and what to change next time.', 'afn', 'Open <b>Atlas builder</b>, then <b>After the activity</b>'],
      ['medal', 'Promotion board sheet', 'A line for each cadet, with time in rank, courses, what’s missing and room to write.', 'bsn', 'Open <b>Ready for promotion</b>, then <b>Board sheet</b>'],
      ['users', 'Rolls by section', 'Print a unit’s roll split into its own sections, with a page each if you like.', 'rsn', 'Open <b>Unit roll</b>, then <b>Group people by</b>'],
    ] },
    { v: '0.50', t: 'Your unit at a glance, and on the big screen', items: [
      ['flag', 'Commander’s brief', 'One page on a unit: strength by rank, who turned up, the next 90 days, and what needs you. Print it for a meeting, or add handover pages when someone takes over.', 'brd', 'Open <b>Units</b>, then <b>Commander’s brief</b>'],
      ['people-group', 'Unit year in review', 'Your unit’s year to play on the big screen at the annual parade. Type in the awards and your own last words, then print a poster to match.', 'uyn', 'Open <b>Atlas builder</b>, then <b>Unit year in review</b>'],
    ] },
    { v: '0.49', t: 'Know what’s left before the day', items: [
      ['list-check', 'Ready to run?', 'Everything your unit has coming up on one board: the plan, people, risks, first aid, support, consent and approval. Press an activity to see what’s left, with a link to the part of CEA that fixes it.', 'rdy', 'Open <b>Activities</b>, then <b>Ready to run?</b>'],
      ['users', 'Who could fill this role?', 'When an activity is short of someone, ask CEA who meets the role’s rules. Choose a person and their name goes into CEA’s form, ready for you to check and add.', 'wcf', 'Open an activity’s <b>Roles</b>'],
    ] },
    { v: '0.48', t: 'Filters that stay out of the way', items: [
      ['sliders', 'Slimmer filters', 'The filters you use most are small buttons in one row, such as unit, dates and rank. Press one, pick, and the list changes. The rest are in a drawer behind Filters, so the list starts higher up the page.', 'flt', 'Open <b>People</b> or <b>Activities</b>'],
      ['circle-check', 'One look everywhere', 'Search boxes, buttons, headings and cards now come in the same few sizes on every page, in every theme.'],
    ] },
    { v: '0.47', t: 'The whole year, on one page', items: [
      ['calendar-days', 'Year planner', 'Your unit’s whole year on one sheet for the depot wall, coloured by the kind of activity, with school holidays shaded for your state. The dates come as a list for a newsletter, and as a calendar file families can add to a phone.', 'wyp', 'Open <b>Atlas builder</b> from Reports'],
      ['star', 'My year', 'One year in cadets as a poster to keep: parade nights, camps, nights away, a new rank and what was learned. Press Play and it runs as a short story, full screen.', 'wmy', 'Open <b>My details</b>, then <b>My year</b>'],
    ] },
    { v: '0.46', t: 'Polished all round', items: [
      ['calendar-days', 'Press a month', 'A strip of months sits over your activities, with a bar for how much is on. Press one to see only that month, and press it again to see everything.', 'mos', 'Open <b>Activities</b>'],
      ['list-check', 'Rolls at a glance', 'Every roll shows who’s here, who’s away and who’s still to mark, with a button straight to the next one that’s open. The review after an activity shows a figure for each place.'],
      ['compass', 'Every section has a proper front', 'People, Activities, Units, Learning and Reports open with a search and a picture for each page. Help has one too, with the things people ask most.'],
      ['id-card', 'A shorter full record', 'The parts of a person’s record are in four groups, with the ones you open most at the top.'],
    ] },
    { v: '0.45', t: 'Every screen, and lighter on CEA', items: [
      ['triangle-exclamation', 'CEA stopped answering? Now you’ll know', 'CEA says nothing when its server has a fault, so a page could look as if it was loading for ever. Atlas tells you what happened and has a Try again button.', 'again'],
      ['coins', 'Your claims and extra days', 'See the days you have left this year, and where every claim and request is up to. Cashbook statements have a new look too.', '', 'Open <b>My claims</b>'],
      ['list-check', 'Templates and risk assessments', 'Work through one part at a time. The outline shows which parts are finished.'],
      ['clock', 'Quicker, and it asks for less', 'Lists CEA has already sent are used again, and pictures are fetched once and made small. Going back to People takes 3 requests instead of 12.'],
    ] },
    { v: '0.44', t: 'More of CEA, done properly', items: [
      ['calendar-days', 'Claim days from a calendar', 'Volunteer pay shows the days you can claim, the ones you already have and the ones that are too late. Press the first day, then the last, and the dates are filled in.', 'days', 'Open <b>My claims</b>, then <b>New claim</b>'],
      ['campground', 'Everything you’ve been part of', 'Activity participation adds up what you’ve been to, shows each month side by side and lists what’s coming up.'],
      ['graduation-cap', 'A whole program in view', 'If you write learning programs, the outline stays beside the part you’re working on, and the history reads as a timeline.'],
      ['people-group', 'Places and people', 'Unit establishments shows what’s left at each rank as you share places out. The strength report shows who’s over and who has room.'],
    ] },
    { v: '0.43', t: 'Your learning, ready to keep', items: [
      ['graduation-cap', 'Learning record', 'Everything you’ve finished and what’s under way, laid out to keep. Each course has its finish date, and a grade or score where CEA has one. Print it, save it as a PDF or open it in Excel.', 'lrn', 'Open <b>My learning</b> and press <b>Learning record</b>'],
      ['compass', 'You can’t miss it loading', 'While CEA is still answering, every Atlas report shows a moving card that says what it’s waiting for and how far along it is. It says so when everything’s in.'],
    ] },
    { v: '0.42', t: 'Make your own reports', items: [
      ['sliders', 'Your own report', 'Pick a subject, such as people, activities or invoices. Then choose the columns, the groups and what to leave out. Turn it into totals with one press, and save it as a PDF or an Excel file.', 'own', 'Open <b>Reports</b>, <b>Atlas builder</b>, then <b>Your own report</b>'],
      ['clock', 'You can see it coming', 'A bar shows how far through the list Atlas is, rows appear as they arrive, and Stop keeps what you have. One report reads 12 pages of a CEA list at most.'],
      ['star', 'Save the design', 'Save a report you’ll want again. Atlas keeps your choices, never the names or figures in it.'],
    ] },
    { v: '0.41', t: 'CEA, explained', items: [
      ['circle-question', 'What’s this page for?', 'Every page now says what it’s for, in a line under its name. Press “About this page” for what you can do there, what catches people out, and what CEA’s words mean.', 'ask', 'Open any page and press <b>About this page</b>'],
      ['life-ring', 'A help centre', 'Step-by-step guides for the jobs people ask about most, such as marking the roll or finding where a request is stuck. Search it in your own words.', '', 'Press <b>Help</b> at the foot of any page'],
      ['table', 'More of CEA has a new look', 'Most of the pages that still looked like the old CEA now have an Atlas screen, with the same fields and the same checks.'],
      ['shield-halved', 'For system admins', 'The pages CEA leaves out of its menus have a proper home in the toolbox, sorted by how much care they need.'],
    ] },
    { v: '0.40', t: 'Print the roll, your way', items: [
      ['clipboard-check', 'Rolls to print', 'A sign-in sheet, a tick for each day, or just the names, for an activity or a whole unit. Group people by section or unit, add your own columns such as “Paid” or “Bus”, then print it or open it in Excel.', 'roll', 'Open an activity and press <b>Print a roll</b>'],
      ['compass', 'Atlas builder', 'Every report Atlas makes, on one full screen. Pick a report, choose what goes in, and watch the pages change as you go.', '', 'Open <b>Reports</b>, then <b>Atlas builder</b>'],
      ['magnifying-glass', 'Report search is back up top', 'The row of Atlas reports is now one slim line. Open it out when you want it, and it stays how you left it.'],
      ['triangle-exclamation', 'Activity pack: print rolls again', 'The pack’s roll was missing people CEA lists as supervisors. That’s fixed. If you printed one from the last two versions, print a new one.'],
    ] },
    { v: '0.39', t: 'Know who’s turning 18', items: [
      ['calendar-days', 'Turning 18', 'Every cadet in a unit who’s 18 already, close to it, or due by the end of next year, on one timeline. Pick 30, 60, 90 or 180 days, then save it as a PDF or an Excel file.', 'year', 'Open <b>People</b>, then <b>Turning 18</b>'],
      ['chart-column', 'Atlas Reports has its own shelf', 'The reports Atlas makes itself now sit together at the top of Reports, away from CEA’s own list.'],
      ['table', 'Proper Excel files', 'Turning 18, Ready for promotion and the applicant tracker all download as real Excel files, with headings that stay put and filters ready to use.'],
      ['id-card', 'Age on a cadet’s card', 'A cadet’s card and record say when they turn 18 if it’s close, or that they’re 18 already.'],
    ] },
    { v: '0.38', t: 'Take the whole activity with you', items: [
      ['print', 'Activity pack', 'Everything about an activity as a PDF: a cover with its own picture, the program, what to bring, staff and groups, risks and what’s being done about them. Tick what goes in, or keep it to one page.', 'pack', 'Open an activity and press <b>Make a PDF</b>'],
      ['triangle-exclamation', 'A page for when something goes wrong', 'The back page has where you are, where to meet the ambulance, the closest hospital and its number, and room to write down what happened. Put it up where everyone can see it.'],
      ['clipboard-check', 'A roll for when there’s no signal', 'Tick it to add everyone’s names, group by group, with boxes to mark as they arrive and leave. Names stay out unless you ask for them.'],
    ] },
    { v: '0.37', t: 'Give a result, then the next one', items: [
      ['graduation-cap', 'Manage learning', 'A new screen for giving results, exemptions and prior learning. The whole program is on one side, with what’s done and what’s left. After each result it takes you to the next one, and can carry the date and comment across.', 'marks', 'Open <b>Manage learning</b> from someone’s record actions'],
      ['clock-rotate-left', 'Clearer names in the menus', 'Member, unit, learning and activity history are now called workflow history everywhere, the same as the pages they open.'],
    ] },
    { v: '0.36', t: 'The best pages, one press away', items: [
      ['compass', 'Drop-downs in the header', 'Rest your mouse on People, Activities, Learning or Units to see what’s inside, with a line on what each page is for. Press the name itself to go straight to the main page.', 'fold', 'Rest your mouse on <b>People</b>, or press the arrow beside it'],
      ['magnifying-glass', 'Search from anywhere', 'People, Activities and Units each have a search box at the top. Type part of a name and press Enter.'],
      ['bars', 'A proper menu on phones', 'The menu button now opens those same sections, one at a time. All pages is still there at the bottom.'],
    ] },
    { v: '0.35', t: 'Who’s ready for the next rank', items: [
      ['medal', 'Every step up, side by side', 'Pick a unit and see how many cadets can go up to each rank today, and what CEA asks for. Press a step for their names.', 'stair', 'Open <b>People</b> and press <b>Ready for promotion</b>'],
      ['calendar-days', 'When the rest will be', 'Not yet shows who’s still waiting, how long they’ve held their rank, and the date they’ll have the time.'],
      ['list-check', 'Look for more than CEA does', 'Add up to four courses or qualifications your unit cares about, and see who has them. When you’ve decided, one button takes you to CEA to promote them.'],
    ] },
    { v: '0.34', t: 'Uniform orders, by size', items: [
      ['boxes-stacked', 'See an order at a glance', 'Every size is a tag, in order, with how many were asked for and how many are in. A line across the top shows how far the order has got.', 'tags', 'Open <b>Logistics</b>, then <b>Uniform orders</b>'],
      ['magnifying-glass', 'Find the right order', 'Pick a stage, or type part of a unit’s name. Press a size for its notes, or copy the lot into a spreadsheet.'],
      ['bars', 'Tasks as a list', 'If you’d rather see your tasks in columns, press the list button beside To do, On hold and Completed. Sort by any heading. Atlas remembers which one you like.'],
    ] },
    { v: '0.33', t: 'Every applicant in one place', items: [
      ['clipboard-check', 'Who’s joining, and what’s missing', 'Everyone waiting on you, adults and cadets, sorted into who’s ready for a decision and who still needs something. Atlas reads each one’s checks for a missing file or expiry date.', 'track', 'Open <b>People</b>, then <b>Applicant tracker</b>'],
      ['list-check', 'Your own checklist', 'Add the things CEA doesn’t know you look for. Mark each one as asked, done or not needed, and set a day to follow up.'],
      ['print', 'A report when you need one', 'Print it, save it as a PDF, or copy it straight into Excel. Atlas can also write the message asking for what’s missing, ready for you to send.'],
    ] },
    { v: '0.32', t: 'Finish an activity, step by step', items: [
      ['clipboard-check', 'The review, one step at a time', 'Who came, what they learnt, volunteer days, money, documents and how it went. Atlas shows what’s done and what CEA still needs before it will close the activity.', 'close', 'Open an activity that’s over and pick <b>Post activity review</b>'],
      ['award', 'Award learning to the right people', 'Pick what, who and the result, then check the list of names before it’s sent. Anyone who was away or isn’t enrolled is marked.'],
      ['coins', 'Volunteer days in a few taps', 'Endorse everyone, or only supervisors, and watch the days add up.'],
    ] },
    { v: '0.31', t: 'A front page for every section', items: [
      ['coins', 'See how the money moves', 'Cashbook opens on a drawing: an invoice is paid by a receipt, receipts go to the bank together, and everything is checked at the end. Press any step to open it.', 'flow', 'Open <b>Units</b>, then <b>Cashbook</b>'],
      ['flag', 'Your unit comes first', 'Units opens with your own parade night, place and phone number, and a box to find any other unit. Learning opens with yours, and People with a search.'],
      ['circle-info', 'What each page is for', 'The pages people use most have a picture and a plain line on what they do. Everything else in CEA’s menu is listed underneath.'],
    ] },
    { v: '0.30', t: 'Forms that show the way', items: [
      ['id-card', 'Applications, one part at a time', 'See what’s done, what’s still needed and what you can leave out. Before you start, Atlas lists what to have ready, and the last page takes you through signing.', 'steps', 'Open <b>People</b>, then <b>Applications</b>'],
      ['list-check', 'Where each one is up to', 'The list of applications shows how far each has got, what it still needs, and why one was sent back.'],
      ['envelope', 'See a message before you send it', 'It takes shape beside you as you write, with who it’s going to in plain words. Atlas points out things like an attachment you mentioned but didn’t add.'],
    ] },
    { v: '0.29', t: 'Your tasks, one after another', items: [
      ['inbox', 'Tasks work like an inbox', 'Your list stays on the left, grouped into late, today, the next 7 days and later. The task you pick opens beside it.', 'inb', 'Press the <b>tray</b> beside your name'],
      ['arrow-right', 'The next one opens by itself', 'Submit a decision and Atlas opens the next task in line. Press Back to the list if that’s enough for now.'],
      ['clock', 'What needs you first', 'Before you open anything, see how many are late, what’s up first and which has waited longest.'],
    ] },
    { v: '0.28', t: 'Units get a front page', items: [
      ['flag', 'See a unit at a glance', 'Parade night, how many cadets, phone numbers, addresses and photos on one page. It also shows what’s still missing, with a button to add it.', 'unit', 'Open <b>Units</b> and pick one'],
      ['pen', 'Every part has its own page', 'Photos are pictures, strength is a chart, and elements are drawn as a tree. If you leave with changes you haven’t submitted, Atlas asks first.'],
      ['id-card', 'Straight to a profile', 'In People, press a name to open the profile. Press anywhere else on the row to see the person beside the list.'],
    ] },
    { v: '0.27', t: 'Your people and activities, at a glance', items: [
      ['timeline', 'Activities on a timeline', 'See parade nights, weekends and courses side by side, with a line for each unit. Drag to move along it, and zoom out to see the whole year.', 'tline', 'Open <b>Activities</b> and press <b>Timeline</b>'],
      ['cards', 'People as cards', 'Faces, rank and position, easy to scan. Atlas remembers whether you like the list or the cards.', null, 'Open <b>People</b> and press <b>Cards</b>'],
      ['chart-column', 'What a search adds up to', 'Beside both lists: cadets and adults, ranks, units, months, and what’s starting soon but isn’t approved. Press a count to narrow the search to it.'],
    ] },
    { v: '0.26', t: 'CEA’s own rank pictures', items: [
      ['medal', 'The right picture for the rank', 'Ranks now use the picture CEA holds, so officers of cadets, colonels and serving Defence members have one too. Where CEA has none, Army Cadets ranks keep our drawing.', null, 'Open <b>People</b>, or anyone’s record'],
      ['circle-check', 'Fetched once, then kept', 'Each picture is kept in your browser, so CEA isn’t asked for it again.'],
    ] },
    { v: '0.25', t: 'Every pop-up, redrawn', items: [
      ['list-check', 'Tasks have room to breathe', 'When it’s due, how late it is and who it’s about are easy to find. The choices are big and side by side, and the buttons never scroll away.', 'box', 'Open <b>Tasks</b> and press any task. Tick a few first to move through them with <b>Next</b>'],
      ['triangle-exclamation', 'One look for all of them', 'Questions, warnings, saved searches and messages now match. A warning still has the hazard tape, and a delete button is red.'],
      ['sliders', 'A better fit on phones and tablets', 'Nothing in a pop-up runs off the side. Filters line up on a phone, Home leaves no holes on a tablet, and tabs fade where there’s more to see.'],
    ] },
    { v: '0.24', t: 'Activities at a glance', items: [
      ['clipboard-check', 'The whole plan on one page', 'Activity details opens on every part of the activity at once: dates, places, who’s filled which role, risk, medical and paperwork. Whatever still needs finishing is at the top.', 'plan', 'Open an activity and pick <b>Activity details</b>, then press any part'],
      ['user-check', 'Mark the roll at the door', 'Everyone on a full screen. Tap people as they arrive, or type a name and press Enter. There’s undo, and nothing is saved until you say so.', 'door', 'In an activity, open <b>Conduct</b>, then <b>Mark Roll</b>, pick a roll and press <b>Mark at the door</b>'],
      ['expand', 'Shorter pages', 'Each part uses the full width, with side-by-side cards. Long explanations wait behind a small button.'],
      ['calendar-check', 'The roll on the day', 'When an activity is on, its overview has a button that goes to the roll.'],
      ['location-dot', 'Where a unit parades', 'The street map is gone from the unit map, because CEA’s tree only gives us a unit’s town.', null, 'Pick a unit, then press <b>Find in Google Maps</b> to see where it parades'],
    ] },
    { v: '0.23', t: 'Something for the season', items: [
      ['star', 'Snow at Christmas, fireworks at New Year', 'Home dresses up on special days. There are painted eggs and a bilby at Easter, bats at Halloween, and confetti for the Army Cadets’ birthday.', 'snow', 'See them all under your name: <b>Settings</b>, <b>Seasonal effects</b>, then <b>Show me</b>'],
      ['clock', 'Quiet on the days that matter', 'Anzac Day and Remembrance Day have poppies and three words, and nothing else.'],
      ['sliders', 'Easy to turn off', 'One switch, under your name or in the CEA Atlas button. They sit behind the words, and stand still if your computer asks for less motion.'],
    ] },
    { v: '0.22', t: 'A closer look at Australia', items: [
      ['location-dot', 'Zoom from Australia to a town', 'Keep zooming and the land levels off, town names come in, and every flag stands at its own town.', 'map', 'Open <b>Unit tree</b>, then choose <b>Australia</b>'],
      ['people-group', 'Every unit can be seen', 'Units close together share one flag with a number on it. Zoom in, or press the number, and they spread out.'],
      ['wind', 'Smooth from start to stop', 'Moving about the 3D maps is one even glide. Drag to move, use the other button to turn, and the wheel zooms to where you point.'],
      ['mountain-sun', 'Calmer land', 'Hills are lower, and lie down as you get close, so nothing hides behind them.'],
    ] },
    { v: '0.21', t: 'Make Home yours', items: [
      ['sliders', 'A new way to arrange Home', 'The page steps back and everything you can add sits beside it. Pick a widget up by any part and the others make room. There’s undo and redo, and it works by keyboard and touch.', 'home', 'Press <b>Arrange home</b> under your widgets, or drag the small handle at the top of one'],
      ['clipboard-check', 'What needs doing', 'A new widget puts late tasks, returned requests and this week’s activities in one list, most urgent first.'],
      ['calendar-check', 'Four more widgets', 'A countdown to your next activity, the week ahead, a card with your rank slide, and the date and time group.'],
      ['palette', 'More say in how it looks', 'Choose a full or slim top, which numbers show there, the space between widgets, and map contours behind them. There are six ready-made homes to start from.'],
      ['users', 'Past members', 'People search can list past members. Find now searches what you picked under Look for.'],
    ] },
    { v: '0.20', t: 'Long records, easy to read', items: [
      ['award', 'Qualifications on one board', 'What’s expired or due soon comes first. Groups share rows, so a long record has no big gaps. Press one to see its dates, files and certificates.', 'board', 'Open a record and pick <b>Qualifications</b>'],
      ['download', 'Certificates in one place', 'Every certificate is under its course, newest first, ready to download.'],
      ['magnifying-glass', 'Find a qualification', 'Search a long record by name, group or reference.'],
      ['bell', 'Know when there’s an update', 'If you added CEA Atlas from the zip, Home tells you when a newer version is out. You can turn that off below.'],
    ] },
    { v: '0.19', t: 'Never miss a change', items: [
      ['star', 'A page for every update', 'After an update, the main changes open here one time. You can switch that off at the bottom of this page.', 'tab', 'Come back from the foot of any page: <b>What’s new in CEA Atlas</b>'],
    ] },
    { v: '0.18', t: 'Your service, on paper', items: [
      ['award', 'Service record', 'Print a record on A4, or save it as a PDF: photo, rank slide, career chart, qualifications and every activity attended. Pick one page or the full history. Personal details stay out unless you tick them.', 'paper', 'Open a record and press <b>Service record</b>'],
      ['sliders', 'Report options', 'Choosing what goes in a report has its own panel, with search, tick lists, calendars and quick dates. After a run it folds away and says what you picked.', 'opts', 'Open <b>Reports</b> and pick one'],
      ['id-card', 'Full record', 'Ranks with their slides, how long each position was held, and activities by year with nights away.', 'record', 'The <b>Full record</b> tab on a record'],
      ['triangle-exclamation', 'When a report won’t open', 'A clear message says why, and where to go next.', 'tape'],
    ] },
    { v: '0.17', t: 'Reports that fit', items: [
      ['chart-column', 'Reports use the whole screen', 'A report sits in the middle like a page, sized to suit your screen.'],
      ['table', 'Read every page into one table', 'Table view can put all of a report’s pages together, to sort and filter.'],
      ['star', 'A new reports list', 'Every report on one page in groups, with search and stars.'],
    ] },
    { v: '0.16', t: 'Atlas Reports', items: [
      ['chart-column', 'One bar for every report', 'Pages, finding, size, full screen and exports, all in one place.'],
      ['table', 'Table view', 'Read a report as a table you can sort and filter.'],
    ] },
  ];

  // Someone who's many versions behind gets this instead of a page for each one: the few things worth knowing, by who they're for.
  // The number is the version it came in, so only what's new to them is shown.
  const SHORT = [
    ['For everyone', [
      ['0.81', 'plus', 'Start something', 'Buttons in each menu for the jobs people do most, such as New activity or New Sentinel report.', 'Press the arrow beside <b>Activities</b>'],
      ['0.71', 'bars', 'Shorter menus', 'The headings are the same, with fewer links under them. Everything else is one press away.', 'Press <b>Everything in…</b> at the foot of a menu'],
      ['0.78', 'circle-check', 'Am I current?', 'What’s run out, what runs out next and what’s fine, from your own record.', 'Open <b>Learning</b>, then <b>Am I current?</b>'],
    ]],
    ['For cadets', [
      ['0.72', 'compass', 'My next steps', 'Forms to get signed, activities you can join and training to finish, on one page.', 'Press <b>See my next steps</b> on Home'],
      ['0.72', 'pen', 'Consent forms in three steps', 'Get the form, get it signed, send it in. A clear photo of it is fine.', 'Open <b>My next steps</b>'],
    ]],
    ['For unit staff', [
      ['0.83', 'clipboard-check', 'Health brief', 'Conditions, medication and dietary needs, one entry for each person, with a sheet for the kitchen.', 'Open <b>Atlas Reports</b>, then <b>Health brief</b>'],
      ['0.64', 'award', 'Learning track', 'What an activity taught, who still needs a result, and results that didn’t go through.', 'Open <b>Activities</b>, then <b>Learning track</b>'],
      ['0.66', 'cards', 'Photo board and People map', 'Everyone in the unit with their photo and rank, to print or move around.', 'Open <b>Units</b>, then <b>People and photos</b>'],
      ['0.67', 'list-check', 'Who’s current', 'Whose training has expired, whose is about to, and who’s never had it.', 'Open <b>People</b>, then <b>Who’s current</b>'],
      ['0.73', 'image', 'Activity flyers', 'A poster with a code to scan, so cadets can put their name down from a phone.', 'Open an activity and press <b>Flyer</b>'],
      ['0.70', 'timeline', 'Unit over time', 'Parade nights, activities and who’s led the unit, year by year.', 'Open <b>Reports</b>, then <b>Unit over time</b>'],
      ['0.75', 'clipboard-check', 'A clearer Sentinel form', 'All the steps down the side, with the one you’re on marked.', 'Open <b>People</b>, then <b>New Sentinel report</b>'],
    ]],
    ['For headquarters', [
      ['0.69', 'cube', 'Command map', 'Australia in 3D. Fly from a state to a region to a single unit.', 'Open <b>Reports</b>, then <b>Command map</b>'],
      ['0.68', 'triangle-exclamation', 'Risk and Sentinel trends', 'How risky activities are before and after controls, and WHS events over time.', 'Open <b>Reports</b>, then <b>Activity risk</b> or <b>Sentinel trends</b>'],
      ['0.80', 'users', 'Joining, leaving and strength', 'Who came and went, how long people stay, and strength split any way you like.', 'Open <b>Reports</b>, then <b>Joining and leaving</b>'],
    ]],
  ];

  const A = window.__aacCea, root = document.documentElement, NS = 'http://www.w3.org/2000/svg';
  const h = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter((x) => x != null)); return e; };
  const svg = (box, ...paths) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', box); s.setAttribute('aria-hidden', 'true'); for (const [d, style] of paths) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); if (style) p.style.cssText = style; s.append(p); } return s; };
  const glyph = (n) => { const [box, d] = A.icons[n] || A.icons.star; return svg(box, [d]); };
  const icon = (n) => h('span', 'ic', glyph(n));
  // The hints are written here, never read from anywhere, and only hold <b>.
  const hint = (t) => { const s = h('span'); t.split(/<b>|<\/b>/).forEach((x, i) => s.append(i % 2 ? h('b', '', x) : x)); return h('p', 'hint', glyph('arrow-right'), s); };
  const bits = (n, tag = 'i') => Array.from({ length: n }, () => h(tag));
  const DRAW = {
    paper: () => [h('div', 'sheet s3'), h('div', 'sheet s2'), h('div', 'sheet s1', h('div', 'top', h('i', 'face'), h('div', 'nm', ...bits(3)), h('i', 'slide')), h('div', 'nums', ...bits(4)), h('div', 'path', ...bits(5)), h('div', 'bars', ...bits(3)), h('div', 'cols', ...bits(6)))],
    opts: () => [h('div', 'panel', h('div', 'fields', ...bits(6)), h('div', 'go')), h('div', 'chips', ...bits(4)), h('div', 'rows', ...bits(6))],
    record: () => [h('div', 'list', ...Array.from({ length: 3 }, () => h('div', '', h('i', 'slide'), h('div', '', ...bits(2)), h('span', '', h('i')))))],
    map: () => [h('div', 'mp', h('i', 'ld'), h('b', 'f a', '18'), h('b', 'f b'), h('b', 'f c'), h('b', 'f d'))],
    plan: () => [h('div', 'pn', h('u'), ...Array.from({ length: 6 }, () => h('div', '', ...bits(2))))],
    own: () => [h('div', 'owd', h('u'), ...Array.from({ length: 5 }, () => h('span', '', h('i'), h('b'))))],
    wyp: () => [h('div', 'wypg', ...Array.from({ length: 12 }, (_, i) => h('i', '', h('u'), ...((i * 5) % 4 === 2 ? [h('b')] : []))))],
    wmy: () => [h('div', 'wmyp', h('i', 'sun'), h('i', 'hill'), h('i', 'tent'), h('b'), h('div', '', ...Array.from({ length: 4 }, () => h('u'))), h('p', '', ...[3, 5, 2, 6, 4, 6, 1, 4, 5, 3].map(() => h('s'))))],
    brd: () => [h('div', 'bdn', h('p', 'n', h('b'), h('b'), h('b')), h('p', 'r', ...Array.from({ length: 5 }, () => h('i'))), h('p', 'c', ...Array.from({ length: 7 }, () => h('i'))))],
    uyn: () => [h('div', 'uyb', ...Array.from({ length: 14 }, () => h('i')), h('b'), h('u'))],
    hwn: () => [h('div', 'hwx', ...Array.from({ length: 28 }, (_, i) => h('i', i % 7 === 0 ? 'n' : [5, 18].includes(i) ? 'w' : [2, 11, 15, 24, 27].includes(i) ? 'o' : null)))],
    afn: () => [h('div', 'afx', ...Array.from({ length: 7 }, () => h('i')))],
    bsn: () => [h('div', 'bsx', ...Array.from({ length: 3 }, () => h('p', null, h('b'), h('u'), h('i'), h('s'))))],
    rsn: () => [h('div', 'rsx', ...Array.from({ length: 3 }, () => h('p', null, h('b'), h('i'), h('i'), h('i'), h('i'))))],
    dtn: () => [h('div', 'dtx', ...Array.from({ length: 4 }, () => h('p', null, h('b'), h('i'), h('i'))))],
    mpn: () => [h('div', 'mpx', ...Array.from({ length: 5 }, () => h('i')))],
    wyn: () => [h('div', 'wyx', ...Array.from({ length: 4 }, () => h('p', null, h('i'), h('b'))), h('u'))],
    dpn: () => [h('div', 'dpx', ...Array.from({ length: 3 }, () => h('p', null, h('b'), h('i'), h('i'), h('i'))))],
    kdn: () => [h('div', 'kdx', ...Array.from({ length: 4 }, () => h('p', null, h('i'), h('b'), h('u'))))],
    fsn: () => [h('div', 'fsx', ...Array.from({ length: 3 }, () => h('p', null, ...Array.from({ length: 4 }, () => h('i')))))],
    ldn: () => [h('div', 'ldx', h('b'), h('u', null, h('i')), ...Array.from({ length: 3 }, () => h('p')))],
    oln: () => [h('div', 'olx', h('p', null, h('b'), h('b')), ...Array.from({ length: 4 }, () => h('i')))],
    rmn: () => [h('div', 'rmx', ...Array.from({ length: 48 }, () => h('i')))],
    cvn: () => [h('div', 'cvx', ...Array.from({ length: 4 }, () => h('i')))],
    wln: () => [h('div', 'wlx', h('p', null, h('i'), h('i'), h('i')), h('p', null, h('i'), h('i'), h('i')), h('b'))],
    lgn: () => [h('div', 'lgx', ...Array.from({ length: 6 }, () => h('i')))],
    rkn: () => [h('div', 'rkx', ...['anc-cdtls', 'aac-cdtsgt', 'aafc-cfsgt', 'aac-cuo', 'anc-leut'].map((x) => { const i = h('img', null); i.src = `../img/ranks/${x}.webp`; i.alt = ''; return i; }))],
    vdn: () => [h('div', 'vdx', h('b', null), h('p', null, h('i'), h('i'), h('i')))],
    vtn: () => [h('div', 'vtx', ...Array.from({ length: 4 }, () => h('p', null, h('b'), h('i'), h('i'))))],
    vyn: () => [h('div', 'vyx', ...Array.from({ length: 12 }, () => h('i')))],
    rdy: () => [h('div', 'ryb', ...Array.from({ length: 4 }, (_, r) => h('p', '', h('b'), ...Array.from({ length: 6 }, () => h('i')))))],
    wcf: () => [h('div', 'wfl', h('p', '', h('i'), h('b'), h('u')), h('p', 'on', h('i'), h('b'), h('u')), h('p', '', h('i'), h('b'), h('u')))],
    flt: () => [h('div', 'fls', h('i'), h('b')), h('div', 'flp', h('u'), h('u'), h('u'), h('u')), h('div', 'flm', h('i'), h('i'), h('i')), h('div', 'fll', h('i'), h('i'), h('i'))],
    mos: () => [h('div', 'mst', ...[3, 5, 4, 8, 6, 9, 4, 6, 7, 5, 8, 2].map((n) => h('i', '', h('u'))))],
    again: () => [h('div', 'agn', h('i'), h('b'), h('p', '', h('u'), h('u')), h('em'))],
    days: () => [h('div', 'dys', h('header', '', h('b'), h('i')), h('p', '', ...Array.from({ length: 28 }, (_, i) => h('u', [9, 10].includes(i) ? 'a' : [19, 20, 21].includes(i) ? 'b' : ''))))],
    lrn: () => [h('div', 'lrd', h('header', '', h('b'), h('i')), ...Array.from({ length: 3 }, () => h('p', '', h('i'), h('u'))))],
    ask: () => [h('div', 'akp', h('div', 'akl', h('b', '', 'Roll'), h('span', '', h('i'), h('em')), ...Array.from({ length: 4 }, () => h('p'))), h('div', 'akr', h('b', '', '?'), ...Array.from({ length: 5 }, () => h('p'))))],
    roll: () => [h('div', 'rlp', h('b', '', 'Roll'), ...Array.from({ length: 7 }, () => h('p', '', h('i'), h('u'), h('u'), h('u'))))],
    year: () => [h('div', 'yr', h('u'), ...bits(9), h('b', '', '18'))],
    pack: () => [h('div', 'pkb', h('div', 'z'), h('div', 'pkl', ...bits(3)), h('div', 'pkr', ...bits(3)), h('div', 'pkl', ...bits(4))), h('div', 'pka', h('div', 'pkh', h('i'), h('b'), h('b')), h('div', 'pks', ...bits(3)), h('div', 'pkl', ...bits(5)))],
    marks: () => [h('div', 'mkd', h('ol', '', ...Array.from({ length: 5 }, () => h('li', '', h('b'), h('span', '', ...bits(2))))), h('div', 'mkc', h('u'), ...bits(3)))],
    fold: () => [h('div', 'fld', h('div', 'bar', ...bits(4)), h('div', 'pan', ...Array.from({ length: 6 }, () => h('div', '', h('b'), h('span', '', ...bits(2))))))],
    stair: () => [h('div', 'stp', ...[2, 5, 3, 4].map((n) => h('div', '', h('b'), h('span', '', ...bits(n)))))],
    tags: () => [h('div', 'tgs', ...[3, 5, 6, 3, 2, 4, 1, 2].map((n) => h('div', '', h('b'), h('s', '', `×${n}`), h('i'))))],
    track: () => [h('div', 'trk', ...Array.from({ length: 4 }, () => h('div', '', h('b'), h('s'), h('s'), h('i'))))],
    close: () => [h('div', 'clo', ...Array.from({ length: 5 }, () => h('div', '', h('i'), h('b'), h('s'))), h('u'))],
    flow: () => [h('div', 'fw', ...Array.from({ length: 4 }, () => h('div', 'fb', h('i'), h('b'), h('b'))), h('u'))],
    steps: () => [h('div', 'spr', h('u'), ...Array.from({ length: 5 }, () => h('div', '', h('i'), h('b')))), h('div', 'spf', ...bits(6), h('s'))],
    inb: () => [h('div', 'ibl', ...Array.from({ length: 4 }, () => h('div', '', ...bits(2)))), h('div', 'ibt', h('u'), h('div', 'ibc', ...bits(4)), h('s'))],
    unit: () => [h('div', 'un', h('div', 'wk', h('u'), h('div', 'dy', ...bits(7)), h('s')), h('div', 'rg'), ...Array.from({ length: 3 }, () => h('div', 'cd', ...bits(3))))],
    tline: () => [h('div', 'tl', h('u'), ...Array.from({ length: 6 }, () => h('i')), h('b'))],
    box: () => [h('div', 'bx', h('u'), h('div', 'fx', ...bits(4)), h('div', 'mx', ...bits(3), h('s'), h('s')), h('div', 'gx', ...bits(2)))],
    door: () => [h('div', 'dr', ...Array.from({ length: 8 }, () => h('div', '', h('s'), ...bits(2))))],
    snow: () => [h('div', 'sn', ...Array.from({ length: 5 }, () => h('i')), h('b'))],
    home: () => [h('div', 'hm', ...Array.from({ length: 6 }, () => h('div', '', ...bits(2))))],
    board: () => [h('div', 'qb', h('div', 'mix', ...bits(4)), h('div', 'tiles', ...Array.from({ length: 9 }, () => h('div', '', ...bits(3)))))],
    tab: () => [h('div', 'win', h('div', 'strip', ...bits(2)), h('div', 'pg', h('div', '', ...bits(3))))],
    tape: () => [h('div', 'tape'), h('div', 'mark', icon('triangle-exclamation')), h('div', 'words', ...bits(3))],
  };

  const num = (v) => { const [a, b] = String(v || '').split('.').map(Number); return (a || 0) * 1000 + (b || 0); };
  // The page always wears CEA Atlas's own colours, whatever theme CEA has. Only light or dark follows the person's choice.
  const wear = (theme) => { const dark = theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches); root.toggleAttribute('data-dark', dark); root.style.colorScheme = dark ? 'dark' : 'light'; };
  const land = (paths) => { const s = svg('0 0 1360 230', ...paths); s.setAttribute('class', 'land'); s.setAttribute('preserveAspectRatio', 'none'); return s; };
  const scene = () => {
    const el = (tag, at, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); e.append(...kids); return e; };
    const tick = (a, from, to) => { const r = (a * Math.PI) / 180, p = (d) => `${(200 + d * Math.sin(r)).toFixed(1)} ${(200 - d * Math.cos(r)).toFixed(1)}`; return `M${p(from)}L${p(to)}`; };
    const ticks = Array.from({ length: 72 }, (_, i) => i * 5), main = (a) => a % 90 === 0;
    const compass = el('svg', { viewBox: '0 0 400 400', class: 'compass' },
      el('circle', { cx: 200, cy: 200, r: 198 }), el('circle', { cx: 200, cy: 200, r: 122 }),
      el('g', { class: 'turn' }, el('g', { class: 'dial' }, el('path', { class: 't', d: ticks.filter((a) => !main(a)).map((a) => tick(a, a % 30 ? 180 : 172, 188)).join('') }), el('path', { class: 'tt', d: ticks.filter(main).map((a) => tick(a, 170, 188)).join('') }),
        ...['N', 'E', 'S', 'W'].map((t, i) => el('text', { x: 200, y: 60, transform: `rotate(${i * 90} 200 200)` }, t)))),
      el('g', { class: 'needle' }, el('path', { d: 'M200 96 126 290 200 246Z', fill: '#fff' }), el('path', { d: 'M200 96 274 290 200 246Z', fill: '#27a3ef' })));
    document.querySelector('.scene').append(compass, land(A.ridges.map((d, i) => [d, `fill:color-mix(in oklab,var(--frame),var(--high) ${[26, 17, 8, 0][i]}%)`])));
    document.querySelector('footer').prepend(land(A.ridges.slice(-3).map((d) => [d])));
    document.querySelectorAll('[data-back]').forEach((b) => b.prepend(glyph('arrow-left')));
  };

  // On the website there's no "since you last looked": the newest two versions are open, the rest wait under Earlier versions.
  // Under each version is the full list of its changes, which the page holds already in #log so it reads without the script.
  const now = root.dataset.version;
  // Drawings made of the extension's own pictures stay in the extension. The rank slides are among them, so the site shows their icon instead.
  const OWN = new Set(['rkn']);
  // Fixes the site wants easy to find, shown first under the version that carries them.
  const FIX = { '0.57': [['list-check', 'CEA’s own reports open again', 'A report opened from the Reports list could show “CEA has nothing on this page”. It was fixed in 0.56.4 and is in this version.', '', 'Open <b>Reports</b>, then any report']] };
  const draw = () => {
    const all = NEWS.filter((n) => num(n.v) <= num(now)), top = all.slice(0, 2), rest = all.slice(2);
    const log = [...document.querySelectorAll('#log .entry')], oldest = all.length ? num(all[all.length - 1].v) : 0;
    const every = (list) => list.length ? h('div', 'every', ...list.map((e) => {
      const d = h('details', 'all', h('summary', '', glyph('list-check'), h('span', '', `All the changes in ${e.id.slice(1)}`), glyph('chevron-down')));
      const t = e.querySelector('h2'); if (t && t.textContent.trim() !== e.id.slice(1)) d.querySelector('span').append(h('small', '', t.textContent.replace(e.id.slice(1), '').trim()));
      d.append(e.querySelector('ul')); d.id = e.id; return d; })) : null;
    NEWS.forEach((n) => { if (FIX[n.v]) n.items = [...FIX[n.v], ...n.items]; });
    const part = (n, list) => h('section', 'ver', h('div', 'stop', h('span', 'num', n.v)), h('div', '', h('h2', '', n.t), n.items.length ? h('div', 'items', ...n.items.map(([ico, t, x, pic0, where]) => { const pic = OWN.has(pic0) ? null : pic0;
      const el = h('article', pic ? 'big' : 'small', pic ? h('div', `pic ${pic}`, ...DRAW[pic]()) : icon(ico), h('div', 'say', h('h3', '', t), h('p', '', x), where ? hint(where) : null)); if (pic) el.firstElementChild.setAttribute('aria-hidden', 'true'); return el; })) : null, every(list)));
    const mine = (n) => log.filter((e) => e.dataset.v === n.v);
    document.getElementById('lead').replaceChildren(h('b', '', `Version ${now}. `), 'What changed, newest first, each with its full list.');
    const main = document.getElementById('main'); main.replaceChildren(...top.map((n) => part(n, mine(n))));
    const first = log.filter((e) => num(e.dataset.v) < oldest);
    const older = [...rest.map((n) => part(n, mine(n))), ...(first.length ? [part({ v: 'Before', t: 'The first versions', items: [] }, first)] : [])];
    if (older.length) main.append(h('details', 'more', h('summary', '', 'Earlier versions', glyph('chevron-down')), ...older));
    document.getElementById('log').remove();
    const seen = new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)), { threshold: 0.25 }); // the drawings only move while they're on screen
    main.querySelectorAll('.pic').forEach((p) => seen.observe(p));
  };
  // A link to one version (changelog.html#v0.45.0) opens it, and whatever it's folded inside.
  const show = () => {
    const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!t) return;
    for (let d = t; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
    t.scrollIntoView({ block: 'start' });
  };
  const dark = matchMedia('(prefers-color-scheme: dark)');
  wear('auto'); dark.addEventListener('change', () => wear('auto'));
  scene(); draw(); root.dataset.ready = ''; show(); addEventListener('hashchange', show);
})();
