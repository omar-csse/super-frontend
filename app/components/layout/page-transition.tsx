interface PageTransitionProps {
  children: React.ReactNode;
}

//
//

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <div className="animate-[pageEnter_280ms_ease-out]">
      {children}
    </div>
  );
}