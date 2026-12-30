
var size = 0;
var placement = 'point';

function categories_batas_wilayah_16(
    feature, value, size, resolution, labelText,
    labelFont, labelFill, bufferColor, bufferWidth,
    placement, textAlign, offsetX, offsetY, overflow, repeat
) {
    var valueStr = (value !== null && value !== undefined)
        ? value.toString()
        : 'default';

    switch (valueStr) {

        case 'Bancarkembar':
            return [new ol.style.Style({
                stroke: new ol.style.Stroke({
                    color: 'rgba(35,35,35,1.0)',
                    lineDash: null,
                    lineCap: 'butt',
                    lineJoin: 'miter',
                    width: 0.988
                }),
                fill: new ol.style.Fill({
                    color: 'rgba(205,47,181,1.0)'
                }),
                text: createTextStyle(
                    feature, resolution, labelText, labelFont,
                    labelFill, placement, bufferColor,
                    bufferWidth, textAlign, offsetX, offsetY,
                    overflow, repeat
                )
            })];

        case 'Sumampir':
            return [new ol.style.Style({
                stroke: new ol.style.Stroke({
                    color: 'rgba(35,35,35,1.0)',
                    lineDash: null,
                    lineCap: 'butt',
                    lineJoin: 'miter',
                    width: 0.988
                }),
                fill: new ol.style.Fill({
                    color: 'rgba(189,202,114,1.0)'
                }),
                text: createTextStyle(
                    feature, resolution, labelText, labelFont,
                    labelFill, placement, bufferColor,
                    bufferWidth, textAlign, offsetX, offsetY,
                    overflow, repeat
                )
            })];

        default:
            return [new ol.style.Style({
                stroke: new ol.style.Stroke({
                    color: 'rgba(35,35,35,1.0)',
                    lineDash: null,
                    lineCap: 'butt',
                    lineJoin: 'miter',
                    width: 0.988
                }),
                fill: new ol.style.Fill({
                    color: 'rgba(143,225,239,1.0)'
                }),
                text: createTextStyle(
                    feature, resolution, labelText, labelFont,
                    labelFill, placement, bufferColor,
                    bufferWidth, textAlign, offsetX, offsetY,
                    overflow, repeat
                )
            })];
    }
}
    
var style_batas_wilayah_16 = function(feature, resolution){

    // Sembunyikan batas wilayah ketika zoom terlalu dekat
    if (resolution < 3) {
        return null;
    }

    var context = {
        feature: feature,
        variables: {}
    };
    
    // Lanjutkan kode lama di bawah ini


    var context = {
        feature: feature,
        variables: {}
    };

    // Ambil atribut ID langsung dari GeoJSON
    var properties = feature.getProperties();
    var idWilayah = String(properties['id']);

    // Tentukan nama wilayah berdasarkan ID
    var value;

    if (idWilayah === '1') {
        value = 'Bancarkembar';
    } else if (idWilayah === '2') {
        value = 'Sumampir';
    } else {
        value = 'default';
    }

    var labelText = '';

    var labelFont = "13.0px 'Open Sans Condensed ExtraBold', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';

    // Tampilkan nama wilayah pada tingkat zoom yang ditentukan
    if (resolution > 2 && resolution < 9) {
        labelText = (value === 'default') ? '' : value;
    }

    var style = categories_batas_wilayah_16(
        feature,
        value,
        size,
        resolution,
        labelText,
        labelFont,
        labelFill,
        bufferColor,
        bufferWidth,
        placement,
        textAlign,
        offsetX,
        offsetY,
        overflow,
        repeat
    );

    return style;
};
