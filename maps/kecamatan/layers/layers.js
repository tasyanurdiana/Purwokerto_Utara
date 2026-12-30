var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_poly_grendeng_1 = new ol.format.GeoJSON();
var features_poly_grendeng_1 = format_poly_grendeng_1.readFeatures(json_poly_grendeng_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poly_grendeng_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poly_grendeng_1.addFeatures(features_poly_grendeng_1);
var lyr_poly_grendeng_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poly_grendeng_1, 
                style: style_poly_grendeng_1,
                popuplayertitle: 'poly_grendeng',
                interactive: true,
                title: '<img src="styles/legend/poly_grendeng_1.png" /> poly_grendeng'
            });
var format_RW_2 = new ol.format.GeoJSON();
var features_RW_2 = format_RW_2.readFeatures(json_RW_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RW_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RW_2.addFeatures(features_RW_2);
var lyr_RW_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RW_2,
maxResolution:2.8004466152261966,
 minResolution:1.4002233076130983,

                style: style_RW_2,
                popuplayertitle: 'RW',
                interactive: true,
    title: 'RW<br />\
    <img src="styles/legend/RW_2_0.png" /> 1<br />\
    <img src="styles/legend/RW_2_1.png" /> 2<br />\
    <img src="styles/legend/RW_2_2.png" /> 3<br />\
    <img src="styles/legend/RW_2_3.png" /> 4<br />\
    <img src="styles/legend/RW_2_4.png" /> 5<br />\
    <img src="styles/legend/RW_2_5.png" /> 6<br />\
    <img src="styles/legend/RW_2_6.png" /> 7<br />\
    <img src="styles/legend/RW_2_7.png" /> 8<br />\
    <img src="styles/legend/RW_2_8.png" /> 9<br />\
    <img src="styles/legend/RW_2_9.png" /> 10<br />\
    <img src="styles/legend/RW_2_10.png" /> <br />' });
var format_poly_karangwangkal_3 = new ol.format.GeoJSON();
var features_poly_karangwangkal_3 = format_poly_karangwangkal_3.readFeatures(json_poly_karangwangkal_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poly_karangwangkal_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poly_karangwangkal_3.addFeatures(features_poly_karangwangkal_3);
var lyr_poly_karangwangkal_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poly_karangwangkal_3, 
                style: style_poly_karangwangkal_3,
                popuplayertitle: 'poly_karangwangkal',
                interactive: true,
                title: '<img src="styles/legend/poly_karangwangkal_3.png" /> poly_karangwangkal'
            });
