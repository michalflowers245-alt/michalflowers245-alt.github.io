/**
 * 构图实验室 · 全局注册表 (CompositionRegistry)
 * 支持：拍人/拍物体题材切换、6 大场景、素材类型筛选（照片风格示例 vs 教学示意图）、难度与关键词检索。
 */
(function (global) {
  'use strict';

  var REQUIRED_CASE_FIELDS = [
    'id',
    'styleId',
    'subject',
    'title',
    'image',
    'imageLabel',
    'difficulty',
    'pose',
    'camera',
    'background',
    'lighting',
    'steps',
    'mistakes',
    'improvements'
  ];

  var subjects = [
    { id: 'all', label: '全部题材', shortLabel: '全部' },
    { id: 'portrait', label: '拍人核心', shortLabel: '拍人' },
    { id: 'object', label: '拍物体', shortLabel: '拍物体' }
  ];

  var styles = [];
  var cases = [];
  var validationWarnings = [];

  function findStyleIndex(styleId) {
    for (var i = 0; i < styles.length; i++) {
      if (styles[i].id === styleId) return i;
    }
    return -1;
  }

  function registerPlannedStyles(list) {
    if (!Array.isArray(list)) return;
    list.forEach(function (item) {
      if (!item || !item.id) return;
      var idx = findStyleIndex(item.id);
      var entry = Object.assign(
        {
          status: 'planned',
          caseCount: 0,
          photoCount: 0,
          diagramCount: 0,
          plannedPoints: [],
          description: '',
          badgeText: '待整合'
        },
        item
      );
      if (idx === -1) {
        styles.push(entry);
      } else if (styles[idx].status !== 'active') {
        styles[idx] = Object.assign({}, styles[idx], entry);
      }
    });
  }

  function validateCase(caseItem) {
    var missing = [];
    REQUIRED_CASE_FIELDS.forEach(function (field) {
      var val = caseItem[field];
      var empty =
        val === undefined ||
        val === null ||
        val === '' ||
        (Array.isArray(val) && val.length === 0);
      if (empty) missing.push(field);
    });
    if (missing.length > 0) {
      validationWarnings.push(
        '案例 [' + (caseItem.id || 'unknown') + '] 缺少必填字段: ' + missing.join(', ')
      );
    }
    return missing.length === 0;
  }

  function registerStyle(styleMeta, styleCases) {
    if (!styleMeta || !styleMeta.id) {
      validationWarnings.push('registerStyle 缺少有效的 styleMeta.id');
      return;
    }
    var list = Array.isArray(styleCases) ? styleCases : [];
    var activeCases = [];
    var photoCount = 0;
    var diagramCount = 0;

    list.forEach(function (rawCase, idx) {
      var c = Object.assign(
        {
          order: idx + 1,
          styleId: styleMeta.id,
          subject: styleMeta.subject || 'portrait',
          tags: [],
          imageType: 'ai-generated',
          imageLabel: 'AI 生成照片风格示例（非真实相机实拍）',
          hasInteractiveOverlay: true
        },
        rawCase
      );
      validateCase(c);
      if (c.imageType === 'ai-generated' || c.imageType === 'real-photo') {
        photoCount += 1;
      } else {
        diagramCount += 1;
      }

      var existingIdx = -1;
      for (var j = 0; j < cases.length; j++) {
        if (cases[j].id === c.id) {
          existingIdx = j;
          break;
        }
      }
      if (existingIdx >= 0) {
        cases[existingIdx] = c;
      } else {
        cases.push(c);
      }
      activeCases.push(c);
    });

    var mergedMeta = Object.assign({}, styleMeta, {
      status: activeCases.length > 0 ? 'active' : (styleMeta.status || 'planned'),
      caseCount: activeCases.length,
      photoCount: photoCount,
      diagramCount: diagramCount,
      badgeText: activeCases.length > 0 ? '已上线' : '待整合'
    });

    var sIdx = findStyleIndex(styleMeta.id);
    if (sIdx === -1) {
      styles.push(mergedMeta);
    } else {
      styles[sIdx] = Object.assign({}, styles[sIdx], mergedMeta);
    }
  }

  function getStyles(subjectFilter) {
    if (!subjectFilter || subjectFilter === 'all') {
      return styles.slice();
    }
    return styles.filter(function (s) {
      return s.subject === subjectFilter;
    });
  }

  function getStyleById(styleId) {
    var idx = findStyleIndex(styleId);
    return idx >= 0 ? styles[idx] : null;
  }

  function getCases(filters) {
    var f = filters || {};
    var query = (f.query || '').trim().toLowerCase();

    var filtered = cases.filter(function (c) {
      if (f.subject && f.subject !== 'all' && c.subject !== f.subject) {
        return false;
      }
      if (f.styleId && f.styleId !== 'all' && c.styleId !== f.styleId) {
        return false;
      }
      if (f.difficulty && f.difficulty !== 'all' && c.difficulty !== f.difficulty) {
        return false;
      }
      if (f.assetType && f.assetType !== 'all') {
        if (f.assetType === 'ai-generated') {
          if (c.imageType !== 'ai-generated' && c.imageType !== 'real-photo') return false;
        } else if (c.imageType !== f.assetType) {
          return false;
        }
      }
      if (query) {
        var stObj = getStyleById(c.styleId);
        var haystack = [
          c.title,
          c.subtitle,
          c.summary,
          c.rule,
          c.sceneBadge,
          c.difficulty,
          stObj && stObj.title,
          stObj && stObj.shortTitle,
          (c.tags || []).join(' '),
          c.camera && c.camera.distance,
          c.camera && c.camera.focal,
          c.camera && c.camera.angle,
          c.lighting && c.lighting.direction,
          c.lighting && c.lighting.time,
          (c.steps || []).join(' ')
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (haystack.indexOf(query) === -1) {
          return false;
        }
      }
      return true;
    });

    // 默认优先展示照片风格示例（在“全部风格”视图保持场景内顺序）
    if (f.prioritizePhotos !== false && (!f.styleId || f.styleId === 'all')) {
      var photos = filtered.filter(function (c) { return c.imageType !== 'diagram-only'; });
      var diagrams = filtered.filter(function (c) { return c.imageType === 'diagram-only'; });
      return photos.concat(diagrams);
    }
    return filtered;
  }

  function getCaseById(caseId) {
    for (var i = 0; i < cases.length; i++) {
      if (cases[i].id === caseId) return cases[i];
    }
    return null;
  }

  function getAdjacentCases(caseId, scopeStyleId) {
    var pool = scopeStyleId ? getCases({ styleId: scopeStyleId, prioritizePhotos: false }) : cases;
    var idx = -1;
    for (var i = 0; i < pool.length; i++) {
      if (pool[i].id === caseId) {
        idx = i;
        break;
      }
    }
    if (idx === -1) return { prev: null, next: null, index: -1, total: pool.length };
    return {
      prev: idx > 0 ? pool[idx - 1] : null,
      next: idx < pool.length - 1 ? pool[idx + 1] : null,
      index: idx,
      total: pool.length
    };
  }

  function getStats() {
    var activeStyles = styles.filter(function (s) { return s.status === 'active'; }).length;
    var photoCases = cases.filter(function (c) {
      return c.imageType === 'ai-generated' || c.imageType === 'real-photo';
    }).length;
    return {
      totalStyles: styles.length,
      activeStyles: activeStyles,
      plannedStyles: styles.length - activeStyles,
      totalCases: cases.length,
      portraitCases: cases.filter(function (c) { return c.subject === 'portrait'; }).length,
      objectCases: cases.filter(function (c) { return c.subject === 'object'; }).length,
      photoCases: photoCases,
      diagramCases: cases.length - photoCases
    };
  }

  global.CompositionRegistry = {
    subjects: subjects,
    registerPlannedStyles: registerPlannedStyles,
    registerStyle: registerStyle,
    getStyles: getStyles,
    getStyleById: getStyleById,
    getCases: getCases,
    getCaseById: getCaseById,
    getAdjacentCases: getAdjacentCases,
    getStats: getStats,
    getWarnings: function () { return validationWarnings.slice(); }
  };
})(window);
