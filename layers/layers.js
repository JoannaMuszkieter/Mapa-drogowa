var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Mapadrogowa2025_1 = new ol.format.GeoJSON();
var features_Mapadrogowa2025_1 = format_Mapadrogowa2025_1.readFeatures(json_Mapadrogowa2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapadrogowa2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapadrogowa2025_1.addFeatures(features_Mapadrogowa2025_1);
var lyr_Mapadrogowa2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapadrogowa2025_1, 
                style: style_Mapadrogowa2025_1,
                popuplayertitle: 'Mapa drogowa 2025',
                interactive: true,
                title: '<img src="styles/legend/Mapadrogowa2025_1.png" /> Mapa drogowa 2025'
            });
var format_Mapadrogowa2025_2 = new ol.format.GeoJSON();
var features_Mapadrogowa2025_2 = format_Mapadrogowa2025_2.readFeatures(json_Mapadrogowa2025_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapadrogowa2025_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapadrogowa2025_2.addFeatures(features_Mapadrogowa2025_2);
var lyr_Mapadrogowa2025_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapadrogowa2025_2, 
                style: style_Mapadrogowa2025_2,
                popuplayertitle: 'Mapa drogowa 2025',
                interactive: true,
                title: '<img src="styles/legend/Mapadrogowa2025_2.png" /> Mapa drogowa 2025'
            });
var format_Aktywnelokalizacjewwektorze_3 = new ol.format.GeoJSON();
var features_Aktywnelokalizacjewwektorze_3 = format_Aktywnelokalizacjewwektorze_3.readFeatures(json_Aktywnelokalizacjewwektorze_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aktywnelokalizacjewwektorze_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aktywnelokalizacjewwektorze_3.addFeatures(features_Aktywnelokalizacjewwektorze_3);
var lyr_Aktywnelokalizacjewwektorze_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aktywnelokalizacjewwektorze_3, 
                style: style_Aktywnelokalizacjewwektorze_3,
                popuplayertitle: 'Aktywne lokalizacje w wektorze',
                interactive: true,
                title: '<img src="styles/legend/Aktywnelokalizacjewwektorze_3.png" /> Aktywne lokalizacje w wektorze'
            });
var group_MapyPodkadowe = new ol.layer.Group({
                                layers: [lyr_OpenStreetMap_0,lyr_Mapadrogowa2025_1,lyr_Mapadrogowa2025_2,lyr_Aktywnelokalizacjewwektorze_3,],
                                fold: 'open',
                                title: 'Mapy Podkładowe'});

lyr_OpenStreetMap_0.setVisible(true);lyr_Mapadrogowa2025_1.setVisible(true);lyr_Mapadrogowa2025_2.setVisible(true);lyr_Aktywnelokalizacjewwektorze_3.setVisible(true);
var layersList = [group_MapyPodkadowe];
lyr_Mapadrogowa2025_1.set('fieldAliases', {'fid': 'fid', 'miasta mapa drogowa': 'miasta mapa drogowa', 'Priorytet': 'Priorytet', 'województwo': 'województwo', 'powiat': 'powiat', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Mapadrogowa2025_2.set('fieldAliases', {'fid': 'fid', 'miasta mapa drogowa': 'miasta mapa drogowa', 'Priorytet': 'Priorytet', 'województwo': 'województwo', 'powiat': 'powiat', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Aktywnelokalizacjewwektorze_3.set('fieldAliases', {'fid': 'fid', 'Lokalizacja': 'Lokalizacja', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Mapadrogowa2025_1.set('fieldImages', {'fid': 'TextEdit', 'miasta mapa drogowa': 'TextEdit', 'Priorytet': 'TextEdit', 'województwo': 'TextEdit', 'powiat': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Mapadrogowa2025_2.set('fieldImages', {'fid': 'TextEdit', 'miasta mapa drogowa': 'TextEdit', 'Priorytet': 'TextEdit', 'województwo': 'TextEdit', 'powiat': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Aktywnelokalizacjewwektorze_3.set('fieldImages', {'fid': 'TextEdit', 'Lokalizacja': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Mapadrogowa2025_1.set('fieldLabels', {'fid': 'hidden field', 'miasta mapa drogowa': 'no label', 'Priorytet': 'no label', 'województwo': 'no label', 'powiat': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Mapadrogowa2025_2.set('fieldLabels', {'fid': 'no label', 'miasta mapa drogowa': 'no label', 'Priorytet': 'no label', 'województwo': 'no label', 'powiat': 'no label', 'result_num': 'no label', 'osm_id': 'no label', 'display_name': 'no label', 'category': 'no label', 'type': 'no label', 'latlong': 'no label', });
lyr_Aktywnelokalizacjewwektorze_3.set('fieldLabels', {'fid': 'hidden field', 'Lokalizacja': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Aktywnelokalizacjewwektorze_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});