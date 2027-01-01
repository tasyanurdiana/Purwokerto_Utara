var wms_layers = [];

var format_RT_0 = new ol.format.GeoJSON();
var features_RT_0 = format_RT_0.readFeatures(json_RT_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RT_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RT_0.addFeatures(features_RT_0);
var lyr_RT_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RT_0,
maxResolution:2.8004466152261966,
 minResolution:0.5600893230452393,

                style: style_RT_0,
                popuplayertitle: 'RT',
                interactive: true,
    title: 'RT<br />\
    <img src="styles/legend/RT_0_0.png" /> 1<br />\
    <img src="styles/legend/RT_0_1.png" /> 2<br />\
    <img src="styles/legend/RT_0_2.png" /> 3<br />\
    <img src="styles/legend/RT_0_3.png" /> 4<br />\
    <img src="styles/legend/RT_0_4.png" /> 5<br />\
    <img src="styles/legend/RT_0_5.png" /> 6<br />\
    <img src="styles/legend/RT_0_6.png" /> 7<br />\
    <img src="styles/legend/RT_0_7.png" /> 8<br />\
    <img src="styles/legend/RT_0_8.png" /> 9<br />\
    <img src="styles/legend/RT_0_9.png" /> 10<br />\
    <img src="styles/legend/RT_0_10.png" /> <br />\
    <img src="styles/legend/RT_0_11.png" /> <br />\
    <img src="styles/legend/RT_0_12.png" /> <br />' });
var format_RW_1 = new ol.format.GeoJSON();
var features_RW_1 = format_RW_1.readFeatures(json_RW_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RW_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RW_1.addFeatures(features_RW_1);
var lyr_RW_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RW_1,
maxResolution:28004.466152261964,
 minResolution:2.8004466152261966,

                style: style_RW_1,
                popuplayertitle: 'RW',
                interactive: true,
    title: 'RW<br />\
    <img src="styles/legend/RW_1_0.png" /> 1<br />\
    <img src="styles/legend/RW_1_1.png" /> 2<br />\
    <img src="styles/legend/RW_1_2.png" /> 3<br />\
    <img src="styles/legend/RW_1_3.png" /> 4<br />\
    <img src="styles/legend/RW_1_4.png" /> 5<br />\
    <img src="styles/legend/RW_1_5.png" /> 6<br />\
    <img src="styles/legend/RW_1_6.png" /> 7<br />\
    <img src="styles/legend/RW_1_7.png" /> 8<br />\
    <img src="styles/legend/RW_1_8.png" /> 9<br />\
    <img src="styles/legend/RW_1_9.png" /> 10<br />\
    <img src="styles/legend/RW_1_10.png" /> <br />' });
var format_Sawah_2 = new ol.format.GeoJSON();
var features_Sawah_2 = format_Sawah_2.readFeatures(json_Sawah_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sawah_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sawah_2.addFeatures(features_Sawah_2);
var lyr_Sawah_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sawah_2,
maxResolution:280.0446615226196,
 minResolution:0.42006699228392946,

                style: style_Sawah_2,
                popuplayertitle: 'Sawah',
                interactive: true,
                title: '<img src="styles/legend/Sawah_2.png" /> Sawah'
            });
var format_Makam_3 = new ol.format.GeoJSON();
var features_Makam_3 = format_Makam_3.readFeatures(json_Makam_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Makam_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Makam_3.addFeatures(features_Makam_3);
var lyr_Makam_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Makam_3,
maxResolution:28004.466152261964,
 minResolution:0.42006699228392946,

                style: style_Makam_3,
                popuplayertitle: 'Makam',
                interactive: true,
                title: '<img src="styles/legend/Makam_3.png" /> Makam'
            });
var format_JalanKabupaten_4 = new ol.format.GeoJSON();
var features_JalanKabupaten_4 = format_JalanKabupaten_4.readFeatures(json_JalanKabupaten_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKabupaten_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKabupaten_4.addFeatures(features_JalanKabupaten_4);
var lyr_JalanKabupaten_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKabupaten_4,
maxResolution:3.080491276748816,
 minResolution:0.028004466152261962,

                style: style_JalanKabupaten_4,
                popuplayertitle: 'Jalan Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/JalanKabupaten_4.png" /> Jalan Kabupaten'
            });