var format_RT_4 = new ol.format.GeoJSON();
var features_RT_4 = format_RT_4.readFeatures(json_RT_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RT_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RT_4.addFeatures(features_RT_4);
var lyr_RT_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RT_4,
maxResolution:2.8004466152261966,
 minResolution:0.5600893230452393,

                style: style_RT_4,
                popuplayertitle: 'RT',
                interactive: false,
    title: 'RT<br />\
    <img src="styles/legend/RT_4_0.png" /> RT 01 / RW 01<br />\
    <img src="styles/legend/RT_4_1.png" /> RT 01 / RW 03<br />\
    <img src="styles/legend/RT_4_2.png" /> RT 01 / RW 04<br />\
    <img src="styles/legend/RT_4_3.png" /> RT 01 / RW 05<br />\
    <img src="styles/legend/RT_4_4.png" /> RT 01 / RW 06<br />\
    <img src="styles/legend/RT_4_5.png" /> RT 01 / RW 07<br />\
    <img src="styles/legend/RT_4_6.png" /> RT 01 / RW 08<br />\
    <img src="styles/legend/RT_4_7.png" /> RT 02 / RW 01<br />\
    <img src="styles/legend/RT_4_8.png" /> RT 02 / RW 03<br />\
    <img src="styles/legend/RT_4_9.png" /> RT 02 / RW 04<br />\
    <img src="styles/legend/RT_4_10.png" /> RT 02 / RW 05<br />\
    <img src="styles/legend/RT_4_11.png" /> RT 02 / RW 06<br />\
    <img src="styles/legend/RT_4_12.png" /> RT 03 / RW 01<br />\
    <img src="styles/legend/RT_4_13.png" /> RT 03 / RW 03<br />\
    <img src="styles/legend/RT_4_14.png" /> RT 03 / RW 04<br />\
    <img src="styles/legend/RT_4_15.png" /> RT 03 / RW 05<br />\
    <img src="styles/legend/RT_4_16.png" /> RT 03 / RW 06<br />\
    <img src="styles/legend/RT_4_17.png" /> RT 03 / RW 07<br />\
    <img src="styles/legend/RT_4_18.png" /> RT 03 / RW 10<br />\
    <img src="styles/legend/RT_4_19.png" /> RT 04 / RW 03<br />\
    <img src="styles/legend/RT_4_20.png" /> RT 04 / RW 04<br />\
    <img src="styles/legend/RT_4_21.png" /> RT 04 / RW 05<br />\
    <img src="styles/legend/RT_4_22.png" /> RT 04 / RW 06<br />\
    <img src="styles/legend/RT_4_23.png" /> RT 05 / RW 03<br />\
    <img src="styles/legend/RT_4_24.png" /> RT 05 / RW 05<br />\
    <img src="styles/legend/RT_4_25.png" /> RT 05 / RW 09<br />\
    <img src="styles/legend/RT_4_26.png" /> RT 06 / RW 02<br />\
    <img src="styles/legend/RT_4_27.png" /> RT 06 / RW 03<br />\
    <img src="styles/legend/RT_4_28.png" /> RT 06 / RW 05<br />\
    <img src="styles/legend/RT_4_29.png" /> RT 07 / RW 02<br />\
    <img src="styles/legend/RT_4_30.png" /> RT 07 / RW 05<br />\
    <img src="styles/legend/RT_4_31.png" /> RT 08 / RW 02<br />\
    <img src="styles/legend/RT_4_32.png" /> RT 08 / RW 05<br />\
    <img src="styles/legend/RT_4_33.png" /> RT 09 / RW 02<br />\
    <img src="styles/legend/RT_4_34.png" /> RT 10 / RW 02<br />\
    <img src="styles/legend/RT_4_35.png" /> <br />' });
var format_Sawah_5 = new ol.format.GeoJSON();
var features_Sawah_5 = format_Sawah_5.readFeatures(json_Sawah_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sawah_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sawah_5.addFeatures(features_Sawah_5);
var lyr_Sawah_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sawah_5,
maxResolution:2.8004466152261966,
 minResolution:0.42006699228392946,

                style: style_Sawah_5,
                popuplayertitle: 'Sawah',
                interactive: true,
                title: '<img src="styles/legend/Sawah_5.png" /> Sawah'
            });
var format_Makam_6 = new ol.format.GeoJSON();
var features_Makam_6 = format_Makam_6.readFeatures(json_Makam_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Makam_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Makam_6.addFeatures(features_Makam_6);
var lyr_Makam_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Makam_6,
maxResolution:2.8004466152261966,
 minResolution:0.42006699228392946,

                style: style_Makam_6,
                popuplayertitle: 'Makam',
                interactive: true,
                title: '<img src="styles/legend/Makam_6.png" /> Makam'
            });
var format_JalanKabupaten_7 = new ol.format.GeoJSON();
var features_JalanKabupaten_7 = format_JalanKabupaten_7.readFeatures(json_JalanKabupaten_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKabupaten_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKabupaten_7.addFeatures(features_JalanKabupaten_7);
var lyr_JalanKabupaten_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKabupaten_7,
maxResolution:3.080491276748816,
 minResolution:0.028004466152261962,

                style: style_JalanKabupaten_7,
                popuplayertitle: 'Jalan Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/JalanKabupaten_7.png" /> Jalan Kabupaten'
            });
