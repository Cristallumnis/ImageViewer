cmake_minimum_required(VERSION 3.25)
# install() DESTINATION paths normalized ("./third-party" is "third-party"), as CMake 3.31 and
# later do; unset, they warn.
if(POLICY CMP0177)
    cmake_policy(SET CMP0177 NEW)
endif()

# Versions are X.Y with an optional suffix: 0.1, 0.2-alpha, 1.0 (decision D-19).
# Release builds take it from the tag (CI passes -DIMAGEVIEWER_VERSION=...);
# IMAGEVIEWER_BUILD (e.g. the commit) is appended for development builds.
# Not a cache default, so a build tree configured earlier follows the version in development.
if(NOT IMAGEVIEWER_VERSION)
    set(IMAGEVIEWER_VERSION "1.0-dev")
endif()
set(IMAGEVIEWER_BUILD "" CACHE STRING "Build label appended as +label (empty for releases)")
if(NOT IMAGEVIEWER_VERSION MATCHES "^([0-9]+)\\.([0-9]+)(-[0-9A-Za-z.]+)?$")
    message(FATAL_ERROR "IMAGEVIEWER_VERSION must be X.Y or X.Y-suffix, got '${IMAGEVIEWER_VERSION}'")
endif()
project(imageviewer VERSION ${CMAKE_MATCH_1}.${CMAKE_MATCH_2} LANGUAGES CXX)
set(IMAGEVIEWER_VERSION_STRING "${IMAGEVIEWER_VERSION}")
if(IMAGEVIEWER_BUILD)
    string(APPEND IMAGEVIEWER_VERSION_STRING "+${IMAGEVIEWER_BUILD}")
endif()
if(APPLE)
    enable_language(OBJCXX)
endif()

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Qt 6.12: QRhi (HDR swapchains) is reached through Qt6::GuiPrivate; its API is
# stable enough for us but carries no compatibility promise (pin Qt minor versions).
set(QT_NO_PRIVATE_MODULE_WARNING ON)
find_package(Qt6 6.12 REQUIRED COMPONENTS Core Gui GuiPrivate Widgets Concurrent ShaderTools LinguistTools)
if(Qt6_VERSION VERSION_GREATER_EQUAL 6.13)
    message(FATAL_ERROR "Qt ${Qt6_VERSION}: the private QRhi API used here is validated on Qt 6.12 only; "
                        "moving to a new Qt minor version is a deliberate port (docs/PLAN.md).")
endif()
# User-interface languages (decisions D-27, D-32): English is the source; the 16 most spoken
# languages, Korean, Italian, Turkish and every official EU language. Keep in sync with
# uiLanguages() in src/settings.cpp.
qt_standard_project_setup(
    I18N_SOURCE_LANGUAGE en
    I18N_TRANSLATED_LANGUAGES
        zh_CN hi es ar fr bn pt id ur ru de ja mr vi te
        ko it tr
        bg hr cs da nl et fi el hu ga lv lt mt pl ro sk sl sv
)

find_package(OpenImageIO CONFIG REQUIRED)
# CMYK JPEG with a CMYK profile (jpeg.cpp, D-100): libjpeg-turbo, the JPEG library OpenImageIO
# itself reads with (the same one, in the packages and in the audit), whose CMYK ink OpenImageIO
# never hands over.
find_package(JPEG REQUIRED)
# svgz, inflated in the decode worker before the renderer sees the SVG (svg.cpp, D-71), and the APNG
# reader's CRC; the zlib OpenImageIO ships with.
find_package(ZLIB REQUIRED)

# Little CMS: CMake config from vcpkg, pkg-config elsewhere (e.g. Linux distributions).
find_package(lcms2 CONFIG QUIET)
if(NOT TARGET lcms2::lcms2)
    find_package(PkgConfig REQUIRED)
    pkg_check_modules(LCMS2 REQUIRED IMPORTED_TARGET lcms2)
    add_library(lcms2::lcms2 ALIAS PkgConfig::LCMS2)
endif()

