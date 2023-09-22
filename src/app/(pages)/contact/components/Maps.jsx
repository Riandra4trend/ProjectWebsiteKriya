"use client";

import Link from "next/link";

import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";
import { redirect } from "next/navigation";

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
          <Marker
            position={{ lat: -7.2948072, lng: 112.7075162 }}
            onClick={() =>
              (window.location.href =
                "https://www.google.com/maps/place/Villa+Bukit+Mas+CLUSTER+PARIS/@-7.2948019,112.7049359,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd7fdebfedde3a3:0x872bf7f0b5ad6d6d!8m2!3d-7.2948072!4d112.7075162!16s%2Fg%2F11pc4xm5x7?entry=ttu")
            }
          ></Marker>
        </GoogleMap>
      ) : null}
    </>
  );
}
