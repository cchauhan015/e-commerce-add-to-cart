export const loadTheme = (theme) => {
    const id = "app-theme";
    let link = document.getElementById(id);

    if (!link) {
        link = document.createElement("link");
        link.id = id;
        link.rel = "stylesheet";
        document.head.appendChild(link);
    }

    link.href = `https://unpkg.com/primereact/resources/themes/${theme}/theme.css`;
};