var format_Fixedgeometries_5 = new ol.format.GeoJSON();
var features_Fixedgeometries_5 = format_Fixedgeometries_5.readFeatures(json_Fixedgeometries_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fixedgeometries_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fixedgeometries_5.addFeatures(features_Fixedgeometries_5);
var lyr_Fixedgeometries_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fixedgeometries_5, 
                style: style_Fixedgeometries_5,
                popuplayertitle: 'Fixed geometries',
                interactive: false,
                title: '<img src="styles/legend/Fixedgeometries_5.png" /> Fixed geometries'
            });
var format_JalanDesa_6 = new ol.format.GeoJSON();
var features_JalanDesa_6 = format_JalanDesa_6.readFeatures(json_JalanDesa_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesa_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesa_6.addFeatures(features_JalanDesa_6);
var lyr_JalanDesa_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesa_6,
maxResolution:1.4002233076130983,
 minResolution:0.028004466152261962,

                style: style_JalanDesa_6,
                popuplayertitle: 'Jalan Desa',
                interactive: true,
                title: '<img src="styles/legend/JalanDesa_6.png" /> Jalan Desa'
            });
var format_Pendidikan_7 = new ol.format.GeoJSON();
var features_Pendidikan_7 = format_Pendidikan_7.readFeatures(json_Pendidikan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pendidikan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pendidikan_7.addFeatures(features_Pendidikan_7);
var lyr_Pendidikan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pendidikan_7,
maxResolution:1.4002233076130983,
 
                style: style_Pendidikan_7,
                popuplayertitle: 'Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/Pendidikan_7.png" /> Pendidikan'
            });
var format_TempatIbadah_8 = new ol.format.GeoJSON();
var features_TempatIbadah_8 = format_TempatIbadah_8.readFeatures(json_TempatIbadah_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TempatIbadah_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TempatIbadah_8.addFeatures(features_TempatIbadah_8);
var lyr_TempatIbadah_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TempatIbadah_8,
maxResolution:0.8401339845678589,
 
                style: style_TempatIbadah_8,
                popuplayertitle: 'Tempat Ibadah',
                interactive: true,
                title: '<img src="styles/legend/TempatIbadah_8.png" /> Tempat Ibadah'
            });
var format_Penginapan_9 = new ol.format.GeoJSON();
var features_Penginapan_9 = format_Penginapan_9.readFeatures(json_Penginapan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Penginapan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Penginapan_9.addFeatures(features_Penginapan_9);
var lyr_Penginapan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Penginapan_9,
maxResolution:0.9801563153291686,
 
                style: style_Penginapan_9,
                popuplayertitle: 'Penginapan',
                interactive: true,
                title: '<img src="styles/legend/Penginapan_9.png" /> Penginapan'
            });
var format_Sungai_10 = new ol.format.GeoJSON();
var features_Sungai_10 = format_Sungai_10.readFeatures(json_Sungai_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_10.addFeatures(features_Sungai_10);
var lyr_Sungai_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_10,
maxResolution:28004.466152261964,
 minResolution:0.028004466152261962,

                style: style_Sungai_10,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_10.png" /> Sungai'
            });
var format_Pemerintahan_11 = new ol.format.GeoJSON();
var features_Pemerintahan_11 = format_Pemerintahan_11.readFeatures(json_Pemerintahan_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pemerintahan_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pemerintahan_11.addFeatures(features_Pemerintahan_11);
var lyr_Pemerintahan_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pemerintahan_11,
maxResolution:1.9603126306583372,
 
                style: style_Pemerintahan_11,
                popuplayertitle: 'Pemerintahan',
                interactive: true,
                title: '<img src="styles/legend/Pemerintahan_11.png" /> Pemerintahan'
            });
var format_Shop_12 = new ol.format.GeoJSON();
var features_Shop_12 = format_Shop_12.readFeatures(json_Shop_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Shop_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Shop_12.addFeatures(features_Shop_12);
var lyr_Shop_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Shop_12,
maxResolution:0.9801563153291686,
 minResolution:0.14002233076130982,

                style: style_Shop_12,
                popuplayertitle: 'Shop',
                interactive: true,
                title: '<img src="styles/legend/Shop_12.png" /> Shop'
            });
var format_Kesehatan_13 = new ol.format.GeoJSON();
var features_Kesehatan_13 = format_Kesehatan_13.readFeatures(json_Kesehatan_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kesehatan_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kesehatan_13.addFeatures(features_Kesehatan_13);
var lyr_Kesehatan_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kesehatan_13,
maxResolution:0.8401339845678589,
 
                style: style_Kesehatan_13,
                popuplayertitle: 'Kesehatan',
                interactive: true,
                title: '<img src="styles/legend/Kesehatan_13.png" /> Kesehatan'
            });
