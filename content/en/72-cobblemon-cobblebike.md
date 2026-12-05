---
title: Ride, place and tune Cobblebikes
slug: cobblemon-cobblebike
order: 569
description: Ride a Cobblebike, install one in the world, and configure performance and party bonuses.
product: drm-cobblemon-editor
section: cobblebike
category: Cobblebike
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblebike
---

## Take your first ride

Get a kit from the **Dochi's Cobblemon Editor** Creative tab. Right-click the kit in a clear, dry spot or press **V**, the default **Mount Cobblebike** key. V checks for a kit in either hand first, then a rideable bike you can see within four blocks, then a kit in your inventory. You can also right-click a shared bike while standing. Rebind **Mount Cobblebike** in Minecraft’s controls if it conflicts with another action.

| Default key | Action |
| --- | --- |
| W / S | Move forward / brake while moving forward, then reverse |
| A / D | Steer left or right |
| Space | Hop while grounded, if the preset allows it |
| Left Shift | Dismount |

Release the movement keys to coast. The riding sound changes with speed. In Survival, deploying a personal bike uses one kit. After dismounting, crouch and right-click your bike to retrieve the kit. If the bike is recalled automatically while your inventory is full, free a slot to receive it.

![Mount a Charmander Cobblebike and ride in first and third person.](assets/media/guides/dce-033/cobblebike-first-ride.mp4 "DCE 0.3.3 / Minecraft 1.21.1, English UI. Mount from the kit and switch perspectives.")

## Install a shared bike in the world

1. In Creative, place **Cobblebike Installer** (`dochi_cobblemon_editor:cobblebike_installer`) on a block with clear, dry space around it. Once the cyan hologram appears, right-click the installer with an empty hand.
2. In **Place a Cobblebike → Choose a bike**, choose a model. Check its placement and heading in the world preview, then select **Place**. The heading is 0° north, 90° east, 180° south or 270° west.
3. Use **DCE Core** on the deployed bike to open **Cobblebike Settings**. Set its direction and **Allow players to ride** or **Allow DNPCs to ride**, then select **Apply**. Wait for the bike to be free before changing its direction.
4. Copying the installed pad with Axiom or Creative pick block carries its model, direction and ride permissions. After placing a copy, check its heading and access.

![Preview the position and place a Cobblebike with the installer.](assets/media/guides/dce-033/cobblebike-installer.mp4 "DCE 0.3.3 / Minecraft 1.21.1, English UI. The selected bike appears in the world.")

A newly installed bike starts with both player and DNPC access off. Enable the relevant switch and apply it before sharing the bike.

## Models and factory performance classes

| Class | Cobblebikes |
| --- | --- |
| Starter / Default | Normal |
| Tier 1 / Touring | Dochi, Trail, Squirtle, Bulbasaur, Ditto, Jigglypuff |
| Tier 2 / Sport | Electric, Charmander, Gengar, Snorlax, Piplup |
| Tier 3 / Aero, Pursuit, Lunar | Rayquaza, Mewtwo, Lunala |

Compare Rayquaza for top speed, Mewtwo for acceleration and braking, and Lunala for taller steps and hops. The kit tooltip shows the base performance saved on the server.

## Edit and assign a riding preset

1. Open **Cobblebike Editor** from `/dce`. When DRM is installed, its editor selector also provides access.
2. In **Cobblebike style**, select the model. **New preset** creates and assigns a preset with default performance. **Duplicate and assign** copies and assigns the current performance and party bonus rules. For Normal, **Frame palette** offers six colors.
3. Under **Performance**, adjust top and reverse speed, acceleration, braking and coasting drag. Set normal step height and **Run-up step height**, which takes effect once the bike reaches **Run-up speed**. **Hop height** controls the jump key. Start with **Create speed preset** for a fast course or **Create trick preset** for small jumps, then tune it.
4. Select **Save** and check for the confirmation. Changes apply to all models sharing the preset. To tune one model independently, assign a copy of the preset. The server stores presets and assignments in `config/dochi_rpg_maker/cobble_npc/cobblebike/performance.json`.

![See the default Cobblebike performance and six Normal frame colors.](assets/media/guides/dce-033/cobblebike-editor.png "DCE 0.3.3 / NeoForge 1.21.1, English UI. The Default preset has a top speed of 6.4 blocks per second and a normal step height of 0.6 blocks.")

## Apply party bonuses

Under **Abilities → Add ability**, enable a rule and set its conditions. Filters include party type, species, Pokémon ability, minimum count and whether only conscious Pokémon count. For example, give an Electric Cobblebike a 10% **Top speed increase** while the party has one Electric-type Pokémon. A separate rule can increase acceleration or step height.

**Restore party HP** uses a recovery target (entire party, matching Pokémon or the lead), a percentage of maximum HP, and an interval. Select **Only while moving** to require movement. Save and compare a party that matches the rule with one that does not.

## Put a DNPC on a bike

DNPC riding requires **Dochi NPC** and **DRM** with the NPC Actor API. The following commands require operator permission level 2. The example uses a DNPC tagged `bike_driver` and a world bike tagged `route_bike`. Replace the tags and coordinates with the ones for your world.

```text
/cobblebike npc world @e[tag=bike_driver,limit=1] @e[tag=route_bike,limit=1] 120 64 80
/cobblebike npc via @e[tag=bike_driver,limit=1] 135 64 80
/cobblebike npc stop @e[tag=bike_driver,limit=1]
```

Enable **Allow DNPCs to ride** on the world bike and use a free DNPC within 32 blocks of it. Add coordinates to the end of the first command or use the second command to add a waypoint during a ride. Use at most 16 waypoints, all in loaded chunks. Keep each leg within 128 blocks, including the first leg. Start with a continuous path on the ground. Use the third command to stop the ride.

## Troubleshoot riding and settings

| Symptom | What to check |
| --- | --- |
| The kit does not mount | Check headroom, dry ground and clearance around you. Check for a binding conflict on V. |
| An installed bike refuses a rider | Check player or DNPC permissions in **Cobblebike Settings** and whether the bike is occupied. |
| Hops or tall steps fail | Check **Hop height**, run-up speed and step heights in the model’s assigned preset. |
| The party bonus does not apply | Check that the settings were saved, the rule is enabled and its party and movement conditions match. |
