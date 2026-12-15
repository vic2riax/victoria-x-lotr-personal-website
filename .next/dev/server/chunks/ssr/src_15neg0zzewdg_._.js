module.exports=["[project]/src/components/map/WorldMap.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>WorldMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mapLabels$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/mapLabels.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/map/WorldMap.module.css [app-ssr] (css module)");
"use client";
;
;
;
;
;
;
function WorldMap({ previews = {} }) {
    const [hasMounted, setHasMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [titleWritten, setTitleWritten] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mapLoaded, setMapLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mapShown, setMapShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setHasMounted(true);
    }, []);
    const startReveal = titleWritten && mapLoaded;
    let mapLayerClass = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].mapLayer;
    if (mapShown) {
        mapLayerClass += " " + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].ready;
    } else if (startReveal) {
        mapLayerClass += " " + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].materialize;
    }
    function handleRevealEnd(event) {
        if (event.target === event.currentTarget) {
            setMapShown(true);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].stage,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].map,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: "/images/map/destination.png",
                    alt: "Choose your destination...",
                    className: hasMounted ? `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].title} ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].writing}` : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].title,
                    onAnimationEnd: ()=>setTitleWritten(true)
                }, void 0, false, {
                    fileName: "[project]/src/components/map/WorldMap.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: mapLayerClass,
                    onAnimationEnd: handleRevealEnd,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: "/images/map/lotrmap.png",
                            alt: "Map of Victoria's world",
                            fill: true,
                            sizes: "100vw",
                            preload: true,
                            onLoad: ()=>setMapLoaded(true)
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/WorldMap.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/images/map/dotted-trail.png",
                            alt: "",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].trail
                        }, void 0, false, {
                            fileName: "[project]/src/components/map/WorldMap.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mapLabels$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mapLabels"].map((label)=>{
                            const thumbnails = previews[label.id];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: label.href,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].label,
                                style: {
                                    top: `${label.top}%`,
                                    left: `${label.left}%`,
                                    width: `${label.width}%`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: label.src,
                                        alt: label.alt,
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].labelImage
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/map/WorldMap.tsx",
                                        lineNumber: 75,
                                        columnNumber: 17
                                    }, this),
                                    thumbnails && thumbnails.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].preview,
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: label.src,
                                                alt: "",
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].previewHeading
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/map/WorldMap.tsx",
                                                lineNumber: 79,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].previewGrid,
                                                children: thumbnails.map((src)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$map$2f$WorldMap$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].previewThumb,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                            src: src,
                                                            alt: "",
                                                            fill: true,
                                                            sizes: "80px"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/map/WorldMap.tsx",
                                                            lineNumber: 83,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, src, false, {
                                                        fileName: "[project]/src/components/map/WorldMap.tsx",
                                                        lineNumber: 82,
                                                        columnNumber: 25
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/map/WorldMap.tsx",
                                                lineNumber: 80,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/map/WorldMap.tsx",
                                        lineNumber: 78,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, label.id, true, {
                                fileName: "[project]/src/components/map/WorldMap.tsx",
                                lineNumber: 65,
                                columnNumber: 15
                            }, this);
                        })
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/map/WorldMap.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/map/WorldMap.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/map/WorldMap.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
}),"[project]/src/data/mapLabels.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mapLabels",
    ()=>mapLabels
]);
const mapLabels = [
    {
        id: "victoria",
        href: "/about",
        src: "/images/map/victoria.png",
        alt: "Victoria Xie",
        top: 69,
        left: 11,
        width: 12.31
    },
    {
        id: "map-about",
        href: "/about",
        src: "/images/map/mapabout.png",
        alt: "A map about me...",
        top: 73.2,
        left: 12.93,
        width: 8.42
    },
    {
        id: "coded",
        href: "/coded",
        src: "/images/map/coded.png",
        alt: "Coded",
        top: 43,
        left: 9.5,
        width: 13.86
    },
    {
        id: "read",
        href: "/read",
        src: "/images/map/read.png",
        alt: "Read",
        top: 34.5,
        left: 37.5,
        width: 10.81
    },
    {
        id: "wrote",
        href: "/wrote",
        src: "/images/map/wrote.png",
        alt: "Wrote",
        top: 28.5,
        left: 71,
        width: 14.1
    },
    {
        id: "ate",
        href: "/ate",
        src: "/images/map/ate.png",
        alt: "Ate",
        top: 61,
        left: 76,
        width: 8.3
    }
];
}),"[project]/src/components/map/WorldMap.module.css [app-ssr] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "label": "WorldMap-module__TTFdmG__label",
  "labelImage": "WorldMap-module__TTFdmG__labelImage",
  "map": "WorldMap-module__TTFdmG__map",
  "mapLayer": "WorldMap-module__TTFdmG__mapLayer",
  "materialize": "WorldMap-module__TTFdmG__materialize",
  "preview": "WorldMap-module__TTFdmG__preview",
  "previewGrid": "WorldMap-module__TTFdmG__previewGrid",
  "previewHeading": "WorldMap-module__TTFdmG__previewHeading",
  "previewThumb": "WorldMap-module__TTFdmG__previewThumb",
  "ready": "WorldMap-module__TTFdmG__ready",
  "stage": "WorldMap-module__TTFdmG__stage",
  "title": "WorldMap-module__TTFdmG__title",
  "trail": "WorldMap-module__TTFdmG__trail",
  "write": "WorldMap-module__TTFdmG__write",
  "writing": "WorldMap-module__TTFdmG__writing",
});
})];

//# sourceMappingURL=src_15neg0zzewdg_._.js.map