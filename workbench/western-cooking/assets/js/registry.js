/**
 * 暖炉厨房 · 汇总演示站全局注册表 (WesternKitchenRegistry)
 * 兼容本地回环 HTTP 服务与单文件离线双击版（零 fetch、零 ES Module）。
 */
(function (global) {
  'use strict';

  var REQUIRED_RECIPE_FIELDS = [
    'id',
    'categoryId',
    'title',
    'summary',
    'image',
    'imageType',
    'imageLabel',
    'servings',
    'prepTime',
    'cookTime',
    'totalTime',
    'difficulty',
    'cookwareType',
    'safeTemp',
    'ingredients',
    'tools',
    'steps',
    'timeline',
    'doneness',
    'substitutions',
    'failures',
    'healthNotes',
    'allergens',
    'foodSafety',
    'sources'
  ];

  var groups = [
    { id: 'all', label: '全部菜谱' },
    { id: 'main', label: '主菜核心' },
    { id: 'staple', label: '意面与谷物' },
    { id: 'salad-soup-side', label: '沙拉·汤·配菜' },
    { id: 'brunch-dessert', label: '早餐与轻甜点' }
  ];

  var categories = [];
  var recipes = [];
  var foodSafety = null;
  var validationWarnings = [];

  function findCategoryIndex(categoryId) {
    for (var i = 0; i < categories.length; i++) {
      if (categories[i].id === categoryId) return i;
    }
    return -1;
  }

  function registerFoodSafety(data) {
    foodSafety = data || null;
  }

  function registerPlannedCategories(list) {
    if (!Array.isArray(list)) return;
    list.forEach(function (item) {
      if (!item || !item.id) return;
      var idx = findCategoryIndex(item.id);
      var entry = Object.assign(
        {
          status: 'planned',
          recipeCount: 0,
          plannedPoints: [],
          description: '',
          badgeText: '待整合'
        },
        item
      );
      if (idx === -1) {
        categories.push(entry);
      } else if (categories[idx].status !== 'active') {
        categories[idx] = Object.assign({}, categories[idx], entry);
      }
    });
  }

  function validateRecipe(item) {
    var missing = [];
    REQUIRED_RECIPE_FIELDS.forEach(function (field) {
      var val = item[field];
      var empty =
        val === undefined ||
        val === null ||
        val === '' ||
        (Array.isArray(val) && val.length === 0);
      if (empty) missing.push(field);
    });
    if (item && Array.isArray(item.sources)) {
      item.sources.forEach(function (s, i) {
        if (!s || !s.url || String(s.url).indexOf('https://') !== 0) {
          validationWarnings.push(
            '菜谱 [' + (item.id || 'unknown') + '] sources[' + i + '] 缺少有效 https:// 链接'
          );
        }
      });
    }
    if (missing.length > 0) {
      validationWarnings.push(
        '菜谱 [' + (item.id || 'unknown') + '] 缺少必填字段: ' + missing.join(', ')
      );
    }
    return missing.length === 0;
  }

  function registerCategory(meta, categoryRecipes) {
    if (!meta || !meta.id) {
      validationWarnings.push('registerCategory 缺少有效的 meta.id');
      return;
    }
    var list = Array.isArray(categoryRecipes) ? categoryRecipes : [];
    var activeRecipes = [];

    list.forEach(function (raw, idx) {
      var item = Object.assign(
        {
          order: idx + 1,
          categoryId: meta.id,
          categoryTitle: meta.title,
          group: meta.group || 'main',
          dietStyle: 'veg',
          tags: [],
          imageType: 'diagram-illustration',
          imageLabel: '原创教学矢量示意图 · 非实拍照片',
          allergenCodes: []
        },
        raw
      );
      validateRecipe(item);

      var existingIdx = -1;
      for (var j = 0; j < recipes.length; j++) {
        if (recipes[j].id === item.id) {
          existingIdx = j;
          break;
        }
      }
      if (existingIdx >= 0) {
        recipes[existingIdx] = item;
      } else {
        recipes.push(item);
      }
      activeRecipes.push(item);
    });

    var mergedMeta = Object.assign({}, meta, {
      status: activeRecipes.length > 0 ? 'active' : (meta.status || 'planned'),
      recipeCount: activeRecipes.length,
      badgeText: activeRecipes.length > 0 ? '已上线' : '待整合'
    });

    var cIdx = findCategoryIndex(meta.id);
    if (cIdx === -1) {
      categories.push(mergedMeta);
    } else {
      categories[cIdx] = Object.assign({}, categories[cIdx], mergedMeta);
    }
  }

  function getCategories(groupFilter) {
    if (!groupFilter || groupFilter === 'all') {
      return categories.slice();
    }
    return categories.filter(function (c) {
      return c.group === groupFilter;
    });
  }

  function getCategoryById(categoryId) {
    var idx = findCategoryIndex(categoryId);
    return idx >= 0 ? categories[idx] : null;
  }

  function getRecipes(filters) {
    var f = filters || {};
    var query = (f.query || '').trim().toLowerCase();
    var excludes = Array.isArray(f.excludeAllergens) ? f.excludeAllergens : [];

    return recipes.filter(function (r) {
      if (f.group && f.group !== 'all' && r.group !== f.group) return false;
      if (f.categoryId && f.categoryId !== 'all' && r.categoryId !== f.categoryId) return false;
      if (f.dietStyle && f.dietStyle !== 'all' && r.dietStyle !== f.dietStyle) return false;
      if (f.cookware && f.cookware !== 'all' && r.cookwareType !== f.cookware) return false;
      if (f.difficulty && f.difficulty !== 'all' && r.difficulty !== f.difficulty) return false;
      if (f.quickOnly && Number(r.totalMinutes || 999) > 25) return false;
      if (excludes.length > 0) {
        var codes = Array.isArray(r.allergenCodes) ? r.allergenCodes : [];
        for (var i = 0; i < excludes.length; i++) {
          if (codes.indexOf(excludes[i]) !== -1) return false;
        }
      }
      if (query) {
        var ingNames = [];
        if (Array.isArray(r.ingredients)) {
          r.ingredients.forEach(function (g) {
            if (g && Array.isArray(g.items)) {
              g.items.forEach(function (it) {
                if (it && it.name) ingNames.push(it.name);
              });
            }
          });
        }
        var haystack = [
          r.title,
          r.subtitle,
          r.summary,
          r.categoryTitle,
          r.proteinLabel,
          r.cookwareLabel,
          (r.tags || []).join(' '),
          ingNames.join(' ')
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (haystack.indexOf(query) === -1) return false;
      }
      return true;
    });
  }

  function getRecipeById(recipeId) {
    for (var i = 0; i < recipes.length; i++) {
      if (recipes[i].id === recipeId) return recipes[i];
    }
    return null;
  }

  function getAdjacentRecipes(recipeId, scopeCategoryId) {
    var pool = scopeCategoryId ? getRecipes({ categoryId: scopeCategoryId }) : recipes;
    var idx = -1;
    for (var i = 0; i < pool.length; i++) {
      if (pool[i].id === recipeId) {
        idx = i;
        break;
      }
    }
    if (idx === -1) {
      return { prev: null, next: null, index: -1, total: pool.length };
    }
    return {
      prev: idx > 0 ? pool[idx - 1] : null,
      next: idx < pool.length - 1 ? pool[idx + 1] : null,
      index: idx,
      total: pool.length
    };
  }

  function getFoodSafety() {
    return foodSafety;
  }

  function getStats() {
    var activeCategories = categories.filter(function (c) {
      return c.status === 'active';
    }).length;
    var groupCounts = { all: recipes.length };
    recipes.forEach(function (r) {
      groupCounts[r.group] = (groupCounts[r.group] || 0) + 1;
    });
    return {
      totalCategories: categories.length,
      activeCategories: activeCategories,
      totalRecipes: recipes.length,
      groupCounts: groupCounts,
      warningCount: validationWarnings.length
    };
  }

  global.WesternKitchenRegistry = {
    groups: groups,
    registerFoodSafety: registerFoodSafety,
    registerPlannedCategories: registerPlannedCategories,
    registerCategory: registerCategory,
    getCategories: getCategories,
    getCategoryById: getCategoryById,
    getRecipes: getRecipes,
    getRecipeById: getRecipeById,
    getAdjacentRecipes: getAdjacentRecipes,
    getFoodSafety: getFoodSafety,
    getStats: getStats,
    getValidationWarnings: function () {
      return validationWarnings.slice();
    }
  };
})(window);