# Specialist decoders used directly (D-38): libjxl (JPEG XL; OpenImageIO's vcpkg port is built
# without it) and libwebp (ICC profiles and animation). Both are optional in local builds.
find_path(JXL_INCLUDE_DIR jxl/decode.h)
find_library(JXL_LIBRARY NAMES jxl)
find_library(JXL_THREADS_LIBRARY NAMES jxl_threads)
find_package(WebP CONFIG QUIET)
find_path(WEBP_INCLUDE_DIR webp/demux.h)
find_library(WEBP_LIBRARY NAMES webp libwebp)
find_library(WEBP_DEMUX_LIBRARY NAMES webpdemux libwebpdemux)

# The A/B comparison (D-138, D-140), a module that can be switched off: OFF builds the application without
# it, as before it existed (its commands, keys, menus, toolbar button and code). Every point where it meets
# the rest is marked "A/B comparison (D-140)" and compiled only with it; CI builds it OFF as well.
option(IMAGEVIEWER_COMPARISON "Build the A/B comparison module (D-140)" ON)
set(IMAGEVIEWER_COMPARISON_SOURCES)
if(IMAGEVIEWER_COMPARISON)
    set(IMAGEVIEWER_COMPARISON_SOURCES src/compare.h src/compare.cpp)
endif()

qt_add_executable(imageviewer
    src/main.cpp src/harness.h src/harness.cpp
    src/viewer.h src/viewer.cpp src/navigation.cpp src/overlays.cpp src/infopanel.cpp src/commands.cpp src/menus.cpp src/files.cpp src/playback.cpp src/input.cpp src/pointertools.cpp src/toolbars.cpp src/windowstates.cpp
    src/gallery.h src/gallery.cpp src/slideshow.h src/slideshow.cpp src/detail.h src/detail.cpp
    src/toolbar.h src/toolbar.cpp src/glyphs.h src/glyphs.cpp src/menustyle.h src/menustyle.cpp
    src/colorpicker.h src/colorpicker.cpp src/histogram.h src/histogram.cpp src/magnifier.h src/magnifier.cpp
    src/falsecolor.h src/falsecolor.cpp src/waveform.h src/waveform.cpp src/qualitycheck.cpp
    src/cache.h src/cache.cpp
    src/settings.h src/settings.cpp src/settingsdialog.cpp src/windowsettings.cpp src/shortcuts.cpp src/toolbarsettings.cpp src/formatsettings.cpp
    src/about.h src/about.cpp
    src/appearance.h src/appearance.cpp
    src/renderer.h src/renderer.cpp src/offscreen.cpp
    src/image.h src/image.cpp src/convert.h src/convert.cpp src/gainmap.h src/gainmap.cpp
    src/formats.h src/formats.cpp
    src/decoders.h src/decoders.cpp src/oiio.cpp src/qtimage.cpp src/codecs.cpp src/jxl.cpp src/jpeg.cpp src/apng.cpp src/heif.cpp src/syscodecs.cpp src/worker.cpp src/svg.cpp
    src/color.h src/color.cpp
    src/folder.h src/folder.cpp
    src/openwith.h src/openwith.cpp
    ${IMAGEVIEWER_COMPARISON_SOURCES}
)
if(IMAGEVIEWER_COMPARISON)
    target_sources(imageviewer PRIVATE src/comparing.cpp src/comparingview.cpp)
    target_compile_definitions(imageviewer PRIVATE IMAGEVIEWER_COMPARISON)
endif()

# The application's icon (D-66, D-78): packaging/icons, made by scripts/make_icons.py. The PNG is
# compiled in (:/imageviewer.png: the windows' icon on Windows and Linux, the About dialog); Windows
# takes the .ico as the executable's resource, macOS the .icns in the bundle.
qt_add_resources(imageviewer "icons"
    PREFIX "/"
    BASE packaging/icons
    FILES packaging/icons/imageviewer.png
)
if(WIN32)
    target_sources(imageviewer PRIVATE packaging/icons/imageviewer.rc)
elseif(APPLE)
    target_sources(imageviewer PRIVATE packaging/icons/imageviewer.icns)
    set_source_files_properties(packaging/icons/imageviewer.icns PROPERTIES MACOSX_PACKAGE_LOCATION Resources)
endif()

