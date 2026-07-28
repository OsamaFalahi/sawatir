<!DOCTYPE html>
<html <?php language_attributes(); ?> dir="rtl">
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<meta name="description" content="<?php bloginfo('description'); ?>">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#182f4d">
<meta property="og:title" content="<?php wp_title('|', true, 'right'); ?>">
<meta property="og:description" content="<?php bloginfo('description'); ?>">
<meta property="og:type" content="website">
<meta property="og:url" content="<?php echo home_url('/'); ?>">
<title><?php wp_title('|', true, 'right'); ?></title>
<link rel="icon" type="image/png" href="<?php echo get_template_directory_uri(); ?>/assets/sawater logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>

<!-- Header -->
<header id="header" class="header">
  <div class="container">
    <div class="header-inner">
      <a href="<?php echo home_url('/'); ?>" class="logo">
        <img src="<?php echo get_template_directory_uri(); ?>/assets/sawater logo.png" alt="<?php bloginfo('name'); ?>" class="logo-img" width="50" height="50">
        <span class="logo-text">نايف</span>
      </a>
<nav class="nav" id="nav">
         <ul class="nav-list">
<li><a href="#home" class="nav-link active">الرئيسية</a></li>
            <li><a href="#about" class="nav-link">من نحن</a></li>
            <li><a href="#services" class="nav-link">خدماتنا</a></li>
            <li><a href="#gallery" class="nav-link">أعمالنا</a></li>
            <li><a href="#why" class="nav-link">لماذا نحن</a></li>
            <li><a href="#hangar" class="nav-link">هناجر</a></li>
            <li><a href="#brgolat" class="nav-link">برجولات</a></li>
            <li><a href="#baytshar" class="nav-link">بيوت شعر</a></li>
            <li><a href="#testimonials" class="nav-link">آراء العملاء</a></li>
            <li><a href="#contact" class="nav-link">تواصل معنا</a></li>
         </ul>
       </nav>
<div class="header-actions">
         <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle menu">
           <span></span><span></span><span></span>
         </button>
       </div>
    </div>
  </div>
</header>

<!-- Floating WhatsApp Button -->
<a href="https://wa.me/966583772790" class="floating-whatsapp" target="_blank" rel="noopener" aria-label="تواصل عبر واتساب">
  <i class="fab fa-whatsapp"></i>
  <span class="floating-whatsapp-label">تواصل معنا الآن</span>
</a>
