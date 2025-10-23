// src/app/swagger/page.tsx
'use client';

import { useEffect } from 'react';

export default function SwaggerPage() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js';
    script.onload = () => {
      // @ts-expect-error: SwaggerUIBundle is not typed on window object
      window.SwaggerUIBundle({
        url: '/swagger.json',
        dom_id: '#swagger-ui',
      });
    };
    document.head.appendChild(script);
  }, []);

  return (
    <div>
      <link
        rel="stylesheet"
        href="https://unpkg.com/swagger-ui-dist/swagger-ui.css"
      />
      <div id="swagger-ui" />
    </div>
  );
}