export function NikhilWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 880 160"
      fill="none"
      {...props}
    >
      {/* N */}
      <path
        fill="currentColor"
        d="M20 20h24v120H20V20Zm24 24h24v24H44V44Zm24 24h24v24H68V68Zm24-48h24v120H92V20Z"
      />
      {/* I */}
      <path
        fill="currentColor"
        d="M156 20h96v24h-96V20Zm36 24h24v72h-24V44Zm-36 72h96v24h-96v-24Z"
      />
      {/* K */}
      <path
        fill="currentColor"
        d="M292 20h24v120h-24V20Zm24 48h24v24h-24V68Zm24-24h24v24h-24V44Zm24-24h24v24h-24V20Zm-24 72h24v24h-24V92Zm24 24h24v24h-24v-24Z"
      />
      {/* H */}
      <path
        fill="currentColor"
        d="M428 20h24v120h-24V20Zm24 48h48v24h-48V68Zm48-48h24v120h-24V20Z"
      />
      {/* I */}
      <path
        fill="currentColor"
        d="M564 20h96v24h-96V20Zm36 24h24v72h-24V44Zm-36 72h96v24h-96v-24Z"
      />
      {/* L */}
      <path
        fill="currentColor"
        d="M700 20h24v96h72v24H700V20Z"
      />
    </svg>
  );
}

export function getWordmarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 160" fill="none"><path fill="${color}" d="M20 20h24v120H20V20Zm24 24h24v24H44V44Zm24 24h24v24H68V68Zm24-48h24v120H92V20ZM156 20h96v24h-96V20Zm36 24h24v72h-24V44Zm-36 72h96v24h-96v-24ZM292 20h24v120h-24V20Zm24 48h24v24h-24V68Zm24-24h24v24h-24V44Zm24-24h24v24h-24V20Zm-24 72h24v24h-24V92Zm24 24h24v24h-24v-24ZM428 20h24v120h-24V20Zm24 48h48v24h-48V68Zm48-48h24v120h-24V20ZM564 20h96v24h-96V20Zm36 24h24v72h-24V44Zm-36 72h96v24h-96v-24ZM700 20h24v96h72v24H700V20Z"/></svg>`;
}
