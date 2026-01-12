import { Card } from "./components/Card";

const imgBase64 =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACoCAMAAABt9SM9AAAA0lBMVEX/AP4B//8CAf////8A/wH/AQP+/wEAAAAA//0H/fj7/wAC/v8B/WmL+Xr/APwA+fgAAPb6BAP///j7Av/Kzii4SPXmAPOHa4kG+/9Hwfy9CQQS9P78BYj///zFzvKFboYAAOcXxheGhoaJBWtRTd+QDI78/IIcqaWGBmT8+3P8/mUqoKAD/WP7BIH8+3/+A4oODnZrDGr7/W6Gao2JBmAH/vKC/4GLboDLzI/KzSuQxo9EufwoxXVpdpapSfC6MYyDKWEAAGZ3AH7oAPFfAFornqeg/gFmAAAD0UlEQVR4nO3dWW/TQBQFYLvGwa5pGjuQBKgJ+1ooS1nKvvX//yWcBJVKPOScylez+JyX9CFKpU/3jifjGSfJtqVtm6cjInv7VYqlTMvDS0SW4wTO+HmOps7zx5MdJImw4sSa41bCWgaAlVFYuwRWFV1lZTQWaJUWVXlFWMIywEo5rADGLGERWPQAX8JYRYRYLYkFXg0rYRliBTDA+4NlV1n3hBUCFjqD96UNc5dtKKzwsOphYxmtZznGKoQFY2GFdRGsqQWW03mWIZZJZQlLWMJisEzGrE5LWMISlrAGidVkzeuosWphCUtYwhKWsITVL9YTYQnrDOu4P6w2cqwel2iaLIsbKxeWsGArYQWB5c8Ab4LV7wAfP1Zvu2h8mmcJS1iDxfJnzLKawQtr6G0orLiw1IbCEpZzLI1ZwlIbnmEdCEtYNljwCQthOausEAf4xA1WGz1Wr9skw8TCxyxhqbK8x+qG+BcUlt0ZaaOroVMsHyorGCxVlrCE1TNWy2L5cd/Q2QxeWDhW6w2W91+khRUoVght+NATLNxKWAFgZd5gzdWGUWF1M3gOy+yLdAhYLYtl9vwsYQnLBgu3ElYAWPQMfshtKCwOy5c2FNbAsTCrWLHIJZphV5awzNpQWMISlgEWM2bhP38VKRZTWcISlrCcYwW5Bt/nc0qFJSxhucVqhCWs2LFwK2HNiTMDwvIfy6M1+BCwvNkYgluFgxXeHekY21BYUWHx2yRRrNQbLId7SoUlLGGFg5VGh2V23zAthCUsE6wI29BszIoRy2wGb4qVHDnBotez0FWH1HLqEAwWXFnCwrGKSlh4ZcWIlXFYdhtDCCtnNyxYLLSubLGYByTGeHdHWJG1obBgLI920QhLWMISlrCEJSxhDRwLXqIZPNYIriyP7u642hiCn90xXfxzVlnUEg2DFV9lmZ0Kiw2r3bxwWGWVVkhW10MK6w2xAZd7Hvxxj0s0xLHf3dHeYtFd56BUbw8ZrOWYyEHdKZzLhuX/rLHQNfhmS9qG3YC7XxarwllsTVrtk204hbP5DYsV2IroH1P+l+f8X3XdX2Vxz88avSvBuipKcp71Hjy7s66so7wGF5ZXd3d2Jh3XZLLFLLkF5MNVOCcnHz9dx/P5DpEvX6/h+XaDyPf7UJLbQH5cJvJzNvs1g9K97Tfzyac3iZwyn3x3a3+tkyC9+pL5xw/wy3uSvGI++dHmwoHNS55xWG0Xz7GmLBY4g+OxequsCYmFnqG8QGUJC8fCdzNFh9W9UZUlLGEJKxSssbCEJSxhCStOLH3dEZawhCUsS6w/Xqxi/ccnOOkAAAAASUVORK5CYII=";

export default function App() {
  return (
    /*стандартные классы bootstrap*/
    <div className="p-4"> 
     <Card imgSrc={imgBase64} imgAlt="Image cap">
        <h5 className="card-title">Card title</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the bulk of the card&apos;s content.
        </p>
        <a href="#" className="btn btn-primary">
          Go somewhere
        </a>
      </Card>

      <div className="mt-4">
        <Card>
          <h5 className="card-title">Card title</h5>
          <p className="card-text">
            Some quick example text to build on the card title and make up the bulk of the card&apos;s content.
          </p>
          <a href="#" className="btn btn-primary">
            Go somewhere
          </a>
        </Card>
      </div>
    </div>
  );
}
