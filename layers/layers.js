var wms_layers = [];

var format_funkcionalais_zonejums_0 = new ol.format.GeoJSON();
var features_funkcionalais_zonejums_0 = format_funkcionalais_zonejums_0.readFeatures(json_funkcionalais_zonejums_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_funkcionalais_zonejums_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_funkcionalais_zonejums_0.addFeatures(features_funkcionalais_zonejums_0);
var lyr_funkcionalais_zonejums_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_funkcionalais_zonejums_0, 
                style: style_funkcionalais_zonejums_0,
                popuplayertitle: 'funkcionalais_zonejums',
                interactive: true,
                title: '<img src="styles/legend/funkcionalais_zonejums_0.png" /> funkcionalais_zonejums'
            });
var format_veloinfrastruktura_1 = new ol.format.GeoJSON();
var features_veloinfrastruktura_1 = format_veloinfrastruktura_1.readFeatures(json_veloinfrastruktura_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_veloinfrastruktura_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_veloinfrastruktura_1.addFeatures(features_veloinfrastruktura_1);
var lyr_veloinfrastruktura_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_veloinfrastruktura_1, 
                style: style_veloinfrastruktura_1,
                popuplayertitle: 'veloinfrastruktura',
                interactive: true,
                title: '<img src="styles/legend/veloinfrastruktura_1.png" /> veloinfrastruktura'
            });
var format_rigas_dizkoku_datubaze_2 = new ol.format.GeoJSON();
var features_rigas_dizkoku_datubaze_2 = format_rigas_dizkoku_datubaze_2.readFeatures(json_rigas_dizkoku_datubaze_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rigas_dizkoku_datubaze_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rigas_dizkoku_datubaze_2.addFeatures(features_rigas_dizkoku_datubaze_2);
var lyr_rigas_dizkoku_datubaze_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rigas_dizkoku_datubaze_2, 
                style: style_rigas_dizkoku_datubaze_2,
                popuplayertitle: 'rigas_dizkoku_datubaze',
                interactive: true,
                title: '<img src="styles/legend/rigas_dizkoku_datubaze_2.png" /> rigas_dizkoku_datubaze'
            });

lyr_funkcionalais_zonejums_0.setVisible(true);lyr_veloinfrastruktura_1.setVisible(true);lyr_rigas_dizkoku_datubaze_2.setVisible(true);
var layersList = [lyr_funkcionalais_zonejums_0,lyr_veloinfrastruktura_1,lyr_rigas_dizkoku_datubaze_2];
lyr_funkcionalais_zonejums_0.set('fieldAliases', {'gid': 'gid', 'fid': 'fid', 'planotais_': 'planotais_', 'stāvi': 'stāvi', 'vairak_inf': 'vairak_inf', });
lyr_veloinfrastruktura_1.set('fieldAliases', {'gid': 'gid', 'veloinfra': 'veloinfra', 'nosaukums': 'nosaukums', 'real_txt': 'real_txt', });
lyr_rigas_dizkoku_datubaze_2.set('fieldAliases', {'gid': 'gid', 'kateg': 'kateg', 'koka_nr': 'koka_nr', 'adrese': 'adrese', 'inform_zim': 'inform_zim', 'precizitat': 'precizitat', 'suga': 'suga', });
lyr_funkcionalais_zonejums_0.set('fieldImages', {'gid': 'TextEdit', 'fid': 'TextEdit', 'planotais_': 'TextEdit', 'stāvi': 'TextEdit', 'vairak_inf': 'TextEdit', });
lyr_veloinfrastruktura_1.set('fieldImages', {'gid': 'TextEdit', 'veloinfra': 'TextEdit', 'nosaukums': 'TextEdit', 'real_txt': 'TextEdit', });
lyr_rigas_dizkoku_datubaze_2.set('fieldImages', {'gid': 'TextEdit', 'kateg': 'TextEdit', 'koka_nr': 'TextEdit', 'adrese': 'TextEdit', 'inform_zim': 'TextEdit', 'precizitat': 'TextEdit', 'suga': 'TextEdit', });
lyr_funkcionalais_zonejums_0.set('fieldLabels', {'gid': 'no label', 'fid': 'no label', 'planotais_': 'no label', 'stāvi': 'no label', 'vairak_inf': 'no label', });
lyr_veloinfrastruktura_1.set('fieldLabels', {'gid': 'no label', 'veloinfra': 'no label', 'nosaukums': 'no label', 'real_txt': 'no label', });
lyr_rigas_dizkoku_datubaze_2.set('fieldLabels', {'gid': 'no label', 'kateg': 'no label', 'koka_nr': 'no label', 'adrese': 'no label', 'inform_zim': 'no label', 'precizitat': 'no label', 'suga': 'no label', });
lyr_rigas_dizkoku_datubaze_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});