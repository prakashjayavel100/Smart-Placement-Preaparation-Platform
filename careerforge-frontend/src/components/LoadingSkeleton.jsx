import React from 'react'

/** Reusable skeleton placeholder */
export function SkeletonBox({ w = '100%', h = 20, radius = 6, style = {} }) {
  return (
    <div
      className="skeleton"
      style={{ width: w, height: h, borderRadius: radius, ...style }}
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="card" style={{ display:'flex', flexDirection:'column', gap:12 }}>
      <SkeletonBox h={18} w="60%" />
      <SkeletonBox h={32} w="40%" />
      <SkeletonBox h={8}  radius={999} />
      <SkeletonBox h={14} w="70%" />
    </div>
  )
}

export function SkeletonDashboard() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
      <SkeletonBox h={36} w="40%" />
      <div className="grid-4">
        {[...Array(4)].map((_,i) => <SkeletonCard key={i} />)}
      </div>
      <div className="grid-2">
        <SkeletonBox h={260} radius={16} />
        <SkeletonBox h={260} radius={16} />
      </div>
    </div>
  )
}
