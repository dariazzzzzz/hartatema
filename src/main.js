import './style.css';
import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import XYZ from 'ol/source/XYZ';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import { Style, Fill, Stroke, Circle as CircleStyle } from 'ol/style';
import Overlay from 'ol/Overlay';
import { fromLonLat } from 'ol/proj';

// ==========================================
// DATE GEOJSON INLINE
// ==========================================
const obiectiveData = {"type": "FeatureCollection", "name": "obiective", "crs": {"type": "name", "properties": {"name": "urn:ogc:def:crs:OGC:1.3:CRS84"}}, "features": [{"type": "Feature", "properties": {"Nume": "Cetatea Brașovului", "Descriere": "Cetate medievală construită în secolul XIV pe Dealul Straja.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.5875, 45.6402]}}, {"type": "Feature", "properties": {"Nume": "Biserica Neagră", "Descriere": "Cea mai mare biserică gotică din România, construită în sec. XIV-XV.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.592, 45.6408]}}, {"type": "Feature", "properties": {"Nume": "Poarta Schei", "Descriere": "Una dintre cele 4 porți principale ale cetății medievale Brașov.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.5868, 45.6385]}}, {"type": "Feature", "properties": {"Nume": "Bastionul Țesătorilor", "Descriere": "Bastion medieval din sec. XV, azi muzeu al civilizației urbane.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.5842, 45.639]}}, {"type": "Feature", "properties": {"Nume": "Casa Mureșenilor", "Descriere": "Casa familiei Mureșianu, importantă pentru cultura română.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.593, 45.6415]}}, {"type": "Feature", "properties": {"Nume": "Poarta Ecaterinei", "Descriere": "Poartă medievală construită în 1559, simbol al orașului.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.5855, 45.6392]}}, {"type": "Feature", "properties": {"Nume": "Turnul Alb", "Descriere": "Turn de apărare medieval din sec. XV, restaurat în 1627.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.5848, 45.6395]}}, {"type": "Feature", "properties": {"Nume": "Turnul Negru", "Descriere": "Turn medieval din sec. XV, denumit după incendiul din 1689.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.5852, 45.6398]}}, {"type": "Feature", "properties": {"Nume": "Muzeul de Istorie", "Descriere": "Muzeu găzduit într-o fostă primărie din sec. XV.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.5915, 45.641]}}, {"type": "Feature", "properties": {"Nume": "Piața Sfatului", "Descriere": "Centrul istoric al Brașovului, înconjurat de clădiri medievale.", "Imagine": "https://upload.wikimedia.org/wikipedia/commons/5/55/20140628_Bra%C5%9Fov_12.jpg"}, "geometry": {"type": "Point", "coordinates": [25.591, 45.6407]}}]};
const traseeData = {"type": "FeatureCollection", "name": "trasee", "crs": {"type": "name", "properties": {"name": "urn:ogc:def:crs:OGC:1.3:CRS84"}}, "features": [{"type": "Feature", "properties": {"Nume": "Traseu Tâmpa", "Descriere": "Traseu popular pe muntele Tâmpa, 960m altitudine.", "Imagine": "https://bloguldecalatorii.ro//wp-content/uploads/2015/02/harta-Tampa.jpg"}, "geometry": {"type": "LineString", "coordinates": [[25.598, 45.639], [25.602, 45.641], [25.606, 45.643], [25.609, 45.645], [25.611, 45.647]]}}, {"type": "Feature", "properties": {"Nume": "Traseu Postăvarul", "Descriere": "Traseu spre vârful Postăvarul, 1799m, cu vedere panoramică.", "Imagine": "https://instatravel.ro/wp-content/uploads/2021/10/partii-poiana-brasov-harta-2.jpg"}, "geometry": {"type": "LineString", "coordinates": [[25.55, 45.59], [25.555, 45.595], [25.56, 45.6], [25.565, 45.605], [25.57, 45.61]]}}, {"type": "Feature", "properties": {"Nume": "Traseu Piatra Mare", "Descriere": "Traseu spre masivul Piatra Mare, 1844m altitudine.", "Imagine": "https://www.zigzagpeharta.ro/wp-content/uploads/2022/08/IMG_8943.jpg"}, "geometry": {"type": "LineString", "coordinates": [[25.72, 45.61], [25.715, 45.615], [25.71, 45.62], [25.705, 45.625], [25.7, 45.63]]}}]};
const ariiData = {"type": "FeatureCollection", "name": "arii_protejate", "crs": {"type": "name", "properties": {"name": "urn:ogc:def:crs:OGC:1.3:CRS84"}}, "features": [{"type": "Feature", "properties": {"Nume": "Parcul Natural Bucegi", "Descriere": "Arie naturală protejată cu floră și faună alpină unică.", "Imagine": "https://www.romanian-journeys.com/assets/69467310_2937395356275662_5446800481663844352_o.jpg"}, "geometry": {"type": "Polygon", "coordinates": [[[25.4, 45.35], [25.5, 45.35], [25.5, 45.45], [25.4, 45.45], [25.4, 45.35]]]}}, {"type": "Feature", "properties": {"Nume": "Parcul Natural Postăvarul", "Descriere": "Rezervație naturală pe masivul Postăvarul, habitat pentru specii rare.", "Imagine": "https://instatravel.ro/wp-content/uploads/2021/10/partii-poiana-brasov-harta-2.jpg"}, "geometry": {"type": "Polygon", "coordinates": [[[25.53, 45.57], [25.6, 45.57], [25.6, 45.63], [25.53, 45.63], [25.53, 45.57]]]}}, {"type": "Feature", "properties": {"Nume": "Rezervația Dealul Lempeș", "Descriere": "Rezervație botanică cu specii de plante rare și endemice.", "Imagine": "https://i.ytimg.com/vi/SHfFKotc2g4/maxresdefault.jpg"}, "geometry": {"type": "Polygon", "coordinates": [[[25.58, 45.65], [25.65, 45.65], [25.65, 45.7], [25.58, 45.7], [25.58, 45.65]]]}}]};

// ==========================================
// 1. BASEMAPS
// ==========================================
const osmSource = new OSM();
const cartoSource = new XYZ({
  url: 'https://{a-c}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  attributions: '© OpenStreetMap contributors, © CARTO'
});
const basemapLayer = new TileLayer({ source: osmSource });

// ==========================================
// 2. STILURI
// ==========================================
const styleArii = new Style({
  fill: new Fill({ color: 'rgba(144, 238, 144, 0.45)' }),
  stroke: new Stroke({ color: '#228B22', width: 2 })
});
const styleTrasee = new Style({
  stroke: new Stroke({ color: '#FF8C00', width: 4 })
});
const styleObiective = new Style({
  image: new CircleStyle({
    radius: 7,
    fill: new Fill({ color: '#FFD700' }),
    stroke: new Stroke({ color: '#B8860B', width: 2 })
  })
});

// ==========================================
// 3. STRATURI VECTOR
// ==========================================
const format = new GeoJSON();

const layerArii = new VectorLayer({
  source: new VectorSource({
    features: format.readFeatures(ariiData, { featureProjection: 'EPSG:3857' })
  }),
  style: styleArii
});

const layerTrasee = new VectorLayer({
  source: new VectorSource({
    features: format.readFeatures(traseeData, { featureProjection: 'EPSG:3857' })
  }),
  style: styleTrasee
});

const layerObiective = new VectorLayer({
  source: new VectorSource({
    features: format.readFeatures(obiectiveData, { featureProjection: 'EPSG:3857' })
  }),
  style: styleObiective
});

// ==========================================
// 4. POP-UP
// ==========================================
const container = document.getElementById('popup');
const content = document.getElementById('popup-content');
const closer = document.getElementById('popup-closer');

const overlay = new Overlay({
  element: container,
  autoPan: { animation: { duration: 250 } }
});

closer.onclick = function () {
  overlay.setPosition(undefined);
  container.classList.remove('visible');
  closer.blur();
  return false;
};

// ==========================================
// 5. HARTA
// ==========================================
const map = new Map({
  target: 'map',
  layers: [basemapLayer, layerArii, layerTrasee, layerObiective],
  overlays: [overlay],
  view: new View({
    center: fromLonLat([25.5920, 45.6427]),
    zoom: 12
  })
});

// ==========================================
// 6. CLICK → POP-UP
// ==========================================
map.on('singleclick', function (evt) {
  const feature = map.forEachFeatureAtPixel(evt.pixel, f => f);
  if (feature) {
    const nume = feature.get('Nume') || 'Fără nume';
    const descriere = feature.get('Descriere') || '';
    const imagine = feature.get('Imagine');
    let html = '<h3>' + nume + '</h3>';
    if (descriere) html += '<p>' + descriere + '</p>';
    if (imagine && imagine !== 'NULL') {
      html += '<img src="' + imagine + '" alt="' + nume + '" onerror="this.style.display=none">';
    }
    content.innerHTML = html;
    overlay.setPosition(evt.coordinate);
    container.classList.add('visible');
  } else {
    overlay.setPosition(undefined);
    container.classList.remove('visible');
  }
});

map.on('pointermove', function (e) {
  const hit = map.hasFeatureAtPixel(map.getEventPixel(e.originalEvent));
  map.getTargetElement().style.cursor = hit ? 'pointer' : '';
});

// ==========================================
// 7. SCHIMBARE BASEMAP
// ==========================================
document.getElementById('basemap-select').addEventListener('change', function (e) {
  basemapLayer.setSource(e.target.value === 'osm' ? osmSource : cartoSource);
});

// ==========================================
// 8. TOGGLE STRATURI
// ==========================================
document.getElementById('chk-obiective').addEventListener('change', function () {
  layerObiective.setVisible(this.checked);
});
document.getElementById('chk-trasee').addEventListener('change', function () {
  layerTrasee.setVisible(this.checked);
});
document.getElementById('chk-arii').addEventListener('change', function () {
  layerArii.setVisible(this.checked);
});