qt_add_shaders(imageviewer "shaders"
    PREFIX "/shaders"
    BASE src/shaders
    FILES
        src/shaders/image.vert
        src/shaders/image.frag
)
# The fragment shader again with the quality checks (D-169), for the frames that show one: without them it is
# as it was, no longer to compile when the window opens.
qt_add_shaders(imageviewer "checkshaders"
    PREFIX "/shaders"
    BASE src/shaders
    DEFINES QUALITY_CHECKS=1
    FILES src/shaders/image.frag
    OUTPUTS imagechecks.frag.qsb
)

# translations/imageviewer_<lang>.ts, compiled into the executable under :/i18n.
# Refresh them after changing UI strings: cmake --build <dir> --target update_translations
qt_add_translations(imageviewer
    TS_FILE_BASE imageviewer
    TS_FILE_DIR translations
    LUPDATE_OPTIONS -no-obsolete -locations none
)

target_compile_definitions(imageviewer PRIVATE
    IMAGEVIEWER_VERSION="${IMAGEVIEWER_VERSION_STRING}"
    QT_NO_KEYWORDS
)

target_link_libraries(imageviewer PRIVATE
    Qt6::Core Qt6::Gui Qt6::GuiPrivate Qt6::Widgets Qt6::Concurrent
    OpenImageIO::OpenImageIO
    JPEG::JPEG
    lcms2::lcms2
    ZLIB::ZLIB
)

if(APPLE)
    # QtSvg in every package, though nothing of ours calls it (D-90 (12), the owner): Linux's draws
    # the window decoration Qt uses on GNOME under Wayland ("adwaita"), and every system ships the
    # same Qt. macdeployqt copies a framework only into bundles whose executable links it; Windows
    # asks windeployqt for it below. Its SVG image and icon plugins never ship (build.yml).
    find_package(Qt6 6.12 REQUIRED COMPONENTS Svg)
    target_link_libraries(imageviewer PRIVATE Qt6::Svg)
endif()
if(JXL_INCLUDE_DIR AND JXL_LIBRARY AND JXL_THREADS_LIBRARY)
    target_include_directories(imageviewer PRIVATE ${JXL_INCLUDE_DIR})
    target_link_libraries(imageviewer PRIVATE ${JXL_LIBRARY} ${JXL_THREADS_LIBRARY})
    target_compile_definitions(imageviewer PRIVATE IMAGEVIEWER_HAVE_LIBJXL)
    message(STATUS "JPEG XL: libjxl ${JXL_LIBRARY}")
elseif(IMAGEVIEWER_REQUIRE_ALL_DECODERS)
    message(FATAL_ERROR "libjxl not found (JPEG XL)")
endif()
if(TARGET WebP::webpdemux)
    target_link_libraries(imageviewer PRIVATE WebP::webp WebP::webpdemux)
    target_compile_definitions(imageviewer PRIVATE IMAGEVIEWER_HAVE_LIBWEBP)
elseif(WEBP_INCLUDE_DIR AND WEBP_LIBRARY AND WEBP_DEMUX_LIBRARY)
    target_include_directories(imageviewer PRIVATE ${WEBP_INCLUDE_DIR})
    target_link_libraries(imageviewer PRIVATE ${WEBP_LIBRARY} ${WEBP_DEMUX_LIBRARY})
    target_compile_definitions(imageviewer PRIVATE IMAGEVIEWER_HAVE_LIBWEBP)
elseif(IMAGEVIEWER_REQUIRE_ALL_DECODERS)
    message(FATAL_ERROR "libwebp (with libwebpdemux) not found")
endif()
# A JPEG 2000 image read reduced for a thumbnail (jpeg.cpp, D-176): OpenJPEG, the library OpenImageIO
# reads it with. Without it, it is read whole.
find_path(OPENJPEG_INCLUDE_DIR openjpeg.h PATH_SUFFIXES openjpeg-2.5)
find_library(OPENJPEG_LIBRARY NAMES openjp2)
if(OPENJPEG_INCLUDE_DIR AND OPENJPEG_LIBRARY)
    target_include_directories(imageviewer PRIVATE ${OPENJPEG_INCLUDE_DIR})
    target_link_libraries(imageviewer PRIVATE ${OPENJPEG_LIBRARY})
    target_compile_definitions(imageviewer PRIVATE IMAGEVIEWER_HAVE_OPENJPEG)
    message(STATUS "JPEG 2000 thumbnails: OpenJPEG ${OPENJPEG_LIBRARY}")
