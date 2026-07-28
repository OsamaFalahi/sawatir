<?php
/**
 * Sawater Theme Functions
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Theme Setup
 */
function sawater_theme_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('automatic-feed-links');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    
    // Load text domain
    load_theme_textdomain('sawater', get_template_directory() . '/languages');
}
add_action('after_setup_theme', 'sawater_theme_setup');

/**
 * Enqueue Scripts and Styles
 */
function sawater_enqueue_scripts() {
    $css_path = get_template_directory() . '/css/style.css';
    $js_path = get_template_directory() . '/js/main.js';

    wp_enqueue_style('sawater-style', get_template_directory_uri() . '/css/style.css', array(), filemtime($css_path));
    
    wp_enqueue_style('sawater-google-fonts', 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap', array(), null);
    
    wp_enqueue_style('sawater-font-awesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css', array(), '6.5.1');
    
    wp_enqueue_script('sawater-main-js', get_template_directory_uri() . '/js/main.js', array(), filemtime($js_path), true);
}
add_action('wp_enqueue_scripts', 'sawater_enqueue_scripts');

/**
 * Register Navigation Menus
 */
function sawater_register_menus() {
    register_nav_menus(array(
        'primary' => __('القائمة الرئيسية', 'sawater'),
    ));
}
add_action('after_setup_theme', 'sawater_register_menus');
