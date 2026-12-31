if(WITH_X265 AND UNIX AND NOT BUILD_SHARED_LIBS AND CMAKE_SYSTEM_PROCESSOR MATCHES "aarch64|^arm64")
    include(CheckLinkerFlag)
    check_linker_flag(C "LINKER:-Bsymbolic" supports_bsymbolic)
    if(supports_bsymbolic)
        add_link_options("LINKER:-Bsymbolic")
    endif()
endif()

# ImageViewer overlay (D-178): the same RGB from the same AVIF on every processor. libheif turns the
# decoded YCbCr into RGB in float, and on arm64 the compiler joins a multiplication and an addition
# into one instruction that rounds once instead of twice: at 12 bits a few values came out one code
# away from x64's. Off, both round alike. MSVC joins none by itself.
if(NOT MSVC)
    add_compile_options(-ffp-contract=off)
endif()
