const Footer = () => {
  return (
    <footer className="bg-[#212A3D] text-[#EFF5E4] py-8 border-t border-[#EFF5E4]/20">
      <div className="container mx-auto px-6 text-center">
        <p className="text-[#EFF5E4]/70">
          © {new Date().getFullYear()} Kidding Web. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;