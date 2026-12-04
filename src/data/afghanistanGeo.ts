// Afghanistan national boundary, hydrography and relief for the Platform hero 3D model.
//
// Coordinate frame (scene units), centred on the country's projected bounding box:
//   X = West (-3.4) -> East (3.4)
//   Z = North (-2.6326) -> South (2.6326)
//   1 scene unit = 191.65 km on the ground
//
// Projection: Lambert Conformal Conic (WGS84), standard parallels 31°N / 37°N,
// origin 34°N 67.7°E. Conformal, so the silhouette keeps its true shape and proportions.
//
// Data sources (projected and encoded offline; no hand-drawn geometry):
//   Outline  geoBoundaries gbOpen AFG ADM0 (public domain, 24,103 source vertices),
//            Douglas–Peucker simplified at 0.9 km (833 vertices; finer than one screen pixel).
//   Rivers   Natural Earth 1:10m rivers & lake centerlines (public domain): Helmand and
//            Harirud, clipped 6 km inside the national boundary.
//   Relief   5 arc-minute (~9 km) global elevation grid shipped with pvlib (Altitude.h5,
//            BSD-3), aggregated by Mapzen from SRTM, GMTED2010 and ETOPO1. Resampled with an
//            interpolating cubic spline to a 210 x 166 scene grid (28 m steps).
//            Real data, but coarse: landforms narrower than ~9 km are not represented.

export type Point2D = readonly [number, number];

export const AFGHANISTAN_KM_PER_UNIT = 191.65;

export const AFGHANISTAN_BOUNDS = {
  minX: -3.4,
  maxX: 3.4,
  minZ: -2.6326,
  maxZ: 2.6326,
} as const;

// National boundary ring (closed implicitly; last point connects to the first)
export const AFGHANISTAN_OUTLINE: readonly Point2D[] = [
  [-3.2035, 0.173], [-3.2249, 0.1669], [-3.241, 0.177], [-3.2361, 0.2153],
  [-3.2571, 0.2262], [-3.3562, 0.3185], [-3.3855, 0.3734], [-3.3667, 0.4371],
  [-3.3395, 0.6276], [-3.2978, 0.7564], [-3.2764, 0.9186], [-3.311, 1.0144],
  [-3.3082, 1.0441], [-3.3193, 1.097], [-3.3271, 1.2011], [-3.3151, 1.3308],
  [-2.8989, 1.4206], [-2.8668, 1.4651], [-2.8725, 1.5201], [-2.8574, 1.5448],
  [-2.8443, 1.6206], [-2.8504, 1.6222], [-2.8535, 1.6402], [-2.8497, 1.6566],
  [-2.8728, 1.6699], [-2.8765, 1.6847], [-2.869, 1.7375], [-3.3701, 2.2708],
  [-2.5821, 2.5955], [-2.1936, 2.5648], [-2.1608, 2.5761], [-2.1328, 2.5649],
  [-2.0168, 2.5593], [-1.7768, 2.6136], [-1.7451, 2.6326], [-1.7236, 2.625],
  [-1.7172, 2.6145], [-1.7309, 2.5992], [-1.7114, 2.5722], [-1.6856, 2.5724],
  [-1.6705, 2.5522], [-1.6248, 2.5512], [-1.6066, 2.539], [-1.5879, 2.5409],
  [-1.5796, 2.53], [-1.5727, 2.5386], [-1.5572, 2.5331], [-1.5601, 2.528],
  [-1.525, 2.5252], [-1.5247, 2.5176], [-1.5139, 2.5163], [-1.2646, 2.5559],
  [-0.6579, 2.3857], [-0.5955, 2.3162], [-0.6678, 2.2583], [-0.6522, 2.2434],
  [-0.6196, 2.1636], [-0.6174, 2.1315], [-0.6095, 2.1185], [-0.6126, 2.0926],
  [-0.6063, 2.0929], [-0.6079, 2.0767], [-0.5955, 2.056], [-0.6095, 2.0411],
  [-0.6004, 2.0198], [-0.624, 2.0095], [-0.6393, 1.9694], [-0.579, 1.7549],
  [-0.486, 1.7353], [-0.4289, 1.6783], [-0.4284, 1.6529], [-0.408, 1.6014],
  [-0.3901, 1.6072], [-0.3759, 1.6016], [-0.357, 1.5699], [-0.2965, 1.5454],
  [-0.2556, 1.5437], [-0.2455, 1.558], [-0.2626, 1.5753], [-0.2628, 1.5865],
  [-0.2525, 1.5841], [-0.2401, 1.6001], [-0.1978, 1.5802], [-0.1851, 1.5951],
  [-0.1458, 1.6012], [-0.1367, 1.6099], [-0.1252, 1.6019], [-0.1182, 1.6076],
  [-0.0817, 1.6046], [-0.0617, 1.5922], [-0.0342, 1.5909], [-0.0024, 1.5728],
  [0.0479, 1.5642], [0.0841, 1.5369], [0.1068, 1.5396], [0.119, 1.5266],
  [0.1156, 1.4939], [0.0976, 1.4842], [0.043, 1.4984], [0.0395, 1.4855],
  [0.0234, 1.4784], [0.0277, 1.465], [0.008, 1.4227], [0.0428, 1.4166],
  [0.0534, 1.4275], [0.08, 1.4282], [0.1519, 1.3636], [0.2096, 1.3544],
  [0.2563, 1.3212], [0.2572, 1.31], [0.2772, 1.2917], [0.3058, 1.2413],
  [0.31, 1.2519], [0.352, 1.2601], [0.3471, 1.2704], [0.3594, 1.2861],
  [0.433, 1.2868], [0.449, 1.2984], [0.4797, 1.2983], [0.4905, 1.3112],
  [0.501, 1.3099], [0.5133, 1.2876], [0.4519, 1.2914], [0.4356, 1.2827],
  [0.5062, 1.2415], [0.539, 1.2733], [0.5714, 1.2766], [0.5826, 1.3217],
  [0.6094, 1.3403], [0.6126, 1.362], [0.6373, 1.3691], [0.6458, 1.3787],
  [0.6531, 1.3699], [0.6809, 1.3734], [0.6966, 1.3461], [0.7146, 1.3587],
  [0.7268, 1.3568], [0.7364, 1.3385], [0.7744, 1.3143], [0.7813, 1.2861],
  [0.7942, 1.2784], [0.7905, 1.2646], [0.8114, 1.24], [0.8092, 1.2297],
  [0.8302, 1.2206], [0.8551, 1.1869], [0.8788, 1.1845], [0.8617, 1.1459],
  [0.8545, 1.1022], [0.8592, 1.0904], [0.8468, 1.058], [0.8495, 0.9411],
  [0.8268, 0.8763], [0.8462, 0.8349], [0.8968, 0.8153], [0.9188, 0.7671],
  [0.9304, 0.7599], [0.9213, 0.7351], [0.9243, 0.7189], [0.9156, 0.7189],
  [0.8978, 0.6957], [0.907, 0.6768], [0.9232, 0.6741], [0.9355, 0.6552],
  [0.9334, 0.6474], [0.9745, 0.6327], [0.9529, 0.6262], [0.9477, 0.5492],
  [0.9891, 0.5011], [1.0506, 0.5072], [1.0609, 0.5051], [1.0638, 0.4932],
  [1.0935, 0.4822], [1.102, 0.4953], [1.1317, 0.5034], [1.1557, 0.4973],
  [1.1626, 0.4811], [1.2018, 0.4756], [1.2249, 0.4285], [1.2377, 0.437],
  [1.2691, 0.4287], [1.2706, 0.4192], [1.2988, 0.4039], [1.3314, 0.3631],
  [1.3484, 0.3603], [1.3379, 0.3375], [1.3443, 0.3242], [1.3328, 0.3169],
  [1.3312, 0.3038], [1.3104, 0.3006], [1.3065, 0.2827], [1.2913, 0.2793],
  [1.2838, 0.2723], [1.2869, 0.2625], [1.2703, 0.2549], [1.2817, 0.1823],
  [1.2541, 0.1741], [1.2586, 0.153], [1.2528, 0.1359], [1.2269, 0.1411],
  [1.2041, 0.1308], [1.1825, 0.1313], [1.1663, 0.1133], [1.1581, 0.0751],
  [1.1416, 0.0653], [1.1375, 0.0378], [1.1133, 0.0234], [1.1132, -0.0005],
  [1.1331, -0.0106], [1.1265, -0.0315], [1.1326, -0.0431], [1.1691, -0.0415],
  [1.1777, -0.0494], [1.2224, -0.0273], [1.2521, -0.0317], [1.2768, -0.0129],
  [1.2876, -0.0166], [1.2956, -0.0092], [1.3155, -0.0151], [1.3546, -0.0031],
  [1.3842, -0.0071], [1.3919, 0.0026], [1.4181, 0.0075], [1.4298, 0.0011],
  [1.4443, 0.0047], [1.4607, -0.0067], [1.4907, -0.0019], [1.556, -0.009],
  [1.5903, -0.0228], [1.6006, -0.0164], [1.6228, -0.0306], [1.6199, -0.0397],
  [1.6305, -0.0375], [1.6447, -0.0513], [1.6617, -0.0499], [1.6756, -0.0672],
  [1.6972, -0.0682], [1.6936, -0.0996], [1.7211, -0.1325], [1.7173, -0.1549],
  [1.7239, -0.1671], [1.7143, -0.1754], [1.7394, -0.2473], [1.7113, -0.2526],
  [1.7172, -0.2716], [1.7052, -0.2867], [1.6912, -0.2888], [1.6824, -0.2806],
  [1.6648, -0.2955], [1.6542, -0.3235], [1.6602, -0.3291], [1.6569, -0.3436],
  [1.6703, -0.3674], [1.6917, -0.3743], [1.7059, -0.3999], [1.6907, -0.425],
  [1.6997, -0.442], [1.7198, -0.4494], [1.7366, -0.4708], [1.7537, -0.4722],
  [1.761, -0.4932], [1.7786, -0.5012], [1.7862, -0.5466], [1.8114, -0.5683],
  [1.8696, -0.5912], [1.8868, -0.6065], [1.8832, -0.6249], [1.9115, -0.6374],
  [1.8994, -0.6518], [1.8937, -0.6746], [1.9195, -0.7025], [1.9368, -0.7035],
  [1.9395, -0.7165], [1.9618, -0.7424], [1.9616, -0.7492], [1.9385, -0.7535],
  [1.8943, -0.8], [1.9455, -0.8792], [1.914, -0.9118], [1.9246, -0.9539],
  [1.878, -0.9713], [1.8667, -0.9843], [1.8691, -1.0022], [1.8852, -1.0096],
  [1.8813, -1.0163], [1.89, -1.0229], [1.8893, -1.0411], [1.8617, -1.0533],
  [1.8561, -1.0757], [1.8652, -1.0834], [1.8532, -1.0885], [1.8296, -1.1327],
  [1.8049, -1.1417], [1.8074, -1.1696], [1.7981, -1.1782], [1.7748, -1.1725],
  [1.7719, -1.1855], [1.7453, -1.1937], [1.7312, -1.2108], [1.715, -1.2164],
  [1.7247, -1.2449], [1.7413, -1.2534], [1.7358, -1.2575], [1.739, -1.2696],
  [1.7708, -1.2934], [1.7839, -1.2938], [1.7879, -1.3164], [1.804, -1.3174],
  [1.8238, -1.3322], [1.828, -1.3542], [1.8623, -1.3783], [1.8632, -1.3926],
  [1.8876, -1.3894], [1.8939, -1.4013], [1.8771, -1.4155], [1.9052, -1.4339],
  [1.9151, -1.4569], [1.9132, -1.4769], [1.9223, -1.4811], [1.9938, -1.4354],
  [2.0034, -1.4552], [1.9886, -1.4784], [1.9908, -1.4954], [2.0427, -1.5006],
  [2.0508, -1.5228], [2.0811, -1.53], [2.0932, -1.5408], [2.0938, -1.5509],
  [2.116, -1.5523], [2.1224, -1.5841], [2.1698, -1.5915], [2.1746, -1.6001],
  [2.1591, -1.6197], [2.1844, -1.6341], [2.1909, -1.6481], [2.2148, -1.642],
  [2.2304, -1.6506], [2.2312, -1.6587], [2.2505, -1.6544], [2.2706, -1.6688],
  [2.3083, -1.6686], [2.3355, -1.7001], [2.3767, -1.7144], [2.4075, -1.7074],
  [2.4232, -1.7187], [2.4342, -1.7124], [2.5053, -1.7157], [2.5171, -1.7358],
  [2.5562, -1.7276], [2.5678, -1.7423], [2.593, -1.7423], [2.6058, -1.7507],
  [2.6235, -1.7422], [2.6614, -1.752], [2.6784, -1.7393], [2.6897, -1.7525],
  [2.7041, -1.7455], [2.7234, -1.7599], [2.7443, -1.7536], [2.7594, -1.7607],
  [2.7892, -1.7479], [2.7913, -1.7587], [2.8036, -1.7586], [2.8152, -1.7706],
  [2.8269, -1.7647], [2.8572, -1.777], [2.8768, -1.7709], [2.8856, -1.7763],
  [2.9149, -1.7658], [2.926, -1.7869], [2.9492, -1.7808], [2.9574, -1.7743],
  [2.9516, -1.7607], [2.9727, -1.7588], [2.9906, -1.7387], [3.0249, -1.7354],
  [3.0325, -1.744], [3.0577, -1.7442], [3.0822, -1.7914], [3.1118, -1.7804],
  [3.1374, -1.7927], [3.1599, -1.8225], [3.1901, -1.8324], [3.1947, -1.8535],
  [3.2481, -1.8278], [3.2467, -1.8453], [3.2362, -1.8562], [3.256, -1.8737],
  [3.2423, -1.8796], [3.2417, -1.8947], [3.2242, -1.8866], [3.2206, -1.9163],
  [3.2035, -1.9305], [3.2167, -1.9441], [3.2069, -1.9619], [3.2184, -1.9713],
  [3.2207, -1.988], [3.2396, -1.9952], [3.2528, -1.9862], [3.2621, -2.0025],
  [3.2793, -2.0065], [3.287, -1.9928], [3.2963, -1.9912], [3.3174, -2.0195],
  [3.3333, -2.0222], [3.3663, -1.9829], [3.4, -1.9902], [3.3991, -2.0091],
  [3.3683, -2.0537], [3.3551, -2.0643], [3.31, -2.0777], [3.3009, -2.0899],
  [3.2785, -2.0713], [3.2675, -2.0752], [3.2452, -2.0669], [3.239, -2.0817],
  [3.2265, -2.0866], [3.2113, -2.0781], [3.197, -2.0948], [3.1986, -2.0834],
  [3.1852, -2.088], [3.1764, -2.0716], [3.149, -2.0902], [3.1292, -2.0744],
  [3.0936, -2.0812], [3.0893, -2.0694], [3.1002, -2.0581], [3.0766, -2.0343],
  [3.0569, -2.0364], [3.0323, -2.0212], [3.016, -2.0249], [3.0152, -2.0158],
  [3.0059, -2.009], [2.999, -2.0128], [2.9937, -2.003], [2.9703, -2.0061],
  [2.9654, -1.992], [2.9522, -1.9972], [2.9368, -1.9911], [2.92, -1.9792],
  [2.91, -1.9605], [2.888, -1.9665], [2.878, -1.9558], [2.8614, -1.9693],
  [2.8437, -1.9726], [2.8286, -1.9616], [2.8109, -1.9803], [2.8261, -1.9892],
  [2.8274, -2.0069], [2.8503, -2.0038], [2.8812, -2.0244], [2.8784, -2.0823],
  [2.8354, -2.0855], [2.8204, -2.0764], [2.7556, -2.0958], [2.7136, -2.0891],
  [2.693, -2.0731], [2.6881, -2.0844], [2.6609, -2.084], [2.6211, -2.0483],
  [2.5904, -2.0449], [2.584, -2.0265], [2.5719, -2.0197], [2.5652, -1.9966],
  [2.5031, -1.9752], [2.4642, -1.9387], [2.4403, -1.9367], [2.3849, -1.8308],
  [2.3836, -1.8134], [2.358, -1.8165], [2.313, -1.7961], [2.2908, -1.7923],
  [2.2654, -1.7992], [2.2298, -1.7873], [2.169, -1.7484], [2.1634, -1.7367],
  [2.1304, -1.713], [2.1245, -1.698], [2.1056, -1.6951], [2.0832, -1.6777],
  [2.0039, -1.5985], [1.9269, -1.5904], [1.9068, -1.6007], [1.8744, -1.6406],
  [1.8608, -1.6886], [1.8225, -1.7515], [1.82, -1.7901], [1.8033, -1.8175],
  [1.8101, -1.8342], [1.8087, -1.8747], [1.8167, -1.8862], [1.8125, -1.9006],
  [1.8242, -1.9109], [1.8344, -1.9591], [1.8246, -1.9716], [1.8256, -1.996],
  [1.8179, -2.0009], [1.8189, -2.011], [1.8282, -2.0132], [1.8299, -2.0398],
  [1.8397, -2.0557], [1.8234, -2.0917], [1.8268, -2.1281], [1.8372, -2.1452],
  [1.835, -2.1666], [1.8458, -2.1911], [1.8357, -2.2205], [1.8641, -2.2444],
  [1.8594, -2.3126], [1.8182, -2.3284], [1.7804, -2.3018], [1.7409, -2.2871],
  [1.7251, -2.3133], [1.7174, -2.3059], [1.7062, -2.3078], [1.7111, -2.3483],
  [1.722, -2.3638], [1.7162, -2.3771], [1.7267, -2.3806], [1.7305, -2.4106],
  [1.7431, -2.4385], [1.7563, -2.4477], [1.75, -2.468], [1.7566, -2.4758],
  [1.7503, -2.4841], [1.7532, -2.5022], [1.7347, -2.51], [1.7315, -2.5295],
  [1.697, -2.5318], [1.6651, -2.5511], [1.6551, -2.5747], [1.6451, -2.5839],
  [1.6288, -2.5852], [1.6272, -2.5944], [1.6094, -2.5893], [1.6051, -2.5802],
  [1.5925, -2.6166], [1.573, -2.6326], [1.5533, -2.6233], [1.5615, -2.6121],
  [1.5584, -2.6014], [1.5497, -2.6034], [1.5441, -2.5964], [1.5301, -2.6165],
  [1.5204, -2.6184], [1.5107, -2.6003], [1.4997, -2.6084], [1.4905, -2.603],
  [1.4739, -2.6095], [1.4678, -2.5924], [1.4318, -2.58], [1.4395, -2.5583],
  [1.422, -2.5458], [1.4027, -2.5442], [1.4012, -2.5071], [1.3743, -2.4832],
  [1.3562, -2.4352], [1.3583, -2.4125], [1.3247, -2.3982], [1.3179, -2.3841],
  [1.2953, -2.372], [1.2942, -2.3575], [1.2792, -2.3385], [1.2617, -2.331],
  [1.2599, -2.3213], [1.2486, -2.3264], [1.253, -2.3034], [1.2399, -2.3057],
  [1.2271, -2.2922], [1.213, -2.3062], [1.2079, -2.2972], [1.2158, -2.2501],
  [1.2593, -2.232], [1.2585, -2.215], [1.2681, -2.2049], [1.2643, -2.174],
  [1.2722, -2.1637], [1.2537, -2.134], [1.2561, -2.1129], [1.2329, -2.1097],
  [1.2365, -2.0971], [1.2276, -2.0964], [1.2319, -2.0873], [1.2167, -2.0897],
  [1.2133, -2.065], [1.206, -2.0688], [1.2013, -2.061], [1.1882, -2.0609],
  [1.1607, -2.0743], [1.144, -2.0737], [1.1324, -2.0849], [1.1164, -2.0825],
  [1.1078, -2.1068], [1.0939, -2.1148], [1.0589, -2.1039], [1.0458, -2.0835],
  [1.0169, -2.0951], [0.9589, -2.085], [0.9164, -2.0931], [0.9007, -2.0545],
  [0.8828, -2.0452], [0.8851, -2.0393], [0.8486, -2.0006], [0.8472, -1.97],
  [0.8574, -1.9562], [0.8502, -1.9389], [0.8631, -1.9314], [0.8664, -1.8907],
  [0.8855, -1.8864], [0.8619, -1.8473], [0.848, -1.8467], [0.8257, -1.8183],
  [0.7953, -1.804], [0.7704, -1.8274], [0.73, -1.8499], [0.7162, -1.8787],
  [0.6883, -1.8983], [0.662, -1.9335], [0.6304, -1.9415], [0.6286, -1.9269],
  [0.6418, -1.9107], [0.6346, -1.9029], [0.5989, -1.9315], [0.5864, -1.9179],
  [0.5997, -1.8963], [0.5933, -1.8889], [0.5852, -1.8897], [0.5738, -1.9141],
  [0.5512, -1.9026], [0.5278, -1.9091], [0.5316, -1.8879], [0.5255, -1.8836],
  [0.5164, -1.8903], [0.5116, -1.8672], [0.4749, -1.8551], [0.4631, -1.8413],
  [0.4477, -1.8421], [0.4251, -1.8275], [0.4076, -1.829], [0.4017, -1.8198],
  [0.4083, -1.8094], [0.3977, -1.8043], [0.3494, -1.8062], [0.3392, -1.7525],
  [0.3018, -1.7584], [0.2691, -1.7229], [0.2222, -1.7001], [0.1652, -1.762],
  [0.1648, -1.7838], [0.1378, -1.7818], [0.1184, -1.7915], [0.1125, -1.8106],
  [0.1158, -1.8417], [0.0804, -1.8742], [0.0634, -1.8793], [0.0476, -1.8737],
  [0.0357, -1.8831], [0.0144, -1.874], [-0.0039, -1.9006], [-0.0199, -1.9076],
  [-0.0429, -1.8806], [-0.1283, -1.8507], [-0.1536, -1.889], [-0.1931, -1.9041],
  [-0.1997, -1.9136], [-0.1988, -1.9354], [-0.2229, -1.9613], [-0.2455, -1.962],
  [-0.2742, -1.9767], [-0.3197, -1.951], [-0.3429, -1.9569], [-0.392, -1.954],
  [-0.4099, -1.934], [-0.4239, -1.9384], [-0.4328, -1.9572], [-0.4433, -1.9617],
  [-0.4799, -1.9399], [-0.5199, -1.9495], [-0.5337, -1.9385], [-0.5541, -1.942],
  [-0.5664, -1.9349], [-0.592, -1.9489], [-0.5984, -1.9599], [-0.6341, -1.9632],
  [-0.6404, -1.9809], [-0.6604, -1.9844], [-0.679, -2.0106], [-0.7124, -2.0095],
  [-0.733, -2.0252], [-0.7853, -2.0347], [-0.8037, -2.056], [-0.8193, -2.0623],
  [-0.8181, -2.0713], [-0.8224, -2.0633], [-0.8466, -2.0654], [-0.8752, -2.01],
  [-0.8779, -1.9526], [-0.931, -1.893], [-1.053, -1.8927], [-1.0708, -1.9038],
  [-1.0882, -1.8957], [-1.1152, -1.9021], [-1.1818, -1.8877], [-1.2921, -1.8295],
  [-1.2754, -1.7192], [-1.3636, -1.5565], [-1.3591, -1.4428], [-1.3819, -1.4069],
  [-1.387, -1.3915], [-1.4284, -1.3511], [-1.4517, -1.3305], [-1.4906, -1.324],
  [-1.5132, -1.3123], [-1.5292, -1.2803], [-1.5383, -1.2868], [-1.5514, -1.2802],
  [-1.5632, -1.2903], [-1.5829, -1.2885], [-1.6104, -1.2665], [-1.6191, -1.2705],
  [-1.6363, -1.2558], [-1.6334, -1.1944], [-1.67, -1.2186], [-1.8048, -1.1838],
  [-1.8687, -1.1767], [-1.8862, -1.1496], [-1.9956, -1.128], [-2.0822, -1.135],
  [-2.0789, -1.1273], [-2.0862, -1.1262], [-2.0931, -1.1084], [-2.0794, -1.099],
  [-2.077, -1.0787], [-2.053, -1.0574], [-2.0512, -1.047], [-2.037, -1.0444],
  [-2.0262, -1.0318], [-2.1008, -0.9939], [-2.0973, -0.9542], [-2.0859, -0.9501],
  [-2.0955, -0.9317], [-2.0922, -0.9201], [-2.1039, -0.8778], [-2.1434, -0.8802],
  [-2.1402, -0.8701], [-2.1481, -0.8759], [-2.1826, -0.86], [-2.2029, -0.8482],
  [-2.2043, -0.8398], [-2.2108, -0.8418], [-2.223, -0.8238], [-2.2665, -0.8099],
  [-2.2832, -0.7832], [-2.2856, -0.7904], [-2.2923, -0.7827], [-2.3196, -0.7803],
  [-2.3327, -0.7672], [-2.3407, -0.7842], [-2.3557, -0.7759], [-2.3684, -0.7847],
  [-2.3795, -0.8076], [-2.3889, -0.8039], [-2.402, -0.8117], [-2.4879, -0.7296],
  [-2.4909, -0.8033], [-2.5015, -0.8263], [-2.5534, -0.8558], [-2.5928, -0.912],
  [-2.6374, -0.9259], [-2.7281, -0.9063], [-2.8177, -0.9263], [-2.9021, -0.9994],
  [-2.9085, -1.0084], [-2.9011, -1.018], [-2.9149, -1.0286], [-2.912, -1.0398],
  [-2.9537, -1.0375], [-2.9623, -1.0233], [-2.96, -0.985], [-2.9905, -0.9405],
  [-2.9889, -0.9277], [-3.0086, -0.9164], [-3.0027, -0.9013], [-3.0153, -0.8921],
  [-3.011, -0.8538], [-3.0268, -0.8455], [-3.0279, -0.851], [-3.0498, -0.8516],
  [-3.0586, -0.8406], [-3.0571, -0.8146], [-3.0477, -0.8089], [-3.0649, -0.7869],
  [-3.051, -0.7799], [-3.0549, -0.7753], [-3.0429, -0.7613], [-3.0459, -0.7492],
  [-3.0402, -0.7459], [-3.047, -0.7426], [-3.0406, -0.7329], [-3.0534, -0.7291],
  [-3.0617, -0.6992], [-3.0572, -0.6889], [-3.0692, -0.6748], [-3.0654, -0.6693],
  [-3.0734, -0.6537], [-3.0842, -0.6484], [-3.0799, -0.6348], [-3.0885, -0.6317],
  [-3.0779, -0.6168], [-3.0848, -0.6134], [-3.0936, -0.5651], [-3.1209, -0.5295],
  [-3.1248, -0.4846], [-3.1347, -0.4722], [-3.1616, -0.4756], [-3.1764, -0.4446],
  [-3.1989, -0.4308], [-3.2148, -0.4342], [-3.2544, -0.4226], [-3.2248, -0.3929],
  [-3.2093, -0.3555], [-3.2084, -0.3348], [-3.1722, -0.2934], [-3.2884, -0.3063],
  [-3.297, -0.2831], [-3.3398, -0.2515], [-3.4, -0.1785], [-3.3642, -0.0249],
  [-3.3793, 0.0258], [-3.3418, 0.1217], [-3.3214, 0.1449], [-3.2162, 0.1469],
  [-3.1937, 0.1639],
];

