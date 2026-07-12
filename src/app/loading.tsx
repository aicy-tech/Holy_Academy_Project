"use client";

import React from "react";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[60vh] flex flex-col justify-center">
      {/* Premium Skeleton Elements */}
      <div className="space-y-8 animate-pulse">
        {/* Banner Section Header Skeleton */}
        <div className="max-w-md mx-auto space-y-3 text-center">
          <div className="h-3 bg-orange-100 rounded-full w-24 mx-auto"></div>
          <div className="h-8 bg-gray-100 rounded-lg w-72 mx-auto"></div>
          <div className="h-4 bg-gray-100 rounded-md w-96 mx-auto"></div>
        </div>

        {/* Skeleton Grid for Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="border border-gray-100 rounded-2xl overflow-hidden p-5 space-y-4">
              <div className="bg-gray-100 rounded-xl aspect-video w-full"></div>
              <div className="h-5 bg-gray-100 rounded-md w-3/4"></div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-100 rounded-md w-full"></div>
                <div className="h-3 bg-gray-100 rounded-md w-5/6"></div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                <div className="h-3 bg-gray-100 rounded-md w-20"></div>
                <div className="h-6 bg-orange-100 rounded-full w-24"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
