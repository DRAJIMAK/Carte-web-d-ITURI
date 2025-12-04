var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_surfaceituri_1 = new ol.format.GeoJSON();
var features_surfaceituri_1 = format_surfaceituri_1.readFeatures(json_surfaceituri_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_surfaceituri_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_surfaceituri_1.addFeatures(features_surfaceituri_1);
var lyr_surfaceituri_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_surfaceituri_1, 
                style: style_surfaceituri_1,
                popuplayertitle: 'surface ituri',
                interactive: true,
    title: 'surface ituri<br />\
    <img src="styles/legend/surfaceituri_1_0.png" /> 4617 - 7710<br />\
    <img src="styles/legend/surfaceituri_1_1.png" /> 7710 - 35605<br />\
    <img src="styles/legend/surfaceituri_1_2.png" /> 35605 - 7955<br />\
    <img src="styles/legend/surfaceituri_1_3.png" /> 7955 - 4617<br />\
    <img src="styles/legend/surfaceituri_1_4.png" /> 4617 - 6949<br />' });
var format_secteurs_2 = new ol.format.GeoJSON();
var features_secteurs_2 = format_secteurs_2.readFeatures(json_secteurs_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_secteurs_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_secteurs_2.addFeatures(features_secteurs_2);
var lyr_secteurs_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_secteurs_2, 
                style: style_secteurs_2,
                popuplayertitle: 'secteurs',
                interactive: true,
    title: 'secteurs<br />\
    <img src="styles/legend/secteurs_2_0.png" /> Agriculture<br />\
    <img src="styles/legend/secteurs_2_1.png" /> (Bois)<br />\
    <img src="styles/legend/secteurs_2_2.png" /> (Commerce)<br />\
    <img src="styles/legend/secteurs_2_3.png" /> (Minier)<br />\
    <img src="styles/legend/secteurs_2_4.png" /> <br />' });

lyr_GoogleMaps_0.setVisible(true);lyr_surfaceituri_1.setVisible(true);lyr_secteurs_2.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_surfaceituri_1,lyr_secteurs_2];
lyr_surfaceituri_1.set('fieldAliases', {'NOM': 'NOM', 'TYPE': 'TYPE', 'CODE_INS': 'CODE_INS', 'SCE_SEM': 'SCE_SEM', 'SCE_GEO': 'SCE_GEO', 'MODIF': 'MODIF', 'SURFACE': 'SURFACE', 'ORIGINE': 'ORIGINE', });
lyr_secteurs_2.set('fieldAliases', {'NOM': 'NOM', 'SURFACE': 'SURFACE', 'secteurs d': 'Secteurs d\'activités', });
lyr_surfaceituri_1.set('fieldImages', {'NOM': 'TextEdit', 'TYPE': 'TextEdit', 'CODE_INS': 'Range', 'SCE_SEM': 'TextEdit', 'SCE_GEO': 'TextEdit', 'MODIF': 'DateTime', 'SURFACE': 'TextEdit', 'ORIGINE': 'TextEdit', });
lyr_secteurs_2.set('fieldImages', {'NOM': 'TextEdit', 'SURFACE': 'TextEdit', 'secteurs d': 'ValueMap', });
lyr_surfaceituri_1.set('fieldLabels', {'NOM': 'inline label - always visible', 'TYPE': 'no label', 'CODE_INS': 'no label', 'SCE_SEM': 'no label', 'SCE_GEO': 'no label', 'MODIF': 'no label', 'SURFACE': 'inline label - always visible', 'ORIGINE': 'no label', });
lyr_secteurs_2.set('fieldLabels', {'NOM': 'inline label - always visible', 'SURFACE': 'inline label - always visible', 'secteurs d': 'inline label - always visible', });
lyr_secteurs_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});