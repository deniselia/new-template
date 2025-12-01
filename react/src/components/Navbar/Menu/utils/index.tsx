// export function getArrayDepth(value: Array<any>) {
//   let i = 1;
//   const getDeph = (value: Array<any>) => {
//     return value.forEach((item) => {
//       if (Array.isArray(item.submenus) && item.submenus.length > 0) {
//         i++;
//         getDeph(item.submenus);
//         return false;
//       }
//       return true;
//     });
//   };

//   getDeph(value);

//   return i;
// }

// export function factoryMenuWithArrayDepth(deph: number) {
//   let obj = {};
//   for (let i = 0; i < deph; i++) {
//     if (i === 0) {
//       //@ts-ignore
//       obj[`${i}`] = "main";
//     } else {
//       //@ts-ignore
//       obj[`${i}`] = "submenu-" + i;
//     }
//   }

//   return obj;
// }

export function formatMenuRootCategory(name: string) {
  return name.split("/")[1].replace("-", " ").replace("-", " ");
}
export function mapedMenus(menus: any) {
  let obj: { [key: string]: { values: { link: string; title: string }[] } } =
    {};
  menus.forEach((item: { link: string; title: string; submenus: any[] }) => {
    if (!item.submenus) {
      const index = formatMenuRootCategory(item.link);
      obj[index]
        ? obj[index].values.push(item)
        : (() => {
            obj[index] = {
              values: []
            };
            obj[index].values.push(item);
          })();
    }
  });
  return obj;
}
