import { useState, useRef, useEffect } from "react";
import { MapContainer, Marker, TileLayer, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../utils/firebase/firebase-config";
import { message, Spin, Button, Input } from "antd";
import { CloseOutlined, AimOutlined, EnvironmentOutlined } from "@ant-design/icons";
import useAuthStore from "../../store/auth-slice/auth-slice";
import styles from "./AdressButton.module.css";

const DEFAULT_COORDS = [42.819791, 73.844014];

// ---------------- ICON FIX ----------------
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// ---------------- REVERSE GEOCODE ----------------
const reverseGeocode = async ([lat, lng], setAddress) => {
  if (lat == null || lng == null) return;

  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`;

    // Используем corsproxy.io
    const response = await fetch(`https://corsproxy.io/?${encodeURIComponent(nominatimUrl)}`);
    const data = await response.json();

    const road = data.address?.road;
    const house = data.address?.house_number;
    const city = data.address?.city || data.address?.town || data.address?.village;

    const addressParts = [];
    if (road) addressParts.push(road);
    if (house) addressParts.push(`д. ${house}`);
    if (city) addressParts.push(city);

    setAddress(addressParts.join(", ") || "Адрес не определён");
  } catch (error) {
    console.error("Geocoding error:", error);
    setAddress("Ошибка определения адреса");
  }
};

// ---------------- CENTER MARKER ----------------
const CenterMarker = ({ setAddress, setCoordinates }) => {
  const map = useMap();

  useMapEvents({
    moveend: () => {
      const center = map?.getCenter?.();
      if (!center) return;

      const coords = [center.lat, center.lng];
      setCoordinates(coords);
      reverseGeocode(coords, setAddress);
    },
  });

  const center = map?.getCenter?.();
  if (!center) return null;

  return (
    <Marker
      position={[center.lat, center.lng]}
      icon={new L.Icon.Default()}
    />
  );
};

