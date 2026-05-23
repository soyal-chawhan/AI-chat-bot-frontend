import '../styles/globals.css';
import React from 'react';
import Head from 'next/head';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Aura AI | Intelligent Conversations, Elevated.</title>
        <meta name="description" content="Experience the future of communication with Aura AI - Built for high-performance and weightless AI interactions." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