var format_jalanan_desa_8 = new ol.format.GeoJSON();
var features_jalanan_desa_8 = format_jalanan_desa_8.readFeatures(json_jalanan_desa_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalanan_desa_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalanan_desa_8.addFeatures(features_jalanan_desa_8);
var lyr_jalanan_desa_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalanan_desa_8,
maxResolution:3.080491276748816,
 minResolution:0.7001116538065492,

                style: style_jalanan_desa_8,
                popuplayertitle: 'jalanan_desa',
                interactive: true,
                title: '<img src="styles/legend/jalanan_desa_8.png" /> jalanan_desa'
            });
var format_Pendidikan_9 = new ol.format.GeoJSON();
var features_Pendidikan_9 = format_Pendidikan_9.readFeatures(json_Pendidikan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pendidikan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pendidikan_9.addFeatures(features_Pendidikan_9);
var lyr_Pendidikan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pendidikan_9,
maxResolution:4.200669922839294,
 
                style: style_Pendidikan_9,
                popuplayertitle: 'Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/Pendidikan_9.png" /> Pendidikan'
            });
var format_TempatIbadah_10 = new ol.format.GeoJSON();
var features_TempatIbadah_10 = format_TempatIbadah_10.readFeatures(json_TempatIbadah_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TempatIbadah_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TempatIbadah_10.addFeatures(features_TempatIbadah_10);
var lyr_TempatIbadah_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TempatIbadah_10,
maxResolution:0.8401339845678589,
 
                style: style_TempatIbadah_10,
                popuplayertitle: 'Tempat Ibadah',
                interactive: true,
                title: '<img src="styles/legend/TempatIbadah_10.png" /> Tempat Ibadah'
            });
var format_Penginapan_11 = new ol.format.GeoJSON();
var features_Penginapan_11 = format_Penginapan_11.readFeatures(json_Penginapan_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Penginapan_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Penginapan_11.addFeatures(features_Penginapan_11);
var lyr_Penginapan_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Penginapan_11,
maxResolution:0.9801563153291686,
 
                style: style_Penginapan_11,
                popuplayertitle: 'Penginapan',
                interactive: true,
                title: '<img src="styles/legend/Penginapan_11.png" /> Penginapan'
            });
var format_Sungai_12 = new ol.format.GeoJSON();
var features_Sungai_12 = format_Sungai_12.readFeatures(json_Sungai_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_12.addFeatures(features_Sungai_12);
var lyr_Sungai_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_12,
maxResolution:8.401339845678589,
 minResolution:0.028004466152261962,

                style: style_Sungai_12,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_12.png" /> Sungai'
            });
var format_Pemerintahan_13 = new ol.format.GeoJSON();
var features_Pemerintahan_13 = format_Pemerintahan_13.readFeatures(json_Pemerintahan_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pemerintahan_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pemerintahan_13.addFeatures(features_Pemerintahan_13);
var lyr_Pemerintahan_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pemerintahan_13,
maxResolution:5.600893230452393,
 
                style: style_Pemerintahan_13,
                popuplayertitle: 'Pemerintahan',
                interactive: true,
                title: '<img src="styles/legend/Pemerintahan_13.png" /> Pemerintahan'
            });
var format_Shop_14 = new ol.format.GeoJSON();
var features_Shop_14 = format_Shop_14.readFeatures(json_Shop_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Shop_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Shop_14.addFeatures(features_Shop_14);
var lyr_Shop_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Shop_14,
maxResolution:0.9801563153291686,
 minResolution:0.14002233076130982,

                style: style_Shop_14,
                popuplayertitle: 'Shop',
                interactive: true,
                title: '<img src="styles/legend/Shop_14.png" /> Shop'
            });
