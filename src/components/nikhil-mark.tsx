export function NikhilMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 512 256"
      {...props}
    >
      <path
        fill="currentColor"
        d="
          M0 0h64v256H0V0Z
          M64 64h64v64H64V64Z
          M128 128h64v64h-64v-64Z
          M192 0h64v256h-64V0Z
          M288 0h48v256h-48V0Z
          M336 64h48v64h-48V64Z
          M384 128h32v64h-32v-64Z
          M416 64h48v64h-48V64Z
          M464 0h48v256h-48V0Z
        "
      />
    </svg>
  );
}

export function getMarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 256"><path fill="${color}" d="M0 0h64v256H0V0ZM64 64h64v64H64V64ZM128 128h64v64h-64v-64ZM192 0h64v256h-64V0ZM288 0h48v256h-48V0ZM336 64h48v64h-48V64ZM384 128h32v64h-32v-64ZM416 64h48v64h-48V64ZM464 0h48v256h-48V0Z"/></svg>`;
}
