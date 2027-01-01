// The fidelity harness (docs/PLAN.md §10): `imageviewer --render`, `--panel-check` and, with the A/B
// comparison (D-140), `--compare`. Each draws offscreen through the real shader and compares every pixel
// with the CPU's reference. Split from main.cpp (D-08, D-140): main() parses the options and calls them.
#pragma once

#include "falsecolor.h"

#include <QColor>
#include <QString>

class QVulkanInstance;

struct RenderOptions {
    QString output = QStringLiteral("sdr"); // sdr | edr | scrgb | pq
    float white = 0.0f;                     // nits; 0 = default for the output
    float peak = 0.0f;                      // nits (scrgb, pq) or headroom (edr); 0 = default
    float exposureEv = 0.0f;
    bool toneMap = true;
    bool gainMap = false;    // the images' gain maps used (D-183), each mixed for the output's headroom
    QColor clipColour;       // valid: the altered pixels painted with it (D-175)
    float tolerance = 1e-3f; // largest accepted GPU-vs-reference error
    QString pfm;             // optional dump of the GPU result
    FalseColor::Checks checks; // the quality checks (D-169) against FalseColor::paint()
    int reduce = 1; // with False Color: drawn 1:reduce (1 to 4), each pixel the brightest of the texels it covers
#ifdef IMAGEVIEWER_COMPARISON
    QString compare;         // A/B comparison (D-140): B's file; empty: the image alone
    QString compareMode;     // wipe | toggle | side | difference
    bool compareSwap = false;
#endif
};

// The information panels' contrast in an output (D-49).
int panelCheck(const RenderOptions &opt, QVulkanInstance *vulkan);
// The image drawn 1:1 against color::applyOutputStage().
int renderHarness(const QString &path, const RenderOptions &opt, QVulkanInstance *vulkan);
#ifdef IMAGEVIEWER_COMPARISON
// A/B comparison (D-140): A and B of one size in a mode against the CPU's reference.
int compareHarness(const QString &pathA, const RenderOptions &opt, QVulkanInstance *vulkan);
#endif
