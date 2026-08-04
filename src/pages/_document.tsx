import { Html, Head, Main, NextScript } from "next/document";
import { APP_NAME, APP_TITLE_SUFFIX } from '../config/app';

export default function Document() {
    return (
        <Html lang="es">
            <Head>
                <title>{APP_NAME} - {APP_TITLE_SUFFIX}</title>
                <meta name="description" content="Juego de racha diaria - Construye tu racha y gana recompensas" />
                <link rel="icon" href="/favicon.png" type="image/png" />
                <link rel="apple-touch-icon" href="/favicon.png" />
                <meta name="theme-color" content="#1a1a2e" />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
