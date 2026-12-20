# Tambar – Bottom Admin Bar

![Tambar – Bottom Admin Bar Banner](https://ps.w.org/tambar/assets/banner-1544x500.png)

[![License](https://img.shields.io/badge/License-GPL%20v3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
![Required PHP](https://img.shields.io/wordpress/plugin/required-php/tambar?label=Required%20PHP)
![Required WordPress](https://img.shields.io/wordpress/plugin/wp-version/tambar?label=Required%20WordPress)

![Downloads](https://img.shields.io/wordpress/plugin/dt/tambar.svg?label=WordPress.org%20Downloads)
[![Rating](https://img.shields.io/wordpress/plugin/r/tambar.svg?label=WordPress.org%20Rating)](https://wordpress.org/support/plugin/tambar/reviews/)

# Description

The sticky header is a widely used feature on many websites, but it can conflict with the WordPress admin bar. Take full control of your WordPress admin bar – reposition, collapse, or hide it!

## Features

* Move the admin bar to the bottom
* Set different positions for desktop and mobile
* Hide/show the admin bar by switcher or keyboard shortcuts **Shift + Up/Down**
* Hide the admin bar for specific roles

## Advantages

* 🪶 **Feather-light** – No performance impact
* 🎨 **Native WordPress** styling – Seamless UI integration
* 📱 **Mobile-optimized** – Perfect responsive behavior
* ⌨️ **Keyboard-friendly** – Work faster with keyboard shortcuts
* 🧑‍💻 **For Developers** – Supports third-party plugins

# Frequently Asked Questions

## I installed and activated the plugin, but it doesn't work

For the plugin to function properly, your theme must include the WordPress [`body_class()`](https://developer.wordpress.org/reference/functions/body_class/) function.

The `body_class()` function generates essential CSS classes that the plugin relies on for proper operation. Most modern WordPress themes include it by default, but some custom themes may omit it.

# Changelog

## 3.0.7

*Changed*

* Switcher appearance
* Improved [Query Monitor](https://wordpress.org/plugins/query-monitor/) integration

## 3.0.6

*Fixed*

* [Query Monitor](https://wordpress.org/plugins/query-monitor/) support

## 3.0.1

*Added*

* [Query Monitor](https://wordpress.org/plugins/query-monitor/) support – admin bar opens if there are warnings

## 3.0.0

*Fixed*

* Complete performance optimization and enhanced functionality

## 2.3.3

*Fixed*

* WordPress 6.7.0 compatibility issue with `get_plugin_data()`

## 2.3.0

*Added*

* Option to hide the admin bar for specific user roles

## 2.1.9

*Fixed*

* Plugin assets now load only when the admin bar is shown to the user

## 2.1.6

*Added*

* Switcher options

## 2.1.0

*Fixed*

* Admin bar state controlled by CSS (no flicker)

## 2.0.6

*Added*

* Mobile position options

## 1.0.0

*Added*

* Options page
* Admin bar hiding feature

## 0.9.0

* Initial release