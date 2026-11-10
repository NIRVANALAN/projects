// Verified real model media; see tools/REVIEW_REPORT_20261024.md.
window.TRACK4D_PAGE = {
  "sections": {
    "teaser": [
      {
        "id": "teaser/bear/rtv",
        "scene": "Bear",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/bear/rtv",
        "aspect": 1.7777777777777777,
        "frames": 180,
        "fps": 30,
        "duration": 6,
        "inset": "representations/bear"
      },
      {
        "id": "teaser/paragliding-launch/rtv",
        "scene": "Paragliding launch",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/paragliding-launch/rtv",
        "aspect": 1.7777777777777777,
        "frames": 180,
        "fps": 30,
        "duration": 6,
        "inset": "davis/paragliding-launch"
      },
      {
        "id": "teaser/cows/rtv",
        "scene": "Cows",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/cows/rtv",
        "aspect": 1.7777777777777777,
        "frames": 180,
        "fps": 30,
        "duration": 6,
        "inset": "davis/cows"
      },
      {
        "id": "teaser/car-shadow/rtv",
        "scene": "Car shadow",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/car-shadow/rtv",
        "aspect": 1.7777777777777777,
        "frames": 180,
        "fps": 30,
        "duration": 6,
        "inset": "davis/car-shadow"
      }
    ],
    "comparisons": [
      {
        "id": "davis/car-shadow/comparison",
        "scene": "Car shadow",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/car-shadow",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/horsejump-high/comparison",
        "scene": "Horse jump",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/horsejump-high",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/kite-surf/comparison",
        "scene": "Kite surf",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/kite-surf",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/parkour/comparison",
        "scene": "Parkour",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/parkour",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/stunt/comparison",
        "scene": "Scooter stunt",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/stunt",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/paragliding-launch/comparison",
        "scene": "Paragliding launch",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/paragliding-launch",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/boat/comparison",
        "scene": "Boat",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/boat",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/soapbox/comparison",
        "scene": "Soapbox",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/soapbox",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/dance-twirl/comparison",
        "scene": "Dance twirl",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/dance-twirl",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/blackswan/comparison",
        "scene": "Black swan",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/blackswan",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/drift-chicane/comparison",
        "scene": "Drift chicane",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/drift-chicane",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/rhino/comparison",
        "scene": "Rhino",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/rhino",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      },
      {
        "id": "davis/cows/comparison",
        "scene": "Cows",
        "camera": "DAVIS",
        "path": "https://huggingface.co/yslan/track4d-media/resolve/a11d41219dcf2eaf3962f8dac980df3ca9fad389/project_page/media_20261026_tracks2d_axesfix/davis/cows",
        "aspect": 1.7518248175182483,
        "frames": 49,
        "fps": 12.0,
        "duration": 4.083333333333333,
        "note": "DAVIS clip, 49 frames. Both models receive the same VGGT-Ω point maps; 3D tracks are projected with the VGGT-Ω cameras (no ground truth, no Sim(3)). One query per 52-px cell, colour by query position, trails over the previous 12 frames.",
        "kind": "comparison",
        "has_source": true,
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "subtitle": "Same VGGT-Ω geometry, tracks projected with its cameras",
        "caption": "Source · TrackCraft3R · Track4D-Reg — tracks for visualization, trails over 12 frames"
      }
    ],
    "representations": [
      {
        "id": "representations/bear",
        "scene": "Bear",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/bear/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/bear/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/bear/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/bear/ncmv.mp4"
      },
      {
        "id": "representations/basketball_13",
        "scene": "Basketball 13",
        "camera": "PStudio",
        "aspect": 1.8125,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/basketball_13/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/basketball_13/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/basketball_13/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/basketball_13/ncmv.mp4"
      },
      {
        "id": "representations/car-shadow",
        "scene": "Car Shadow",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/car-shadow/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/car-shadow/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/car-shadow/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/car-shadow/ncmv.mp4"
      },
      {
        "id": "representations/horsejump-high",
        "scene": "Horsejump High",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/horsejump-high/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/horsejump-high/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/horsejump-high/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/horsejump-high/ncmv.mp4"
      },
      {
        "id": "representations/paragliding-launch",
        "scene": "Paragliding Launch",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/paragliding-launch/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/paragliding-launch/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/paragliding-launch/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/paragliding-launch/ncmv.mp4"
      },
      {
        "id": "representations/rhino",
        "scene": "Rhino",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/rhino/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/rhino/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/rhino/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/rhino/ncmv.mp4"
      },
      {
        "id": "representations/cows",
        "scene": "Cows",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/cows/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/cows/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/cows/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/cows/ncmv.mp4"
      },
      {
        "id": "representations/blackswan",
        "scene": "Blackswan",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/blackswan/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/blackswan/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/blackswan/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/blackswan/ncmv.mp4"
      },
      {
        "id": "representations/boat",
        "scene": "Boat",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/boat/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/boat/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/boat/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/boat/ncmv.mp4"
      },
      {
        "id": "representations/dance-twirl",
        "scene": "Dance Twirl",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/dance-twirl/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/dance-twirl/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/dance-twirl/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/dance-twirl/ncmv.mp4"
      },
      {
        "id": "representations/drift-chicane",
        "scene": "Drift Chicane",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/drift-chicane/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/drift-chicane/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/drift-chicane/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/drift-chicane/ncmv.mp4"
      },
      {
        "id": "representations/drift-turn",
        "scene": "Drift Turn",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/drift-turn/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/drift-turn/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/drift-turn/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/drift-turn/ncmv.mp4"
      },
      {
        "id": "representations/kite-surf",
        "scene": "Kite Surf",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/kite-surf/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/kite-surf/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/kite-surf/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/kite-surf/ncmv.mp4"
      },
      {
        "id": "representations/motocross-jump",
        "scene": "Motocross Jump",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/motocross-jump/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/motocross-jump/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/motocross-jump/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/motocross-jump/ncmv.mp4"
      },
      {
        "id": "representations/parkour",
        "scene": "Parkour",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/parkour/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/parkour/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/parkour/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/parkour/ncmv.mp4"
      },
      {
        "id": "representations/soapbox",
        "scene": "Soapbox",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/soapbox/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/soapbox/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/soapbox/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/soapbox/ncmv.mp4"
      },
      {
        "id": "representations/stunt",
        "scene": "Stunt",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/stunt/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/stunt/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/stunt/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/stunt/ncmv.mp4"
      },
      {
        "id": "representations/surf",
        "scene": "Surf",
        "camera": "DAVIS",
        "aspect": 1.7791666666666666,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "poster": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/surf/poster.jpg",
        "input": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/surf/input.mp4",
        "rtv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/surf/rtv.mp4",
        "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/c483547ebd5ce245c93d33239a0faac877206281/project_page/media_20261026_representations_fullframe/representations/surf/ncmv.mp4"
      }
    ],
    "sampling_steps": [
      {
        "id": "sampling_steps/rtv",
        "scene": "Basketball 13 · RTV",
        "camera": "PStudio",
        "path": "sampling_steps/rtv",
        "aspect": 5.25,
        "frames": 49,
        "fps": 16,
        "duration": 3.0625,
        "kind": "single",
        "has_source": false,
        "subtitle": "Track4D-RTV · qualitative 50/4/2-step comparison",
        "labels": [
          "Track4D-RTV"
        ],
        "note": "Track4D-RTV; 448×256 landscape; same source and seed 42, shown left to right at 50, 4, and 2 denoising steps. Qualitative sampling comparison, not a benchmark result; the paper's separate Kubric 50/10/5 ablation does not measure these outputs.",
        "caption": "Track4D-RTV; 448×256 landscape; same source and seed 42, shown left to right at 50, 4, and 2 denoising steps. Qualitative sampling comparison, not a benchmark result; the paper's separate Kubric 50/10/5 ablation does not measure these outputs.",
        "reading_order": [
          50,
          4,
          2
        ],
        "text_burned_in": false
      },
      {
        "id": "sampling_steps/ncmv",
        "scene": "Basketball 13 · NCMV",
        "camera": "PStudio",
        "path": "sampling_steps/ncmv",
        "aspect": 3.0,
        "frames": 49,
        "fps": 16,
        "duration": 3.0625,
        "kind": "single",
        "has_source": false,
        "subtitle": "Track4D-NCMV (512×512 model) · qualitative 50/4/2-step comparison",
        "labels": [
          "Track4D-NCMV (512×512 model)"
        ],
        "note": "Track4D-NCMV (512×512 model); 512×512 square; same source and seed 42, shown left to right at 50, 4, and 2 denoising steps. Qualitative sampling comparison, not a benchmark result; the paper's separate Kubric 50/10/5 ablation does not measure these outputs.",
        "caption": "Track4D-NCMV (512×512 model); 512×512 square; same source and seed 42, shown left to right at 50, 4, and 2 denoising steps. Qualitative sampling comparison, not a benchmark result; the paper's separate Kubric 50/10/5 ablation does not measure these outputs.",
        "reading_order": [
          50,
          4,
          2
        ],
        "text_burned_in": false
      }
    ],
    "benchmarks": [
      {
        "id": "benchmarks/boxes_11",
        "scene": "PStudio",
        "camera": "PStudio",
        "path": "benchmarks/boxes_11",
        "kind": "comparison",
        "has_source": true,
        "source_label": "Ground truth",
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "aspect": 1.75,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "subtitle": "PStudio · source panel shows GT tracks",
        "caption": "PStudio: GT · TrackCraft3R · Track4D-Reg. STream3R geometry; each method uses its original scorer closed-form Sim(3) fit.",
        "note": "49 frames. Original all-query-visible scorer membership and all-time closed-form Sim(3) fitting retained; 120-query 3D FPS display selection occurs after fitting. Same annotated queries and GT cameras for all panels. 12-frame fading trails; no jump filter. Dataset credit: PStudio."
      },
      {
        "id": "benchmarks/cab_e_3rd_1",
        "scene": "PointOdyssey",
        "camera": "PointOdyssey",
        "path": "benchmarks/cab_e_3rd_1",
        "kind": "comparison",
        "has_source": true,
        "source_label": "Ground truth",
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "aspect": 1.75,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "subtitle": "PointOdyssey · source panel shows GT tracks",
        "caption": "PointOdyssey: GT · TrackCraft3R · Track4D-Reg. STream3R geometry; each method uses its original scorer closed-form Sim(3) fit.",
        "note": "49 frames. Original all-query-visible scorer membership and all-time closed-form Sim(3) fitting retained; 120-query 3D FPS display selection occurs after fitting. Same annotated queries and GT cameras for all panels. 12-frame fading trails; no jump filter. Dataset credit: PointOdyssey."
      },
      {
        "id": "benchmarks/fec654-3_obj_source_left_1",
        "scene": "Dynamic Replica",
        "camera": "Dynamic Replica",
        "path": "benchmarks/fec654-3_obj_source_left_1",
        "kind": "comparison",
        "has_source": true,
        "source_label": "Ground truth",
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "aspect": 1.75,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "subtitle": "Dynamic Replica · source panel shows GT tracks",
        "caption": "Dynamic Replica: GT · TrackCraft3R · Track4D-Reg. STream3R geometry; each method uses its original scorer closed-form Sim(3) fit.",
        "note": "49 frames. Original all-query-visible scorer membership and all-time closed-form Sim(3) fitting retained; 120-query 3D FPS display selection occurs after fitting. Same annotated queries and GT cameras for all panels. 12-frame fading trails; no jump filter. Dataset credit: Dynamic Replica. Artifact ds_mini is the established DR/DS naming."
      },
      {
        "id": "benchmarks/Apartment_release_clean_seq138_5",
        "scene": "ADT",
        "camera": "ADT",
        "path": "benchmarks/Apartment_release_clean_seq138_5",
        "kind": "comparison",
        "has_source": true,
        "source_label": "Ground truth",
        "labels": [
          "Track4D-Reg (ours)",
          "TrackCraft3R"
        ],
        "aspect": 1.75,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "subtitle": "ADT · source panel shows GT tracks",
        "caption": "ADT: GT · TrackCraft3R · Track4D-Reg. STream3R geometry; each method uses its original scorer closed-form Sim(3) fit.",
        "note": "49 frames. Original all-query-visible scorer membership and all-time closed-form Sim(3) fitting retained; 120-query 3D FPS display selection occurs after fitting. Same annotated queries and GT cameras for all panels. 12-frame fading trails; no jump filter. Dataset credit: ADT."
      }
    ],
    "benchmarks3d": [
      {
        "id": "benchmarks3d/boxes_11_rtv",
        "scene": "PStudio · boxes_11",
        "camera": "Shared scorer-aligned view",
        "path": "benchmarks3d/boxes_11_rtv",
        "panel_labels": [
          "Input",
          "St4RTrack",
          "TraceAnything",
          "Any4D",
          "TrackCraft3R",
          "Track4D-RTV"
        ],
        "kind": "single",
        "aspect": 2.6666666666666665,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "subtitle": "3D comparison · Track4D-RTV",
        "caption": "Reading order, top then bottom: Input, St4RTrack, TraceAnything, Any4D, TrackCraft3R, Track4D-RTV.",
        "note": "Fresh baseline inference from losslessly transported common cache RGB; camera-ready Track4D outputs. Each method uses its full 49-frame all-query closed-form Sim(3) fit to GT, before a common 100-query FPS display subset. One fixed 8° camera/framing for all methods; native model rasters retained. Clouds are the actual dense predicted trajectory fields, colored by reference-frame RGB; no denoising, jump filtering, per-method zoom or reused March movies. Collapsed/missing geometry remains visible. Dataset: PStudio."
      },
      {
        "id": "benchmarks3d/boxes_12_rtv",
        "scene": "PStudio · boxes_12",
        "camera": "Shared scorer-aligned view",
        "path": "benchmarks3d/boxes_12_rtv",
        "panel_labels": [
          "Input",
          "St4RTrack",
          "TraceAnything",
          "Any4D",
          "TrackCraft3R",
          "Track4D-RTV"
        ],
        "kind": "single",
        "aspect": 2.6666666666666665,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "subtitle": "3D comparison · Track4D-RTV",
        "caption": "Reading order, top then bottom: Input, St4RTrack, TraceAnything, Any4D, TrackCraft3R, Track4D-RTV.",
        "note": "Fresh baseline inference from losslessly transported common cache RGB; camera-ready Track4D outputs. Each method uses its full 49-frame all-query closed-form Sim(3) fit to GT, before a common 100-query FPS display subset. One fixed 8° camera/framing for all methods; native model rasters retained. Clouds are the actual dense predicted trajectory fields, colored by reference-frame RGB; no denoising, jump filtering, per-method zoom or reused March movies. Collapsed/missing geometry remains visible. Dataset: PStudio."
      },
      {
        "id": "benchmarks3d/Apartment_release_clean_seq138_5_rtv",
        "scene": "ADT · Apartment_release_clean_seq138_5",
        "camera": "Shared scorer-aligned view",
        "path": "benchmarks3d/Apartment_release_clean_seq138_5_rtv",
        "panel_labels": [
          "Input",
          "St4RTrack",
          "TraceAnything",
          "Any4D",
          "TrackCraft3R",
          "Track4D-RTV"
        ],
        "kind": "single",
        "aspect": 2.6666666666666665,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "subtitle": "3D comparison · Track4D-RTV",
        "caption": "Reading order, top then bottom: Input, St4RTrack, TraceAnything, Any4D, TrackCraft3R, Track4D-RTV.",
        "note": "Fresh baseline inference from losslessly transported common cache RGB; camera-ready Track4D outputs. Each method uses its full 49-frame all-query closed-form Sim(3) fit to GT, before a common 100-query FPS display subset. One fixed 8° camera/framing for all methods; native model rasters retained. Clouds are the actual dense predicted trajectory fields, colored by reference-frame RGB; no denoising, jump filtering, per-method zoom or reused March movies. Collapsed/missing geometry remains visible. Dataset: ADT."
      },
      {
        "id": "benchmarks3d/fec654-3_obj_source_left_1_rtv",
        "scene": "Dynamic Replica · fec654-3_obj_source_left_1",
        "camera": "Shared scorer-aligned view",
        "path": "benchmarks3d/fec654-3_obj_source_left_1_rtv",
        "panel_labels": [
          "Input",
          "St4RTrack",
          "TraceAnything",
          "Any4D",
          "TrackCraft3R",
          "Track4D-RTV"
        ],
        "kind": "single",
        "aspect": 2.6666666666666665,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "subtitle": "3D comparison · Track4D-RTV",
        "caption": "Reading order, top then bottom: Input, St4RTrack, TraceAnything, Any4D, TrackCraft3R, Track4D-RTV.",
        "note": "Fresh baseline inference from losslessly transported common cache RGB; camera-ready Track4D outputs. Each method uses its full 49-frame all-query closed-form Sim(3) fit to GT, before a common 100-query FPS display subset. One fixed 8° camera/framing for all methods; native model rasters retained. Clouds are the actual dense predicted trajectory fields, colored by reference-frame RGB; no denoising, jump filtering, per-method zoom or reused March movies. Collapsed/missing geometry remains visible. Dataset: Dynamic Replica."
      }
    ],
    "tracks3d": [
      {
        "id": "tracks3d/car-shadow",
        "scene": "Car Shadow",
        "camera": "DAVIS",
        "path": "tracks3d/car-shadow",
        "aspect": 1.7777777777777777,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "kind": "comparison",
        "has_source": false,
        "labels": [
          "Track4D-Reg · 3D",
          "Input video"
        ],
        "subtitle": "Sparse 3D trails over the input RGB point cloud",
        "caption": "Track4D-Reg · 3D render · input video. VGGT-Omega geometry; no GT or Sim(3).",
        "note": "Tracks are a display selection from predicted 3D motion, not an object mask. At most 120 queries, 12-frame fading trails, turbo by query x. No smoothing or jump filter. Fixed camera and focal/principal for all 49 frames. Framing: one fixed camera fitted to pooled 0.5%-99.5% projected valid input-cloud samples across all 49 frames; no per-frame/model reframing."
      },
      {
        "id": "tracks3d/cows",
        "scene": "Cows",
        "camera": "DAVIS",
        "path": "tracks3d/cows",
        "aspect": 1.7777777777777777,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "kind": "comparison",
        "has_source": false,
        "labels": [
          "Track4D-Reg · 3D",
          "Input video"
        ],
        "subtitle": "Sparse 3D trails over the input RGB point cloud",
        "caption": "Track4D-Reg · 3D render · input video. VGGT-Omega geometry; no GT or Sim(3).",
        "note": "Tracks are a display selection from predicted 3D motion, not an object mask. At most 120 queries, 12-frame fading trails, turbo by query x. No smoothing or jump filter. Fixed camera and focal/principal for all 49 frames. Framing: frame-0 input cloud 0.5%-99.5% projected bounds; no per-frame/model reframing."
      },
      {
        "id": "tracks3d/dance-twirl",
        "scene": "Dance Twirl",
        "camera": "DAVIS",
        "path": "tracks3d/dance-twirl",
        "aspect": 1.7777777777777777,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "kind": "comparison",
        "has_source": false,
        "labels": [
          "Track4D-Reg · 3D",
          "Input video"
        ],
        "subtitle": "Sparse 3D trails over the input RGB point cloud",
        "caption": "Track4D-Reg · 3D render · input video. VGGT-Omega geometry; no GT or Sim(3).",
        "note": "Tracks are a display selection from predicted 3D motion, not an object mask. At most 120 queries, 12-frame fading trails, turbo by query x. No smoothing or jump filter. Fixed camera and focal/principal for all 49 frames. Framing: one fixed camera fitted to pooled 0.5%-99.5% projected valid input-cloud samples across all 49 frames; no per-frame/model reframing."
      },
      {
        "id": "tracks3d/horsejump-high",
        "scene": "Horsejump High",
        "camera": "DAVIS",
        "path": "tracks3d/horsejump-high",
        "aspect": 1.7777777777777777,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "kind": "comparison",
        "has_source": false,
        "labels": [
          "Track4D-Reg · 3D",
          "Input video"
        ],
        "subtitle": "Sparse 3D trails over the input RGB point cloud",
        "caption": "Track4D-Reg · 3D render · input video. VGGT-Omega geometry; no GT or Sim(3).",
        "note": "Tracks are a display selection from predicted 3D motion, not an object mask. At most 120 queries, 12-frame fading trails, turbo by query x. No smoothing or jump filter. Fixed camera and focal/principal for all 49 frames. Framing: one fixed camera fitted to pooled 0.5%-99.5% projected valid input-cloud samples across all 49 frames; no per-frame/model reframing."
      },
      {
        "id": "tracks3d/kite-surf",
        "scene": "Kite Surf",
        "camera": "DAVIS",
        "path": "tracks3d/kite-surf",
        "aspect": 1.7777777777777777,
        "frames": 49,
        "fps": 12,
        "duration": 4.083333333333333,
        "kind": "comparison",
        "has_source": false,
        "labels": [
          "Track4D-Reg · 3D",
          "Input video"
        ],
        "subtitle": "Sparse 3D trails over the input RGB point cloud",
        "caption": "Track4D-Reg · 3D render · input video. VGGT-Omega geometry; no GT or Sim(3).",
        "note": "Tracks are a display selection from predicted 3D motion, not an object mask. At most 120 queries, 12-frame fading trails, turbo by query x. No smoothing or jump filter. Fixed camera and focal/principal for all 49 frames. Framing: frame-0 input cloud 0.5%-99.5% projected bounds; no per-frame/model reframing."
      }
    ]
  }
};

// Dense 3D tracks in the TrackCraft3R page style (tools/dense3d_delivery_20261025/REPORT.md); pinned HF folder.
window.TRACK4D_PAGE.sections.dense3d = [
  {
    "id": "dense3d/car-shadow/pair",
    "scene": "Car Shadow",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/car-shadow/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/soapbox/pair",
    "scene": "Soapbox",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/soapbox/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/blackswan/pair",
    "scene": "Blackswan",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/blackswan/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/cows/pair",
    "scene": "Cows",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/cows/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/rhino/pair",
    "scene": "Rhino",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/rhino/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/paragliding-launch/pair",
    "scene": "Paragliding Launch",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/paragliding-launch/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/stunt/pair",
    "scene": "Stunt",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/stunt/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/boat/pair",
    "scene": "Boat",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/boat/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/drift-chicane/pair",
    "scene": "Drift Chicane",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/drift-chicane/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/dance-twirl/pair",
    "scene": "Dance Twirl",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/dance-twirl/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/kite-surf/pair",
    "scene": "Kite Surf",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/kite-surf/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/horsejump-high/pair",
    "scene": "Horsejump High",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/horsejump-high/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d/parkour/pair",
    "scene": "Parkour",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/c79fdf2670b931cee1ea22f81b7443eed1d7b8e5/project_page/media_20261025_dense3d/dense3d/parkour/pair",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "subtitle": "Dense 3D tracks · Track4D-Reg (ours) | TrackCraft3R",
    "caption": "Shared queries, RGB point maps and 0°→20° orbit; full 0-to-t history. No GT, Sim(3), jump filtering or smoothing.",
    "note": "49 stored prediction frames held at 30 fps. Shared stride-4 query grid, top 9.5% by mean two-method maximum displacement; at most 2000. Only point clouds use depth-edge/component cleaning. No burned labels.",
    "panel_labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  }
];

// Dense 3D readouts (Track4D-RTV, -NCMV, -Reg singles 1280x720; RTV | TrackCraft3R pairs 1920x720); pinned HF folder media_20261026_dense3d_rtv.
window.TRACK4D_PAGE.sections.dense3d_readouts = [
  {
    "id": "dense3d_readouts/car-shadow/rtv",
    "scene": "Car Shadow",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/car-shadow/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/car-shadow/ncmv",
    "scene": "Car Shadow",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/car-shadow/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/car-shadow/reg",
    "scene": "Car Shadow",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/car-shadow/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/kite-surf/rtv",
    "scene": "Kite Surf",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/kite-surf/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/kite-surf/ncmv",
    "scene": "Kite Surf",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/kite-surf/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/kite-surf/reg",
    "scene": "Kite Surf",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/kite-surf/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/parkour/rtv",
    "scene": "Parkour",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/parkour/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/parkour/ncmv",
    "scene": "Parkour",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/parkour/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/parkour/reg",
    "scene": "Parkour",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/parkour/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/horsejump-high/rtv",
    "scene": "Horsejump High",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/horsejump-high/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/horsejump-high/ncmv",
    "scene": "Horsejump High",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/horsejump-high/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/horsejump-high/reg",
    "scene": "Horsejump High",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/horsejump-high/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/soapbox/rtv",
    "scene": "Soapbox",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/soapbox/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/soapbox/ncmv",
    "scene": "Soapbox",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/soapbox/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/soapbox/reg",
    "scene": "Soapbox",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/soapbox/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/paragliding-launch/rtv",
    "scene": "Paragliding Launch",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/paragliding-launch/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/paragliding-launch/ncmv",
    "scene": "Paragliding Launch",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/paragliding-launch/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/paragliding-launch/reg",
    "scene": "Paragliding Launch",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/paragliding-launch/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/stunt/rtv",
    "scene": "Stunt",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/stunt/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/stunt/ncmv",
    "scene": "Stunt",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/stunt/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/stunt/reg",
    "scene": "Stunt",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/stunt/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/boat/rtv",
    "scene": "Boat",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/boat/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/boat/ncmv",
    "scene": "Boat",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/boat/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/boat/reg",
    "scene": "Boat",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/boat/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/dance-twirl/rtv",
    "scene": "Dance Twirl",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/dance-twirl/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/dance-twirl/ncmv",
    "scene": "Dance Twirl",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/dance-twirl/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/dance-twirl/reg",
    "scene": "Dance Twirl",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/dance-twirl/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/blackswan/rtv",
    "scene": "Blackswan",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/blackswan/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/blackswan/ncmv",
    "scene": "Blackswan",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/blackswan/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/blackswan/reg",
    "scene": "Blackswan",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/blackswan/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/drift-chicane/rtv",
    "scene": "Drift Chicane",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/drift-chicane/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/drift-chicane/ncmv",
    "scene": "Drift Chicane",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/drift-chicane/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/drift-chicane/reg",
    "scene": "Drift Chicane",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/drift-chicane/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/rhino/rtv",
    "scene": "Rhino",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/rhino/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/rhino/ncmv",
    "scene": "Rhino",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/rhino/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/rhino/reg",
    "scene": "Rhino",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/rhino/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  },
  {
    "id": "dense3d_readouts/cows/rtv",
    "scene": "Cows",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/cows/rtv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV"
    ]
  },
  {
    "id": "dense3d_readouts/cows/ncmv",
    "scene": "Cows",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/cows/ncmv",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-NCMV"
    ]
  },
  {
    "id": "dense3d_readouts/cows/reg",
    "scene": "Cows",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/cows/reg",
    "aspect": 1.7777777777777777,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-Reg"
    ]
  }
];
window.TRACK4D_PAGE.sections.dense3d_rtv_tc3r = [
  {
    "id": "dense3d_readouts/car-shadow/rtv_tc3r",
    "scene": "Car Shadow",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/car-shadow/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/kite-surf/rtv_tc3r",
    "scene": "Kite Surf",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/kite-surf/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/parkour/rtv_tc3r",
    "scene": "Parkour",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/parkour/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/horsejump-high/rtv_tc3r",
    "scene": "Horsejump High",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/horsejump-high/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/soapbox/rtv_tc3r",
    "scene": "Soapbox",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/soapbox/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/paragliding-launch/rtv_tc3r",
    "scene": "Paragliding Launch",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/paragliding-launch/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/stunt/rtv_tc3r",
    "scene": "Stunt",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/stunt/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/boat/rtv_tc3r",
    "scene": "Boat",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/boat/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/dance-twirl/rtv_tc3r",
    "scene": "Dance Twirl",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/dance-twirl/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/blackswan/rtv_tc3r",
    "scene": "Blackswan",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/blackswan/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/drift-chicane/rtv_tc3r",
    "scene": "Drift Chicane",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/drift-chicane/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/rhino/rtv_tc3r",
    "scene": "Rhino",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/rhino/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  },
  {
    "id": "dense3d_readouts/cows/rtv_tc3r",
    "scene": "Cows",
    "camera": "DAVIS",
    "kind": "single",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/42a467af00b44cde3a458571529eaae3766fcf81/project_page/media_20261026_dense3d_rtv/dense3d/cows/rtv_tc3r",
    "aspect": 2.6666666666666665,
    "frames": 180,
    "fps": 30,
    "duration": 6,
    "labels": [
      "Track4D-RTV | TrackCraft3R"
    ],
    "panel_labels": [
      "Track4D-RTV",
      "TrackCraft3R"
    ],
    "panel_cols": 2
  }
];

