// Keep previously shared portfolio and CV links working, including project filters.
export default {
  async redirects() {
    return [
      { source: '/proyek', destination: '/#demos', permanent: false },
      { source: '/keahlian', destination: '/#skills', permanent: false },
      { source: '/pengalaman', destination: '/#journey', permanent: false },
      { source: '/kontak', destination: '/#contact', permanent: false },
    ];
  },
};
