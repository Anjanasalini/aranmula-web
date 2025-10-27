var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Aranmula1AranmulaWardBoundaryshp_1 = new ol.format.GeoJSON();
var features_Aranmula1AranmulaWardBoundaryshp_1 = format_Aranmula1AranmulaWardBoundaryshp_1.readFeatures(json_Aranmula1AranmulaWardBoundaryshp_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aranmula1AranmulaWardBoundaryshp_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aranmula1AranmulaWardBoundaryshp_1.addFeatures(features_Aranmula1AranmulaWardBoundaryshp_1);
var lyr_Aranmula1AranmulaWardBoundaryshp_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aranmula1AranmulaWardBoundaryshp_1, 
                style: style_Aranmula1AranmulaWardBoundaryshp_1,
                popuplayertitle: 'Aranmula (1) — Aranmula/WardBoundary.shp',
                interactive: true,
                title: '<img src="styles/legend/Aranmula1AranmulaWardBoundaryshp_1.png" /> Aranmula (1) — Aranmula/WardBoundary.shp'
            });
var format_Aranmula1AranmulaRoad01shp_2 = new ol.format.GeoJSON();
var features_Aranmula1AranmulaRoad01shp_2 = format_Aranmula1AranmulaRoad01shp_2.readFeatures(json_Aranmula1AranmulaRoad01shp_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aranmula1AranmulaRoad01shp_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aranmula1AranmulaRoad01shp_2.addFeatures(features_Aranmula1AranmulaRoad01shp_2);
var lyr_Aranmula1AranmulaRoad01shp_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aranmula1AranmulaRoad01shp_2, 
                style: style_Aranmula1AranmulaRoad01shp_2,
                popuplayertitle: 'Aranmula (1) — Aranmula/Road01.shp',
                interactive: true,
                title: '<img src="styles/legend/Aranmula1AranmulaRoad01shp_2.png" /> Aranmula (1) — Aranmula/Road01.shp'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Aranmula1AranmulaWardBoundaryshp_1.setVisible(true);lyr_Aranmula1AranmulaRoad01shp_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Aranmula1AranmulaWardBoundaryshp_1,lyr_Aranmula1AranmulaRoad01shp_2];
lyr_Aranmula1AranmulaWardBoundaryshp_1.set('fieldAliases', {'gml_parent': 'gml_parent', 'gml_pare_1': 'gml_pare_1', 'gml_id': 'gml_id', 'geom': 'geom', 'District': 'District', 'LSGD': 'LSGD', 'Ward_Name': 'Ward_Name', 'Ward_No': 'Ward_No', 'Lsgd_Type': 'Lsgd_Type', 'Created_Da': 'Created_Da', 'Surveyor': 'Surveyor', 'Mob_No': 'Mob_No', 'Remarks': 'Remarks', '_distLsgd': '_distLsgd', 'OBJECTID': 'OBJECTID', '_result': '_result', '_ulid': '_ulid', '_distLsgd2': '_distLsgd2', });
lyr_Aranmula1AranmulaRoad01shp_2.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'highway': 'highway', 'waterway': 'waterway', 'aerialway': 'aerialway', 'barrier': 'barrier', 'man_made': 'man_made', 'railway': 'railway', 'z_order': 'z_order', 'other_tags': 'other_tags', });
lyr_Aranmula1AranmulaWardBoundaryshp_1.set('fieldImages', {'gml_parent': 'TextEdit', 'gml_pare_1': 'TextEdit', 'gml_id': 'TextEdit', 'geom': 'TextEdit', 'District': 'TextEdit', 'LSGD': 'TextEdit', 'Ward_Name': 'TextEdit', 'Ward_No': 'TextEdit', 'Lsgd_Type': 'TextEdit', 'Created_Da': 'TextEdit', 'Surveyor': 'TextEdit', 'Mob_No': 'TextEdit', 'Remarks': 'TextEdit', '_distLsgd': 'TextEdit', 'OBJECTID': 'TextEdit', '_result': 'TextEdit', '_ulid': 'TextEdit', '_distLsgd2': 'TextEdit', });
lyr_Aranmula1AranmulaRoad01shp_2.set('fieldImages', {'osm_id': '', 'name': '', 'highway': '', 'waterway': '', 'aerialway': '', 'barrier': '', 'man_made': '', 'railway': '', 'z_order': '', 'other_tags': '', });
lyr_Aranmula1AranmulaWardBoundaryshp_1.set('fieldLabels', {'gml_parent': 'no label', 'gml_pare_1': 'no label', 'gml_id': 'no label', 'geom': 'no label', 'District': 'inline label - always visible', 'LSGD': 'no label', 'Ward_Name': 'inline label - always visible', 'Ward_No': 'no label', 'Lsgd_Type': 'no label', 'Created_Da': 'no label', 'Surveyor': 'no label', 'Mob_No': 'no label', 'Remarks': 'no label', '_distLsgd': 'no label', 'OBJECTID': 'no label', '_result': 'no label', '_ulid': 'no label', '_distLsgd2': 'no label', });
lyr_Aranmula1AranmulaRoad01shp_2.set('fieldLabels', {'osm_id': 'no label', 'name': 'inline label - always visible', 'highway': 'inline label - always visible', 'waterway': 'no label', 'aerialway': 'no label', 'barrier': 'no label', 'man_made': 'no label', 'railway': 'no label', 'z_order': 'no label', 'other_tags': 'no label', });
lyr_Aranmula1AranmulaRoad01shp_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});