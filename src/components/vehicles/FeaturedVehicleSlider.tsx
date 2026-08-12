import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type { VehicleKind, VehicleModel } from "../../types";
import VehicleCard from "./VehicleCard";

export default function FeaturedVehicleSlider({
  vehicles,
  kind,
}: {
  vehicles: VehicleModel[];
  kind: VehicleKind;
}) {
  return (
    <Swiper
      className="featuredBikeSwiper"
      modules={[Autoplay, Pagination]}
      spaceBetween={24}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3800, disableOnInteraction: false }}
      breakpoints={{
        760: { slidesPerView: 2 },
        1160: { slidesPerView: 3 },
      }}
    >
      {vehicles.map((vehicle) => (
        <SwiperSlide key={vehicle.slug}>
          <VehicleCard vehicle={vehicle} kind={kind} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
