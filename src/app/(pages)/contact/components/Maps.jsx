"use client";

import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";

export default function Maps() {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_API_KEY || "",
  });

  return (
    <>
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
          center={{ lat: -7.2948072, lng: 112.7075162 }}
          zoom={15}
        >
          <Marker position={{ lat: -7.2948072, lng: 112.7075162 }}></Marker>
        </GoogleMap>
      ) : null}
    </>
  );
}