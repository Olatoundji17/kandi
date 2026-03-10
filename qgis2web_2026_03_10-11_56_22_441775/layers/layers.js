ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32631").setExtent([491399.811571, 1229734.339793, 494210.671116, 1232060.227092]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Arrondissementdekandi_1 = new ol.format.GeoJSON();
var features_Arrondissementdekandi_1 = format_Arrondissementdekandi_1.readFeatures(json_Arrondissementdekandi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_Arrondissementdekandi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Arrondissementdekandi_1.addFeatures(features_Arrondissementdekandi_1);
var lyr_Arrondissementdekandi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Arrondissementdekandi_1, 
                style: style_Arrondissementdekandi_1,
                popuplayertitle: 'Arrondissement de kandi',
                interactive: true,
                title: '<img src="styles/legend/Arrondissementdekandi_1.png" /> Arrondissement de kandi'
            });
var format_Parcelles_2 = new ol.format.GeoJSON();
var features_Parcelles_2 = format_Parcelles_2.readFeatures(json_Parcelles_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_Parcelles_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcelles_2.addFeatures(features_Parcelles_2);
var lyr_Parcelles_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcelles_2, 
                style: style_Parcelles_2,
                popuplayertitle: 'Parcelles',
                interactive: true,
                title: '<img src="styles/legend/Parcelles_2.png" /> Parcelles'
            });
var format_Surfaceeneau_3 = new ol.format.GeoJSON();
var features_Surfaceeneau_3 = format_Surfaceeneau_3.readFeatures(json_Surfaceeneau_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_Surfaceeneau_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Surfaceeneau_3.addFeatures(features_Surfaceeneau_3);
var lyr_Surfaceeneau_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Surfaceeneau_3, 
                style: style_Surfaceeneau_3,
                popuplayertitle: 'Surface en eau',
                interactive: true,
                title: '<img src="styles/legend/Surfaceeneau_3.png" /> Surface en eau'
            });
var format_Route_4 = new ol.format.GeoJSON();
var features_Route_4 = format_Route_4.readFeatures(json_Route_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_Route_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route_4.addFeatures(features_Route_4);
var lyr_Route_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route_4, 
                style: style_Route_4,
                popuplayertitle: 'Route',
                interactive: true,
    title: 'Route<br />\
    <img src="styles/legend/Route_4_0.png" /> BITUME<br />\
    <img src="styles/legend/Route_4_1.png" /> NON_REVETU<br />\
    <img src="styles/legend/Route_4_2.png" /> PAVE<br />' });
var format_Piste_5 = new ol.format.GeoJSON();
var features_Piste_5 = format_Piste_5.readFeatures(json_Piste_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_Piste_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Piste_5.addFeatures(features_Piste_5);
var lyr_Piste_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Piste_5, 
                style: style_Piste_5,
                popuplayertitle: 'Piste',
                interactive: true,
                title: '<img src="styles/legend/Piste_5.png" /> Piste'
            });
var format_infrastructuresquipements_6 = new ol.format.GeoJSON();
var features_infrastructuresquipements_6 = format_infrastructuresquipements_6.readFeatures(json_infrastructuresquipements_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_infrastructuresquipements_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_infrastructuresquipements_6.addFeatures(features_infrastructuresquipements_6);
var lyr_infrastructuresquipements_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_infrastructuresquipements_6, 
                style: style_infrastructuresquipements_6,
                popuplayertitle: 'infrastructures équipements',
                interactive: true,
                title: '<img src="styles/legend/infrastructuresquipements_6.png" /> infrastructures équipements'
            });
var format_lieudeculte_7 = new ol.format.GeoJSON();
var features_lieudeculte_7 = format_lieudeculte_7.readFeatures(json_lieudeculte_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_lieudeculte_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lieudeculte_7.addFeatures(features_lieudeculte_7);
var lyr_lieudeculte_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lieudeculte_7, 
                style: style_lieudeculte_7,
                popuplayertitle: 'lieu de culte',
                interactive: true,
                title: '<img src="styles/legend/lieudeculte_7.png" /> lieu de culte'
            });
var format_structureenseignement_8 = new ol.format.GeoJSON();
var features_structureenseignement_8 = format_structureenseignement_8.readFeatures(json_structureenseignement_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_structureenseignement_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_structureenseignement_8.addFeatures(features_structureenseignement_8);
var lyr_structureenseignement_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_structureenseignement_8, 
                style: style_structureenseignement_8,
                popuplayertitle: 'structure enseignement',
                interactive: true,
                title: '<img src="styles/legend/structureenseignement_8.png" /> structure enseignement'
            });
