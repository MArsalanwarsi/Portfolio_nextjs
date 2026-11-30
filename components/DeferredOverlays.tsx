"use client";

import dynamic from "next/dynamic";

const ContextNavigation = dynamic(() => import("./ContextNavigation"), {
  ssr: false,
});
const PageScrollMotion = dynamic(() => import("./PageScrollMotion"), {
  ssr: false,
});
const ResumePasswordModal = dynamic(() => import("./ResumePasswordModal"), {
  ssr: false,
});

export function DeferredShellFeatures() {
  return (
    <>
      <PageScrollMotion />
      <ContextNavigation />
    </>
  );
}

export function DeferredResumeModal() {
  return <ResumePasswordModal />;
}