// DAVIS in the wild: Track4D-Reg vs TrackCraft3R on the 13 DAVIS clips with STream3R geometry, drawn in the 2.1 benchmark style
// (track_style.py: 52-px query grid, turbo by query x, 12-frame trails, no jump filter). HF media_20261110_wild2d_style @ 66e80fe.
// Rendered on Civo job 74170: /scratch/shared/engs2907/logs/track4d_demos/page_wild2d_style_20261110/ (code/render_wild2d_style.py).
window.TRACK4D_PAGE.sections.wild2d = [
  {
    "id": "wild2d/blackswan",
    "scene": "Black swan",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/blackswan",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Black swan: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/parkour",
    "scene": "Parkour",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/parkour",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Parkour: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/horsejump-high",
    "scene": "Horse jump",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/horsejump-high",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Horse jump: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/drift-chicane",
    "scene": "Drift chicane",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/drift-chicane",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Drift chicane: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/dance-twirl",
    "scene": "Dance twirl",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/dance-twirl",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Dance twirl: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/cows",
    "scene": "Cows",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/cows",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Cows: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/kite-surf",
    "scene": "Kite surf",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/kite-surf",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Kite surf: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/soapbox",
    "scene": "Soapbox",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/soapbox",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Soapbox: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/rhino",
    "scene": "Rhino",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/rhino",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Rhino: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/paragliding-launch",
    "scene": "Paragliding launch",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/paragliding-launch",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Paragliding launch: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/stunt",
    "scene": "Stunt",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/stunt",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Stunt: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/boat",
    "scene": "Boat",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/boat",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Boat: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter."
  },
  {
    "id": "wild2d/car-shadow",
    "scene": "Car shadow",
    "camera": "DAVIS",
    "path": "https://huggingface.co/yslan/track4d-media/resolve/66e80fe4e391824540c54ca3eabdf089f29ae44d/project_page/media_20261110_wild2d_style/davis/car-shadow",
    "kind": "comparison",
    "has_source": true,
    "source_label": "Input",
    "labels": [
      "Track4D-Reg (ours)",
      "TrackCraft3R"
    ],
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "subtitle": "DAVIS · STream3R geometry · projected tracks",
    "caption": "Car shadow: input · TrackCraft3R · Track4D-Reg. Both methods use the same STream3R point maps and queries.",
    "note": "49 frames. Predicted 3D tracks projected into each frame with the STream3R cameras. Same 91 queries for both methods (one per 52-px grid cell, as in the benchmark views); 12-frame fading trails. No ground truth, Sim(3), smoothing or jump filter. Car shadow has 40 unique frames; the last frame is held."
  }
];