var format_Kesehatan_15 = new ol.format.GeoJSON();
var features_Kesehatan_15 = format_Kesehatan_15.readFeatures(json_Kesehatan_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kesehatan_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kesehatan_15.addFeatures(features_Kesehatan_15);
var lyr_Kesehatan_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kesehatan_15,
maxResolution:0.8401339845678589,
 
                style: style_Kesehatan_15,
                popuplayertitle: 'Kesehatan',
                interactive: true,
                title: '<img src="styles/legend/Kesehatan_15.png" /> Kesehatan'
            });
var format_batas_wilayah_16 = new ol.format.GeoJSON();
var features_batas_wilayah_16 = format_batas_wilayah_16.readFeatures(json_batas_wilayah_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_wilayah_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_wilayah_16.addFeatures(features_batas_wilayah_16);
var lyr_batas_wilayah_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_wilayah_16, 
                style: style_batas_wilayah_16,
                popuplayertitle: 'batas_wilayah',
                interactive: true,
    title: 'batas_wilayah<br />\
    <img src="styles/legend/batas_wilayah_16_0.png" /> Bancarkembar<br />\
    <img src="styles/legend/batas_wilayah_16_1.png" /> Sumampir<br />\
    <img src="styles/legend/batas_wilayah_16_2.png" /> <br />' });
var format_FoodDrink_17 = new ol.format.GeoJSON();
var features_FoodDrink_17 = format_FoodDrink_17.readFeatures(json_FoodDrink_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FoodDrink_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FoodDrink_17.addFeatures(features_FoodDrink_17);
var lyr_FoodDrink_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FoodDrink_17,
maxResolution:0.9801563153291686,
 
                style: style_FoodDrink_17,
                popuplayertitle: 'Food & Drink',
                interactive: true,
                title: '<img src="styles/legend/FoodDrink_17.png" /> Food & Drink'
            });
var format_Gang_18 = new ol.format.GeoJSON();
var features_Gang_18 = format_Gang_18.readFeatures(json_Gang_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gang_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gang_18.addFeatures(features_Gang_18);
var lyr_Gang_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gang_18,
maxResolution:1.4002233076130983,
 
                style: style_Gang_18,
                popuplayertitle: 'Gang',
                interactive: true,
                title: '<img src="styles/legend/Gang_18.png" /> Gang'
            });

