import { useEffect } from "react"

export function useOutsideClick(ref: any, callback: (state: boolean) => void) {
  useEffect(() => {
      function handleClickOutside(event: Event) {
          if (ref.current && !ref.current.contains(event.target)) {
            callback(false);
          }
      }

      document.addEventListener("mousedown", handleClickOutside);

      return () => {
          document.removeEventListener("mousedown", handleClickOutside);
      };
  }, [ref]);
}