elseif(IMAGEVIEWER_REQUIRE_ALL_DECODERS)
    message(FATAL_ERROR "OpenJPEG not found (JPEG 2000 thumbnails)")
endif()
# AVIF sequences (heif.cpp): libheif's track API, compiled in from libheif 1.23 on.
find_package(libheif CONFIG QUIET)
if(TARGET heif)
    target_link_libraries(imageviewer PRIVATE heif)
    target_compile_definitions(imageviewer PRIVATE IMAGEVIEWER_HAVE_LIBHEIF)
    message(STATUS "AVIF sequences: libheif ${libheif_VERSION}")
    if(IMAGEVIEWER_REQUIRE_ALL_DECODERS AND libheif_VERSION VERSION_LESS 1.23)
        message(FATAL_ERROR "libheif ${libheif_VERSION} has no usable track API (1.23 or later needed)")
    endif()
elseif(IMAGEVIEWER_REQUIRE_ALL_DECODERS)
    message(FATAL_ERROR "libheif not found (AVIF sequences)")
endif()
# The long tail (worker.cpp, D-38): GraphicsMagick, built without delegates (overlay port).
find_path(GRAPHICSMAGICK_INCLUDE_DIR magick/api.h PATH_SUFFIXES GraphicsMagick)
find_library(GRAPHICSMAGICK_LIBRARY NAMES GraphicsMagick libGraphicsMagick)
set(GRAPHICSMAGICK_VERSION "")
if(GRAPHICSMAGICK_INCLUDE_DIR)
    file(STRINGS "${GRAPHICSMAGICK_INCLUDE_DIR}/magick/version.h" gm_version_line REGEX "define MagickLibVersionText")
    string(REGEX MATCH "[0-9]+\\.[0-9]+(\\.[0-9]+)?" GRAPHICSMAGICK_VERSION "${gm_version_line}")
endif()
# 1.3.50 or later only (D-38, D-46: MAT, PICT and WPG security fixes; D-147: the worker sets 1.3.50's
# ProfilesResource): older releases, such as the distributions' builds with loadable coder modules,
# are not used.
if(GRAPHICSMAGICK_INCLUDE_DIR AND GRAPHICSMAGICK_LIBRARY AND GRAPHICSMAGICK_VERSION VERSION_GREATER_EQUAL 1.3.50)
    target_include_directories(imageviewer PRIVATE ${GRAPHICSMAGICK_INCLUDE_DIR})
    target_link_libraries(imageviewer PRIVATE ${GRAPHICSMAGICK_LIBRARY})
    target_compile_definitions(imageviewer PRIVATE IMAGEVIEWER_HAVE_GRAPHICSMAGICK)
    message(STATUS "Decode worker: GraphicsMagick ${GRAPHICSMAGICK_VERSION} ${GRAPHICSMAGICK_LIBRARY}")
elseif(IMAGEVIEWER_REQUIRE_ALL_DECODERS)
    message(FATAL_ERROR "GraphicsMagick 1.3.50 or later not found (decode worker; found '${GRAPHICSMAGICK_VERSION}')")
endif()
# SVG (svg.cpp, D-90): ImageViewer's SVG renderer, the contract imageviewer_svg.h implemented with resvg
# (overlay port packaging/vcpkg/ports/imageviewer-svg; locally scripts/build-svg.sh). Without it, no SVG.
find_package(imageviewer-svg CONFIG QUIET)
if(TARGET imageviewer::svg)
    target_link_libraries(imageviewer PRIVATE imageviewer::svg)
    target_compile_definitions(imageviewer PRIVATE IMAGEVIEWER_HAVE_SVG)
    message(STATUS "SVG: ${imageviewer-svg_RENDERER}")
elseif(IMAGEVIEWER_REQUIRE_ALL_DECODERS)
    message(FATAL_ERROR "ImageViewer's SVG renderer (imageviewer-svg) not found")