var format_FoodDrink_14 = new ol.format.GeoJSON();
var features_FoodDrink_14 = format_FoodDrink_14.readFeatures(json_FoodDrink_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FoodDrink_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FoodDrink_14.addFeatures(features_FoodDrink_14);
var lyr_FoodDrink_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FoodDrink_14,
maxResolution:0.9801563153291686,
 
                style: style_FoodDrink_14,
                popuplayertitle: 'Food & Drink',
                interactive: true,
                title: '<img src="styles/legend/FoodDrink_14.png" /> Food & Drink'
            });
var format_Gang_15 = new ol.format.GeoJSON();
var features_Gang_15 = format_Gang_15.readFeatures(json_Gang_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gang_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gang_15.addFeatures(features_Gang_15);
var lyr_Gang_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gang_15,
maxResolution:1.4002233076130983,
 
                style: style_Gang_15,
                popuplayertitle: 'Gang',
                interactive: true,
                title: '<img src="styles/legend/Gang_15.png" /> Gang'
            });

lyr_RT_0.setVisible(true);lyr_RW_1.setVisible(true);lyr_Sawah_2.setVisible(true);lyr_Makam_3.setVisible(true);lyr_JalanKabupaten_4.setVisible(true);lyr_Fixedgeometries_5.setVisible(false);lyr_JalanDesa_6.setVisible(true);lyr_Pendidikan_7.setVisible(true);lyr_TempatIbadah_8.setVisible(true);lyr_Penginapan_9.setVisible(true);lyr_Sungai_10.setVisible(true);lyr_Pemerintahan_11.setVisible(true);lyr_Shop_12.setVisible(true);lyr_Kesehatan_13.setVisible(true);lyr_FoodDrink_14.setVisible(true);lyr_Gang_15.setVisible(true);
var layersList = [lyr_RT_0,lyr_RW_1,lyr_Sawah_2,lyr_Makam_3,lyr_JalanKabupaten_4,lyr_Fixedgeometries_5,lyr_JalanDesa_6,lyr_Pendidikan_7,lyr_TempatIbadah_8,lyr_Penginapan_9,lyr_Sungai_10,lyr_Pemerintahan_11,lyr_Shop_12,lyr_Kesehatan_13,lyr_FoodDrink_14,lyr_Gang_15];
lyr_RT_0.set('fieldAliases', {'id': 'id', 'RW': 'RW', });
lyr_RW_1.set('fieldAliases', {'id': 'id', });
lyr_Sawah_2.set('fieldAliases', {'id': 'id', });
lyr_Makam_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_JalanKabupaten_4.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Fixedgeometries_5.set('fieldAliases', {'id': 'id', });
lyr_JalanDesa_6.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Pendidikan_7.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_TempatIbadah_8.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Penginapan_9.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Sungai_10.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Pemerintahan_11.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Shop_12.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Kesehatan_13.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_FoodDrink_14.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Gang_15.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_RT_0.set('fieldImages', {'id': 'TextEdit', 'RW': 'TextEdit', });
lyr_RW_1.set('fieldImages', {'id': 'TextEdit', });
lyr_Sawah_2.set('fieldImages', {'id': 'TextEdit', });
lyr_Makam_3.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_JalanKabupaten_4.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Fixedgeometries_5.set('fieldImages', {'id': 'TextEdit', });
lyr_JalanDesa_6.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Pendidikan_7.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_TempatIbadah_8.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Penginapan_9.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Sungai_10.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Pemerintahan_11.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Shop_12.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Kesehatan_13.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_FoodDrink_14.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Gang_15.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_RT_0.set('fieldLabels', {'id': 'inline label - visible with data', 'RW': 'no label', });
lyr_RW_1.set('fieldLabels', {'id': 'inline label - visible with data', });
lyr_Sawah_2.set('fieldLabels', {'id': 'no label', });
lyr_Makam_3.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_JalanKabupaten_4.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Fixedgeometries_5.set('fieldLabels', {'id': 'no label', });
lyr_JalanDesa_6.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Pendidikan_7.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_TempatIbadah_8.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Penginapan_9.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Sungai_10.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Pemerintahan_11.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Shop_12.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Kesehatan_13.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_FoodDrink_14.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Gang_15.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Gang_15.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});