lyr_GoogleRoad_0.setVisible(false);lyr_poly_grendeng_1.setVisible(true);lyr_RW_2.setVisible(true);lyr_poly_karangwangkal_3.setVisible(true);lyr_RT_4.setVisible(false);lyr_Sawah_5.setVisible(true);lyr_Makam_6.setVisible(true);lyr_JalanKabupaten_7.setVisible(true);lyr_jalanan_desa_8.setVisible(true);lyr_Pendidikan_9.setVisible(true);lyr_TempatIbadah_10.setVisible(true);lyr_Penginapan_11.setVisible(true);lyr_Sungai_12.setVisible(true);lyr_Pemerintahan_13.setVisible(true);lyr_Shop_14.setVisible(true);lyr_Kesehatan_15.setVisible(true);lyr_batas_wilayah_16.setVisible(true);lyr_FoodDrink_17.setVisible(true);lyr_Gang_18.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_poly_grendeng_1,lyr_RW_2,lyr_poly_karangwangkal_3,lyr_RT_4,lyr_Sawah_5,lyr_Makam_6,lyr_JalanKabupaten_7,lyr_jalanan_desa_8,lyr_Pendidikan_9,lyr_TempatIbadah_10,lyr_Penginapan_11,lyr_Sungai_12,lyr_Pemerintahan_13,lyr_Shop_14,lyr_Kesehatan_15,lyr_batas_wilayah_16,lyr_FoodDrink_17,lyr_Gang_18];
lyr_poly_grendeng_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RW_2.set('fieldAliases', {'id': 'id', });
lyr_poly_karangwangkal_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RT_4.set('fieldAliases', {'id': 'id', 'RW': 'RW', 'label': 'label', });
lyr_Sawah_5.set('fieldAliases', {'id': 'id', });
lyr_Makam_6.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_JalanKabupaten_7.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_jalanan_desa_8.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Pendidikan_9.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_TempatIbadah_10.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Penginapan_11.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Sungai_12.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Pemerintahan_13.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Shop_14.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Kesehatan_15.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_batas_wilayah_16.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_FoodDrink_17.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Gang_18.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_poly_grendeng_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RW_2.set('fieldImages', {'id': 'TextEdit', });
lyr_poly_karangwangkal_3.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RT_4.set('fieldImages', {'id': 'TextEdit', 'RW': 'TextEdit', 'label': 'TextEdit', });
lyr_Sawah_5.set('fieldImages', {'id': 'TextEdit', });
lyr_Makam_6.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_JalanKabupaten_7.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_jalanan_desa_8.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Pendidikan_9.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_TempatIbadah_10.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Penginapan_11.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Sungai_12.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Pemerintahan_13.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Shop_14.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Kesehatan_15.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_batas_wilayah_16.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_FoodDrink_17.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Gang_18.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_poly_grendeng_1.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_RW_2.set('fieldLabels', {'id': 'no label', });
lyr_poly_karangwangkal_3.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_RT_4.set('fieldLabels', {'id': 'no label', 'RW': 'no label', 'label': 'no label', });
lyr_Sawah_5.set('fieldLabels', {'id': 'no label', });
lyr_Makam_6.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_JalanKabupaten_7.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_jalanan_desa_8.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Pendidikan_9.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_TempatIbadah_10.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Penginapan_11.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Sungai_12.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Pemerintahan_13.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Shop_14.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_Kesehatan_15.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_batas_wilayah_16.set('fieldLabels', {'id': 'no label', 'Nama': 'inline label - visible with data', });
lyr_FoodDrink_17.set('fieldLabels', {'id': 'header label - visible with data', 'Nama': 'inline label - visible with data', });
lyr_Gang_18.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Gang_18.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});

// ==========================================
// PENGATURAN URUTAN RENDERING OPENLAYERS
// ==========================================

// 1. BASEMAP - PALING BAWAH
lyr_GoogleRoad_0.setZIndex(0);

// 2. POLYGON BATAS WILAYAH - DI BAWAH LAYER LAIN
lyr_poly_grendeng_1.setZIndex(10);
lyr_poly_karangwangkal_3.setZIndex(11);
lyr_batas_wilayah_16.setZIndex(12);

// 3. POLYGON PENGGUNAAN LAHAN DAN ADMINISTRASI
lyr_Sawah_5.setZIndex(15);
lyr_RW_2.setZIndex(16);
lyr_RT_4.setZIndex(17);

// 4. SUNGAI DAN JALAN - DI ATAS POLYGON
lyr_Sungai_12.setZIndex(25);
lyr_JalanKabupaten_7.setZIndex(26);
lyr_jalanan_desa_8.setZIndex(27);
lyr_Gang_18.setZIndex(28);

// 5. TITIK FASILITAS - PALING ATAS
lyr_Makam_6.setZIndex(35);
lyr_Pendidikan_9.setZIndex(36);
lyr_TempatIbadah_10.setZIndex(37);
lyr_Penginapan_11.setZIndex(38);
lyr_Pemerintahan_13.setZIndex(39);
lyr_Shop_14.setZIndex(40);
lyr_Kesehatan_15.setZIndex(41);
lyr_FoodDrink_17.setZIndex(42);

// ==========================================
// EFEK VISIBILITAS BERDASARKAN ZOOM
// ==========================================

// Grendeng menghilang saat zoom terlalu dekat
lyr_poly_grendeng_1.setMinResolution(3);

// Karangwangkal menghilang saat zoom terlalu dekat
lyr_poly_karangwangkal_3.setMinResolution(3);
