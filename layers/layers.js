var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Boundary_2 = new ol.format.GeoJSON();
var features_Boundary_2 = format_Boundary_2.readFeatures(json_Boundary_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Boundary_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Boundary_2.addFeatures(features_Boundary_2);
var lyr_Boundary_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Boundary_2, 
                style: style_Boundary_2,
                popuplayertitle: "Boundary",
                interactive: true,
                title: '<img src="styles/legend/Boundary_2.png" /> Boundary'
            });
var format_PlanInfo_3 = new ol.format.GeoJSON();
var features_PlanInfo_3 = format_PlanInfo_3.readFeatures(json_PlanInfo_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PlanInfo_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PlanInfo_3.addFeatures(features_PlanInfo_3);
var lyr_PlanInfo_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PlanInfo_3, 
                style: style_PlanInfo_3,
                popuplayertitle: "Plan Info",
                interactive: true,
                title: '<img src="styles/legend/PlanInfo_3.png" /> Plan Info'
            });
var format_Beacon_4 = new ol.format.GeoJSON();
var features_Beacon_4 = format_Beacon_4.readFeatures(json_Beacon_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Beacon_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Beacon_4.addFeatures(features_Beacon_4);
var lyr_Beacon_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Beacon_4, 
                style: style_Beacon_4,
                popuplayertitle: "Beacon",
                interactive: true,
                title: '<img src="styles/legend/Beacon_4.png" /> Beacon'
            });
var format_plan_data_5 = new ol.format.GeoJSON();
var features_plan_data_5 = format_plan_data_5.readFeatures(json_plan_data_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_plan_data_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_plan_data_5.addFeatures(features_plan_data_5);
var lyr_plan_data_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_plan_data_5, 
                style: style_plan_data_5,
                popuplayertitle: "plan_data",
                interactive: true,
                title: '<img src="styles/legend/plan_data_5.png" /> plan_data'
            });
var format_GiftySheet13_6 = new ol.format.GeoJSON();
var features_GiftySheet13_6 = format_GiftySheet13_6.readFeatures(json_GiftySheet13_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GiftySheet13_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GiftySheet13_6.addFeatures(features_GiftySheet13_6);
var lyr_GiftySheet13_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GiftySheet13_6, 
                style: style_GiftySheet13_6,
                popuplayertitle: "Gifty - Sheet1 (3)",
                interactive: true,
                title: '<img src="styles/legend/GiftySheet13_6.png" /> Gifty - Sheet1 (3)'
            });
var format_Paths_7 = new ol.format.GeoJSON();
var features_Paths_7 = format_Paths_7.readFeatures(json_Paths_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Paths_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Paths_7.addFeatures(features_Paths_7);
var lyr_Paths_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Paths_7, 
                style: style_Paths_7,
                popuplayertitle: "Paths",
                interactive: true,
                title: '<img src="styles/legend/Paths_7.png" /> Paths'
            });
var group_parcel2 = new ol.layer.Group({
                                layers: [lyr_plan_data_5,lyr_GiftySheet13_6,lyr_Paths_7,],
                                fold: "open",
                                title: "parcel2"});
var group_parcel1 = new ol.layer.Group({
                                layers: [lyr_Boundary_2,lyr_PlanInfo_3,lyr_Beacon_4,],
                                fold: "open",
                                title: "parcel1"});

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_Boundary_2.setVisible(true);lyr_PlanInfo_3.setVisible(true);lyr_Beacon_4.setVisible(true);lyr_plan_data_5.setVisible(true);lyr_GiftySheet13_6.setVisible(true);lyr_Paths_7.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_OpenStreetMap_1,group_parcel1,group_parcel2];
lyr_Boundary_2.set('fieldAliases', {'begin': 'begin', 'end': 'end', });
lyr_PlanInfo_3.set('fieldAliases', {'id': 'id', 'NAME': 'NAME', 'LOCALITY': 'LOCALITY', 'DISTRICT': 'DISTRICT', 'REGION': 'REGION', 'ACRES': 'ACRES', 'HECTARS': 'HECTARS', 'APPROVED': 'APPROVED', });
lyr_Beacon_4.set('fieldAliases', {'ID': 'ID', 'X': 'X', 'Y': 'Y', });
lyr_plan_data_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'district': 'district', 'region': 'region', 'reference': 'reference', });
lyr_GiftySheet13_6.set('fieldAliases', {'FROM': 'FROM', 'X': 'X', 'Y': 'Y', 'TO': 'TO', 'BEARING': 'BEARING', 'DISTANCE': 'DISTANCE', });
lyr_Paths_7.set('fieldAliases', {'begin': 'begin', 'end': 'end', });
lyr_Boundary_2.set('fieldImages', {'begin': 'TextEdit', 'end': 'TextEdit', });
lyr_PlanInfo_3.set('fieldImages', {'id': 'TextEdit', 'NAME': 'TextEdit', 'LOCALITY': 'TextEdit', 'DISTRICT': 'TextEdit', 'REGION': 'TextEdit', 'ACRES': 'TextEdit', 'HECTARS': 'TextEdit', 'APPROVED': 'TextEdit', });
lyr_Beacon_4.set('fieldImages', {'ID': '', 'X': '', 'Y': '', });
lyr_plan_data_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'district': 'TextEdit', 'region': 'TextEdit', 'reference': 'TextEdit', });
lyr_GiftySheet13_6.set('fieldImages', {'FROM': '', 'X': '', 'Y': '', 'TO': '', 'BEARING': '', 'DISTANCE': '', });
lyr_Paths_7.set('fieldImages', {'begin': 'TextEdit', 'end': 'TextEdit', });
lyr_Boundary_2.set('fieldLabels', {'begin': 'hidden field', 'end': 'hidden field', });
lyr_PlanInfo_3.set('fieldLabels', {'id': 'hidden field', 'NAME': 'header label - visible with data', 'LOCALITY': 'header label - visible with data', 'DISTRICT': 'header label - visible with data', 'REGION': 'header label - visible with data', 'ACRES': 'header label - visible with data', 'HECTARS': 'header label - visible with data', 'APPROVED': 'header label - visible with data', });
lyr_Beacon_4.set('fieldLabels', {'ID': 'hidden field', 'X': 'header label - visible with data', 'Y': 'header label - visible with data', });
lyr_plan_data_5.set('fieldLabels', {'id': 'no label', 'Name': 'header label - visible with data', 'district': 'header label - visible with data', 'region': 'header label - visible with data', 'reference': 'no label', });
lyr_GiftySheet13_6.set('fieldLabels', {'FROM': 'no label', 'X': 'header label - visible with data', 'Y': 'header label - visible with data', 'TO': 'no label', 'BEARING': 'no label', 'DISTANCE': 'no label', });
lyr_Paths_7.set('fieldLabels', {'begin': 'no label', 'end': 'no label', });
lyr_Paths_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});