// ---------------- MAIN COMPONENT ----------------
const AddressButton = () => {
  const [showMap, setShowMap] = useState(false);
  const [coordinates, setCoordinates] = useState(DEFAULT_COORDS);
  const [address, setAddress] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddressSaved, setIsAddressSaved] = useState(false);
  const mapRef = useRef(null);
  const inputRef = useRef(null);
  const { user } = useAuthStore();
  const [messageApi, contextHolder] = message.useMessage();
  const [userLocation, setUserLocation] = useState(null);
  const [mapKey, setMapKey] = useState(0);

  // ---------------- LOAD SAVED LOCATION ----------------
  useEffect(() => {
    const loadSavedLocation = async () => {
      if (!user?.uid) {
        setIsLoading(false);
        return;
      }

      try {
        const docRef = doc(db, "users", user.uid);
        const snap = await getDoc(docRef);

        const saved = snap.data()?.location?.coordinates;
        if (saved?.lat != null && saved?.lng != null) {
          const coords = [saved.lat, saved.lng];
          setUserLocation(coords);
          setCoordinates(coords);
          setIsAddressSaved(true);
        }
      } catch (err) {
        console.error("Error loading location:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadSavedLocation();
  }, [user]);

  // ---------------- CURRENT LOCATION ----------------
  const getCurrentLocation = () => {
    if (!navigator?.geolocation) return flyToSavedOrDefault();

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = [pos.coords.latitude, pos.coords.longitude];
        setCoordinates(coords);
        mapRef.current?.flyTo(coords, 16);
        messageApi.success("Текущее местоположение определено");
      },
      () => flyToSavedOrDefault()
    );
  };

  const flyToSavedOrDefault = () => {
    const target = userLocation || DEFAULT_COORDS;
    setCoordinates(target);
    mapRef.current?.flyTo(target, 16);

    messageApi.info(
      userLocation
        ? "Используется сохранённое местоположение"
        : "Используется местоположение по умолчанию"
    );
  };

  // ---------------- SAVE ----------------
  const saveLocation = async () => {
    if (!user?.uid) return messageApi.error("Требуется авторизация");

    if (!address || address === "Адрес не определён") {
      return messageApi.warning("Пожалуйста, укажите точный адрес");
    }

    setIsSaving(true);

    try {
      await updateDoc(doc(db, "users", user.uid), {
        location: {
          address,
          coordinates: {
            lat: coordinates[0],
            lng: coordinates[1],
          },
          savedAt: new Date().toISOString(),
        },
      });

      setUserLocation(coordinates);
      setIsAddressSaved(true);
      messageApi.success("Адрес сохранён!");
      setTimeout(() => setShowMap(false), 1000);
    } catch (err) {
      console.error("Firestore error:", err);
      messageApi.error("Ошибка сохранения");
    } finally {
      setIsSaving(false);
    }
  };

  // ---------------- HANDLE MODAL OPEN ----------------
  const handleOpenMap = () => {
    setShowMap(true);
    setMapKey(k => k + 1);

    // Сброс состояния сохранения при открытии
    if (!userLocation) {
      setIsAddressSaved(false);
    }
  };

  // ---------------- HELPER ----------------
  const safeCoords = Array.isArray(coordinates) && coordinates.length === 2 && coordinates[0] != null && coordinates[1] != null ? coordinates : DEFAULT_COORDS;

  const isSaveDisabled = !address || isSaving || address === "Адрес не определён" || (userLocation && coordinates[0] === userLocation[0] && coordinates[1] === userLocation[1]);

  return (
    <div className={styles.container}>
      {contextHolder}

      <Button
        onClick={handleOpenMap}
        type="primary"
        icon={<EnvironmentOutlined />}
        className={styles.button}
        size="large"
      >
        {userLocation ? "Изменить адрес" : "Выбрать местоположение"}
      </Button>

      {showMap && (
        <div className={styles.overlay}>
          <div className={`${styles.modal} ${isSaving ? styles.modalLoading : ""}`}>
            {isSaving && (
              <div className={styles.loaderOverlay}>
                <Spin size="large" tip="Сохранение..." />
              </div>
            )}

            <div className={styles.header}>
              <div className={styles.headerContent}>
                <h3>
                  <EnvironmentOutlined style={{ marginRight: 8, color: '#fc8e34' }} />
                  Укажите адрес доставки
                </h3>
                <p>Переместите карту чтобы выбрать точное местоположение</p>
              </div>
              <Button
                onClick={() => !isSaving && setShowMap(false)}
                className={styles.closeButton}
                disabled={isSaving}
                type="text"
                icon={<CloseOutlined style={{ fontSize: 20 }} />}
              />
            </div>

            <div className={styles.searchContainer}>
              <div className={styles.inputWrapper}>
                <Input
                  ref={inputRef}
                  value={address}
                  readOnly
                  placeholder="Адрес появится здесь после выбора местоположения"
                  className={styles.input}
                  prefix={<EnvironmentOutlined style={{ color: '#999' }} />}
                  suffix={
                    address && !isSaving ? (
                      <Button
                        onClick={() => setAddress("")}
                        className={styles.clearButton}
                        type="text"
                        size="small"
                        icon={<CloseOutlined style={{ fontSize: 12 }} />}
                      />
                    ) : null
                  }
                />
              </div>

              <Button
                onClick={saveLocation}
                disabled={isSaveDisabled}
                className={styles.saveButton}
                type="primary"

                loading={isSaving}
                size="large"
              >
                {isSaving ? "Сохранение..." : isAddressSaved ? "Адрес сохранён" : "Сохранить адрес"}
              </Button>
            </div>

            <div className={styles.mapWrapper}>
              {isLoading ? (
                <div className={styles.mapLoader}>
                  <Spin tip="Загрузка карты..." />
                </div>
              ) : (
                <>
                  <MapContainer
                    key={mapKey}
                    center={safeCoords}
                    zoom={15}
                    style={{ height: "100%", width: "100%" }}
                    whenCreated={(map) => {
                      mapRef.current = map;
                      setTimeout(() => getCurrentLocation(), 200);
                    }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution="&copy; OpenStreetMap"
                    />

                    <CenterMarker
                      setAddress={setAddress}
                      setCoordinates={setCoordinates}
                    />
                  </MapContainer>

                  <Button
                    onClick={getCurrentLocation}
                    className={styles.locateButton}
                    type="primary"
                    shape="circle"
                    icon={<AimOutlined />}
                    size="large"
                    disabled={isSaving}
                  />
                </>
              )}
            </div>

            <div className={styles.footer}>
              <p className={styles.hint}>
                <strong>Совет:</strong> Переместите карту так, чтобы маркер оказался точно у вашего дома или подъезда
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressButton;