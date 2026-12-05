## Logos Proclaim

This module provides the ability for Companion to control [Logos Proclaim](https://proclaim.logos.com/),
a cloud-based presentation software built specifically for churches.

Version 2.0.x of the module has been developed and tested with Proclaim version 4.22 upwards, and requires
Companion version 5.0 upwards.

### Configuring Proclaim

First ensure Proclaim's local server is enabled. To do so, open Proclaim and go to **Settings > Remote**
and click **Enable**.

![The Proclaim Settings > Remote dialog, with the Enable button highlighted](images/ProclaimSettings1.png)

If you are running Proclaim on Windows, you may be prompted to allow Proclaim to
make a firewall exception for the port it needs to expose to allow remote control.

If you are running Companion and Proclaim on **different computers**, first note down the Proclaim computer's
IP address:

![The Proclaim Settings > Remote dialog, with the computer's IP address highlighted](images/ProclaimSettings2.png)

Scroll down to **Network Control Password** in the Proclaim settings dialog and choose a suitable password.

![The Proclaim Settings > Remote dialog, showing the network control password setting](images/ProclaimSettings3.png)

### Configuring the Companion module

If Proclaim and Companion are running on the same computer, no configuration of the module is required and you can
leave the Proclaim IP setting with the default value of 127.0.0.1

![Module settings when Proclaim and Companion are running on the same computer](images/ModuleSettings1.png)

If they are running on different computers, enter the Proclaim computer's IP address (which you noted previously),
then enter the Proclaim remote control password.

![Module settings when Proclaim and Companion are running on different computers](images/ModuleSettings2.png)

There are two additional settings you can toggle on and off. The first concerns how service items and groups are
located, and is explained in detail on the settings page. The second allows you to revert to the more basic style
of preset buttons from version 1.x of this module.

![Additional module settings](images/ModuleSettings3.png)

### Available preset buttons

Preset buttons, including feedbacks where applicable, are available for:

#### On air status

![On Air presets](images/Presets1.png)

- Toggle On Air
- Go On Air
- Go Off Air

#### Service parts

![Service Part presets](images/Presets2.png)

- Start Pre Service
- Start Warm Up
- Start Service
- Start Post Service

#### Navigation

![Navigation presets](images/Presets3.png)

- Next/Previous Slide
- Next/Previous Service Item

#### Service Items

![Service Item presets](images/Presets4.png)<br />
_The items displayed will refrect the on-air presentation_

- Presets will be available for each item in the on-air presentation, grouped into Pre-Service, Warm-Up, Service
  and Post-Service (see notes on "Finding service items and groups")

#### Service Item Groups

![Service Item Group presets](images/Presets5.png)<br />
_The groups displayed will refrect the on-air presentation_

- If you have grouped service items together, presets will be available for each group in the on-air presentation
  (see notes on "Finding service items and groups")

#### Songs

![Song presets](images/Presets6.png)<br />
_Song titles will be shown while on air_

- Songs 1-10 within the current service.

#### Song Parts

![Song Part presets](images/Presets7.png)

- Go To Song Part - for verses 1-6 and pre-chorus, chorus, bridge, interlude, tag and ending<br />
  _These presets can easily be customised as well for additional verses, choruses etc._

#### Media

![Media presets](images/Presets8.png)

- Next/Previous Audio Item
- Video Toggle Play/Pause
- Video Play
- Video Pause
- Video Restart
- Video Fast Forward
- Video Rewind

#### Quick Screens

![Quick Screen presets](images/Presets9.png)

- Toggle "Blank" Quick Screen
- Toggle "Logo" Quick Screen
- Toggle "No Text" Quick Screen
- Toggle "Custom 1/2" Quick Screens
- Floating Hearts
- Floating Amens
- Amen
- Hallelujah
- Praise the Lord!
- He is Risen
- He is Risen Indeed!

#### Status Information

![Status Information presets](images/Presets10.png)

Read-only buttons giving key information about the presentation status:

- Presentation Date
- Presentation Title
- Item Title
- Stage Direction (if any)
- Item n of m
- Song n of m
- Slide n of m

#### Connection

![Connection presets](images/Presets11.png)

- Reconnect to Proclaim

### Finding service items and groups

There are two ways that the "Service Item" and "Service Item Group" preset buttons can work.

By default, they will find the exact item or group that you select. The button will always take
you to exactly where you selected, but with the disadvantage that you will need to recreate the
button next week, when you are using a different service in Proclaim, and your item has a different
unique ID.

Alternatively, enable the **Find items and groups by name** option in the module options and it
will find the item or group by name. This could be useful if you want a button that always takes
you to the "Sermon" item or group, for example, every week. The disadvantage of this is that, if
your service has more than one item or group with the same name, the button will always just jump
to the first of these.

### Actions

Actions are available for the items listed above, to allow you to create your own buttons, as well as:

- Go to Slide - by number within the current service item
- Go to Service Item - by number within the service (provided for backward compatibility, recommend using
  the Go to Item by ID or Go to Item by Name actions instead)
- Show Blank Quick Screen
- Show Logo Quick Screen
- Show No Text Quick Screen
- Show Custom 1/2 Quick Screen
- Show Last Slide (to use after the Blank, Logo or Custom quick screens)
- Show Text (to use after No Text)

### Feedbacks

Boolean feedbacks are available for:

- Group Active by ID
- Group Active by Title
- Item Active by ID
- Item Active by Title
- Media State
- On Air
- Quick Screen Active
- Service Part Active
- Service Part Exists
- Song Active
- Song Exists
- Stage Direction Active
- Type Active

and value feedbacks (mainly intended for use in our presets) for:

- Group Name
- Item Name
- Song Name
- Song Part Colour
- Song Part Name

### Variables

The module makes a variety of variables available, which you can explore in Companion under Variables > Proclaim.

### Major Changes

- v1.0.x - initial release
- v1.1.x - added Video Rewind and Video Fast Forward actions and presets
- v1.2.x - added Show Text, Custom quick screens 1 and 2, and Last Slide actions and presets
- v2.0.x - updated to use Proclaim Local Remote API, with many additional feedbacks and toggle actions added,
  presets styles updated
