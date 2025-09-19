import React from 'react';
import Footer from './Footer';
import Header from './Header';

const Layout = ({ children, cart }) => {
  return (
    <>
      <Header cartItems={cart} />  {/* <-- pass cart here */}
      <main style={{ marginTop: '80px' }}>{children}</main> {/* adjust for fixed navbar */}
      <Footer />
    </>
  );
};

export default Layout;
