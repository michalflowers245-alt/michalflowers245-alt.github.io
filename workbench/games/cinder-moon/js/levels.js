(() => {
  'use strict';
  const R = globalThis.R;

  // 左右端点用世界坐标。两层各升 88px，普通跳跃即可逐层上檐。
  const floor = 440, lower = 352, upper = 264;
  const ground = (x, end) => ({ kind: 'ground', x, y: floor, w: end - x, h: 100 });
  const ledge = (kind, h) => (x, end, y) => ({ kind, x, y, w: end - x, h });
  const roof = ledge('roof', 20);
  const wood = ledge('wood', 14);
  const stone = ledge('stone', 18);
  const point = x => ({ x, y: floor });
  const enemy = (type, x, y = floor) => ({ type, x, y });

  const item = (type, x, surface = floor) => ({ type, x, y: surface - 32 });
  const coin = (x, surface) => item('coin', x, surface);
  const row = (x, count, surface) =>
    Array.from({ length: count }, (_, i) => coin(x + i * 48, surface));

  // 取首枚铜钱的中心作起跳点，边缘前留 28px。开放缺口画出落回原层的弧线。
  const arc = (edge, landing, surface = floor) => {
    const mid = (edge + landing) / 2;
    return [coin(edge - 28, surface), coin(mid - 40, surface - 76),
      coin(mid, surface - 96), coin(mid + 40, surface - 76), coin(landing + 24, surface)];
  };
  // 上方有桥时，单跳会先落在桥上。钱路在桥面收平，避免引导玩家往桥下落。
  const bridge = edge => [coin(edge - 28), coin(edge + 52, lower), coin(edge + 108, lower)];

  function stage(name, subtitle, theme, width, firstFlag, platforms, enemies, items) {
    const arena = width - 960;
    const lastFlag = arena - 304;
    // 避开灯门两侧立柱。第一门后回血再选路线，第二门后步行可取两件决战补给。
    items.push(item('heal', firstFlag + 112), ...row(firstFlag + 184, 2, floor),
      item('energy', lastFlag + 112), item('heal', lastFlag + 208));
    items.sort((a, b) => a.x - b.x);
    enemies.push(enemy('boss', arena + 720));
    return {
      name, subtitle, theme, width, arena, spawn: point(104),
      platforms, enemies, items, checkpoints: [point(firstFlag), point(lastFlag)]
    };
  }

  R.levels = [
    stage('暮色山城', '灯火初明，飞檐追影', 'dusk', 4600, 1784, [
      // 浅沟练习跳上连檐。后半段走地面拾钱，或越过射手，在末段木台上补能。
      ground(0, 864), ground(960, 2472), ground(2584, 4600),
      wood(288, 576, lower), roof(512, 872, upper), roof(808, 1296, lower),
      wood(1992, 2256, lower), roof(2184, 2400, upper),
      roof(2512, 2816, upper), wood(2752, 3152, lower)
    ], [
      enemy('guard', 648), enemy('archer', 1168, lower), enemy('guard', 1432),
      enemy('guard', 2312, upper), enemy('kite', 2640, 184),
      enemy('archer', 2720), enemy('brute', 3016, lower)
    ], [
      ...row(184, 2, floor), ...row(336, 3, lower), ...row(576, 5, upper),
      ...bridge(864), item('energy', 1256, lower), ...row(1504, 2, floor),
      ...row(2048, 3, lower), coin(2372, upper), ...arc(2472, 2584),
      ...row(2552, 2, upper), ...row(2848, 3, floor), item('energy', 3104, lower)
    ]),

    stage('雾竹水关', '竹桥潮起，弦响雾中', 'mist', 5500, 2064, [
      // 断桥、整桥交替。第二组从上层自然落回长桥，再选上檐或留在桥面回血。
      ground(0, 848), ground(968, 1584), ground(1712, 2784),
      ground(2904, 3544), ground(3672, 5500),
      stone(280, 544, lower), wood(496, 824, upper),
      wood(916, 1256, upper), wood(1184, 1416, lower), wood(1488, 1872, lower),
      stone(2264, 2520, lower), wood(2456, 2640, upper),
      wood(2584, 3016, lower), wood(2944, 3216, upper),
      stone(3152, 3544, lower), stone(3672, 3984, lower), roof(3808, 4032, upper)
    ], [
      enemy('guard', 624), enemy('archer', 744, upper), enemy('brute', 1136),
      enemy('archer', 1264, lower), enemy('kite', 1600, 208),
      enemy('guard', 2576, upper), enemy('kite', 2936, 184), enemy('archer', 3056, upper),
      enemy('guard', 3160), enemy('archer', 3328, lower),
      enemy('kite', 3728, 192), enemy('brute', 3912, lower)
    ], [
      ...row(328, 3, lower), coin(568, upper), coin(796, upper), ...arc(848, 968),
      item('heal', 1048, upper), item('energy', 1360, lower),
      ...bridge(1584), ...row(1760, 2, lower),
      ...row(2312, 2, lower), item('energy', 2496, upper),
      ...bridge(2784), ...row(3120, 2, upper), item('heal', 3432, lower),
      coin(3516, lower), ...arc(3544, 3672), coin(3720, lower),
      item('energy', 3968, upper)
    ]),

    stage('月下天守', '踏过重檐，决战孤城', 'night', 6400, 2488, [
      // 三段连檐。保留首处高台失足回退，机关前把断开的踏板铺成可站稳的长檐。
      ground(0, 736), ground(864, 1424), ground(1552, 2104), ground(2240, 3136),
      ground(3272, 3920), ground(4064, 4584), ground(4728, 6400),
      stone(256, 488, lower), roof(432, 744, upper), roof(688, 1008, lower),
      roof(952, 1328, upper), roof(1464, 1848, upper),
      wood(1784, 2336, lower),
      stone(2696, 3008, lower), roof(2944, 3160, upper), roof(3280, 3624, upper),
      wood(3560, 4176, lower), roof(3760, 4056, upper),
      roof(4160, 4560, upper), roof(4696, 4944, upper)
    ], [
      enemy('guard', 616), enemy('kite', 784, 224),
      enemy('archer', 1136, upper), enemy('brute', 1256),
      enemy('guard', 1760), enemy('kite', 1816, 168), enemy('archer', 1888, lower),
      enemy('guard', 3032, upper), enemy('kite', 3320, 176), enemy('brute', 3520),
      enemy('archer', 3544, upper), enemy('guard', 3696, lower), enemy('kite', 3872, 192),
      enemy('archer', 4272, upper), enemy('brute', 4368)
    ], [
      ...row(304, 2, lower), ...row(496, 4, upper), ...bridge(736),
      item('energy', 1008, upper), coin(1300, upper), coin(1396, upper - 96),
      ...arc(1424, 1552), item('heal', 1608, upper),
      item('energy', 2016, lower), ...bridge(2104),
      ...row(2768, 2, lower), coin(3132, upper), ...arc(3136, 3272),
      ...row(3344, 2, upper), item('heal', 3816, lower), ...bridge(3920),
      ...row(3980, 2, upper), ...row(4416, 2, upper), coin(4532, upper),
      ...arc(4584, 4728), item('energy', 4864, upper)
    ])
  ];
})();
