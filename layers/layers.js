ol.proj.proj4.register(proj4);
//ol.proj.get("USER:100000").setExtent([-7880.890000, 6942.930000, -311.460000, 13313.080000]);
var wms_layers = [];

var format__0 = new ol.format.GeoJSON();
var features__0 = format__0.readFeatures(json__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource__0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__0.addFeatures(features__0);
var lyr__0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__0, 
                style: style__0,
                popuplayertitle: 'Αληθινή Ακτογραμμή',
                interactive: false,
                title: '<img src="styles/legend/layer_0.png" /> Αληθινή Ακτογραμμή'
            });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
cluster__1 = new ol.source.Cluster({
  distance: 15,
  source: jsonSource__1
});
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:cluster__1, 
                style: style__1,
                popuplayertitle: 'Μνημεία',
                interactive: true,
                title: '<img src="styles/legend/layer_1.png" /> Μνημεία'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
cluster__2 = new ol.source.Cluster({
  distance: 15,
  source: jsonSource__2
});
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:cluster__2, 
                style: style__2,
                popuplayertitle: 'Αρχαιολογικοί Τόποι',
                interactive: true,
                title: '<img src="styles/legend/layer_2.png" /> Αρχαιολογικοί Τόποι'
            });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'USER:100000'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
cluster__3 = new ol.source.Cluster({
  distance: 15,
  source: jsonSource__3
});
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:cluster__3, 
                style: style__3,
                popuplayertitle: 'Ιστορικοί Τόποι',
                interactive: true,
                title: '<img src="styles/legend/layer_3.png" /> Ιστορικοί Τόποι'
            });

// Georeferenced archaeological-area raster (same USER:100000 map coordinates)
var lyr_greeceArea = new ol.layer.Image({
    source: new ol.source.ImageStatic({
        url: 'layers/greece_area_level3.png',
        imageExtent: [-8884.066108172, 5940.184758279, -3984.08129905, 11624.16713686],
        projection: 'USER:100000'
    }),
    opacity: 1,
    title: 'Greece Area - Level 3',
    popuplayertitle: 'Greece Area - Level 3',
    interactive: false
});

lyr__0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);
var layersList = [lyr_greeceArea,lyr__0,lyr__1,lyr__2,lyr__3];
lyr__0.set('fieldAliases', {'fid': 'fid', 'gid': 'gid', 'onoma': 'onoma', });
lyr__1.set('fieldAliases', {'fid': 'fid', 'Ονομασία': '\'Ονομα', 'Δήμος': 'Δήμος', 'Φορέας': 'Φορέας', 'x': 'x', 'y': 'y', 'Type': 'Τύπος', 'MC_X': 'Χ', 'MC_Z': 'Ζ', });
lyr__2.set('fieldAliases', {'fid': 'fid', 'Ονομασία': 'Όνομα', 'Δήμος': 'Δήμος', 'Φορέας': 'Φορέας', 'x': 'x', 'y': 'y', 'Type': 'Τύπος', 'MC_Z': 'Χ', 'MC_X': 'Ζ', });
lyr__3.set('fieldAliases', {'fid': 'fid', 'Ονομασία': '\'Ονομα', 'Δήμος': 'Δήμος', 'Φορέας': 'Φορέας', 'x': 'x', 'y': 'y', 'Type': 'Τύπος', 'MC_X': 'Χ', 'MC_Z': 'Ζ', });
lyr__0.set('fieldImages', {'fid': 'TextEdit', 'gid': 'Range', 'onoma': 'TextEdit', });
lyr__1.set('fieldImages', {'fid': 'TextEdit', 'Ονομασία': 'TextEdit', 'Δήμος': 'TextEdit', 'Φορέας': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'Type': 'TextEdit', 'MC_X': 'Range', 'MC_Z': 'Range', });
lyr__2.set('fieldImages', {'fid': 'TextEdit', 'Ονομασία': 'TextEdit', 'Δήμος': 'TextEdit', 'Φορέας': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'Type': 'TextEdit', 'MC_Z': 'Range', 'MC_X': 'Range', });
lyr__3.set('fieldImages', {'fid': 'Range', 'Ονομασία': 'TextEdit', 'Δήμος': 'TextEdit', 'Φορέας': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'Type': 'TextEdit', 'MC_X': 'Range', 'MC_Z': 'Range', });
lyr__0.set('fieldLabels', {'fid': 'no label', 'gid': 'no label', 'onoma': 'no label', });
lyr__1.set('fieldLabels', {'fid': 'hidden field', 'Ονομασία': 'inline label - visible with data', 'Δήμος': 'inline label - visible with data', 'Φορέας': 'inline label - visible with data', 'x': 'hidden field', 'y': 'hidden field', 'Type': 'inline label - visible with data', 'MC_X': 'inline label - visible with data', 'MC_Z': 'inline label - visible with data', });
lyr__2.set('fieldLabels', {'fid': 'hidden field', 'Ονομασία': 'inline label - visible with data', 'Δήμος': 'inline label - visible with data', 'Φορέας': 'inline label - visible with data', 'x': 'hidden field', 'y': 'hidden field', 'Type': 'inline label - visible with data', 'MC_Z': 'inline label - visible with data', 'MC_X': 'inline label - visible with data', });
lyr__3.set('fieldLabels', {'fid': 'hidden field', 'Ονομασία': 'inline label - visible with data', 'Δήμος': 'inline label - visible with data', 'Φορέας': 'inline label - visible with data', 'x': 'hidden field', 'y': 'hidden field', 'Type': 'inline label - always visible', 'MC_X': 'inline label - visible with data', 'MC_Z': 'inline label - visible with data', });
lyr__3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});