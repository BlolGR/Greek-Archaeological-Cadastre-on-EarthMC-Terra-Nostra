# **The Greek Archaeological Cadastre on EarthMC - Terra Nostra**

## **Description**
Using data from the Archaeological Cadastre of Greece and web map of the EarthMC minecraft server, it was possible
to create a web map with the data of the cadastre on EarthMC (Minecraft) coordinates corresponding to the actual locations.
You can view the web map itself at: https://blolgr.github.io/Greek-Archaeological-Cadastre-on-EarthMC-Terra-Nostra/

## **How was it made?**
It was created using data from *https://earthmc.net/map* and *https://sdigmap.tee.gov.gr/sdmquery/public* inside QGIS 3.40.9
Bratislava with the help of the qgis2web plugin (version 4.4.0). A custom Terra Nostra CRS was created inside QGIS and via a
PyQGIS script a transformation between real and the custom CRS was made possible, therefore translating the real coordinates
to EarthMC/Minecraft ones.

## **Why was it created?**
A lot of players inside the EarthMC Minecraft server like to take inspiration or rebuild the actual buildings or monuments
inside their towns. This map acts as a guide for anyone curious enough to see what was inside their EarthMC town and then
decide whether their want to build there or take inspiration from it.

## **Why is it only in Greek?**
Unfortunately, the Greek Archaeological Cadastre porvides it's data only in Greek (which makes sense of course). An English
version may or may not be created in the future.

## **Features**
The web map features a raster layer of the territory corresponding to Greece inside the server. Due to qgis2web having a
problem when including raster layers, only one was included. It also features the actual Greek coastline and borders projected
into Minecraft coordinates for reference. Then of course it consists of points with Historical Sites (Ιστορικοί Τόποι),
Archaeological Sites (Αρχαιολογικοί Χώροι) and Monuments (Μνημεία). Clicking on a point will show the information about it
(name, borough, institution, type) and of course the X and Z Minecraft coordinates corresponding the actual location.

## **Contact**
For more information or questions about the project contact me on discord: **blolgr**