// Robot videos: Track4D-NCMV (separate 512x512 model, whole frame resized, 50 steps, seed 42); none of these source videos is on the Holo4D page.
// Pinned HF media_20261026_robot_ncmv @ d7cb15d (first 4) and media_20261110_robot_ncmv8 @ d3dfaba (last 4); both are
// verbatim copies of Codex's robot_quality_gate_20261026 exports.
window.TRACK4D_PAGE.sections.robot_ncmv = [
  {
    "id": "robot_ncmv/droid-iliad",
    "scene": "DROID · ILIAD",
    "camera": "DROID",
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "poster": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-iliad/poster.jpg",
    "input": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-iliad/input.mp4",
    "rtv": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-iliad/rtv.mp4",
    "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-iliad/ncmv.mp4"
  },
  {
    "id": "robot_ncmv/droid-rad",
    "scene": "DROID · RAD",
    "camera": "DROID",
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "poster": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-rad/poster.jpg",
    "input": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-rad/input.mp4",
    "rtv": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-rad/rtv.mp4",
    "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-rad/ncmv.mp4"
  },
  {
    "id": "robot_ncmv/droid-tri",
    "scene": "DROID · TRI",
    "camera": "DROID",
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "poster": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-tri/poster.jpg",
    "input": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-tri/input.mp4",
    "rtv": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-tri/rtv.mp4",
    "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/droid-tri/ncmv.mp4"
  },
  {
    "id": "robot_ncmv/figure-4",
    "scene": "Humanoid · Figure",
    "camera": "Casual",
    "aspect": 1.5373665480427046,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "poster": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/figure-4/poster.jpg",
    "input": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/figure-4/input.mp4",
    "rtv": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/figure-4/rtv.mp4",
    "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/d7cb15d1934110ccceae741eb7ab310eec13059b/project_page/media_20261026_robot_ncmv/representations/figure-4/ncmv.mp4"
  },
  {
    "id": "robot_ncmv/droid-iprl",
    "scene": "DROID · IPRL",
    "camera": "DROID",
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "poster": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/droid-iprl/poster.jpg",
    "input": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/droid-iprl/input.mp4",
    "rtv": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/droid-iprl/rtv.mp4",
    "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/droid-iprl/ncmv.mp4"
  },
  {
    "id": "robot_ncmv/figure-2",
    "scene": "Humanoid · Figure (hands)",
    "camera": "Casual",
    "aspect": 0.9606481481481481,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "poster": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/figure-2/poster.jpg",
    "input": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/figure-2/input.mp4",
    "rtv": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/figure-2/rtv.mp4",
    "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/figure-2/ncmv.mp4"
  },
  {
    "id": "robot_ncmv/droid-pennpal",
    "scene": "DROID · PennPAL",
    "camera": "DROID",
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "poster": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/droid-pennpal/poster.jpg",
    "input": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/droid-pennpal/input.mp4",
    "rtv": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/droid-pennpal/rtv.mp4",
    "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/droid-pennpal/ncmv.mp4"
  },
  {
    "id": "robot_ncmv/figure-7",
    "scene": "Humanoid · Figure (sorting)",
    "camera": "Casual",
    "aspect": 1.7777777777777777,
    "frames": 49,
    "fps": 12,
    "duration": 4.083333333333333,
    "poster": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/figure-7/poster.jpg",
    "input": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/figure-7/input.mp4",
    "rtv": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/figure-7/rtv.mp4",
    "ncmv": "https://huggingface.co/yslan/track4d-media/resolve/d3dfabaaad8887ece4505ff3b1878b09865c32dd/project_page/media_20261110_robot_ncmv8/representations/figure-7/ncmv.mp4"
  }
];
