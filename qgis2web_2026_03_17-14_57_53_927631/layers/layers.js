var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__route_1 = new ol.format.GeoJSON();
var features__route_1 = format__route_1.readFeatures(json__route_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__route_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__route_1.addFeatures(features__route_1);
var lyr__route_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__route_1, 
                style: style__route_1,
                popuplayertitle: 'дороги_линии — route',
                interactive: true,
                title: '<img src="styles/legend/_route_1.png" /> дороги_линии — route'
            });
var format_building_house_2 = new ol.format.GeoJSON();
var features_building_house_2 = format_building_house_2.readFeatures(json_building_house_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_house_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_house_2.addFeatures(features_building_house_2);
var lyr_building_house_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_house_2, 
                style: style_building_house_2,
                popuplayertitle: 'здания — building_house',
                interactive: true,
                title: '<img src="styles/legend/building_house_2.png" /> здания — building_house'
            });

lyr_OSMStandard_0.setVisible(true);lyr__route_1.setVisible(true);lyr_building_house_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr__route_1,lyr_building_house_2];
lyr__route_1.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'route': 'route', 'roundtrip': 'roundtrip', 'reg_name': 'reg_name', 'colour': 'colour', 'ascent': 'ascent', 'alt_name:be': 'alt_name:be', 'alt_name': 'alt_name', 'service': 'service', 'network:wikipedia': 'network:wikipedia', 'network:wikidata': 'network:wikidata', 'network:ru': 'network:ru', 'network:en': 'network:en', 'network:be': 'network:be', 'alt_name:ru': 'alt_name:ru', 'via': 'via', 'name:ca': 'name:ca', 'historic': 'historic', 'alt_name:ca': 'alt_name:ca', 'name:uk': 'name:uk', 'name:sk': 'name:sk', 'name:nl': 'name:nl', 'name:lv': 'name:lv', 'name:lt': 'name:lt', 'name:hu': 'name:hu', 'name:fr': 'name:fr', 'name:en': 'name:en', 'name:de': 'name:de', 'e-road:class': 'e-road:class', 'description:fr': 'description:fr', 'description': 'description', 'operator': 'operator', 'to': 'to', 'public_transport:version': 'public_transport:version', 'from': 'from', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'type': 'type', 'source:ref': 'source:ref', 'ref': 'ref', 'official_ref': 'official_ref', 'network': 'network', 'name:ru': 'name:ru', 'name:pl': 'name:pl', 'name:be': 'name:be', 'name': 'name', 'int_name': 'int_name', 'distance': 'distance', });
lyr_building_house_2.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'website': 'website', 'tourism': 'tourism', 'phone': 'phone', 'nohousenumber': 'nohousenumber', 'abandoned': 'abandoned', 'addr:subdistrict': 'addr:subdistrict', 'addr:housename': 'addr:housename', 'roof:levels': 'roof:levels', 'addr:postcode': 'addr:postcode', 'religion': 'religion', 'name:ru': 'name:ru', 'name:be': 'name:be', 'name': 'name', 'level': 'level', 'description': 'description', 'denomination': 'denomination', 'amenity': 'amenity', 'architect': 'architect', 'addr:place': 'addr:place', 'roof:shape': 'roof:shape', 'height': 'height', 'building:levels': 'building:levels', 'addr:city': 'addr:city', 'type': 'type', 'addr:street': 'addr:street', 'addr:housenumber': 'addr:housenumber', });
lyr__route_1.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'route': 'TextEdit', 'roundtrip': 'TextEdit', 'reg_name': 'TextEdit', 'colour': 'TextEdit', 'ascent': 'TextEdit', 'alt_name:be': 'TextEdit', 'alt_name': 'TextEdit', 'service': 'TextEdit', 'network:wikipedia': 'TextEdit', 'network:wikidata': 'TextEdit', 'network:ru': 'TextEdit', 'network:en': 'TextEdit', 'network:be': 'TextEdit', 'alt_name:ru': 'TextEdit', 'via': 'TextEdit', 'name:ca': 'TextEdit', 'historic': 'TextEdit', 'alt_name:ca': 'TextEdit', 'name:uk': 'TextEdit', 'name:sk': 'TextEdit', 'name:nl': 'TextEdit', 'name:lv': 'TextEdit', 'name:lt': 'TextEdit', 'name:hu': 'TextEdit', 'name:fr': 'TextEdit', 'name:en': 'TextEdit', 'name:de': 'TextEdit', 'e-road:class': 'TextEdit', 'description:fr': 'TextEdit', 'description': 'TextEdit', 'operator': 'TextEdit', 'to': 'TextEdit', 'public_transport:version': 'TextEdit', 'from': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'type': 'TextEdit', 'source:ref': 'TextEdit', 'ref': 'TextEdit', 'official_ref': 'TextEdit', 'network': 'TextEdit', 'name:ru': 'TextEdit', 'name:pl': 'TextEdit', 'name:be': 'TextEdit', 'name': 'TextEdit', 'int_name': 'TextEdit', 'distance': 'TextEdit', });
lyr_building_house_2.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'website': '', 'tourism': '', 'phone': '', 'nohousenumber': '', 'abandoned': '', 'addr:subdistrict': '', 'addr:housename': '', 'roof:levels': '', 'addr:postcode': '', 'religion': '', 'name:ru': '', 'name:be': '', 'name': '', 'level': '', 'description': '', 'denomination': '', 'amenity': '', 'architect': '', 'addr:place': '', 'roof:shape': '', 'height': '', 'building:levels': '', 'addr:city': '', 'type': '', 'addr:street': '', 'addr:housenumber': '', });
lyr__route_1.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'route': 'no label', 'roundtrip': 'no label', 'reg_name': 'no label', 'colour': 'no label', 'ascent': 'no label', 'alt_name:be': 'no label', 'alt_name': 'no label', 'service': 'no label', 'network:wikipedia': 'no label', 'network:wikidata': 'no label', 'network:ru': 'no label', 'network:en': 'no label', 'network:be': 'no label', 'alt_name:ru': 'no label', 'via': 'header label - always visible', 'name:ca': 'no label', 'historic': 'no label', 'alt_name:ca': 'no label', 'name:uk': 'no label', 'name:sk': 'no label', 'name:nl': 'no label', 'name:lv': 'no label', 'name:lt': 'no label', 'name:hu': 'no label', 'name:fr': 'no label', 'name:en': 'no label', 'name:de': 'no label', 'e-road:class': 'no label', 'description:fr': 'no label', 'description': 'no label', 'operator': 'no label', 'to': 'no label', 'public_transport:version': 'no label', 'from': 'no label', 'wikipedia': 'no label', 'wikidata': 'no label', 'type': 'no label', 'source:ref': 'no label', 'ref': 'no label', 'official_ref': 'no label', 'network': 'no label', 'name:ru': 'no label', 'name:pl': 'no label', 'name:be': 'no label', 'name': 'no label', 'int_name': 'no label', 'distance': 'no label', });
lyr_building_house_2.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'website': 'no label', 'tourism': 'no label', 'phone': 'no label', 'nohousenumber': 'no label', 'abandoned': 'no label', 'addr:subdistrict': 'no label', 'addr:housename': 'no label', 'roof:levels': 'no label', 'addr:postcode': 'no label', 'religion': 'no label', 'name:ru': 'no label', 'name:be': 'no label', 'name': 'no label', 'level': 'no label', 'description': 'no label', 'denomination': 'no label', 'amenity': 'no label', 'architect': 'no label', 'addr:place': 'no label', 'roof:shape': 'no label', 'height': 'no label', 'building:levels': 'no label', 'addr:city': 'no label', 'type': 'no label', 'addr:street': 'no label', 'addr:housenumber': 'no label', });
lyr_building_house_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});