export interface RiverLine {
  readonly name: string;
  readonly points: readonly Point2D[];
}

// Major rivers with an accurate public source at this scale
export const AFGHANISTAN_RIVER_LINES: readonly RiverLine[] = [
  {
    name: 'Helmand',
    points: [
      [0.4506, -0.3412], [0.3941, -0.3141], [0.3788, -0.2913], [0.3444, -0.3068],
      [0.2339, -0.297], [0.188, -0.266], [0.092, -0.2465], [-0.0082, -0.2032],
      [-0.056, -0.1556], [-0.1124, -0.1286], [-0.1568, -0.0688], [-0.1378, -0.0177],
      [-0.1492, 0.0165], [-0.1919, 0.0183], [-0.3152, 0.1401], [-0.3726, 0.1473],
      [-0.3948, 0.1667], [-0.4234, 0.1564], [-0.5446, 0.2486], [-0.5661, 0.2504],
      [-0.6015, 0.2795], [-0.6121, 0.3289], [-0.6723, 0.3382], [-0.7252, 0.3906],
      [-0.7265, 0.4212], [-0.8048, 0.5203], [-0.845, 0.523], [-0.8896, 0.5647],
      [-0.9768, 0.598], [-0.9823, 0.6326], [-1.0084, 0.6534], [-1.0079, 0.6893],
      [-1.0268, 0.7351], [-1.0925, 0.8373], [-1.0965, 0.8924], [-1.1235, 0.9369],
      [-1.1995, 0.9571], [-1.2075, 0.9377], [-1.2539, 0.9715], [-1.2768, 1.0204],
      [-1.3295, 1.0683], [-1.3885, 1.1786], [-1.5814, 1.3144], [-1.5879, 1.4117],
      [-1.5756, 1.4499], [-1.6723, 1.5933], [-1.6872, 1.6445], [-1.6786, 1.6764],
      [-1.7217, 1.7585], [-1.7375, 1.8564], [-1.8021, 1.9472], [-1.8563, 1.96],
      [-1.9848, 1.9245], [-2.0732, 1.966], [-2.1567, 2.0388], [-2.1903, 2.0452],
      [-2.2562, 2.0994], [-2.3515, 2.0972], [-2.5118, 2.1412], [-2.5542, 2.1411],
      [-2.6822, 2.0968], [-2.7391, 2.0629], [-2.8219, 2.0434], [-2.8563, 2.0171],
      [-2.8784, 1.9686], [-2.8638, 1.8956], [-2.8618, 1.7946], [-2.8716, 1.7809],
    ],
  },
  {
    name: 'Hari Rud',
    points: [
      [-0.4467, -0.3763], [-0.501, -0.3687], [-0.544, -0.3786], [-0.5616, -0.401],
      [-0.6277, -0.3982], [-0.7122, -0.3637], [-0.7744, -0.3632], [-0.8422, -0.3383],
      [-0.903, -0.3316], [-0.9384, -0.3524], [-1.003, -0.3297], [-1.0637, -0.3401],
      [-1.1813, -0.325], [-1.1973, -0.3036], [-1.3455, -0.2789], [-1.4275, -0.2813],
      [-1.4441, -0.27], [-1.586, -0.2548], [-1.7952, -0.2422], [-2.0799, -0.2894],
      [-2.191, -0.2267], [-2.2458, -0.2095], [-2.3593, -0.2427], [-2.513, -0.2338],
      [-2.5789, -0.259], [-2.6195, -0.2534], [-2.6575, -0.2669], [-2.6906, -0.2968],
      [-2.8782, -0.3393], [-2.9391, -0.3806], [-3.0048, -0.4681], [-3.0626, -0.5014],
      [-3.0717, -0.5408],
    ],
  },
];

export const AFGHANISTAN_RIVERS: readonly (readonly Point2D[])[] =
  AFGHANISTAN_RIVER_LINES.map((r) => r.points);

// ---------------------------------------------------------------------------
// Boundary queries (spatially indexed so mesh building stays fast)
// ---------------------------------------------------------------------------
const OUTLINE_N = AFGHANISTAN_OUTLINE.length;
const BAND_COUNT = 96;
const BAND_H = (AFGHANISTAN_BOUNDS.maxZ - AFGHANISTAN_BOUNDS.minZ) / BAND_COUNT;

let edgeBands: number[][] | null = null;
function getEdgeBands(): number[][] {
  if (edgeBands) return edgeBands;
  const bands: number[][] = Array.from({ length: BAND_COUNT }, () => []);
  for (let i = 0; i < OUTLINE_N; i++) {
    const za = AFGHANISTAN_OUTLINE[i][1];
    const zb = AFGHANISTAN_OUTLINE[(i + 1) % OUTLINE_N][1];
    const lo = Math.max(0, Math.floor((Math.min(za, zb) - AFGHANISTAN_BOUNDS.minZ) / BAND_H));
    const hi = Math.min(
      BAND_COUNT - 1,
      Math.floor((Math.max(za, zb) - AFGHANISTAN_BOUNDS.minZ) / BAND_H),
    );
    for (let b = lo; b <= hi; b++) bands[b].push(i);
  }
  edgeBands = bands;
  return bands;
}

