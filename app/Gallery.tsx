"use client";

import { useMemo, useState } from "react";
import galleryData from "./gallery-manifest.json";
import { OptimizedImage } from "./OptimizedImage";
import { PilingGallery, pilingCount } from "./PilingGallery";

import { PhotoViewer } from "./PhotoViewer";

const captions: Record<string,string> = {
  "Shoreline Rock Arrangement": "ترتيب الصخور على الشاطئ",
  "Mina Zayed Harbour Marine Works": "الأعمال البحرية في ميناء زايد",
  "ADNEC Demolition - Phases 1 to 4": "هدم منشآت أدنيك، المراحل 1 إلى 4",
  "Concrete Cutting and Removal": "قص الخرسانة وإزالتها",
  "KMART Demolition - Abu Dhabi": "هدم كي مارت في أبوظبي",
  "Warehouse Demolition - Abu Dhabi": "هدم مستودع في أبوظبي",
  "Saadiyat Bridge Wall Demolition": "هدم جدار جسر السعديات",
  "Mina Plaza Demolition": "هدم مينا بلازا",
  "Mina Zayed Site Preparation": "تهيئة الموقع في ميناء زايد",
  "Mina Zayed Buildings Removal": "إزالة مباني ميناء زايد",
  "Ground Clearing and Levelling": "تنظيف الأرض وتسويتها",
  "Mina Zayed Asphalt Removal": "إزالة الأسفلت في ميناء زايد",
  "National Housing Sales Centre": "المركز الوطني لمبيعات الإسكان",
  "Field Demolition Operations": "عمليات الهدم الميدانية",
  "Site Clearing Operations": "تنظيف المواقع",
  "Heavy Lifting Operations": "عمليات الرفع الثقيل",
  "Equipment and Material Handling": "مناولة المعدات والمواد",
  "Waterfront Removal Works": "أعمال الإزالة على الواجهة البحرية",
  "Marine and Waterfront Works": "الأعمال البحرية والساحلية",
  "Waste Transport and Site Clearance": "نقل النفايات وتنظيف المواقع",
  "Structural Removal Works": "إزالة المنشآت",
  "Structural Demolition Works": "هدم الهياكل الإنشائية",
  "Ground Works - Al Ain Region": "أعمال ترابية في منطقة العين",
  "Al Ain Zoo Site Works": "أعمال الموقع في حديقة الحيوانات بالعين"
};

type GalleryItem = (typeof galleryData)[number];

const filters = ["All", "Piling Work", "Demolition", "Earthworks", "Marine", "Equipment", "Transport"];
const arabicLabels: Record<string, string> = { All: "الكل", "Piling Work": "أعمال الخوازيق", Demolition: "الهدم", Earthworks: "الأعمال الترابية", Marine: "الأعمال البحرية", Equipment: "المعدات", Transport: "النقل" };

export function Gallery({ locale = "en" }: { locale?: "en" | "ar" }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const showPiling = activeFilter === "All" || activeFilter === "Piling Work";

  const visibleItems = useMemo(
    () => activeFilter === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  const arabic = locale === "ar";
  const title = (item: GalleryItem) => arabic ? captions[item.project] ?? arabicLabels[item.category] : item.project;
  const alt = (item: GalleryItem) => arabic ? title(item) + "، صورة " + item.id : item.alt;
  const move = (offset: number) => {
    if (!selected) return;
    const index = visibleItems.findIndex((item) => item.id === selected.id);
    const next = (index + offset + visibleItems.length) % visibleItems.length;
    setSelected(visibleItems[next]);
  };

  return (
    <>
      <div className="gallery-toolbar" role="group" aria-label={locale === "ar" ? "تصفية الصور" : "Filter gallery"}>
        <div className="gallery-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {locale === "ar" ? arabicLabels[filter] : filter}
            </button>
          ))}
        </div>
        <p><strong>{visibleItems.length + (showPiling ? pilingCount : 0)}</strong> {locale === "ar" ? "صورة مشروع" : "project images"}</p>
      </div>

      {visibleItems.length > 0 && <div className="gallery-grid">
        {visibleItems.map((item, index) => (
          <button
            className={`gallery-card gallery-card-${(index % 7) + 1}`}
            key={item.id}
            onClick={() => setSelected(item)}
            type="button"
            aria-label={locale === "ar" ? `فتح ${alt(item)}` : `Open ${item.alt}`}
          >
            <OptimizedImage
              src={item.src}
              alt={alt(item)}
              loading="lazy"
              widths={[360, 640, 960]}
              sizes="(max-width: 720px) 100vw, (max-width: 1180px) 50vw, 33vw"
            />
            <span className="gallery-card-shade" />
            <span className="gallery-card-copy">
              <small>{arabic ? arabicLabels[item.category] : item.category}</small>
              <strong>{title(item)}</strong>
            </span>
            <span className="gallery-open" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>}

      {showPiling && <PilingGallery locale={locale} />}

      {selected && (
        <PhotoViewer arabic={arabic} title={title(selected)} index={visibleItems.indexOf(selected)} count={visibleItems.length} move={move} close={() => setSelected(null)}>
          <OptimizedImage key={selected.id} src={selected.src} alt={alt(selected)} widths={[960, 1440, 1920]} sizes="100vw" quality={88} />
        </PhotoViewer>
      )}
    </>
  );
}
