
var size = 0;
var placement = 'point';

// ==========================================
// FUNGSI KATEGORI WARNA RT
// ==========================================

function categories_RT_0(
    feature, value, size, resolution, labelText,
    labelFont, labelFill, bufferColor, bufferWidth,
    placement, textAlign, offsetX, offsetY, overflow, repeat
) {

    var colors = {
        '1': 'rgba(123,204,224,1.0)',
        '2': 'rgba(74,15,211,1.0)',
        '3': 'rgba(51,160,44,1.0)',
        '4': 'rgba(223,40,153,1.0)',
        '5': 'rgba(43,205,148,1.0)',
        '6': 'rgba(225,227,102,1.0)',
        '7': 'rgba(218,172,128,1.0)',
        '8': 'rgba(100,219,112,1.0)',
        '9': 'rgba(75,114,233,1.0)',
        '10': 'rgba(229,137,143,1.0)',
        'default': 'rgba(185,80,204,1.0)'
    };

    var valueStr = (
        value !== null && value !== undefined
    ) ? String(value) : 'default';

    var fillColor = colors[valueStr] || colors['default'];

    return [
        new ol.style.Style({

            stroke: new ol.style.Stroke({
                color: 'rgba(35,35,35,1.0)',
                lineDash: null,
                lineCap: 'butt',
                lineJoin: 'miter',
                width: 0.988
            }),

            fill: new ol.style.Fill({
                color: fillColor
            }),

            text: createTextStyle(
                feature,
                resolution,
                labelText,
                labelFont,
                labelFill,
                placement,
                bufferColor,
                bufferWidth,
                textAlign,
                offsetX,
                offsetY,
                overflow,
                repeat
            )

        })
    ];
}


// ==========================================
// FUNGSI MEMBACA ATRIBUT FEATURE
// ==========================================

function getRTAttribute(feature, candidateNames) {

    var properties = feature.getProperties();

    var keys = Object.keys(properties);

    for (var i = 0; i < candidateNames.length; i++) {

        var candidate = candidateNames[i];

        // Coba nama field yang persis sama
        if (
            Object.prototype.hasOwnProperty.call(
                properties, candidate
            ) &&
            properties[candidate] !== null &&
            properties[candidate] !== undefined &&
            properties[candidate] !== ''
        ) {
            return properties[candidate];
        }

        // Coba pencarian tanpa membedakan huruf besar/kecil
        for (var j = 0; j < keys.length; j++) {

            if (
                keys[j].trim().toLowerCase() ===
                candidate.toLowerCase()
            ) {

                var result = properties[keys[j]];

                if (
                    result !== null &&
                    result !== undefined &&
                    result !== ''
                ) {
                    return result;
                }
            }
        }
    }

    return null;
}


// ==========================================
// STYLE UTAMA LAYER RT
// ==========================================

var style_RT_0 = function(feature, resolution) {

    // Ambil nomor RT
    var rtValue = getRTAttribute(
        feature,
        ['id']
    );

    // Ambil nomor RW
    var rwValue = getRTAttribute(
        feature,
        ['RW', 'rw', 'Rw']
    );

    // Jika atribut RW tidak ditemukan,
    // coba mengambil nomor RW dari field label
    if (rwValue === null) {

        var labelValue = getRTAttribute(
            feature,
            ['label', 'Label']
        );

        if (
            labelValue !== null &&
            typeof labelValue === 'string'
        ) {

            var match = labelValue.match(
                /RW\s*0*(\d+)/i
            );

            if (match) {
                rwValue = match[1];
            }
        }
    }

    // ======================================
    // FORMAT LABEL
    // ======================================

    var labelText = '';

    if (rtValue !== null) {

        var nomorRT = String(rtValue).padStart(2, '0');

        if (rwValue !== null) {

            var nomorRW = String(rwValue).padStart(2, '0');

            labelText =
                'RT ' + nomorRT +
                '\nRW ' + nomorRW;

        } else {

            // Hindari tulisan undefined
            labelText = 'RT ' + nomorRT;

        }
    }

    // ======================================
    // PENGATURAN TAMPILAN LABEL
    // ======================================

    var labelFont =
        "13.0px 'Open Sans ExtraBold', sans-serif";

    var labelFill = '#323232';

    var bufferColor = '#fafafa';

    var bufferWidth = 3.0;

    var textAlign = 'left';

    var offsetX = 8;

    var offsetY = 3;

    var overflow = false;

    var repeat = 0;

    var placement = 'point';

    // ======================================
    // AMBIL STYLE WARNA RT
    // ======================================

    var style = categories_RT_0(
        feature,
        rtValue,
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
