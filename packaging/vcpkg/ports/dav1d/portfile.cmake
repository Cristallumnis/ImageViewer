# ImageViewer overlay (D-46, D-67, D-177): vcpkg's port (baseline 9eec002d), fetched by git at the
# tag's commit, so the commit hash pins the source and scripts/update_dependencies.py moves it to each
# release once it is past the cooldown. From VideoLAN's own mirror on GitHub, the one vcpkg's port
# uses: code.videolan.org is not reachable from every place our scripts run.
vcpkg_from_git(
    OUT_SOURCE_PATH SOURCE_PATH
    URL https://github.com/videolan/dav1d
    REF 6c7bee685677fd997a431302be4fea8ea4017606 # 1.5.5
    FETCH_REF "${VERSION}"
    HEAD_REF master
    PATCHES
        imageviewer-emu-edge-row.patch # upstream cb287e9
        imageviewer-stale-scan-deadlock.patch # upstream 2a0775c
)

if(VCPKG_TARGET_ARCHITECTURE STREQUAL "x86" OR VCPKG_TARGET_ARCHITECTURE STREQUAL "x64")
    vcpkg_find_acquire_program(NASM)
    get_filename_component(NASM_EXE_PATH "${NASM}" DIRECTORY)
    vcpkg_add_to_path("${NASM_EXE_PATH}")
elseif(VCPKG_TARGET_IS_WINDOWS)
    vcpkg_find_acquire_program(GASPREPROCESSOR)
    foreach(GAS_PATH IN LISTS GASPREPROCESSOR)
        get_filename_component(GAS_ITEM_PATH "${GAS_PATH}" DIRECTORY)
        vcpkg_add_to_path("${GAS_ITEM_PATH}")
    endforeach()
endif()

set(LIBRARY_TYPE "${VCPKG_LIBRARY_LINKAGE}")
if(LIBRARY_TYPE STREQUAL "dynamic")
    set(LIBRARY_TYPE "shared")
endif()

vcpkg_configure_meson(
    SOURCE_PATH "${SOURCE_PATH}"
    OPTIONS
        --default-library=${LIBRARY_TYPE}
        -Denable_tests=false
        -Denable_tools=false
)

vcpkg_install_meson()
vcpkg_copy_pdbs()
vcpkg_fixup_pkgconfig()

# doc/PATENTS: the Alliance for Open Media's patent licence, which asks to go with the binaries.
vcpkg_install_copyright(
    FILE_LIST
        "${SOURCE_PATH}/COPYING"
        "${SOURCE_PATH}/doc/PATENTS"
        "${SOURCE_PATH}/src/ext/x86/x86inc.asm"
)
