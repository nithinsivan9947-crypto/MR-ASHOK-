var APP_DATA = {
  "scenes": [
    {
      "id": "0-tv-unit",
      "name": "tv unit",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.0998787573372553
      },
      "linkHotspots": [
        {
          "yaw": -0.7785355689832052,
          "pitch": 0.11983012276512994,
          "rotation": 4.71238898038469,
          "target": "1-wash"
        },
        {
          "yaw": -0.6784634172628117,
          "pitch": 0.021885729427108203,
          "rotation": 0,
          "target": "2-pooja-and-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-wash",
      "name": "wash",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2637836075059028
      },
      "linkHotspots": [
        {
          "yaw": 0.8629303779270288,
          "pitch": 0.11444805955196813,
          "rotation": 0,
          "target": "2-pooja-and-dining"
        },
        {
          "yaw": -2.7709129618359416,
          "pitch": 0.10588308250428824,
          "rotation": 4.71238898038469,
          "target": "0-tv-unit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-pooja-and-dining",
      "name": "pooja and dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.01665824210133593,
        "pitch": -0.048537737327647434,
        "fov": 1.0252916247340467
      },
      "linkHotspots": [
        {
          "yaw": -1.0091805148640205,
          "pitch": 0.16381106803431322,
          "rotation": 0,
          "target": "1-wash"
        },
        {
          "yaw": -0.49349296099756046,
          "pitch": 0.07974955680300155,
          "rotation": 4.71238898038469,
          "target": "3-bedroom-1"
        },
        {
          "yaw": -0.23563495820071978,
          "pitch": 0.05616307991053304,
          "rotation": 0,
          "target": "4-kitchen"
        },
        {
          "yaw": 2.7609750553276484,
          "pitch": -0.08592374075137243,
          "rotation": 0,
          "target": "6-first-floor-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bedroom-1",
      "name": "bedroom 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.0029554387077936894,
        "pitch": 0.012023944229198946,
        "fov": 1.009346335648321
      },
      "linkHotspots": [
        {
          "yaw": -1.5953390926053945,
          "pitch": 0.17943537466992687,
          "rotation": 4.71238898038469,
          "target": "2-pooja-and-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-kitchen",
      "name": "kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.010739309711318867,
        "pitch": -0.00104358101270563,
        "fov": 1.2484849694552933
      },
      "linkHotspots": [
        {
          "yaw": 1.750034843255989,
          "pitch": 0.04856355470025875,
          "rotation": 0,
          "target": "2-pooja-and-dining"
        },
        {
          "yaw": -1.7727317188680747,
          "pitch": 0.05402586450581026,
          "rotation": 0,
          "target": "5-work-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-work-area",
      "name": "work area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.016028533946904844,
        "pitch": 0.07008457974133186,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.9841751419824991,
          "pitch": 0.0018042207928825604,
          "rotation": 0,
          "target": "4-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-first-floor-living",
      "name": "first floor living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.0014245698189299105,
        "pitch": -0.003297475559470797,
        "fov": 1.046471651986787
      },
      "linkHotspots": [
        {
          "yaw": 0.48000142315851235,
          "pitch": 0.00865322667627666,
          "rotation": 0,
          "target": "7-bedroom-3"
        },
        {
          "yaw": -0.281681936222979,
          "pitch": 0.00024487686706109457,
          "rotation": 4.71238898038469,
          "target": "8-bedroom-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-bedroom-3",
      "name": "bedroom 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1054993325194167
      },
      "linkHotspots": [
        {
          "yaw": -1.568700730504606,
          "pitch": 0.1203239998089014,
          "rotation": 4.71238898038469,
          "target": "6-first-floor-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-bedroom-4",
      "name": "bedroom 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.009530806701643968,
        "pitch": -0.004133709693967091,
        "fov": 1.09460640265307
      },
      "linkHotspots": [
        {
          "yaw": -1.599955970548507,
          "pitch": 0.10645291887605701,
          "rotation": 4.71238898038469,
          "target": "6-first-floor-living"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
