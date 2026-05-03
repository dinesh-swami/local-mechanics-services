"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IndianRupee, MapPin, Star } from "lucide-react";
import { PopupCard } from "./PopupCard";
import { useState } from "react";
import type { servicesResponse } from "@/types/services";

type ServiceCard = servicesResponse["data"]["services"][number] & {
  rating?: number;
  reviews?: unknown[];
};

export default function Cards({ service }: { service: ServiceCard }) {
  const [popupOpen, setPopupOpen] = useState<boolean>(false);
  const ratingArr = Array.from({ length: Math.round(service.rating ?? 0) }, (_, i) => i);

  return (
    <div className="w-full">
      {popupOpen && <PopupCard open={popupOpen} setOpen={setPopupOpen} service={service} />}

      <Card className="mx-auto flex h-full w-full max-w-sm flex-col overflow-hidden border-white/80 bg-white/95 shadow-xl shadow-slate-200/70 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-100/70">
        <CardHeader className="space-y-4 bg-gradient-to-br from-slate-50 via-white to-cyan-50/70">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700">
                {service?.category?.name || "Featured service"}
              </p>
              <CardTitle className="mt-2 text-2xl text-slate-950">{service.name}</CardTitle>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Available
            </span>
          </div>
          <CardDescription className="line-clamp-3 text-sm leading-6 text-slate-600">
            {service.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <MapPin className="size-4" />
              {service.location.city}, {service.location.state}
            </span>

            <span className="flex items-center gap-1 text-sm font-medium text-slate-700">
              {ratingArr.map((_, idx) => (
                <Star key={idx} className="size-4 fill-amber-500 text-amber-500" />
              ))}
              <span className="text-slate-500">({service.reviews?.length || 0})</span>
            </span>
          </div>

          <div className="mt-8 flex items-end justify-between gap-4 rounded-2xl bg-slate-50 p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Base Price
              </p>
              <span className="mt-2 flex items-center text-2xl font-bold text-slate-950">
                <IndianRupee className="size-4" />
                {service.price}
              </span>
            </div>
            <p className="text-right text-xs leading-5 text-slate-500">
              Trusted provider
              <br />
              Easy booking flow
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button
            onClick={() => setPopupOpen(true)}
            size="sm"
            className="w-full cursor-pointer rounded-xl bg-slate-950 py-5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            View details and book
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