endif()
# HEIC through the system's decoders (D-39, syscodecs.cpp).
if(APPLE)
    target_link_libraries(imageviewer PRIVATE "-framework ImageIO" "-framework CoreGraphics" "-framework CoreFoundation")
elseif(WIN32)
    target_link_libraries(imageviewer PRIVATE windowscodecs ole32)
endif()
# Open With (D-53, openwith.cpp): LaunchServices on macOS, the shell's handlers on Windows.
if(APPLE)
    target_link_libraries(imageviewer PRIVATE "-framework CoreServices")
elseif(WIN32)
    target_link_libraries(imageviewer PRIVATE shell32 shlwapi)
endif()
# The menu bar's defaults, registered through the Objective-C runtime (D-136, menus.cpp).
if(APPLE)
    target_link_libraries(imageviewer PRIVATE objc)
endif()
# Leaving full screen without Windows' own animation of the window (D-114, windowstates.cpp).
if(WIN32)
    target_link_libraries(imageviewer PRIVATE dwmapi)
endif()

if(MSVC)
    target_compile_options(imageviewer PRIVATE /W4 /permissive- /utf-8)
else()
    target_compile_options(imageviewer PRIVATE -Wall -Wextra -Wpedantic)
endif()

set_target_properties(imageviewer PROPERTIES
    OUTPUT_NAME ImageViewer
    WIN32_EXECUTABLE ON
    MACOSX_BUNDLE ON
    MACOSX_BUNDLE_BUNDLE_NAME ImageViewer
    MACOSX_BUNDLE_GUI_IDENTIFIER com.cristallumnis.imageviewer
    MACOSX_BUNDLE_ICON_FILE imageviewer.icns
    MACOSX_BUNDLE_BUNDLE_VERSION ${PROJECT_VERSION}
    MACOSX_BUNDLE_SHORT_VERSION_STRING ${PROJECT_VERSION}
)

# Deployment: Qt libraries/plugins next to the executable (Windows, macOS bundle, Linux).
install(TARGETS imageviewer
    BUNDLE DESTINATION .
    RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
)

# Apache-2.0 section 4: every redistribution carries the licence and the NOTICE file,
# plus the licence texts of the third-party libraries it ships (third-party/).
# Installed before the deploy script so that macdeployqt's signature covers them.
if(APPLE)
    set(doc_dir ImageViewer.app/Contents/Resources)
else()
    set(doc_dir .)
endif()
install(FILES LICENSE NOTICE DESTINATION ${doc_dir})
install(FILES
    packaging/licenses/Qt.txt
    packaging/licenses/LGPL-3.0.txt
    packaging/licenses/GPL-3.0.txt
    DESTINATION ${doc_dir}/third-party
)
if(DEFINED VCPKG_INSTALLED_DIR AND DEFINED VCPKG_TARGET_TRIPLET)
    # vcpkg has installed the dependencies by now (manifest mode runs it at project()).
    file(GLOB port_copyrights LIST_DIRECTORIES false
        "${VCPKG_INSTALLED_DIR}/${VCPKG_TARGET_TRIPLET}/share/*/copyright")
    foreach(copyright IN LISTS port_copyrights)
        get_filename_component(port_dir "${copyright}" DIRECTORY)
        get_filename_component(port "${port_dir}" NAME)
        # vcpkg-cmake, vcpkg-cmake-config, vcpkg-tool-*, ...: build helpers, not shipped.
        if(NOT port MATCHES "^vcpkg-")
            install(FILES "${copyright}" DESTINATION ${doc_dir}/third-party RENAME "${port}.txt")
        endif()
    endforeach()
endif()

set(deploy_options NO_TRANSLATIONS)
if(APPLE AND DEFINED VCPKG_INSTALLED_DIR)
    # macdeployqt resolves @rpath/ dependencies only through the LC_RPATH entries of the
    # binary (its -libpath option is not consulted for them), and the installed executable
    # only has @executable_path/../Frameworks. Point it at the vcpkg libraries as well:
    # macdeployqt copies them into Contents/Frameworks and then deletes this absolute rpath.
    set_property(TARGET imageviewer APPEND PROPERTY
        INSTALL_RPATH "${VCPKG_INSTALLED_DIR}/${VCPKG_TARGET_TRIPLET}/lib")