var format_structuresant_9 = new ol.format.GeoJSON();
var features_structuresant_9 = format_structuresant_9.readFeatures(json_structuresant_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_structuresant_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_structuresant_9.addFeatures(features_structuresant_9);
var lyr_structuresant_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_structuresant_9, 
                style: style_structuresant_9,
                popuplayertitle: 'structure santé',
                interactive: true,
                title: '<img src="styles/legend/structuresant_9.png" /> structure santé'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Arrondissementdekandi_1.setVisible(true);lyr_Parcelles_2.setVisible(true);lyr_Surfaceeneau_3.setVisible(true);lyr_Route_4.setVisible(true);lyr_Piste_5.setVisible(true);lyr_infrastructuresquipements_6.setVisible(true);lyr_lieudeculte_7.setVisible(true);lyr_structureenseignement_8.setVisible(true);lyr_structuresant_9.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Arrondissementdekandi_1,lyr_Parcelles_2,lyr_Surfaceeneau_3,lyr_Route_4,lyr_Piste_5,lyr_infrastructuresquipements_6,lyr_lieudeculte_7,lyr_structureenseignement_8,lyr_structuresant_9];
lyr_Arrondissementdekandi_1.set('fieldAliases', {'FID_arr__b': 'FID_arr__b', 'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'ID': 'ID', 'BN_NIV1': 'BN_NIV1', 'BN_NIV2': 'BN_NIV2', 'BN_NIV3': 'BN_NIV3', 'BN_NIV4': 'BN_NIV4', 'AREA_KM': 'AREA_KM', 'POP_79': 'POP_79', 'POP_92': 'POP_92', 'POP_02': 'POP_02', 'Shape_Leng': 'Shape_Leng', 'Centre': 'Centre', 'Centre_Y': 'Centre_Y', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', 'Shape_Le_3': 'Shape_Le_3', 'nom_com': 'nom_com', 'population': 'population', 'code_com': 'code_com', 'source': 'source', 'OBJECTID_2': 'OBJECTID_2', 'Shape_Le_4': 'Shape_Le_4', });
lyr_Parcelles_2.set('fieldAliases', {'id_Pcl_RFU': 'id_Pcl_RFU', 'id_Pcl_lot': 'id_Pcl_lot', 'id_lotisse': 'id_lotisse', 'Superficie': 'Superficie', });
lyr_Surfaceeneau_3.set('fieldAliases', {'Nom_SE': 'Nom_SE', 'Nom_50K': 'Nom_50K', 'Nom_200K': 'Nom_200K', 'Nom_ENQ': 'Nom_ENQ', 'Autre_Nom': 'Autre_Nom', 'Regime': 'Regime', 'Type': 'Type', 'Source': 'Source', 'Nom_600K': 'Nom_600K', 'Nom_PROP': 'Nom_PROP', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Route_4.set('fieldAliases', {'Num_ROUTE': 'Num_ROUTE', 'Type': 'Type', 'Cl_Admin': 'Cl_Admin', 'Revetement': 'Revetement', 'Praticab': 'Praticab', 'Chaussee_S': 'Chaussee_S', 'Voie_local': 'Voie_local', 'Etat': 'Etat', 'Date': 'Date', 'Franchisst': 'Franchisst', 'Ech_Carto': 'Ech_Carto', 'Source': 'Source', 'Commentair': 'Commentair', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Piste_5.set('fieldAliases', {'Type': 'Type', 'Praticab': 'Praticab', 'Ech_Carto': 'Ech_Carto', 'Source': 'Source', 'Commentair': 'Commentair', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_infrastructuresquipements_6.set('fieldAliases', {'Type': 'Type', 'Source': 'Source', 'Nom_EQ': 'Nom_EQ', 'Remarque': 'Remarque', });
lyr_lieudeculte_7.set('fieldAliases', {'Type': 'Type', 'Source': 'Source', 'Nom_LC': 'Nom_LC', 'Remarque': 'Remarque', });
lyr_structureenseignement_8.set('fieldAliases', {'Type': 'Type', 'Nature': 'Nature', 'Source': 'Source', 'Nom_ENS': 'Nom_ENS', 'Remarque': 'Remarque', });
lyr_structuresant_9.set('fieldAliases', {'Type': 'Type', 'Nature': 'Nature', 'Source': 'Source', 'Nom_SAN': 'Nom_SAN', 'Remarque': 'Remarque', });
lyr_Arrondissementdekandi_1.set('fieldImages', {'FID_arr__b': '', 'OBJECTID_1': '', 'OBJECTID': '', 'ID': '', 'BN_NIV1': '', 'BN_NIV2': '', 'BN_NIV3': '', 'BN_NIV4': '', 'AREA_KM': '', 'POP_79': '', 'POP_92': '', 'POP_02': '', 'Shape_Leng': '', 'Centre': '', 'Centre_Y': '', 'Shape_Le_1': '', 'Shape_Le_2': '', 'Shape_Area': '', 'Shape_Le_3': '', 'nom_com': '', 'population': '', 'code_com': '', 'source': '', 'OBJECTID_2': '', 'Shape_Le_4': '', });
lyr_Parcelles_2.set('fieldImages', {'id_Pcl_RFU': '', 'id_Pcl_lot': '', 'id_lotisse': '', 'Superficie': '', });
lyr_Surfaceeneau_3.set('fieldImages', {'Nom_SE': 'TextEdit', 'Nom_50K': 'TextEdit', 'Nom_200K': 'TextEdit', 'Nom_ENQ': 'TextEdit', 'Autre_Nom': 'TextEdit', 'Regime': 'TextEdit', 'Type': 'TextEdit', 'Source': 'TextEdit', 'Nom_600K': 'TextEdit', 'Nom_PROP': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Route_4.set('fieldImages', {'Num_ROUTE': '', 'Type': '', 'Cl_Admin': '', 'Revetement': '', 'Praticab': '', 'Chaussee_S': '', 'Voie_local': '', 'Etat': '', 'Date': '', 'Franchisst': '', 'Ech_Carto': '', 'Source': '', 'Commentair': '', 'SHAPE_Leng': '', });
lyr_Piste_5.set('fieldImages', {'Type': '', 'Praticab': '', 'Ech_Carto': '', 'Source': '', 'Commentair': '', 'SHAPE_Leng': '', });
lyr_infrastructuresquipements_6.set('fieldImages', {'Type': 'TextEdit', 'Source': 'TextEdit', 'Nom_EQ': 'TextEdit', 'Remarque': 'TextEdit', });
lyr_lieudeculte_7.set('fieldImages', {'Type': 'TextEdit', 'Source': 'TextEdit', 'Nom_LC': 'TextEdit', 'Remarque': 'TextEdit', });
lyr_structureenseignement_8.set('fieldImages', {'Type': 'TextEdit', 'Nature': 'TextEdit', 'Source': 'TextEdit', 'Nom_ENS': 'TextEdit', 'Remarque': 'TextEdit', });
lyr_structuresant_9.set('fieldImages', {'Type': 'TextEdit', 'Nature': 'TextEdit', 'Source': 'TextEdit', 'Nom_SAN': 'TextEdit', 'Remarque': 'TextEdit', });
lyr_Arrondissementdekandi_1.set('fieldLabels', {'FID_arr__b': 'no label', 'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'ID': 'no label', 'BN_NIV1': 'no label', 'BN_NIV2': 'no label', 'BN_NIV3': 'no label', 'BN_NIV4': 'header label - always visible', 'AREA_KM': 'no label', 'POP_79': 'no label', 'POP_92': 'no label', 'POP_02': 'no label', 'Shape_Leng': 'no label', 'Centre': 'no label', 'Centre_Y': 'no label', 'Shape_Le_1': 'no label', 'Shape_Le_2': 'no label', 'Shape_Area': 'no label', 'Shape_Le_3': 'no label', 'nom_com': 'no label', 'population': 'no label', 'code_com': 'no label', 'source': 'no label', 'OBJECTID_2': 'no label', 'Shape_Le_4': 'no label', });
lyr_Parcelles_2.set('fieldLabels', {'id_Pcl_RFU': 'header label - always visible', 'id_Pcl_lot': 'header label - always visible', 'id_lotisse': 'header label - always visible', 'Superficie': 'header label - always visible', });
lyr_Surfaceeneau_3.set('fieldLabels', {'Nom_SE': 'header label - always visible', 'Nom_50K': 'no label', 'Nom_200K': 'no label', 'Nom_ENQ': 'no label', 'Autre_Nom': 'no label', 'Regime': 'no label', 'Type': 'no label', 'Source': 'no label', 'Nom_600K': 'no label', 'Nom_PROP': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Route_4.set('fieldLabels', {'Num_ROUTE': 'no label', 'Type': 'no label', 'Cl_Admin': 'no label', 'Revetement': 'header label - always visible', 'Praticab': 'no label', 'Chaussee_S': 'no label', 'Voie_local': 'no label', 'Etat': 'no label', 'Date': 'no label', 'Franchisst': 'no label', 'Ech_Carto': 'no label', 'Source': 'no label', 'Commentair': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Piste_5.set('fieldLabels', {'Type': 'header label - always visible', 'Praticab': 'no label', 'Ech_Carto': 'no label', 'Source': 'no label', 'Commentair': 'no label', 'SHAPE_Leng': 'no label', });
lyr_infrastructuresquipements_6.set('fieldLabels', {'Type': 'header label - always visible', 'Source': 'no label', 'Nom_EQ': 'no label', 'Remarque': 'no label', });
lyr_lieudeculte_7.set('fieldLabels', {'Type': 'header label - always visible', 'Source': 'no label', 'Nom_LC': 'no label', 'Remarque': 'no label', });
lyr_structureenseignement_8.set('fieldLabels', {'Type': 'no label', 'Nature': 'no label', 'Source': 'no label', 'Nom_ENS': 'header label - always visible', 'Remarque': 'no label', });
lyr_structuresant_9.set('fieldLabels', {'Type': 'no label', 'Nature': 'no label', 'Source': 'no label', 'Nom_SAN': 'header label - always visible', 'Remarque': 'no label', });
lyr_structuresant_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});