export function isInsideAfghanistan(x: number, z: number): boolean {
  const b = AFGHANISTAN_BOUNDS;
  if (x < b.minX || x > b.maxX || z < b.minZ || z > b.maxZ) return false;
  const band = getEdgeBands()[Math.min(BAND_COUNT - 1, Math.floor((z - b.minZ) / BAND_H))];
  let inside = false;
  for (let k = 0; k < band.length; k++) {
    const i = band[k];
    const [xi, zi] = AFGHANISTAN_OUTLINE[i];
    const [xj, zj] = AFGHANISTAN_OUTLINE[(i + 1) % OUTLINE_N];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function segDist2(
  x: number,
  z: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
): number {
  const vx = bx - ax;
  const vz = bz - az;
  const l2 = vx * vx + vz * vz;
  let t = l2 > 0 ? ((x - ax) * vx + (z - az) * vz) / l2 : 0;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  const dx = x - (ax + t * vx);
  const dz = z - (az + t * vz);
  return dx * dx + dz * dz;
}

const CELL = 0.12;
const GRID_X0 = AFGHANISTAN_BOUNDS.minX - CELL;
const GRID_Z0 = AFGHANISTAN_BOUNDS.minZ - CELL;
const GRID_NX = Math.ceil((AFGHANISTAN_BOUNDS.maxX - GRID_X0) / CELL) + 2;
const GRID_NZ = Math.ceil((AFGHANISTAN_BOUNDS.maxZ - GRID_Z0) / CELL) + 2;

let segGrid: number[][] | null = null;
function getSegGrid(): number[][] {
  if (segGrid) return segGrid;
  const grid: number[][] = Array.from({ length: GRID_NX * GRID_NZ }, () => []);
  for (let i = 0; i < OUTLINE_N; i++) {
    const [ax, az] = AFGHANISTAN_OUTLINE[i];
    const [bx, bz] = AFGHANISTAN_OUTLINE[(i + 1) % OUTLINE_N];
    const i0 = Math.floor((Math.min(ax, bx) - GRID_X0) / CELL);
    const i1 = Math.floor((Math.max(ax, bx) - GRID_X0) / CELL);
    const j0 = Math.floor((Math.min(az, bz) - GRID_Z0) / CELL);
    const j1 = Math.floor((Math.max(az, bz) - GRID_Z0) / CELL);
    for (let j = j0; j <= j1; j++) {
      for (let ii = i0; ii <= i1; ii++) grid[j * GRID_NX + ii].push(i);
    }
  }
  segGrid = grid;
  return grid;
}

export function distanceToAfghanistanBorder(x: number, z: number): number {
  const ci = Math.floor((x - GRID_X0) / CELL);
  const cj = Math.floor((z - GRID_Z0) / CELL);
  let best = Infinity;
  if (ci < 0 || cj < 0 || ci >= GRID_NX || cj >= GRID_NZ) {
    for (let i = 0; i < OUTLINE_N; i++) {
      const [ax, az] = AFGHANISTAN_OUTLINE[i];
      const [bx, bz] = AFGHANISTAN_OUTLINE[(i + 1) % OUTLINE_N];
      const d2 = segDist2(x, z, ax, az, bx, bz);
      if (d2 < best) best = d2;
    }
    return Math.sqrt(best);
  }
  const grid = getSegGrid();
  const maxR = Math.max(GRID_NX, GRID_NZ);
  for (let r = 0; r <= maxR; r++) {
    for (let j = cj - r; j <= cj + r; j++) {
      if (j < 0 || j >= GRID_NZ) continue;
      const edgeRow = j === cj - r || j === cj + r;
      for (let i = ci - r; i <= ci + r; i += edgeRow ? 1 : 2 * r || 1) {
        if (i < 0 || i >= GRID_NX) continue;
        const cell = grid[j * GRID_NX + i];
        for (let k = 0; k < cell.length; k++) {
          const s = cell[k];
          const [ax, az] = AFGHANISTAN_OUTLINE[s];
          const [bx, bz] = AFGHANISTAN_OUTLINE[(s + 1) % OUTLINE_N];
          const d2 = segDist2(x, z, ax, az, bx, bz);
          if (d2 < best) best = d2;
        }
      }
    }
    // Any segment not yet visited lies at least r * CELL away
    if (best <= r * CELL * (r * CELL)) break;
  }
  return Math.sqrt(best);
}

/** True when any boundary segment lies within `r` of the point (r must be < CELL). */
function isNearBorder(x: number, z: number, r: number): boolean {
  const grid = getSegGrid();
  const r2 = r * r;
  const i0 = Math.max(0, Math.floor((x - r - GRID_X0) / CELL));
  const i1 = Math.min(GRID_NX - 1, Math.floor((x + r - GRID_X0) / CELL));
  const j0 = Math.max(0, Math.floor((z - r - GRID_Z0) / CELL));
  const j1 = Math.min(GRID_NZ - 1, Math.floor((z + r - GRID_Z0) / CELL));
  for (let j = j0; j <= j1; j++) {
    for (let i = i0; i <= i1; i++) {
      const cell = grid[j * GRID_NX + i];
      for (let k = 0; k < cell.length; k++) {
        const s = cell[k];
        const [ax, az] = AFGHANISTAN_OUTLINE[s];
        const [bx, bz] = AFGHANISTAN_OUTLINE[(s + 1) % OUTLINE_N];
        if (segDist2(x, z, ax, az, bx, bz) <= r2) return true;
      }
    }
  }
  return false;
}

export function distanceToRivers(x: number, z: number): number {
  let best = Infinity;
  for (const river of AFGHANISTAN_RIVERS) {
    for (let i = 0; i < river.length - 1; i++) {
      const [ax, az] = river[i];
      const [bx, bz] = river[i + 1];
      const d2 = segDist2(x, z, ax, az, bx, bz);
      if (d2 < best) best = d2;
    }
  }
  return Math.sqrt(best);
}

// ---------------------------------------------------------------------------
// Real terrain relief (elevation grid sampled with an interpolating Catmull-Rom cubic,
// so ridge crests and valley floors keep their source values)
// ---------------------------------------------------------------------------
const DEM_X0 = -3.65;
const DEM_Z0 = -2.8826;
const DEM_STEP = 0.035;
const DEM_NX = 210;
const DEM_NZ = 166;
const DEM_METRES_PER_STEP = 28;
// prettier-ignore
const DEM_B64 = [
  'BAQEBAQEBAQFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcHBwgJCQkJCQoKCgoK',
  'CwsLCwwMDA0NDg8PDxAQERESEhIUFhgbHyMpLzROa3x3Z2BreW9dbop/eHyEg3ppW2FscXdrVlNsbmBeamBRTD4zRFtaX25+',
  'g3ltZGBjb4iQfnl2dYmTnZ+ks7ennbS1srCtr6ussKuimpKSl5mqsrKrqJ+dqKKapKSZnqeekIF4iJ2Oen+IinZkBAQEBAQE',
  'BAQFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcICAkJCQkJCQkKCgoKCgsLCwwM',
  'DA0NDQ4ODw8QEBESExMWGBwhJSovPkxWZHhzXExXZFlYc4Z9aGp9eWxhTUVUYmxpUFNiV0xaYEw4Nzk4SVxZYHB6ZltXU2Zx',
  'anp7dXx4dn+Ij5Ofsq6fo6+0sa+xtrGtrKadmJWXmJqgo6mopJqZqKWdp6eeoqeclYt9krmvmKGenJJ8BAQEBAQEBAUFBQUF',
  'BQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcICAgICAkJCQoKCQoLCwsLCwwMDA0NDQ4O',
  'Dw8QEBESEhQXHiYxO0BDTFlYYnRyXUhHTVNneHRsWlZqZllUQjpOX2JiTklLUFNUTz00Q1FPSklHWW5kUFNdZ3qEeGtphJiZ',
  'iYCNmJWco5OWrKqvp6KhoaOhoqWdlZumpp6bn6OinpaUnqGfo6ShpKafmJGFjLbKwLmkmpqGBAQEBAQEBQUFBQUFBQUFBQUF',
  'BQUFBQYGBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcHBwcHBwcHCAgICAkJCgoJCQoLCwsLCwsMDAwNDQ4ODw8QEBES',
  'ExYcJjRHVFVVUVRgb3lzX0o7QFlsa2FWUktUTkZEPEBWXVZQSD5DV1hLPzU+U1tfVUtIUFZST1lqcniLinV1fY2ZmJKVn5SF',
  'gH2XtK6zpJmXkpKVl52XjqGwsqehpqalpZ2XmZqalZidn6Ghn5yQhZm0xbmejYZ8BAQEBAUFBQUFBQUFBQUFBQUFBQUGBgYG',
  'BgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHBwcHCAgICAkJCgoJCQoLCwoLCwsMDAwMDQ4PDxARERITFxwlKzpR',
  'V1JST1VtcoJ1W0c1PldWUFJDP0BJOzMzMT5NS0E6PT1OWE1GOjdKTktaX11YT0dVXWRwcHmOjIWJfYiRn56RgnN1hIqSsbnD',
  'taWmm42TmJCMjqmwsKmnqaOeoKKgm5aSjIqSlZiepKech4WTtbafkpOKBAQEBQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYG',
  'BgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcHBwcHCAgICAgJCgoKCgoKCgoLCwsMDAwNDQ4PEBEREhQXHSEnKjJARkhJTWNo',
  'Wm5lW0ozPU5AODguLDU4LionJy81Mi0tOj9ESlFJP0dIPUNOWFtZWF5pbXFtbICIgImTipWaoo91a3CHmpqXtMbLv7Gqmo6d',
  'o46FmrGvq6qtqqGbmJqclI+Oi4iLjpacn6egjoaLpLGmnZ6QBAQEBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgYH',
  'BwcHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgJCQoKCgoKCgoLCwsMDA0NDg8QERITFBYZHiEkKS82P0hNVWRcU1RLUEcw',
  'MjkvJyMfICgmIyMfHyEhISMpNjk8SE9BRUw+OkROVFBTZXF0enhjYG1mc4eWkpyml29hd4+dnpqktcK+uKiWkZqkno+Npq+1',
  't7W1r6mnnpSQio2TlJGRk5ecoaSXjpSYnqeqpZmJBAQEBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgcGBgcHBwcHBwcH',
  'BwcHBwcHBwcHBwcHBwgICAgICAgICAgJCAkKCgoKCgoLCwsMDQ0ODxAQEhQVFxoaGyEkLTpBR09XWlVcaExBQTgrIyEeHhwa',
  'HR8fHhsbGx0fISYrLy89SUA2QkI3P0ZNTElWa3V6d2ZRTVFKXXyOjpqLa2iDlJCIiZaorKqhoJSFj6Cjm5eaqq6wt7WtrK+s',
  'qqCQkJeanZucn5uapKCPkrW2p6WtqpuQBQUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcH',
  'BwcHBwcHCAgICAgICAgICAkICAgKCQkKCwoKCwwNDg8PDxAREhUXGh8fHyYrMz1ERUhOSlNpYFFZSTAjGxcXFxcbICMmIB0c',
  'HSUqKywuKCw6NjU4NzU3PkJDQUphZXN9ZFBOSVFSU2d2hYFpZXyNiYKEiY2bp5mHgYaTmpmdo56eo6mkqKmjpq2qpaSVkJeX',
  'l5qfpZ6Wn5uNmMnLs6uwrqKbBQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcH',
  'CAgICAgICAgICAkICAkJCQkKCgoLDAwODg8QEBESFBcZGyAiISUqLzQ6PD5CSV1iSlNmSyseFxUVFRgeIygnJCIiKS8rKCgq',
  'IyQrLjg1LC81OTo7QlVnYG9xTFNoWGx2aVpfcmJjf4l+eYeYnJCXmoF6e4KVoqWim5GTmJmanJyeo6akm5uRiY6OjpWeop+Y',
  'm5iPlrfBtK+wq6GWBQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHCAgICAgI',
  'CAgICAgICAgJCQkJCgsLDAwODQ8QERITFhkbHSAiISInKy4zNztFVl1NPElRPCYbFRQUFh0hJSgmKigpMS4hHSEoKiElMDYt',
  'Ji40NDY5SVxiZ2lVS2p3XmeBjXBoVll5fHJ+kaGjoJyfhXOCj42LlZ6ZlpabpaGXlpaYn6GcmpCHhImJipCXmJeZn6CZjpeh',
  'pKiqpJmNBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgICAgI',
  'CAgICQkJCwwKCwwNDQ4QEBIVFxodHiEjJCYsNDY4NztOUkU9OTQuKB8XExMTGCAjKCUoMCwpKiMYFiEtNicuLiglJy8zMjU7',
  'TlhYcmNCW4F7bGd7lIt9WVZtcHCInpuPg5SVdYObpaCMioyKmamvsaufmZyalZWRkIiJjI6MioqNi42Un6iii4B/hpqnoJ+b',
  'BQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgICAgICAgICQkJ',
  'CgoJCgsMDA0ODxIVFxsdHyImKjM3P0E5MTM7OTEwMSggHRkUExIUGiAlKyIkMCoiIRsUFyMuLissJyQjJy8vLzE6UU1XdFpE',
  'aoeCgnt+jJWFZVtndoSVoYp1dHp7eYefrqaco56doK2zq6qmo6ijlpKSkYmNmJaNiIWFhYiNlqKlkX1vcYyhmKuoBQUFBQUF',
  'BQUFBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwgICAgICAgICAgICAgICAgICAgICQkKCwsL',
  'CwwNDhATFxscHyInLTY8QkQ9MikmJSUlJiIdGBQSEhIXHSApKRwkLyMZGhYUHiksISMhIiMjKCsoLC08UEhnZkdQbn+LjIGL',
  'lpB6XWqFj5KWmX9ygnh1i5KXqKqkrK6vp6OrsLCnp7KrpJ+en5ONmZuPioqKiIiOk5mkn4h1coWVi6ehBQUFBQUFBQUGBgYG',
  'BgYGBgYGBgYGBwcHBwcHBwcHBwcIBwcHBwcHBwcHBwcHBwcHBwcHBwgICAgICAgICAgICAgICAgICAgICAkKCwsLCwwMDhAT',
  'FxseHyImLDE5PkBCNSMiIh8dHh0YFBMRERMZIScqIBktMBwUFhIYJiclHBgZISIhJiQiKi5DSkJZUkRdeIGMh4STlYFqYH6U',
  'ko5/fXSDlZSPmqWdn66lpa6vpqGos7KqrLCppqSko5qQk5iWkpaXk46OlZikqpqCdX+Lfo2KBQUFBQUFBQUGBgYGBgYGBgYG',
  'BgYHBwcHBwcHBwcHBwgICAgICAgIBwgICAgIBwcHBwcHBwgICAgICAgICAgICAgICAgICAgICAkJCgoKCwwNDxIUFxwfISQl',
  'KC45PDw6LB8jIxwbHRgTEhIQEBQbJzUlFSE3LxoTEREeKRkdHBYeJB8dIBweKzVKQDpBUFZjd39/foWUjnNcY3t6cXZzbHGB',
  'jJefnaauqKuoqKmjnaevsK6qqaWhm5qdnJyalZaZmp+gnpWKkp2mraiTdneGfnaBBQUFBQUFBQYGBgYGBgYGBgYGBgYHBwcH',
  'BwcHBwcHCAgICAgICAgICAgICAgICAcIBwcHBwgICAgICAgICAgICAgICAgICQkJCQkJCQoKCgwNDxESFRsfICMkIyw6QTgs',
  'Ix0fIBsaGBMRERAQEhYdLTocFCw3JxcRDhEdIRghHBcjJRwbHBcdK0BJMy9Oam1iY21wfIeShWxeZGhlYmR4foCFkZ+oqKyx',
  'r66mo6GdmKWtqqiim5eXlJOVlpufnZybm56dm5WLjp2nqqyfgXF+h3Z9BgYGBQUGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwgI',
  'CAgICAgICAgICAgICAgICAgIBwcHBwgICAgICAgICAgICAgICAgICQkJCQkJCQoKCgwODxAPExkbHCEgJjtCQDIiHRsaGxoX',
  'ExEREBARFBgfLzEVGTIzIhQPDxEYGxsmGhchIRgWFRUgLkNJLilUc3JtbHB4gpCLcGp2b2d/g2qAnJiZoaemqq2op6WamJiU',
  'j5edmZeVj5CTlpqVl5ucoJ+bm5iXl5eRjJWiqqmemHpziod8BgYGBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHCAgICAgICAgI',
  'CAgICAkJCQkICAgICAgICAgICAgICAgICAgICAgICAgJCQkJCQkJCQkKCg0ODw8NERcXGRwbMlRHNCkgGxgXFhYSEBAQDxAT',
  'FRkiLiMVIDAuIhMMEBAUGhsjGBcdGxUSEhclNEZNNStKZWtzen6FiI15aHKHfX+XgmuCnKWekpCQkZialJGPl5iTjIuPjYqM',
  'kJqcm52UlJmZmpmZm5SUmZ2bkI+ep6OhrI90gJWIBwcGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcICAgICAgICAgICAgICQkK',
  'CgoJCQkJCQkICAgICAgICAgICAgICAgICAgJCQkJCQkJCQkJCg0OEA4NERMTFhYeQFM6KCMdGRYVEhEPEBAPDxETFRsnKhoa',
  'JSonHhENDxATFhkfFhcbGBMTGB4pOktTQjQ9VGVueICDhXxnaX2NjJeYbmyQmpGIg4iHg4eHhoqWp6mkmI2NjouQm6mnop6X',
  'lpqcm5mXmZeWm5yhmpCcpKCosp99e5ueBwcGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcICAgICAgICAkJCQkJCgoKCgoKCQkJ',
  'CQkJCAgICAgICAgJCQkJCQkJCQkJCQkJCQkJCQkJCQwNDgwLDg8QExMlR0csISAaFhMQDw8PEBAOEBITFR8qIRUdIyAfGQ8O',
  'DhASERYcFxYYFRIVHSUqNEFNTD83SmFpbW51emxlaoGPkpuJZXqfk3x8iJSUlZiRkpCVqrCuoZOQk5edpq+qq6OhoKGmpJ6Y',
  'mpqWnJudn5WVo6WqsqWIfZuuCAcHBwYGBgYGBgcHBwcHBwcHBwcHBwcHBwcICAgICAgICQkJCQkKCgoKCgoLCgoJCQkJCQkJ',
  'CAgICQkJCQkJCQkJCQkJCQkJCQkJCQkJCQoLCwoKCwwOEBEjQDciHRwWEQ8NDg4PEA4OERMSFSImFxQcHxYZFQ4ODg8REBQd',
  'HBYUExITGSAiJi5AQzczQVZhYmZ2eGhscoKPi46DYoqVeX+Qm6KosbCmppqUn6eon5WWmqGnqaqqq6qopqisqJ+anqGcn6Kf',
  'mZKQnaKqtK+UgJexCgkICAcGBwYGBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICQkJCQkKCgoLCwsLCwsLCgoKCQkJCAkJCQkJ',
  'CQkJCQkJCQkJCQkJCQkJCQkJCQoKCQoKCgsMDQ0VKiYaGBUQDg0NDQ4PDg0PExQSFRwcFBMbHhMTEg4PDw8REBgjIhcRERIQ',
  'EhgaHSMzMCo3QUlXXGh7dWlwc3uJjY58XH17cIeYoaesrqOco6CamJygmpieoKKhnp2enp6dm5+hnpybo6qnoaShkpCWm56o',
  'sK+ag4+rCwoJCAcHBwcHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgJCQkJCQoKCgsLDAwLDAsMCwoKCQkJCQkJCQkJCQkJCQkJ',
  'CQkJCQkJCQkJCQkJCQkJCQoKCgoLCwsPGRkWFBANDAwMDA4ODQ0RExISFBcYExMXGxIODg4QEBAREyUnIxcREREQFB0dJyst',
  'JS9KUUpSW2Z3bWdwc3aDk5R6XWtxf5Cbo6WmpZiPl56emp2ioaOmn5mTkZSUlZeYmJmen6Spq6mglpWWlpyjo6KnrKudh4eg',
  'DgsKCQgIBwcHBwcHBwcHBwcHBwcHBwcHCAgICAgICAkJCQkJCQoKCwsMDAwMDAwMCwsLCgoKCgkJCQkJCQkJCQkJCQkJCQkJ',
  'CQkJCQkJCQkJCQkKCQoLCgsPERERDwwMDAwMDA0ODA0SEhAQFRkXEhEUGBMNDA4QERESGSkjIxgQEBARFyEkNkA4LzpXZFxc',
  'W19tbGdxfHuDj4p9Zm93jZmgo5+enJGFi5abn6WrqqWkl4+TmJyfoaOopaCoq6+xp5yVmJ+kra6tsK2orK2gjIOYEw8MCwkJ',
  'CAcHBwcHBwcHBwcHBwcHBwcICAgICQkICQkJCQkJCQoLCwwMDA0NDQ0NDAwMCwsLCgoKCgkJCQkJCgkJCQkJCQkJCQkJCQkJ',
  'CQkJCQkJCQkKCgsPDgwLCwsLCwsLCwwNDA0QEA8PFRwWEQ8WFhUPDA4QERISGR8bJhsODxASGiIoPExEPUdaY2NnYl9qb2hv',
  'd3iAhoF4Z4J0f5ehnZeYlIiDho6VoqqspJmXkpWbo6qvra6vqKqwsK2nmpOYqLS1uLCrs7Stp6OekIWZGxcTDQoJCQgHBwcH',
  'BwcHBwgICAgICAgICAgICQkJCQkJCQkJCQoLDAwMDQ0ODg4ODQ0NDAsMCwoKCgkJCQkKCgoKCgkJCQkJCQkJCQkJCQkJCQkJ',
  'CQkKCgoLCgoKCgoKCgoKCwwMDAwODg4PFBkTEQ4cFhIODA4PEBAQERMVJx4PDxAUHiIqPElGQE1VTVJhY2FrcWlpbHF+iYx+',
  'ZYqGeoSam4yQj4mQjpGXpKielI+Rl6SpqrG1r6yuqq6upJ6bnqWttrmwrKSkqqyon52mnouQIh8ZEg0KCQgICAgHBwcICAgI',
  'CAgICAgICAkJCQkKCgoKCgoKCgoLDAwNDQ4ODg4ODg4NDQwMDAsLCwoKCgoKCgoKCgoKCQkJCQkJCQkJCQoKCQkKCgoKCgoK',
  'CQoKCgoKCgoKCwsLDAsMCw0PFBYRDw4aEw0MDQ4NDQ4NDQ0RHx0TDxAYIyUuQU5GOkNGODpJUVpmbmpkaXaEkpmGZ4OYjH2J',
  'joGFiYuaoKKnr6OQkJmjpKy4tLOyp6Srra2nlpSdrbe3uLavqaOoo5yeoKayqZaLLCUfGxQOCgkICAgIBwgICAgICAgICAgI',
  'CQkJCgoKCgoKCgoKCgoLDA0NDg4ODg8PDw8ODg0NDQ0MDAsLCgoKCgoKCgoKCgoJCQkJCQkJCQoKCQoKCgoKCgoKCgoKCgoK',
  'CgoKCwsLDAsLCwsOExUQDQ0WDwsLDQ4MCwsLDA0OFRoWDxEcJygxQk1ENTM5OTY2Q1FbZmhmboWQio15cH+VoI59f36Dj5Wj',
  'sri4sJqPn6GrsbnBvLWuo6CoqqWelpiksLKxtLayq66upqWssrazqqSXOCsoJx4WEAsJCAgICAgICAgICAgICAgICQkKCgoK',
  'CgoKCgoKCgoLDA0ODg4PDxAQEBAQDw4ODg0NDAsMCgoKCgoKCgoKCgoJCQkJCQkKCgoKCgoKCgoKCgoKCgoKCgoKCgoLCwsL',
  'CwsLCwsMERQPDQwUDwwMDQ0MDAwMDA0NEhcVEBQgKiswO0dAMCs1Qj0vOExQXGhudYGEfod0f4uUoJWJjIuZp6yssrixm4iT',
  'rKaqs7izqqOin5mdnpeUo6ilpKSqsri4r7CwsbCwt7a0trisRjctKCEaFg4LCQkJCAgICAgICAgICAgICQkKCgoLCwsLCwsL',
  'CwoMDA0ODg8QEBERERAREA8PDw4ODQwMCwsLCwoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCwsKCgoLCwsLCwsLCwsL',
  'DhMTDAwQDw0MDA0NDg8QEQ8ODxMTERUfKS8xN0M7Kiw7REIzNEhJT15qbnBvcoR2f46cpZyZoaGxsquaj46Ke3mOnqWmq6We',
  'loyQnJqbm56cp7CysbK2srK3saWtuK2krKatur2wTD8tIx4bGhINCwoJCQkICAgICAgICAgICQkKCwsLCwwMDAwMCwoMDQ0O',
  'DxAQEREREREREREQEBAPDw4NDQwMDAsLCwsLCwoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCwsLCgsLCwsLCwsLCwwMDBEUCwwN',
  'DQ0MDA0ODxEVGhEODxIUFBYbJDI7Qz4vKDA8QURAQEhIP0ZTWGZvb4J7c4ajrqeiq7KzoYuAeX2CgIeOjJGVmpaho42GmKOm',
  'pKyno621s7O0qKGjoKGusJ+aop+os7evSkMxIh0eHRgSDAsKCQkJCAgJCQkJCAgICQoKCwsMDAwMDA0MCwoMDQ0ODxARERES',
  'EhISEhISEhEQEA8PDg0NDQwMCwsLCwoKCgoKCgoKCgoKCgoKCgoKCgoKCwsLCwsLCwsLCwsLCwsLCwsMDA4QDAwMDQwMDA0O',
  'DxAWHBMPDxMXGhwaHy0+RDMmKTM7QUhSWVpWRD9MVmeBg4+Jc4uhqayjqbCag3F7iZOco6aimZqgmZampY6LlqGpqaihnqes',
  'o6Ogm5mWjZCbnZaWpbO4sLW4REU4KiEeHBkVDgwKCgkJCQkJCQkJCQgICgoLCwwMDAwMDQ0NDAsMDQ4PEBESEhITExMTExMT',
  'ExMSEhEREA8PDg4NDAwMCwsLCwsKCgoKCgoKCgoKCgoKCgsLCwsLCwsLCwsLCwsLCwsLCwsLDAwLCwwMDQ0MDA4ODhATFRMQ',
  'EBcbHiQiHyIwMigkKzU7QUpZZ2xlTENYYWOFlpudd32SoK+qopd9d4aarbGzuLK1sLGqnJuknpacnKClqq6unp6tpqSWmqWh',
  'k4eCiZufpq6yrbS6OT89MiUdGhgVEA4MCwsJCQkJCQkJCQkJCQoLCwwMDA0NDg4ODAsNDg8QEBEREhMTFBQUFBQVFRUUFBQT',
  'EhEQEBAQDg4NDAwMCwwLCwsKCwsLCwsKCgsLCwsLCwsLCwwLDAsLCwsLCwsMDAsMDAwMCwwMDw8ODAwODhASFBUSGSQhHCYs',
  'Kh0hKismKzk+QEhUZHJqS0hmaV1/m5ymhm6DpbKpkH98i6CwwMKzo5yho5+MkaCioKOloqeorbO4oJawr6ymrrKxqpuDfqSw',
  'rqSorLG4MDU7NyodGBYVFRMRDg4LCgkJCQkJCQkJCQoLDAwNDQ0ODg8ODAwODg8QEBESExMTFRUVFRUWFhYWFxUVFRQTEhER',
  'EA8NDQwNDAwMDA0MCwsLDAsKCwsLCwsLCwwMDAwMDAwLCwsLCwsLDAwMDAwNDQwNDxESEA0NDg8QEhYaISYgGSErLSYoMTMr',
  'Kz1MTFFgaXhxUU5maGaCnJeclXB5oqiWe32Sqbe0s7uti46boo6Qp7CzsZ6QnayvrKetpJKerrO8wa+hpKmTfp2vvLOytbG0',
  'Ky81OTEiGRcZHRgTERAODQoJCgoKCQkJCQsMDA0NDQ0ODg8ODA0PEBEREhMUFBQVFhcXFxcXGBcYGBgWFxcWFBMUEhAODQ4N',
  'Dg4MDRAPDAsMDAwNDQwMCwsLCwwMDAwMDAwMDAwNDQwMDQ0NDQwMDw0NDhEWFhENDQ4PDxQeIB4bGh0hKTM3P0U+MzxVXl5l',
  'coiEYFBgaWt5npeJhHJsfYJ7eZKnt8Ovl6CihpampoWYta6psJ+DkKKgloyaqJCEo7LAv7GimpuNfZKVnKOqtbexKi0uMjQs',
  'IBkcIBsUEhAQEAwKCgoKCgkJCgwMDQ0NDQ4PDw8PDQ0QEhMUFBUWFhcXFxgYFxkZGBgYGRkYGRgXFxYVFBEPDhANERANDxAP',
  'DQ0NDA4QEA4NDAwLCwwLCwsMDQ0NDg8TFhcVExIQDQsLDw4NDhEUGRkRDQ4PDxAXGxwdICAgKTc4RFhZRTxQZ2pne5KQa1Ff',
  'cG9tkJF2dH5+e3uNnaS8wLKgjoaIiqSkloSUqJuMnKGEj5+XjX5+jYmSp56mrL/IsJWBdoSEhpGUnKSiJikpLjQzKSAcHBsY',
  'FBIQEA4LCgoKCgoKCwwNDQ0NDg8PEBAQDw0OExQVFxcXGBgYGBkYGRobGhkZGRkZGhkXFxYVExIQDw4NEQ8OEA8PDw8NDA0Q',
  'ERAPDw8RFRYXFhUSEA8RFRkgKi8qIR4dGxgTEhUSEBISFhoWDw4QEBEXISQhJi4uLjMyO05eXUtJYG92iol+ZlZmd3t1gYFu',
  'fJSdmpCnvLTBwambj3d4kZ6JgpGippaFjZR/lKOeln5ufImqrpKOoLK8wbygc3OSnqGakZCRISMnLjIvLywjHh0aFRMQDw4M',
  'CwoKCgsLDAwMDg4ODw8QEREREQ0NEhQXGRkZGRkZGhoZGhocHBsbGxoaGxkXFhUTExIQDw8RERAQEBAQERAODg8REhEREhQY',
  'ICUlIB4aFBUcIywyOTo0KSQkJiYeGh4YExMVFRkdGBAQExcfLC4mKTM2Nzw4OERfcl1HXWd0kIJrXFdldIyTkXV0k6SprKSw',
  'vLy1s6mahG58lIl5i6aspZqMg3Vvh5qfnH5rh5ivpo2FoK6ipreye3+xu77FtZ6RICAkKiwpLC4qIx4ZFRMPDg0MDAwNDAwM',
  'DQ0NDg8PEA8QEREREQ4NEBQXGhsbGhobGxsbGxscHRwdHRwbGxkYFhQTEhAPDxETEhESERISEhEPEBMVFhQTFRgdJCsoHhsa',
  'FR0sNkNFPTIoIyEfISQkIiIcFRUYGRohIhQRGB8mMDEqKy41RFJHQExtgWdRZGx3kotoVmRzdpWkmnZ8nquqqrLMwKylnpuL',
  'a2uKineEo62mopyShmp5kZqcnH5ehqGkl4V+lKaReIOSfI2/z8vQzrWlIiAgIiQkJikpJB4aFhMRDw4NDQ0NDA0NDQ0ODw8P',
  'EBAREREREQ8NDxMWGxsbGxwdHBwbGxscHB0eHh0cGhgYFhQTEhAPDxESEhMTExMSEhIQEhUYFxUWFxgcISMgGRYVFCAzQ1NU',
  'RzsuJSQkIB4jJCUlHRkaGhgaIBwWICgpLzArLTI8WF5USVh7g21rdoaQnZduXX6LgpukkIWJmaeiobrMw6ickYd6a3mPdHmb',
  'qp6bpJ+XlHaDm5WIh3hqi6Oal4RqanlyZGplco2uwb7E08LCIyIgHh4gIiMiISAfGxcTERAPDQ0ODw8ODg4PDw8PEBESEhIS',
  'ERAOEBQWGRkaHB0dHR0cHBwcHB4eHRsaGRcVFRQTEREREBESExQUFBQTEhITEhQWFxgZGxscICEcFxYTFiMyRFdZUEY6LSko',
  'ISApLi4wKSAcGxgUFxoaJiwqLSsqOEBJaWxwW1Rpcn+OkZmhqpRobJWYkaefiJqblKGYlrnAvauahGxgZHd9dIqiqZ2bqqei',
  'nH9xhIBwamN9mKCYmodkXnN5fI54doeTmaC2x73KIyMiIB4eHh4dHB4gHhoWExMRDg0RFBIREA8QEBERERISExMSERAOEBQV',
  'FhcYGxwbHB0eHx4eHh4dGxgYFxYVFBUTEhITFBUVFRYWFhUUExQVExMVGB0hJCQiJCUeGhkXHCYvPU1STUc9NCwmIiQtODg1',
  'MikiHhoVERMbKy0qKys2UVRPboKPbU9bdIyZnaWsoIRvdJGpoKaTk6qnnqCSiKXJtaCScFZaanlwi5mYnZmSl5eOgoN8dXV8',
  'bVFwj4yPloRnbpShmrOkkZGZn56hqKq0JiQjISAeHR0cGhodHhsXFRUSDw8TFRMSERAQEBISEhISExMSERANDxMUFRYYGxsa',
  'Gx0fIB4dHh4dGhcXFxYVFBUTExQVGR0cGRcXFxcXFhYXFhUXGyMrMDAqJyYgHhwbICYrMjtCQkA9Ny8pJiIkMTc0MDAqIRsY',
  'EhMeLS0qLDZQa2NOa5CUcVJffISOm6mwk4WHeIe0saOMm7GuoZqMfZTArY96X2CGnZqCoJqMjoyFgYaBd4CQjIaSimpjZ2Ju',
  'hXddd6m1mqy3sK6ysK2noaerKScjISEhIB8eHBsaGxwZFhMSEBIUFBMTEhEQERERERMTExISERANDhIUFBYYGhoZGRodHhwb',
  'HR4cGxkYGBcWFRUUFBYXHCQjHBoaGhsbGhobGhgaHCQtMzErJiYmJiEbHiQpLjI3OTs9OTIwLiwsLC8wLCopIxwXExUfLTEt',
  'MkJcb1pOa4N5ZlpdaG2EmKCsnKCcfo6vuqSTm6mpoJqKepCinYNkXn6ns5aFmZaNkJKNh5GXlYOSo52cno5tbGdiaGJab5SQ',
  'fY+nscHDrqquqKWjLCsoJCQlJCMiHx4bHiQkHRcTERIREhMTExISEREQEhUVFBMSERAPDQ8SFBUWGBgYFxkaGxsaHBwbHB0c',
  'GhsaGBYVFhgYGx8fHR0eHh4gISEhIB0dHyMoKyonJScoKSMdHyMoLTE2OT0/PDk5OT1AMi4yLyklIBsXFBsjKC8vOktaZVBM',
  'XXF4em1kdXV0ipusqqSSgZWgp6GhoJiTnaKJeIaCh3hebZStsYmElZeSm6acjZOdopaNkpqcnZmAlJB5Y1RQVGlsepWLhqO1',
  'sJqZoJeRLjAyLyooJygmIyMgICcpIx8aFRERERQWFhQUFBQTFBQUFBQTERAPDQ0QEhQUFhYWFxkYGRoaGxsbHR4dHBsbGRcX',
  'GRoaGx0fIiMjJScsLiwpKCcjISMiIyUlJygmJSElKCYnLDE6QUFCQUFDRUtMPDc7PTstHRgYGSUpJCcvPUtVW0tHTWF+lH9u',
  'kZJ5gp+roIx5doSKkZ+opJiKio51bWVmd2higJWqrpCQn56Xo7OilJmbnp+Wj5KWmZmMmZmRgGBKREtVeJNya5qus6WYkYuD',
  'MDI5OjYvLCwpJykmIyIiISIjHBQXFxYZGhkXGBgXFhQTFRUUEhAPDg4ODxETFBUWFxgYGBoaGxobHR0cGxoaGRkaHB0dHyMo',
  'LCwtLzU8Pzw4OTguJSUkJScnKSgmJSQtNTAsLzU+REVGSEpOU1FJPTxCT1ZAIRUYITEtJiYvOkNSWUVDTFhrj4t3mKSWiqKf',
  'hnVxeH57jqamnJiTh3lxeGJXYFxqipevo5SkqaOcpLGenqegmpmYlpOSlJiRlJSVi3ZvZldJWmtZaqa0q6eimZSEMjI3Ojs2',
  'MjIsKy8tKiQfHB0fHBUaHhscHh0cGhoaGRYWFxQSEhAPDxEQDg8RExQWFhcYGBkZGhocHRwbGxsbGxsdHiAgIigtMzc5ODxE',
  'SU1PTkY5LiwqKSsrKyonKiw2Pzs2NjU6QEZNUVZdXlJEPUFGWlo8HhUYIzEuLy04QEVdYkVLT2ZyiZiGjqammJiJfX+GmJp/',
  'nrSmkouTlH6Di2xSW25/jpytoKKpp6Wjp6yioqSlnIyFj5iQhpCUj4ySkYqLg3RjS0lRZJOol5CipqCJMzEwMDM3OTgwLTIz',
  'LighHBkXFxQaIR8eHx0cGxgYGRkXFRMTEg8QEhMREA8PEhQWFhYYGBgYGRodHh0cHR0cGxwfIiQlKjE0MzY7O0BKUFZdVURB',
  'Ni8uLy8tLS8vNTU5P0BAPDU1PEZTW2NoX05EQUdOXU4sGRgcIScvOz1ITE5sb01VWW1/jpuWkaennI+Njo6erJqOqreunoN6',
  'k5iShl9OcJCPkKKnp6ulnZ2ioZ+jnZadnIRzgZSKcYCShX2MmJiTioF+Uz1VZm5/gYSZmJOLNjMvLSwxNzk1MDE0LyklIBwY',
  'FRcdIB4cGhgWFBESFxkWExUVEg8SFRMSEREQEBQVFRYWFhYYGhsdHyAgIiMhISMmKSwuNTw7NTI3PUdRVVZZT0BKPTQzNzc2',
  'ODo8Qz43Nz9GQjo6P0lXYWhkVUpISlBdX0YrHhwiIh8vRE1WVVVscV1dbnWGlpygnqKem5Kgopuupo2hsaqjmIB3kKKPclJT',
  'fZGCjaOprZ+empGWmJCWj42Yl4NtcIh6aH6Gb2Z8k5iWjoSIaENYgntsam97eXaGPDgyLissMDQ3My80MiwpJB8aFhcbHBwb',
  'FxQSDg4QFRgWFhcVEQ8TFhQTEhITERMUFRYVFhcZGx0fIiQmKCstLC4wMTo4PUI/OzU3QUxUVVRTUVBTR0tHRElPUUxITEdC',
  'OT1NUEdES1NaYF9VS0pOVGJyY0UxKScoIiEvRlBVW1hWY21sh5SRmKKfnJOWoZ6rqqSvlI6rs6CSj4V5ip+MZUdZenh4kZSd',
  'o5GUnI+Jl4+BgJKck4l6ZW9kYnVtWFxvfIaQlZaTeExSlqeGb2ttc292RkI6MSwqKi4zMy81ODY1LSQeFxUYGxscGRcUEBIV',
  'GBkYGBcVEhAUFhUUEhMVFBMTFRYXGRoaHB4hJCUpLDU6NDQ7PkU9QEE6ODU2QFBXVlRZXVdNSFldWl5lZlxUXVlLPkRXXlNO',
  'Vl5fXllOSU1VYnN2ZVJBNjc1KC48TElHU1BDVneBj5iTk5aPhYidpKGrrqadj5ulr6WTmI1ugpqNaUhVZWaBloKQloqOmY+B',
  'kJh8i5yXjoyDZFBOVllMRlRhZm2AjZuLYklRdJael4yIj4ZuS01HOS0pKCgrLCwyNzo9NSshFxQXHBocHRwZFxgYGBoaGRcV',
  'EhIUFhUVExQXFxQTFRcaHB4eHyIkJigrMz5BOjtJSkZGR0E5NjU7SFdZVlZfYlZLS1ZkbXFzcmpjZV1HRVVjY1taYGRiXlpT',
  'T1Vgcn5xZlxIOTs6LjdDS0E8RUVBUG5+f4SOiHx7e5GgpJqeqaCWoqGkqqWWk4JnhpSIcVdITW2QkXyIjoSDh358jYlyiZGB',
  'd29cU0A+RkA3O0NKVlVkbHdqTVFnanWVop2iqZt8Q0xTSjcsKCYlJScrLjI5Ni4jGBUYGxsdHh0bGhoZGBkaFxYUExQVFhcX',
  'FRUWFxYUFxwfJSwrLDY9PDo7QUZGQEJTUUtVU0lDQEBLW2BWU1hdXltcXFJecXt6eHhrUEhCVGhqYl5pbmlhXV1ZWGFse4B3',
  'ZU84Li0rKzM2Oz5BREZPVF5rcH6IeWx3iKCanZCPoZ6bsKWinZyYiG9pioF5c1VCW32DhoJzgHlwbmN5lHFjb3BgVlFGUFdO',
  'TVFFODs4PUFERUVKWG2Ih2x+kpmnsKOOPERMTUM4LyklIyMlJiovLysjGxscGx0eHRsaGRkYGBgXFhUVFBUWFxkYFhcbHyAb',
  'GSQtOUJBQU9YUk9TU1BRTUxaWVljXVVTU1dgZl5SU1pcXmNpbGVpdXdtZGNZR1Fcb3tyZGRudHJpZ2dhX2JocndnSz06ODY0',
  'Mzg3QUhVXFpoa2p9j5SCbXOLlaCXkIWKoKWfp6eZjJOZhWZkeWJmZ0hGcoRxdXVcb3dzcWOEm3xmXVlOQUxkboF1bW9ZRVBB',
  'PEFIRkdffIyjn3JyipWgqqKWOTs7P0dJPC8oJCEhIiQmJiQgHR4fHh8fHRoYGBcXGBcYGBYXFxYXGRoYFhshJiolHCk6RlFS',
  'UVdWUVZgX15gYGBhX2FiWlldXmNnZl1XWF5hZGhxdnd0cWtbUlVRT2Jzfn1xbHJydnt2dG5mZWhnaWZLNDlJT1BRS01MWF5r',
  'end/h4eUmYVvcIWWlpmVgXyQoqOcnJ6MiZWXim1VVUhUU0JVe3piX1xZcoCHhmt+nJVzbnZeQlSBjpeSjYBjXnBeUVNhXWKE',
  'obaxmnFzlJ+dpqCaODk4Nz1HRjcqJCEfHyAgIB0cHB0gIiEeGxoZGRkZGhkbGhgZGxgZHBsYFx0iJCkqHiIwOkhLSktFS1Zf',
  'ZGViX1xXVFdXVFteXWBjY15fYmVqa211e3x2a2RVUmRlYGh2eG9rdX93dHh4c2heY25uZFE4NkNSXmVoam9pbnR5hIyPlZGL',
  'fGlqg5eTiYeEeoOYnpSLiZWDiJSPinhbU0ZCQk9semhRS1Rwh4qSjmlulpuChItqPk14jJOTl5B8eX95aGd1cnmdsceqiHJ2',
  'iZSaoKWnPDo4NDdBQzksJiIfHh4dHRobHh8gIyEeHBsbGhsdHRscGhkcHR0dHh0ZGBsdHyIgGxwiKjU5OTs+R0xUXV1VTEZE',
  'Q0lPVl9fW1xgZGJlbW5sbnBzenp1bGZZWXF7en9/d25udHRuamJhY1hOUVphUz03QU1VYW11hJCGgoF2d4uSjHlmX26Fl6CR',
  'fG9seouVl4yAeIV9goeFiXdgX006RWZ0a11HVW+BiYeEdVttjouFgndcOEBbcX+GjpKNio2JfniBg4yssK+We3eBg4SVnqan',
  'REE8NjU5NjQsJyMfHR0cGxoaHiEjJCIfHRsbGxweHRwcGxscHR4fHRsaGRodISAeHR0hKCkrLjZAQUFKTUtFPzw8QEhRW2Nm',
  'ZGFja2xtdWtiaG1sbmttamFgbHuDhYB6dG9vcG5xc2JTVlhUTEZKRUFGVmdrb36HkZiQkYhrY3Z4alxeYXGIk5eYgWVqdnWA',
  'lpeOe2x0eHF+iGlTWkg6VHNqUk5CWm95gYBzXFFyjYNyaFtLSktYZ3eBhYmMjZSQjYqPk5yxr6adhHiNl4mOnKGdR0pEOzMx',
  'MC4rJyMgHh0cGxoZHCEkJSMeHRwbHR4fHh0eHBsbHR4eHBsdHBwgJCQkIyQvMismLjs/P0NJQj49PT9BRUlNWFxeZWlpbG1v',
  'cmReaW5raGBiYmFqeICDgnV0dHBub3R7fmxXU1tdT0JBSVJXY3yGgouWlpKGjohpWV5aVVlweXmAi5abgV1dYF91joyXfmRq',
  'Z2Z+fVtFQjo/WmhXQTo9TVRkcm9hS05xhn9gSD9BaXOAho+RiomIj4+PkpWYmZ6loqGajYCDlpWLk5uVO0RKRDgxLysqJyQh',
  'Hx0cGxkaHB4gJSYfHR8eHh8eHh8gHhwcHR4eHh8hIB0fISIkJCs4ODYuLThAP0BAOTo+QkVGSUxNUU1MWWdra2dnZ2dsc3Z2',
  'c2hbXGpzd36AfHl6eXVycnl9c2VbVFJRTkhLXGFjZXmNi4mWk4x3dntrV0xLVGd+hYGFj5aYgWRUS1Zyd3SKcWReWXGFbVVB',
  'OUZWWE9GQTc2RFBfXlFLP1FrcW9SNjlFaniIjJCWl5GPlo6MkJGQkZSQjpqQkYt7i5WSk5eTLjdARUA1LyspJiMhHx0cGxka',
  'HB0fJCckHyEgISAfICEhIB8eHiAiIiMiIB4fISIkJiw1Njw6NDQ4ODY4O0BGSkpKTVJWUkZETlpla2ZcX3J7dnZ+g3ZcYGJw',
  'fnl1e39+e3Z1eX+AcmReWVhbX11aanJ2e4KOlY+NgXlsY15XSj4+SmFybnSRl4CPi3xlS1JkXGhuWmFRUXh+Xks9OFVjUkJB',
  'SUU1OEtZTz47OldlWVU/MlBYXmZueoaSlYmGj4mKj4qDiJGChpaTlpKBiI+Vl5WUJy0xPkM6MCsnJCIhHhwbGhkaHB4gIycq',
  'JiQiJCUkIyMjIyIhIiUmKCgkISAiJCQmKSswMjk/PTIsMDQ+Rk1QUlRTU1ZbXlZUU1JaZGVaYG9wcHR6f3ZlZGBre3ZxfYB/',
  'fnh2fYSCdm1mY2hvdG9gbISJjYuJjIV1Zl5cU05LPzY3PU9ZVGCEimpucXNpUUVHUWtcTlZFR19dUjgyN1JYRj0/Q0o1L0VR',
  'RDcxN09USD8yOVxmeH9xeY2RhHd3goaNkoZ2foV2g5KTlpSKjZCNkZKTJSksND08MisnIyEfHRsaGhobHB4hJCcuMiwkJiop',
  'JycnJiYmKCstLSspJiUmJygpKy8yMzc4NDEzOD1FS1JUVllaWlxeY2RjXFNVW1xYYGNkbXNwcnJybG1panF2gH+BgXp3fYN+',
  'd3Zyb3Z/f3Rha4iLhIF5b2dcVE5NT1RNOTU0N0BDRVJpdmlZUFhiVz01UWtXQkM7OkE+PywzQUpGNS0zLDkwMEVIOjYrM0FG',
  'QDk0NkVUbH16go6Ddn+Fi46QkoJpcXBpd35+hYaIjIeCh4uMJSYoLDU7Ny4oJCEeHBsaGhoaHB4gIiYsMzIrKjAwLCkqKisq',
  'Ki8zMjAuLS0uLSwrLTM3NjYyMjY8QUVJTVNWV1peYGJgYGZmXldXVlFWW2FpdHVwcnd8eXpuX2Z5g4OCgHx8fXt5eXl3cn2G',
  'gXVob3l2bGlkWlZVVVJSYWNKNjU0Nzs6PkhXbXZcQ0ZaVDc0UWhkS0VBPT40LTA/QTs0KSQsJSovO0Y8LjAoMUBHPzs5KitD',
  'Vmt6h4Vyc4KQlJSGe3JcZmViaGppbHJ8gXuCjI+QKiUlJy04OjEoJCEfHRsaGhoaHB0fISQnLDEwMDY2MC0vMDAuLS81ODc2',
  'NTQ3NjIvMTc9PDk0OD5DRklOUlRXWFtgZGRhYWVjWVNVVlVeYWZyeXh3eXx7enx7bmJrfIWFgX19enR4e3Zzb3R4dnFmaGxv',
  'b25sZ15XXWNrcmFCNjc5PUM+OD1OZ3RdP0FURSw2S2h6aVxSS0gyJz5ENSsnISInIygyOTs0JyQnOk1HOzgvJjJMXmlzfnVg',
  'anuMkYZtY2JbamxlanZzZmp0cnKDk5aWLickJSkxODIoJCEfHx0bGxsbGx0fISMlKCsvMjU1Njo+PTo8PDY5Pz9AQz4+Qj42',
  'NTtAQj08QUdMTk9UV1RVW2BjZWZlZWZoX1dYXmJmaGp0d3d7fHp1dHh/gXBganmAfnd2c3B4eHJtamZjZWhkaXN7gH12cWZc',
  'ZXKBdlU9NzxHSUc/NThJWWVTNjlDMSQ4UGl4bFhMQzQmMUU6KCQhHyMhICwxKikrJSUuRE49MC8wNTM/VlthaV1PVHl/f2xV',
  'XGBgaGdla3h7b3V1bmt2ho+QLCslIyUqMzMsJSEfHh0dHh4dHBwfISMlJyotMDAxNkBHREBGSkRDSElNUkpHUU5BPD5DRkJD',
  'SlNZW1lbXldTWmNmZWRkZGdqZV5fZmtqbGttb3F2dnJvb3J3hIJpXWVwcW1tbnF4d3VybmhiYmRqeIWGgXdvaWVmbnuHcEw+',
  'OkBPVEo8MjdCR1JHLiwtJCg/VFRbUkQ4KiMoNTguJSMlKSsiJiskHh8hJzU5QT80KSU1SjQxRkxOUUxUYoVzaFtRZWZfVVBX',
  'YG13dH1/enNzen+FJCgkISImLTMwKSMfHRwdICEhHx0eISQlJikrKysuMThBPztCSEpJTFBVWVVUW1NNTUtLTUxLUVxkZmFf',
  'ZWBYWV9iYF1cYGNkYl9hZ21sa2llZGhsbGlpaW1yfIN9bWJhZWdpbnZ9goKBgYB8eHV0fYN5cGxwd3l7doOHaElBPj1GVVI+',
  'LzA4Oj48LyMdIjJDSDQ1Mi8nHSY2MigmJCMqLikjJCMeHCEoLjozLDI3LyQxUToxPUE/QEtbZH5zWE9eZlZMQkRFTmVsZnOD',
  'iYN+gH6HHSIhHyAjKC4vLCchIB4dISIiIR4cHyIjIyYnJyktLS4yMzI1Nzs+QUZQWFpYVU5SWllWWFlWVl9maGJgaWxlX1lY',
  'WllZX19dXFtdZGhnY2BeXWFlZWZoam1xdXuBempla3N2d32DhoSIj4+MjI2IgX10c3h9hYyGfIV/YUpEQD5BTlNBLiouNS8s',
  'KSEbIi4yLiMhIiEiKDQ9MCMgHh8oKSIjHxscHB8pLi0jHyUvMyooSjoyNjYxN05TS1ppUktnXkpBPD9DS1dQTF96jYqHj4uO',
  'GhwdHR0gIicpKCQiJCEgIyIgIB0cHR4fICIjJScpKSstLiwuMDM4PERSWldQRkVNV15hZWZiX19cXmBhZmxrZV9eXlxYWldX',
  'V1VXXV9eXFtdX2JlZWhqa21vcnV6e3Jxd4CCf4CCe3qDiYeFiZKQhHl4foWFhoh7eYByWEhEQUBARUxCMywsMSgdHRwaHSEg',
  'HRohKSopLzc4LyQdGhodIyEhHhcXFxYfKCAcHR0hKCYiNzMxLScnLD05Oj1JSE9nXE5CPDxBSUc7Plp1gX1/kZCIGhobHBwd',
  'HiEiISEjJiYkJCIgHhwcHRwdHh4gIiIjJSgsKyktMzhBSFJeW0xBOzxESlNgaGpmYF1ZXGFiY2RjYWFgXVlVU1FTVFRWWVpa',
  'W15gY2doaWtra21vcXV6eXV1d3p7e3t2bnR8d3Rzc3p/e3Nzd3l8fXJmbXNkUEZDQkBARElGPjYzMy0iHR0dGxcXFxYgKisn',
  'KC4tKCMcGhweIxwYFREREBAYJSAhHxscHyAdKjMwJCElKCsqP0lEPkxrcl9IPjs7Pjs2PVlnZmh1fXx9GxkaGhoaGx0dHiAj',
  'JickISAgHx4dHh8fICAhIB8gISQlJiYpLzhIVFhURjc0NDY5O0JOVVhYUlJSVllbXFlXWFlZVlRUVFRYWl9fXV9iYGJkZ2ho',
  'a21vcXV0cnN2dXV1cm9xdnhzbnd5cGpoZ2pvdXV1d3Zxa2RgYF9aVU9FQ0VHTFFPSkU8PT45LyspIRkXFRUXGxwbHiUlIB4d',
  'Hh8fHRMQDg4ODRAUFxcgIR8jKy0bKjorICUrMScmPFBTTlJnenRfTEA6ODg3PkxOTFpvb3N/GhkZGBgYGBkaHBweISEfHh8g',
  'IB8fICMlKCgmIyAgISEiIyQlKC44QUE7MjA3PEFCQkFCQ0VIRURHSkxPUVNVV1heYGBgYGJmaW1qZmpubWtubmtucnFxdXZ1',
  'cXBwb3N0bWpvdXh3cnNvamdnZ2hsc3V2d3p3b2tgV1NUWVRGQ0tQUVZUUU9BPz47MyslHxsYFhUVFBMXHiUkGxodHh0ZEQ4O',
  'Dg4NDQ8QDg8XHBwjMjAZJSshISkyQTMmKTpPWlZfdXZoVkU8Ojk5Ozo9SFhqdoSGGhoZGBcWFhcYGBgYGhobHSAfHiAiJCkv',
  'MSwnIyEiIyIiJCQkJSUnKisrLTdDTFVZWlNNTU1MSktNU1lcXV1iXl5mamlpamptb29qam9xcm9wcG9xcm5tcHBwb25ranBv',
  'a25zc3R3cGZmZmltbGxucG9ubXV+fXZjW1RTV1FFQ05WVVxbV1NDOjYyLScjIB4bGBgXExIVGB4cFxgbGhgTDQwNDQ0MDAwL',
  'Dw4PExQbKSYWHR0dKS0zRUMuKTE2PUZXamBXVEtCPzw5ODY3QlNkd4p8GxwbGBYWFhcWFRYWFhgaHR8eHiAkKTA0MColIyQm',
  'JyUmJykqKissLS8yMzdCTFJUV1ZVVlZUU1ZWW2FnaWZoY2NnamhoamhoaWdjZmlpbGlnam1qZGNmaGlqbW1rbGtna3Nya2pt',
  'aGNuc3V1cW1ramllYWdvb29qaVtXWU9FRE1YX2hrYlVIPzo1LywqJyUfHB0ZFRQUExQTGBkXFhIODQsMDAsLCwsKDAwMDhAT',
  'GBsTFxohLS8vQEs0LTc5PUFDS0hIUVlVRkA7OTo4OkdTZH1+HR4dGhcWFhYVFhcXFhgaHB0eHyMoLzUyKyYlJikrKiosLTE1',
  'ODs+P0JDPDtCSExST09RVFZXWFtaWlxhZWJhYWJjYmJkZWRkZmNhYmJka2piZWpoY2FiZGZoaWpucGlkZm9zamJiZm16gH53',
  'b2xra2tkYWNhX2RiYlhWVkxFRlFaanV1aVlVXlRHQDkxLi0mJCIdGhgWFhQVICAZFQ4LDAsLCwsLCwsMCwwNDQ4PERQUExYe',
  'JystPkw1LTxCR0lJSEZPXm1wV0pAPTw5OjxASmN2HiEiHhkXFhUWGBsaGBgZGx0fIiYsMzQtKCcnKSssLTE1OD1CRkpPU1VQ',
  'S01MTFdaTktOUVNVWVtdXFlZW1tdXmBhYmRkYmFjZWNiZmViZ2ZhZ2tpZGBgZGVmZGVrbmxrZmdtaGFnb3Z5fH11bWtqbG1m',
  'a2pdV1pXVFJRTklFSFJecnp1bGFjfXNjXE8/ODUuLSkjIB4eISIkKCokFgwMCwsLCwsLCwsMDAwNDAwNDhUXEhMbICUuQEo0',
  'KjY4PElaW1RZZHF+dGRMQkE8Ojg+QkxYHyIlIBsZFxUWGBwcGRgaHR8jJikuMC0pKCoqKiwvMzk/QUFGTlRZYGBaXWBWWGZX',
  'TVBUWFlZWl1eXVtbXmBgYGFkZmdlYmBhZGRlamhhYWBiaWxqZF5dYmNgYGJla3R0bmVjYGRzdnNvc3d0cGxnaGlocG5dVVZX',
  'UVFOSEZGSFFkdnZvbGdrgYV9dWlYT0lDPzk0MC0vNTQxLy0lFg0NDAsLCwsLCgsMDAsLCwsMDhgXEhMaICUvPEQ0JSksMTxN',
  'WFdSVmBziH5dTEhBPDk7PURIICIkIR0aFxYVFxobGRkcHyMoLCwsKygnKCwsLDE1OT1CQT9DTldcYWBhYltTWFtPTVFWWl1c',
  'XGFhYWFiZGZmY2JlZWNiYWBhZWlpaWZiYF1kZGdqZ2BbW1xeZGlsc3p1b2dmYV9obG5zent2cm1naGppamdeWVxZUE9PSUVG',
  'S1JmcnFtamdpbX5/enZwaWZlW1RQSkM9PzozMCshFQ8ODQsLCwsNDg8ODAoKCwsNExgTERceJSotMjw3JyQwNDtESkVDTlJb',
  'goZtWU9HQTw5OT5AIiIjIx8aFxYWFxkZFxkcICQqLiwoJiUmKiwtMDY7PDw7PERHTFRXWFhaWVRSVFFMTVFYXF9gX2BhZmVj',
  'Y2VlYF1eXlxdYGNmZ2lpampoY1xdXWJoZmFbV2JsbXB3d3VzcGhjXl5obG52fn97dnBqbG1ubWlkZGJWUE1LSUZIT1Zlb3Jx',
  'aV1cYV9ZWmFocHR7dGpkXFBBOTMuLCohFREPDg0NDhAUFRQRDQsLDAwOEhIRExkjKiknKjI4LyY2PUA9ODI0QEhTeIx+aFhN',
  'RUA8Ojo7IiIkIx4bGBcXGRoXFhgbHyMoKickJCQnKywuNDc5OTg4PklMTlBRU1VVVFRTU1RSUlZdYWNkYVtbYmJdYGNgXFte',
  'Xl1eY2hoY2NpamppYVhaX2VlYFxZW2t5b2xzb2psa2FcW2R1d3N1e399d3Jwc3JzdGxobGBSVVFIRkdLUlxpcXRwYlNVX0s9',
  'PkJLWmZqaWZeU0dCPzozLikhFxQRDw8QExgcGBQSDgwMDA0PEBARFRoiKCQeICgwLSMtPT4yKSguNj9Sa4aNeV9SSkVAOzo7',
  'JCEgHhwaGRgYGxsWFxgaHSEkJCMiIyUnKiwuMjQ2NjQ3PkRJS0tNVFlZV1NUVlpfZGNfX2FkZmBaX1xaXl1bXmJiYmFhZmll',
  'XVxmaGVhWFVeZ2xlWFJWYmpxaV9dYGNgWlZgZ2x5fHh5f393cXF2enVzbGFhZlpXYl5ORkpPV2RydG9nWFBVWEg8ODQ1QE1M',
  'TFJTSUFHRkA6NS8mHRsTEBAUHCAaEg8PDAsMDQ4PEBESFRocHRsXGSEpKiIpNTszJSQwNjpLWXOLhGlbT0VAPjs7JiIgHRsZ',
  'GRgYGhoXGBkaHR8gISEhIyUmKCstLzIzMzM2Oj0/QERLUlVVUlNcY2VqbmhhXltdZmNXWVZZW1hbZWhjYmBhZmdhXFleZGFX',
  'VFpeZ29oVUxUZWdfYl5TVmFZUldvenV2eHd7hn9ycHN5enJpX1ldXllhaGJTUFdYYmtraGRgWlJOR0NCPzg0NT5APkdQTUhK',
  'RkE8NjItJyYaFRcdIiAWDg0REQ0NDg4ODxESFBgWExMTFxwhJB4lKDAvJCIsLzRCTmN9g3tuX1FLS0lELigkHxwaGBcXFxcX',
  'GRkaHB4eICEiIyUnKSstMTEwMDI2PEFGSUxOTUxPVFxjaGhmZV9dW1RSWllQU1VXW1xeZWVfX2BkaGVfX15YWlhUVVVZZm1o',
  'VkhSY2ZWWFZLTlZUWmh7g3tycHN/iHxwcXR5d2pgW1hZWlxkZF5XWmRlaGdgXF5jZFxNSExMRDo0MTA1P0tNR0hBQ0I3KSgs',
  'KyofHCEkIBkRDAwRExEQEREPEBARExQTEhISFRgaGRcbHSIjISQqLTU8Rl9/jYmDfnNoZF9SPDEmIR0aGBcWFhYXGRobHB0e',
  'HyEjJCcpKiwuLy8xMTI2OkBITExKR0dPXWVhXVtWUU1MT0xLTU5TW1lZYGBbXl9cXmNpZ2JiZWVYT1FTT01caGReUkZNXmJT',
  'S0dHTlNYbXx+fHdvbHWHhndvcXR3cmVgYFlUWF5iYF1cYWdoY1tYWF9qbGFTUE1HQDgyLCozP0hIQUE5OjkvIhwfIB0ZGR0c',
  'FxIMCgsNDxERExMSERESExITEhISFBYYGBUWGhwaHSctNDc3PFV4h4B1f3pxdmRRSTssJB4aGBcWFhgYGRobHR4fICEiJCgq',
  'Ky0uLC4wLy8xMjU8PTw/Q0hQWl9aUU5LRkZER0ZJTlBWW1VWXFtXWl9fYWdqYV5jY2FUSU1LQE1qa1xNSEVGVFRKQ0hRXmtv',
  'foR6cW1qcX+Lg3RvcXNxa2hlXlVSVVthZGFgY2NaVlRWXGZua1tUSj01NDMwKSgzODo+PDY0Mi0nIRwZFxMSExQVEw8LCgsM',
  'DQ4OEBERERITExISERITExUYGBUUGBoYHCMsNDMuMEFcaGJRW15kemdNTUM3KR8bGRcXGBobGhobHB4gICEiIyYpLC8tKywr',
  'KysrLS8xNDc8Q0dLTk1KR0RDQUNHTExOUlJRUU5RVVhbX2NiYWdjWllcVE5KR0dAO1Bxa15SSUZEQ0VGTlljbXV7gnprZGdx',
  'eX+Ff3RvcXFqaWdiWlFPUlRXWVpaW1dQUFZbY2psZ1VMQDIsLjAwKiUoLTAxMCwuLSciISAbFREQDxASEQwLCwwNDg4PEBAQ',
  'ERMTERAPEBITExQVFBMSFBcZHB4lLi0oJzJDR0Q9NjpVa2FFSEhDMyMeGxkYGRscGxscHR4gICEiJCUpLi8rKSknKCkqLC4w',
  'NDk+QkVGRUI8Pj8/QENOV1lTTEtMUFJXYGJgYWJeX2JdVVJTUlFTTkhEQUddZGFXS0ZCO0FGVWJnaXF8e2thYmx2eXmAfnRv',
  'dXZrbWRbVVBNT05NT1NTUE5NUV5mZWNkY1NIOzEsKiosLCgjJCgoJiMlJSIhIBsXExAPDg8SDgoKDAwNDxAQEBAREREQDg8P',
  'EBISEhMSERAQDxIaHR0gKCkjIyoyNTtAMzRQU0QzQkVKPCchHRoaGxwcHB0dHh4hIiIjJCUpLCsoKCgnJygpLTAzODw+Pj8/',
  'QEE4OT0/Rk5TV1RMSk9SVl5aZGlkYmFaWlxYUlNXW1lYTktRSDpJX19SR0E9QEpKUFpbXGt3cGZlbnRwb3eBf3RyfYBwbmFX',
  'Uk1MTExLUVRQS0xOUmVqXlRYXE1DODItKCYnKywmISEiISEkJCIhHhkWEhEQDxAPDAwLCwwODxAPDxAREQ8NDQ4PEBESEhER',
  'EA8ODRAXHyAfJCQfHyQnLTc8Ly5DPy4vPkBMQSwkHhscHh4eHR0cHR4iJSQkJCYoKiooKCgnJicqLjE1Oz45NjU2Oz45O0BG',
  'Tk9JSUZFSk5RVltWX2hmYmFcWFhWVVlgXVJJQUpURztSYVtNQzs6SVdaVFZeYmRlZGhvdXFqbnF4eHZ8g3pnY1tUT0xLS0tM',
  'UlJNTE1PVmZkVExOTEE3MS4qJyYlJysqIhwdICQnJiIfHBkXExIREBANDA4PDg4ODg4NDxAREA4NDg8QERITERAQEBAODQ4R',
  'GRweHx0cHR0gJSwsIiIyMykzPTtHQS4lHxwcHh8eHBscHR4iJCQkJScoKy0rKCclJiksLS4zOTgyMTY6Ozg0NTlBRkE4ODk/',
  'RUVITU1PW2RjYWJgW1lbWlRRUlRKPkRKP0BXVlBDQkVFT1lkYmVtbWdkZW5zc25pamxydXV4dmlaVlRQTEtLSktNTk1LTE5T',
  'XmtmW1NJQDwzLSsqKysmJScmHxodHiIjIB0cGRcWFRQTEhEODA8QEA4NDQ0NDw8ODQwNDxAREhMSERAQEA8ODQ0NEhcdHRoY',
  'FxcbHSAiHRsqMjE3OzY9Oy0jIB0bHB4dHBsdHyAhIiIkJikrLy8rJyQkJSksLS0uMTAtMzs/PjgxLS4wMDEyNDQ4PUBFTlJP',
  'XmVgXmFeWldYUklIU1xQPDk6OERVTkM7QkxLTVlqcXRzbWpra3FzcnJuaGZucm9qY1lRT05MSkpKSk1PTEpLTVJaaW5mXlZJ',
  'QkI1MDAwNDQsJiMgGxgbHyAdGhkYGRgZGRkaFxMQDA4PDgwMDA0ODg4NDQwNDxEREhMSERIQDw4MCgwMDRQaGxoXFRYZGhkZ',
  'FRQoOjs4ODQzMiolIx4aGhsbGxweISMiISEkKCstLSspJiQmLTExLisrLSwvODw7PkI8Mi4sLTI5QEBAQEFPYWJaZWdfXl9a',
  'VE5NQ0JQW19NNy8zPEpTTDw8QkNFTV5wdm9mYmNobG50eHd0bF9iaWdhWlNOS0pJSUlKTVNTTkxNUVlkcGldV1BMUUs+Ozg1',
  'NzcwJyEcGRcXHRwWFRUVFxkcHyMgGRYRCwwNCwoLDA0NDQ0NDg4OEBESEhISEhEPDQwKCgkKCg4UFhcYFhYXGBcUEBEfLC0o',
  'NTMxLyomJR8aGBkaGhseIiQgICEiJigpJyYnJyUrNjg2LikuMSoyNjg4OEBGMy44OztHUUhQU1FfbmhlZ2RfXFpTS0NAOkRW',
  'WllHMi05SE5JPTxJRUFRYGJrbWhfW2Ntc3BzeXVqYVxfZGFcV1FNS0lJSUtQWFhUT01PU1tlbmNbW1ZTWFBPSTwyLy8qJB0Z',
  'GBYUFRQREBESFRogIiQeFxUQCgoKCgoMDQ4ODg4OEBAQERMSERESEg8NCwoKCQcICQsNDxETFBISEhMSEBMVGBoZNDAzMywm',
  'Ih4aGRgZGRodHyEfHyAhISEjJSQlJicrLS4rJykvLigtLC4wMTxDLC5FS0hUXEtbaWpoZGBiYF1bVEtFRD42O0VSWVFBMTA8',
  'Qz86O0pQR0tcY2JnYWJeWmZyc29tbmlcWmFkY11XU09MS0lJSk5VW1dST09SVVphYlxfYFlUVEpIQjcuKCYjHhkXFBEQDg4O',
  'Dg8RFhwhHBcUEg8NCgoKCwwNDg8QEA8PEBISExMSERAREAwLCwsKCQgJCgsLCw0ODw0MDQ4NDBITExYXNC8yNi0mIR0bGRgX',
  'GBkbHR4gICAgHx4hJSMhIycnIyUjIyYpJiMjIyUlLTk1JS1BTVBWW1NaaXBkVlVVWltZTkE8Ozo6REtSVUU5MTA1NTQ7SlZM',
  'R1JZWGBhWFlaXGlxbmxkX1lXYmdkYltSTkxLSUlKTVFVVFJPTlFVWFtcVldeXFFNSj84Mi8rJiIfGxgWEg4ODAsMDQ4RFxkV',
  'EA0LCgsLCwsLDQ4ODxARERAPERITExMREBERDgwNDAoJCAoLCwsLCwwLCwoKCgoKCg8QEBMWNS8wMislIR0aGRcXGBgaHB4i',
  'ISEjIh8gIyUmKSkiHiEgISEfHh8gISIiKi8oJSozPUNHTE9YZGRWT1JMVVZUSj45NTdGS1BXTzoyMCwuMzxMV1JFRktPWFtS',
  'UU9SX211dGxeVVFXZ2FdX1tQSkpKSUxNT1JSUE5NT1RaXl5aVFNVT0ZEQToyLy8uKiQgHBkWEg4NDAsLDQ4QGBULCAgHBwoN',
  'DQwMDQ4PEBESExIRExQUFBQSEhUVEA0NDAkICQoLCgoKCgoKCgoJCQkKCgwOEBIUNjIxLismIR0aGRcWFxgZGhwgIiQkIR4d',
  'IScrLSceHBwcHBwcHR4hIiQjJSYkKCkrMzk8QUhWYFhMTE9MUU1IRD03NDlKSk5VSzcxLy0zP0ZLTUZCREZLUExOUVFaZ3N8',
  'eWpfV1BWYltYWFRNSUpKSUtOUVNPTExMUltgYF5ZVVFNR0JAPTk3OTs5MSkjHRoWEQ4MCwsLDA0PFxIJBwgHBwkSEw8MDQ4Q',
  'EhMUFRQTFhcYGRkXGBsZEg0LCggICgkJCQoJCQkJCQkJCQkJCgkNERISNjQ0MjEqIh0aGBYVFhcaHBwgJCQfGxocHyEhHhsa',
  'GhobGx0eHiAjJSgmIyUpLCsuOT4+QUhQWVdNRkhQTkQ+OzYyMTtFRUpRSDgzMDU8RUlFQT5ARUZGRkZTW2Bpc3qBdWVeV05R',
  'WlhUUExJSEpLSUpNUFBMS0xOWGJhXV5ZVU9JSElGRUdKTkk+Ni0mHhkVEA0MCwsKCwwOEg8JCAgHBwgTFhANDQ4QExUWFxYY',
  'HBwaGhoaGRQPDAsLCgkICAgICAkJCQkJCQkJCQkJCgoLDQ8ONTM1OTgwJR0ZFxUVFRcdISIlIx0aGhoaGhkYGBgZGRobGx4d',
  'HCAjJyopKCsxMS82QUI9QEdMU1BGSFBOSUA5NTItMDw+Q0tNRTkyLzc+Q0U/Ozs9RERBR1BbZ2xwdnp6a19VTUlOVVRNSkhH',
  'R0hKSUlKS0tKS01SXmJbWFxZVE1JT1VRUFVcXE9AOjEqIx8ZEQwMCwsKCgoMDw4JBwcHBwgMDg0NDhESFBcYGBodHRsXFBMU',
  'EQsHBwgJCQgICAgICAgICAkJCQkJCQkJCgoKCwwMMzI1Ojs3LiIaFhUVFRYdJCUiHRkYGRoZGBoZGRkZGRobGxwcHB8iJSgq',
  'LTEzMzY7Pzw5QUtLSERCTlRJQzw3NDAsMzw8R01IQDkvKi44Qj80MzU4PD9HVF9jZ2pmY2ZnXlZLSU5RUUxIRkZGR0hJSEhI',
  'SUlKTE5UXVpRUlZXU01LU15aVFhcVUtGPjYxLiwiFA0LCwoKCgoKDAsJBwcHBwgICQ0QEhUYGhscGxsaFREMCQkKCAcHBwcH',
  'CAgICAgICAgICAgICAgJCQkJCgoKCwsMMjEzNjk6OC0fGBUUFRQZHyAcGBgYGRkYGh8cGBgYGRodHxsjJyMiJCgtMjIwMzk7',
  'NzQ5Q0tFOz5HTEpGPzY0NCwtNjk+Rj49PTEoKS82OTQuMDM5PUJQYmtlXmBZVFhXUUtFS1JSTEZERkdHR0hIR0dHSElLTFBU',
  'WVVMS1JVUk1NV2FfXl9bTUNDPjc1NjEjFg8MCwoKCgoKCgoJBwcHBwgICQ4VGhwdHyAcFxIODAkHBwcHBwcICAgICAgICAgI',
  'CAgICAgICAgJCQkJCQoKCgsLMzEwLzE0NjImGxYUFhUXGRkZFxcZGRgXGx4ZGBgYGRsfISc1NSklJykuMS0rMjg2LzM7QEA6',
  'NkBKR0E9NjEwLyosMjM8OTE1NiolLTY3MS8xNDc9Q0tbbXBfVVZQUFRMRkNITlBNRkRFSktIR0dHR0dISEpLTVJTU1BJR1FT',
  'UUxPWl9eYV9YSj89ODExMSkdFBANDAsLDAwLCw4MCgkHBwgICAwVHiAfIB4WDQkGBwcHBwcHBwcHCAgICAgICAgICAgICAgI',
  'CAgJCQkJCQkJCgoKNzUvKiotMDEqIBkVFxgYFxcXFhYXGBgXGRoXGBgaHB0fIDA8NispKSkqKCYnLzYvLDE1NDM0O0NHQjw4',
  'Mi8tKykqLC0yLCwwLiksNjs3NDQ4Pj1CSVNkcWtZTU1LS0tDQUVOUEtFQ0VMUU9JR0dHR0dISUpMT1NQTElFRU1QT01TXFta',
  'WFJQSkA5LygnJB4WEQ4ODQwMDQ0OEBEQDQkHBwcHBwgMExkaGhQLBwcHBwcHBwcHBwcHBwgHBwcHCAgICAgICAgICAgICQkJ',
  'CQkJCgkJPDgwKCYoLCsqJR0XFhYYFxYWFxcXFxcWFxcXGBgcHh0dHiUqKCcmJSMhICEkJysoKSssKy41PkFCPzo2Mi4rKiko',
  'KCgpJygrKi07QTs3ODk8QkNJUVlhZWBTSERFRUA9RE9SS0VCQ0pSUk5KSEdHR0dIS0xMT1BLSUlGQ0hNTExYYFVRUEdGRz40',
  'KyUfHRkSDAsNDg0NDxATFBMSDQgHBwcHBwcHCQ0PDQkHBgcHBwcHBwcHBwcHBwcHBwcHCAgICAgICAgICAgICAgJCQkJCQkJ',
  'QDoxKSUmKScmJR8YFhUWFhYXGRgXFhYWFhYXFxgaHBwcHR8gICAfHh0cHB8gISEjJSYmKC82ODs/PDYxLSspKCcmJiYmJSUn',
  'Jy9AQzg2Nzk9QkVLUFNVV1VOSEBAQD5BSlBMREFCRU5STktJR0dHR0hLTk5PUFBLTE5JP0FISExYWkpERD9APjUuKSEbGRYQ',
  'CwkKDA0QFBUVFBQPCAYHBwcHBwcHBwYGBgUGBwcHBwcHBwcHBwcHBwcHBwcHCAgICAgICAgICAgICAgICQkJCQkJQzwyKSUk',
  'JSQjIh4YFxUUFBUXGBcWFRUWFhYWFxcZGxoaHR8eHBsaGRscHB0eICEhIiMlKCwxMzY3NTAsLCsoJiUlJSUkIycqLDZCQTs7',
  'Oj1BQkVISEhJTU1GRT8+P0JISUdBQEFDSU9MSUdHR0dISktQUlBTVlVSUVNLPTxBREpQSj05ODk8OC0pKCIaFhIOCgkJCQwT',
  'FRITFBIKBgcHBwcHBwcHBwcHBwcHBwYHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgICAgICAgICQkJR0I0KyYkJCQhHxwZ',
  'GBYUExMTFBUUFRUVFhYWFxYYGRkZHB4cGhkZGhobGxwdHh8gICIkJyktMDEwLioqLComJiQjJCQjJSwwNT9FQkRGREZHQ0ZH',
  'REJDRkU8Ozw+QkRCQT89QEJGTUxIRkZHSElMTlBTU1JVWVtWVFRNQjw8P0RFPjc1MzE2NiwnJyMZEg8LCgkJBwoPEA4QEQwH',
  'BgcHBwcHBwcHBwcHBwcHBgYHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgICAgICAgICAkJSUU3LSgmJiYjHxsaGRYTExMT',
  'ExQUFRUVFRYWFhYXGBgZGhwcGRgaGhoaGxwcHR4fICIkJigsLSwrKScnKSclJSQiIyMjKTIzNjxAQEZIR0ZCQEZGPzs8Pjs1',
  'ODs9QD89PDw/QUZMTEdGR0lLTE5QU1NTUlJTVllWVFNQTD45Oz0+Pzs1MCsqLS8qIRoSDgsJCQgICAgICQwNCgcHBwcHBwcH',
  'BwcHBwcHBwcGBgYGBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgICAgICAgICAkJRUE2LiopKSglIBsYGBUTExMUFBQUFBUV',
  'FRUWFhYWFhcZGBgaGRkZGhoaGxwcHB4fISIkJigpKSgoJiUlJSUkJCMiISEjKjAxMjY6PkBBQT06PEJBOjU2NzQ2Oz09Ozo6',
  'Oz1ARE5RSUZITE9QUFJUVlVSUFFTVFRSUVBSVEU3Njc5Ozk0LSYiJSglGhINCwoJCAgICAgGBwgHBgYGBwcHBwcHBwcHBwcH',
  'BwcGBgYGBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgICAgICAgICAkJQD00LiosLSolIBwXFRQTEhMTExQUFBQVFRUVFRUV',
  'FhcYFxcYGRkZGRoaGxscHB4gISIjJCUmJSUkIyMjIyMjIiMhISIkKi0uMjc8PDg4ODY1Nzo4NTM1Nzc9Pz88Ojk5Oz9BSVFO',
  'RkpNT1FTU1NVVlVSUFJVVFJPTU1QVE04MDMzLy4xKiIhIR4gGREMCgoJCAgICAcHBwYFBgYGBwcHBwcHBwcHBwcHBwcGBgYG',
  'BwcHBwcHBwcHBwcHBwcHBwcHCAgICAgICAgICAgICAgICAgJPDszLiorLiskHx0ZFhQTEhITFBQUFBQVFRUVFRUVFhcXFxgY',
  'GBkZGRoaGhoaHB0fISEhIiIjIyMiIiIiIiIiIiIgISQnLC0wOUJBOTU1NjYzMTEwMTU7QEJBPz05Nzg7PEBGTEtHSEpMTE5S',
  'VVVUU1JRUVFTUk9MSklLUVA7MzIuKigsKCIiHx0nIBUPCwoJCAgIBwcHBwYGBgYHBwcHBwcHBwcHBwcHBwcGBgYGBgcHBwcH',
  'BwcHBwcHBwcHBwcHBwgICAgICAgICAgICAgICAgJODgyLiooKSgjHx4bGBUTEhITFBQUFBQVFRUUFBUVFRYXFxgYGBkZGRka',
  'GhkZGxweICAfICEhISEhISEhISEhISAgIiYrLy4zQEU9NDQzMzMwLSwtLjM5P0A7Nzc3ODs9P0ZNSkZJTUtKSk1SVVVRUVFR',
  'UE5OTkxMSkdIUE5BPDQrKSYmJickISgwJBkTDQgICAgHBwcHBwYGBgYHBwcHBwcHBwcHBwcHBwYGBgYGBgcHBwcHBwcHBwcH',
  'BwcHBwcHBwcICAgICAgICAgICAgICAgJMzEuLCkmJSYiIB8cGRUSEhITExMTExQUFBQUFBUVFRYWFhcYGBgZGRkZGhkaGxwe',
  'Hx8fHx8fHx8gICAfICAgIB8gIysyLzI6PzozMTIxMC4sKyssLjI1NjUyMTU3Ojw9QkpNSEpRUEtKS05RUlFQUFFRTkxMTExL',
  'SEZITUpFQDUrKiglKS0oJzQ3JBkUDggICAgHBwcHBwYGBgYGBwcHBwcHBwcHBwcHBwYGBgYGBgcHBwYHBwcHBwcHBwcHBwcH',
  'BwcHCAgICAgICAgICAgICAgILy0qKCYjIyQjISAdGRUSERISEhISExMUExMUFBUVFhYWFhYXFxcYGBgYGBkbHBwdHh4eHh4f',
  'Hx8fHx4eHh4fHx8gIywxLDI6Ni8uMTAuLCopLC0tMDUzLy8xNTo6OTo9QkdITFFSTEhJSktNT09QUFBPTUxLTU1JRkVFRkZE',
  'OTIxLispMDAoLTw7JxgSDgkICAgHBwcHBwYGBgYGBgYGBgYHBwcHBwcHBwYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcH',
  'BwgICAgICAgICAgILionJSMhICIjIB4cGBQREREREhISExMUExMUFBQUFhYVFRUVFRYWFxcXGBkbHBwdHh0eHh4eHx8fHh4e',
  'Hh4eHx8fISUnJystLS4xMC0pKCkrLCwuMDEvLzM2Ojo3Nzk/RkpOUlBJRklMTEpLTk5OTk1MS0tKS0pIRkVDRUZFNzY+NS0s',
  'MCsoM0E+LxwSDgoICAcHBwcHBgYGBgYGBgYGBgYGBwcHBgYGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwgICAgI',
  'CAgICAgILSglJSUgHh8hIR0aFhIREREREhISEhITExQUFBQTFBQUFBQUFRUWFhcYGRobHB0eHh0eHh4eHh4eHR0dHR0dHR4f',
  'ICIkJSgqKiwsKicmKCoqKSksLS0uMzc3NzU0NjtET1JRTUdBQ0tOTUxMTExMS0pLTEtKSEdHRkRFSEZDPEFFNSwtLSsvOD4/',
  'OiISEAsJCAcHBwcGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgI',
  'JyQjJCYiHh0fHxwZFhIRERERERERERESEhMTFBQSExQUFBQUFRUWFxgaGhscHR0dHR0dHh4eHR0dHBwcHBwdHR4eHyEiJCco',
  'JyYmJSQkJyknJicpKi0wMzQ0MTIzNz5JU1JIQUBCREpMTExLSkpLSkpLTUxJSEdHREJHSUNAQ0lCMC4vLDE9QDtERikUFA0J',
  'CAcHBwYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgIJCIhIyYm',
  'IB0dHRsZFhQREREREREREREREhISExQTEhQUFBQUFRUWGRobHBwdHRwcHR0dHR4dHB0cHBwcHB0fHx4eHh8gIiMkIyMjJCQk',
  'JCUlJScpKy0vLy4vMDI0OD9GR0VAPkRJR0hNTk1LSUpKSklJSklHRkZGREJDQj9AR0c7MTUzLjVHSTxKTi8YFxEKCAcHBwYG',
  'BgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgIJCEgIiUmIx0bGxoY',
  'FxYTEREREREREREREhISEhQTEhMTFBQUFRYZGxwcHBwdHBwcHR0dHR0cHBwcHBsbHiAiIyEfHx8gICAhISEiJCMjJCQkJigq',
  'KywsLCstMDIzNzs9P0JDRUpMSEhKS0tKSktKSkpJSUlIR0ZFREJAQkVEREE5ODs0LzdGSDxKSzEcFxMMCAgIBgYGBgYGBgYG',
  'BgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgIJSEfICEiIx8aGBgXFxYTERER',
  'EREREREREREREhISEhITExQUFhgaGxwcHBwbGxwdHR0dHRwcGxsbGxsdHyEjJSMhICEiIiEhISEiIiIjIyQkJScqKysqKy4v',
  'MDEzNzk5PkVISkpKSUhISUpLTE1LS0xMS0pKSEZGRUNDSElFQ0E8OTkyMjxGRDxKRzEeFxMMCAgIBgYGBgYGBgYGBgYGBgYG',
  'BgYGBgYGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcICAgICAgICAgIJCAfHh8fISEbFxYWFRQRERERERERERER',
  'ERERERISEhITExMUFRgaGhsbGxsaGxwcHBwcHRwbGxsbGhseISIkJSUjIiMkJSQjIyMiIiIjIyQlJScpLCwsLzIyMTI3PT8/',
  'QURGR0dISktKTVBQUFBNTU5OTUpJRkVIRkRKTEZERkQ7NDEwNkFIQz9EQzUjFxMNCQgIBwYGBgYGBgYGBgYGBgYGBgYGBgYG',
  'BgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcHCAgICAgICAgIIyAeHR0dHiEdGBUVFBIRERERERERERERERERERIS',
  'EhMTExMTFBYXGBkYGRkaHBwcHBwcHBwbGxsaGhseISIjJSYlJSUlJSYmJiUlJSUlJCUlJSgrLSsvNDUyMjZAR0lJR0ZFRUdK',
  'TE9RVFNRUFBOTU1OTUtHRkZHRUVLSkRIRjw2MTAyOUBCQ0Q5Pj8qGBUOCQgIBwYGBgYGBgYGBgYGBgYGBgYGBgYGBgUGBgYG',
  'BgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHBwgICAgICAgIJCEfHRsbHB4bFxUUExERERERERERERERERERERISEhISExMT',
  'ExQVFhgZGRobHBwcHBwcHBwbGxsaGhweISIkJSYmJycmJicoKCcnJycnJygnJikvLS0yNTQyMzlCR0pMS0hHR0pNT1FSU1BP',
  'T09OTU1MS0lHR0hISEpKRkVHQTc0MTM6Pj9BRUE4REQrGRYQCwkIBwYGBgYGBgYGBgYGBgYGBgYGBgYGBgUFBgYGBgYGBgYG',
  'BgYGBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcIJiQiHxwbGxoZFhQTEhERERERERERERERERERERISEhISExMTExQVFhkb',
  'GxsbHBwcHBwcHBsbGhoaGhwfISMkJiYmJygnJicoKCgoKCkpKSopJyouLS8yMTAyNDxDREVJSklJS0xOT1BQTk9QUE9OTk5M',
  'S0tMTExLTExJRkdCPDc1NDdBQ0BERDk5R0MqGhYSDAgHBwYGBQYGBgYGBgYGBgYGBgYGBgYGBQUFBQYGBgYGBgYGBgYGBgcH',
  'BwYHBwcHBwcHBwcHBwcHBwcHBwcHBwcHKSkmIR0aGRgXFRQSERERERERERERERERERERERISEhISExMTExQWGRscGxscHBwc',
  'HBwcGxsaGhoZGhwfISMlJygnJygoJycoKSkpKSkqKysqKSkrLS0tLS8wNEBMSERISUlKTE1OT05QVFZWVVRSUVBQUVNVUk9M',
  'SUdFSEhAOjg1NjxDQkJFQDM0PzooGxYTDQgHBwYGBQUGBgYGBgYFBQUFBgYGBgYFBQUFBQYGBgYGBgYGBgYGBgYHBgYHBwcH',
  'BwcHBwcHBwcHBwcHBwcHBwcHKy4pJB8bGBcWFBMRERERERERERERERERERERERISEhMUFRQUFBUYGhsbGxwcHBwcHBwbGxsa',
  'GhkZGRwfISQmKCkoJygoKCgoKSoqKiorLSsqKCgrLSsrLC0uMkJOS0hKS01OT1BQUFJVWFhZWlhVU1JRUFBPTUlGRERGSUpD',
  'OjU0OD9CQEFFQjIuNDEmHRYTDgkHBwYFBQUFBgYGBgUFBQUFBgYFBgUFBQUFBQUGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcH',
  'BwcHBwcHBwcHBwcHLTAsKCQdGBYUExIRERERERERERESEhIRERERERISFBcYGBYVFhgaGhsbHBwcHBwcHBsbGxsaGhkZGh0g',
  'IiUnKCkoJygoKCgpKSorKyssLSopKSkrKykqKy0vNEdNTU5PT1JTU1NSUlVYV1RUVlNQUlFPT0xKSEZDQkVJSEZANzM1O0E/',
  'PkFGRDIvODktHxYUEAsIBwYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcH',
  'BwcHBwcHMDIvLS0kGhUUExIRERERERERERESEhISEhEREhIUFxoaGhkYGRsbGxscHBwcHBwcGxsbGxoaGRkaHB8gIyYnKCko',
  'JygoKCgpKSsrKyssLSoqKyopKCkqKy0yPU5OT1VVVVZVVFRUVFRWV1RRT0tKTExOUE5NSkdGRERHRD44NTQ3PkA+P0NFQTEx',
  'PkEyIRkXEgwIBwYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcHBwcHBwcI',
  'NDQwLzEpHRYUExIREREREREREhISEhISEhIREhMVGRoaGhsbGxsbGxscHBwcHBsbGxsbGhoaGRgbHh8gIyYoKCkoKCgoKCgo',
  'KSsrKyssLCwtLSsqKSoqKy42RlBOUFZZWVhVVVdXVVVaXl5aVVFMR0ZISElLSEVEQT0+Pzk1NTg7PD1AQ0RCOzAxOjwwIR0Z',
  'EwwIBwYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcINTMvLzAr',
  'IBgUExERERERERESEhISEhISEhISEhMWGRsbGxsbGxsbGxsbHBwcGxsbGxsaGhoaGRgbHx8hIyYoKCgoKCgoKCkpKSorKyws',
  'LCwsLCwrLCsqLTA6SkxLTVJUU1RRUVJQUlthXFdSTElFPz9APj9AQD49Ojg4ODU0Njo9PkBCQUA9NTEwNDk0JB4aEwwIBwYF',
  'BQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcIMTAuLTIwJRoVExER',
  'ERERERISEhITEhISEhISEhMXGhsbGhsbGxsbGxsbGxwbGxsbGhoaGhoZGBgaHR8hJCYnJycnJycoKCkpKSorKywsLCwsLCws',
  'LSssLzRASURFR0lIR0lISUhJUmFeUEZBPz89Ozs6OTg3ODg3NTU2NDQ2ODs+QUE+PTw5NDIvNEA+KRwZFA0IBwYFBQUFBQUF',
  'BQUFBQUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcILy4tLDExJhwWEhERERERERES',
  'EhITExISEhISEhMVGBkYGBobGxsbGxsbGxsbGxoZGRkZGRkYGBkbHiAhJCYmJicnJycnKCgpKSorKyssLCwsLCsrKysuMj1H',
  'RTs8Pj08PT4/QUVLVl5SR0NCREZEQT05ODg3NzY2NjU1Njg6Ojo8Pzw4Ojo2NTIsNEI+KhsYFQ4IBwYFBQUFBQUFBQUFBQUF',
  'BQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcILy4uLC8wJRsWEREREREREREREhITExIS',
  'EhISEhMTFRUVFRcaGxsbGxsbGxsaGRgXGBgZGRgYGBkdHyEjJSYmJiYnJycnJycoKSorKysrKysrKyopKSswOkhKPjg2NzY2',
  'Nzg6QUhMUVVQTk5PT1BRTEM8Ojk4NzY2Njc3OTs7OTc3OTc3OTgzMi4oLDQzJhkXFQ8KBwYFBQUFBQUFBQUFBQUFBQUFBQUF',
  'BQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcIMTAuLTAwJBkUEREREREREREREhMTExITEhISEhIS',
  'EhMUFBYZGhoaGhsbGhkYFxcXFxgYGBgYGRodICIkJSYlJSYmJiYnJygpKSoqKysrKyorKSgoKSsyQUxGODY0NDQ1Njg+RUhL',
  'TlJXW1tZVVRVT0dCQT48Ozo6Ojo6Ojw6NzU1NzU1NzUwLS0oKC0uJBkUExEMBgYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUF',
  'BQYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcIMy8tLS0pIBgUERERERERERERExMTExMUFBMTExIREhITFBUY',
  'GhoaGhoaGRcWFhgbGhcXFxcYGhweICMkJCUkJSYmJiYnKCkpKSkqKisrKioqKCcoKSw0REg9NDU0NDQ2ODxCRUdKUFZaX2Bb',
  'VVNQS0dGRkRDQUA/Pj07OTk3NDQ0NTQ0NDEuLS4sKi4vIhkUExINBgYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBgYGBgYG',
  'BgYGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcIMi8uLiskHhgUEREREREREhISExMTExMTFRQUFBIREhMUFBYYGhkaGhkZ',
  'FxYVFxwfHBgXFxcYGh0eICMkIyMjJCUmJiYmJygpKSkqKioqKSkoJycnKS44RUI3MzQ0NDU2OTxARUpOUFRXWl5dWFVQSkZE',
  'Q0NEQkA/Pjw5NTIyMjIxMTM0MS4uMC4uLzAtIhsXFRMOBwYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYG',
  'BgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHMS8wMS0mHhcUEhERERESEhISEhMTExMTFBUVFBMSEhMUFhcYGRkZGRgYFhYXGR0e',
  'GxgXGBgYGh0fISMkIyMjIyQlJSUmJygoKSkpKSkoKCcnJyYnKTE/Qzs1NTQ0Njg2Nz5EREdPVFVXWV1iYlxVT0pFQT49PDs7',
  'OTYzLy4tLjAyMTM0MjEwMS4tLy4pKiAYFRINBwYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYG',
  'BgYGBgYHBwcHBwcHBwcHBwcHMS8xMzEpHxgUEhERERESEhISEhMSEhMUExQVFhYUEhMUFhcYGBgYGBcWFhcZGhsbGhkZGhoa',
  'HB4hIyMjIyIjIyQkJCQkJicoKSgoKSgnJyYnJiUnKzQ8PDg3NjQzNzk4PUpNS0lOUVBYXWBlZ2FYU01HQj46NzY2MzAvLS0t',
  'LjEwLzAxMjMyMjEvLy4uMiIXFRELBwUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgYH',
  'BwcHBwcHBwcHBwcHNC4vMjEqIBkUEhERERESEhISEhISEhQUExQUFBUVFBMUFRYWFhcXFxYWFxkaGxwdHBwcGxscHiEiIyMi',
  'IiEiIiMjJCQjJCYnJygnJycmJiYmJSUnLTMzNDg4NTQ2Ojg6R1NTWFdORURSXF5dXV1XUEtGQ0I+OTY0MTAvLy8tLzErLC0w',
  'MjIzNDQyLzA3NCEXFRAKBgUFBQUFBQUFBQUEBAUFBQUFBQUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgcHBwcHBwcH',
  'BwcHBwcHMi8uMzUvIxoUEhIREREREhISEhISEhMUFRQUFBQVFRQVFRUVFhcXFxcXGBocHR4eHx8dHR0dICMjIyMhISEhISIi',
  'IyQjIiQlJicmJiYmJSUkJCQmKi8yNDY1NDY+Pjk6QUZNYWVUQz5EUE1HS1FUT0dDQD48NzY1NDIvMC0qKisrLC4xMzEyNTUy',
  'LjA6Lx0XFQ4JBQUFBQUFBQUFBQQEBAQFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcH',
  'Ly8uNj02JxwVEhERERERERESEhISEhITFRUVFRUUFBYWFhYXGBgXFxcXGRsdHh8gISEfHh4fISMkJCMhISEhISEhIiIiIiMl',
  'JSUlJSUlJCQjIyQlJy01NjQ0NjtEPjs8PkZNXWVWQjw3Ojc1Oj9JS0pGPzgzMC8vMC8sKikoKCktLi4uMTM2OTUwLC86LBkT',
  'Eg0HBQUFBAQFBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHLy4vNz44',
  'KR8YFBIREREREREREhISEhISExMTExISExUWFxcXGBcWFhcYGhwfICEhIiIhIB8gIiMkJCMiISEhISEhISIiIiMkJCQlJSQk',
  'JCMjIyMkJi85NzQ0OD9BPUFAQVBRUlZNPjsxKiotLS02QkpLQjYxLiooKCkmJCUnJyktLSsrMDY4ODIsKjE6KBcRDgoGBQUE',
  'BAQEBAQEBAQEBAQEBAUFBQUFBQUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHMC4uNDw6LiQdFhQT',
  'EhERERERERESEhISEhIRERAQERMUFRUWFRUVFhcZHB8gISIjJCQkIyIjIyQkJCIhISEhISEhISIiIiIjJCQlJCQkJCMjIyMl',
  'LDY7OTY0OD87QkpFRFNQSkhBOTYsJygoJSQnMjtCQzs5NC4oJCQjIyQlJCUqKiksMzg3My4oKjQ1IxYRDAgGBQQEBAQEBAQE',
  'BAQEBAQEBAQFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHMjAuMDc7NCkjGhYVExIRERER',
  'EBEREhISEREREBAQEBESExQUFRUVFxkcHyEjIyQkJSYmJSUlJSUkIyIhISEiIiIiIiIiIiIjJCQkJCQkIyMjIyMpNDw8Ojc0',
  'OUA7S05FRUtMT01AMishICEgISMeHyQuOT89MSkmIiEiIiIjJCYpLC0vNDczLy0oKzYtHBQQCggGBQQEBAQEBAQEBAQEBAQE',
  'BAQEBQUFBQUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHNzUxLzE5OC8rHxkWFBIREREQEBERERER',
  'EREQEBAQEBESEhQWFxcYGhwfICIkJiYmJygoKCcnJyYkIyIiIyMjIiIiISIiIyMjJCQjIyMjIyIiIyUvOj08OjY1Oj87SUpD',
  'Q0RIS0xDMyYbGRkZHCAcFxkhLTg4LSYlIyEiJikpKiwtLjAyMjAuLS4rLzcoFxENCQcFBAQEBAQEBAQEBAQEBAQEBAQEBQUF',
  'BQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHPDkzMTE1NzUxJR8aFRMSERAQEBAREBERERAQEBAR',
  'ERISExUXGRobHB4gIiQmKCgoKSoqKisqKCclJCMiIyMjIyIhISIhIiMjJCQjIyMjIyIiIig0PDw8OTY2OTs5PkNBQEJFPDo8',
  'MycdFxUUFRgYFxohKC0sKSckIiIjKzEwLi8xMTIxLSosLCwsMjcjFA0JBwYEBAQEBAQEBAQEBAQEBAQEBAQEBAQFBQUFBQUF',
  'BQUFBQUFBQUFBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHPTo3NjU4ODYyKyokGxUTExIREBAQEBEREBAREBESExMTFRcY',
  'GhsdHiAhJCcpKioqKywsLCwrKSknJiUjIyMjJCMhISEhIiIjIyMjIyMiIiIiIys3PTw8OTY4Ozo5OT9CQUNCNSomJiQeFhIQ',
  'EBESEhcgJykiIiUjICQnKi0tKysxMzEsKCksKScrMS8bDwoIBgUEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUF',
  'BQUGBgYGBgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHPDs7PDw9ODEvMjQyJhsXFRMSERAREhERERISEhMUFBUWFxkaHB4fISIk',
  'JysuLS0sLS4uLi4tKyooJycmJSUlJCMiICAhISEiIiIiIiIiISEiIy04Ozs7OTc9QDw8Oz9FRURANicbGR0bFhIQDg0NDxEU',
  'GiEiHiAmKCcoKSopKi0sKigmJikoIyQsLx8SDAgHBgUEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQYGBgYG',
  'BgYGBgYGBgYGBgYGBgcHBwcHBwcHBwcHPT0/QkA7NjEyNzk7MiQbFxUTExISExMUFBQVFBQUFhgZGhscHiAhIyQnKy8zMTAv',
  'MDAxLy8vLSsqKSgoKSgoJiYjICAgICEhISEhISEhISEhIy42ODk7ODlAREBAPkVJRkNAOikXEhYXExAPDgsMDw0MERciISAo',
  'LSclKCkoKCwnIyIjJSYjIyUtLRoMCAcGBQQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYG',
  'BgYGBgYGBgcHBwcHBwcHBwcHPT5CRUI6NTIzNzg7OC0iGxYUFBQUFRUWFhYWFhYWFxobHBweHyEjJCYoLDE0MzIyMjIyMDAw',
  'MC8uLi0uLi0sKSYiHyAfICAhISEhISEhISEhIy0zNDc6ODtBQ0JBQ0tMREFAOiYUDxASDQoLCgkNDgwOERIcJSUlJyIhJScl',
  'JCUkIyIiIyIiJyYnKRkKBgYFBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYGBgYG',
  'BgcHBwcHBwcHBwcHPEBFR0U9NjIzNDM1NjUuIhsXFRUVFhcYGBgYGBgYGRseHh8gICIkJicpLTE0MzIzNDMyMzMzMzQ0MzU1',
  'MzAuKCIfHyAfICAgISEhICAhISEhIyovMTY5OD9CQUJBSExIQ0A+MyEVEQ4NCQcGBgYICAkMDxEWHiAgICAhJCQhISMmJSIh',
  'ICAiJyIfIhQJBgUFBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgcHBwcH',
  'BwcHBwcHOT9FSUdAODU1MzAxNz06LSIbFxYXGBkZGhoaGhoaGh4hISEhIiMkJigqLTAzNTU2Nzc1NTY2Njo7ODk6NS4qJB8e',
  'Hh4fHyAgICAgICAgISEhIictMzg6OkBCQ0ZDSk1LRkJDMSIcFg0KCAYFBAUFBAYIDBMZGh4iJCIiIyEfICIjJCUiHhwfHR8l',
  'Hw0HBgUFBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcH',
  'NztBRkQ+Ojs5NjIuMz0+NSkgGhgYGRsbHB0cHBwcHSEkJCQjJCQkJikqLTE1ODg5Ozs5ODg4OTw9OjY2MikkIB4eHh4fHx8f',
  'Hx8gICAgICEhISgvNjs7PkJCRUpHTVJRSkVINCsmGQ0JBgUFBQUFBQUGCxQaFxwlKCUhISAeHh8gIyQgGxsbGCEpGwsHBgUF',
  'BAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHNzg9QUE+',
  'P0FAPTYqKjU7NiwlHxsaHB4eHh4eHh8fICQnJygnJiQkJigqLTQ5ODY4Oz08Ozo7Ojo6ODAuKyUgHh4eHh4fHx8fHx8gICAg',
  'ICEhIis0Oz08Q0RBQ0lKUlNNR0ZDNTYtFwsHBQUFBQUFBQUHChESDxQdIiIeHx8cHR4hIyAcGx0bGiIkFQwJBgUFBAQEBAQE',
  'BAQEBAQEBAQEBAQEBAQEBAQFBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBgcHBwcHBwcHBwcHBwcHNzk7PkBBREZGRDkp',
  'JCw2NiwmIx8eHyAhICAfICEiJCgsLi0rKCUkJScpKzI3NDAzODo6Ojk6ODUzMiwoJiMfHh4eHh4fHx8fHx8gICAhISAiJi86',
  'Pz4/RUM/P0JHTUlAPUA9NzstEgkGBQUFBAQEBAUGCg0MDA8WHB0aHR8eHyEiHxwcHx8cGxwZEw0JBgQEBAQEBAQEBAQEBAQE',
  'BAQEBAQEBAQEBAQFBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHNjk6PD9CRUhGRDwtJCQtMiwm',
  'JCQhICEiIyIiIiMmKiwvNDQxKiUjIyUmKS0wLisuMjQ0MzM0NDEtLCklIyEfHh4eHh4eHx8fHyAgICAfHiAmKzQ9QD9CR0JB',
  'Q0RIRkQ+Nzc5OTwqEAgFBQUEBAQEBAQFCAsNERQYHh4cHB0fICIhHhwcHRwbGxoWEQwIBgUEBAQEBAQEBAQEBAQEBAQEBAQE',
  'BAQEBAQFBQUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgcHBwcHBwcHBwcHBwcHBwcHNDY4Oz5BRUhEQDsxJiAkKywkIyQkIiEh',
  'IyMiIyUoLiwtNDo6LyUhISMkJykqKSksLS4vMC4vLy4sKicjISAfHh4eHh4eHx8fICAfHx4fICMqMTk+Pj5DR0NGS0xMRUpK',
  'PjY3OjomDwgFBQQEBAQEBAQEBQkQGBscICIgHRweHyAgIB4bGhobGhgVEAoGBQQEBAQEBAQDAwQEBAQEBAQEBAQEBAQEBAQE',
  'BAUFBQUFBQUFBQUFBQUFBQUGBgYGBgYGBgcHBwcHBwcHBwcHBwcHBwcHNDU5PD9DRkZDPDcyKSMgIiQiICEiISAgISEgIyYn',
  'KigoLzk9MCYhHyAhIyUmJiYoKSorLCoqKioqKCUiIB8fHh4eHh4fHx8fHx4eHR4kKCguNzw8Oz1DRUJFTE5NSVFUTUM6PTYd',
  'CgkFBAQEBAQEBAQEBQcNFxoYGBsdHR4gIR8fIB8cGhsbGBUSDQcFBAQEBAMDBAQDAwMEBAQEBAQEBAQEBAQEBAQEBAUFBQUF',
  'BQUFBQUFBQUFBQUGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHNDc7PkJHSUVBPTcyLCgjIB8fHh8fHx8eHh4eICIiISMlKS0v',
  'KSMfHR4gICEiIyQkJicoJycmJiYmJSQiIR8fHx4fHx8eHh4eHR0dICUtLSsxNzk6PEFHQ0FESExQUVFPT01BPS0XCggFBAQE',
  'BAQEBAQEBQYLDxAODhEUFhofISEgHh0bGBcbHRYOCQYEBAQDAwMDAwMDAwMDBAQEBAQEBAQEBAQEBAQEBAUFBQUFBQUFBQUF',
  'BQUFBQUGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwgINTg8QEVKS0hGQDkzLysnIh4dHx8dHR0cHBwcHR4eHh8hIyMjIR8dHBwe',
  'Hh8gISIiIyUlJCQkJCQkIyIiIR8fHx8fHh4eHh4dHiAkJyksKywyNjg8Q0pLQkRGR01VV05HR0Y/OiUTCwYEBAQEBAQEBAQE',
  'BAYJCgoMDQ0NDxIXGRsbGRgXFRQaHBUKBwUEBAQDAwMDAwMDAwMDAwQEBAQEBAQEBAQEBAQEBAQFBQUFBQUFBQUFBQUFBQUG',
  'BgYGBgcHBwcHBwcHBwcHBwcHBwgICAgINjk8QUZLTk1IQTs2Mi0qJiAdICEeGxsbGxsbGxscHR0dHh4dHBsaGxscHR4fHx8g',
  'ISIjIiMjIyMiISEhHx8fHx8dHBwdHR4hJSgpKicmJysxODtASk5KQ0hLS1JbWkxDPDQ1NSEQCgMDAwMDBAMEBAQEBAUHCQwR',
  'ExEQDxASEhIUFRQTERIWFA4IBgQEBAMDAwMDAwMDAwMDAwQEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQUGBgYGBwcH',
  'BwcHBwcHBwcHBwcHBwgICAgINjk8QUVLUVFJQz47ODMuLCUdHSAeGxoaGRkaGhobGxsaGhoZGBgYGRkaGxwdHh8gICAhISEh',
  'ISAgHx8fHh4eHh4eHSAiISQqLy0nJSMlJys0PT5CSUlFRklLT1lhWks7Ly0zMR4PCAMDAwMDAwMDBAQEBAUGBwkPGBsaFxca',
  'GhYTEhEPDxEPCwkHBAQEBAMDAwMDAwMDAwMDAwMEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQUGBgYGBwcHBwcHBwcH',
  'BwcHBwcICAgICAgI'
].join('');

let demCache: Float32Array | null = null;
function getDem(): Float32Array {
  if (demCache) return demCache;
  const bin = atob(DEM_B64);
  const out = new Float32Array(DEM_NX * DEM_NZ);
  for (let i = 0; i < out.length; i++) out[i] = bin.charCodeAt(i) * DEM_METRES_PER_STEP;
  demCache = out;
  return out;
}

function catmullRom(t: number, w: number[]): void {
  const t2 = t * t;
  const t3 = t2 * t;
  w[0] = (-t3 + 2 * t2 - t) / 2;
  w[1] = (3 * t3 - 5 * t2 + 2) / 2;
  w[2] = (-3 * t3 + 4 * t2 + t) / 2;
  w[3] = (t3 - t2) / 2;
}

const _wx = [0, 0, 0, 0];
const _wz = [0, 0, 0, 0];

/** Ground elevation in metres above sea level at a scene position. */
export function afghanistanElevationMeters(x: number, z: number): number {
  const dem = getDem();
  const gx = (x - DEM_X0) / DEM_STEP;
  const gz = (z - DEM_Z0) / DEM_STEP;
  const ix = Math.floor(gx);
  const iz = Math.floor(gz);
  catmullRom(gx - ix, _wx);
  catmullRom(gz - iz, _wz);
  let sum = 0;
  for (let m = 0; m < 4; m++) {
    const row = Math.min(DEM_NZ - 1, Math.max(0, iz - 1 + m)) * DEM_NX;
    let rowSum = 0;
    for (let n = 0; n < 4; n++) {
      const col = Math.min(DEM_NX - 1, Math.max(0, ix - 1 + n));
      rowSum += dem[row + col] * _wx[n];
    }
    sum += rowSum * _wz[m];
  }
  return sum > 0 ? sum : 0;
}

// Vertical presentation: exaggerated for readability at hero size (not to scale)
export const RELIEF_BASE_Y = 0.06;
export const RELIEF_SCALE = 0.16;
export const RELIEF_GAMMA = 1.0;

export function elevationMetersToY(metres: number): number {
  const km = Math.max(metres, 0) / 1000;
  return RELIEF_BASE_Y + RELIEF_SCALE * Math.pow(km, RELIEF_GAMMA);
}

/** Scene-space terrain height (Y) at a scene position. */
export function afghanistanElevation(x: number, z: number): number {
  return elevationMetersToY(afghanistanElevationMeters(x, z));
}

// ---------------------------------------------------------------------------
// Watertight terrain mesh: conforming Delaunay triangulation of the exact boundary
// ---------------------------------------------------------------------------
export interface AfghanistanMeshData {
  /** The first `borderCount` points form the closed national boundary ring, in order. */
  borderCount: number;
  points: [number, number][];
  /** Triangles wound counter-clockwise seen from +Y (normals face up). */
  triangles: [number, number, number][];
}

const BORDER_MAX_STEP = 0.025; // ~4.8 km
const INTERIOR_STEP = 0.044; // ~8.4 km hexagonal lattice, matched to the elevation data
const INTERIOR_CLEARANCE = 0.026; // keeps lattice points clear of every boundary segment

interface DTri {
  a: number;
  b: number;
  c: number;
  x: number;
  y: number;
  r2: number;
}

function makeTri(px: Float64Array, pz: Float64Array, a: number, b: number, c: number): DTri {
  const ax = px[a];
  const ay = pz[a];
  const bx = px[b];
  const by = pz[b];
  const cx = px[c];
  const cy = pz[c];
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  if (Math.abs(d) < 1e-14) return { a, b, c, x: 0, y: 0, r2: Infinity };
  const a2 = ax * ax + ay * ay;
  const b2 = bx * bx + by * by;
  const c2 = cx * cx + cy * cy;
  const ux = (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d;
  const uy = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d;
  const dx = ax - ux;
  const dy = ay - uy;
  return { a, b, c, x: ux, y: uy, r2: dx * dx + dy * dy };
}

/** Bowyer–Watson with an x-sorted sweep (triangles retire once the sweep passes them). */
function delaunay(pts: readonly [number, number][]): [number, number, number][] {
  const n = pts.length;
  const px = new Float64Array(n + 3);
  const pz = new Float64Array(n + 3);
  for (let i = 0; i < n; i++) {
    px[i] = pts[i][0];
    pz[i] = pts[i][1];
  }
  px[n] = -40;
  pz[n] = -40;
  px[n + 1] = 40;
  pz[n + 1] = -40;
  px[n + 2] = 0;
  pz[n + 2] = 45;

  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => px[a] - px[b] || pz[a] - pz[b]);
  let active: DTri[] = [makeTri(px, pz, n, n + 1, n + 2)];
  const done: DTri[] = [];
  const edges: number[] = [];
  const keep: boolean[] = [];

  for (const p of order) {
    const x = px[p];
    const y = pz[p];
    edges.length = 0;
    let w = 0;
    for (let k = 0; k < active.length; k++) {
      const t = active[k];
      const dx = x - t.x;
      if (dx > 0 && dx * dx > t.r2) {
        done.push(t);
        continue;
      }
      const dy = y - t.y;
      if (dx * dx + dy * dy <= t.r2) {
        edges.push(t.a, t.b, t.b, t.c, t.c, t.a);
        continue;
      }
      active[w++] = t;
    }
    active.length = w;

    const m = edges.length >> 1;
    keep.length = m;
    keep.fill(true);
    for (let i = 0; i < m; i++) {
      if (!keep[i]) continue;
      const u = edges[2 * i];
      const v = edges[2 * i + 1];
      for (let j = i + 1; j < m; j++) {
        if (keep[j] && edges[2 * j] === v && edges[2 * j + 1] === u) {
          keep[i] = false;
          keep[j] = false;
          break;
        }
      }
    }
    for (let i = 0; i < m; i++) {
      if (keep[i]) active.push(makeTri(px, pz, edges[2 * i], edges[2 * i + 1], p));
    }
  }

  const out: [number, number, number][] = [];
  for (const list of [done, active]) {
    for (const t of list) {
      if (t.a < n && t.b < n && t.c < n) out.push([t.a, t.b, t.c]);
    }
  }
  return out;
}

function interiorLattice(): [number, number][] {
  const out: [number, number][] = [];
  const b = AFGHANISTAN_BOUNDS;
  const rowStep = (INTERIOR_STEP * Math.sqrt(3)) / 2;
  const xs: number[] = [];
  for (let row = 0, z = b.minZ + rowStep * 0.5; z < b.maxZ; z += rowStep, row++) {
    // Scanline crossings give the inside spans of this row exactly
    xs.length = 0;
    for (let i = 0; i < OUTLINE_N; i++) {
      const [xa, za] = AFGHANISTAN_OUTLINE[i];
      const [xb, zb] = AFGHANISTAN_OUTLINE[(i + 1) % OUTLINE_N];
      if (za > z !== zb > z) xs.push(xa + ((xb - xa) * (z - za)) / (zb - za));
    }
    xs.sort((p, q) => p - q);
    const off = (row & 1) === 1 ? INTERIOR_STEP * 0.5 : 0;
    for (let s = 0; s + 1 < xs.length; s += 2) {
      const start = Math.ceil((xs[s] - b.minX - off) / INTERIOR_STEP);
      for (let k = start; ; k++) {
        const x = b.minX + off + k * INTERIOR_STEP;
        if (x >= xs[s + 1]) break;
        if (!isNearBorder(x, z, INTERIOR_CLEARANCE)) out.push([x, z]);
      }
    }
  }
  return out;
}

let meshCache: AfghanistanMeshData | null = null;

export function buildAfghanistanMeshData(): AfghanistanMeshData {
  if (meshCache) return meshCache;

  // Boundary ring: every outline vertex kept, long segments subdivided
  let border: [number, number][] = [];
  for (let i = 0; i < OUTLINE_N; i++) {
    const [ax, az] = AFGHANISTAN_OUTLINE[i];
    const [bx, bz] = AFGHANISTAN_OUTLINE[(i + 1) % OUTLINE_N];
    const steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / BORDER_MAX_STEP));
    for (let s = 0; s < steps; s++) {
      border.push([ax + ((bx - ax) * s) / steps, az + ((bz - az) * s) / steps]);
    }
  }
  const interior = interiorLattice();

  let points: [number, number][] = [];
  let raw: [number, number, number][] = [];
  // Refine until every boundary segment is a Delaunay edge (normally one pass)
  for (let pass = 0; pass < 6; pass++) {
    points = border.concat(interior);
    raw = delaunay(points);
    const nb = border.length;
    // present[i] = 1 when boundary segment (i, i+1) is an edge of the triangulation
    const present = new Uint8Array(nb);
    const mark = (u: number, v: number) => {
      if (u >= nb || v >= nb) return;
      const lo = Math.min(u, v);
      const hi = Math.max(u, v);
      if (hi - lo === 1) present[lo] = 1;
      else if (lo === 0 && hi === nb - 1) present[nb - 1] = 1;
    };
    for (const [a, b, c] of raw) {
      mark(a, b);
      mark(b, c);
      mark(c, a);
    }
    const missing: boolean[] = [];
    let anyMissing = false;
    for (let i = 0; i < nb; i++) {
      missing.push(present[i] === 0);
      if (present[i] === 0) anyMissing = true;
    }
    if (!anyMissing) break;
    const next: [number, number][] = [];
    for (let i = 0; i < nb; i++) {
      const [ax, az] = border[i];
      next.push([ax, az]);
      if (missing[i]) {
        const [bx, bz] = border[(i + 1) % nb];
        next.push([(ax + bx) / 2, (az + bz) / 2]);
      }
    }
    border = next;
  }

  const triangles: [number, number, number][] = [];
  for (const [a, b, c] of raw) {
    const ax = points[b][0] - points[a][0];
    const az = points[b][1] - points[a][1];
    const bx = points[c][0] - points[a][0];
    const bz = points[c][1] - points[a][1];
    const crossY = az * bx - ax * bz;
    if (Math.abs(crossY) < 1e-10) continue; // degenerate sliver along a straight edge
    // The boundary is conforming, so any triangle touching a lattice point lies inside;
    // only triangles made purely of boundary points need the polygon test
    const nb = border.length;
    if (a < nb && b < nb && c < nb) {
      const cx = (points[a][0] + points[b][0] + points[c][0]) / 3;
      const cz = (points[a][1] + points[b][1] + points[c][1]) / 3;
      if (!isInsideAfghanistan(cx, cz)) continue;
    }
    triangles.push(crossY > 0 ? [a, b, c] : [a, c, b]);
  }

  meshCache = { borderCount: border.length, points, triangles };
  return meshCache;
}