endif()
if(WIN32)
    # MSVC runtime DLLs go next to ImageViewer.exe (app-local) instead of the
    # vc_redist installer that windeployqt would add. --svg: QtSvg, which nothing of ours
    # links, in every package alike (D-90 (12), above).
    list(APPEND deploy_options NO_COMPILER_RUNTIME DEPLOY_TOOL_OPTIONS --svg)
    set(CMAKE_INSTALL_SYSTEM_RUNTIME_DESTINATION ${CMAKE_INSTALL_BINDIR})
    include(InstallRequiredSystemLibraries)
endif()
qt_generate_deploy_app_script(TARGET imageviewer
    OUTPUT_SCRIPT deploy_script
    ${deploy_options}
)
install(SCRIPT ${deploy_script})

# Unit tests (D-102): the window's parts with state of their own (the gallery, the slideshow's clock,
# the zoom's detail of an SVG, the toolbar and the menus' look, the color picker and the histogram with color::Encoder, the
# magnifier, the gain maps' readers and mix, and the A/B comparison when it is built), each driven alone with its decoding handed in. A second
# executable, for the tests only: never installed nor packaged. CI runs it on the three systems.
option(IMAGEVIEWER_UNIT_TESTS "Build the unit tests (tests/unit_tests.cpp)" ON)
if(IMAGEVIEWER_UNIT_TESTS)
    find_package(Qt6 REQUIRED COMPONENTS Test)
    qt_add_executable(imageviewer_tests
        tests/unit_tests.cpp
        src/gallery.h src/gallery.cpp src/slideshow.h src/slideshow.cpp src/detail.h src/detail.cpp
        src/toolbar.h src/toolbar.cpp src/glyphs.h src/glyphs.cpp src/menustyle.h src/menustyle.cpp
        src/colorpicker.h src/colorpicker.cpp src/histogram.h src/histogram.cpp src/color.h src/color.cpp
        src/falsecolor.h src/falsecolor.cpp src/waveform.h src/waveform.cpp src/convert.h src/convert.cpp
        src/gainmap.h src/gainmap.cpp src/magnifier.h src/magnifier.cpp src/appearance.h src/appearance.cpp
        ${IMAGEVIEWER_COMPARISON_SOURCES}
    )
    if(IMAGEVIEWER_COMPARISON)
        target_compile_definitions(imageviewer_tests PRIVATE IMAGEVIEWER_COMPARISON)
    endif()
    set_target_properties(imageviewer_tests PROPERTIES MACOSX_BUNDLE OFF WIN32_EXECUTABLE OFF)
    target_include_directories(imageviewer_tests PRIVATE src)
    target_compile_definitions(imageviewer_tests PRIVATE QT_NO_KEYWORDS
                               IMAGEVIEWER_TEST_DATA="${CMAKE_CURRENT_SOURCE_DIR}/tests/data")
    target_link_libraries(imageviewer_tests PRIVATE Qt6::Core Qt6::Gui Qt6::GuiPrivate Qt6::Widgets Qt6::Concurrent Qt6::Test
                          lcms2::lcms2)
endif()

# The gain maps' readers under libFuzzer (D-183), for CI's Linux job and for a developer with clang; never
# installed nor packaged.
option(IMAGEVIEWER_FUZZER "Build the gain maps' fuzzer (tests/gainmap_fuzzer.cpp; clang)" OFF)
if(IMAGEVIEWER_FUZZER)
    qt_add_executable(gainmap_fuzzer tests/gainmap_fuzzer.cpp src/gainmap.h src/gainmap.cpp src/color.h src/color.cpp)
    target_include_directories(gainmap_fuzzer PRIVATE src)
    target_compile_definitions(gainmap_fuzzer PRIVATE QT_NO_KEYWORDS)
    set(fuzzer_options -fsanitize=fuzzer,address,undefined -fno-sanitize-recover=undefined)
    target_compile_options(gainmap_fuzzer PRIVATE ${fuzzer_options} -g)
    target_link_options(gainmap_fuzzer PRIVATE ${fuzzer_options})
    target_link_libraries(gainmap_fuzzer PRIVATE Qt6::Core Qt6::Gui lcms2::lcms2)
endif()
