
var size = 0;
var placement = 'point';

// ==========================================
// STYLE KATEGORI BATAS WILAYAH
// ==========================================

function categories_batas_wilayah_16(
    feature, value, size, resolution, labelText,
    labelFont, labelFill, bufferColor, bufferWidth,
    placement, textAlign, offsetX, offsetY, overflow, repeat
) {

    var valueStr = (value !== null && value !== undefined)
        ? value.toString()
        : 'default';

    switch (valueStr) {

        // ==================================
        // BANCARKEMBAR
        // ==================================
        case 'Bancarkembar':
            return [new ol.style.Style({

                // Garis batas tetap tegas
                stroke: new ol.style.Stroke({
                    color: 'rgba(35,35,35,1.0)',
                    lineDash: null,
                    lineCap: 'butt',
                    lineJoin: 'miter',
                    width: 0.988
                }),

                // Isi polygon transparan 35%
                fill: new ol.style.Fill({
                    color: 'rgba(205,47,181,0.25)'
                }),

                text: createTextStyle(
                    feature, resolution, labelText, labelFont,
                    labelFill, placement, bufferColor,
                    bufferWidth, textAlign, offsetX, offsetY,
                    overflow, repeat
                )

            })];


        // ==================================
        // SUMAMPIR
        // ==================================
        case 'Sumampir':
            return [new ol.style.Style({

                stroke: new ol.style.Stroke({
                    color: 'rgba(35,35,35,1.0)',
                    lineDash: null,
                    lineCap: 'butt',
                    lineJoin: 'miter',
                    width: 0.988
                }),

                // Isi polygon transparan 35%
                fill: new ol.style.Fill({
                    color: 'rgba(189,202,114,0.25)'
                }),

                text: createTextStyle(
                    feature, resolution, labelText, labelFont,
                    labelFill, placement, bufferColor,
                    bufferWidth, textAlign, offsetX, offsetY,
                    overflow, repeat
                )

            })];


        // ==================================
        // DEFAULT
        // ==================================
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
                    color: 'rgba(143,225,239,0.25)'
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


// ==========================================
// STYLE UTAMA BATAS WILAYAH
// ==========================================

var style_batas_wilayah_16 = function(feature, resolution) {

    // Sembunyikan polygon ketika zoom terlalu dekat
    if (resolution < 2) {
        return null;
    }

    // Ambil atribut dari GeoJSON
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

    // ==================================
    // PENGATURAN LABEL
    // ==================================

    var labelText = '';

    var labelFont =
        "13.0px 'Open Sans Condensed ExtraBold', sans-serif";

    var labelFill = '#323232';

    var bufferColor = '';

    var bufferWidth = 0;

    var textAlign = 'left';

    var offsetX = 8;

    var offsetY = 3;

    var overflow = false;

    var repeat = 0;

    var placement = 'point';

    // Tampilkan label pada rentang resolusi tertentu
    if (resolution > 2 && resolution < 9) {

        labelText = (
            value === 'default'
                ? ''
                : value
        );

    }

    // ==================================
    // KEMBALIKAN STYLE
    // ==================================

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
