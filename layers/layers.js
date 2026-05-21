var wms_layers = [];


        var lyr_Voyagernolabelsretina_0 = new ol.layer.Tile({
            'title': 'Voyager [no labels] (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}@2x.png'
            })
        });

        var lyr_Voyagernolabelsretina_1 = new ol.layer.Tile({
            'title': 'Voyager [no labels] (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}@2x.png'
            })
        });
var format_folkeskoler_2 = new ol.format.GeoJSON();
var features_folkeskoler_2 = format_folkeskoler_2.readFeatures(json_folkeskoler_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_folkeskoler_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_folkeskoler_2.addFeatures(features_folkeskoler_2);
var lyr_folkeskoler_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_folkeskoler_2, 
                style: style_folkeskoler_2,
                popuplayertitle: 'folkeskoler',
                interactive: true,
                title: '<img src="styles/legend/folkeskoler_2.png" /> folkeskoler'
            });
var format_Togstationer1Togstationer_3 = new ol.format.GeoJSON();
var features_Togstationer1Togstationer_3 = format_Togstationer1Togstationer_3.readFeatures(json_Togstationer1Togstationer_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Togstationer1Togstationer_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Togstationer1Togstationer_3.addFeatures(features_Togstationer1Togstationer_3);
var lyr_Togstationer1Togstationer_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Togstationer1Togstationer_3, 
                style: style_Togstationer1Togstationer_3,
                popuplayertitle: 'Togstationer (1) — Togstationer',
                interactive: true,
                title: '<img src="styles/legend/Togstationer1Togstationer_3.png" /> Togstationer (1) — Togstationer'
            });

lyr_Voyagernolabelsretina_0.setVisible(true);lyr_Voyagernolabelsretina_1.setVisible(true);lyr_folkeskoler_2.setVisible(true);lyr_Togstationer1Togstationer_3.setVisible(true);
var layersList = [lyr_Voyagernolabelsretina_0,lyr_Voyagernolabelsretina_1,lyr_folkeskoler_2,lyr_Togstationer1Togstationer_3];
lyr_folkeskoler_2.set('fieldAliases', {'Skolenavn': 'Skolenavn', 'Adresse': 'Adresse', 'By': 'By', 'Hjemmeside': 'Hjemmeside', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Togstationer1Togstationer_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_folkeskoler_2.set('fieldImages', {'Skolenavn': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'Hjemmeside': 'TextEdit', 'result_num': 'Hidden', 'osm_id': 'Hidden', 'display_na': 'Hidden', 'category': 'Hidden', 'type': 'Hidden', 'latlong': 'Hidden', });
lyr_Togstationer1Togstationer_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'Hidden', 'timestamp': 'Hidden', 'begin': 'Hidden', 'end': 'Hidden', 'altitudeMode': 'Hidden', 'tessellate': 'Hidden', 'extrude': 'Hidden', 'visibility': 'Hidden', 'drawOrder': 'Hidden', 'icon': 'Hidden', });
lyr_folkeskoler_2.set('fieldLabels', {'Skolenavn': 'inline label - always visible', 'Adresse': 'hidden field', 'By': 'no label', 'Hjemmeside': 'no label', });
lyr_Togstationer1Togstationer_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Togstationer1Togstationer_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});