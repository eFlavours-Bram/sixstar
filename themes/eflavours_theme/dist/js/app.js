/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/jquery-ui/ui/keycode.js":
/*!**********************************************!*\
  !*** ./node_modules/jquery-ui/ui/keycode.js ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
 * jQuery UI Keycode 1.13.0
 * http://jqueryui.com
 *
 * Copyright jQuery Foundation and other contributors
 * Released under the MIT license.
 * http://jquery.org/license
 */
//>>label: Keycode
//>>group: Core
//>>description: Provide keycodes as keynames
//>>docs: http://api.jqueryui.com/jQuery.ui.keyCode/
(function (factory) {
  "use strict";

  if (true) {
    // AMD. Register as an anonymous module.
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [__webpack_require__(/*! jquery */ "jquery"), __webpack_require__(/*! ./version */ "./node_modules/jquery-ui/ui/version.js")], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
})(function ($) {
  "use strict";

  return $.ui.keyCode = {
    BACKSPACE: 8,
    COMMA: 188,
    DELETE: 46,
    DOWN: 40,
    END: 35,
    ENTER: 13,
    ESCAPE: 27,
    HOME: 36,
    LEFT: 37,
    PAGE_DOWN: 34,
    PAGE_UP: 33,
    PERIOD: 190,
    RIGHT: 39,
    SPACE: 32,
    TAB: 9,
    UP: 38
  };
});

/***/ }),

/***/ "./node_modules/jquery-ui/ui/safe-active-element.js":
/*!**********************************************************!*\
  !*** ./node_modules/jquery-ui/ui/safe-active-element.js ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;(function (factory) {
  "use strict";

  if (true) {
    // AMD. Register as an anonymous module.
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [__webpack_require__(/*! jquery */ "jquery"), __webpack_require__(/*! ./version */ "./node_modules/jquery-ui/ui/version.js")], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
})(function ($) {
  "use strict";

  return $.ui.safeActiveElement = function (document) {
    var activeElement; // Support: IE 9 only
    // IE9 throws an "Unspecified error" accessing document.activeElement from an <iframe>

    try {
      activeElement = document.activeElement;
    } catch (error) {
      activeElement = document.body;
    } // Support: IE 9 - 11 only
    // IE may return null instead of an element
    // Interestingly, this only seems to occur when NOT in an iframe


    if (!activeElement) {
      activeElement = document.body;
    } // Support: IE 11 only
    // IE11 returns a seemingly empty object in some cases when accessing
    // document.activeElement from an <iframe>


    if (!activeElement.nodeName) {
      activeElement = document.body;
    }

    return activeElement;
  };
});

/***/ }),

/***/ "./node_modules/jquery-ui/ui/unique-id.js":
/*!************************************************!*\
  !*** ./node_modules/jquery-ui/ui/unique-id.js ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
 * jQuery UI Unique ID 1.13.0
 * http://jqueryui.com
 *
 * Copyright jQuery Foundation and other contributors
 * Released under the MIT license.
 * http://jquery.org/license
 */
//>>label: uniqueId
//>>group: Core
//>>description: Functions to generate and remove uniqueId's
//>>docs: http://api.jqueryui.com/uniqueId/
(function (factory) {
  "use strict";

  if (true) {
    // AMD. Register as an anonymous module.
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [__webpack_require__(/*! jquery */ "jquery"), __webpack_require__(/*! ./version */ "./node_modules/jquery-ui/ui/version.js")], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
})(function ($) {
  "use strict";

  return $.fn.extend({
    uniqueId: function () {
      var uuid = 0;
      return function () {
        return this.each(function () {
          if (!this.id) {
            this.id = "ui-id-" + ++uuid;
          }
        });
      };
    }(),
    removeUniqueId: function () {
      return this.each(function () {
        if (/^ui-id-\d+$/.test(this.id)) {
          $(this).removeAttr("id");
        }
      });
    }
  });
});

/***/ }),

/***/ "./node_modules/jquery-ui/ui/version.js":
/*!**********************************************!*\
  !*** ./node_modules/jquery-ui/ui/version.js ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;(function (factory) {
  "use strict";

  if (true) {
    // AMD. Register as an anonymous module.
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [__webpack_require__(/*! jquery */ "jquery")], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
})(function ($) {
  "use strict";

  $.ui = $.ui || {};
  return $.ui.version = "1.13.0";
});

/***/ }),

/***/ "./node_modules/jquery-ui/ui/widget.js":
/*!*********************************************!*\
  !*** ./node_modules/jquery-ui/ui/widget.js ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
 * jQuery UI Widget 1.13.0
 * http://jqueryui.com
 *
 * Copyright jQuery Foundation and other contributors
 * Released under the MIT license.
 * http://jquery.org/license
 */
//>>label: Widget
//>>group: Core
//>>description: Provides a factory for creating stateful widgets with a common API.
//>>docs: http://api.jqueryui.com/jQuery.widget/
//>>demos: http://jqueryui.com/widget/
(function (factory) {
  "use strict";

  if (true) {
    // AMD. Register as an anonymous module.
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [__webpack_require__(/*! jquery */ "jquery"), __webpack_require__(/*! ./version */ "./node_modules/jquery-ui/ui/version.js")], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
})(function ($) {
  "use strict";

  var widgetUuid = 0;
  var widgetHasOwnProperty = Array.prototype.hasOwnProperty;
  var widgetSlice = Array.prototype.slice;

  $.cleanData = function (orig) {
    return function (elems) {
      var events, elem, i;

      for (i = 0; (elem = elems[i]) != null; i++) {
        // Only trigger remove when necessary to save time
        events = $._data(elem, "events");

        if (events && events.remove) {
          $(elem).triggerHandler("remove");
        }
      }

      orig(elems);
    };
  }($.cleanData);

  $.widget = function (name, base, prototype) {
    var existingConstructor, constructor, basePrototype; // ProxiedPrototype allows the provided prototype to remain unmodified
    // so that it can be used as a mixin for multiple widgets (#8876)

    var proxiedPrototype = {};
    var namespace = name.split(".")[0];
    name = name.split(".")[1];
    var fullName = namespace + "-" + name;

    if (!prototype) {
      prototype = base;
      base = $.Widget;
    }

    if (Array.isArray(prototype)) {
      prototype = $.extend.apply(null, [{}].concat(prototype));
    } // Create selector for plugin


    $.expr.pseudos[fullName.toLowerCase()] = function (elem) {
      return !!$.data(elem, fullName);
    };

    $[namespace] = $[namespace] || {};
    existingConstructor = $[namespace][name];

    constructor = $[namespace][name] = function (options, element) {
      // Allow instantiation without "new" keyword
      if (!this._createWidget) {
        return new constructor(options, element);
      } // Allow instantiation without initializing for simple inheritance
      // must use "new" keyword (the code above always passes args)


      if (arguments.length) {
        this._createWidget(options, element);
      }
    }; // Extend with the existing constructor to carry over any static properties


    $.extend(constructor, existingConstructor, {
      version: prototype.version,
      // Copy the object used to create the prototype in case we need to
      // redefine the widget later
      _proto: $.extend({}, prototype),
      // Track widgets that inherit from this widget in case this widget is
      // redefined after a widget inherits from it
      _childConstructors: []
    });
    basePrototype = new base(); // We need to make the options hash a property directly on the new instance
    // otherwise we'll modify the options hash on the prototype that we're
    // inheriting from

    basePrototype.options = $.widget.extend({}, basePrototype.options);
    $.each(prototype, function (prop, value) {
      if (typeof value !== "function") {
        proxiedPrototype[prop] = value;
        return;
      }

      proxiedPrototype[prop] = function () {
        function _super() {
          return base.prototype[prop].apply(this, arguments);
        }

        function _superApply(args) {
          return base.prototype[prop].apply(this, args);
        }

        return function () {
          var __super = this._super;
          var __superApply = this._superApply;
          var returnValue;
          this._super = _super;
          this._superApply = _superApply;
          returnValue = value.apply(this, arguments);
          this._super = __super;
          this._superApply = __superApply;
          return returnValue;
        };
      }();
    });
    constructor.prototype = $.widget.extend(basePrototype, {
      // TODO: remove support for widgetEventPrefix
      // always use the name + a colon as the prefix, e.g., draggable:start
      // don't prefix for widgets that aren't DOM-based
      widgetEventPrefix: existingConstructor ? basePrototype.widgetEventPrefix || name : name
    }, proxiedPrototype, {
      constructor: constructor,
      namespace: namespace,
      widgetName: name,
      widgetFullName: fullName
    }); // If this widget is being redefined then we need to find all widgets that
    // are inheriting from it and redefine all of them so that they inherit from
    // the new version of this widget. We're essentially trying to replace one
    // level in the prototype chain.

    if (existingConstructor) {
      $.each(existingConstructor._childConstructors, function (i, child) {
        var childPrototype = child.prototype; // Redefine the child widget using the same prototype that was
        // originally used, but inherit from the new version of the base

        $.widget(childPrototype.namespace + "." + childPrototype.widgetName, constructor, child._proto);
      }); // Remove the list of existing child constructors from the old constructor
      // so the old child constructors can be garbage collected

      delete existingConstructor._childConstructors;
    } else {
      base._childConstructors.push(constructor);
    }

    $.widget.bridge(name, constructor);
    return constructor;
  };

  $.widget.extend = function (target) {
    var input = widgetSlice.call(arguments, 1);
    var inputIndex = 0;
    var inputLength = input.length;
    var key;
    var value;

    for (; inputIndex < inputLength; inputIndex++) {
      for (key in input[inputIndex]) {
        value = input[inputIndex][key];

        if (widgetHasOwnProperty.call(input[inputIndex], key) && value !== undefined) {
          // Clone objects
          if ($.isPlainObject(value)) {
            target[key] = $.isPlainObject(target[key]) ? $.widget.extend({}, target[key], value) : // Don't extend strings, arrays, etc. with objects
            $.widget.extend({}, value); // Copy everything else by reference
          } else {
            target[key] = value;
          }
        }
      }
    }

    return target;
  };

  $.widget.bridge = function (name, object) {
    var fullName = object.prototype.widgetFullName || name;

    $.fn[name] = function (options) {
      var isMethodCall = typeof options === "string";
      var args = widgetSlice.call(arguments, 1);
      var returnValue = this;

      if (isMethodCall) {
        // If this is an empty collection, we need to have the instance method
        // return undefined instead of the jQuery instance
        if (!this.length && options === "instance") {
          returnValue = undefined;
        } else {
          this.each(function () {
            var methodValue;
            var instance = $.data(this, fullName);

            if (options === "instance") {
              returnValue = instance;
              return false;
            }

            if (!instance) {
              return $.error("cannot call methods on " + name + " prior to initialization; " + "attempted to call method '" + options + "'");
            }

            if (typeof instance[options] !== "function" || options.charAt(0) === "_") {
              return $.error("no such method '" + options + "' for " + name + " widget instance");
            }

            methodValue = instance[options].apply(instance, args);

            if (methodValue !== instance && methodValue !== undefined) {
              returnValue = methodValue && methodValue.jquery ? returnValue.pushStack(methodValue.get()) : methodValue;
              return false;
            }
          });
        }
      } else {
        // Allow multiple hashes to be passed on init
        if (args.length) {
          options = $.widget.extend.apply(null, [options].concat(args));
        }

        this.each(function () {
          var instance = $.data(this, fullName);

          if (instance) {
            instance.option(options || {});

            if (instance._init) {
              instance._init();
            }
          } else {
            $.data(this, fullName, new object(options, this));
          }
        });
      }

      return returnValue;
    };
  };

  $.Widget = function () {};

  $.Widget._childConstructors = [];
  $.Widget.prototype = {
    widgetName: "widget",
    widgetEventPrefix: "",
    defaultElement: "<div>",
    options: {
      classes: {},
      disabled: false,
      // Callbacks
      create: null
    },
    _createWidget: function (options, element) {
      element = $(element || this.defaultElement || this)[0];
      this.element = $(element);
      this.uuid = widgetUuid++;
      this.eventNamespace = "." + this.widgetName + this.uuid;
      this.bindings = $();
      this.hoverable = $();
      this.focusable = $();
      this.classesElementLookup = {};

      if (element !== this) {
        $.data(element, this.widgetFullName, this);

        this._on(true, this.element, {
          remove: function (event) {
            if (event.target === element) {
              this.destroy();
            }
          }
        });

        this.document = $(element.style ? // Element within the document
        element.ownerDocument : // Element is window or document
        element.document || element);
        this.window = $(this.document[0].defaultView || this.document[0].parentWindow);
      }

      this.options = $.widget.extend({}, this.options, this._getCreateOptions(), options);

      this._create();

      if (this.options.disabled) {
        this._setOptionDisabled(this.options.disabled);
      }

      this._trigger("create", null, this._getCreateEventData());

      this._init();
    },
    _getCreateOptions: function () {
      return {};
    },
    _getCreateEventData: $.noop,
    _create: $.noop,
    _init: $.noop,
    destroy: function () {
      var that = this;

      this._destroy();

      $.each(this.classesElementLookup, function (key, value) {
        that._removeClass(value, key);
      }); // We can probably remove the unbind calls in 2.0
      // all event bindings should go through this._on()

      this.element.off(this.eventNamespace).removeData(this.widgetFullName);
      this.widget().off(this.eventNamespace).removeAttr("aria-disabled"); // Clean up events and states

      this.bindings.off(this.eventNamespace);
    },
    _destroy: $.noop,
    widget: function () {
      return this.element;
    },
    option: function (key, value) {
      var options = key;
      var parts;
      var curOption;
      var i;

      if (arguments.length === 0) {
        // Don't return a reference to the internal hash
        return $.widget.extend({}, this.options);
      }

      if (typeof key === "string") {
        // Handle nested keys, e.g., "foo.bar" => { foo: { bar: ___ } }
        options = {};
        parts = key.split(".");
        key = parts.shift();

        if (parts.length) {
          curOption = options[key] = $.widget.extend({}, this.options[key]);

          for (i = 0; i < parts.length - 1; i++) {
            curOption[parts[i]] = curOption[parts[i]] || {};
            curOption = curOption[parts[i]];
          }

          key = parts.pop();

          if (arguments.length === 1) {
            return curOption[key] === undefined ? null : curOption[key];
          }

          curOption[key] = value;
        } else {
          if (arguments.length === 1) {
            return this.options[key] === undefined ? null : this.options[key];
          }

          options[key] = value;
        }
      }

      this._setOptions(options);

      return this;
    },
    _setOptions: function (options) {
      var key;

      for (key in options) {
        this._setOption(key, options[key]);
      }

      return this;
    },
    _setOption: function (key, value) {
      if (key === "classes") {
        this._setOptionClasses(value);
      }

      this.options[key] = value;

      if (key === "disabled") {
        this._setOptionDisabled(value);
      }

      return this;
    },
    _setOptionClasses: function (value) {
      var classKey, elements, currentElements;

      for (classKey in value) {
        currentElements = this.classesElementLookup[classKey];

        if (value[classKey] === this.options.classes[classKey] || !currentElements || !currentElements.length) {
          continue;
        } // We are doing this to create a new jQuery object because the _removeClass() call
        // on the next line is going to destroy the reference to the current elements being
        // tracked. We need to save a copy of this collection so that we can add the new classes
        // below.


        elements = $(currentElements.get());

        this._removeClass(currentElements, classKey); // We don't use _addClass() here, because that uses this.options.classes
        // for generating the string of classes. We want to use the value passed in from
        // _setOption(), this is the new value of the classes option which was passed to
        // _setOption(). We pass this value directly to _classes().


        elements.addClass(this._classes({
          element: elements,
          keys: classKey,
          classes: value,
          add: true
        }));
      }
    },
    _setOptionDisabled: function (value) {
      this._toggleClass(this.widget(), this.widgetFullName + "-disabled", null, !!value); // If the widget is becoming disabled, then nothing is interactive


      if (value) {
        this._removeClass(this.hoverable, null, "ui-state-hover");

        this._removeClass(this.focusable, null, "ui-state-focus");
      }
    },
    enable: function () {
      return this._setOptions({
        disabled: false
      });
    },
    disable: function () {
      return this._setOptions({
        disabled: true
      });
    },
    _classes: function (options) {
      var full = [];
      var that = this;
      options = $.extend({
        element: this.element,
        classes: this.options.classes || {}
      }, options);

      function bindRemoveEvent() {
        options.element.each(function (_, element) {
          var isTracked = $.map(that.classesElementLookup, function (elements) {
            return elements;
          }).some(function (elements) {
            return elements.is(element);
          });

          if (!isTracked) {
            that._on($(element), {
              remove: "_untrackClassesElement"
            });
          }
        });
      }

      function processClassString(classes, checkOption) {
        var current, i;

        for (i = 0; i < classes.length; i++) {
          current = that.classesElementLookup[classes[i]] || $();

          if (options.add) {
            bindRemoveEvent();
            current = $($.uniqueSort(current.get().concat(options.element.get())));
          } else {
            current = $(current.not(options.element).get());
          }

          that.classesElementLookup[classes[i]] = current;
          full.push(classes[i]);

          if (checkOption && options.classes[classes[i]]) {
            full.push(options.classes[classes[i]]);
          }
        }
      }

      if (options.keys) {
        processClassString(options.keys.match(/\S+/g) || [], true);
      }

      if (options.extra) {
        processClassString(options.extra.match(/\S+/g) || []);
      }

      return full.join(" ");
    },
    _untrackClassesElement: function (event) {
      var that = this;
      $.each(that.classesElementLookup, function (key, value) {
        if ($.inArray(event.target, value) !== -1) {
          that.classesElementLookup[key] = $(value.not(event.target).get());
        }
      });

      this._off($(event.target));
    },
    _removeClass: function (element, keys, extra) {
      return this._toggleClass(element, keys, extra, false);
    },
    _addClass: function (element, keys, extra) {
      return this._toggleClass(element, keys, extra, true);
    },
    _toggleClass: function (element, keys, extra, add) {
      add = typeof add === "boolean" ? add : extra;
      var shift = typeof element === "string" || element === null,
          options = {
        extra: shift ? keys : extra,
        keys: shift ? element : keys,
        element: shift ? this.element : element,
        add: add
      };
      options.element.toggleClass(this._classes(options), add);
      return this;
    },
    _on: function (suppressDisabledCheck, element, handlers) {
      var delegateElement;
      var instance = this; // No suppressDisabledCheck flag, shuffle arguments

      if (typeof suppressDisabledCheck !== "boolean") {
        handlers = element;
        element = suppressDisabledCheck;
        suppressDisabledCheck = false;
      } // No element argument, shuffle and use this.element


      if (!handlers) {
        handlers = element;
        element = this.element;
        delegateElement = this.widget();
      } else {
        element = delegateElement = $(element);
        this.bindings = this.bindings.add(element);
      }

      $.each(handlers, function (event, handler) {
        function handlerProxy() {
          // Allow widgets to customize the disabled handling
          // - disabled as an array instead of boolean
          // - disabled class as method for disabling individual parts
          if (!suppressDisabledCheck && (instance.options.disabled === true || $(this).hasClass("ui-state-disabled"))) {
            return;
          }

          return (typeof handler === "string" ? instance[handler] : handler).apply(instance, arguments);
        } // Copy the guid so direct unbinding works


        if (typeof handler !== "string") {
          handlerProxy.guid = handler.guid = handler.guid || handlerProxy.guid || $.guid++;
        }

        var match = event.match(/^([\w:-]*)\s*(.*)$/);
        var eventName = match[1] + instance.eventNamespace;
        var selector = match[2];

        if (selector) {
          delegateElement.on(eventName, selector, handlerProxy);
        } else {
          element.on(eventName, handlerProxy);
        }
      });
    },
    _off: function (element, eventName) {
      eventName = (eventName || "").split(" ").join(this.eventNamespace + " ") + this.eventNamespace;
      element.off(eventName); // Clear the stack to avoid memory leaks (#10056)

      this.bindings = $(this.bindings.not(element).get());
      this.focusable = $(this.focusable.not(element).get());
      this.hoverable = $(this.hoverable.not(element).get());
    },
    _delay: function (handler, delay) {
      function handlerProxy() {
        return (typeof handler === "string" ? instance[handler] : handler).apply(instance, arguments);
      }

      var instance = this;
      return setTimeout(handlerProxy, delay || 0);
    },
    _hoverable: function (element) {
      this.hoverable = this.hoverable.add(element);

      this._on(element, {
        mouseenter: function (event) {
          this._addClass($(event.currentTarget), null, "ui-state-hover");
        },
        mouseleave: function (event) {
          this._removeClass($(event.currentTarget), null, "ui-state-hover");
        }
      });
    },
    _focusable: function (element) {
      this.focusable = this.focusable.add(element);

      this._on(element, {
        focusin: function (event) {
          this._addClass($(event.currentTarget), null, "ui-state-focus");
        },
        focusout: function (event) {
          this._removeClass($(event.currentTarget), null, "ui-state-focus");
        }
      });
    },
    _trigger: function (type, event, data) {
      var prop, orig;
      var callback = this.options[type];
      data = data || {};
      event = $.Event(event);
      event.type = (type === this.widgetEventPrefix ? type : this.widgetEventPrefix + type).toLowerCase(); // The original event may come from any element
      // so we need to reset the target on the new event

      event.target = this.element[0]; // Copy original event properties over to the new event

      orig = event.originalEvent;

      if (orig) {
        for (prop in orig) {
          if (!(prop in event)) {
            event[prop] = orig[prop];
          }
        }
      }

      this.element.trigger(event, data);
      return !(typeof callback === "function" && callback.apply(this.element[0], [event].concat(data)) === false || event.isDefaultPrevented());
    }
  };
  $.each({
    show: "fadeIn",
    hide: "fadeOut"
  }, function (method, defaultEffect) {
    $.Widget.prototype["_" + method] = function (element, options, callback) {
      if (typeof options === "string") {
        options = {
          effect: options
        };
      }

      var hasOptions;
      var effectName = !options ? method : options === true || typeof options === "number" ? defaultEffect : options.effect || defaultEffect;
      options = options || {};

      if (typeof options === "number") {
        options = {
          duration: options
        };
      } else if (options === true) {
        options = {};
      }

      hasOptions = !$.isEmptyObject(options);
      options.complete = callback;

      if (options.delay) {
        element.delay(options.delay);
      }

      if (hasOptions && $.effects && $.effects.effect[effectName]) {
        element[method](options);
      } else if (effectName !== method && element[effectName]) {
        element[effectName](options.duration, options.easing, callback);
      } else {
        element.queue(function (next) {
          $(this)[method]();

          if (callback) {
            callback.call(element[0]);
          }

          next();
        });
      }
    };
  });
  return $.widget;
});

/***/ }),

/***/ "./node_modules/jquery-ui/ui/widgets/tabs.js":
/*!***************************************************!*\
  !*** ./node_modules/jquery-ui/ui/widgets/tabs.js ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
 * jQuery UI Tabs 1.13.0
 * http://jqueryui.com
 *
 * Copyright jQuery Foundation and other contributors
 * Released under the MIT license.
 * http://jquery.org/license
 */
//>>label: Tabs
//>>group: Widgets
//>>description: Transforms a set of container elements into a tab structure.
//>>docs: http://api.jqueryui.com/tabs/
//>>demos: http://jqueryui.com/tabs/
//>>css.structure: ../../themes/base/core.css
//>>css.structure: ../../themes/base/tabs.css
//>>css.theme: ../../themes/base/theme.css
(function (factory) {
  "use strict";

  if (true) {
    // AMD. Register as an anonymous module.
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [__webpack_require__(/*! jquery */ "jquery"), __webpack_require__(/*! ../keycode */ "./node_modules/jquery-ui/ui/keycode.js"), __webpack_require__(/*! ../safe-active-element */ "./node_modules/jquery-ui/ui/safe-active-element.js"), __webpack_require__(/*! ../unique-id */ "./node_modules/jquery-ui/ui/unique-id.js"), __webpack_require__(/*! ../version */ "./node_modules/jquery-ui/ui/version.js"), __webpack_require__(/*! ../widget */ "./node_modules/jquery-ui/ui/widget.js")], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
})(function ($) {
  "use strict";

  $.widget("ui.tabs", {
    version: "1.13.0",
    delay: 300,
    options: {
      active: null,
      classes: {
        "ui-tabs": "ui-corner-all",
        "ui-tabs-nav": "ui-corner-all",
        "ui-tabs-panel": "ui-corner-bottom",
        "ui-tabs-tab": "ui-corner-top"
      },
      collapsible: false,
      event: "click",
      heightStyle: "content",
      hide: null,
      show: null,
      // Callbacks
      activate: null,
      beforeActivate: null,
      beforeLoad: null,
      load: null
    },
    _isLocal: function () {
      var rhash = /#.*$/;
      return function (anchor) {
        var anchorUrl, locationUrl;
        anchorUrl = anchor.href.replace(rhash, "");
        locationUrl = location.href.replace(rhash, ""); // Decoding may throw an error if the URL isn't UTF-8 (#9518)

        try {
          anchorUrl = decodeURIComponent(anchorUrl);
        } catch (error) {}

        try {
          locationUrl = decodeURIComponent(locationUrl);
        } catch (error) {}

        return anchor.hash.length > 1 && anchorUrl === locationUrl;
      };
    }(),
    _create: function () {
      var that = this,
          options = this.options;
      this.running = false;

      this._addClass("ui-tabs", "ui-widget ui-widget-content");

      this._toggleClass("ui-tabs-collapsible", null, options.collapsible);

      this._processTabs();

      options.active = this._initialActive(); // Take disabling tabs via class attribute from HTML
      // into account and update option properly.

      if (Array.isArray(options.disabled)) {
        options.disabled = $.uniqueSort(options.disabled.concat($.map(this.tabs.filter(".ui-state-disabled"), function (li) {
          return that.tabs.index(li);
        }))).sort();
      } // Check for length avoids error when initializing empty list


      if (this.options.active !== false && this.anchors.length) {
        this.active = this._findActive(options.active);
      } else {
        this.active = $();
      }

      this._refresh();

      if (this.active.length) {
        this.load(options.active);
      }
    },
    _initialActive: function () {
      var active = this.options.active,
          collapsible = this.options.collapsible,
          locationHash = location.hash.substring(1);

      if (active === null) {
        // check the fragment identifier in the URL
        if (locationHash) {
          this.tabs.each(function (i, tab) {
            if ($(tab).attr("aria-controls") === locationHash) {
              active = i;
              return false;
            }
          });
        } // Check for a tab marked active via a class


        if (active === null) {
          active = this.tabs.index(this.tabs.filter(".ui-tabs-active"));
        } // No active tab, set to false


        if (active === null || active === -1) {
          active = this.tabs.length ? 0 : false;
        }
      } // Handle numbers: negative, out of range


      if (active !== false) {
        active = this.tabs.index(this.tabs.eq(active));

        if (active === -1) {
          active = collapsible ? false : 0;
        }
      } // Don't allow collapsible: false and active: false


      if (!collapsible && active === false && this.anchors.length) {
        active = 0;
      }

      return active;
    },
    _getCreateEventData: function () {
      return {
        tab: this.active,
        panel: !this.active.length ? $() : this._getPanelForTab(this.active)
      };
    },
    _tabKeydown: function (event) {
      var focusedTab = $($.ui.safeActiveElement(this.document[0])).closest("li"),
          selectedIndex = this.tabs.index(focusedTab),
          goingForward = true;

      if (this._handlePageNav(event)) {
        return;
      }

      switch (event.keyCode) {
        case $.ui.keyCode.RIGHT:
        case $.ui.keyCode.DOWN:
          selectedIndex++;
          break;

        case $.ui.keyCode.UP:
        case $.ui.keyCode.LEFT:
          goingForward = false;
          selectedIndex--;
          break;

        case $.ui.keyCode.END:
          selectedIndex = this.anchors.length - 1;
          break;

        case $.ui.keyCode.HOME:
          selectedIndex = 0;
          break;

        case $.ui.keyCode.SPACE:
          // Activate only, no collapsing
          event.preventDefault();
          clearTimeout(this.activating);

          this._activate(selectedIndex);

          return;

        case $.ui.keyCode.ENTER:
          // Toggle (cancel delayed activation, allow collapsing)
          event.preventDefault();
          clearTimeout(this.activating); // Determine if we should collapse or activate

          this._activate(selectedIndex === this.options.active ? false : selectedIndex);

          return;

        default:
          return;
      } // Focus the appropriate tab, based on which key was pressed


      event.preventDefault();
      clearTimeout(this.activating);
      selectedIndex = this._focusNextTab(selectedIndex, goingForward); // Navigating with control/command key will prevent automatic activation

      if (!event.ctrlKey && !event.metaKey) {
        // Update aria-selected immediately so that AT think the tab is already selected.
        // Otherwise AT may confuse the user by stating that they need to activate the tab,
        // but the tab will already be activated by the time the announcement finishes.
        focusedTab.attr("aria-selected", "false");
        this.tabs.eq(selectedIndex).attr("aria-selected", "true");
        this.activating = this._delay(function () {
          this.option("active", selectedIndex);
        }, this.delay);
      }
    },
    _panelKeydown: function (event) {
      if (this._handlePageNav(event)) {
        return;
      } // Ctrl+up moves focus to the current tab


      if (event.ctrlKey && event.keyCode === $.ui.keyCode.UP) {
        event.preventDefault();
        this.active.trigger("focus");
      }
    },
    // Alt+page up/down moves focus to the previous/next tab (and activates)
    _handlePageNav: function (event) {
      if (event.altKey && event.keyCode === $.ui.keyCode.PAGE_UP) {
        this._activate(this._focusNextTab(this.options.active - 1, false));

        return true;
      }

      if (event.altKey && event.keyCode === $.ui.keyCode.PAGE_DOWN) {
        this._activate(this._focusNextTab(this.options.active + 1, true));

        return true;
      }
    },
    _findNextTab: function (index, goingForward) {
      var lastTabIndex = this.tabs.length - 1;

      function constrain() {
        if (index > lastTabIndex) {
          index = 0;
        }

        if (index < 0) {
          index = lastTabIndex;
        }

        return index;
      }

      while ($.inArray(constrain(), this.options.disabled) !== -1) {
        index = goingForward ? index + 1 : index - 1;
      }

      return index;
    },
    _focusNextTab: function (index, goingForward) {
      index = this._findNextTab(index, goingForward);
      this.tabs.eq(index).trigger("focus");
      return index;
    },
    _setOption: function (key, value) {
      if (key === "active") {
        // _activate() will handle invalid values and update this.options
        this._activate(value);

        return;
      }

      this._super(key, value);

      if (key === "collapsible") {
        this._toggleClass("ui-tabs-collapsible", null, value); // Setting collapsible: false while collapsed; open first panel


        if (!value && this.options.active === false) {
          this._activate(0);
        }
      }

      if (key === "event") {
        this._setupEvents(value);
      }

      if (key === "heightStyle") {
        this._setupHeightStyle(value);
      }
    },
    _sanitizeSelector: function (hash) {
      return hash ? hash.replace(/[!"$%&'()*+,.\/:;<=>?@\[\]\^`{|}~]/g, "\\$&") : "";
    },
    refresh: function () {
      var options = this.options,
          lis = this.tablist.children(":has(a[href])"); // Get disabled tabs from class attribute from HTML
      // this will get converted to a boolean if needed in _refresh()

      options.disabled = $.map(lis.filter(".ui-state-disabled"), function (tab) {
        return lis.index(tab);
      });

      this._processTabs(); // Was collapsed or no tabs


      if (options.active === false || !this.anchors.length) {
        options.active = false;
        this.active = $(); // was active, but active tab is gone
      } else if (this.active.length && !$.contains(this.tablist[0], this.active[0])) {
        // all remaining tabs are disabled
        if (this.tabs.length === options.disabled.length) {
          options.active = false;
          this.active = $(); // activate previous tab
        } else {
          this._activate(this._findNextTab(Math.max(0, options.active - 1), false));
        } // was active, active tab still exists

      } else {
        // make sure active index is correct
        options.active = this.tabs.index(this.active);
      }

      this._refresh();
    },
    _refresh: function () {
      this._setOptionDisabled(this.options.disabled);

      this._setupEvents(this.options.event);

      this._setupHeightStyle(this.options.heightStyle);

      this.tabs.not(this.active).attr({
        "aria-selected": "false",
        "aria-expanded": "false",
        tabIndex: -1
      });
      this.panels.not(this._getPanelForTab(this.active)).hide().attr({
        "aria-hidden": "true"
      }); // Make sure one tab is in the tab order

      if (!this.active.length) {
        this.tabs.eq(0).attr("tabIndex", 0);
      } else {
        this.active.attr({
          "aria-selected": "true",
          "aria-expanded": "true",
          tabIndex: 0
        });

        this._addClass(this.active, "ui-tabs-active", "ui-state-active");

        this._getPanelForTab(this.active).show().attr({
          "aria-hidden": "false"
        });
      }
    },
    _processTabs: function () {
      var that = this,
          prevTabs = this.tabs,
          prevAnchors = this.anchors,
          prevPanels = this.panels;
      this.tablist = this._getList().attr("role", "tablist");

      this._addClass(this.tablist, "ui-tabs-nav", "ui-helper-reset ui-helper-clearfix ui-widget-header"); // Prevent users from focusing disabled tabs via click


      this.tablist.on("mousedown" + this.eventNamespace, "> li", function (event) {
        if ($(this).is(".ui-state-disabled")) {
          event.preventDefault();
        }
      }) // Support: IE <9
      // Preventing the default action in mousedown doesn't prevent IE
      // from focusing the element, so if the anchor gets focused, blur.
      // We don't have to worry about focusing the previously focused
      // element since clicking on a non-focusable element should focus
      // the body anyway.
      .on("focus" + this.eventNamespace, ".ui-tabs-anchor", function () {
        if ($(this).closest("li").is(".ui-state-disabled")) {
          this.blur();
        }
      });
      this.tabs = this.tablist.find("> li:has(a[href])").attr({
        role: "tab",
        tabIndex: -1
      });

      this._addClass(this.tabs, "ui-tabs-tab", "ui-state-default");

      this.anchors = this.tabs.map(function () {
        return $("a", this)[0];
      }).attr({
        tabIndex: -1
      });

      this._addClass(this.anchors, "ui-tabs-anchor");

      this.panels = $();
      this.anchors.each(function (i, anchor) {
        var selector,
            panel,
            panelId,
            anchorId = $(anchor).uniqueId().attr("id"),
            tab = $(anchor).closest("li"),
            originalAriaControls = tab.attr("aria-controls"); // Inline tab

        if (that._isLocal(anchor)) {
          selector = anchor.hash;
          panelId = selector.substring(1);
          panel = that.element.find(that._sanitizeSelector(selector)); // remote tab
        } else {
          // If the tab doesn't already have aria-controls,
          // generate an id by using a throw-away element
          panelId = tab.attr("aria-controls") || $({}).uniqueId()[0].id;
          selector = "#" + panelId;
          panel = that.element.find(selector);

          if (!panel.length) {
            panel = that._createPanel(panelId);
            panel.insertAfter(that.panels[i - 1] || that.tablist);
          }

          panel.attr("aria-live", "polite");
        }

        if (panel.length) {
          that.panels = that.panels.add(panel);
        }

        if (originalAriaControls) {
          tab.data("ui-tabs-aria-controls", originalAriaControls);
        }

        tab.attr({
          "aria-controls": panelId,
          "aria-labelledby": anchorId
        });
        panel.attr("aria-labelledby", anchorId);
      });
      this.panels.attr("role", "tabpanel");

      this._addClass(this.panels, "ui-tabs-panel", "ui-widget-content"); // Avoid memory leaks (#10056)


      if (prevTabs) {
        this._off(prevTabs.not(this.tabs));

        this._off(prevAnchors.not(this.anchors));

        this._off(prevPanels.not(this.panels));
      }
    },
    // Allow overriding how to find the list for rare usage scenarios (#7715)
    _getList: function () {
      return this.tablist || this.element.find("ol, ul").eq(0);
    },
    _createPanel: function (id) {
      return $("<div>").attr("id", id).data("ui-tabs-destroy", true);
    },
    _setOptionDisabled: function (disabled) {
      var currentItem, li, i;

      if (Array.isArray(disabled)) {
        if (!disabled.length) {
          disabled = false;
        } else if (disabled.length === this.anchors.length) {
          disabled = true;
        }
      } // Disable tabs


      for (i = 0; li = this.tabs[i]; i++) {
        currentItem = $(li);

        if (disabled === true || $.inArray(i, disabled) !== -1) {
          currentItem.attr("aria-disabled", "true");

          this._addClass(currentItem, null, "ui-state-disabled");
        } else {
          currentItem.removeAttr("aria-disabled");

          this._removeClass(currentItem, null, "ui-state-disabled");
        }
      }

      this.options.disabled = disabled;

      this._toggleClass(this.widget(), this.widgetFullName + "-disabled", null, disabled === true);
    },
    _setupEvents: function (event) {
      var events = {};

      if (event) {
        $.each(event.split(" "), function (index, eventName) {
          events[eventName] = "_eventHandler";
        });
      }

      this._off(this.anchors.add(this.tabs).add(this.panels)); // Always prevent the default action, even when disabled


      this._on(true, this.anchors, {
        click: function (event) {
          event.preventDefault();
        }
      });

      this._on(this.anchors, events);

      this._on(this.tabs, {
        keydown: "_tabKeydown"
      });

      this._on(this.panels, {
        keydown: "_panelKeydown"
      });

      this._focusable(this.tabs);

      this._hoverable(this.tabs);
    },
    _setupHeightStyle: function (heightStyle) {
      var maxHeight,
          parent = this.element.parent();

      if (heightStyle === "fill") {
        maxHeight = parent.height();
        maxHeight -= this.element.outerHeight() - this.element.height();
        this.element.siblings(":visible").each(function () {
          var elem = $(this),
              position = elem.css("position");

          if (position === "absolute" || position === "fixed") {
            return;
          }

          maxHeight -= elem.outerHeight(true);
        });
        this.element.children().not(this.panels).each(function () {
          maxHeight -= $(this).outerHeight(true);
        });
        this.panels.each(function () {
          $(this).height(Math.max(0, maxHeight - $(this).innerHeight() + $(this).height()));
        }).css("overflow", "auto");
      } else if (heightStyle === "auto") {
        maxHeight = 0;
        this.panels.each(function () {
          maxHeight = Math.max(maxHeight, $(this).height("").height());
        }).height(maxHeight);
      }
    },
    _eventHandler: function (event) {
      var options = this.options,
          active = this.active,
          anchor = $(event.currentTarget),
          tab = anchor.closest("li"),
          clickedIsActive = tab[0] === active[0],
          collapsing = clickedIsActive && options.collapsible,
          toShow = collapsing ? $() : this._getPanelForTab(tab),
          toHide = !active.length ? $() : this._getPanelForTab(active),
          eventData = {
        oldTab: active,
        oldPanel: toHide,
        newTab: collapsing ? $() : tab,
        newPanel: toShow
      };
      event.preventDefault();

      if (tab.hasClass("ui-state-disabled") || // tab is already loading
      tab.hasClass("ui-tabs-loading") || // can't switch durning an animation
      this.running || // click on active header, but not collapsible
      clickedIsActive && !options.collapsible || // allow canceling activation
      this._trigger("beforeActivate", event, eventData) === false) {
        return;
      }

      options.active = collapsing ? false : this.tabs.index(tab);
      this.active = clickedIsActive ? $() : tab;

      if (this.xhr) {
        this.xhr.abort();
      }

      if (!toHide.length && !toShow.length) {
        $.error("jQuery UI Tabs: Mismatching fragment identifier.");
      }

      if (toShow.length) {
        this.load(this.tabs.index(tab), event);
      }

      this._toggle(event, eventData);
    },
    // Handles show/hide for selecting tabs
    _toggle: function (event, eventData) {
      var that = this,
          toShow = eventData.newPanel,
          toHide = eventData.oldPanel;
      this.running = true;

      function complete() {
        that.running = false;

        that._trigger("activate", event, eventData);
      }

      function show() {
        that._addClass(eventData.newTab.closest("li"), "ui-tabs-active", "ui-state-active");

        if (toShow.length && that.options.show) {
          that._show(toShow, that.options.show, complete);
        } else {
          toShow.show();
          complete();
        }
      } // Start out by hiding, then showing, then completing


      if (toHide.length && this.options.hide) {
        this._hide(toHide, this.options.hide, function () {
          that._removeClass(eventData.oldTab.closest("li"), "ui-tabs-active", "ui-state-active");

          show();
        });
      } else {
        this._removeClass(eventData.oldTab.closest("li"), "ui-tabs-active", "ui-state-active");

        toHide.hide();
        show();
      }

      toHide.attr("aria-hidden", "true");
      eventData.oldTab.attr({
        "aria-selected": "false",
        "aria-expanded": "false"
      }); // If we're switching tabs, remove the old tab from the tab order.
      // If we're opening from collapsed state, remove the previous tab from the tab order.
      // If we're collapsing, then keep the collapsing tab in the tab order.

      if (toShow.length && toHide.length) {
        eventData.oldTab.attr("tabIndex", -1);
      } else if (toShow.length) {
        this.tabs.filter(function () {
          return $(this).attr("tabIndex") === 0;
        }).attr("tabIndex", -1);
      }

      toShow.attr("aria-hidden", "false");
      eventData.newTab.attr({
        "aria-selected": "true",
        "aria-expanded": "true",
        tabIndex: 0
      });
    },
    _activate: function (index) {
      var anchor,
          active = this._findActive(index); // Trying to activate the already active panel


      if (active[0] === this.active[0]) {
        return;
      } // Trying to collapse, simulate a click on the current active header


      if (!active.length) {
        active = this.active;
      }

      anchor = active.find(".ui-tabs-anchor")[0];

      this._eventHandler({
        target: anchor,
        currentTarget: anchor,
        preventDefault: $.noop
      });
    },
    _findActive: function (index) {
      return index === false ? $() : this.tabs.eq(index);
    },
    _getIndex: function (index) {
      // meta-function to give users option to provide a href string instead of a numerical index.
      if (typeof index === "string") {
        index = this.anchors.index(this.anchors.filter("[href$='" + $.escapeSelector(index) + "']"));
      }

      return index;
    },
    _destroy: function () {
      if (this.xhr) {
        this.xhr.abort();
      }

      this.tablist.removeAttr("role").off(this.eventNamespace);
      this.anchors.removeAttr("role tabIndex").removeUniqueId();
      this.tabs.add(this.panels).each(function () {
        if ($.data(this, "ui-tabs-destroy")) {
          $(this).remove();
        } else {
          $(this).removeAttr("role tabIndex " + "aria-live aria-busy aria-selected aria-labelledby aria-hidden aria-expanded");
        }
      });
      this.tabs.each(function () {
        var li = $(this),
            prev = li.data("ui-tabs-aria-controls");

        if (prev) {
          li.attr("aria-controls", prev).removeData("ui-tabs-aria-controls");
        } else {
          li.removeAttr("aria-controls");
        }
      });
      this.panels.show();

      if (this.options.heightStyle !== "content") {
        this.panels.css("height", "");
      }
    },
    enable: function (index) {
      var disabled = this.options.disabled;

      if (disabled === false) {
        return;
      }

      if (index === undefined) {
        disabled = false;
      } else {
        index = this._getIndex(index);

        if (Array.isArray(disabled)) {
          disabled = $.map(disabled, function (num) {
            return num !== index ? num : null;
          });
        } else {
          disabled = $.map(this.tabs, function (li, num) {
            return num !== index ? num : null;
          });
        }
      }

      this._setOptionDisabled(disabled);
    },
    disable: function (index) {
      var disabled = this.options.disabled;

      if (disabled === true) {
        return;
      }

      if (index === undefined) {
        disabled = true;
      } else {
        index = this._getIndex(index);

        if ($.inArray(index, disabled) !== -1) {
          return;
        }

        if (Array.isArray(disabled)) {
          disabled = $.merge([index], disabled).sort();
        } else {
          disabled = [index];
        }
      }

      this._setOptionDisabled(disabled);
    },
    load: function (index, event) {
      index = this._getIndex(index);

      var that = this,
          tab = this.tabs.eq(index),
          anchor = tab.find(".ui-tabs-anchor"),
          panel = this._getPanelForTab(tab),
          eventData = {
        tab: tab,
        panel: panel
      },
          complete = function (jqXHR, status) {
        if (status === "abort") {
          that.panels.stop(false, true);
        }

        that._removeClass(tab, "ui-tabs-loading");

        panel.removeAttr("aria-busy");

        if (jqXHR === that.xhr) {
          delete that.xhr;
        }
      }; // Not remote


      if (this._isLocal(anchor[0])) {
        return;
      }

      this.xhr = $.ajax(this._ajaxSettings(anchor, event, eventData)); // Support: jQuery <1.8
      // jQuery <1.8 returns false if the request is canceled in beforeSend,
      // but as of 1.8, $.ajax() always returns a jqXHR object.

      if (this.xhr && this.xhr.statusText !== "canceled") {
        this._addClass(tab, "ui-tabs-loading");

        panel.attr("aria-busy", "true");
        this.xhr.done(function (response, status, jqXHR) {
          // support: jQuery <1.8
          // http://bugs.jquery.com/ticket/11778
          setTimeout(function () {
            panel.html(response);

            that._trigger("load", event, eventData);

            complete(jqXHR, status);
          }, 1);
        }).fail(function (jqXHR, status) {
          // support: jQuery <1.8
          // http://bugs.jquery.com/ticket/11778
          setTimeout(function () {
            complete(jqXHR, status);
          }, 1);
        });
      }
    },
    _ajaxSettings: function (anchor, event, eventData) {
      var that = this;
      return {
        // Support: IE <11 only
        // Strip any hash that exists to prevent errors with the Ajax request
        url: anchor.attr("href").replace(/#.*$/, ""),
        beforeSend: function (jqXHR, settings) {
          return that._trigger("beforeLoad", event, $.extend({
            jqXHR: jqXHR,
            ajaxSettings: settings
          }, eventData));
        }
      };
    },
    _getPanelForTab: function (tab) {
      var id = $(tab).attr("aria-controls");
      return this.element.find(this._sanitizeSelector("#" + id));
    }
  }); // DEPRECATED
  // TODO: Switch return back to widget declaration at top of file when this is removed

  if ($.uiBackCompat !== false) {
    // Backcompat for ui-tab class (now ui-tabs-tab)
    $.widget("ui.tabs", $.ui.tabs, {
      _processTabs: function () {
        this._superApply(arguments);

        this._addClass(this.tabs, "ui-tab");
      }
    });
  }

  return $.ui.tabs;
});

/***/ }),

/***/ "./node_modules/object-fit-images/dist/ofi.common-js.js":
/*!**************************************************************!*\
  !*** ./node_modules/object-fit-images/dist/ofi.common-js.js ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/*! npm.im/object-fit-images 3.2.4 */


var OFI = 'bfred-it:object-fit-images';
var propRegex = /(object-fit|object-position)\s*:\s*([-.\w\s%]+)/g;
var testImg = typeof Image === 'undefined' ? {
  style: {
    'object-position': 1
  }
} : new Image();
var supportsObjectFit = ('object-fit' in testImg.style);
var supportsObjectPosition = ('object-position' in testImg.style);
var supportsOFI = ('background-size' in testImg.style);
var supportsCurrentSrc = typeof testImg.currentSrc === 'string';
var nativeGetAttribute = testImg.getAttribute;
var nativeSetAttribute = testImg.setAttribute;
var autoModeEnabled = false;

function createPlaceholder(w, h) {
  return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + h + "'%3E%3C/svg%3E";
}

function polyfillCurrentSrc(el) {
  if (el.srcset && !supportsCurrentSrc && window.picturefill) {
    var pf = window.picturefill._; // parse srcset with picturefill where currentSrc isn't available

    if (!el[pf.ns] || !el[pf.ns].evaled) {
      // force synchronous srcset parsing
      pf.fillImg(el, {
        reselect: true
      });
    }

    if (!el[pf.ns].curSrc) {
      // force picturefill to parse srcset
      el[pf.ns].supported = false;
      pf.fillImg(el, {
        reselect: true
      });
    } // retrieve parsed currentSrc, if any


    el.currentSrc = el[pf.ns].curSrc || el.src;
  }
}

function getStyle(el) {
  var style = getComputedStyle(el).fontFamily;
  var parsed;
  var props = {};

  while ((parsed = propRegex.exec(style)) !== null) {
    props[parsed[1]] = parsed[2];
  }

  return props;
}

function setPlaceholder(img, width, height) {
  // Default: fill width, no height
  var placeholder = createPlaceholder(width || 1, height || 0); // Only set placeholder if it's different

  if (nativeGetAttribute.call(img, 'src') !== placeholder) {
    nativeSetAttribute.call(img, 'src', placeholder);
  }
}

function onImageReady(img, callback) {
  // naturalWidth is only available when the image headers are loaded,
  // this loop will poll it every 100ms.
  if (img.naturalWidth) {
    callback(img);
  } else {
    setTimeout(onImageReady, 100, img, callback);
  }
}

function fixOne(el) {
  var style = getStyle(el);
  var ofi = el[OFI];
  style['object-fit'] = style['object-fit'] || 'fill'; // default value
  // Avoid running where unnecessary, unless OFI had already done its deed

  if (!ofi.img) {
    // fill is the default behavior so no action is necessary
    if (style['object-fit'] === 'fill') {
      return;
    } // Where object-fit is supported and object-position isn't (Safari < 10)


    if (!ofi.skipTest && // unless user wants to apply regardless of browser support
    supportsObjectFit && // if browser already supports object-fit
    !style['object-position'] // unless object-position is used
    ) {
      return;
    }
  } // keep a clone in memory while resetting the original to a blank


  if (!ofi.img) {
    ofi.img = new Image(el.width, el.height);
    ofi.img.srcset = nativeGetAttribute.call(el, "data-ofi-srcset") || el.srcset;
    ofi.img.src = nativeGetAttribute.call(el, "data-ofi-src") || el.src; // preserve for any future cloneNode calls
    // https://github.com/bfred-it/object-fit-images/issues/53

    nativeSetAttribute.call(el, "data-ofi-src", el.src);

    if (el.srcset) {
      nativeSetAttribute.call(el, "data-ofi-srcset", el.srcset);
    }

    setPlaceholder(el, el.naturalWidth || el.width, el.naturalHeight || el.height); // remove srcset because it overrides src

    if (el.srcset) {
      el.srcset = '';
    }

    try {
      keepSrcUsable(el);
    } catch (err) {
      if (window.console) {
        console.warn('https://bit.ly/ofi-old-browser');
      }
    }
  }

  polyfillCurrentSrc(ofi.img);
  el.style.backgroundImage = "url(\"" + (ofi.img.currentSrc || ofi.img.src).replace(/"/g, '\\"') + "\")";
  el.style.backgroundPosition = style['object-position'] || 'center';
  el.style.backgroundRepeat = 'no-repeat';
  el.style.backgroundOrigin = 'content-box';

  if (/scale-down/.test(style['object-fit'])) {
    onImageReady(ofi.img, function () {
      if (ofi.img.naturalWidth > el.width || ofi.img.naturalHeight > el.height) {
        el.style.backgroundSize = 'contain';
      } else {
        el.style.backgroundSize = 'auto';
      }
    });
  } else {
    el.style.backgroundSize = style['object-fit'].replace('none', 'auto').replace('fill', '100% 100%');
  }

  onImageReady(ofi.img, function (img) {
    setPlaceholder(el, img.naturalWidth, img.naturalHeight);
  });
}

function keepSrcUsable(el) {
  var descriptors = {
    get: function get(prop) {
      return el[OFI].img[prop ? prop : 'src'];
    },
    set: function set(value, prop) {
      el[OFI].img[prop ? prop : 'src'] = value;
      nativeSetAttribute.call(el, "data-ofi-" + prop, value); // preserve for any future cloneNode

      fixOne(el);
      return value;
    }
  };
  Object.defineProperty(el, 'src', descriptors);
  Object.defineProperty(el, 'currentSrc', {
    get: function () {
      return descriptors.get('currentSrc');
    }
  });
  Object.defineProperty(el, 'srcset', {
    get: function () {
      return descriptors.get('srcset');
    },
    set: function (ss) {
      return descriptors.set(ss, 'srcset');
    }
  });
}

function hijackAttributes() {
  function getOfiImageMaybe(el, name) {
    return el[OFI] && el[OFI].img && (name === 'src' || name === 'srcset') ? el[OFI].img : el;
  }

  if (!supportsObjectPosition) {
    HTMLImageElement.prototype.getAttribute = function (name) {
      return nativeGetAttribute.call(getOfiImageMaybe(this, name), name);
    };

    HTMLImageElement.prototype.setAttribute = function (name, value) {
      return nativeSetAttribute.call(getOfiImageMaybe(this, name), name, String(value));
    };
  }
}

function fix(imgs, opts) {
  var startAutoMode = !autoModeEnabled && !imgs;
  opts = opts || {};
  imgs = imgs || 'img';

  if (supportsObjectPosition && !opts.skipTest || !supportsOFI) {
    return false;
  } // use imgs as a selector or just select all images


  if (imgs === 'img') {
    imgs = document.getElementsByTagName('img');
  } else if (typeof imgs === 'string') {
    imgs = document.querySelectorAll(imgs);
  } else if (!('length' in imgs)) {
    imgs = [imgs];
  } // apply fix to all


  for (var i = 0; i < imgs.length; i++) {
    imgs[i][OFI] = imgs[i][OFI] || {
      skipTest: opts.skipTest
    };
    fixOne(imgs[i]);
  }

  if (startAutoMode) {
    document.body.addEventListener('load', function (e) {
      if (e.target.tagName === 'IMG') {
        fix(e.target, {
          skipTest: opts.skipTest
        });
      }
    }, true);
    autoModeEnabled = true;
    imgs = 'img'; // reset to a generic selector for watchMQ
  } // if requested, watch media queries for object-fit change


  if (opts.watchMQ) {
    window.addEventListener('resize', fix.bind(null, imgs, {
      skipTest: opts.skipTest
    }));
  }
}

fix.supportsObjectFit = supportsObjectFit;
fix.supportsObjectPosition = supportsObjectPosition;
hijackAttributes();
module.exports = fix;

/***/ }),

/***/ "./node_modules/slick-carousel/slick/slick.js":
/*!****************************************************!*\
  !*** ./node_modules/slick-carousel/slick/slick.js ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*
     _ _      _       _
 ___| (_) ___| | __  (_)___
/ __| | |/ __| |/ /  | / __|
\__ \ | | (__|   < _ | \__ \
|___/_|_|\___|_|\_(_)/ |___/
                   |__/

 Version: 1.8.1
  Author: Ken Wheeler
 Website: http://kenwheeler.github.io
    Docs: http://kenwheeler.github.io/slick
    Repo: http://github.com/kenwheeler/slick
  Issues: http://github.com/kenwheeler/slick/issues

 */

/* global window, document, define, jQuery, setInterval, clearInterval */
;

(function (factory) {
  'use strict';

  if (true) {
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [__webpack_require__(/*! jquery */ "jquery")], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
})(function ($) {
  'use strict';

  var Slick = window.Slick || {};

  Slick = function () {
    var instanceUid = 0;

    function Slick(element, settings) {
      var _ = this,
          dataSettings;

      _.defaults = {
        accessibility: true,
        adaptiveHeight: false,
        appendArrows: $(element),
        appendDots: $(element),
        arrows: true,
        asNavFor: null,
        prevArrow: '<button class="slick-prev" aria-label="Previous" type="button">Previous</button>',
        nextArrow: '<button class="slick-next" aria-label="Next" type="button">Next</button>',
        autoplay: false,
        autoplaySpeed: 3000,
        centerMode: false,
        centerPadding: '50px',
        cssEase: 'ease',
        customPaging: function (slider, i) {
          return $('<button type="button" />').text(i + 1);
        },
        dots: false,
        dotsClass: 'slick-dots',
        draggable: true,
        easing: 'linear',
        edgeFriction: 0.35,
        fade: false,
        focusOnSelect: false,
        focusOnChange: false,
        infinite: true,
        initialSlide: 0,
        lazyLoad: 'ondemand',
        mobileFirst: false,
        pauseOnHover: true,
        pauseOnFocus: true,
        pauseOnDotsHover: false,
        respondTo: 'window',
        responsive: null,
        rows: 1,
        rtl: false,
        slide: '',
        slidesPerRow: 1,
        slidesToShow: 1,
        slidesToScroll: 1,
        speed: 500,
        swipe: true,
        swipeToSlide: false,
        touchMove: true,
        touchThreshold: 5,
        useCSS: true,
        useTransform: true,
        variableWidth: false,
        vertical: false,
        verticalSwiping: false,
        waitForAnimate: true,
        zIndex: 1000
      };
      _.initials = {
        animating: false,
        dragging: false,
        autoPlayTimer: null,
        currentDirection: 0,
        currentLeft: null,
        currentSlide: 0,
        direction: 1,
        $dots: null,
        listWidth: null,
        listHeight: null,
        loadIndex: 0,
        $nextArrow: null,
        $prevArrow: null,
        scrolling: false,
        slideCount: null,
        slideWidth: null,
        $slideTrack: null,
        $slides: null,
        sliding: false,
        slideOffset: 0,
        swipeLeft: null,
        swiping: false,
        $list: null,
        touchObject: {},
        transformsEnabled: false,
        unslicked: false
      };
      $.extend(_, _.initials);
      _.activeBreakpoint = null;
      _.animType = null;
      _.animProp = null;
      _.breakpoints = [];
      _.breakpointSettings = [];
      _.cssTransitions = false;
      _.focussed = false;
      _.interrupted = false;
      _.hidden = 'hidden';
      _.paused = true;
      _.positionProp = null;
      _.respondTo = null;
      _.rowCount = 1;
      _.shouldClick = true;
      _.$slider = $(element);
      _.$slidesCache = null;
      _.transformType = null;
      _.transitionType = null;
      _.visibilityChange = 'visibilitychange';
      _.windowWidth = 0;
      _.windowTimer = null;
      dataSettings = $(element).data('slick') || {};
      _.options = $.extend({}, _.defaults, settings, dataSettings);
      _.currentSlide = _.options.initialSlide;
      _.originalSettings = _.options;

      if (typeof document.mozHidden !== 'undefined') {
        _.hidden = 'mozHidden';
        _.visibilityChange = 'mozvisibilitychange';
      } else if (typeof document.webkitHidden !== 'undefined') {
        _.hidden = 'webkitHidden';
        _.visibilityChange = 'webkitvisibilitychange';
      }

      _.autoPlay = $.proxy(_.autoPlay, _);
      _.autoPlayClear = $.proxy(_.autoPlayClear, _);
      _.autoPlayIterator = $.proxy(_.autoPlayIterator, _);
      _.changeSlide = $.proxy(_.changeSlide, _);
      _.clickHandler = $.proxy(_.clickHandler, _);
      _.selectHandler = $.proxy(_.selectHandler, _);
      _.setPosition = $.proxy(_.setPosition, _);
      _.swipeHandler = $.proxy(_.swipeHandler, _);
      _.dragHandler = $.proxy(_.dragHandler, _);
      _.keyHandler = $.proxy(_.keyHandler, _);
      _.instanceUid = instanceUid++; // A simple way to check for HTML strings
      // Strict HTML recognition (must start with <)
      // Extracted from jQuery v1.11 source

      _.htmlExpr = /^(?:\s*(<[\w\W]+>)[^>]*)$/;

      _.registerBreakpoints();

      _.init(true);
    }

    return Slick;
  }();

  Slick.prototype.activateADA = function () {
    var _ = this;

    _.$slideTrack.find('.slick-active').attr({
      'aria-hidden': 'false'
    }).find('a, input, button, select').attr({
      'tabindex': '0'
    });
  };

  Slick.prototype.addSlide = Slick.prototype.slickAdd = function (markup, index, addBefore) {
    var _ = this;

    if (typeof index === 'boolean') {
      addBefore = index;
      index = null;
    } else if (index < 0 || index >= _.slideCount) {
      return false;
    }

    _.unload();

    if (typeof index === 'number') {
      if (index === 0 && _.$slides.length === 0) {
        $(markup).appendTo(_.$slideTrack);
      } else if (addBefore) {
        $(markup).insertBefore(_.$slides.eq(index));
      } else {
        $(markup).insertAfter(_.$slides.eq(index));
      }
    } else {
      if (addBefore === true) {
        $(markup).prependTo(_.$slideTrack);
      } else {
        $(markup).appendTo(_.$slideTrack);
      }
    }

    _.$slides = _.$slideTrack.children(this.options.slide);

    _.$slideTrack.children(this.options.slide).detach();

    _.$slideTrack.append(_.$slides);

    _.$slides.each(function (index, element) {
      $(element).attr('data-slick-index', index);
    });

    _.$slidesCache = _.$slides;

    _.reinit();
  };

  Slick.prototype.animateHeight = function () {
    var _ = this;

    if (_.options.slidesToShow === 1 && _.options.adaptiveHeight === true && _.options.vertical === false) {
      var targetHeight = _.$slides.eq(_.currentSlide).outerHeight(true);

      _.$list.animate({
        height: targetHeight
      }, _.options.speed);
    }
  };

  Slick.prototype.animateSlide = function (targetLeft, callback) {
    var animProps = {},
        _ = this;

    _.animateHeight();

    if (_.options.rtl === true && _.options.vertical === false) {
      targetLeft = -targetLeft;
    }

    if (_.transformsEnabled === false) {
      if (_.options.vertical === false) {
        _.$slideTrack.animate({
          left: targetLeft
        }, _.options.speed, _.options.easing, callback);
      } else {
        _.$slideTrack.animate({
          top: targetLeft
        }, _.options.speed, _.options.easing, callback);
      }
    } else {
      if (_.cssTransitions === false) {
        if (_.options.rtl === true) {
          _.currentLeft = -_.currentLeft;
        }

        $({
          animStart: _.currentLeft
        }).animate({
          animStart: targetLeft
        }, {
          duration: _.options.speed,
          easing: _.options.easing,
          step: function (now) {
            now = Math.ceil(now);

            if (_.options.vertical === false) {
              animProps[_.animType] = 'translate(' + now + 'px, 0px)';

              _.$slideTrack.css(animProps);
            } else {
              animProps[_.animType] = 'translate(0px,' + now + 'px)';

              _.$slideTrack.css(animProps);
            }
          },
          complete: function () {
            if (callback) {
              callback.call();
            }
          }
        });
      } else {
        _.applyTransition();

        targetLeft = Math.ceil(targetLeft);

        if (_.options.vertical === false) {
          animProps[_.animType] = 'translate3d(' + targetLeft + 'px, 0px, 0px)';
        } else {
          animProps[_.animType] = 'translate3d(0px,' + targetLeft + 'px, 0px)';
        }

        _.$slideTrack.css(animProps);

        if (callback) {
          setTimeout(function () {
            _.disableTransition();

            callback.call();
          }, _.options.speed);
        }
      }
    }
  };

  Slick.prototype.getNavTarget = function () {
    var _ = this,
        asNavFor = _.options.asNavFor;

    if (asNavFor && asNavFor !== null) {
      asNavFor = $(asNavFor).not(_.$slider);
    }

    return asNavFor;
  };

  Slick.prototype.asNavFor = function (index) {
    var _ = this,
        asNavFor = _.getNavTarget();

    if (asNavFor !== null && typeof asNavFor === 'object') {
      asNavFor.each(function () {
        var target = $(this).slick('getSlick');

        if (!target.unslicked) {
          target.slideHandler(index, true);
        }
      });
    }
  };

  Slick.prototype.applyTransition = function (slide) {
    var _ = this,
        transition = {};

    if (_.options.fade === false) {
      transition[_.transitionType] = _.transformType + ' ' + _.options.speed + 'ms ' + _.options.cssEase;
    } else {
      transition[_.transitionType] = 'opacity ' + _.options.speed + 'ms ' + _.options.cssEase;
    }

    if (_.options.fade === false) {
      _.$slideTrack.css(transition);
    } else {
      _.$slides.eq(slide).css(transition);
    }
  };

  Slick.prototype.autoPlay = function () {
    var _ = this;

    _.autoPlayClear();

    if (_.slideCount > _.options.slidesToShow) {
      _.autoPlayTimer = setInterval(_.autoPlayIterator, _.options.autoplaySpeed);
    }
  };

  Slick.prototype.autoPlayClear = function () {
    var _ = this;

    if (_.autoPlayTimer) {
      clearInterval(_.autoPlayTimer);
    }
  };

  Slick.prototype.autoPlayIterator = function () {
    var _ = this,
        slideTo = _.currentSlide + _.options.slidesToScroll;

    if (!_.paused && !_.interrupted && !_.focussed) {
      if (_.options.infinite === false) {
        if (_.direction === 1 && _.currentSlide + 1 === _.slideCount - 1) {
          _.direction = 0;
        } else if (_.direction === 0) {
          slideTo = _.currentSlide - _.options.slidesToScroll;

          if (_.currentSlide - 1 === 0) {
            _.direction = 1;
          }
        }
      }

      _.slideHandler(slideTo);
    }
  };

  Slick.prototype.buildArrows = function () {
    var _ = this;

    if (_.options.arrows === true) {
      _.$prevArrow = $(_.options.prevArrow).addClass('slick-arrow');
      _.$nextArrow = $(_.options.nextArrow).addClass('slick-arrow');

      if (_.slideCount > _.options.slidesToShow) {
        _.$prevArrow.removeClass('slick-hidden').removeAttr('aria-hidden tabindex');

        _.$nextArrow.removeClass('slick-hidden').removeAttr('aria-hidden tabindex');

        if (_.htmlExpr.test(_.options.prevArrow)) {
          _.$prevArrow.prependTo(_.options.appendArrows);
        }

        if (_.htmlExpr.test(_.options.nextArrow)) {
          _.$nextArrow.appendTo(_.options.appendArrows);
        }

        if (_.options.infinite !== true) {
          _.$prevArrow.addClass('slick-disabled').attr('aria-disabled', 'true');
        }
      } else {
        _.$prevArrow.add(_.$nextArrow).addClass('slick-hidden').attr({
          'aria-disabled': 'true',
          'tabindex': '-1'
        });
      }
    }
  };

  Slick.prototype.buildDots = function () {
    var _ = this,
        i,
        dot;

    if (_.options.dots === true && _.slideCount > _.options.slidesToShow) {
      _.$slider.addClass('slick-dotted');

      dot = $('<ul />').addClass(_.options.dotsClass);

      for (i = 0; i <= _.getDotCount(); i += 1) {
        dot.append($('<li />').append(_.options.customPaging.call(this, _, i)));
      }

      _.$dots = dot.appendTo(_.options.appendDots);

      _.$dots.find('li').first().addClass('slick-active');
    }
  };

  Slick.prototype.buildOut = function () {
    var _ = this;

    _.$slides = _.$slider.children(_.options.slide + ':not(.slick-cloned)').addClass('slick-slide');
    _.slideCount = _.$slides.length;

    _.$slides.each(function (index, element) {
      $(element).attr('data-slick-index', index).data('originalStyling', $(element).attr('style') || '');
    });

    _.$slider.addClass('slick-slider');

    _.$slideTrack = _.slideCount === 0 ? $('<div class="slick-track"/>').appendTo(_.$slider) : _.$slides.wrapAll('<div class="slick-track"/>').parent();
    _.$list = _.$slideTrack.wrap('<div class="slick-list"/>').parent();

    _.$slideTrack.css('opacity', 0);

    if (_.options.centerMode === true || _.options.swipeToSlide === true) {
      _.options.slidesToScroll = 1;
    }

    $('img[data-lazy]', _.$slider).not('[src]').addClass('slick-loading');

    _.setupInfinite();

    _.buildArrows();

    _.buildDots();

    _.updateDots();

    _.setSlideClasses(typeof _.currentSlide === 'number' ? _.currentSlide : 0);

    if (_.options.draggable === true) {
      _.$list.addClass('draggable');
    }
  };

  Slick.prototype.buildRows = function () {
    var _ = this,
        a,
        b,
        c,
        newSlides,
        numOfSlides,
        originalSlides,
        slidesPerSection;

    newSlides = document.createDocumentFragment();
    originalSlides = _.$slider.children();

    if (_.options.rows > 0) {
      slidesPerSection = _.options.slidesPerRow * _.options.rows;
      numOfSlides = Math.ceil(originalSlides.length / slidesPerSection);

      for (a = 0; a < numOfSlides; a++) {
        var slide = document.createElement('div');

        for (b = 0; b < _.options.rows; b++) {
          var row = document.createElement('div');

          for (c = 0; c < _.options.slidesPerRow; c++) {
            var target = a * slidesPerSection + (b * _.options.slidesPerRow + c);

            if (originalSlides.get(target)) {
              row.appendChild(originalSlides.get(target));
            }
          }

          slide.appendChild(row);
        }

        newSlides.appendChild(slide);
      }

      _.$slider.empty().append(newSlides);

      _.$slider.children().children().children().css({
        'width': 100 / _.options.slidesPerRow + '%',
        'display': 'inline-block'
      });
    }
  };

  Slick.prototype.checkResponsive = function (initial, forceUpdate) {
    var _ = this,
        breakpoint,
        targetBreakpoint,
        respondToWidth,
        triggerBreakpoint = false;

    var sliderWidth = _.$slider.width();

    var windowWidth = window.innerWidth || $(window).width();

    if (_.respondTo === 'window') {
      respondToWidth = windowWidth;
    } else if (_.respondTo === 'slider') {
      respondToWidth = sliderWidth;
    } else if (_.respondTo === 'min') {
      respondToWidth = Math.min(windowWidth, sliderWidth);
    }

    if (_.options.responsive && _.options.responsive.length && _.options.responsive !== null) {
      targetBreakpoint = null;

      for (breakpoint in _.breakpoints) {
        if (_.breakpoints.hasOwnProperty(breakpoint)) {
          if (_.originalSettings.mobileFirst === false) {
            if (respondToWidth < _.breakpoints[breakpoint]) {
              targetBreakpoint = _.breakpoints[breakpoint];
            }
          } else {
            if (respondToWidth > _.breakpoints[breakpoint]) {
              targetBreakpoint = _.breakpoints[breakpoint];
            }
          }
        }
      }

      if (targetBreakpoint !== null) {
        if (_.activeBreakpoint !== null) {
          if (targetBreakpoint !== _.activeBreakpoint || forceUpdate) {
            _.activeBreakpoint = targetBreakpoint;

            if (_.breakpointSettings[targetBreakpoint] === 'unslick') {
              _.unslick(targetBreakpoint);
            } else {
              _.options = $.extend({}, _.originalSettings, _.breakpointSettings[targetBreakpoint]);

              if (initial === true) {
                _.currentSlide = _.options.initialSlide;
              }

              _.refresh(initial);
            }

            triggerBreakpoint = targetBreakpoint;
          }
        } else {
          _.activeBreakpoint = targetBreakpoint;

          if (_.breakpointSettings[targetBreakpoint] === 'unslick') {
            _.unslick(targetBreakpoint);
          } else {
            _.options = $.extend({}, _.originalSettings, _.breakpointSettings[targetBreakpoint]);

            if (initial === true) {
              _.currentSlide = _.options.initialSlide;
            }

            _.refresh(initial);
          }

          triggerBreakpoint = targetBreakpoint;
        }
      } else {
        if (_.activeBreakpoint !== null) {
          _.activeBreakpoint = null;
          _.options = _.originalSettings;

          if (initial === true) {
            _.currentSlide = _.options.initialSlide;
          }

          _.refresh(initial);

          triggerBreakpoint = targetBreakpoint;
        }
      } // only trigger breakpoints during an actual break. not on initialize.


      if (!initial && triggerBreakpoint !== false) {
        _.$slider.trigger('breakpoint', [_, triggerBreakpoint]);
      }
    }
  };

  Slick.prototype.changeSlide = function (event, dontAnimate) {
    var _ = this,
        $target = $(event.currentTarget),
        indexOffset,
        slideOffset,
        unevenOffset; // If target is a link, prevent default action.


    if ($target.is('a')) {
      event.preventDefault();
    } // If target is not the <li> element (ie: a child), find the <li>.


    if (!$target.is('li')) {
      $target = $target.closest('li');
    }

    unevenOffset = _.slideCount % _.options.slidesToScroll !== 0;
    indexOffset = unevenOffset ? 0 : (_.slideCount - _.currentSlide) % _.options.slidesToScroll;

    switch (event.data.message) {
      case 'previous':
        slideOffset = indexOffset === 0 ? _.options.slidesToScroll : _.options.slidesToShow - indexOffset;

        if (_.slideCount > _.options.slidesToShow) {
          _.slideHandler(_.currentSlide - slideOffset, false, dontAnimate);
        }

        break;

      case 'next':
        slideOffset = indexOffset === 0 ? _.options.slidesToScroll : indexOffset;

        if (_.slideCount > _.options.slidesToShow) {
          _.slideHandler(_.currentSlide + slideOffset, false, dontAnimate);
        }

        break;

      case 'index':
        var index = event.data.index === 0 ? 0 : event.data.index || $target.index() * _.options.slidesToScroll;

        _.slideHandler(_.checkNavigable(index), false, dontAnimate);

        $target.children().trigger('focus');
        break;

      default:
        return;
    }
  };

  Slick.prototype.checkNavigable = function (index) {
    var _ = this,
        navigables,
        prevNavigable;

    navigables = _.getNavigableIndexes();
    prevNavigable = 0;

    if (index > navigables[navigables.length - 1]) {
      index = navigables[navigables.length - 1];
    } else {
      for (var n in navigables) {
        if (index < navigables[n]) {
          index = prevNavigable;
          break;
        }

        prevNavigable = navigables[n];
      }
    }

    return index;
  };

  Slick.prototype.cleanUpEvents = function () {
    var _ = this;

    if (_.options.dots && _.$dots !== null) {
      $('li', _.$dots).off('click.slick', _.changeSlide).off('mouseenter.slick', $.proxy(_.interrupt, _, true)).off('mouseleave.slick', $.proxy(_.interrupt, _, false));

      if (_.options.accessibility === true) {
        _.$dots.off('keydown.slick', _.keyHandler);
      }
    }

    _.$slider.off('focus.slick blur.slick');

    if (_.options.arrows === true && _.slideCount > _.options.slidesToShow) {
      _.$prevArrow && _.$prevArrow.off('click.slick', _.changeSlide);
      _.$nextArrow && _.$nextArrow.off('click.slick', _.changeSlide);

      if (_.options.accessibility === true) {
        _.$prevArrow && _.$prevArrow.off('keydown.slick', _.keyHandler);
        _.$nextArrow && _.$nextArrow.off('keydown.slick', _.keyHandler);
      }
    }

    _.$list.off('touchstart.slick mousedown.slick', _.swipeHandler);

    _.$list.off('touchmove.slick mousemove.slick', _.swipeHandler);

    _.$list.off('touchend.slick mouseup.slick', _.swipeHandler);

    _.$list.off('touchcancel.slick mouseleave.slick', _.swipeHandler);

    _.$list.off('click.slick', _.clickHandler);

    $(document).off(_.visibilityChange, _.visibility);

    _.cleanUpSlideEvents();

    if (_.options.accessibility === true) {
      _.$list.off('keydown.slick', _.keyHandler);
    }

    if (_.options.focusOnSelect === true) {
      $(_.$slideTrack).children().off('click.slick', _.selectHandler);
    }

    $(window).off('orientationchange.slick.slick-' + _.instanceUid, _.orientationChange);
    $(window).off('resize.slick.slick-' + _.instanceUid, _.resize);
    $('[draggable!=true]', _.$slideTrack).off('dragstart', _.preventDefault);
    $(window).off('load.slick.slick-' + _.instanceUid, _.setPosition);
  };

  Slick.prototype.cleanUpSlideEvents = function () {
    var _ = this;

    _.$list.off('mouseenter.slick', $.proxy(_.interrupt, _, true));

    _.$list.off('mouseleave.slick', $.proxy(_.interrupt, _, false));
  };

  Slick.prototype.cleanUpRows = function () {
    var _ = this,
        originalSlides;

    if (_.options.rows > 0) {
      originalSlides = _.$slides.children().children();
      originalSlides.removeAttr('style');

      _.$slider.empty().append(originalSlides);
    }
  };

  Slick.prototype.clickHandler = function (event) {
    var _ = this;

    if (_.shouldClick === false) {
      event.stopImmediatePropagation();
      event.stopPropagation();
      event.preventDefault();
    }
  };

  Slick.prototype.destroy = function (refresh) {
    var _ = this;

    _.autoPlayClear();

    _.touchObject = {};

    _.cleanUpEvents();

    $('.slick-cloned', _.$slider).detach();

    if (_.$dots) {
      _.$dots.remove();
    }

    if (_.$prevArrow && _.$prevArrow.length) {
      _.$prevArrow.removeClass('slick-disabled slick-arrow slick-hidden').removeAttr('aria-hidden aria-disabled tabindex').css('display', '');

      if (_.htmlExpr.test(_.options.prevArrow)) {
        _.$prevArrow.remove();
      }
    }

    if (_.$nextArrow && _.$nextArrow.length) {
      _.$nextArrow.removeClass('slick-disabled slick-arrow slick-hidden').removeAttr('aria-hidden aria-disabled tabindex').css('display', '');

      if (_.htmlExpr.test(_.options.nextArrow)) {
        _.$nextArrow.remove();
      }
    }

    if (_.$slides) {
      _.$slides.removeClass('slick-slide slick-active slick-center slick-visible slick-current').removeAttr('aria-hidden').removeAttr('data-slick-index').each(function () {
        $(this).attr('style', $(this).data('originalStyling'));
      });

      _.$slideTrack.children(this.options.slide).detach();

      _.$slideTrack.detach();

      _.$list.detach();

      _.$slider.append(_.$slides);
    }

    _.cleanUpRows();

    _.$slider.removeClass('slick-slider');

    _.$slider.removeClass('slick-initialized');

    _.$slider.removeClass('slick-dotted');

    _.unslicked = true;

    if (!refresh) {
      _.$slider.trigger('destroy', [_]);
    }
  };

  Slick.prototype.disableTransition = function (slide) {
    var _ = this,
        transition = {};

    transition[_.transitionType] = '';

    if (_.options.fade === false) {
      _.$slideTrack.css(transition);
    } else {
      _.$slides.eq(slide).css(transition);
    }
  };

  Slick.prototype.fadeSlide = function (slideIndex, callback) {
    var _ = this;

    if (_.cssTransitions === false) {
      _.$slides.eq(slideIndex).css({
        zIndex: _.options.zIndex
      });

      _.$slides.eq(slideIndex).animate({
        opacity: 1
      }, _.options.speed, _.options.easing, callback);
    } else {
      _.applyTransition(slideIndex);

      _.$slides.eq(slideIndex).css({
        opacity: 1,
        zIndex: _.options.zIndex
      });

      if (callback) {
        setTimeout(function () {
          _.disableTransition(slideIndex);

          callback.call();
        }, _.options.speed);
      }
    }
  };

  Slick.prototype.fadeSlideOut = function (slideIndex) {
    var _ = this;

    if (_.cssTransitions === false) {
      _.$slides.eq(slideIndex).animate({
        opacity: 0,
        zIndex: _.options.zIndex - 2
      }, _.options.speed, _.options.easing);
    } else {
      _.applyTransition(slideIndex);

      _.$slides.eq(slideIndex).css({
        opacity: 0,
        zIndex: _.options.zIndex - 2
      });
    }
  };

  Slick.prototype.filterSlides = Slick.prototype.slickFilter = function (filter) {
    var _ = this;

    if (filter !== null) {
      _.$slidesCache = _.$slides;

      _.unload();

      _.$slideTrack.children(this.options.slide).detach();

      _.$slidesCache.filter(filter).appendTo(_.$slideTrack);

      _.reinit();
    }
  };

  Slick.prototype.focusHandler = function () {
    var _ = this;

    _.$slider.off('focus.slick blur.slick').on('focus.slick blur.slick', '*', function (event) {
      event.stopImmediatePropagation();
      var $sf = $(this);
      setTimeout(function () {
        if (_.options.pauseOnFocus) {
          _.focussed = $sf.is(':focus');

          _.autoPlay();
        }
      }, 0);
    });
  };

  Slick.prototype.getCurrent = Slick.prototype.slickCurrentSlide = function () {
    var _ = this;

    return _.currentSlide;
  };

  Slick.prototype.getDotCount = function () {
    var _ = this;

    var breakPoint = 0;
    var counter = 0;
    var pagerQty = 0;

    if (_.options.infinite === true) {
      if (_.slideCount <= _.options.slidesToShow) {
        ++pagerQty;
      } else {
        while (breakPoint < _.slideCount) {
          ++pagerQty;
          breakPoint = counter + _.options.slidesToScroll;
          counter += _.options.slidesToScroll <= _.options.slidesToShow ? _.options.slidesToScroll : _.options.slidesToShow;
        }
      }
    } else if (_.options.centerMode === true) {
      pagerQty = _.slideCount;
    } else if (!_.options.asNavFor) {
      pagerQty = 1 + Math.ceil((_.slideCount - _.options.slidesToShow) / _.options.slidesToScroll);
    } else {
      while (breakPoint < _.slideCount) {
        ++pagerQty;
        breakPoint = counter + _.options.slidesToScroll;
        counter += _.options.slidesToScroll <= _.options.slidesToShow ? _.options.slidesToScroll : _.options.slidesToShow;
      }
    }

    return pagerQty - 1;
  };

  Slick.prototype.getLeft = function (slideIndex) {
    var _ = this,
        targetLeft,
        verticalHeight,
        verticalOffset = 0,
        targetSlide,
        coef;

    _.slideOffset = 0;
    verticalHeight = _.$slides.first().outerHeight(true);

    if (_.options.infinite === true) {
      if (_.slideCount > _.options.slidesToShow) {
        _.slideOffset = _.slideWidth * _.options.slidesToShow * -1;
        coef = -1;

        if (_.options.vertical === true && _.options.centerMode === true) {
          if (_.options.slidesToShow === 2) {
            coef = -1.5;
          } else if (_.options.slidesToShow === 1) {
            coef = -2;
          }
        }

        verticalOffset = verticalHeight * _.options.slidesToShow * coef;
      }

      if (_.slideCount % _.options.slidesToScroll !== 0) {
        if (slideIndex + _.options.slidesToScroll > _.slideCount && _.slideCount > _.options.slidesToShow) {
          if (slideIndex > _.slideCount) {
            _.slideOffset = (_.options.slidesToShow - (slideIndex - _.slideCount)) * _.slideWidth * -1;
            verticalOffset = (_.options.slidesToShow - (slideIndex - _.slideCount)) * verticalHeight * -1;
          } else {
            _.slideOffset = _.slideCount % _.options.slidesToScroll * _.slideWidth * -1;
            verticalOffset = _.slideCount % _.options.slidesToScroll * verticalHeight * -1;
          }
        }
      }
    } else {
      if (slideIndex + _.options.slidesToShow > _.slideCount) {
        _.slideOffset = (slideIndex + _.options.slidesToShow - _.slideCount) * _.slideWidth;
        verticalOffset = (slideIndex + _.options.slidesToShow - _.slideCount) * verticalHeight;
      }
    }

    if (_.slideCount <= _.options.slidesToShow) {
      _.slideOffset = 0;
      verticalOffset = 0;
    }

    if (_.options.centerMode === true && _.slideCount <= _.options.slidesToShow) {
      _.slideOffset = _.slideWidth * Math.floor(_.options.slidesToShow) / 2 - _.slideWidth * _.slideCount / 2;
    } else if (_.options.centerMode === true && _.options.infinite === true) {
      _.slideOffset += _.slideWidth * Math.floor(_.options.slidesToShow / 2) - _.slideWidth;
    } else if (_.options.centerMode === true) {
      _.slideOffset = 0;
      _.slideOffset += _.slideWidth * Math.floor(_.options.slidesToShow / 2);
    }

    if (_.options.vertical === false) {
      targetLeft = slideIndex * _.slideWidth * -1 + _.slideOffset;
    } else {
      targetLeft = slideIndex * verticalHeight * -1 + verticalOffset;
    }

    if (_.options.variableWidth === true) {
      if (_.slideCount <= _.options.slidesToShow || _.options.infinite === false) {
        targetSlide = _.$slideTrack.children('.slick-slide').eq(slideIndex);
      } else {
        targetSlide = _.$slideTrack.children('.slick-slide').eq(slideIndex + _.options.slidesToShow);
      }

      if (_.options.rtl === true) {
        if (targetSlide[0]) {
          targetLeft = (_.$slideTrack.width() - targetSlide[0].offsetLeft - targetSlide.width()) * -1;
        } else {
          targetLeft = 0;
        }
      } else {
        targetLeft = targetSlide[0] ? targetSlide[0].offsetLeft * -1 : 0;
      }

      if (_.options.centerMode === true) {
        if (_.slideCount <= _.options.slidesToShow || _.options.infinite === false) {
          targetSlide = _.$slideTrack.children('.slick-slide').eq(slideIndex);
        } else {
          targetSlide = _.$slideTrack.children('.slick-slide').eq(slideIndex + _.options.slidesToShow + 1);
        }

        if (_.options.rtl === true) {
          if (targetSlide[0]) {
            targetLeft = (_.$slideTrack.width() - targetSlide[0].offsetLeft - targetSlide.width()) * -1;
          } else {
            targetLeft = 0;
          }
        } else {
          targetLeft = targetSlide[0] ? targetSlide[0].offsetLeft * -1 : 0;
        }

        targetLeft += (_.$list.width() - targetSlide.outerWidth()) / 2;
      }
    }

    return targetLeft;
  };

  Slick.prototype.getOption = Slick.prototype.slickGetOption = function (option) {
    var _ = this;

    return _.options[option];
  };

  Slick.prototype.getNavigableIndexes = function () {
    var _ = this,
        breakPoint = 0,
        counter = 0,
        indexes = [],
        max;

    if (_.options.infinite === false) {
      max = _.slideCount;
    } else {
      breakPoint = _.options.slidesToScroll * -1;
      counter = _.options.slidesToScroll * -1;
      max = _.slideCount * 2;
    }

    while (breakPoint < max) {
      indexes.push(breakPoint);
      breakPoint = counter + _.options.slidesToScroll;
      counter += _.options.slidesToScroll <= _.options.slidesToShow ? _.options.slidesToScroll : _.options.slidesToShow;
    }

    return indexes;
  };

  Slick.prototype.getSlick = function () {
    return this;
  };

  Slick.prototype.getSlideCount = function () {
    var _ = this,
        slidesTraversed,
        swipedSlide,
        centerOffset;

    centerOffset = _.options.centerMode === true ? _.slideWidth * Math.floor(_.options.slidesToShow / 2) : 0;

    if (_.options.swipeToSlide === true) {
      _.$slideTrack.find('.slick-slide').each(function (index, slide) {
        if (slide.offsetLeft - centerOffset + $(slide).outerWidth() / 2 > _.swipeLeft * -1) {
          swipedSlide = slide;
          return false;
        }
      });

      slidesTraversed = Math.abs($(swipedSlide).attr('data-slick-index') - _.currentSlide) || 1;
      return slidesTraversed;
    } else {
      return _.options.slidesToScroll;
    }
  };

  Slick.prototype.goTo = Slick.prototype.slickGoTo = function (slide, dontAnimate) {
    var _ = this;

    _.changeSlide({
      data: {
        message: 'index',
        index: parseInt(slide)
      }
    }, dontAnimate);
  };

  Slick.prototype.init = function (creation) {
    var _ = this;

    if (!$(_.$slider).hasClass('slick-initialized')) {
      $(_.$slider).addClass('slick-initialized');

      _.buildRows();

      _.buildOut();

      _.setProps();

      _.startLoad();

      _.loadSlider();

      _.initializeEvents();

      _.updateArrows();

      _.updateDots();

      _.checkResponsive(true);

      _.focusHandler();
    }

    if (creation) {
      _.$slider.trigger('init', [_]);
    }

    if (_.options.accessibility === true) {
      _.initADA();
    }

    if (_.options.autoplay) {
      _.paused = false;

      _.autoPlay();
    }
  };

  Slick.prototype.initADA = function () {
    var _ = this,
        numDotGroups = Math.ceil(_.slideCount / _.options.slidesToShow),
        tabControlIndexes = _.getNavigableIndexes().filter(function (val) {
      return val >= 0 && val < _.slideCount;
    });

    _.$slides.add(_.$slideTrack.find('.slick-cloned')).attr({
      'aria-hidden': 'true',
      'tabindex': '-1'
    }).find('a, input, button, select').attr({
      'tabindex': '-1'
    });

    if (_.$dots !== null) {
      _.$slides.not(_.$slideTrack.find('.slick-cloned')).each(function (i) {
        var slideControlIndex = tabControlIndexes.indexOf(i);
        $(this).attr({
          'role': 'tabpanel',
          'id': 'slick-slide' + _.instanceUid + i,
          'tabindex': -1
        });

        if (slideControlIndex !== -1) {
          var ariaButtonControl = 'slick-slide-control' + _.instanceUid + slideControlIndex;

          if ($('#' + ariaButtonControl).length) {
            $(this).attr({
              'aria-describedby': ariaButtonControl
            });
          }
        }
      });

      _.$dots.attr('role', 'tablist').find('li').each(function (i) {
        var mappedSlideIndex = tabControlIndexes[i];
        $(this).attr({
          'role': 'presentation'
        });
        $(this).find('button').first().attr({
          'role': 'tab',
          'id': 'slick-slide-control' + _.instanceUid + i,
          'aria-controls': 'slick-slide' + _.instanceUid + mappedSlideIndex,
          'aria-label': i + 1 + ' of ' + numDotGroups,
          'aria-selected': null,
          'tabindex': '-1'
        });
      }).eq(_.currentSlide).find('button').attr({
        'aria-selected': 'true',
        'tabindex': '0'
      }).end();
    }

    for (var i = _.currentSlide, max = i + _.options.slidesToShow; i < max; i++) {
      if (_.options.focusOnChange) {
        _.$slides.eq(i).attr({
          'tabindex': '0'
        });
      } else {
        _.$slides.eq(i).removeAttr('tabindex');
      }
    }

    _.activateADA();
  };

  Slick.prototype.initArrowEvents = function () {
    var _ = this;

    if (_.options.arrows === true && _.slideCount > _.options.slidesToShow) {
      _.$prevArrow.off('click.slick').on('click.slick', {
        message: 'previous'
      }, _.changeSlide);

      _.$nextArrow.off('click.slick').on('click.slick', {
        message: 'next'
      }, _.changeSlide);

      if (_.options.accessibility === true) {
        _.$prevArrow.on('keydown.slick', _.keyHandler);

        _.$nextArrow.on('keydown.slick', _.keyHandler);
      }
    }
  };

  Slick.prototype.initDotEvents = function () {
    var _ = this;

    if (_.options.dots === true && _.slideCount > _.options.slidesToShow) {
      $('li', _.$dots).on('click.slick', {
        message: 'index'
      }, _.changeSlide);

      if (_.options.accessibility === true) {
        _.$dots.on('keydown.slick', _.keyHandler);
      }
    }

    if (_.options.dots === true && _.options.pauseOnDotsHover === true && _.slideCount > _.options.slidesToShow) {
      $('li', _.$dots).on('mouseenter.slick', $.proxy(_.interrupt, _, true)).on('mouseleave.slick', $.proxy(_.interrupt, _, false));
    }
  };

  Slick.prototype.initSlideEvents = function () {
    var _ = this;

    if (_.options.pauseOnHover) {
      _.$list.on('mouseenter.slick', $.proxy(_.interrupt, _, true));

      _.$list.on('mouseleave.slick', $.proxy(_.interrupt, _, false));
    }
  };

  Slick.prototype.initializeEvents = function () {
    var _ = this;

    _.initArrowEvents();

    _.initDotEvents();

    _.initSlideEvents();

    _.$list.on('touchstart.slick mousedown.slick', {
      action: 'start'
    }, _.swipeHandler);

    _.$list.on('touchmove.slick mousemove.slick', {
      action: 'move'
    }, _.swipeHandler);

    _.$list.on('touchend.slick mouseup.slick', {
      action: 'end'
    }, _.swipeHandler);

    _.$list.on('touchcancel.slick mouseleave.slick', {
      action: 'end'
    }, _.swipeHandler);

    _.$list.on('click.slick', _.clickHandler);

    $(document).on(_.visibilityChange, $.proxy(_.visibility, _));

    if (_.options.accessibility === true) {
      _.$list.on('keydown.slick', _.keyHandler);
    }

    if (_.options.focusOnSelect === true) {
      $(_.$slideTrack).children().on('click.slick', _.selectHandler);
    }

    $(window).on('orientationchange.slick.slick-' + _.instanceUid, $.proxy(_.orientationChange, _));
    $(window).on('resize.slick.slick-' + _.instanceUid, $.proxy(_.resize, _));
    $('[draggable!=true]', _.$slideTrack).on('dragstart', _.preventDefault);
    $(window).on('load.slick.slick-' + _.instanceUid, _.setPosition);
    $(_.setPosition);
  };

  Slick.prototype.initUI = function () {
    var _ = this;

    if (_.options.arrows === true && _.slideCount > _.options.slidesToShow) {
      _.$prevArrow.show();

      _.$nextArrow.show();
    }

    if (_.options.dots === true && _.slideCount > _.options.slidesToShow) {
      _.$dots.show();
    }
  };

  Slick.prototype.keyHandler = function (event) {
    var _ = this; //Dont slide if the cursor is inside the form fields and arrow keys are pressed


    if (!event.target.tagName.match('TEXTAREA|INPUT|SELECT')) {
      if (event.keyCode === 37 && _.options.accessibility === true) {
        _.changeSlide({
          data: {
            message: _.options.rtl === true ? 'next' : 'previous'
          }
        });
      } else if (event.keyCode === 39 && _.options.accessibility === true) {
        _.changeSlide({
          data: {
            message: _.options.rtl === true ? 'previous' : 'next'
          }
        });
      }
    }
  };

  Slick.prototype.lazyLoad = function () {
    var _ = this,
        loadRange,
        cloneRange,
        rangeStart,
        rangeEnd;

    function loadImages(imagesScope) {
      $('img[data-lazy]', imagesScope).each(function () {
        var image = $(this),
            imageSource = $(this).attr('data-lazy'),
            imageSrcSet = $(this).attr('data-srcset'),
            imageSizes = $(this).attr('data-sizes') || _.$slider.attr('data-sizes'),
            imageToLoad = document.createElement('img');

        imageToLoad.onload = function () {
          image.animate({
            opacity: 0
          }, 100, function () {
            if (imageSrcSet) {
              image.attr('srcset', imageSrcSet);

              if (imageSizes) {
                image.attr('sizes', imageSizes);
              }
            }

            image.attr('src', imageSource).animate({
              opacity: 1
            }, 200, function () {
              image.removeAttr('data-lazy data-srcset data-sizes').removeClass('slick-loading');
            });

            _.$slider.trigger('lazyLoaded', [_, image, imageSource]);
          });
        };

        imageToLoad.onerror = function () {
          image.removeAttr('data-lazy').removeClass('slick-loading').addClass('slick-lazyload-error');

          _.$slider.trigger('lazyLoadError', [_, image, imageSource]);
        };

        imageToLoad.src = imageSource;
      });
    }

    if (_.options.centerMode === true) {
      if (_.options.infinite === true) {
        rangeStart = _.currentSlide + (_.options.slidesToShow / 2 + 1);
        rangeEnd = rangeStart + _.options.slidesToShow + 2;
      } else {
        rangeStart = Math.max(0, _.currentSlide - (_.options.slidesToShow / 2 + 1));
        rangeEnd = 2 + (_.options.slidesToShow / 2 + 1) + _.currentSlide;
      }
    } else {
      rangeStart = _.options.infinite ? _.options.slidesToShow + _.currentSlide : _.currentSlide;
      rangeEnd = Math.ceil(rangeStart + _.options.slidesToShow);

      if (_.options.fade === true) {
        if (rangeStart > 0) rangeStart--;
        if (rangeEnd <= _.slideCount) rangeEnd++;
      }
    }

    loadRange = _.$slider.find('.slick-slide').slice(rangeStart, rangeEnd);

    if (_.options.lazyLoad === 'anticipated') {
      var prevSlide = rangeStart - 1,
          nextSlide = rangeEnd,
          $slides = _.$slider.find('.slick-slide');

      for (var i = 0; i < _.options.slidesToScroll; i++) {
        if (prevSlide < 0) prevSlide = _.slideCount - 1;
        loadRange = loadRange.add($slides.eq(prevSlide));
        loadRange = loadRange.add($slides.eq(nextSlide));
        prevSlide--;
        nextSlide++;
      }
    }

    loadImages(loadRange);

    if (_.slideCount <= _.options.slidesToShow) {
      cloneRange = _.$slider.find('.slick-slide');
      loadImages(cloneRange);
    } else if (_.currentSlide >= _.slideCount - _.options.slidesToShow) {
      cloneRange = _.$slider.find('.slick-cloned').slice(0, _.options.slidesToShow);
      loadImages(cloneRange);
    } else if (_.currentSlide === 0) {
      cloneRange = _.$slider.find('.slick-cloned').slice(_.options.slidesToShow * -1);
      loadImages(cloneRange);
    }
  };

  Slick.prototype.loadSlider = function () {
    var _ = this;

    _.setPosition();

    _.$slideTrack.css({
      opacity: 1
    });

    _.$slider.removeClass('slick-loading');

    _.initUI();

    if (_.options.lazyLoad === 'progressive') {
      _.progressiveLazyLoad();
    }
  };

  Slick.prototype.next = Slick.prototype.slickNext = function () {
    var _ = this;

    _.changeSlide({
      data: {
        message: 'next'
      }
    });
  };

  Slick.prototype.orientationChange = function () {
    var _ = this;

    _.checkResponsive();

    _.setPosition();
  };

  Slick.prototype.pause = Slick.prototype.slickPause = function () {
    var _ = this;

    _.autoPlayClear();

    _.paused = true;
  };

  Slick.prototype.play = Slick.prototype.slickPlay = function () {
    var _ = this;

    _.autoPlay();

    _.options.autoplay = true;
    _.paused = false;
    _.focussed = false;
    _.interrupted = false;
  };

  Slick.prototype.postSlide = function (index) {
    var _ = this;

    if (!_.unslicked) {
      _.$slider.trigger('afterChange', [_, index]);

      _.animating = false;

      if (_.slideCount > _.options.slidesToShow) {
        _.setPosition();
      }

      _.swipeLeft = null;

      if (_.options.autoplay) {
        _.autoPlay();
      }

      if (_.options.accessibility === true) {
        _.initADA();

        if (_.options.focusOnChange) {
          var $currentSlide = $(_.$slides.get(_.currentSlide));
          $currentSlide.attr('tabindex', 0).focus();
        }
      }
    }
  };

  Slick.prototype.prev = Slick.prototype.slickPrev = function () {
    var _ = this;

    _.changeSlide({
      data: {
        message: 'previous'
      }
    });
  };

  Slick.prototype.preventDefault = function (event) {
    event.preventDefault();
  };

  Slick.prototype.progressiveLazyLoad = function (tryCount) {
    tryCount = tryCount || 1;

    var _ = this,
        $imgsToLoad = $('img[data-lazy]', _.$slider),
        image,
        imageSource,
        imageSrcSet,
        imageSizes,
        imageToLoad;

    if ($imgsToLoad.length) {
      image = $imgsToLoad.first();
      imageSource = image.attr('data-lazy');
      imageSrcSet = image.attr('data-srcset');
      imageSizes = image.attr('data-sizes') || _.$slider.attr('data-sizes');
      imageToLoad = document.createElement('img');

      imageToLoad.onload = function () {
        if (imageSrcSet) {
          image.attr('srcset', imageSrcSet);

          if (imageSizes) {
            image.attr('sizes', imageSizes);
          }
        }

        image.attr('src', imageSource).removeAttr('data-lazy data-srcset data-sizes').removeClass('slick-loading');

        if (_.options.adaptiveHeight === true) {
          _.setPosition();
        }

        _.$slider.trigger('lazyLoaded', [_, image, imageSource]);

        _.progressiveLazyLoad();
      };

      imageToLoad.onerror = function () {
        if (tryCount < 3) {
          /**
           * try to load the image 3 times,
           * leave a slight delay so we don't get
           * servers blocking the request.
           */
          setTimeout(function () {
            _.progressiveLazyLoad(tryCount + 1);
          }, 500);
        } else {
          image.removeAttr('data-lazy').removeClass('slick-loading').addClass('slick-lazyload-error');

          _.$slider.trigger('lazyLoadError', [_, image, imageSource]);

          _.progressiveLazyLoad();
        }
      };

      imageToLoad.src = imageSource;
    } else {
      _.$slider.trigger('allImagesLoaded', [_]);
    }
  };

  Slick.prototype.refresh = function (initializing) {
    var _ = this,
        currentSlide,
        lastVisibleIndex;

    lastVisibleIndex = _.slideCount - _.options.slidesToShow; // in non-infinite sliders, we don't want to go past the
    // last visible index.

    if (!_.options.infinite && _.currentSlide > lastVisibleIndex) {
      _.currentSlide = lastVisibleIndex;
    } // if less slides than to show, go to start.


    if (_.slideCount <= _.options.slidesToShow) {
      _.currentSlide = 0;
    }

    currentSlide = _.currentSlide;

    _.destroy(true);

    $.extend(_, _.initials, {
      currentSlide: currentSlide
    });

    _.init();

    if (!initializing) {
      _.changeSlide({
        data: {
          message: 'index',
          index: currentSlide
        }
      }, false);
    }
  };

  Slick.prototype.registerBreakpoints = function () {
    var _ = this,
        breakpoint,
        currentBreakpoint,
        l,
        responsiveSettings = _.options.responsive || null;

    if ($.type(responsiveSettings) === 'array' && responsiveSettings.length) {
      _.respondTo = _.options.respondTo || 'window';

      for (breakpoint in responsiveSettings) {
        l = _.breakpoints.length - 1;

        if (responsiveSettings.hasOwnProperty(breakpoint)) {
          currentBreakpoint = responsiveSettings[breakpoint].breakpoint; // loop through the breakpoints and cut out any existing
          // ones with the same breakpoint number, we don't want dupes.

          while (l >= 0) {
            if (_.breakpoints[l] && _.breakpoints[l] === currentBreakpoint) {
              _.breakpoints.splice(l, 1);
            }

            l--;
          }

          _.breakpoints.push(currentBreakpoint);

          _.breakpointSettings[currentBreakpoint] = responsiveSettings[breakpoint].settings;
        }
      }

      _.breakpoints.sort(function (a, b) {
        return _.options.mobileFirst ? a - b : b - a;
      });
    }
  };

  Slick.prototype.reinit = function () {
    var _ = this;

    _.$slides = _.$slideTrack.children(_.options.slide).addClass('slick-slide');
    _.slideCount = _.$slides.length;

    if (_.currentSlide >= _.slideCount && _.currentSlide !== 0) {
      _.currentSlide = _.currentSlide - _.options.slidesToScroll;
    }

    if (_.slideCount <= _.options.slidesToShow) {
      _.currentSlide = 0;
    }

    _.registerBreakpoints();

    _.setProps();

    _.setupInfinite();

    _.buildArrows();

    _.updateArrows();

    _.initArrowEvents();

    _.buildDots();

    _.updateDots();

    _.initDotEvents();

    _.cleanUpSlideEvents();

    _.initSlideEvents();

    _.checkResponsive(false, true);

    if (_.options.focusOnSelect === true) {
      $(_.$slideTrack).children().on('click.slick', _.selectHandler);
    }

    _.setSlideClasses(typeof _.currentSlide === 'number' ? _.currentSlide : 0);

    _.setPosition();

    _.focusHandler();

    _.paused = !_.options.autoplay;

    _.autoPlay();

    _.$slider.trigger('reInit', [_]);
  };

  Slick.prototype.resize = function () {
    var _ = this;

    if ($(window).width() !== _.windowWidth) {
      clearTimeout(_.windowDelay);
      _.windowDelay = window.setTimeout(function () {
        _.windowWidth = $(window).width();

        _.checkResponsive();

        if (!_.unslicked) {
          _.setPosition();
        }
      }, 50);
    }
  };

  Slick.prototype.removeSlide = Slick.prototype.slickRemove = function (index, removeBefore, removeAll) {
    var _ = this;

    if (typeof index === 'boolean') {
      removeBefore = index;
      index = removeBefore === true ? 0 : _.slideCount - 1;
    } else {
      index = removeBefore === true ? --index : index;
    }

    if (_.slideCount < 1 || index < 0 || index > _.slideCount - 1) {
      return false;
    }

    _.unload();

    if (removeAll === true) {
      _.$slideTrack.children().remove();
    } else {
      _.$slideTrack.children(this.options.slide).eq(index).remove();
    }

    _.$slides = _.$slideTrack.children(this.options.slide);

    _.$slideTrack.children(this.options.slide).detach();

    _.$slideTrack.append(_.$slides);

    _.$slidesCache = _.$slides;

    _.reinit();
  };

  Slick.prototype.setCSS = function (position) {
    var _ = this,
        positionProps = {},
        x,
        y;

    if (_.options.rtl === true) {
      position = -position;
    }

    x = _.positionProp == 'left' ? Math.ceil(position) + 'px' : '0px';
    y = _.positionProp == 'top' ? Math.ceil(position) + 'px' : '0px';
    positionProps[_.positionProp] = position;

    if (_.transformsEnabled === false) {
      _.$slideTrack.css(positionProps);
    } else {
      positionProps = {};

      if (_.cssTransitions === false) {
        positionProps[_.animType] = 'translate(' + x + ', ' + y + ')';

        _.$slideTrack.css(positionProps);
      } else {
        positionProps[_.animType] = 'translate3d(' + x + ', ' + y + ', 0px)';

        _.$slideTrack.css(positionProps);
      }
    }
  };

  Slick.prototype.setDimensions = function () {
    var _ = this;

    if (_.options.vertical === false) {
      if (_.options.centerMode === true) {
        _.$list.css({
          padding: '0px ' + _.options.centerPadding
        });
      }
    } else {
      _.$list.height(_.$slides.first().outerHeight(true) * _.options.slidesToShow);

      if (_.options.centerMode === true) {
        _.$list.css({
          padding: _.options.centerPadding + ' 0px'
        });
      }
    }

    _.listWidth = _.$list.width();
    _.listHeight = _.$list.height();

    if (_.options.vertical === false && _.options.variableWidth === false) {
      _.slideWidth = Math.ceil(_.listWidth / _.options.slidesToShow);

      _.$slideTrack.width(Math.ceil(_.slideWidth * _.$slideTrack.children('.slick-slide').length));
    } else if (_.options.variableWidth === true) {
      _.$slideTrack.width(5000 * _.slideCount);
    } else {
      _.slideWidth = Math.ceil(_.listWidth);

      _.$slideTrack.height(Math.ceil(_.$slides.first().outerHeight(true) * _.$slideTrack.children('.slick-slide').length));
    }

    var offset = _.$slides.first().outerWidth(true) - _.$slides.first().width();

    if (_.options.variableWidth === false) _.$slideTrack.children('.slick-slide').width(_.slideWidth - offset);
  };

  Slick.prototype.setFade = function () {
    var _ = this,
        targetLeft;

    _.$slides.each(function (index, element) {
      targetLeft = _.slideWidth * index * -1;

      if (_.options.rtl === true) {
        $(element).css({
          position: 'relative',
          right: targetLeft,
          top: 0,
          zIndex: _.options.zIndex - 2,
          opacity: 0
        });
      } else {
        $(element).css({
          position: 'relative',
          left: targetLeft,
          top: 0,
          zIndex: _.options.zIndex - 2,
          opacity: 0
        });
      }
    });

    _.$slides.eq(_.currentSlide).css({
      zIndex: _.options.zIndex - 1,
      opacity: 1
    });
  };

  Slick.prototype.setHeight = function () {
    var _ = this;

    if (_.options.slidesToShow === 1 && _.options.adaptiveHeight === true && _.options.vertical === false) {
      var targetHeight = _.$slides.eq(_.currentSlide).outerHeight(true);

      _.$list.css('height', targetHeight);
    }
  };

  Slick.prototype.setOption = Slick.prototype.slickSetOption = function () {
    /**
     * accepts arguments in format of:
     *
     *  - for changing a single option's value:
     *     .slick("setOption", option, value, refresh )
     *
     *  - for changing a set of responsive options:
     *     .slick("setOption", 'responsive', [{}, ...], refresh )
     *
     *  - for updating multiple values at once (not responsive)
     *     .slick("setOption", { 'option': value, ... }, refresh )
     */
    var _ = this,
        l,
        item,
        option,
        value,
        refresh = false,
        type;

    if ($.type(arguments[0]) === 'object') {
      option = arguments[0];
      refresh = arguments[1];
      type = 'multiple';
    } else if ($.type(arguments[0]) === 'string') {
      option = arguments[0];
      value = arguments[1];
      refresh = arguments[2];

      if (arguments[0] === 'responsive' && $.type(arguments[1]) === 'array') {
        type = 'responsive';
      } else if (typeof arguments[1] !== 'undefined') {
        type = 'single';
      }
    }

    if (type === 'single') {
      _.options[option] = value;
    } else if (type === 'multiple') {
      $.each(option, function (opt, val) {
        _.options[opt] = val;
      });
    } else if (type === 'responsive') {
      for (item in value) {
        if ($.type(_.options.responsive) !== 'array') {
          _.options.responsive = [value[item]];
        } else {
          l = _.options.responsive.length - 1; // loop through the responsive object and splice out duplicates.

          while (l >= 0) {
            if (_.options.responsive[l].breakpoint === value[item].breakpoint) {
              _.options.responsive.splice(l, 1);
            }

            l--;
          }

          _.options.responsive.push(value[item]);
        }
      }
    }

    if (refresh) {
      _.unload();

      _.reinit();
    }
  };

  Slick.prototype.setPosition = function () {
    var _ = this;

    _.setDimensions();

    _.setHeight();

    if (_.options.fade === false) {
      _.setCSS(_.getLeft(_.currentSlide));
    } else {
      _.setFade();
    }

    _.$slider.trigger('setPosition', [_]);
  };

  Slick.prototype.setProps = function () {
    var _ = this,
        bodyStyle = document.body.style;

    _.positionProp = _.options.vertical === true ? 'top' : 'left';

    if (_.positionProp === 'top') {
      _.$slider.addClass('slick-vertical');
    } else {
      _.$slider.removeClass('slick-vertical');
    }

    if (bodyStyle.WebkitTransition !== undefined || bodyStyle.MozTransition !== undefined || bodyStyle.msTransition !== undefined) {
      if (_.options.useCSS === true) {
        _.cssTransitions = true;
      }
    }

    if (_.options.fade) {
      if (typeof _.options.zIndex === 'number') {
        if (_.options.zIndex < 3) {
          _.options.zIndex = 3;
        }
      } else {
        _.options.zIndex = _.defaults.zIndex;
      }
    }

    if (bodyStyle.OTransform !== undefined) {
      _.animType = 'OTransform';
      _.transformType = '-o-transform';
      _.transitionType = 'OTransition';
      if (bodyStyle.perspectiveProperty === undefined && bodyStyle.webkitPerspective === undefined) _.animType = false;
    }

    if (bodyStyle.MozTransform !== undefined) {
      _.animType = 'MozTransform';
      _.transformType = '-moz-transform';
      _.transitionType = 'MozTransition';
      if (bodyStyle.perspectiveProperty === undefined && bodyStyle.MozPerspective === undefined) _.animType = false;
    }

    if (bodyStyle.webkitTransform !== undefined) {
      _.animType = 'webkitTransform';
      _.transformType = '-webkit-transform';
      _.transitionType = 'webkitTransition';
      if (bodyStyle.perspectiveProperty === undefined && bodyStyle.webkitPerspective === undefined) _.animType = false;
    }

    if (bodyStyle.msTransform !== undefined) {
      _.animType = 'msTransform';
      _.transformType = '-ms-transform';
      _.transitionType = 'msTransition';
      if (bodyStyle.msTransform === undefined) _.animType = false;
    }

    if (bodyStyle.transform !== undefined && _.animType !== false) {
      _.animType = 'transform';
      _.transformType = 'transform';
      _.transitionType = 'transition';
    }

    _.transformsEnabled = _.options.useTransform && _.animType !== null && _.animType !== false;
  };

  Slick.prototype.setSlideClasses = function (index) {
    var _ = this,
        centerOffset,
        allSlides,
        indexOffset,
        remainder;

    allSlides = _.$slider.find('.slick-slide').removeClass('slick-active slick-center slick-current').attr('aria-hidden', 'true');

    _.$slides.eq(index).addClass('slick-current');

    if (_.options.centerMode === true) {
      var evenCoef = _.options.slidesToShow % 2 === 0 ? 1 : 0;
      centerOffset = Math.floor(_.options.slidesToShow / 2);

      if (_.options.infinite === true) {
        if (index >= centerOffset && index <= _.slideCount - 1 - centerOffset) {
          _.$slides.slice(index - centerOffset + evenCoef, index + centerOffset + 1).addClass('slick-active').attr('aria-hidden', 'false');
        } else {
          indexOffset = _.options.slidesToShow + index;
          allSlides.slice(indexOffset - centerOffset + 1 + evenCoef, indexOffset + centerOffset + 2).addClass('slick-active').attr('aria-hidden', 'false');
        }

        if (index === 0) {
          allSlides.eq(allSlides.length - 1 - _.options.slidesToShow).addClass('slick-center');
        } else if (index === _.slideCount - 1) {
          allSlides.eq(_.options.slidesToShow).addClass('slick-center');
        }
      }

      _.$slides.eq(index).addClass('slick-center');
    } else {
      if (index >= 0 && index <= _.slideCount - _.options.slidesToShow) {
        _.$slides.slice(index, index + _.options.slidesToShow).addClass('slick-active').attr('aria-hidden', 'false');
      } else if (allSlides.length <= _.options.slidesToShow) {
        allSlides.addClass('slick-active').attr('aria-hidden', 'false');
      } else {
        remainder = _.slideCount % _.options.slidesToShow;
        indexOffset = _.options.infinite === true ? _.options.slidesToShow + index : index;

        if (_.options.slidesToShow == _.options.slidesToScroll && _.slideCount - index < _.options.slidesToShow) {
          allSlides.slice(indexOffset - (_.options.slidesToShow - remainder), indexOffset + remainder).addClass('slick-active').attr('aria-hidden', 'false');
        } else {
          allSlides.slice(indexOffset, indexOffset + _.options.slidesToShow).addClass('slick-active').attr('aria-hidden', 'false');
        }
      }
    }

    if (_.options.lazyLoad === 'ondemand' || _.options.lazyLoad === 'anticipated') {
      _.lazyLoad();
    }
  };

  Slick.prototype.setupInfinite = function () {
    var _ = this,
        i,
        slideIndex,
        infiniteCount;

    if (_.options.fade === true) {
      _.options.centerMode = false;
    }

    if (_.options.infinite === true && _.options.fade === false) {
      slideIndex = null;

      if (_.slideCount > _.options.slidesToShow) {
        if (_.options.centerMode === true) {
          infiniteCount = _.options.slidesToShow + 1;
        } else {
          infiniteCount = _.options.slidesToShow;
        }

        for (i = _.slideCount; i > _.slideCount - infiniteCount; i -= 1) {
          slideIndex = i - 1;
          $(_.$slides[slideIndex]).clone(true).attr('id', '').attr('data-slick-index', slideIndex - _.slideCount).prependTo(_.$slideTrack).addClass('slick-cloned');
        }

        for (i = 0; i < infiniteCount + _.slideCount; i += 1) {
          slideIndex = i;
          $(_.$slides[slideIndex]).clone(true).attr('id', '').attr('data-slick-index', slideIndex + _.slideCount).appendTo(_.$slideTrack).addClass('slick-cloned');
        }

        _.$slideTrack.find('.slick-cloned').find('[id]').each(function () {
          $(this).attr('id', '');
        });
      }
    }
  };

  Slick.prototype.interrupt = function (toggle) {
    var _ = this;

    if (!toggle) {
      _.autoPlay();
    }

    _.interrupted = toggle;
  };

  Slick.prototype.selectHandler = function (event) {
    var _ = this;

    var targetElement = $(event.target).is('.slick-slide') ? $(event.target) : $(event.target).parents('.slick-slide');
    var index = parseInt(targetElement.attr('data-slick-index'));
    if (!index) index = 0;

    if (_.slideCount <= _.options.slidesToShow) {
      _.slideHandler(index, false, true);

      return;
    }

    _.slideHandler(index);
  };

  Slick.prototype.slideHandler = function (index, sync, dontAnimate) {
    var targetSlide,
        animSlide,
        oldSlide,
        slideLeft,
        targetLeft = null,
        _ = this,
        navTarget;

    sync = sync || false;

    if (_.animating === true && _.options.waitForAnimate === true) {
      return;
    }

    if (_.options.fade === true && _.currentSlide === index) {
      return;
    }

    if (sync === false) {
      _.asNavFor(index);
    }

    targetSlide = index;
    targetLeft = _.getLeft(targetSlide);
    slideLeft = _.getLeft(_.currentSlide);
    _.currentLeft = _.swipeLeft === null ? slideLeft : _.swipeLeft;

    if (_.options.infinite === false && _.options.centerMode === false && (index < 0 || index > _.getDotCount() * _.options.slidesToScroll)) {
      if (_.options.fade === false) {
        targetSlide = _.currentSlide;

        if (dontAnimate !== true && _.slideCount > _.options.slidesToShow) {
          _.animateSlide(slideLeft, function () {
            _.postSlide(targetSlide);
          });
        } else {
          _.postSlide(targetSlide);
        }
      }

      return;
    } else if (_.options.infinite === false && _.options.centerMode === true && (index < 0 || index > _.slideCount - _.options.slidesToScroll)) {
      if (_.options.fade === false) {
        targetSlide = _.currentSlide;

        if (dontAnimate !== true && _.slideCount > _.options.slidesToShow) {
          _.animateSlide(slideLeft, function () {
            _.postSlide(targetSlide);
          });
        } else {
          _.postSlide(targetSlide);
        }
      }

      return;
    }

    if (_.options.autoplay) {
      clearInterval(_.autoPlayTimer);
    }

    if (targetSlide < 0) {
      if (_.slideCount % _.options.slidesToScroll !== 0) {
        animSlide = _.slideCount - _.slideCount % _.options.slidesToScroll;
      } else {
        animSlide = _.slideCount + targetSlide;
      }
    } else if (targetSlide >= _.slideCount) {
      if (_.slideCount % _.options.slidesToScroll !== 0) {
        animSlide = 0;
      } else {
        animSlide = targetSlide - _.slideCount;
      }
    } else {
      animSlide = targetSlide;
    }

    _.animating = true;

    _.$slider.trigger('beforeChange', [_, _.currentSlide, animSlide]);

    oldSlide = _.currentSlide;
    _.currentSlide = animSlide;

    _.setSlideClasses(_.currentSlide);

    if (_.options.asNavFor) {
      navTarget = _.getNavTarget();
      navTarget = navTarget.slick('getSlick');

      if (navTarget.slideCount <= navTarget.options.slidesToShow) {
        navTarget.setSlideClasses(_.currentSlide);
      }
    }

    _.updateDots();

    _.updateArrows();

    if (_.options.fade === true) {
      if (dontAnimate !== true) {
        _.fadeSlideOut(oldSlide);

        _.fadeSlide(animSlide, function () {
          _.postSlide(animSlide);
        });
      } else {
        _.postSlide(animSlide);
      }

      _.animateHeight();

      return;
    }

    if (dontAnimate !== true && _.slideCount > _.options.slidesToShow) {
      _.animateSlide(targetLeft, function () {
        _.postSlide(animSlide);
      });
    } else {
      _.postSlide(animSlide);
    }
  };

  Slick.prototype.startLoad = function () {
    var _ = this;

    if (_.options.arrows === true && _.slideCount > _.options.slidesToShow) {
      _.$prevArrow.hide();

      _.$nextArrow.hide();
    }

    if (_.options.dots === true && _.slideCount > _.options.slidesToShow) {
      _.$dots.hide();
    }

    _.$slider.addClass('slick-loading');
  };

  Slick.prototype.swipeDirection = function () {
    var xDist,
        yDist,
        r,
        swipeAngle,
        _ = this;

    xDist = _.touchObject.startX - _.touchObject.curX;
    yDist = _.touchObject.startY - _.touchObject.curY;
    r = Math.atan2(yDist, xDist);
    swipeAngle = Math.round(r * 180 / Math.PI);

    if (swipeAngle < 0) {
      swipeAngle = 360 - Math.abs(swipeAngle);
    }

    if (swipeAngle <= 45 && swipeAngle >= 0) {
      return _.options.rtl === false ? 'left' : 'right';
    }

    if (swipeAngle <= 360 && swipeAngle >= 315) {
      return _.options.rtl === false ? 'left' : 'right';
    }

    if (swipeAngle >= 135 && swipeAngle <= 225) {
      return _.options.rtl === false ? 'right' : 'left';
    }

    if (_.options.verticalSwiping === true) {
      if (swipeAngle >= 35 && swipeAngle <= 135) {
        return 'down';
      } else {
        return 'up';
      }
    }

    return 'vertical';
  };

  Slick.prototype.swipeEnd = function (event) {
    var _ = this,
        slideCount,
        direction;

    _.dragging = false;
    _.swiping = false;

    if (_.scrolling) {
      _.scrolling = false;
      return false;
    }

    _.interrupted = false;
    _.shouldClick = _.touchObject.swipeLength > 10 ? false : true;

    if (_.touchObject.curX === undefined) {
      return false;
    }

    if (_.touchObject.edgeHit === true) {
      _.$slider.trigger('edge', [_, _.swipeDirection()]);
    }

    if (_.touchObject.swipeLength >= _.touchObject.minSwipe) {
      direction = _.swipeDirection();

      switch (direction) {
        case 'left':
        case 'down':
          slideCount = _.options.swipeToSlide ? _.checkNavigable(_.currentSlide + _.getSlideCount()) : _.currentSlide + _.getSlideCount();
          _.currentDirection = 0;
          break;

        case 'right':
        case 'up':
          slideCount = _.options.swipeToSlide ? _.checkNavigable(_.currentSlide - _.getSlideCount()) : _.currentSlide - _.getSlideCount();
          _.currentDirection = 1;
          break;

        default:
      }

      if (direction != 'vertical') {
        _.slideHandler(slideCount);

        _.touchObject = {};

        _.$slider.trigger('swipe', [_, direction]);
      }
    } else {
      if (_.touchObject.startX !== _.touchObject.curX) {
        _.slideHandler(_.currentSlide);

        _.touchObject = {};
      }
    }
  };

  Slick.prototype.swipeHandler = function (event) {
    var _ = this;

    if (_.options.swipe === false || 'ontouchend' in document && _.options.swipe === false) {
      return;
    } else if (_.options.draggable === false && event.type.indexOf('mouse') !== -1) {
      return;
    }

    _.touchObject.fingerCount = event.originalEvent && event.originalEvent.touches !== undefined ? event.originalEvent.touches.length : 1;
    _.touchObject.minSwipe = _.listWidth / _.options.touchThreshold;

    if (_.options.verticalSwiping === true) {
      _.touchObject.minSwipe = _.listHeight / _.options.touchThreshold;
    }

    switch (event.data.action) {
      case 'start':
        _.swipeStart(event);

        break;

      case 'move':
        _.swipeMove(event);

        break;

      case 'end':
        _.swipeEnd(event);

        break;
    }
  };

  Slick.prototype.swipeMove = function (event) {
    var _ = this,
        edgeWasHit = false,
        curLeft,
        swipeDirection,
        swipeLength,
        positionOffset,
        touches,
        verticalSwipeLength;

    touches = event.originalEvent !== undefined ? event.originalEvent.touches : null;

    if (!_.dragging || _.scrolling || touches && touches.length !== 1) {
      return false;
    }

    curLeft = _.getLeft(_.currentSlide);
    _.touchObject.curX = touches !== undefined ? touches[0].pageX : event.clientX;
    _.touchObject.curY = touches !== undefined ? touches[0].pageY : event.clientY;
    _.touchObject.swipeLength = Math.round(Math.sqrt(Math.pow(_.touchObject.curX - _.touchObject.startX, 2)));
    verticalSwipeLength = Math.round(Math.sqrt(Math.pow(_.touchObject.curY - _.touchObject.startY, 2)));

    if (!_.options.verticalSwiping && !_.swiping && verticalSwipeLength > 4) {
      _.scrolling = true;
      return false;
    }

    if (_.options.verticalSwiping === true) {
      _.touchObject.swipeLength = verticalSwipeLength;
    }

    swipeDirection = _.swipeDirection();

    if (event.originalEvent !== undefined && _.touchObject.swipeLength > 4) {
      _.swiping = true;
      event.preventDefault();
    }

    positionOffset = (_.options.rtl === false ? 1 : -1) * (_.touchObject.curX > _.touchObject.startX ? 1 : -1);

    if (_.options.verticalSwiping === true) {
      positionOffset = _.touchObject.curY > _.touchObject.startY ? 1 : -1;
    }

    swipeLength = _.touchObject.swipeLength;
    _.touchObject.edgeHit = false;

    if (_.options.infinite === false) {
      if (_.currentSlide === 0 && swipeDirection === 'right' || _.currentSlide >= _.getDotCount() && swipeDirection === 'left') {
        swipeLength = _.touchObject.swipeLength * _.options.edgeFriction;
        _.touchObject.edgeHit = true;
      }
    }

    if (_.options.vertical === false) {
      _.swipeLeft = curLeft + swipeLength * positionOffset;
    } else {
      _.swipeLeft = curLeft + swipeLength * (_.$list.height() / _.listWidth) * positionOffset;
    }

    if (_.options.verticalSwiping === true) {
      _.swipeLeft = curLeft + swipeLength * positionOffset;
    }

    if (_.options.fade === true || _.options.touchMove === false) {
      return false;
    }

    if (_.animating === true) {
      _.swipeLeft = null;
      return false;
    }

    _.setCSS(_.swipeLeft);
  };

  Slick.prototype.swipeStart = function (event) {
    var _ = this,
        touches;

    _.interrupted = true;

    if (_.touchObject.fingerCount !== 1 || _.slideCount <= _.options.slidesToShow) {
      _.touchObject = {};
      return false;
    }

    if (event.originalEvent !== undefined && event.originalEvent.touches !== undefined) {
      touches = event.originalEvent.touches[0];
    }

    _.touchObject.startX = _.touchObject.curX = touches !== undefined ? touches.pageX : event.clientX;
    _.touchObject.startY = _.touchObject.curY = touches !== undefined ? touches.pageY : event.clientY;
    _.dragging = true;
  };

  Slick.prototype.unfilterSlides = Slick.prototype.slickUnfilter = function () {
    var _ = this;

    if (_.$slidesCache !== null) {
      _.unload();

      _.$slideTrack.children(this.options.slide).detach();

      _.$slidesCache.appendTo(_.$slideTrack);

      _.reinit();
    }
  };

  Slick.prototype.unload = function () {
    var _ = this;

    $('.slick-cloned', _.$slider).remove();

    if (_.$dots) {
      _.$dots.remove();
    }

    if (_.$prevArrow && _.htmlExpr.test(_.options.prevArrow)) {
      _.$prevArrow.remove();
    }

    if (_.$nextArrow && _.htmlExpr.test(_.options.nextArrow)) {
      _.$nextArrow.remove();
    }

    _.$slides.removeClass('slick-slide slick-active slick-visible slick-current').attr('aria-hidden', 'true').css('width', '');
  };

  Slick.prototype.unslick = function (fromBreakpoint) {
    var _ = this;

    _.$slider.trigger('unslick', [_, fromBreakpoint]);

    _.destroy();
  };

  Slick.prototype.updateArrows = function () {
    var _ = this,
        centerOffset;

    centerOffset = Math.floor(_.options.slidesToShow / 2);

    if (_.options.arrows === true && _.slideCount > _.options.slidesToShow && !_.options.infinite) {
      _.$prevArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');

      _.$nextArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');

      if (_.currentSlide === 0) {
        _.$prevArrow.addClass('slick-disabled').attr('aria-disabled', 'true');

        _.$nextArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');
      } else if (_.currentSlide >= _.slideCount - _.options.slidesToShow && _.options.centerMode === false) {
        _.$nextArrow.addClass('slick-disabled').attr('aria-disabled', 'true');

        _.$prevArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');
      } else if (_.currentSlide >= _.slideCount - 1 && _.options.centerMode === true) {
        _.$nextArrow.addClass('slick-disabled').attr('aria-disabled', 'true');

        _.$prevArrow.removeClass('slick-disabled').attr('aria-disabled', 'false');
      }
    }
  };

  Slick.prototype.updateDots = function () {
    var _ = this;

    if (_.$dots !== null) {
      _.$dots.find('li').removeClass('slick-active').end();

      _.$dots.find('li').eq(Math.floor(_.currentSlide / _.options.slidesToScroll)).addClass('slick-active');
    }
  };

  Slick.prototype.visibility = function () {
    var _ = this;

    if (_.options.autoplay) {
      if (document[_.hidden]) {
        _.interrupted = true;
      } else {
        _.interrupted = false;
      }
    }
  };

  $.fn.slick = function () {
    var _ = this,
        opt = arguments[0],
        args = Array.prototype.slice.call(arguments, 1),
        l = _.length,
        i,
        ret;

    for (i = 0; i < l; i++) {
      if (typeof opt == 'object' || typeof opt == 'undefined') _[i].slick = new Slick(_[i], opt);else ret = _[i].slick[opt].apply(_[i].slick, args);
      if (typeof ret != 'undefined') return ret;
    }

    return _;
  };
});

/***/ }),

/***/ "./src/js/app.js":
/*!***********************!*\
  !*** ./src/js/app.js ***!
  \***********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var jquery_ui_ui_widgets_tabs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jquery-ui/ui/widgets/tabs */ "./node_modules/jquery-ui/ui/widgets/tabs.js");
/* harmony import */ var jquery_ui_ui_widgets_tabs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(jquery_ui_ui_widgets_tabs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var slick_carousel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! slick-carousel */ "./node_modules/slick-carousel/slick/slick.js");
/* harmony import */ var slick_carousel__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(slick_carousel__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var object_fit_images__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! object-fit-images */ "./node_modules/object-fit-images/dist/ofi.common-js.js");
/* harmony import */ var object_fit_images__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(object_fit_images__WEBPACK_IMPORTED_MODULE_3__);



 // $(document).on("click", 'a[href^="#"]', function (event) {
//   event.preventDefault();
//   $("html, body").animate(
//     {
//       scrollTop: $($.attr(this, "href")).offset().top,
//     },
//     500
//   );
// });

jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(function () {
    object_fit_images__WEBPACK_IMPORTED_MODULE_3___default()();
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".hamburger").click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this).toggleClass("open");
    jquery__WEBPACK_IMPORTED_MODULE_0___default()("#mobile-menu").toggleClass("open");
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()("#search-icon-mobile").click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()("#searchbar-mobile").toggleClass("open");
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".cross-img").click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(".mini-popup").toggleClass("close");
    Cookies.set('mini_banner', "true");
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.landing-slider').slick({
    dots: true,
    arrows: false
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.search-btn').click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('.aws-search-form').toggleClass('active');
  });
});

/***/ }),

/***/ 0:
/*!*****************************!*\
  !*** multi ./src/js/app.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Users/akbelcolak/Desktop/projects/git sites/sixstarracingcom/themes/eflavours_theme/src/js/app.js */"./src/js/app.js");


/***/ }),

/***/ "jquery":
/*!*************************!*\
  !*** external "jQuery" ***!
  \*************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = jQuery;

/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS9rZXljb2RlLmpzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9qcXVlcnktdWkvdWkvc2FmZS1hY3RpdmUtZWxlbWVudC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3VuaXF1ZS1pZC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3ZlcnNpb24uanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXQuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXRzL3RhYnMuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL29iamVjdC1maXQtaW1hZ2VzL2Rpc3Qvb2ZpLmNvbW1vbi1qcy5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvc2xpY2stY2Fyb3VzZWwvc2xpY2svc2xpY2suanMiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2FwcC5qcyIsIndlYnBhY2s6Ly8vZXh0ZXJuYWwgXCJqUXVlcnlcIiJdLCJuYW1lcyI6WyJmYWN0b3J5IiwiZGVmaW5lIiwiJCIsInVpIiwia2V5Q29kZSIsIkJBQ0tTUEFDRSIsIkNPTU1BIiwiREVMRVRFIiwiRE9XTiIsIkVORCIsIkVOVEVSIiwiRVNDQVBFIiwiSE9NRSIsIkxFRlQiLCJQQUdFX0RPV04iLCJQQUdFX1VQIiwiUEVSSU9EIiwiUklHSFQiLCJTUEFDRSIsIlRBQiIsIlVQIiwic2FmZUFjdGl2ZUVsZW1lbnQiLCJkb2N1bWVudCIsImFjdGl2ZUVsZW1lbnQiLCJlcnJvciIsImJvZHkiLCJub2RlTmFtZSIsImZuIiwiZXh0ZW5kIiwidW5pcXVlSWQiLCJ1dWlkIiwiZWFjaCIsImlkIiwicmVtb3ZlVW5pcXVlSWQiLCJ0ZXN0IiwicmVtb3ZlQXR0ciIsInZlcnNpb24iLCJ3aWRnZXRVdWlkIiwid2lkZ2V0SGFzT3duUHJvcGVydHkiLCJBcnJheSIsInByb3RvdHlwZSIsImhhc093blByb3BlcnR5Iiwid2lkZ2V0U2xpY2UiLCJzbGljZSIsImNsZWFuRGF0YSIsIm9yaWciLCJlbGVtcyIsImV2ZW50cyIsImVsZW0iLCJpIiwiX2RhdGEiLCJyZW1vdmUiLCJ0cmlnZ2VySGFuZGxlciIsIndpZGdldCIsIm5hbWUiLCJiYXNlIiwiZXhpc3RpbmdDb25zdHJ1Y3RvciIsImNvbnN0cnVjdG9yIiwiYmFzZVByb3RvdHlwZSIsInByb3hpZWRQcm90b3R5cGUiLCJuYW1lc3BhY2UiLCJzcGxpdCIsImZ1bGxOYW1lIiwiV2lkZ2V0IiwiaXNBcnJheSIsImFwcGx5IiwiY29uY2F0IiwiZXhwciIsInBzZXVkb3MiLCJ0b0xvd2VyQ2FzZSIsImRhdGEiLCJvcHRpb25zIiwiZWxlbWVudCIsIl9jcmVhdGVXaWRnZXQiLCJhcmd1bWVudHMiLCJsZW5ndGgiLCJfcHJvdG8iLCJfY2hpbGRDb25zdHJ1Y3RvcnMiLCJwcm9wIiwidmFsdWUiLCJfc3VwZXIiLCJfc3VwZXJBcHBseSIsImFyZ3MiLCJfX3N1cGVyIiwiX19zdXBlckFwcGx5IiwicmV0dXJuVmFsdWUiLCJ3aWRnZXRFdmVudFByZWZpeCIsIndpZGdldE5hbWUiLCJ3aWRnZXRGdWxsTmFtZSIsImNoaWxkIiwiY2hpbGRQcm90b3R5cGUiLCJwdXNoIiwiYnJpZGdlIiwidGFyZ2V0IiwiaW5wdXQiLCJjYWxsIiwiaW5wdXRJbmRleCIsImlucHV0TGVuZ3RoIiwia2V5IiwidW5kZWZpbmVkIiwiaXNQbGFpbk9iamVjdCIsIm9iamVjdCIsImlzTWV0aG9kQ2FsbCIsIm1ldGhvZFZhbHVlIiwiaW5zdGFuY2UiLCJjaGFyQXQiLCJqcXVlcnkiLCJwdXNoU3RhY2siLCJnZXQiLCJvcHRpb24iLCJfaW5pdCIsImRlZmF1bHRFbGVtZW50IiwiY2xhc3NlcyIsImRpc2FibGVkIiwiY3JlYXRlIiwiZXZlbnROYW1lc3BhY2UiLCJiaW5kaW5ncyIsImhvdmVyYWJsZSIsImZvY3VzYWJsZSIsImNsYXNzZXNFbGVtZW50TG9va3VwIiwiX29uIiwiZXZlbnQiLCJkZXN0cm95Iiwic3R5bGUiLCJvd25lckRvY3VtZW50Iiwid2luZG93IiwiZGVmYXVsdFZpZXciLCJwYXJlbnRXaW5kb3ciLCJfZ2V0Q3JlYXRlT3B0aW9ucyIsIl9jcmVhdGUiLCJfc2V0T3B0aW9uRGlzYWJsZWQiLCJfdHJpZ2dlciIsIl9nZXRDcmVhdGVFdmVudERhdGEiLCJub29wIiwidGhhdCIsIl9kZXN0cm95IiwiX3JlbW92ZUNsYXNzIiwib2ZmIiwicmVtb3ZlRGF0YSIsInBhcnRzIiwiY3VyT3B0aW9uIiwic2hpZnQiLCJwb3AiLCJfc2V0T3B0aW9ucyIsIl9zZXRPcHRpb24iLCJfc2V0T3B0aW9uQ2xhc3NlcyIsImNsYXNzS2V5IiwiZWxlbWVudHMiLCJjdXJyZW50RWxlbWVudHMiLCJhZGRDbGFzcyIsIl9jbGFzc2VzIiwia2V5cyIsImFkZCIsIl90b2dnbGVDbGFzcyIsImVuYWJsZSIsImRpc2FibGUiLCJmdWxsIiwiYmluZFJlbW92ZUV2ZW50IiwiXyIsImlzVHJhY2tlZCIsIm1hcCIsInNvbWUiLCJpcyIsInByb2Nlc3NDbGFzc1N0cmluZyIsImNoZWNrT3B0aW9uIiwiY3VycmVudCIsInVuaXF1ZVNvcnQiLCJub3QiLCJtYXRjaCIsImV4dHJhIiwiam9pbiIsIl91bnRyYWNrQ2xhc3Nlc0VsZW1lbnQiLCJpbkFycmF5IiwiX29mZiIsIl9hZGRDbGFzcyIsInRvZ2dsZUNsYXNzIiwic3VwcHJlc3NEaXNhYmxlZENoZWNrIiwiaGFuZGxlcnMiLCJkZWxlZ2F0ZUVsZW1lbnQiLCJoYW5kbGVyIiwiaGFuZGxlclByb3h5IiwiaGFzQ2xhc3MiLCJndWlkIiwiZXZlbnROYW1lIiwic2VsZWN0b3IiLCJvbiIsIl9kZWxheSIsImRlbGF5Iiwic2V0VGltZW91dCIsIl9ob3ZlcmFibGUiLCJtb3VzZWVudGVyIiwiY3VycmVudFRhcmdldCIsIm1vdXNlbGVhdmUiLCJfZm9jdXNhYmxlIiwiZm9jdXNpbiIsImZvY3Vzb3V0IiwidHlwZSIsImNhbGxiYWNrIiwiRXZlbnQiLCJvcmlnaW5hbEV2ZW50IiwidHJpZ2dlciIsImlzRGVmYXVsdFByZXZlbnRlZCIsInNob3ciLCJoaWRlIiwibWV0aG9kIiwiZGVmYXVsdEVmZmVjdCIsImVmZmVjdCIsImhhc09wdGlvbnMiLCJlZmZlY3ROYW1lIiwiZHVyYXRpb24iLCJpc0VtcHR5T2JqZWN0IiwiY29tcGxldGUiLCJlZmZlY3RzIiwiZWFzaW5nIiwicXVldWUiLCJuZXh0IiwiYWN0aXZlIiwiY29sbGFwc2libGUiLCJoZWlnaHRTdHlsZSIsImFjdGl2YXRlIiwiYmVmb3JlQWN0aXZhdGUiLCJiZWZvcmVMb2FkIiwibG9hZCIsIl9pc0xvY2FsIiwicmhhc2giLCJhbmNob3IiLCJhbmNob3JVcmwiLCJsb2NhdGlvblVybCIsImhyZWYiLCJyZXBsYWNlIiwibG9jYXRpb24iLCJkZWNvZGVVUklDb21wb25lbnQiLCJoYXNoIiwicnVubmluZyIsIl9wcm9jZXNzVGFicyIsIl9pbml0aWFsQWN0aXZlIiwidGFicyIsImZpbHRlciIsImxpIiwiaW5kZXgiLCJzb3J0IiwiYW5jaG9ycyIsIl9maW5kQWN0aXZlIiwiX3JlZnJlc2giLCJsb2NhdGlvbkhhc2giLCJzdWJzdHJpbmciLCJ0YWIiLCJhdHRyIiwiZXEiLCJwYW5lbCIsIl9nZXRQYW5lbEZvclRhYiIsIl90YWJLZXlkb3duIiwiZm9jdXNlZFRhYiIsImNsb3Nlc3QiLCJzZWxlY3RlZEluZGV4IiwiZ29pbmdGb3J3YXJkIiwiX2hhbmRsZVBhZ2VOYXYiLCJwcmV2ZW50RGVmYXVsdCIsImNsZWFyVGltZW91dCIsImFjdGl2YXRpbmciLCJfYWN0aXZhdGUiLCJfZm9jdXNOZXh0VGFiIiwiY3RybEtleSIsIm1ldGFLZXkiLCJfcGFuZWxLZXlkb3duIiwiYWx0S2V5IiwiX2ZpbmROZXh0VGFiIiwibGFzdFRhYkluZGV4IiwiY29uc3RyYWluIiwiX3NldHVwRXZlbnRzIiwiX3NldHVwSGVpZ2h0U3R5bGUiLCJfc2FuaXRpemVTZWxlY3RvciIsInJlZnJlc2giLCJsaXMiLCJ0YWJsaXN0IiwiY2hpbGRyZW4iLCJjb250YWlucyIsIk1hdGgiLCJtYXgiLCJ0YWJJbmRleCIsInBhbmVscyIsInByZXZUYWJzIiwicHJldkFuY2hvcnMiLCJwcmV2UGFuZWxzIiwiX2dldExpc3QiLCJibHVyIiwiZmluZCIsInJvbGUiLCJwYW5lbElkIiwiYW5jaG9ySWQiLCJvcmlnaW5hbEFyaWFDb250cm9scyIsIl9jcmVhdGVQYW5lbCIsImluc2VydEFmdGVyIiwiY3VycmVudEl0ZW0iLCJjbGljayIsImtleWRvd24iLCJtYXhIZWlnaHQiLCJwYXJlbnQiLCJoZWlnaHQiLCJvdXRlckhlaWdodCIsInNpYmxpbmdzIiwicG9zaXRpb24iLCJjc3MiLCJpbm5lckhlaWdodCIsIl9ldmVudEhhbmRsZXIiLCJjbGlja2VkSXNBY3RpdmUiLCJjb2xsYXBzaW5nIiwidG9TaG93IiwidG9IaWRlIiwiZXZlbnREYXRhIiwib2xkVGFiIiwib2xkUGFuZWwiLCJuZXdUYWIiLCJuZXdQYW5lbCIsInhociIsImFib3J0IiwiX3RvZ2dsZSIsIl9zaG93IiwiX2hpZGUiLCJfZ2V0SW5kZXgiLCJlc2NhcGVTZWxlY3RvciIsInByZXYiLCJudW0iLCJtZXJnZSIsImpxWEhSIiwic3RhdHVzIiwic3RvcCIsImFqYXgiLCJfYWpheFNldHRpbmdzIiwic3RhdHVzVGV4dCIsImRvbmUiLCJyZXNwb25zZSIsImh0bWwiLCJmYWlsIiwidXJsIiwiYmVmb3JlU2VuZCIsInNldHRpbmdzIiwiYWpheFNldHRpbmdzIiwidWlCYWNrQ29tcGF0IiwiT0ZJIiwicHJvcFJlZ2V4IiwidGVzdEltZyIsIkltYWdlIiwic3VwcG9ydHNPYmplY3RGaXQiLCJzdXBwb3J0c09iamVjdFBvc2l0aW9uIiwic3VwcG9ydHNPRkkiLCJzdXBwb3J0c0N1cnJlbnRTcmMiLCJjdXJyZW50U3JjIiwibmF0aXZlR2V0QXR0cmlidXRlIiwiZ2V0QXR0cmlidXRlIiwibmF0aXZlU2V0QXR0cmlidXRlIiwic2V0QXR0cmlidXRlIiwiYXV0b01vZGVFbmFibGVkIiwiY3JlYXRlUGxhY2Vob2xkZXIiLCJ3IiwiaCIsInBvbHlmaWxsQ3VycmVudFNyYyIsImVsIiwic3Jjc2V0IiwicGljdHVyZWZpbGwiLCJwZiIsIm5zIiwiZXZhbGVkIiwiZmlsbEltZyIsInJlc2VsZWN0IiwiY3VyU3JjIiwic3VwcG9ydGVkIiwic3JjIiwiZ2V0U3R5bGUiLCJnZXRDb21wdXRlZFN0eWxlIiwiZm9udEZhbWlseSIsInBhcnNlZCIsInByb3BzIiwiZXhlYyIsInNldFBsYWNlaG9sZGVyIiwiaW1nIiwid2lkdGgiLCJwbGFjZWhvbGRlciIsIm9uSW1hZ2VSZWFkeSIsIm5hdHVyYWxXaWR0aCIsImZpeE9uZSIsIm9maSIsInNraXBUZXN0IiwibmF0dXJhbEhlaWdodCIsImtlZXBTcmNVc2FibGUiLCJlcnIiLCJjb25zb2xlIiwid2FybiIsImJhY2tncm91bmRJbWFnZSIsImJhY2tncm91bmRQb3NpdGlvbiIsImJhY2tncm91bmRSZXBlYXQiLCJiYWNrZ3JvdW5kT3JpZ2luIiwiYmFja2dyb3VuZFNpemUiLCJkZXNjcmlwdG9ycyIsInNldCIsIk9iamVjdCIsImRlZmluZVByb3BlcnR5Iiwic3MiLCJoaWphY2tBdHRyaWJ1dGVzIiwiZ2V0T2ZpSW1hZ2VNYXliZSIsIkhUTUxJbWFnZUVsZW1lbnQiLCJTdHJpbmciLCJmaXgiLCJpbWdzIiwib3B0cyIsInN0YXJ0QXV0b01vZGUiLCJnZXRFbGVtZW50c0J5VGFnTmFtZSIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJhZGRFdmVudExpc3RlbmVyIiwiZSIsInRhZ05hbWUiLCJ3YXRjaE1RIiwiYmluZCIsIm1vZHVsZSIsImV4cG9ydHMiLCJTbGljayIsImluc3RhbmNlVWlkIiwiZGF0YVNldHRpbmdzIiwiZGVmYXVsdHMiLCJhY2Nlc3NpYmlsaXR5IiwiYWRhcHRpdmVIZWlnaHQiLCJhcHBlbmRBcnJvd3MiLCJhcHBlbmREb3RzIiwiYXJyb3dzIiwiYXNOYXZGb3IiLCJwcmV2QXJyb3ciLCJuZXh0QXJyb3ciLCJhdXRvcGxheSIsImF1dG9wbGF5U3BlZWQiLCJjZW50ZXJNb2RlIiwiY2VudGVyUGFkZGluZyIsImNzc0Vhc2UiLCJjdXN0b21QYWdpbmciLCJzbGlkZXIiLCJ0ZXh0IiwiZG90cyIsImRvdHNDbGFzcyIsImRyYWdnYWJsZSIsImVkZ2VGcmljdGlvbiIsImZhZGUiLCJmb2N1c09uU2VsZWN0IiwiZm9jdXNPbkNoYW5nZSIsImluZmluaXRlIiwiaW5pdGlhbFNsaWRlIiwibGF6eUxvYWQiLCJtb2JpbGVGaXJzdCIsInBhdXNlT25Ib3ZlciIsInBhdXNlT25Gb2N1cyIsInBhdXNlT25Eb3RzSG92ZXIiLCJyZXNwb25kVG8iLCJyZXNwb25zaXZlIiwicm93cyIsInJ0bCIsInNsaWRlIiwic2xpZGVzUGVyUm93Iiwic2xpZGVzVG9TaG93Iiwic2xpZGVzVG9TY3JvbGwiLCJzcGVlZCIsInN3aXBlIiwic3dpcGVUb1NsaWRlIiwidG91Y2hNb3ZlIiwidG91Y2hUaHJlc2hvbGQiLCJ1c2VDU1MiLCJ1c2VUcmFuc2Zvcm0iLCJ2YXJpYWJsZVdpZHRoIiwidmVydGljYWwiLCJ2ZXJ0aWNhbFN3aXBpbmciLCJ3YWl0Rm9yQW5pbWF0ZSIsInpJbmRleCIsImluaXRpYWxzIiwiYW5pbWF0aW5nIiwiZHJhZ2dpbmciLCJhdXRvUGxheVRpbWVyIiwiY3VycmVudERpcmVjdGlvbiIsImN1cnJlbnRMZWZ0IiwiY3VycmVudFNsaWRlIiwiZGlyZWN0aW9uIiwiJGRvdHMiLCJsaXN0V2lkdGgiLCJsaXN0SGVpZ2h0IiwibG9hZEluZGV4IiwiJG5leHRBcnJvdyIsIiRwcmV2QXJyb3ciLCJzY3JvbGxpbmciLCJzbGlkZUNvdW50Iiwic2xpZGVXaWR0aCIsIiRzbGlkZVRyYWNrIiwiJHNsaWRlcyIsInNsaWRpbmciLCJzbGlkZU9mZnNldCIsInN3aXBlTGVmdCIsInN3aXBpbmciLCIkbGlzdCIsInRvdWNoT2JqZWN0IiwidHJhbnNmb3Jtc0VuYWJsZWQiLCJ1bnNsaWNrZWQiLCJhY3RpdmVCcmVha3BvaW50IiwiYW5pbVR5cGUiLCJhbmltUHJvcCIsImJyZWFrcG9pbnRzIiwiYnJlYWtwb2ludFNldHRpbmdzIiwiY3NzVHJhbnNpdGlvbnMiLCJmb2N1c3NlZCIsImludGVycnVwdGVkIiwiaGlkZGVuIiwicGF1c2VkIiwicG9zaXRpb25Qcm9wIiwicm93Q291bnQiLCJzaG91bGRDbGljayIsIiRzbGlkZXIiLCIkc2xpZGVzQ2FjaGUiLCJ0cmFuc2Zvcm1UeXBlIiwidHJhbnNpdGlvblR5cGUiLCJ2aXNpYmlsaXR5Q2hhbmdlIiwid2luZG93V2lkdGgiLCJ3aW5kb3dUaW1lciIsIm9yaWdpbmFsU2V0dGluZ3MiLCJtb3pIaWRkZW4iLCJ3ZWJraXRIaWRkZW4iLCJhdXRvUGxheSIsInByb3h5IiwiYXV0b1BsYXlDbGVhciIsImF1dG9QbGF5SXRlcmF0b3IiLCJjaGFuZ2VTbGlkZSIsImNsaWNrSGFuZGxlciIsInNlbGVjdEhhbmRsZXIiLCJzZXRQb3NpdGlvbiIsInN3aXBlSGFuZGxlciIsImRyYWdIYW5kbGVyIiwia2V5SGFuZGxlciIsImh0bWxFeHByIiwicmVnaXN0ZXJCcmVha3BvaW50cyIsImluaXQiLCJhY3RpdmF0ZUFEQSIsImFkZFNsaWRlIiwic2xpY2tBZGQiLCJtYXJrdXAiLCJhZGRCZWZvcmUiLCJ1bmxvYWQiLCJhcHBlbmRUbyIsImluc2VydEJlZm9yZSIsInByZXBlbmRUbyIsImRldGFjaCIsImFwcGVuZCIsInJlaW5pdCIsImFuaW1hdGVIZWlnaHQiLCJ0YXJnZXRIZWlnaHQiLCJhbmltYXRlIiwiYW5pbWF0ZVNsaWRlIiwidGFyZ2V0TGVmdCIsImFuaW1Qcm9wcyIsImxlZnQiLCJ0b3AiLCJhbmltU3RhcnQiLCJzdGVwIiwibm93IiwiY2VpbCIsImFwcGx5VHJhbnNpdGlvbiIsImRpc2FibGVUcmFuc2l0aW9uIiwiZ2V0TmF2VGFyZ2V0Iiwic2xpY2siLCJzbGlkZUhhbmRsZXIiLCJ0cmFuc2l0aW9uIiwic2V0SW50ZXJ2YWwiLCJjbGVhckludGVydmFsIiwic2xpZGVUbyIsImJ1aWxkQXJyb3dzIiwicmVtb3ZlQ2xhc3MiLCJidWlsZERvdHMiLCJkb3QiLCJnZXREb3RDb3VudCIsImZpcnN0IiwiYnVpbGRPdXQiLCJ3cmFwQWxsIiwid3JhcCIsInNldHVwSW5maW5pdGUiLCJ1cGRhdGVEb3RzIiwic2V0U2xpZGVDbGFzc2VzIiwiYnVpbGRSb3dzIiwiYSIsImIiLCJjIiwibmV3U2xpZGVzIiwibnVtT2ZTbGlkZXMiLCJvcmlnaW5hbFNsaWRlcyIsInNsaWRlc1BlclNlY3Rpb24iLCJjcmVhdGVEb2N1bWVudEZyYWdtZW50IiwiY3JlYXRlRWxlbWVudCIsInJvdyIsImFwcGVuZENoaWxkIiwiZW1wdHkiLCJjaGVja1Jlc3BvbnNpdmUiLCJpbml0aWFsIiwiZm9yY2VVcGRhdGUiLCJicmVha3BvaW50IiwidGFyZ2V0QnJlYWtwb2ludCIsInJlc3BvbmRUb1dpZHRoIiwidHJpZ2dlckJyZWFrcG9pbnQiLCJzbGlkZXJXaWR0aCIsImlubmVyV2lkdGgiLCJtaW4iLCJ1bnNsaWNrIiwiZG9udEFuaW1hdGUiLCIkdGFyZ2V0IiwiaW5kZXhPZmZzZXQiLCJ1bmV2ZW5PZmZzZXQiLCJtZXNzYWdlIiwiY2hlY2tOYXZpZ2FibGUiLCJuYXZpZ2FibGVzIiwicHJldk5hdmlnYWJsZSIsImdldE5hdmlnYWJsZUluZGV4ZXMiLCJuIiwiY2xlYW5VcEV2ZW50cyIsImludGVycnVwdCIsInZpc2liaWxpdHkiLCJjbGVhblVwU2xpZGVFdmVudHMiLCJvcmllbnRhdGlvbkNoYW5nZSIsInJlc2l6ZSIsImNsZWFuVXBSb3dzIiwic3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uIiwic3RvcFByb3BhZ2F0aW9uIiwiZmFkZVNsaWRlIiwic2xpZGVJbmRleCIsIm9wYWNpdHkiLCJmYWRlU2xpZGVPdXQiLCJmaWx0ZXJTbGlkZXMiLCJzbGlja0ZpbHRlciIsImZvY3VzSGFuZGxlciIsIiRzZiIsImdldEN1cnJlbnQiLCJzbGlja0N1cnJlbnRTbGlkZSIsImJyZWFrUG9pbnQiLCJjb3VudGVyIiwicGFnZXJRdHkiLCJnZXRMZWZ0IiwidmVydGljYWxIZWlnaHQiLCJ2ZXJ0aWNhbE9mZnNldCIsInRhcmdldFNsaWRlIiwiY29lZiIsImZsb29yIiwib2Zmc2V0TGVmdCIsIm91dGVyV2lkdGgiLCJnZXRPcHRpb24iLCJzbGlja0dldE9wdGlvbiIsImluZGV4ZXMiLCJnZXRTbGljayIsImdldFNsaWRlQ291bnQiLCJzbGlkZXNUcmF2ZXJzZWQiLCJzd2lwZWRTbGlkZSIsImNlbnRlck9mZnNldCIsImFicyIsImdvVG8iLCJzbGlja0dvVG8iLCJwYXJzZUludCIsImNyZWF0aW9uIiwic2V0UHJvcHMiLCJzdGFydExvYWQiLCJsb2FkU2xpZGVyIiwiaW5pdGlhbGl6ZUV2ZW50cyIsInVwZGF0ZUFycm93cyIsImluaXRBREEiLCJudW1Eb3RHcm91cHMiLCJ0YWJDb250cm9sSW5kZXhlcyIsInZhbCIsInNsaWRlQ29udHJvbEluZGV4IiwiaW5kZXhPZiIsImFyaWFCdXR0b25Db250cm9sIiwibWFwcGVkU2xpZGVJbmRleCIsImVuZCIsImluaXRBcnJvd0V2ZW50cyIsImluaXREb3RFdmVudHMiLCJpbml0U2xpZGVFdmVudHMiLCJhY3Rpb24iLCJpbml0VUkiLCJsb2FkUmFuZ2UiLCJjbG9uZVJhbmdlIiwicmFuZ2VTdGFydCIsInJhbmdlRW5kIiwibG9hZEltYWdlcyIsImltYWdlc1Njb3BlIiwiaW1hZ2UiLCJpbWFnZVNvdXJjZSIsImltYWdlU3JjU2V0IiwiaW1hZ2VTaXplcyIsImltYWdlVG9Mb2FkIiwib25sb2FkIiwib25lcnJvciIsInByZXZTbGlkZSIsIm5leHRTbGlkZSIsInByb2dyZXNzaXZlTGF6eUxvYWQiLCJzbGlja05leHQiLCJwYXVzZSIsInNsaWNrUGF1c2UiLCJwbGF5Iiwic2xpY2tQbGF5IiwicG9zdFNsaWRlIiwiJGN1cnJlbnRTbGlkZSIsImZvY3VzIiwic2xpY2tQcmV2IiwidHJ5Q291bnQiLCIkaW1nc1RvTG9hZCIsImluaXRpYWxpemluZyIsImxhc3RWaXNpYmxlSW5kZXgiLCJjdXJyZW50QnJlYWtwb2ludCIsImwiLCJyZXNwb25zaXZlU2V0dGluZ3MiLCJzcGxpY2UiLCJ3aW5kb3dEZWxheSIsInJlbW92ZVNsaWRlIiwic2xpY2tSZW1vdmUiLCJyZW1vdmVCZWZvcmUiLCJyZW1vdmVBbGwiLCJzZXRDU1MiLCJwb3NpdGlvblByb3BzIiwieCIsInkiLCJzZXREaW1lbnNpb25zIiwicGFkZGluZyIsIm9mZnNldCIsInNldEZhZGUiLCJyaWdodCIsInNldEhlaWdodCIsInNldE9wdGlvbiIsInNsaWNrU2V0T3B0aW9uIiwiaXRlbSIsIm9wdCIsImJvZHlTdHlsZSIsIldlYmtpdFRyYW5zaXRpb24iLCJNb3pUcmFuc2l0aW9uIiwibXNUcmFuc2l0aW9uIiwiT1RyYW5zZm9ybSIsInBlcnNwZWN0aXZlUHJvcGVydHkiLCJ3ZWJraXRQZXJzcGVjdGl2ZSIsIk1velRyYW5zZm9ybSIsIk1velBlcnNwZWN0aXZlIiwid2Via2l0VHJhbnNmb3JtIiwibXNUcmFuc2Zvcm0iLCJ0cmFuc2Zvcm0iLCJhbGxTbGlkZXMiLCJyZW1haW5kZXIiLCJldmVuQ29lZiIsImluZmluaXRlQ291bnQiLCJjbG9uZSIsInRvZ2dsZSIsInRhcmdldEVsZW1lbnQiLCJwYXJlbnRzIiwic3luYyIsImFuaW1TbGlkZSIsIm9sZFNsaWRlIiwic2xpZGVMZWZ0IiwibmF2VGFyZ2V0Iiwic3dpcGVEaXJlY3Rpb24iLCJ4RGlzdCIsInlEaXN0IiwiciIsInN3aXBlQW5nbGUiLCJzdGFydFgiLCJjdXJYIiwic3RhcnRZIiwiY3VyWSIsImF0YW4yIiwicm91bmQiLCJQSSIsInN3aXBlRW5kIiwic3dpcGVMZW5ndGgiLCJlZGdlSGl0IiwibWluU3dpcGUiLCJmaW5nZXJDb3VudCIsInRvdWNoZXMiLCJzd2lwZVN0YXJ0Iiwic3dpcGVNb3ZlIiwiZWRnZVdhc0hpdCIsImN1ckxlZnQiLCJwb3NpdGlvbk9mZnNldCIsInZlcnRpY2FsU3dpcGVMZW5ndGgiLCJwYWdlWCIsImNsaWVudFgiLCJwYWdlWSIsImNsaWVudFkiLCJzcXJ0IiwicG93IiwidW5maWx0ZXJTbGlkZXMiLCJzbGlja1VuZmlsdGVyIiwiZnJvbUJyZWFrcG9pbnQiLCJyZXQiLCJyZWFkeSIsIm9iamVjdEZpdEltYWdlcyIsIkNvb2tpZXMiXSwibWFwcGluZ3MiOiI7UUFBQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTs7O1FBR0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBLDBDQUEwQyxnQ0FBZ0M7UUFDMUU7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQSx3REFBd0Qsa0JBQWtCO1FBQzFFO1FBQ0EsaURBQWlELGNBQWM7UUFDL0Q7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBLHlDQUF5QyxpQ0FBaUM7UUFDMUUsZ0hBQWdILG1CQUFtQixFQUFFO1FBQ3JJO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0EsMkJBQTJCLDBCQUEwQixFQUFFO1FBQ3ZELGlDQUFpQyxlQUFlO1FBQ2hEO1FBQ0E7UUFDQTs7UUFFQTtRQUNBLHNEQUFzRCwrREFBK0Q7O1FBRXJIO1FBQ0E7OztRQUdBO1FBQ0E7Ozs7Ozs7Ozs7OztBQ2xGQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFFQSxDQUFFLFVBQVVBLE9BQVYsRUFBb0I7QUFDckI7O0FBRUEsTUFBSyxJQUFMLEVBQWtEO0FBRWpEO0FBQ0FDLHFDQUFRLENBQUUsMkNBQUYsRUFBWSw4RUFBWixDQUFGLG9DQUE2QkQsT0FBN0I7QUFBQTtBQUFBO0FBQUEsb0dBQU47QUFDQSxHQUpELE1BSU8sRUFJTjtBQUNELENBWkQsRUFZSyxVQUFVRSxDQUFWLEVBQWM7QUFDbkI7O0FBRUEsU0FBT0EsQ0FBQyxDQUFDQyxFQUFGLENBQUtDLE9BQUwsR0FBZTtBQUNyQkMsYUFBUyxFQUFFLENBRFU7QUFFckJDLFNBQUssRUFBRSxHQUZjO0FBR3JCQyxVQUFNLEVBQUUsRUFIYTtBQUlyQkMsUUFBSSxFQUFFLEVBSmU7QUFLckJDLE9BQUcsRUFBRSxFQUxnQjtBQU1yQkMsU0FBSyxFQUFFLEVBTmM7QUFPckJDLFVBQU0sRUFBRSxFQVBhO0FBUXJCQyxRQUFJLEVBQUUsRUFSZTtBQVNyQkMsUUFBSSxFQUFFLEVBVGU7QUFVckJDLGFBQVMsRUFBRSxFQVZVO0FBV3JCQyxXQUFPLEVBQUUsRUFYWTtBQVlyQkMsVUFBTSxFQUFFLEdBWmE7QUFhckJDLFNBQUssRUFBRSxFQWJjO0FBY3JCQyxTQUFLLEVBQUUsRUFkYztBQWVyQkMsT0FBRyxFQUFFLENBZmdCO0FBZ0JyQkMsTUFBRSxFQUFFO0FBaEJpQixHQUF0QjtBQW1CQyxDQWxDRCxFOzs7Ozs7Ozs7OztBQ2RBLGlHQUFFLFVBQVVwQixPQUFWLEVBQW9CO0FBQ3JCOztBQUVBLE1BQUssSUFBTCxFQUFrRDtBQUVqRDtBQUNBQyxxQ0FBUSxDQUFFLDJDQUFGLEVBQVksOEVBQVosQ0FBRixvQ0FBNkJELE9BQTdCO0FBQUE7QUFBQTtBQUFBLG9HQUFOO0FBQ0EsR0FKRCxNQUlPLEVBSU47QUFDRCxDQVpELEVBWUssVUFBVUUsQ0FBVixFQUFjO0FBQ25COztBQUVBLFNBQU9BLENBQUMsQ0FBQ0MsRUFBRixDQUFLa0IsaUJBQUwsR0FBeUIsVUFBVUMsUUFBVixFQUFxQjtBQUNwRCxRQUFJQyxhQUFKLENBRG9ELENBR3BEO0FBQ0E7O0FBQ0EsUUFBSTtBQUNIQSxtQkFBYSxHQUFHRCxRQUFRLENBQUNDLGFBQXpCO0FBQ0EsS0FGRCxDQUVFLE9BQVFDLEtBQVIsRUFBZ0I7QUFDakJELG1CQUFhLEdBQUdELFFBQVEsQ0FBQ0csSUFBekI7QUFDQSxLQVRtRCxDQVdwRDtBQUNBO0FBQ0E7OztBQUNBLFFBQUssQ0FBQ0YsYUFBTixFQUFzQjtBQUNyQkEsbUJBQWEsR0FBR0QsUUFBUSxDQUFDRyxJQUF6QjtBQUNBLEtBaEJtRCxDQWtCcEQ7QUFDQTtBQUNBOzs7QUFDQSxRQUFLLENBQUNGLGFBQWEsQ0FBQ0csUUFBcEIsRUFBK0I7QUFDOUJILG1CQUFhLEdBQUdELFFBQVEsQ0FBQ0csSUFBekI7QUFDQTs7QUFFRCxXQUFPRixhQUFQO0FBQ0EsR0ExQkQ7QUE0QkMsQ0EzQ0QsRTs7Ozs7Ozs7Ozs7QUNBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFFQSxDQUFFLFVBQVV2QixPQUFWLEVBQW9CO0FBQ3JCOztBQUVBLE1BQUssSUFBTCxFQUFrRDtBQUVqRDtBQUNBQyxxQ0FBUSxDQUFFLDJDQUFGLEVBQVksOEVBQVosQ0FBRixvQ0FBNkJELE9BQTdCO0FBQUE7QUFBQTtBQUFBLG9HQUFOO0FBQ0EsR0FKRCxNQUlPLEVBSU47QUFDRCxDQVpELEVBWUssVUFBVUUsQ0FBVixFQUFjO0FBQ25COztBQUVBLFNBQU9BLENBQUMsQ0FBQ3lCLEVBQUYsQ0FBS0MsTUFBTCxDQUFhO0FBQ25CQyxZQUFRLEVBQUksWUFBVztBQUN0QixVQUFJQyxJQUFJLEdBQUcsQ0FBWDtBQUVBLGFBQU8sWUFBVztBQUNqQixlQUFPLEtBQUtDLElBQUwsQ0FBVyxZQUFXO0FBQzVCLGNBQUssQ0FBQyxLQUFLQyxFQUFYLEVBQWdCO0FBQ2YsaUJBQUtBLEVBQUwsR0FBVSxXQUFhLEVBQUVGLElBQXpCO0FBQ0E7QUFDRCxTQUpNLENBQVA7QUFLQSxPQU5EO0FBT0EsS0FWUyxFQURTO0FBYW5CRyxrQkFBYyxFQUFFLFlBQVc7QUFDMUIsYUFBTyxLQUFLRixJQUFMLENBQVcsWUFBVztBQUM1QixZQUFLLGNBQWNHLElBQWQsQ0FBb0IsS0FBS0YsRUFBekIsQ0FBTCxFQUFxQztBQUNwQzlCLFdBQUMsQ0FBRSxJQUFGLENBQUQsQ0FBVWlDLFVBQVYsQ0FBc0IsSUFBdEI7QUFDQTtBQUNELE9BSk0sQ0FBUDtBQUtBO0FBbkJrQixHQUFiLENBQVA7QUFzQkMsQ0FyQ0QsRTs7Ozs7Ozs7Ozs7QUNkQSxpR0FBRSxVQUFVbkMsT0FBVixFQUFvQjtBQUNyQjs7QUFFQSxNQUFLLElBQUwsRUFBa0Q7QUFFakQ7QUFDQUMscUNBQVEsQ0FBRSwyQ0FBRixDQUFGLG9DQUFnQkQsT0FBaEI7QUFBQTtBQUFBO0FBQUEsb0dBQU47QUFDQSxHQUpELE1BSU8sRUFJTjtBQUNELENBWkQsRUFZSyxVQUFVRSxDQUFWLEVBQWM7QUFDbkI7O0FBRUFBLEdBQUMsQ0FBQ0MsRUFBRixHQUFPRCxDQUFDLENBQUNDLEVBQUYsSUFBUSxFQUFmO0FBRUEsU0FBT0QsQ0FBQyxDQUFDQyxFQUFGLENBQUtpQyxPQUFMLEdBQWUsUUFBdEI7QUFFQyxDQW5CRCxFOzs7Ozs7Ozs7OztBQ0FBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBRUEsQ0FBRSxVQUFVcEMsT0FBVixFQUFvQjtBQUNyQjs7QUFFQSxNQUFLLElBQUwsRUFBa0Q7QUFFakQ7QUFDQUMscUNBQVEsQ0FBRSwyQ0FBRixFQUFZLDhFQUFaLENBQUYsb0NBQTZCRCxPQUE3QjtBQUFBO0FBQUE7QUFBQSxvR0FBTjtBQUNBLEdBSkQsTUFJTyxFQUlOO0FBQ0QsQ0FaRCxFQVlLLFVBQVVFLENBQVYsRUFBYztBQUNuQjs7QUFFQSxNQUFJbUMsVUFBVSxHQUFHLENBQWpCO0FBQ0EsTUFBSUMsb0JBQW9CLEdBQUdDLEtBQUssQ0FBQ0MsU0FBTixDQUFnQkMsY0FBM0M7QUFDQSxNQUFJQyxXQUFXLEdBQUdILEtBQUssQ0FBQ0MsU0FBTixDQUFnQkcsS0FBbEM7O0FBRUF6QyxHQUFDLENBQUMwQyxTQUFGLEdBQWdCLFVBQVVDLElBQVYsRUFBaUI7QUFDaEMsV0FBTyxVQUFVQyxLQUFWLEVBQWtCO0FBQ3hCLFVBQUlDLE1BQUosRUFBWUMsSUFBWixFQUFrQkMsQ0FBbEI7O0FBQ0EsV0FBTUEsQ0FBQyxHQUFHLENBQVYsRUFBYSxDQUFFRCxJQUFJLEdBQUdGLEtBQUssQ0FBRUcsQ0FBRixDQUFkLEtBQXlCLElBQXRDLEVBQTRDQSxDQUFDLEVBQTdDLEVBQWtEO0FBRWpEO0FBQ0FGLGNBQU0sR0FBRzdDLENBQUMsQ0FBQ2dELEtBQUYsQ0FBU0YsSUFBVCxFQUFlLFFBQWYsQ0FBVDs7QUFDQSxZQUFLRCxNQUFNLElBQUlBLE1BQU0sQ0FBQ0ksTUFBdEIsRUFBK0I7QUFDOUJqRCxXQUFDLENBQUU4QyxJQUFGLENBQUQsQ0FBVUksY0FBVixDQUEwQixRQUExQjtBQUNBO0FBQ0Q7O0FBQ0RQLFVBQUksQ0FBRUMsS0FBRixDQUFKO0FBQ0EsS0FYRDtBQVlBLEdBYmEsQ0FhVDVDLENBQUMsQ0FBQzBDLFNBYk8sQ0FBZDs7QUFlQTFDLEdBQUMsQ0FBQ21ELE1BQUYsR0FBVyxVQUFVQyxJQUFWLEVBQWdCQyxJQUFoQixFQUFzQmYsU0FBdEIsRUFBa0M7QUFDNUMsUUFBSWdCLG1CQUFKLEVBQXlCQyxXQUF6QixFQUFzQ0MsYUFBdEMsQ0FENEMsQ0FHNUM7QUFDQTs7QUFDQSxRQUFJQyxnQkFBZ0IsR0FBRyxFQUF2QjtBQUVBLFFBQUlDLFNBQVMsR0FBR04sSUFBSSxDQUFDTyxLQUFMLENBQVksR0FBWixFQUFtQixDQUFuQixDQUFoQjtBQUNBUCxRQUFJLEdBQUdBLElBQUksQ0FBQ08sS0FBTCxDQUFZLEdBQVosRUFBbUIsQ0FBbkIsQ0FBUDtBQUNBLFFBQUlDLFFBQVEsR0FBR0YsU0FBUyxHQUFHLEdBQVosR0FBa0JOLElBQWpDOztBQUVBLFFBQUssQ0FBQ2QsU0FBTixFQUFrQjtBQUNqQkEsZUFBUyxHQUFHZSxJQUFaO0FBQ0FBLFVBQUksR0FBR3JELENBQUMsQ0FBQzZELE1BQVQ7QUFDQTs7QUFFRCxRQUFLeEIsS0FBSyxDQUFDeUIsT0FBTixDQUFleEIsU0FBZixDQUFMLEVBQWtDO0FBQ2pDQSxlQUFTLEdBQUd0QyxDQUFDLENBQUMwQixNQUFGLENBQVNxQyxLQUFULENBQWdCLElBQWhCLEVBQXNCLENBQUUsRUFBRixFQUFPQyxNQUFQLENBQWUxQixTQUFmLENBQXRCLENBQVo7QUFDQSxLQWxCMkMsQ0FvQjVDOzs7QUFDQXRDLEtBQUMsQ0FBQ2lFLElBQUYsQ0FBT0MsT0FBUCxDQUFnQk4sUUFBUSxDQUFDTyxXQUFULEVBQWhCLElBQTJDLFVBQVVyQixJQUFWLEVBQWlCO0FBQzNELGFBQU8sQ0FBQyxDQUFDOUMsQ0FBQyxDQUFDb0UsSUFBRixDQUFRdEIsSUFBUixFQUFjYyxRQUFkLENBQVQ7QUFDQSxLQUZEOztBQUlBNUQsS0FBQyxDQUFFMEQsU0FBRixDQUFELEdBQWlCMUQsQ0FBQyxDQUFFMEQsU0FBRixDQUFELElBQWtCLEVBQW5DO0FBQ0FKLHVCQUFtQixHQUFHdEQsQ0FBQyxDQUFFMEQsU0FBRixDQUFELENBQWdCTixJQUFoQixDQUF0Qjs7QUFDQUcsZUFBVyxHQUFHdkQsQ0FBQyxDQUFFMEQsU0FBRixDQUFELENBQWdCTixJQUFoQixJQUF5QixVQUFVaUIsT0FBVixFQUFtQkMsT0FBbkIsRUFBNkI7QUFFbkU7QUFDQSxVQUFLLENBQUMsS0FBS0MsYUFBWCxFQUEyQjtBQUMxQixlQUFPLElBQUloQixXQUFKLENBQWlCYyxPQUFqQixFQUEwQkMsT0FBMUIsQ0FBUDtBQUNBLE9BTGtFLENBT25FO0FBQ0E7OztBQUNBLFVBQUtFLFNBQVMsQ0FBQ0MsTUFBZixFQUF3QjtBQUN2QixhQUFLRixhQUFMLENBQW9CRixPQUFwQixFQUE2QkMsT0FBN0I7QUFDQTtBQUNELEtBWkQsQ0EzQjRDLENBeUM1Qzs7O0FBQ0F0RSxLQUFDLENBQUMwQixNQUFGLENBQVU2QixXQUFWLEVBQXVCRCxtQkFBdkIsRUFBNEM7QUFDM0NwQixhQUFPLEVBQUVJLFNBQVMsQ0FBQ0osT0FEd0I7QUFHM0M7QUFDQTtBQUNBd0MsWUFBTSxFQUFFMUUsQ0FBQyxDQUFDMEIsTUFBRixDQUFVLEVBQVYsRUFBY1ksU0FBZCxDQUxtQztBQU8zQztBQUNBO0FBQ0FxQyx3QkFBa0IsRUFBRTtBQVR1QixLQUE1QztBQVlBbkIsaUJBQWEsR0FBRyxJQUFJSCxJQUFKLEVBQWhCLENBdEQ0QyxDQXdENUM7QUFDQTtBQUNBOztBQUNBRyxpQkFBYSxDQUFDYSxPQUFkLEdBQXdCckUsQ0FBQyxDQUFDbUQsTUFBRixDQUFTekIsTUFBVCxDQUFpQixFQUFqQixFQUFxQjhCLGFBQWEsQ0FBQ2EsT0FBbkMsQ0FBeEI7QUFDQXJFLEtBQUMsQ0FBQzZCLElBQUYsQ0FBUVMsU0FBUixFQUFtQixVQUFVc0MsSUFBVixFQUFnQkMsS0FBaEIsRUFBd0I7QUFDMUMsVUFBSyxPQUFPQSxLQUFQLEtBQWlCLFVBQXRCLEVBQW1DO0FBQ2xDcEIsd0JBQWdCLENBQUVtQixJQUFGLENBQWhCLEdBQTJCQyxLQUEzQjtBQUNBO0FBQ0E7O0FBQ0RwQixzQkFBZ0IsQ0FBRW1CLElBQUYsQ0FBaEIsR0FBNkIsWUFBVztBQUN2QyxpQkFBU0UsTUFBVCxHQUFrQjtBQUNqQixpQkFBT3pCLElBQUksQ0FBQ2YsU0FBTCxDQUFnQnNDLElBQWhCLEVBQXVCYixLQUF2QixDQUE4QixJQUE5QixFQUFvQ1MsU0FBcEMsQ0FBUDtBQUNBOztBQUVELGlCQUFTTyxXQUFULENBQXNCQyxJQUF0QixFQUE2QjtBQUM1QixpQkFBTzNCLElBQUksQ0FBQ2YsU0FBTCxDQUFnQnNDLElBQWhCLEVBQXVCYixLQUF2QixDQUE4QixJQUE5QixFQUFvQ2lCLElBQXBDLENBQVA7QUFDQTs7QUFFRCxlQUFPLFlBQVc7QUFDakIsY0FBSUMsT0FBTyxHQUFHLEtBQUtILE1BQW5CO0FBQ0EsY0FBSUksWUFBWSxHQUFHLEtBQUtILFdBQXhCO0FBQ0EsY0FBSUksV0FBSjtBQUVBLGVBQUtMLE1BQUwsR0FBY0EsTUFBZDtBQUNBLGVBQUtDLFdBQUwsR0FBbUJBLFdBQW5CO0FBRUFJLHFCQUFXLEdBQUdOLEtBQUssQ0FBQ2QsS0FBTixDQUFhLElBQWIsRUFBbUJTLFNBQW5CLENBQWQ7QUFFQSxlQUFLTSxNQUFMLEdBQWNHLE9BQWQ7QUFDQSxlQUFLRixXQUFMLEdBQW1CRyxZQUFuQjtBQUVBLGlCQUFPQyxXQUFQO0FBQ0EsU0FkRDtBQWVBLE9BeEIwQixFQUEzQjtBQXlCQSxLQTlCRDtBQStCQTVCLGVBQVcsQ0FBQ2pCLFNBQVosR0FBd0J0QyxDQUFDLENBQUNtRCxNQUFGLENBQVN6QixNQUFULENBQWlCOEIsYUFBakIsRUFBZ0M7QUFFdkQ7QUFDQTtBQUNBO0FBQ0E0Qix1QkFBaUIsRUFBRTlCLG1CQUFtQixHQUFLRSxhQUFhLENBQUM0QixpQkFBZCxJQUFtQ2hDLElBQXhDLEdBQWlEQTtBQUxoQyxLQUFoQyxFQU1yQkssZ0JBTnFCLEVBTUg7QUFDcEJGLGlCQUFXLEVBQUVBLFdBRE87QUFFcEJHLGVBQVMsRUFBRUEsU0FGUztBQUdwQjJCLGdCQUFVLEVBQUVqQyxJQUhRO0FBSXBCa0Msb0JBQWMsRUFBRTFCO0FBSkksS0FORyxDQUF4QixDQTNGNEMsQ0F3RzVDO0FBQ0E7QUFDQTtBQUNBOztBQUNBLFFBQUtOLG1CQUFMLEVBQTJCO0FBQzFCdEQsT0FBQyxDQUFDNkIsSUFBRixDQUFReUIsbUJBQW1CLENBQUNxQixrQkFBNUIsRUFBZ0QsVUFBVTVCLENBQVYsRUFBYXdDLEtBQWIsRUFBcUI7QUFDcEUsWUFBSUMsY0FBYyxHQUFHRCxLQUFLLENBQUNqRCxTQUEzQixDQURvRSxDQUdwRTtBQUNBOztBQUNBdEMsU0FBQyxDQUFDbUQsTUFBRixDQUFVcUMsY0FBYyxDQUFDOUIsU0FBZixHQUEyQixHQUEzQixHQUFpQzhCLGNBQWMsQ0FBQ0gsVUFBMUQsRUFBc0U5QixXQUF0RSxFQUNDZ0MsS0FBSyxDQUFDYixNQURQO0FBRUEsT0FQRCxFQUQwQixDQVUxQjtBQUNBOztBQUNBLGFBQU9wQixtQkFBbUIsQ0FBQ3FCLGtCQUEzQjtBQUNBLEtBYkQsTUFhTztBQUNOdEIsVUFBSSxDQUFDc0Isa0JBQUwsQ0FBd0JjLElBQXhCLENBQThCbEMsV0FBOUI7QUFDQTs7QUFFRHZELEtBQUMsQ0FBQ21ELE1BQUYsQ0FBU3VDLE1BQVQsQ0FBaUJ0QyxJQUFqQixFQUF1QkcsV0FBdkI7QUFFQSxXQUFPQSxXQUFQO0FBQ0EsR0FoSUQ7O0FBa0lBdkQsR0FBQyxDQUFDbUQsTUFBRixDQUFTekIsTUFBVCxHQUFrQixVQUFVaUUsTUFBVixFQUFtQjtBQUNwQyxRQUFJQyxLQUFLLEdBQUdwRCxXQUFXLENBQUNxRCxJQUFaLENBQWtCckIsU0FBbEIsRUFBNkIsQ0FBN0IsQ0FBWjtBQUNBLFFBQUlzQixVQUFVLEdBQUcsQ0FBakI7QUFDQSxRQUFJQyxXQUFXLEdBQUdILEtBQUssQ0FBQ25CLE1BQXhCO0FBQ0EsUUFBSXVCLEdBQUo7QUFDQSxRQUFJbkIsS0FBSjs7QUFFQSxXQUFRaUIsVUFBVSxHQUFHQyxXQUFyQixFQUFrQ0QsVUFBVSxFQUE1QyxFQUFpRDtBQUNoRCxXQUFNRSxHQUFOLElBQWFKLEtBQUssQ0FBRUUsVUFBRixDQUFsQixFQUFtQztBQUNsQ2pCLGFBQUssR0FBR2UsS0FBSyxDQUFFRSxVQUFGLENBQUwsQ0FBcUJFLEdBQXJCLENBQVI7O0FBQ0EsWUFBSzVELG9CQUFvQixDQUFDeUQsSUFBckIsQ0FBMkJELEtBQUssQ0FBRUUsVUFBRixDQUFoQyxFQUFnREUsR0FBaEQsS0FBeURuQixLQUFLLEtBQUtvQixTQUF4RSxFQUFvRjtBQUVuRjtBQUNBLGNBQUtqRyxDQUFDLENBQUNrRyxhQUFGLENBQWlCckIsS0FBakIsQ0FBTCxFQUFnQztBQUMvQmMsa0JBQU0sQ0FBRUssR0FBRixDQUFOLEdBQWdCaEcsQ0FBQyxDQUFDa0csYUFBRixDQUFpQlAsTUFBTSxDQUFFSyxHQUFGLENBQXZCLElBQ2ZoRyxDQUFDLENBQUNtRCxNQUFGLENBQVN6QixNQUFULENBQWlCLEVBQWpCLEVBQXFCaUUsTUFBTSxDQUFFSyxHQUFGLENBQTNCLEVBQW9DbkIsS0FBcEMsQ0FEZSxHQUdmO0FBQ0E3RSxhQUFDLENBQUNtRCxNQUFGLENBQVN6QixNQUFULENBQWlCLEVBQWpCLEVBQXFCbUQsS0FBckIsQ0FKRCxDQUQrQixDQU9oQztBQUNDLFdBUkQsTUFRTztBQUNOYyxrQkFBTSxDQUFFSyxHQUFGLENBQU4sR0FBZ0JuQixLQUFoQjtBQUNBO0FBQ0Q7QUFDRDtBQUNEOztBQUNELFdBQU9jLE1BQVA7QUFDQSxHQTVCRDs7QUE4QkEzRixHQUFDLENBQUNtRCxNQUFGLENBQVN1QyxNQUFULEdBQWtCLFVBQVV0QyxJQUFWLEVBQWdCK0MsTUFBaEIsRUFBeUI7QUFDMUMsUUFBSXZDLFFBQVEsR0FBR3VDLE1BQU0sQ0FBQzdELFNBQVAsQ0FBaUJnRCxjQUFqQixJQUFtQ2xDLElBQWxEOztBQUNBcEQsS0FBQyxDQUFDeUIsRUFBRixDQUFNMkIsSUFBTixJQUFlLFVBQVVpQixPQUFWLEVBQW9CO0FBQ2xDLFVBQUkrQixZQUFZLEdBQUcsT0FBTy9CLE9BQVAsS0FBbUIsUUFBdEM7QUFDQSxVQUFJVyxJQUFJLEdBQUd4QyxXQUFXLENBQUNxRCxJQUFaLENBQWtCckIsU0FBbEIsRUFBNkIsQ0FBN0IsQ0FBWDtBQUNBLFVBQUlXLFdBQVcsR0FBRyxJQUFsQjs7QUFFQSxVQUFLaUIsWUFBTCxFQUFvQjtBQUVuQjtBQUNBO0FBQ0EsWUFBSyxDQUFDLEtBQUszQixNQUFOLElBQWdCSixPQUFPLEtBQUssVUFBakMsRUFBOEM7QUFDN0NjLHFCQUFXLEdBQUdjLFNBQWQ7QUFDQSxTQUZELE1BRU87QUFDTixlQUFLcEUsSUFBTCxDQUFXLFlBQVc7QUFDckIsZ0JBQUl3RSxXQUFKO0FBQ0EsZ0JBQUlDLFFBQVEsR0FBR3RHLENBQUMsQ0FBQ29FLElBQUYsQ0FBUSxJQUFSLEVBQWNSLFFBQWQsQ0FBZjs7QUFFQSxnQkFBS1MsT0FBTyxLQUFLLFVBQWpCLEVBQThCO0FBQzdCYyx5QkFBVyxHQUFHbUIsUUFBZDtBQUNBLHFCQUFPLEtBQVA7QUFDQTs7QUFFRCxnQkFBSyxDQUFDQSxRQUFOLEVBQWlCO0FBQ2hCLHFCQUFPdEcsQ0FBQyxDQUFDc0IsS0FBRixDQUFTLDRCQUE0QjhCLElBQTVCLEdBQ2YsNEJBRGUsR0FFZiw0QkFGZSxHQUVnQmlCLE9BRmhCLEdBRTBCLEdBRm5DLENBQVA7QUFHQTs7QUFFRCxnQkFBSyxPQUFPaUMsUUFBUSxDQUFFakMsT0FBRixDQUFmLEtBQStCLFVBQS9CLElBQ0pBLE9BQU8sQ0FBQ2tDLE1BQVIsQ0FBZ0IsQ0FBaEIsTUFBd0IsR0FEekIsRUFDK0I7QUFDOUIscUJBQU92RyxDQUFDLENBQUNzQixLQUFGLENBQVMscUJBQXFCK0MsT0FBckIsR0FBK0IsUUFBL0IsR0FBMENqQixJQUExQyxHQUNmLGtCQURNLENBQVA7QUFFQTs7QUFFRGlELHVCQUFXLEdBQUdDLFFBQVEsQ0FBRWpDLE9BQUYsQ0FBUixDQUFvQk4sS0FBcEIsQ0FBMkJ1QyxRQUEzQixFQUFxQ3RCLElBQXJDLENBQWQ7O0FBRUEsZ0JBQUtxQixXQUFXLEtBQUtDLFFBQWhCLElBQTRCRCxXQUFXLEtBQUtKLFNBQWpELEVBQTZEO0FBQzVEZCx5QkFBVyxHQUFHa0IsV0FBVyxJQUFJQSxXQUFXLENBQUNHLE1BQTNCLEdBQ2JyQixXQUFXLENBQUNzQixTQUFaLENBQXVCSixXQUFXLENBQUNLLEdBQVosRUFBdkIsQ0FEYSxHQUViTCxXQUZEO0FBR0EscUJBQU8sS0FBUDtBQUNBO0FBQ0QsV0E3QkQ7QUE4QkE7QUFDRCxPQXRDRCxNQXNDTztBQUVOO0FBQ0EsWUFBS3JCLElBQUksQ0FBQ1AsTUFBVixFQUFtQjtBQUNsQkosaUJBQU8sR0FBR3JFLENBQUMsQ0FBQ21ELE1BQUYsQ0FBU3pCLE1BQVQsQ0FBZ0JxQyxLQUFoQixDQUF1QixJQUF2QixFQUE2QixDQUFFTSxPQUFGLEVBQVlMLE1BQVosQ0FBb0JnQixJQUFwQixDQUE3QixDQUFWO0FBQ0E7O0FBRUQsYUFBS25ELElBQUwsQ0FBVyxZQUFXO0FBQ3JCLGNBQUl5RSxRQUFRLEdBQUd0RyxDQUFDLENBQUNvRSxJQUFGLENBQVEsSUFBUixFQUFjUixRQUFkLENBQWY7O0FBQ0EsY0FBSzBDLFFBQUwsRUFBZ0I7QUFDZkEsb0JBQVEsQ0FBQ0ssTUFBVCxDQUFpQnRDLE9BQU8sSUFBSSxFQUE1Qjs7QUFDQSxnQkFBS2lDLFFBQVEsQ0FBQ00sS0FBZCxFQUFzQjtBQUNyQk4sc0JBQVEsQ0FBQ00sS0FBVDtBQUNBO0FBQ0QsV0FMRCxNQUtPO0FBQ041RyxhQUFDLENBQUNvRSxJQUFGLENBQVEsSUFBUixFQUFjUixRQUFkLEVBQXdCLElBQUl1QyxNQUFKLENBQVk5QixPQUFaLEVBQXFCLElBQXJCLENBQXhCO0FBQ0E7QUFDRCxTQVZEO0FBV0E7O0FBRUQsYUFBT2MsV0FBUDtBQUNBLEtBaEVEO0FBaUVBLEdBbkVEOztBQXFFQW5GLEdBQUMsQ0FBQzZELE1BQUYsR0FBVyxZQUFtQyxDQUFFLENBQWhEOztBQUNBN0QsR0FBQyxDQUFDNkQsTUFBRixDQUFTYyxrQkFBVCxHQUE4QixFQUE5QjtBQUVBM0UsR0FBQyxDQUFDNkQsTUFBRixDQUFTdkIsU0FBVCxHQUFxQjtBQUNwQitDLGNBQVUsRUFBRSxRQURRO0FBRXBCRCxxQkFBaUIsRUFBRSxFQUZDO0FBR3BCeUIsa0JBQWMsRUFBRSxPQUhJO0FBS3BCeEMsV0FBTyxFQUFFO0FBQ1J5QyxhQUFPLEVBQUUsRUFERDtBQUVSQyxjQUFRLEVBQUUsS0FGRjtBQUlSO0FBQ0FDLFlBQU0sRUFBRTtBQUxBLEtBTFc7QUFhcEJ6QyxpQkFBYSxFQUFFLFVBQVVGLE9BQVYsRUFBbUJDLE9BQW5CLEVBQTZCO0FBQzNDQSxhQUFPLEdBQUd0RSxDQUFDLENBQUVzRSxPQUFPLElBQUksS0FBS3VDLGNBQWhCLElBQWtDLElBQXBDLENBQUQsQ0FBNkMsQ0FBN0MsQ0FBVjtBQUNBLFdBQUt2QyxPQUFMLEdBQWV0RSxDQUFDLENBQUVzRSxPQUFGLENBQWhCO0FBQ0EsV0FBSzFDLElBQUwsR0FBWU8sVUFBVSxFQUF0QjtBQUNBLFdBQUs4RSxjQUFMLEdBQXNCLE1BQU0sS0FBSzVCLFVBQVgsR0FBd0IsS0FBS3pELElBQW5EO0FBRUEsV0FBS3NGLFFBQUwsR0FBZ0JsSCxDQUFDLEVBQWpCO0FBQ0EsV0FBS21ILFNBQUwsR0FBaUJuSCxDQUFDLEVBQWxCO0FBQ0EsV0FBS29ILFNBQUwsR0FBaUJwSCxDQUFDLEVBQWxCO0FBQ0EsV0FBS3FILG9CQUFMLEdBQTRCLEVBQTVCOztBQUVBLFVBQUsvQyxPQUFPLEtBQUssSUFBakIsRUFBd0I7QUFDdkJ0RSxTQUFDLENBQUNvRSxJQUFGLENBQVFFLE9BQVIsRUFBaUIsS0FBS2dCLGNBQXRCLEVBQXNDLElBQXRDOztBQUNBLGFBQUtnQyxHQUFMLENBQVUsSUFBVixFQUFnQixLQUFLaEQsT0FBckIsRUFBOEI7QUFDN0JyQixnQkFBTSxFQUFFLFVBQVVzRSxLQUFWLEVBQWtCO0FBQ3pCLGdCQUFLQSxLQUFLLENBQUM1QixNQUFOLEtBQWlCckIsT0FBdEIsRUFBZ0M7QUFDL0IsbUJBQUtrRCxPQUFMO0FBQ0E7QUFDRDtBQUw0QixTQUE5Qjs7QUFPQSxhQUFLcEcsUUFBTCxHQUFnQnBCLENBQUMsQ0FBRXNFLE9BQU8sQ0FBQ21ELEtBQVIsR0FFbEI7QUFDQW5ELGVBQU8sQ0FBQ29ELGFBSFUsR0FLbEI7QUFDQXBELGVBQU8sQ0FBQ2xELFFBQVIsSUFBb0JrRCxPQU5KLENBQWpCO0FBT0EsYUFBS3FELE1BQUwsR0FBYzNILENBQUMsQ0FBRSxLQUFLb0IsUUFBTCxDQUFlLENBQWYsRUFBbUJ3RyxXQUFuQixJQUFrQyxLQUFLeEcsUUFBTCxDQUFlLENBQWYsRUFBbUJ5RyxZQUF2RCxDQUFmO0FBQ0E7O0FBRUQsV0FBS3hELE9BQUwsR0FBZXJFLENBQUMsQ0FBQ21ELE1BQUYsQ0FBU3pCLE1BQVQsQ0FBaUIsRUFBakIsRUFDZCxLQUFLMkMsT0FEUyxFQUVkLEtBQUt5RCxpQkFBTCxFQUZjLEVBR2R6RCxPQUhjLENBQWY7O0FBS0EsV0FBSzBELE9BQUw7O0FBRUEsVUFBSyxLQUFLMUQsT0FBTCxDQUFhMEMsUUFBbEIsRUFBNkI7QUFDNUIsYUFBS2lCLGtCQUFMLENBQXlCLEtBQUszRCxPQUFMLENBQWEwQyxRQUF0QztBQUNBOztBQUVELFdBQUtrQixRQUFMLENBQWUsUUFBZixFQUF5QixJQUF6QixFQUErQixLQUFLQyxtQkFBTCxFQUEvQjs7QUFDQSxXQUFLdEIsS0FBTDtBQUNBLEtBeERtQjtBQTBEcEJrQixxQkFBaUIsRUFBRSxZQUFXO0FBQzdCLGFBQU8sRUFBUDtBQUNBLEtBNURtQjtBQThEcEJJLHVCQUFtQixFQUFFbEksQ0FBQyxDQUFDbUksSUE5REg7QUFnRXBCSixXQUFPLEVBQUUvSCxDQUFDLENBQUNtSSxJQWhFUztBQWtFcEJ2QixTQUFLLEVBQUU1RyxDQUFDLENBQUNtSSxJQWxFVztBQW9FcEJYLFdBQU8sRUFBRSxZQUFXO0FBQ25CLFVBQUlZLElBQUksR0FBRyxJQUFYOztBQUVBLFdBQUtDLFFBQUw7O0FBQ0FySSxPQUFDLENBQUM2QixJQUFGLENBQVEsS0FBS3dGLG9CQUFiLEVBQW1DLFVBQVVyQixHQUFWLEVBQWVuQixLQUFmLEVBQXVCO0FBQ3pEdUQsWUFBSSxDQUFDRSxZQUFMLENBQW1CekQsS0FBbkIsRUFBMEJtQixHQUExQjtBQUNBLE9BRkQsRUFKbUIsQ0FRbkI7QUFDQTs7QUFDQSxXQUFLMUIsT0FBTCxDQUNFaUUsR0FERixDQUNPLEtBQUt0QixjQURaLEVBRUV1QixVQUZGLENBRWMsS0FBS2xELGNBRm5CO0FBR0EsV0FBS25DLE1BQUwsR0FDRW9GLEdBREYsQ0FDTyxLQUFLdEIsY0FEWixFQUVFaEYsVUFGRixDQUVjLGVBRmQsRUFibUIsQ0FpQm5COztBQUNBLFdBQUtpRixRQUFMLENBQWNxQixHQUFkLENBQW1CLEtBQUt0QixjQUF4QjtBQUNBLEtBdkZtQjtBQXlGcEJvQixZQUFRLEVBQUVySSxDQUFDLENBQUNtSSxJQXpGUTtBQTJGcEJoRixVQUFNLEVBQUUsWUFBVztBQUNsQixhQUFPLEtBQUttQixPQUFaO0FBQ0EsS0E3Rm1CO0FBK0ZwQnFDLFVBQU0sRUFBRSxVQUFVWCxHQUFWLEVBQWVuQixLQUFmLEVBQXVCO0FBQzlCLFVBQUlSLE9BQU8sR0FBRzJCLEdBQWQ7QUFDQSxVQUFJeUMsS0FBSjtBQUNBLFVBQUlDLFNBQUo7QUFDQSxVQUFJM0YsQ0FBSjs7QUFFQSxVQUFLeUIsU0FBUyxDQUFDQyxNQUFWLEtBQXFCLENBQTFCLEVBQThCO0FBRTdCO0FBQ0EsZUFBT3pFLENBQUMsQ0FBQ21ELE1BQUYsQ0FBU3pCLE1BQVQsQ0FBaUIsRUFBakIsRUFBcUIsS0FBSzJDLE9BQTFCLENBQVA7QUFDQTs7QUFFRCxVQUFLLE9BQU8yQixHQUFQLEtBQWUsUUFBcEIsRUFBK0I7QUFFOUI7QUFDQTNCLGVBQU8sR0FBRyxFQUFWO0FBQ0FvRSxhQUFLLEdBQUd6QyxHQUFHLENBQUNyQyxLQUFKLENBQVcsR0FBWCxDQUFSO0FBQ0FxQyxXQUFHLEdBQUd5QyxLQUFLLENBQUNFLEtBQU4sRUFBTjs7QUFDQSxZQUFLRixLQUFLLENBQUNoRSxNQUFYLEVBQW9CO0FBQ25CaUUsbUJBQVMsR0FBR3JFLE9BQU8sQ0FBRTJCLEdBQUYsQ0FBUCxHQUFpQmhHLENBQUMsQ0FBQ21ELE1BQUYsQ0FBU3pCLE1BQVQsQ0FBaUIsRUFBakIsRUFBcUIsS0FBSzJDLE9BQUwsQ0FBYzJCLEdBQWQsQ0FBckIsQ0FBN0I7O0FBQ0EsZUFBTWpELENBQUMsR0FBRyxDQUFWLEVBQWFBLENBQUMsR0FBRzBGLEtBQUssQ0FBQ2hFLE1BQU4sR0FBZSxDQUFoQyxFQUFtQzFCLENBQUMsRUFBcEMsRUFBeUM7QUFDeEMyRixxQkFBUyxDQUFFRCxLQUFLLENBQUUxRixDQUFGLENBQVAsQ0FBVCxHQUEwQjJGLFNBQVMsQ0FBRUQsS0FBSyxDQUFFMUYsQ0FBRixDQUFQLENBQVQsSUFBMkIsRUFBckQ7QUFDQTJGLHFCQUFTLEdBQUdBLFNBQVMsQ0FBRUQsS0FBSyxDQUFFMUYsQ0FBRixDQUFQLENBQXJCO0FBQ0E7O0FBQ0RpRCxhQUFHLEdBQUd5QyxLQUFLLENBQUNHLEdBQU4sRUFBTjs7QUFDQSxjQUFLcEUsU0FBUyxDQUFDQyxNQUFWLEtBQXFCLENBQTFCLEVBQThCO0FBQzdCLG1CQUFPaUUsU0FBUyxDQUFFMUMsR0FBRixDQUFULEtBQXFCQyxTQUFyQixHQUFpQyxJQUFqQyxHQUF3Q3lDLFNBQVMsQ0FBRTFDLEdBQUYsQ0FBeEQ7QUFDQTs7QUFDRDBDLG1CQUFTLENBQUUxQyxHQUFGLENBQVQsR0FBbUJuQixLQUFuQjtBQUNBLFNBWEQsTUFXTztBQUNOLGNBQUtMLFNBQVMsQ0FBQ0MsTUFBVixLQUFxQixDQUExQixFQUE4QjtBQUM3QixtQkFBTyxLQUFLSixPQUFMLENBQWMyQixHQUFkLE1BQXdCQyxTQUF4QixHQUFvQyxJQUFwQyxHQUEyQyxLQUFLNUIsT0FBTCxDQUFjMkIsR0FBZCxDQUFsRDtBQUNBOztBQUNEM0IsaUJBQU8sQ0FBRTJCLEdBQUYsQ0FBUCxHQUFpQm5CLEtBQWpCO0FBQ0E7QUFDRDs7QUFFRCxXQUFLZ0UsV0FBTCxDQUFrQnhFLE9BQWxCOztBQUVBLGFBQU8sSUFBUDtBQUNBLEtBdkltQjtBQXlJcEJ3RSxlQUFXLEVBQUUsVUFBVXhFLE9BQVYsRUFBb0I7QUFDaEMsVUFBSTJCLEdBQUo7O0FBRUEsV0FBTUEsR0FBTixJQUFhM0IsT0FBYixFQUF1QjtBQUN0QixhQUFLeUUsVUFBTCxDQUFpQjlDLEdBQWpCLEVBQXNCM0IsT0FBTyxDQUFFMkIsR0FBRixDQUE3QjtBQUNBOztBQUVELGFBQU8sSUFBUDtBQUNBLEtBakptQjtBQW1KcEI4QyxjQUFVLEVBQUUsVUFBVTlDLEdBQVYsRUFBZW5CLEtBQWYsRUFBdUI7QUFDbEMsVUFBS21CLEdBQUcsS0FBSyxTQUFiLEVBQXlCO0FBQ3hCLGFBQUsrQyxpQkFBTCxDQUF3QmxFLEtBQXhCO0FBQ0E7O0FBRUQsV0FBS1IsT0FBTCxDQUFjMkIsR0FBZCxJQUFzQm5CLEtBQXRCOztBQUVBLFVBQUttQixHQUFHLEtBQUssVUFBYixFQUEwQjtBQUN6QixhQUFLZ0Msa0JBQUwsQ0FBeUJuRCxLQUF6QjtBQUNBOztBQUVELGFBQU8sSUFBUDtBQUNBLEtBL0ptQjtBQWlLcEJrRSxxQkFBaUIsRUFBRSxVQUFVbEUsS0FBVixFQUFrQjtBQUNwQyxVQUFJbUUsUUFBSixFQUFjQyxRQUFkLEVBQXdCQyxlQUF4Qjs7QUFFQSxXQUFNRixRQUFOLElBQWtCbkUsS0FBbEIsRUFBMEI7QUFDekJxRSx1QkFBZSxHQUFHLEtBQUs3QixvQkFBTCxDQUEyQjJCLFFBQTNCLENBQWxCOztBQUNBLFlBQUtuRSxLQUFLLENBQUVtRSxRQUFGLENBQUwsS0FBc0IsS0FBSzNFLE9BQUwsQ0FBYXlDLE9BQWIsQ0FBc0JrQyxRQUF0QixDQUF0QixJQUNILENBQUNFLGVBREUsSUFFSCxDQUFDQSxlQUFlLENBQUN6RSxNQUZuQixFQUU0QjtBQUMzQjtBQUNBLFNBTndCLENBUXpCO0FBQ0E7QUFDQTtBQUNBOzs7QUFDQXdFLGdCQUFRLEdBQUdqSixDQUFDLENBQUVrSixlQUFlLENBQUN4QyxHQUFoQixFQUFGLENBQVo7O0FBQ0EsYUFBSzRCLFlBQUwsQ0FBbUJZLGVBQW5CLEVBQW9DRixRQUFwQyxFQWJ5QixDQWV6QjtBQUNBO0FBQ0E7QUFDQTs7O0FBQ0FDLGdCQUFRLENBQUNFLFFBQVQsQ0FBbUIsS0FBS0MsUUFBTCxDQUFlO0FBQ2pDOUUsaUJBQU8sRUFBRTJFLFFBRHdCO0FBRWpDSSxjQUFJLEVBQUVMLFFBRjJCO0FBR2pDbEMsaUJBQU8sRUFBRWpDLEtBSHdCO0FBSWpDeUUsYUFBRyxFQUFFO0FBSjRCLFNBQWYsQ0FBbkI7QUFNQTtBQUNELEtBOUxtQjtBQWdNcEJ0QixzQkFBa0IsRUFBRSxVQUFVbkQsS0FBVixFQUFrQjtBQUNyQyxXQUFLMEUsWUFBTCxDQUFtQixLQUFLcEcsTUFBTCxFQUFuQixFQUFrQyxLQUFLbUMsY0FBTCxHQUFzQixXQUF4RCxFQUFxRSxJQUFyRSxFQUEyRSxDQUFDLENBQUNULEtBQTdFLEVBRHFDLENBR3JDOzs7QUFDQSxVQUFLQSxLQUFMLEVBQWE7QUFDWixhQUFLeUQsWUFBTCxDQUFtQixLQUFLbkIsU0FBeEIsRUFBbUMsSUFBbkMsRUFBeUMsZ0JBQXpDOztBQUNBLGFBQUttQixZQUFMLENBQW1CLEtBQUtsQixTQUF4QixFQUFtQyxJQUFuQyxFQUF5QyxnQkFBekM7QUFDQTtBQUNELEtBeE1tQjtBQTBNcEJvQyxVQUFNLEVBQUUsWUFBVztBQUNsQixhQUFPLEtBQUtYLFdBQUwsQ0FBa0I7QUFBRTlCLGdCQUFRLEVBQUU7QUFBWixPQUFsQixDQUFQO0FBQ0EsS0E1TW1CO0FBOE1wQjBDLFdBQU8sRUFBRSxZQUFXO0FBQ25CLGFBQU8sS0FBS1osV0FBTCxDQUFrQjtBQUFFOUIsZ0JBQVEsRUFBRTtBQUFaLE9BQWxCLENBQVA7QUFDQSxLQWhObUI7QUFrTnBCcUMsWUFBUSxFQUFFLFVBQVUvRSxPQUFWLEVBQW9CO0FBQzdCLFVBQUlxRixJQUFJLEdBQUcsRUFBWDtBQUNBLFVBQUl0QixJQUFJLEdBQUcsSUFBWDtBQUVBL0QsYUFBTyxHQUFHckUsQ0FBQyxDQUFDMEIsTUFBRixDQUFVO0FBQ25CNEMsZUFBTyxFQUFFLEtBQUtBLE9BREs7QUFFbkJ3QyxlQUFPLEVBQUUsS0FBS3pDLE9BQUwsQ0FBYXlDLE9BQWIsSUFBd0I7QUFGZCxPQUFWLEVBR1B6QyxPQUhPLENBQVY7O0FBS0EsZUFBU3NGLGVBQVQsR0FBMkI7QUFDMUJ0RixlQUFPLENBQUNDLE9BQVIsQ0FBZ0J6QyxJQUFoQixDQUFzQixVQUFVK0gsQ0FBVixFQUFhdEYsT0FBYixFQUF1QjtBQUM1QyxjQUFJdUYsU0FBUyxHQUFHN0osQ0FBQyxDQUFDOEosR0FBRixDQUFPMUIsSUFBSSxDQUFDZixvQkFBWixFQUFrQyxVQUFVNEIsUUFBVixFQUFxQjtBQUN0RSxtQkFBT0EsUUFBUDtBQUNBLFdBRmUsRUFHZGMsSUFIYyxDQUdSLFVBQVVkLFFBQVYsRUFBcUI7QUFDM0IsbUJBQU9BLFFBQVEsQ0FBQ2UsRUFBVCxDQUFhMUYsT0FBYixDQUFQO0FBQ0EsV0FMYyxDQUFoQjs7QUFPQSxjQUFLLENBQUN1RixTQUFOLEVBQWtCO0FBQ2pCekIsZ0JBQUksQ0FBQ2QsR0FBTCxDQUFVdEgsQ0FBQyxDQUFFc0UsT0FBRixDQUFYLEVBQXdCO0FBQ3ZCckIsb0JBQU0sRUFBRTtBQURlLGFBQXhCO0FBR0E7QUFDRCxTQWJEO0FBY0E7O0FBRUQsZUFBU2dILGtCQUFULENBQTZCbkQsT0FBN0IsRUFBc0NvRCxXQUF0QyxFQUFvRDtBQUNuRCxZQUFJQyxPQUFKLEVBQWFwSCxDQUFiOztBQUNBLGFBQU1BLENBQUMsR0FBRyxDQUFWLEVBQWFBLENBQUMsR0FBRytELE9BQU8sQ0FBQ3JDLE1BQXpCLEVBQWlDMUIsQ0FBQyxFQUFsQyxFQUF1QztBQUN0Q29ILGlCQUFPLEdBQUcvQixJQUFJLENBQUNmLG9CQUFMLENBQTJCUCxPQUFPLENBQUUvRCxDQUFGLENBQWxDLEtBQTZDL0MsQ0FBQyxFQUF4RDs7QUFDQSxjQUFLcUUsT0FBTyxDQUFDaUYsR0FBYixFQUFtQjtBQUNsQkssMkJBQWU7QUFDZlEsbUJBQU8sR0FBR25LLENBQUMsQ0FBRUEsQ0FBQyxDQUFDb0ssVUFBRixDQUFjRCxPQUFPLENBQUN6RCxHQUFSLEdBQWMxQyxNQUFkLENBQXNCSyxPQUFPLENBQUNDLE9BQVIsQ0FBZ0JvQyxHQUFoQixFQUF0QixDQUFkLENBQUYsQ0FBWDtBQUNBLFdBSEQsTUFHTztBQUNOeUQsbUJBQU8sR0FBR25LLENBQUMsQ0FBRW1LLE9BQU8sQ0FBQ0UsR0FBUixDQUFhaEcsT0FBTyxDQUFDQyxPQUFyQixFQUErQm9DLEdBQS9CLEVBQUYsQ0FBWDtBQUNBOztBQUNEMEIsY0FBSSxDQUFDZixvQkFBTCxDQUEyQlAsT0FBTyxDQUFFL0QsQ0FBRixDQUFsQyxJQUE0Q29ILE9BQTVDO0FBQ0FULGNBQUksQ0FBQ2pFLElBQUwsQ0FBV3FCLE9BQU8sQ0FBRS9ELENBQUYsQ0FBbEI7O0FBQ0EsY0FBS21ILFdBQVcsSUFBSTdGLE9BQU8sQ0FBQ3lDLE9BQVIsQ0FBaUJBLE9BQU8sQ0FBRS9ELENBQUYsQ0FBeEIsQ0FBcEIsRUFBc0Q7QUFDckQyRyxnQkFBSSxDQUFDakUsSUFBTCxDQUFXcEIsT0FBTyxDQUFDeUMsT0FBUixDQUFpQkEsT0FBTyxDQUFFL0QsQ0FBRixDQUF4QixDQUFYO0FBQ0E7QUFDRDtBQUNEOztBQUVELFVBQUtzQixPQUFPLENBQUNnRixJQUFiLEVBQW9CO0FBQ25CWSwwQkFBa0IsQ0FBRTVGLE9BQU8sQ0FBQ2dGLElBQVIsQ0FBYWlCLEtBQWIsQ0FBb0IsTUFBcEIsS0FBZ0MsRUFBbEMsRUFBc0MsSUFBdEMsQ0FBbEI7QUFDQTs7QUFDRCxVQUFLakcsT0FBTyxDQUFDa0csS0FBYixFQUFxQjtBQUNwQk4sMEJBQWtCLENBQUU1RixPQUFPLENBQUNrRyxLQUFSLENBQWNELEtBQWQsQ0FBcUIsTUFBckIsS0FBaUMsRUFBbkMsQ0FBbEI7QUFDQTs7QUFFRCxhQUFPWixJQUFJLENBQUNjLElBQUwsQ0FBVyxHQUFYLENBQVA7QUFDQSxLQXRRbUI7QUF3UXBCQywwQkFBc0IsRUFBRSxVQUFVbEQsS0FBVixFQUFrQjtBQUN6QyxVQUFJYSxJQUFJLEdBQUcsSUFBWDtBQUNBcEksT0FBQyxDQUFDNkIsSUFBRixDQUFRdUcsSUFBSSxDQUFDZixvQkFBYixFQUFtQyxVQUFVckIsR0FBVixFQUFlbkIsS0FBZixFQUF1QjtBQUN6RCxZQUFLN0UsQ0FBQyxDQUFDMEssT0FBRixDQUFXbkQsS0FBSyxDQUFDNUIsTUFBakIsRUFBeUJkLEtBQXpCLE1BQXFDLENBQUMsQ0FBM0MsRUFBK0M7QUFDOUN1RCxjQUFJLENBQUNmLG9CQUFMLENBQTJCckIsR0FBM0IsSUFBbUNoRyxDQUFDLENBQUU2RSxLQUFLLENBQUN3RixHQUFOLENBQVc5QyxLQUFLLENBQUM1QixNQUFqQixFQUEwQmUsR0FBMUIsRUFBRixDQUFwQztBQUNBO0FBQ0QsT0FKRDs7QUFNQSxXQUFLaUUsSUFBTCxDQUFXM0ssQ0FBQyxDQUFFdUgsS0FBSyxDQUFDNUIsTUFBUixDQUFaO0FBQ0EsS0FqUm1CO0FBbVJwQjJDLGdCQUFZLEVBQUUsVUFBVWhFLE9BQVYsRUFBbUIrRSxJQUFuQixFQUF5QmtCLEtBQXpCLEVBQWlDO0FBQzlDLGFBQU8sS0FBS2hCLFlBQUwsQ0FBbUJqRixPQUFuQixFQUE0QitFLElBQTVCLEVBQWtDa0IsS0FBbEMsRUFBeUMsS0FBekMsQ0FBUDtBQUNBLEtBclJtQjtBQXVScEJLLGFBQVMsRUFBRSxVQUFVdEcsT0FBVixFQUFtQitFLElBQW5CLEVBQXlCa0IsS0FBekIsRUFBaUM7QUFDM0MsYUFBTyxLQUFLaEIsWUFBTCxDQUFtQmpGLE9BQW5CLEVBQTRCK0UsSUFBNUIsRUFBa0NrQixLQUFsQyxFQUF5QyxJQUF6QyxDQUFQO0FBQ0EsS0F6Um1CO0FBMlJwQmhCLGdCQUFZLEVBQUUsVUFBVWpGLE9BQVYsRUFBbUIrRSxJQUFuQixFQUF5QmtCLEtBQXpCLEVBQWdDakIsR0FBaEMsRUFBc0M7QUFDbkRBLFNBQUcsR0FBSyxPQUFPQSxHQUFQLEtBQWUsU0FBakIsR0FBK0JBLEdBQS9CLEdBQXFDaUIsS0FBM0M7QUFDQSxVQUFJNUIsS0FBSyxHQUFLLE9BQU9yRSxPQUFQLEtBQW1CLFFBQW5CLElBQStCQSxPQUFPLEtBQUssSUFBekQ7QUFBQSxVQUNDRCxPQUFPLEdBQUc7QUFDVGtHLGFBQUssRUFBRTVCLEtBQUssR0FBR1UsSUFBSCxHQUFVa0IsS0FEYjtBQUVUbEIsWUFBSSxFQUFFVixLQUFLLEdBQUdyRSxPQUFILEdBQWErRSxJQUZmO0FBR1QvRSxlQUFPLEVBQUVxRSxLQUFLLEdBQUcsS0FBS3JFLE9BQVIsR0FBa0JBLE9BSHZCO0FBSVRnRixXQUFHLEVBQUVBO0FBSkksT0FEWDtBQU9BakYsYUFBTyxDQUFDQyxPQUFSLENBQWdCdUcsV0FBaEIsQ0FBNkIsS0FBS3pCLFFBQUwsQ0FBZS9FLE9BQWYsQ0FBN0IsRUFBdURpRixHQUF2RDtBQUNBLGFBQU8sSUFBUDtBQUNBLEtBdFNtQjtBQXdTcEJoQyxPQUFHLEVBQUUsVUFBVXdELHFCQUFWLEVBQWlDeEcsT0FBakMsRUFBMEN5RyxRQUExQyxFQUFxRDtBQUN6RCxVQUFJQyxlQUFKO0FBQ0EsVUFBSTFFLFFBQVEsR0FBRyxJQUFmLENBRnlELENBSXpEOztBQUNBLFVBQUssT0FBT3dFLHFCQUFQLEtBQWlDLFNBQXRDLEVBQWtEO0FBQ2pEQyxnQkFBUSxHQUFHekcsT0FBWDtBQUNBQSxlQUFPLEdBQUd3RyxxQkFBVjtBQUNBQSw2QkFBcUIsR0FBRyxLQUF4QjtBQUNBLE9BVHdELENBV3pEOzs7QUFDQSxVQUFLLENBQUNDLFFBQU4sRUFBaUI7QUFDaEJBLGdCQUFRLEdBQUd6RyxPQUFYO0FBQ0FBLGVBQU8sR0FBRyxLQUFLQSxPQUFmO0FBQ0EwRyx1QkFBZSxHQUFHLEtBQUs3SCxNQUFMLEVBQWxCO0FBQ0EsT0FKRCxNQUlPO0FBQ05tQixlQUFPLEdBQUcwRyxlQUFlLEdBQUdoTCxDQUFDLENBQUVzRSxPQUFGLENBQTdCO0FBQ0EsYUFBSzRDLFFBQUwsR0FBZ0IsS0FBS0EsUUFBTCxDQUFjb0MsR0FBZCxDQUFtQmhGLE9BQW5CLENBQWhCO0FBQ0E7O0FBRUR0RSxPQUFDLENBQUM2QixJQUFGLENBQVFrSixRQUFSLEVBQWtCLFVBQVV4RCxLQUFWLEVBQWlCMEQsT0FBakIsRUFBMkI7QUFDNUMsaUJBQVNDLFlBQVQsR0FBd0I7QUFFdkI7QUFDQTtBQUNBO0FBQ0EsY0FBSyxDQUFDSixxQkFBRCxLQUNEeEUsUUFBUSxDQUFDakMsT0FBVCxDQUFpQjBDLFFBQWpCLEtBQThCLElBQTlCLElBQ0YvRyxDQUFDLENBQUUsSUFBRixDQUFELENBQVVtTCxRQUFWLENBQW9CLG1CQUFwQixDQUZHLENBQUwsRUFFZ0Q7QUFDL0M7QUFDQTs7QUFDRCxpQkFBTyxDQUFFLE9BQU9GLE9BQVAsS0FBbUIsUUFBbkIsR0FBOEIzRSxRQUFRLENBQUUyRSxPQUFGLENBQXRDLEdBQW9EQSxPQUF0RCxFQUNMbEgsS0FESyxDQUNFdUMsUUFERixFQUNZOUIsU0FEWixDQUFQO0FBRUEsU0FiMkMsQ0FlNUM7OztBQUNBLFlBQUssT0FBT3lHLE9BQVAsS0FBbUIsUUFBeEIsRUFBbUM7QUFDbENDLHNCQUFZLENBQUNFLElBQWIsR0FBb0JILE9BQU8sQ0FBQ0csSUFBUixHQUNuQkgsT0FBTyxDQUFDRyxJQUFSLElBQWdCRixZQUFZLENBQUNFLElBQTdCLElBQXFDcEwsQ0FBQyxDQUFDb0wsSUFBRixFQUR0QztBQUVBOztBQUVELFlBQUlkLEtBQUssR0FBRy9DLEtBQUssQ0FBQytDLEtBQU4sQ0FBYSxvQkFBYixDQUFaO0FBQ0EsWUFBSWUsU0FBUyxHQUFHZixLQUFLLENBQUUsQ0FBRixDQUFMLEdBQWFoRSxRQUFRLENBQUNXLGNBQXRDO0FBQ0EsWUFBSXFFLFFBQVEsR0FBR2hCLEtBQUssQ0FBRSxDQUFGLENBQXBCOztBQUVBLFlBQUtnQixRQUFMLEVBQWdCO0FBQ2ZOLHlCQUFlLENBQUNPLEVBQWhCLENBQW9CRixTQUFwQixFQUErQkMsUUFBL0IsRUFBeUNKLFlBQXpDO0FBQ0EsU0FGRCxNQUVPO0FBQ041RyxpQkFBTyxDQUFDaUgsRUFBUixDQUFZRixTQUFaLEVBQXVCSCxZQUF2QjtBQUNBO0FBQ0QsT0E5QkQ7QUErQkEsS0E1Vm1CO0FBOFZwQlAsUUFBSSxFQUFFLFVBQVVyRyxPQUFWLEVBQW1CK0csU0FBbkIsRUFBK0I7QUFDcENBLGVBQVMsR0FBRyxDQUFFQSxTQUFTLElBQUksRUFBZixFQUFvQjFILEtBQXBCLENBQTJCLEdBQTNCLEVBQWlDNkcsSUFBakMsQ0FBdUMsS0FBS3ZELGNBQUwsR0FBc0IsR0FBN0QsSUFDWCxLQUFLQSxjQUROO0FBRUEzQyxhQUFPLENBQUNpRSxHQUFSLENBQWE4QyxTQUFiLEVBSG9DLENBS3BDOztBQUNBLFdBQUtuRSxRQUFMLEdBQWdCbEgsQ0FBQyxDQUFFLEtBQUtrSCxRQUFMLENBQWNtRCxHQUFkLENBQW1CL0YsT0FBbkIsRUFBNkJvQyxHQUE3QixFQUFGLENBQWpCO0FBQ0EsV0FBS1UsU0FBTCxHQUFpQnBILENBQUMsQ0FBRSxLQUFLb0gsU0FBTCxDQUFlaUQsR0FBZixDQUFvQi9GLE9BQXBCLEVBQThCb0MsR0FBOUIsRUFBRixDQUFsQjtBQUNBLFdBQUtTLFNBQUwsR0FBaUJuSCxDQUFDLENBQUUsS0FBS21ILFNBQUwsQ0FBZWtELEdBQWYsQ0FBb0IvRixPQUFwQixFQUE4Qm9DLEdBQTlCLEVBQUYsQ0FBbEI7QUFDQSxLQXZXbUI7QUF5V3BCOEUsVUFBTSxFQUFFLFVBQVVQLE9BQVYsRUFBbUJRLEtBQW5CLEVBQTJCO0FBQ2xDLGVBQVNQLFlBQVQsR0FBd0I7QUFDdkIsZUFBTyxDQUFFLE9BQU9ELE9BQVAsS0FBbUIsUUFBbkIsR0FBOEIzRSxRQUFRLENBQUUyRSxPQUFGLENBQXRDLEdBQW9EQSxPQUF0RCxFQUNMbEgsS0FESyxDQUNFdUMsUUFERixFQUNZOUIsU0FEWixDQUFQO0FBRUE7O0FBQ0QsVUFBSThCLFFBQVEsR0FBRyxJQUFmO0FBQ0EsYUFBT29GLFVBQVUsQ0FBRVIsWUFBRixFQUFnQk8sS0FBSyxJQUFJLENBQXpCLENBQWpCO0FBQ0EsS0FoWG1CO0FBa1hwQkUsY0FBVSxFQUFFLFVBQVVySCxPQUFWLEVBQW9CO0FBQy9CLFdBQUs2QyxTQUFMLEdBQWlCLEtBQUtBLFNBQUwsQ0FBZW1DLEdBQWYsQ0FBb0JoRixPQUFwQixDQUFqQjs7QUFDQSxXQUFLZ0QsR0FBTCxDQUFVaEQsT0FBVixFQUFtQjtBQUNsQnNILGtCQUFVLEVBQUUsVUFBVXJFLEtBQVYsRUFBa0I7QUFDN0IsZUFBS3FELFNBQUwsQ0FBZ0I1SyxDQUFDLENBQUV1SCxLQUFLLENBQUNzRSxhQUFSLENBQWpCLEVBQTBDLElBQTFDLEVBQWdELGdCQUFoRDtBQUNBLFNBSGlCO0FBSWxCQyxrQkFBVSxFQUFFLFVBQVV2RSxLQUFWLEVBQWtCO0FBQzdCLGVBQUtlLFlBQUwsQ0FBbUJ0SSxDQUFDLENBQUV1SCxLQUFLLENBQUNzRSxhQUFSLENBQXBCLEVBQTZDLElBQTdDLEVBQW1ELGdCQUFuRDtBQUNBO0FBTmlCLE9BQW5CO0FBUUEsS0E1WG1CO0FBOFhwQkUsY0FBVSxFQUFFLFVBQVV6SCxPQUFWLEVBQW9CO0FBQy9CLFdBQUs4QyxTQUFMLEdBQWlCLEtBQUtBLFNBQUwsQ0FBZWtDLEdBQWYsQ0FBb0JoRixPQUFwQixDQUFqQjs7QUFDQSxXQUFLZ0QsR0FBTCxDQUFVaEQsT0FBVixFQUFtQjtBQUNsQjBILGVBQU8sRUFBRSxVQUFVekUsS0FBVixFQUFrQjtBQUMxQixlQUFLcUQsU0FBTCxDQUFnQjVLLENBQUMsQ0FBRXVILEtBQUssQ0FBQ3NFLGFBQVIsQ0FBakIsRUFBMEMsSUFBMUMsRUFBZ0QsZ0JBQWhEO0FBQ0EsU0FIaUI7QUFJbEJJLGdCQUFRLEVBQUUsVUFBVTFFLEtBQVYsRUFBa0I7QUFDM0IsZUFBS2UsWUFBTCxDQUFtQnRJLENBQUMsQ0FBRXVILEtBQUssQ0FBQ3NFLGFBQVIsQ0FBcEIsRUFBNkMsSUFBN0MsRUFBbUQsZ0JBQW5EO0FBQ0E7QUFOaUIsT0FBbkI7QUFRQSxLQXhZbUI7QUEwWXBCNUQsWUFBUSxFQUFFLFVBQVVpRSxJQUFWLEVBQWdCM0UsS0FBaEIsRUFBdUJuRCxJQUF2QixFQUE4QjtBQUN2QyxVQUFJUSxJQUFKLEVBQVVqQyxJQUFWO0FBQ0EsVUFBSXdKLFFBQVEsR0FBRyxLQUFLOUgsT0FBTCxDQUFjNkgsSUFBZCxDQUFmO0FBRUE5SCxVQUFJLEdBQUdBLElBQUksSUFBSSxFQUFmO0FBQ0FtRCxXQUFLLEdBQUd2SCxDQUFDLENBQUNvTSxLQUFGLENBQVM3RSxLQUFULENBQVI7QUFDQUEsV0FBSyxDQUFDMkUsSUFBTixHQUFhLENBQUVBLElBQUksS0FBSyxLQUFLOUcsaUJBQWQsR0FDZDhHLElBRGMsR0FFZCxLQUFLOUcsaUJBQUwsR0FBeUI4RyxJQUZiLEVBRW9CL0gsV0FGcEIsRUFBYixDQU51QyxDQVV2QztBQUNBOztBQUNBb0QsV0FBSyxDQUFDNUIsTUFBTixHQUFlLEtBQUtyQixPQUFMLENBQWMsQ0FBZCxDQUFmLENBWnVDLENBY3ZDOztBQUNBM0IsVUFBSSxHQUFHNEUsS0FBSyxDQUFDOEUsYUFBYjs7QUFDQSxVQUFLMUosSUFBTCxFQUFZO0FBQ1gsYUFBTWlDLElBQU4sSUFBY2pDLElBQWQsRUFBcUI7QUFDcEIsY0FBSyxFQUFHaUMsSUFBSSxJQUFJMkMsS0FBWCxDQUFMLEVBQTBCO0FBQ3pCQSxpQkFBSyxDQUFFM0MsSUFBRixDQUFMLEdBQWdCakMsSUFBSSxDQUFFaUMsSUFBRixDQUFwQjtBQUNBO0FBQ0Q7QUFDRDs7QUFFRCxXQUFLTixPQUFMLENBQWFnSSxPQUFiLENBQXNCL0UsS0FBdEIsRUFBNkJuRCxJQUE3QjtBQUNBLGFBQU8sRUFBRyxPQUFPK0gsUUFBUCxLQUFvQixVQUFwQixJQUNUQSxRQUFRLENBQUNwSSxLQUFULENBQWdCLEtBQUtPLE9BQUwsQ0FBYyxDQUFkLENBQWhCLEVBQW1DLENBQUVpRCxLQUFGLEVBQVV2RCxNQUFWLENBQWtCSSxJQUFsQixDQUFuQyxNQUFrRSxLQUR6RCxJQUVUbUQsS0FBSyxDQUFDZ0Ysa0JBQU4sRUFGTSxDQUFQO0FBR0E7QUF0YW1CLEdBQXJCO0FBeWFBdk0sR0FBQyxDQUFDNkIsSUFBRixDQUFRO0FBQUUySyxRQUFJLEVBQUUsUUFBUjtBQUFrQkMsUUFBSSxFQUFFO0FBQXhCLEdBQVIsRUFBNkMsVUFBVUMsTUFBVixFQUFrQkMsYUFBbEIsRUFBa0M7QUFDOUUzTSxLQUFDLENBQUM2RCxNQUFGLENBQVN2QixTQUFULENBQW9CLE1BQU1vSyxNQUExQixJQUFxQyxVQUFVcEksT0FBVixFQUFtQkQsT0FBbkIsRUFBNEI4SCxRQUE1QixFQUF1QztBQUMzRSxVQUFLLE9BQU85SCxPQUFQLEtBQW1CLFFBQXhCLEVBQW1DO0FBQ2xDQSxlQUFPLEdBQUc7QUFBRXVJLGdCQUFNLEVBQUV2STtBQUFWLFNBQVY7QUFDQTs7QUFFRCxVQUFJd0ksVUFBSjtBQUNBLFVBQUlDLFVBQVUsR0FBRyxDQUFDekksT0FBRCxHQUNoQnFJLE1BRGdCLEdBRWhCckksT0FBTyxLQUFLLElBQVosSUFBb0IsT0FBT0EsT0FBUCxLQUFtQixRQUF2QyxHQUNDc0ksYUFERCxHQUVDdEksT0FBTyxDQUFDdUksTUFBUixJQUFrQkQsYUFKcEI7QUFNQXRJLGFBQU8sR0FBR0EsT0FBTyxJQUFJLEVBQXJCOztBQUNBLFVBQUssT0FBT0EsT0FBUCxLQUFtQixRQUF4QixFQUFtQztBQUNsQ0EsZUFBTyxHQUFHO0FBQUUwSSxrQkFBUSxFQUFFMUk7QUFBWixTQUFWO0FBQ0EsT0FGRCxNQUVPLElBQUtBLE9BQU8sS0FBSyxJQUFqQixFQUF3QjtBQUM5QkEsZUFBTyxHQUFHLEVBQVY7QUFDQTs7QUFFRHdJLGdCQUFVLEdBQUcsQ0FBQzdNLENBQUMsQ0FBQ2dOLGFBQUYsQ0FBaUIzSSxPQUFqQixDQUFkO0FBQ0FBLGFBQU8sQ0FBQzRJLFFBQVIsR0FBbUJkLFFBQW5COztBQUVBLFVBQUs5SCxPQUFPLENBQUNvSCxLQUFiLEVBQXFCO0FBQ3BCbkgsZUFBTyxDQUFDbUgsS0FBUixDQUFlcEgsT0FBTyxDQUFDb0gsS0FBdkI7QUFDQTs7QUFFRCxVQUFLb0IsVUFBVSxJQUFJN00sQ0FBQyxDQUFDa04sT0FBaEIsSUFBMkJsTixDQUFDLENBQUNrTixPQUFGLENBQVVOLE1BQVYsQ0FBa0JFLFVBQWxCLENBQWhDLEVBQWlFO0FBQ2hFeEksZUFBTyxDQUFFb0ksTUFBRixDQUFQLENBQW1CckksT0FBbkI7QUFDQSxPQUZELE1BRU8sSUFBS3lJLFVBQVUsS0FBS0osTUFBZixJQUF5QnBJLE9BQU8sQ0FBRXdJLFVBQUYsQ0FBckMsRUFBc0Q7QUFDNUR4SSxlQUFPLENBQUV3SSxVQUFGLENBQVAsQ0FBdUJ6SSxPQUFPLENBQUMwSSxRQUEvQixFQUF5QzFJLE9BQU8sQ0FBQzhJLE1BQWpELEVBQXlEaEIsUUFBekQ7QUFDQSxPQUZNLE1BRUE7QUFDTjdILGVBQU8sQ0FBQzhJLEtBQVIsQ0FBZSxVQUFVQyxJQUFWLEVBQWlCO0FBQy9Cck4sV0FBQyxDQUFFLElBQUYsQ0FBRCxDQUFXME0sTUFBWDs7QUFDQSxjQUFLUCxRQUFMLEVBQWdCO0FBQ2ZBLG9CQUFRLENBQUN0RyxJQUFULENBQWV2QixPQUFPLENBQUUsQ0FBRixDQUF0QjtBQUNBOztBQUNEK0ksY0FBSTtBQUNKLFNBTkQ7QUFPQTtBQUNELEtBdkNEO0FBd0NBLEdBekNEO0FBMkNBLFNBQU9yTixDQUFDLENBQUNtRCxNQUFUO0FBRUMsQ0FodUJELEU7Ozs7Ozs7Ozs7O0FDZkE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFFQSxDQUFFLFVBQVVyRCxPQUFWLEVBQW9CO0FBQ3JCOztBQUVBLE1BQUssSUFBTCxFQUFrRDtBQUVqRDtBQUNBQyxxQ0FBUSxDQUNQLDJDQURPLEVBRVAsK0VBRk8sRUFHUCx1R0FITyxFQUlQLG1GQUpPLEVBS1AsK0VBTE8sRUFNUCw2RUFOTyxDQUFGLG9DQU9IRCxPQVBHO0FBQUE7QUFBQTtBQUFBLG9HQUFOO0FBUUEsR0FYRCxNQVdPLEVBSU47QUFDRCxDQW5CRCxFQW1CSyxVQUFVRSxDQUFWLEVBQWM7QUFDbkI7O0FBRUFBLEdBQUMsQ0FBQ21ELE1BQUYsQ0FBVSxTQUFWLEVBQXFCO0FBQ3BCakIsV0FBTyxFQUFFLFFBRFc7QUFFcEJ1SixTQUFLLEVBQUUsR0FGYTtBQUdwQnBILFdBQU8sRUFBRTtBQUNSaUosWUFBTSxFQUFFLElBREE7QUFFUnhHLGFBQU8sRUFBRTtBQUNSLG1CQUFXLGVBREg7QUFFUix1QkFBZSxlQUZQO0FBR1IseUJBQWlCLGtCQUhUO0FBSVIsdUJBQWU7QUFKUCxPQUZEO0FBUVJ5RyxpQkFBVyxFQUFFLEtBUkw7QUFTUmhHLFdBQUssRUFBRSxPQVRDO0FBVVJpRyxpQkFBVyxFQUFFLFNBVkw7QUFXUmYsVUFBSSxFQUFFLElBWEU7QUFZUkQsVUFBSSxFQUFFLElBWkU7QUFjUjtBQUNBaUIsY0FBUSxFQUFFLElBZkY7QUFnQlJDLG9CQUFjLEVBQUUsSUFoQlI7QUFpQlJDLGdCQUFVLEVBQUUsSUFqQko7QUFrQlJDLFVBQUksRUFBRTtBQWxCRSxLQUhXO0FBd0JwQkMsWUFBUSxFQUFJLFlBQVc7QUFDdEIsVUFBSUMsS0FBSyxHQUFHLE1BQVo7QUFFQSxhQUFPLFVBQVVDLE1BQVYsRUFBbUI7QUFDekIsWUFBSUMsU0FBSixFQUFlQyxXQUFmO0FBRUFELGlCQUFTLEdBQUdELE1BQU0sQ0FBQ0csSUFBUCxDQUFZQyxPQUFaLENBQXFCTCxLQUFyQixFQUE0QixFQUE1QixDQUFaO0FBQ0FHLG1CQUFXLEdBQUdHLFFBQVEsQ0FBQ0YsSUFBVCxDQUFjQyxPQUFkLENBQXVCTCxLQUF2QixFQUE4QixFQUE5QixDQUFkLENBSnlCLENBTXpCOztBQUNBLFlBQUk7QUFDSEUsbUJBQVMsR0FBR0ssa0JBQWtCLENBQUVMLFNBQUYsQ0FBOUI7QUFDQSxTQUZELENBRUUsT0FBUTFNLEtBQVIsRUFBZ0IsQ0FBRTs7QUFDcEIsWUFBSTtBQUNIMk0scUJBQVcsR0FBR0ksa0JBQWtCLENBQUVKLFdBQUYsQ0FBaEM7QUFDQSxTQUZELENBRUUsT0FBUTNNLEtBQVIsRUFBZ0IsQ0FBRTs7QUFFcEIsZUFBT3lNLE1BQU0sQ0FBQ08sSUFBUCxDQUFZN0osTUFBWixHQUFxQixDQUFyQixJQUEwQnVKLFNBQVMsS0FBS0MsV0FBL0M7QUFDQSxPQWZEO0FBZ0JBLEtBbkJTLEVBeEJVO0FBNkNwQmxHLFdBQU8sRUFBRSxZQUFXO0FBQ25CLFVBQUlLLElBQUksR0FBRyxJQUFYO0FBQUEsVUFDQy9ELE9BQU8sR0FBRyxLQUFLQSxPQURoQjtBQUdBLFdBQUtrSyxPQUFMLEdBQWUsS0FBZjs7QUFFQSxXQUFLM0QsU0FBTCxDQUFnQixTQUFoQixFQUEyQiw2QkFBM0I7O0FBQ0EsV0FBS3JCLFlBQUwsQ0FBbUIscUJBQW5CLEVBQTBDLElBQTFDLEVBQWdEbEYsT0FBTyxDQUFDa0osV0FBeEQ7O0FBRUEsV0FBS2lCLFlBQUw7O0FBQ0FuSyxhQUFPLENBQUNpSixNQUFSLEdBQWlCLEtBQUttQixjQUFMLEVBQWpCLENBVm1CLENBWW5CO0FBQ0E7O0FBQ0EsVUFBS3BNLEtBQUssQ0FBQ3lCLE9BQU4sQ0FBZU8sT0FBTyxDQUFDMEMsUUFBdkIsQ0FBTCxFQUF5QztBQUN4QzFDLGVBQU8sQ0FBQzBDLFFBQVIsR0FBbUIvRyxDQUFDLENBQUNvSyxVQUFGLENBQWMvRixPQUFPLENBQUMwQyxRQUFSLENBQWlCL0MsTUFBakIsQ0FDaENoRSxDQUFDLENBQUM4SixHQUFGLENBQU8sS0FBSzRFLElBQUwsQ0FBVUMsTUFBVixDQUFrQixvQkFBbEIsQ0FBUCxFQUFpRCxVQUFVQyxFQUFWLEVBQWU7QUFDL0QsaUJBQU94RyxJQUFJLENBQUNzRyxJQUFMLENBQVVHLEtBQVYsQ0FBaUJELEVBQWpCLENBQVA7QUFDQSxTQUZELENBRGdDLENBQWQsRUFJZkUsSUFKZSxFQUFuQjtBQUtBLE9BcEJrQixDQXNCbkI7OztBQUNBLFVBQUssS0FBS3pLLE9BQUwsQ0FBYWlKLE1BQWIsS0FBd0IsS0FBeEIsSUFBaUMsS0FBS3lCLE9BQUwsQ0FBYXRLLE1BQW5ELEVBQTREO0FBQzNELGFBQUs2SSxNQUFMLEdBQWMsS0FBSzBCLFdBQUwsQ0FBa0IzSyxPQUFPLENBQUNpSixNQUExQixDQUFkO0FBQ0EsT0FGRCxNQUVPO0FBQ04sYUFBS0EsTUFBTCxHQUFjdE4sQ0FBQyxFQUFmO0FBQ0E7O0FBRUQsV0FBS2lQLFFBQUw7O0FBRUEsVUFBSyxLQUFLM0IsTUFBTCxDQUFZN0ksTUFBakIsRUFBMEI7QUFDekIsYUFBS21KLElBQUwsQ0FBV3ZKLE9BQU8sQ0FBQ2lKLE1BQW5CO0FBQ0E7QUFDRCxLQS9FbUI7QUFpRnBCbUIsa0JBQWMsRUFBRSxZQUFXO0FBQzFCLFVBQUluQixNQUFNLEdBQUcsS0FBS2pKLE9BQUwsQ0FBYWlKLE1BQTFCO0FBQUEsVUFDQ0MsV0FBVyxHQUFHLEtBQUtsSixPQUFMLENBQWFrSixXQUQ1QjtBQUFBLFVBRUMyQixZQUFZLEdBQUdkLFFBQVEsQ0FBQ0UsSUFBVCxDQUFjYSxTQUFkLENBQXlCLENBQXpCLENBRmhCOztBQUlBLFVBQUs3QixNQUFNLEtBQUssSUFBaEIsRUFBdUI7QUFFdEI7QUFDQSxZQUFLNEIsWUFBTCxFQUFvQjtBQUNuQixlQUFLUixJQUFMLENBQVU3TSxJQUFWLENBQWdCLFVBQVVrQixDQUFWLEVBQWFxTSxHQUFiLEVBQW1CO0FBQ2xDLGdCQUFLcFAsQ0FBQyxDQUFFb1AsR0FBRixDQUFELENBQVNDLElBQVQsQ0FBZSxlQUFmLE1BQXFDSCxZQUExQyxFQUF5RDtBQUN4RDVCLG9CQUFNLEdBQUd2SyxDQUFUO0FBQ0EscUJBQU8sS0FBUDtBQUNBO0FBQ0QsV0FMRDtBQU1BLFNBVnFCLENBWXRCOzs7QUFDQSxZQUFLdUssTUFBTSxLQUFLLElBQWhCLEVBQXVCO0FBQ3RCQSxnQkFBTSxHQUFHLEtBQUtvQixJQUFMLENBQVVHLEtBQVYsQ0FBaUIsS0FBS0gsSUFBTCxDQUFVQyxNQUFWLENBQWtCLGlCQUFsQixDQUFqQixDQUFUO0FBQ0EsU0FmcUIsQ0FpQnRCOzs7QUFDQSxZQUFLckIsTUFBTSxLQUFLLElBQVgsSUFBbUJBLE1BQU0sS0FBSyxDQUFDLENBQXBDLEVBQXdDO0FBQ3ZDQSxnQkFBTSxHQUFHLEtBQUtvQixJQUFMLENBQVVqSyxNQUFWLEdBQW1CLENBQW5CLEdBQXVCLEtBQWhDO0FBQ0E7QUFDRCxPQTFCeUIsQ0E0QjFCOzs7QUFDQSxVQUFLNkksTUFBTSxLQUFLLEtBQWhCLEVBQXdCO0FBQ3ZCQSxjQUFNLEdBQUcsS0FBS29CLElBQUwsQ0FBVUcsS0FBVixDQUFpQixLQUFLSCxJQUFMLENBQVVZLEVBQVYsQ0FBY2hDLE1BQWQsQ0FBakIsQ0FBVDs7QUFDQSxZQUFLQSxNQUFNLEtBQUssQ0FBQyxDQUFqQixFQUFxQjtBQUNwQkEsZ0JBQU0sR0FBR0MsV0FBVyxHQUFHLEtBQUgsR0FBVyxDQUEvQjtBQUNBO0FBQ0QsT0FsQ3lCLENBb0MxQjs7O0FBQ0EsVUFBSyxDQUFDQSxXQUFELElBQWdCRCxNQUFNLEtBQUssS0FBM0IsSUFBb0MsS0FBS3lCLE9BQUwsQ0FBYXRLLE1BQXRELEVBQStEO0FBQzlENkksY0FBTSxHQUFHLENBQVQ7QUFDQTs7QUFFRCxhQUFPQSxNQUFQO0FBQ0EsS0EzSG1CO0FBNkhwQnBGLHVCQUFtQixFQUFFLFlBQVc7QUFDL0IsYUFBTztBQUNOa0gsV0FBRyxFQUFFLEtBQUs5QixNQURKO0FBRU5pQyxhQUFLLEVBQUUsQ0FBQyxLQUFLakMsTUFBTCxDQUFZN0ksTUFBYixHQUFzQnpFLENBQUMsRUFBdkIsR0FBNEIsS0FBS3dQLGVBQUwsQ0FBc0IsS0FBS2xDLE1BQTNCO0FBRjdCLE9BQVA7QUFJQSxLQWxJbUI7QUFvSXBCbUMsZUFBVyxFQUFFLFVBQVVsSSxLQUFWLEVBQWtCO0FBQzlCLFVBQUltSSxVQUFVLEdBQUcxUCxDQUFDLENBQUVBLENBQUMsQ0FBQ0MsRUFBRixDQUFLa0IsaUJBQUwsQ0FBd0IsS0FBS0MsUUFBTCxDQUFlLENBQWYsQ0FBeEIsQ0FBRixDQUFELENBQWtEdU8sT0FBbEQsQ0FBMkQsSUFBM0QsQ0FBakI7QUFBQSxVQUNDQyxhQUFhLEdBQUcsS0FBS2xCLElBQUwsQ0FBVUcsS0FBVixDQUFpQmEsVUFBakIsQ0FEakI7QUFBQSxVQUVDRyxZQUFZLEdBQUcsSUFGaEI7O0FBSUEsVUFBSyxLQUFLQyxjQUFMLENBQXFCdkksS0FBckIsQ0FBTCxFQUFvQztBQUNuQztBQUNBOztBQUVELGNBQVNBLEtBQUssQ0FBQ3JILE9BQWY7QUFDQSxhQUFLRixDQUFDLENBQUNDLEVBQUYsQ0FBS0MsT0FBTCxDQUFhYSxLQUFsQjtBQUNBLGFBQUtmLENBQUMsQ0FBQ0MsRUFBRixDQUFLQyxPQUFMLENBQWFJLElBQWxCO0FBQ0NzUCx1QkFBYTtBQUNiOztBQUNELGFBQUs1UCxDQUFDLENBQUNDLEVBQUYsQ0FBS0MsT0FBTCxDQUFhZ0IsRUFBbEI7QUFDQSxhQUFLbEIsQ0FBQyxDQUFDQyxFQUFGLENBQUtDLE9BQUwsQ0FBYVMsSUFBbEI7QUFDQ2tQLHNCQUFZLEdBQUcsS0FBZjtBQUNBRCx1QkFBYTtBQUNiOztBQUNELGFBQUs1UCxDQUFDLENBQUNDLEVBQUYsQ0FBS0MsT0FBTCxDQUFhSyxHQUFsQjtBQUNDcVAsdUJBQWEsR0FBRyxLQUFLYixPQUFMLENBQWF0SyxNQUFiLEdBQXNCLENBQXRDO0FBQ0E7O0FBQ0QsYUFBS3pFLENBQUMsQ0FBQ0MsRUFBRixDQUFLQyxPQUFMLENBQWFRLElBQWxCO0FBQ0NrUCx1QkFBYSxHQUFHLENBQWhCO0FBQ0E7O0FBQ0QsYUFBSzVQLENBQUMsQ0FBQ0MsRUFBRixDQUFLQyxPQUFMLENBQWFjLEtBQWxCO0FBRUM7QUFDQXVHLGVBQUssQ0FBQ3dJLGNBQU47QUFDQUMsc0JBQVksQ0FBRSxLQUFLQyxVQUFQLENBQVo7O0FBQ0EsZUFBS0MsU0FBTCxDQUFnQk4sYUFBaEI7O0FBQ0E7O0FBQ0QsYUFBSzVQLENBQUMsQ0FBQ0MsRUFBRixDQUFLQyxPQUFMLENBQWFNLEtBQWxCO0FBRUM7QUFDQStHLGVBQUssQ0FBQ3dJLGNBQU47QUFDQUMsc0JBQVksQ0FBRSxLQUFLQyxVQUFQLENBQVosQ0FKRCxDQU1DOztBQUNBLGVBQUtDLFNBQUwsQ0FBZ0JOLGFBQWEsS0FBSyxLQUFLdkwsT0FBTCxDQUFhaUosTUFBL0IsR0FBd0MsS0FBeEMsR0FBZ0RzQyxhQUFoRTs7QUFDQTs7QUFDRDtBQUNDO0FBakNELE9BVDhCLENBNkM5Qjs7O0FBQ0FySSxXQUFLLENBQUN3SSxjQUFOO0FBQ0FDLGtCQUFZLENBQUUsS0FBS0MsVUFBUCxDQUFaO0FBQ0FMLG1CQUFhLEdBQUcsS0FBS08sYUFBTCxDQUFvQlAsYUFBcEIsRUFBbUNDLFlBQW5DLENBQWhCLENBaEQ4QixDQWtEOUI7O0FBQ0EsVUFBSyxDQUFDdEksS0FBSyxDQUFDNkksT0FBUCxJQUFrQixDQUFDN0ksS0FBSyxDQUFDOEksT0FBOUIsRUFBd0M7QUFFdkM7QUFDQTtBQUNBO0FBQ0FYLGtCQUFVLENBQUNMLElBQVgsQ0FBaUIsZUFBakIsRUFBa0MsT0FBbEM7QUFDQSxhQUFLWCxJQUFMLENBQVVZLEVBQVYsQ0FBY00sYUFBZCxFQUE4QlAsSUFBOUIsQ0FBb0MsZUFBcEMsRUFBcUQsTUFBckQ7QUFFQSxhQUFLWSxVQUFMLEdBQWtCLEtBQUt6RSxNQUFMLENBQWEsWUFBVztBQUN6QyxlQUFLN0UsTUFBTCxDQUFhLFFBQWIsRUFBdUJpSixhQUF2QjtBQUNBLFNBRmlCLEVBRWYsS0FBS25FLEtBRlUsQ0FBbEI7QUFHQTtBQUNELEtBbk1tQjtBQXFNcEI2RSxpQkFBYSxFQUFFLFVBQVUvSSxLQUFWLEVBQWtCO0FBQ2hDLFVBQUssS0FBS3VJLGNBQUwsQ0FBcUJ2SSxLQUFyQixDQUFMLEVBQW9DO0FBQ25DO0FBQ0EsT0FIK0IsQ0FLaEM7OztBQUNBLFVBQUtBLEtBQUssQ0FBQzZJLE9BQU4sSUFBaUI3SSxLQUFLLENBQUNySCxPQUFOLEtBQWtCRixDQUFDLENBQUNDLEVBQUYsQ0FBS0MsT0FBTCxDQUFhZ0IsRUFBckQsRUFBMEQ7QUFDekRxRyxhQUFLLENBQUN3SSxjQUFOO0FBQ0EsYUFBS3pDLE1BQUwsQ0FBWWhCLE9BQVosQ0FBcUIsT0FBckI7QUFDQTtBQUNELEtBL01tQjtBQWlOcEI7QUFDQXdELGtCQUFjLEVBQUUsVUFBVXZJLEtBQVYsRUFBa0I7QUFDakMsVUFBS0EsS0FBSyxDQUFDZ0osTUFBTixJQUFnQmhKLEtBQUssQ0FBQ3JILE9BQU4sS0FBa0JGLENBQUMsQ0FBQ0MsRUFBRixDQUFLQyxPQUFMLENBQWFXLE9BQXBELEVBQThEO0FBQzdELGFBQUtxUCxTQUFMLENBQWdCLEtBQUtDLGFBQUwsQ0FBb0IsS0FBSzlMLE9BQUwsQ0FBYWlKLE1BQWIsR0FBc0IsQ0FBMUMsRUFBNkMsS0FBN0MsQ0FBaEI7O0FBQ0EsZUFBTyxJQUFQO0FBQ0E7O0FBQ0QsVUFBSy9GLEtBQUssQ0FBQ2dKLE1BQU4sSUFBZ0JoSixLQUFLLENBQUNySCxPQUFOLEtBQWtCRixDQUFDLENBQUNDLEVBQUYsQ0FBS0MsT0FBTCxDQUFhVSxTQUFwRCxFQUFnRTtBQUMvRCxhQUFLc1AsU0FBTCxDQUFnQixLQUFLQyxhQUFMLENBQW9CLEtBQUs5TCxPQUFMLENBQWFpSixNQUFiLEdBQXNCLENBQTFDLEVBQTZDLElBQTdDLENBQWhCOztBQUNBLGVBQU8sSUFBUDtBQUNBO0FBQ0QsS0EzTm1CO0FBNk5wQmtELGdCQUFZLEVBQUUsVUFBVTNCLEtBQVYsRUFBaUJnQixZQUFqQixFQUFnQztBQUM3QyxVQUFJWSxZQUFZLEdBQUcsS0FBSy9CLElBQUwsQ0FBVWpLLE1BQVYsR0FBbUIsQ0FBdEM7O0FBRUEsZUFBU2lNLFNBQVQsR0FBcUI7QUFDcEIsWUFBSzdCLEtBQUssR0FBRzRCLFlBQWIsRUFBNEI7QUFDM0I1QixlQUFLLEdBQUcsQ0FBUjtBQUNBOztBQUNELFlBQUtBLEtBQUssR0FBRyxDQUFiLEVBQWlCO0FBQ2hCQSxlQUFLLEdBQUc0QixZQUFSO0FBQ0E7O0FBQ0QsZUFBTzVCLEtBQVA7QUFDQTs7QUFFRCxhQUFRN08sQ0FBQyxDQUFDMEssT0FBRixDQUFXZ0csU0FBUyxFQUFwQixFQUF3QixLQUFLck0sT0FBTCxDQUFhMEMsUUFBckMsTUFBb0QsQ0FBQyxDQUE3RCxFQUFpRTtBQUNoRThILGFBQUssR0FBR2dCLFlBQVksR0FBR2hCLEtBQUssR0FBRyxDQUFYLEdBQWVBLEtBQUssR0FBRyxDQUEzQztBQUNBOztBQUVELGFBQU9BLEtBQVA7QUFDQSxLQS9PbUI7QUFpUHBCc0IsaUJBQWEsRUFBRSxVQUFVdEIsS0FBVixFQUFpQmdCLFlBQWpCLEVBQWdDO0FBQzlDaEIsV0FBSyxHQUFHLEtBQUsyQixZQUFMLENBQW1CM0IsS0FBbkIsRUFBMEJnQixZQUExQixDQUFSO0FBQ0EsV0FBS25CLElBQUwsQ0FBVVksRUFBVixDQUFjVCxLQUFkLEVBQXNCdkMsT0FBdEIsQ0FBK0IsT0FBL0I7QUFDQSxhQUFPdUMsS0FBUDtBQUNBLEtBclBtQjtBQXVQcEIvRixjQUFVLEVBQUUsVUFBVTlDLEdBQVYsRUFBZW5CLEtBQWYsRUFBdUI7QUFDbEMsVUFBS21CLEdBQUcsS0FBSyxRQUFiLEVBQXdCO0FBRXZCO0FBQ0EsYUFBS2tLLFNBQUwsQ0FBZ0JyTCxLQUFoQjs7QUFDQTtBQUNBOztBQUVELFdBQUtDLE1BQUwsQ0FBYWtCLEdBQWIsRUFBa0JuQixLQUFsQjs7QUFFQSxVQUFLbUIsR0FBRyxLQUFLLGFBQWIsRUFBNkI7QUFDNUIsYUFBS3VELFlBQUwsQ0FBbUIscUJBQW5CLEVBQTBDLElBQTFDLEVBQWdEMUUsS0FBaEQsRUFENEIsQ0FHNUI7OztBQUNBLFlBQUssQ0FBQ0EsS0FBRCxJQUFVLEtBQUtSLE9BQUwsQ0FBYWlKLE1BQWIsS0FBd0IsS0FBdkMsRUFBK0M7QUFDOUMsZUFBSzRDLFNBQUwsQ0FBZ0IsQ0FBaEI7QUFDQTtBQUNEOztBQUVELFVBQUtsSyxHQUFHLEtBQUssT0FBYixFQUF1QjtBQUN0QixhQUFLMkssWUFBTCxDQUFtQjlMLEtBQW5CO0FBQ0E7O0FBRUQsVUFBS21CLEdBQUcsS0FBSyxhQUFiLEVBQTZCO0FBQzVCLGFBQUs0SyxpQkFBTCxDQUF3Qi9MLEtBQXhCO0FBQ0E7QUFDRCxLQWpSbUI7QUFtUnBCZ00scUJBQWlCLEVBQUUsVUFBVXZDLElBQVYsRUFBaUI7QUFDbkMsYUFBT0EsSUFBSSxHQUFHQSxJQUFJLENBQUNILE9BQUwsQ0FBYyxxQ0FBZCxFQUFxRCxNQUFyRCxDQUFILEdBQW1FLEVBQTlFO0FBQ0EsS0FyUm1CO0FBdVJwQjJDLFdBQU8sRUFBRSxZQUFXO0FBQ25CLFVBQUl6TSxPQUFPLEdBQUcsS0FBS0EsT0FBbkI7QUFBQSxVQUNDME0sR0FBRyxHQUFHLEtBQUtDLE9BQUwsQ0FBYUMsUUFBYixDQUF1QixlQUF2QixDQURQLENBRG1CLENBSW5CO0FBQ0E7O0FBQ0E1TSxhQUFPLENBQUMwQyxRQUFSLEdBQW1CL0csQ0FBQyxDQUFDOEosR0FBRixDQUFPaUgsR0FBRyxDQUFDcEMsTUFBSixDQUFZLG9CQUFaLENBQVAsRUFBMkMsVUFBVVMsR0FBVixFQUFnQjtBQUM3RSxlQUFPMkIsR0FBRyxDQUFDbEMsS0FBSixDQUFXTyxHQUFYLENBQVA7QUFDQSxPQUZrQixDQUFuQjs7QUFJQSxXQUFLWixZQUFMLEdBVm1CLENBWW5COzs7QUFDQSxVQUFLbkssT0FBTyxDQUFDaUosTUFBUixLQUFtQixLQUFuQixJQUE0QixDQUFDLEtBQUt5QixPQUFMLENBQWF0SyxNQUEvQyxFQUF3RDtBQUN2REosZUFBTyxDQUFDaUosTUFBUixHQUFpQixLQUFqQjtBQUNBLGFBQUtBLE1BQUwsR0FBY3ROLENBQUMsRUFBZixDQUZ1RCxDQUl4RDtBQUNDLE9BTEQsTUFLTyxJQUFLLEtBQUtzTixNQUFMLENBQVk3SSxNQUFaLElBQXNCLENBQUN6RSxDQUFDLENBQUNrUixRQUFGLENBQVksS0FBS0YsT0FBTCxDQUFjLENBQWQsQ0FBWixFQUErQixLQUFLMUQsTUFBTCxDQUFhLENBQWIsQ0FBL0IsQ0FBNUIsRUFBZ0Y7QUFFdEY7QUFDQSxZQUFLLEtBQUtvQixJQUFMLENBQVVqSyxNQUFWLEtBQXFCSixPQUFPLENBQUMwQyxRQUFSLENBQWlCdEMsTUFBM0MsRUFBb0Q7QUFDbkRKLGlCQUFPLENBQUNpSixNQUFSLEdBQWlCLEtBQWpCO0FBQ0EsZUFBS0EsTUFBTCxHQUFjdE4sQ0FBQyxFQUFmLENBRm1ELENBSXBEO0FBQ0MsU0FMRCxNQUtPO0FBQ04sZUFBS2tRLFNBQUwsQ0FBZ0IsS0FBS00sWUFBTCxDQUFtQlcsSUFBSSxDQUFDQyxHQUFMLENBQVUsQ0FBVixFQUFhL00sT0FBTyxDQUFDaUosTUFBUixHQUFpQixDQUE5QixDQUFuQixFQUFzRCxLQUF0RCxDQUFoQjtBQUNBLFNBVnFGLENBWXZGOztBQUNDLE9BYk0sTUFhQTtBQUVOO0FBQ0FqSixlQUFPLENBQUNpSixNQUFSLEdBQWlCLEtBQUtvQixJQUFMLENBQVVHLEtBQVYsQ0FBaUIsS0FBS3ZCLE1BQXRCLENBQWpCO0FBQ0E7O0FBRUQsV0FBSzJCLFFBQUw7QUFDQSxLQTdUbUI7QUErVHBCQSxZQUFRLEVBQUUsWUFBVztBQUNwQixXQUFLakgsa0JBQUwsQ0FBeUIsS0FBSzNELE9BQUwsQ0FBYTBDLFFBQXRDOztBQUNBLFdBQUs0SixZQUFMLENBQW1CLEtBQUt0TSxPQUFMLENBQWFrRCxLQUFoQzs7QUFDQSxXQUFLcUosaUJBQUwsQ0FBd0IsS0FBS3ZNLE9BQUwsQ0FBYW1KLFdBQXJDOztBQUVBLFdBQUtrQixJQUFMLENBQVVyRSxHQUFWLENBQWUsS0FBS2lELE1BQXBCLEVBQTZCK0IsSUFBN0IsQ0FBbUM7QUFDbEMseUJBQWlCLE9BRGlCO0FBRWxDLHlCQUFpQixPQUZpQjtBQUdsQ2dDLGdCQUFRLEVBQUUsQ0FBQztBQUh1QixPQUFuQztBQUtBLFdBQUtDLE1BQUwsQ0FBWWpILEdBQVosQ0FBaUIsS0FBS21GLGVBQUwsQ0FBc0IsS0FBS2xDLE1BQTNCLENBQWpCLEVBQ0ViLElBREYsR0FFRTRDLElBRkYsQ0FFUTtBQUNOLHVCQUFlO0FBRFQsT0FGUixFQVZvQixDQWdCcEI7O0FBQ0EsVUFBSyxDQUFDLEtBQUsvQixNQUFMLENBQVk3SSxNQUFsQixFQUEyQjtBQUMxQixhQUFLaUssSUFBTCxDQUFVWSxFQUFWLENBQWMsQ0FBZCxFQUFrQkQsSUFBbEIsQ0FBd0IsVUFBeEIsRUFBb0MsQ0FBcEM7QUFDQSxPQUZELE1BRU87QUFDTixhQUFLL0IsTUFBTCxDQUNFK0IsSUFERixDQUNRO0FBQ04sMkJBQWlCLE1BRFg7QUFFTiwyQkFBaUIsTUFGWDtBQUdOZ0Msa0JBQVEsRUFBRTtBQUhKLFNBRFI7O0FBTUEsYUFBS3pHLFNBQUwsQ0FBZ0IsS0FBSzBDLE1BQXJCLEVBQTZCLGdCQUE3QixFQUErQyxpQkFBL0M7O0FBQ0EsYUFBS2tDLGVBQUwsQ0FBc0IsS0FBS2xDLE1BQTNCLEVBQ0VkLElBREYsR0FFRTZDLElBRkYsQ0FFUTtBQUNOLHlCQUFlO0FBRFQsU0FGUjtBQUtBO0FBQ0QsS0FoV21CO0FBa1dwQmIsZ0JBQVksRUFBRSxZQUFXO0FBQ3hCLFVBQUlwRyxJQUFJLEdBQUcsSUFBWDtBQUFBLFVBQ0NtSixRQUFRLEdBQUcsS0FBSzdDLElBRGpCO0FBQUEsVUFFQzhDLFdBQVcsR0FBRyxLQUFLekMsT0FGcEI7QUFBQSxVQUdDMEMsVUFBVSxHQUFHLEtBQUtILE1BSG5CO0FBS0EsV0FBS04sT0FBTCxHQUFlLEtBQUtVLFFBQUwsR0FBZ0JyQyxJQUFoQixDQUFzQixNQUF0QixFQUE4QixTQUE5QixDQUFmOztBQUNBLFdBQUt6RSxTQUFMLENBQWdCLEtBQUtvRyxPQUFyQixFQUE4QixhQUE5QixFQUNDLHFEQURELEVBUHdCLENBVXhCOzs7QUFDQSxXQUFLQSxPQUFMLENBQ0V6RixFQURGLENBQ00sY0FBYyxLQUFLdEUsY0FEekIsRUFDeUMsTUFEekMsRUFDaUQsVUFBVU0sS0FBVixFQUFrQjtBQUNqRSxZQUFLdkgsQ0FBQyxDQUFFLElBQUYsQ0FBRCxDQUFVZ0ssRUFBVixDQUFjLG9CQUFkLENBQUwsRUFBNEM7QUFDM0N6QyxlQUFLLENBQUN3SSxjQUFOO0FBQ0E7QUFDRCxPQUxGLEVBT0M7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBWkQsT0FhRXhFLEVBYkYsQ0FhTSxVQUFVLEtBQUt0RSxjQWJyQixFQWFxQyxpQkFickMsRUFhd0QsWUFBVztBQUNqRSxZQUFLakgsQ0FBQyxDQUFFLElBQUYsQ0FBRCxDQUFVMlAsT0FBVixDQUFtQixJQUFuQixFQUEwQjNGLEVBQTFCLENBQThCLG9CQUE5QixDQUFMLEVBQTREO0FBQzNELGVBQUsySCxJQUFMO0FBQ0E7QUFDRCxPQWpCRjtBQW1CQSxXQUFLakQsSUFBTCxHQUFZLEtBQUtzQyxPQUFMLENBQWFZLElBQWIsQ0FBbUIsbUJBQW5CLEVBQ1Z2QyxJQURVLENBQ0o7QUFDTndDLFlBQUksRUFBRSxLQURBO0FBRU5SLGdCQUFRLEVBQUUsQ0FBQztBQUZMLE9BREksQ0FBWjs7QUFLQSxXQUFLekcsU0FBTCxDQUFnQixLQUFLOEQsSUFBckIsRUFBMkIsYUFBM0IsRUFBMEMsa0JBQTFDOztBQUVBLFdBQUtLLE9BQUwsR0FBZSxLQUFLTCxJQUFMLENBQVU1RSxHQUFWLENBQWUsWUFBVztBQUN4QyxlQUFPOUosQ0FBQyxDQUFFLEdBQUYsRUFBTyxJQUFQLENBQUQsQ0FBZ0IsQ0FBaEIsQ0FBUDtBQUNBLE9BRmMsRUFHYnFQLElBSGEsQ0FHUDtBQUNOZ0MsZ0JBQVEsRUFBRSxDQUFDO0FBREwsT0FITyxDQUFmOztBQU1BLFdBQUt6RyxTQUFMLENBQWdCLEtBQUttRSxPQUFyQixFQUE4QixnQkFBOUI7O0FBRUEsV0FBS3VDLE1BQUwsR0FBY3RSLENBQUMsRUFBZjtBQUVBLFdBQUsrTyxPQUFMLENBQWFsTixJQUFiLENBQW1CLFVBQVVrQixDQUFWLEVBQWFnTCxNQUFiLEVBQXNCO0FBQ3hDLFlBQUl6QyxRQUFKO0FBQUEsWUFBY2lFLEtBQWQ7QUFBQSxZQUFxQnVDLE9BQXJCO0FBQUEsWUFDQ0MsUUFBUSxHQUFHL1IsQ0FBQyxDQUFFK04sTUFBRixDQUFELENBQVlwTSxRQUFaLEdBQXVCME4sSUFBdkIsQ0FBNkIsSUFBN0IsQ0FEWjtBQUFBLFlBRUNELEdBQUcsR0FBR3BQLENBQUMsQ0FBRStOLE1BQUYsQ0FBRCxDQUFZNEIsT0FBWixDQUFxQixJQUFyQixDQUZQO0FBQUEsWUFHQ3FDLG9CQUFvQixHQUFHNUMsR0FBRyxDQUFDQyxJQUFKLENBQVUsZUFBVixDQUh4QixDQUR3QyxDQU14Qzs7QUFDQSxZQUFLakgsSUFBSSxDQUFDeUYsUUFBTCxDQUFlRSxNQUFmLENBQUwsRUFBK0I7QUFDOUJ6QyxrQkFBUSxHQUFHeUMsTUFBTSxDQUFDTyxJQUFsQjtBQUNBd0QsaUJBQU8sR0FBR3hHLFFBQVEsQ0FBQzZELFNBQVQsQ0FBb0IsQ0FBcEIsQ0FBVjtBQUNBSSxlQUFLLEdBQUduSCxJQUFJLENBQUM5RCxPQUFMLENBQWFzTixJQUFiLENBQW1CeEosSUFBSSxDQUFDeUksaUJBQUwsQ0FBd0J2RixRQUF4QixDQUFuQixDQUFSLENBSDhCLENBSy9CO0FBQ0MsU0FORCxNQU1PO0FBRU47QUFDQTtBQUNBd0csaUJBQU8sR0FBRzFDLEdBQUcsQ0FBQ0MsSUFBSixDQUFVLGVBQVYsS0FBK0JyUCxDQUFDLENBQUUsRUFBRixDQUFELENBQVEyQixRQUFSLEdBQW9CLENBQXBCLEVBQXdCRyxFQUFqRTtBQUNBd0osa0JBQVEsR0FBRyxNQUFNd0csT0FBakI7QUFDQXZDLGVBQUssR0FBR25ILElBQUksQ0FBQzlELE9BQUwsQ0FBYXNOLElBQWIsQ0FBbUJ0RyxRQUFuQixDQUFSOztBQUNBLGNBQUssQ0FBQ2lFLEtBQUssQ0FBQzlLLE1BQVosRUFBcUI7QUFDcEI4SyxpQkFBSyxHQUFHbkgsSUFBSSxDQUFDNkosWUFBTCxDQUFtQkgsT0FBbkIsQ0FBUjtBQUNBdkMsaUJBQUssQ0FBQzJDLFdBQU4sQ0FBbUI5SixJQUFJLENBQUNrSixNQUFMLENBQWF2TyxDQUFDLEdBQUcsQ0FBakIsS0FBd0JxRixJQUFJLENBQUM0SSxPQUFoRDtBQUNBOztBQUNEekIsZUFBSyxDQUFDRixJQUFOLENBQVksV0FBWixFQUF5QixRQUF6QjtBQUNBOztBQUVELFlBQUtFLEtBQUssQ0FBQzlLLE1BQVgsRUFBb0I7QUFDbkIyRCxjQUFJLENBQUNrSixNQUFMLEdBQWNsSixJQUFJLENBQUNrSixNQUFMLENBQVloSSxHQUFaLENBQWlCaUcsS0FBakIsQ0FBZDtBQUNBOztBQUNELFlBQUt5QyxvQkFBTCxFQUE0QjtBQUMzQjVDLGFBQUcsQ0FBQ2hMLElBQUosQ0FBVSx1QkFBVixFQUFtQzROLG9CQUFuQztBQUNBOztBQUNENUMsV0FBRyxDQUFDQyxJQUFKLENBQVU7QUFDVCwyQkFBaUJ5QyxPQURSO0FBRVQsNkJBQW1CQztBQUZWLFNBQVY7QUFJQXhDLGFBQUssQ0FBQ0YsSUFBTixDQUFZLGlCQUFaLEVBQStCMEMsUUFBL0I7QUFDQSxPQXRDRDtBQXdDQSxXQUFLVCxNQUFMLENBQVlqQyxJQUFaLENBQWtCLE1BQWxCLEVBQTBCLFVBQTFCOztBQUNBLFdBQUt6RSxTQUFMLENBQWdCLEtBQUswRyxNQUFyQixFQUE2QixlQUE3QixFQUE4QyxtQkFBOUMsRUF4RndCLENBMEZ4Qjs7O0FBQ0EsVUFBS0MsUUFBTCxFQUFnQjtBQUNmLGFBQUs1RyxJQUFMLENBQVc0RyxRQUFRLENBQUNsSCxHQUFULENBQWMsS0FBS3FFLElBQW5CLENBQVg7O0FBQ0EsYUFBSy9ELElBQUwsQ0FBVzZHLFdBQVcsQ0FBQ25ILEdBQVosQ0FBaUIsS0FBSzBFLE9BQXRCLENBQVg7O0FBQ0EsYUFBS3BFLElBQUwsQ0FBVzhHLFVBQVUsQ0FBQ3BILEdBQVgsQ0FBZ0IsS0FBS2lILE1BQXJCLENBQVg7QUFDQTtBQUNELEtBbGNtQjtBQW9jcEI7QUFDQUksWUFBUSxFQUFFLFlBQVc7QUFDcEIsYUFBTyxLQUFLVixPQUFMLElBQWdCLEtBQUsxTSxPQUFMLENBQWFzTixJQUFiLENBQW1CLFFBQW5CLEVBQThCdEMsRUFBOUIsQ0FBa0MsQ0FBbEMsQ0FBdkI7QUFDQSxLQXZjbUI7QUF5Y3BCMkMsZ0JBQVksRUFBRSxVQUFVblEsRUFBVixFQUFlO0FBQzVCLGFBQU85QixDQUFDLENBQUUsT0FBRixDQUFELENBQ0xxUCxJQURLLENBQ0MsSUFERCxFQUNPdk4sRUFEUCxFQUVMc0MsSUFGSyxDQUVDLGlCQUZELEVBRW9CLElBRnBCLENBQVA7QUFHQSxLQTdjbUI7QUErY3BCNEQsc0JBQWtCLEVBQUUsVUFBVWpCLFFBQVYsRUFBcUI7QUFDeEMsVUFBSW9MLFdBQUosRUFBaUJ2RCxFQUFqQixFQUFxQjdMLENBQXJCOztBQUVBLFVBQUtWLEtBQUssQ0FBQ3lCLE9BQU4sQ0FBZWlELFFBQWYsQ0FBTCxFQUFpQztBQUNoQyxZQUFLLENBQUNBLFFBQVEsQ0FBQ3RDLE1BQWYsRUFBd0I7QUFDdkJzQyxrQkFBUSxHQUFHLEtBQVg7QUFDQSxTQUZELE1BRU8sSUFBS0EsUUFBUSxDQUFDdEMsTUFBVCxLQUFvQixLQUFLc0ssT0FBTCxDQUFhdEssTUFBdEMsRUFBK0M7QUFDckRzQyxrQkFBUSxHQUFHLElBQVg7QUFDQTtBQUNELE9BVHVDLENBV3hDOzs7QUFDQSxXQUFNaEUsQ0FBQyxHQUFHLENBQVYsRUFBZTZMLEVBQUUsR0FBRyxLQUFLRixJQUFMLENBQVczTCxDQUFYLENBQXBCLEVBQXNDQSxDQUFDLEVBQXZDLEVBQTRDO0FBQzNDb1AsbUJBQVcsR0FBR25TLENBQUMsQ0FBRTRPLEVBQUYsQ0FBZjs7QUFDQSxZQUFLN0gsUUFBUSxLQUFLLElBQWIsSUFBcUIvRyxDQUFDLENBQUMwSyxPQUFGLENBQVczSCxDQUFYLEVBQWNnRSxRQUFkLE1BQTZCLENBQUMsQ0FBeEQsRUFBNEQ7QUFDM0RvTCxxQkFBVyxDQUFDOUMsSUFBWixDQUFrQixlQUFsQixFQUFtQyxNQUFuQzs7QUFDQSxlQUFLekUsU0FBTCxDQUFnQnVILFdBQWhCLEVBQTZCLElBQTdCLEVBQW1DLG1CQUFuQztBQUNBLFNBSEQsTUFHTztBQUNOQSxxQkFBVyxDQUFDbFEsVUFBWixDQUF3QixlQUF4Qjs7QUFDQSxlQUFLcUcsWUFBTCxDQUFtQjZKLFdBQW5CLEVBQWdDLElBQWhDLEVBQXNDLG1CQUF0QztBQUNBO0FBQ0Q7O0FBRUQsV0FBSzlOLE9BQUwsQ0FBYTBDLFFBQWIsR0FBd0JBLFFBQXhCOztBQUVBLFdBQUt3QyxZQUFMLENBQW1CLEtBQUtwRyxNQUFMLEVBQW5CLEVBQWtDLEtBQUttQyxjQUFMLEdBQXNCLFdBQXhELEVBQXFFLElBQXJFLEVBQ0N5QixRQUFRLEtBQUssSUFEZDtBQUVBLEtBMWVtQjtBQTRlcEI0SixnQkFBWSxFQUFFLFVBQVVwSixLQUFWLEVBQWtCO0FBQy9CLFVBQUkxRSxNQUFNLEdBQUcsRUFBYjs7QUFDQSxVQUFLMEUsS0FBTCxFQUFhO0FBQ1p2SCxTQUFDLENBQUM2QixJQUFGLENBQVEwRixLQUFLLENBQUM1RCxLQUFOLENBQWEsR0FBYixDQUFSLEVBQTRCLFVBQVVrTCxLQUFWLEVBQWlCeEQsU0FBakIsRUFBNkI7QUFDeER4SSxnQkFBTSxDQUFFd0ksU0FBRixDQUFOLEdBQXNCLGVBQXRCO0FBQ0EsU0FGRDtBQUdBOztBQUVELFdBQUtWLElBQUwsQ0FBVyxLQUFLb0UsT0FBTCxDQUFhekYsR0FBYixDQUFrQixLQUFLb0YsSUFBdkIsRUFBOEJwRixHQUE5QixDQUFtQyxLQUFLZ0ksTUFBeEMsQ0FBWCxFQVIrQixDQVUvQjs7O0FBQ0EsV0FBS2hLLEdBQUwsQ0FBVSxJQUFWLEVBQWdCLEtBQUt5SCxPQUFyQixFQUE4QjtBQUM3QnFELGFBQUssRUFBRSxVQUFVN0ssS0FBVixFQUFrQjtBQUN4QkEsZUFBSyxDQUFDd0ksY0FBTjtBQUNBO0FBSDRCLE9BQTlCOztBQUtBLFdBQUt6SSxHQUFMLENBQVUsS0FBS3lILE9BQWYsRUFBd0JsTSxNQUF4Qjs7QUFDQSxXQUFLeUUsR0FBTCxDQUFVLEtBQUtvSCxJQUFmLEVBQXFCO0FBQUUyRCxlQUFPLEVBQUU7QUFBWCxPQUFyQjs7QUFDQSxXQUFLL0ssR0FBTCxDQUFVLEtBQUtnSyxNQUFmLEVBQXVCO0FBQUVlLGVBQU8sRUFBRTtBQUFYLE9BQXZCOztBQUVBLFdBQUt0RyxVQUFMLENBQWlCLEtBQUsyQyxJQUF0Qjs7QUFDQSxXQUFLL0MsVUFBTCxDQUFpQixLQUFLK0MsSUFBdEI7QUFDQSxLQWxnQm1CO0FBb2dCcEJrQyxxQkFBaUIsRUFBRSxVQUFVcEQsV0FBVixFQUF3QjtBQUMxQyxVQUFJOEUsU0FBSjtBQUFBLFVBQ0NDLE1BQU0sR0FBRyxLQUFLak8sT0FBTCxDQUFhaU8sTUFBYixFQURWOztBQUdBLFVBQUsvRSxXQUFXLEtBQUssTUFBckIsRUFBOEI7QUFDN0I4RSxpQkFBUyxHQUFHQyxNQUFNLENBQUNDLE1BQVAsRUFBWjtBQUNBRixpQkFBUyxJQUFJLEtBQUtoTyxPQUFMLENBQWFtTyxXQUFiLEtBQTZCLEtBQUtuTyxPQUFMLENBQWFrTyxNQUFiLEVBQTFDO0FBRUEsYUFBS2xPLE9BQUwsQ0FBYW9PLFFBQWIsQ0FBdUIsVUFBdkIsRUFBb0M3USxJQUFwQyxDQUEwQyxZQUFXO0FBQ3BELGNBQUlpQixJQUFJLEdBQUc5QyxDQUFDLENBQUUsSUFBRixDQUFaO0FBQUEsY0FDQzJTLFFBQVEsR0FBRzdQLElBQUksQ0FBQzhQLEdBQUwsQ0FBVSxVQUFWLENBRFo7O0FBR0EsY0FBS0QsUUFBUSxLQUFLLFVBQWIsSUFBMkJBLFFBQVEsS0FBSyxPQUE3QyxFQUF1RDtBQUN0RDtBQUNBOztBQUNETCxtQkFBUyxJQUFJeFAsSUFBSSxDQUFDMlAsV0FBTCxDQUFrQixJQUFsQixDQUFiO0FBQ0EsU0FSRDtBQVVBLGFBQUtuTyxPQUFMLENBQWEyTSxRQUFiLEdBQXdCNUcsR0FBeEIsQ0FBNkIsS0FBS2lILE1BQWxDLEVBQTJDelAsSUFBM0MsQ0FBaUQsWUFBVztBQUMzRHlRLG1CQUFTLElBQUl0UyxDQUFDLENBQUUsSUFBRixDQUFELENBQVV5UyxXQUFWLENBQXVCLElBQXZCLENBQWI7QUFDQSxTQUZEO0FBSUEsYUFBS25CLE1BQUwsQ0FBWXpQLElBQVosQ0FBa0IsWUFBVztBQUM1QjdCLFdBQUMsQ0FBRSxJQUFGLENBQUQsQ0FBVXdTLE1BQVYsQ0FBa0JyQixJQUFJLENBQUNDLEdBQUwsQ0FBVSxDQUFWLEVBQWFrQixTQUFTLEdBQ3ZDdFMsQ0FBQyxDQUFFLElBQUYsQ0FBRCxDQUFVNlMsV0FBVixFQUQ4QixHQUNKN1MsQ0FBQyxDQUFFLElBQUYsQ0FBRCxDQUFVd1MsTUFBVixFQURULENBQWxCO0FBRUEsU0FIRCxFQUlFSSxHQUpGLENBSU8sVUFKUCxFQUltQixNQUpuQjtBQUtBLE9BdkJELE1BdUJPLElBQUtwRixXQUFXLEtBQUssTUFBckIsRUFBOEI7QUFDcEM4RSxpQkFBUyxHQUFHLENBQVo7QUFDQSxhQUFLaEIsTUFBTCxDQUFZelAsSUFBWixDQUFrQixZQUFXO0FBQzVCeVEsbUJBQVMsR0FBR25CLElBQUksQ0FBQ0MsR0FBTCxDQUFVa0IsU0FBVixFQUFxQnRTLENBQUMsQ0FBRSxJQUFGLENBQUQsQ0FBVXdTLE1BQVYsQ0FBa0IsRUFBbEIsRUFBdUJBLE1BQXZCLEVBQXJCLENBQVo7QUFDQSxTQUZELEVBRUlBLE1BRkosQ0FFWUYsU0FGWjtBQUdBO0FBQ0QsS0FyaUJtQjtBQXVpQnBCUSxpQkFBYSxFQUFFLFVBQVV2TCxLQUFWLEVBQWtCO0FBQ2hDLFVBQUlsRCxPQUFPLEdBQUcsS0FBS0EsT0FBbkI7QUFBQSxVQUNDaUosTUFBTSxHQUFHLEtBQUtBLE1BRGY7QUFBQSxVQUVDUyxNQUFNLEdBQUcvTixDQUFDLENBQUV1SCxLQUFLLENBQUNzRSxhQUFSLENBRlg7QUFBQSxVQUdDdUQsR0FBRyxHQUFHckIsTUFBTSxDQUFDNEIsT0FBUCxDQUFnQixJQUFoQixDQUhQO0FBQUEsVUFJQ29ELGVBQWUsR0FBRzNELEdBQUcsQ0FBRSxDQUFGLENBQUgsS0FBYTlCLE1BQU0sQ0FBRSxDQUFGLENBSnRDO0FBQUEsVUFLQzBGLFVBQVUsR0FBR0QsZUFBZSxJQUFJMU8sT0FBTyxDQUFDa0osV0FMekM7QUFBQSxVQU1DMEYsTUFBTSxHQUFHRCxVQUFVLEdBQUdoVCxDQUFDLEVBQUosR0FBUyxLQUFLd1AsZUFBTCxDQUFzQkosR0FBdEIsQ0FON0I7QUFBQSxVQU9DOEQsTUFBTSxHQUFHLENBQUM1RixNQUFNLENBQUM3SSxNQUFSLEdBQWlCekUsQ0FBQyxFQUFsQixHQUF1QixLQUFLd1AsZUFBTCxDQUFzQmxDLE1BQXRCLENBUGpDO0FBQUEsVUFRQzZGLFNBQVMsR0FBRztBQUNYQyxjQUFNLEVBQUU5RixNQURHO0FBRVgrRixnQkFBUSxFQUFFSCxNQUZDO0FBR1hJLGNBQU0sRUFBRU4sVUFBVSxHQUFHaFQsQ0FBQyxFQUFKLEdBQVNvUCxHQUhoQjtBQUlYbUUsZ0JBQVEsRUFBRU47QUFKQyxPQVJiO0FBZUExTCxXQUFLLENBQUN3SSxjQUFOOztBQUVBLFVBQUtYLEdBQUcsQ0FBQ2pFLFFBQUosQ0FBYyxtQkFBZCxLQUVIO0FBQ0FpRSxTQUFHLENBQUNqRSxRQUFKLENBQWMsaUJBQWQsQ0FIRyxJQUtIO0FBQ0EsV0FBS29ELE9BTkYsSUFRSDtBQUNFd0UscUJBQWUsSUFBSSxDQUFDMU8sT0FBTyxDQUFDa0osV0FUM0IsSUFXSDtBQUNFLFdBQUt0RixRQUFMLENBQWUsZ0JBQWYsRUFBaUNWLEtBQWpDLEVBQXdDNEwsU0FBeEMsTUFBd0QsS0FaNUQsRUFZc0U7QUFDckU7QUFDQTs7QUFFRDlPLGFBQU8sQ0FBQ2lKLE1BQVIsR0FBaUIwRixVQUFVLEdBQUcsS0FBSCxHQUFXLEtBQUt0RSxJQUFMLENBQVVHLEtBQVYsQ0FBaUJPLEdBQWpCLENBQXRDO0FBRUEsV0FBSzlCLE1BQUwsR0FBY3lGLGVBQWUsR0FBRy9TLENBQUMsRUFBSixHQUFTb1AsR0FBdEM7O0FBQ0EsVUFBSyxLQUFLb0UsR0FBVixFQUFnQjtBQUNmLGFBQUtBLEdBQUwsQ0FBU0MsS0FBVDtBQUNBOztBQUVELFVBQUssQ0FBQ1AsTUFBTSxDQUFDek8sTUFBUixJQUFrQixDQUFDd08sTUFBTSxDQUFDeE8sTUFBL0IsRUFBd0M7QUFDdkN6RSxTQUFDLENBQUNzQixLQUFGLENBQVMsa0RBQVQ7QUFDQTs7QUFFRCxVQUFLMlIsTUFBTSxDQUFDeE8sTUFBWixFQUFxQjtBQUNwQixhQUFLbUosSUFBTCxDQUFXLEtBQUtjLElBQUwsQ0FBVUcsS0FBVixDQUFpQk8sR0FBakIsQ0FBWCxFQUFtQzdILEtBQW5DO0FBQ0E7O0FBQ0QsV0FBS21NLE9BQUwsQ0FBY25NLEtBQWQsRUFBcUI0TCxTQUFyQjtBQUNBLEtBeGxCbUI7QUEwbEJwQjtBQUNBTyxXQUFPLEVBQUUsVUFBVW5NLEtBQVYsRUFBaUI0TCxTQUFqQixFQUE2QjtBQUNyQyxVQUFJL0ssSUFBSSxHQUFHLElBQVg7QUFBQSxVQUNDNkssTUFBTSxHQUFHRSxTQUFTLENBQUNJLFFBRHBCO0FBQUEsVUFFQ0wsTUFBTSxHQUFHQyxTQUFTLENBQUNFLFFBRnBCO0FBSUEsV0FBSzlFLE9BQUwsR0FBZSxJQUFmOztBQUVBLGVBQVN0QixRQUFULEdBQW9CO0FBQ25CN0UsWUFBSSxDQUFDbUcsT0FBTCxHQUFlLEtBQWY7O0FBQ0FuRyxZQUFJLENBQUNILFFBQUwsQ0FBZSxVQUFmLEVBQTJCVixLQUEzQixFQUFrQzRMLFNBQWxDO0FBQ0E7O0FBRUQsZUFBUzNHLElBQVQsR0FBZ0I7QUFDZnBFLFlBQUksQ0FBQ3dDLFNBQUwsQ0FBZ0J1SSxTQUFTLENBQUNHLE1BQVYsQ0FBaUIzRCxPQUFqQixDQUEwQixJQUExQixDQUFoQixFQUFrRCxnQkFBbEQsRUFBb0UsaUJBQXBFOztBQUVBLFlBQUtzRCxNQUFNLENBQUN4TyxNQUFQLElBQWlCMkQsSUFBSSxDQUFDL0QsT0FBTCxDQUFhbUksSUFBbkMsRUFBMEM7QUFDekNwRSxjQUFJLENBQUN1TCxLQUFMLENBQVlWLE1BQVosRUFBb0I3SyxJQUFJLENBQUMvRCxPQUFMLENBQWFtSSxJQUFqQyxFQUF1Q1MsUUFBdkM7QUFDQSxTQUZELE1BRU87QUFDTmdHLGdCQUFNLENBQUN6RyxJQUFQO0FBQ0FTLGtCQUFRO0FBQ1I7QUFDRCxPQXJCb0MsQ0F1QnJDOzs7QUFDQSxVQUFLaUcsTUFBTSxDQUFDek8sTUFBUCxJQUFpQixLQUFLSixPQUFMLENBQWFvSSxJQUFuQyxFQUEwQztBQUN6QyxhQUFLbUgsS0FBTCxDQUFZVixNQUFaLEVBQW9CLEtBQUs3TyxPQUFMLENBQWFvSSxJQUFqQyxFQUF1QyxZQUFXO0FBQ2pEckUsY0FBSSxDQUFDRSxZQUFMLENBQW1CNkssU0FBUyxDQUFDQyxNQUFWLENBQWlCekQsT0FBakIsQ0FBMEIsSUFBMUIsQ0FBbkIsRUFDQyxnQkFERCxFQUNtQixpQkFEbkI7O0FBRUFuRCxjQUFJO0FBQ0osU0FKRDtBQUtBLE9BTkQsTUFNTztBQUNOLGFBQUtsRSxZQUFMLENBQW1CNkssU0FBUyxDQUFDQyxNQUFWLENBQWlCekQsT0FBakIsQ0FBMEIsSUFBMUIsQ0FBbkIsRUFDQyxnQkFERCxFQUNtQixpQkFEbkI7O0FBRUF1RCxjQUFNLENBQUN6RyxJQUFQO0FBQ0FELFlBQUk7QUFDSjs7QUFFRDBHLFlBQU0sQ0FBQzdELElBQVAsQ0FBYSxhQUFiLEVBQTRCLE1BQTVCO0FBQ0E4RCxlQUFTLENBQUNDLE1BQVYsQ0FBaUIvRCxJQUFqQixDQUF1QjtBQUN0Qix5QkFBaUIsT0FESztBQUV0Qix5QkFBaUI7QUFGSyxPQUF2QixFQXRDcUMsQ0EyQ3JDO0FBQ0E7QUFDQTs7QUFDQSxVQUFLNEQsTUFBTSxDQUFDeE8sTUFBUCxJQUFpQnlPLE1BQU0sQ0FBQ3pPLE1BQTdCLEVBQXNDO0FBQ3JDME8saUJBQVMsQ0FBQ0MsTUFBVixDQUFpQi9ELElBQWpCLENBQXVCLFVBQXZCLEVBQW1DLENBQUMsQ0FBcEM7QUFDQSxPQUZELE1BRU8sSUFBSzRELE1BQU0sQ0FBQ3hPLE1BQVosRUFBcUI7QUFDM0IsYUFBS2lLLElBQUwsQ0FBVUMsTUFBVixDQUFrQixZQUFXO0FBQzVCLGlCQUFPM08sQ0FBQyxDQUFFLElBQUYsQ0FBRCxDQUFVcVAsSUFBVixDQUFnQixVQUFoQixNQUFpQyxDQUF4QztBQUNBLFNBRkQsRUFHRUEsSUFIRixDQUdRLFVBSFIsRUFHb0IsQ0FBQyxDQUhyQjtBQUlBOztBQUVENEQsWUFBTSxDQUFDNUQsSUFBUCxDQUFhLGFBQWIsRUFBNEIsT0FBNUI7QUFDQThELGVBQVMsQ0FBQ0csTUFBVixDQUFpQmpFLElBQWpCLENBQXVCO0FBQ3RCLHlCQUFpQixNQURLO0FBRXRCLHlCQUFpQixNQUZLO0FBR3RCZ0MsZ0JBQVEsRUFBRTtBQUhZLE9BQXZCO0FBS0EsS0F4cEJtQjtBQTBwQnBCbkIsYUFBUyxFQUFFLFVBQVVyQixLQUFWLEVBQWtCO0FBQzVCLFVBQUlkLE1BQUo7QUFBQSxVQUNDVCxNQUFNLEdBQUcsS0FBSzBCLFdBQUwsQ0FBa0JILEtBQWxCLENBRFYsQ0FENEIsQ0FJNUI7OztBQUNBLFVBQUt2QixNQUFNLENBQUUsQ0FBRixDQUFOLEtBQWdCLEtBQUtBLE1BQUwsQ0FBYSxDQUFiLENBQXJCLEVBQXdDO0FBQ3ZDO0FBQ0EsT0FQMkIsQ0FTNUI7OztBQUNBLFVBQUssQ0FBQ0EsTUFBTSxDQUFDN0ksTUFBYixFQUFzQjtBQUNyQjZJLGNBQU0sR0FBRyxLQUFLQSxNQUFkO0FBQ0E7O0FBRURTLFlBQU0sR0FBR1QsTUFBTSxDQUFDc0UsSUFBUCxDQUFhLGlCQUFiLEVBQWtDLENBQWxDLENBQVQ7O0FBQ0EsV0FBS2tCLGFBQUwsQ0FBb0I7QUFDbkJuTixjQUFNLEVBQUVvSSxNQURXO0FBRW5CbEMscUJBQWEsRUFBRWtDLE1BRkk7QUFHbkJnQyxzQkFBYyxFQUFFL1AsQ0FBQyxDQUFDbUk7QUFIQyxPQUFwQjtBQUtBLEtBOXFCbUI7QUFnckJwQjZHLGVBQVcsRUFBRSxVQUFVSCxLQUFWLEVBQWtCO0FBQzlCLGFBQU9BLEtBQUssS0FBSyxLQUFWLEdBQWtCN08sQ0FBQyxFQUFuQixHQUF3QixLQUFLME8sSUFBTCxDQUFVWSxFQUFWLENBQWNULEtBQWQsQ0FBL0I7QUFDQSxLQWxyQm1CO0FBb3JCcEJnRixhQUFTLEVBQUUsVUFBVWhGLEtBQVYsRUFBa0I7QUFFNUI7QUFDQSxVQUFLLE9BQU9BLEtBQVAsS0FBaUIsUUFBdEIsRUFBaUM7QUFDaENBLGFBQUssR0FBRyxLQUFLRSxPQUFMLENBQWFGLEtBQWIsQ0FBb0IsS0FBS0UsT0FBTCxDQUFhSixNQUFiLENBQXFCLGFBQ2hEM08sQ0FBQyxDQUFDOFQsY0FBRixDQUFrQmpGLEtBQWxCLENBRGdELEdBQ3BCLElBREQsQ0FBcEIsQ0FBUjtBQUVBOztBQUVELGFBQU9BLEtBQVA7QUFDQSxLQTdyQm1CO0FBK3JCcEJ4RyxZQUFRLEVBQUUsWUFBVztBQUNwQixVQUFLLEtBQUttTCxHQUFWLEVBQWdCO0FBQ2YsYUFBS0EsR0FBTCxDQUFTQyxLQUFUO0FBQ0E7O0FBRUQsV0FBS3pDLE9BQUwsQ0FDRS9PLFVBREYsQ0FDYyxNQURkLEVBRUVzRyxHQUZGLENBRU8sS0FBS3RCLGNBRlo7QUFJQSxXQUFLOEgsT0FBTCxDQUNFOU0sVUFERixDQUNjLGVBRGQsRUFFRUYsY0FGRjtBQUlBLFdBQUsyTSxJQUFMLENBQVVwRixHQUFWLENBQWUsS0FBS2dJLE1BQXBCLEVBQTZCelAsSUFBN0IsQ0FBbUMsWUFBVztBQUM3QyxZQUFLN0IsQ0FBQyxDQUFDb0UsSUFBRixDQUFRLElBQVIsRUFBYyxpQkFBZCxDQUFMLEVBQXlDO0FBQ3hDcEUsV0FBQyxDQUFFLElBQUYsQ0FBRCxDQUFVaUQsTUFBVjtBQUNBLFNBRkQsTUFFTztBQUNOakQsV0FBQyxDQUFFLElBQUYsQ0FBRCxDQUFVaUMsVUFBVixDQUFzQixtQkFDckIsNkVBREQ7QUFFQTtBQUNELE9BUEQ7QUFTQSxXQUFLeU0sSUFBTCxDQUFVN00sSUFBVixDQUFnQixZQUFXO0FBQzFCLFlBQUkrTSxFQUFFLEdBQUc1TyxDQUFDLENBQUUsSUFBRixDQUFWO0FBQUEsWUFDQytULElBQUksR0FBR25GLEVBQUUsQ0FBQ3hLLElBQUgsQ0FBUyx1QkFBVCxDQURSOztBQUVBLFlBQUsyUCxJQUFMLEVBQVk7QUFDWG5GLFlBQUUsQ0FDQVMsSUFERixDQUNRLGVBRFIsRUFDeUIwRSxJQUR6QixFQUVFdkwsVUFGRixDQUVjLHVCQUZkO0FBR0EsU0FKRCxNQUlPO0FBQ05vRyxZQUFFLENBQUMzTSxVQUFILENBQWUsZUFBZjtBQUNBO0FBQ0QsT0FWRDtBQVlBLFdBQUtxUCxNQUFMLENBQVk5RSxJQUFaOztBQUVBLFVBQUssS0FBS25JLE9BQUwsQ0FBYW1KLFdBQWIsS0FBNkIsU0FBbEMsRUFBOEM7QUFDN0MsYUFBSzhELE1BQUwsQ0FBWXNCLEdBQVosQ0FBaUIsUUFBakIsRUFBMkIsRUFBM0I7QUFDQTtBQUNELEtBdHVCbUI7QUF3dUJwQnBKLFVBQU0sRUFBRSxVQUFVcUYsS0FBVixFQUFrQjtBQUN6QixVQUFJOUgsUUFBUSxHQUFHLEtBQUsxQyxPQUFMLENBQWEwQyxRQUE1Qjs7QUFDQSxVQUFLQSxRQUFRLEtBQUssS0FBbEIsRUFBMEI7QUFDekI7QUFDQTs7QUFFRCxVQUFLOEgsS0FBSyxLQUFLNUksU0FBZixFQUEyQjtBQUMxQmMsZ0JBQVEsR0FBRyxLQUFYO0FBQ0EsT0FGRCxNQUVPO0FBQ044SCxhQUFLLEdBQUcsS0FBS2dGLFNBQUwsQ0FBZ0JoRixLQUFoQixDQUFSOztBQUNBLFlBQUt4TSxLQUFLLENBQUN5QixPQUFOLENBQWVpRCxRQUFmLENBQUwsRUFBaUM7QUFDaENBLGtCQUFRLEdBQUcvRyxDQUFDLENBQUM4SixHQUFGLENBQU8vQyxRQUFQLEVBQWlCLFVBQVVpTixHQUFWLEVBQWdCO0FBQzNDLG1CQUFPQSxHQUFHLEtBQUtuRixLQUFSLEdBQWdCbUYsR0FBaEIsR0FBc0IsSUFBN0I7QUFDQSxXQUZVLENBQVg7QUFHQSxTQUpELE1BSU87QUFDTmpOLGtCQUFRLEdBQUcvRyxDQUFDLENBQUM4SixHQUFGLENBQU8sS0FBSzRFLElBQVosRUFBa0IsVUFBVUUsRUFBVixFQUFjb0YsR0FBZCxFQUFvQjtBQUNoRCxtQkFBT0EsR0FBRyxLQUFLbkYsS0FBUixHQUFnQm1GLEdBQWhCLEdBQXNCLElBQTdCO0FBQ0EsV0FGVSxDQUFYO0FBR0E7QUFDRDs7QUFDRCxXQUFLaE0sa0JBQUwsQ0FBeUJqQixRQUF6QjtBQUNBLEtBN3ZCbUI7QUErdkJwQjBDLFdBQU8sRUFBRSxVQUFVb0YsS0FBVixFQUFrQjtBQUMxQixVQUFJOUgsUUFBUSxHQUFHLEtBQUsxQyxPQUFMLENBQWEwQyxRQUE1Qjs7QUFDQSxVQUFLQSxRQUFRLEtBQUssSUFBbEIsRUFBeUI7QUFDeEI7QUFDQTs7QUFFRCxVQUFLOEgsS0FBSyxLQUFLNUksU0FBZixFQUEyQjtBQUMxQmMsZ0JBQVEsR0FBRyxJQUFYO0FBQ0EsT0FGRCxNQUVPO0FBQ044SCxhQUFLLEdBQUcsS0FBS2dGLFNBQUwsQ0FBZ0JoRixLQUFoQixDQUFSOztBQUNBLFlBQUs3TyxDQUFDLENBQUMwSyxPQUFGLENBQVdtRSxLQUFYLEVBQWtCOUgsUUFBbEIsTUFBaUMsQ0FBQyxDQUF2QyxFQUEyQztBQUMxQztBQUNBOztBQUNELFlBQUsxRSxLQUFLLENBQUN5QixPQUFOLENBQWVpRCxRQUFmLENBQUwsRUFBaUM7QUFDaENBLGtCQUFRLEdBQUcvRyxDQUFDLENBQUNpVSxLQUFGLENBQVMsQ0FBRXBGLEtBQUYsQ0FBVCxFQUFvQjlILFFBQXBCLEVBQStCK0gsSUFBL0IsRUFBWDtBQUNBLFNBRkQsTUFFTztBQUNOL0gsa0JBQVEsR0FBRyxDQUFFOEgsS0FBRixDQUFYO0FBQ0E7QUFDRDs7QUFDRCxXQUFLN0csa0JBQUwsQ0FBeUJqQixRQUF6QjtBQUNBLEtBbnhCbUI7QUFxeEJwQjZHLFFBQUksRUFBRSxVQUFVaUIsS0FBVixFQUFpQnRILEtBQWpCLEVBQXlCO0FBQzlCc0gsV0FBSyxHQUFHLEtBQUtnRixTQUFMLENBQWdCaEYsS0FBaEIsQ0FBUjs7QUFDQSxVQUFJekcsSUFBSSxHQUFHLElBQVg7QUFBQSxVQUNDZ0gsR0FBRyxHQUFHLEtBQUtWLElBQUwsQ0FBVVksRUFBVixDQUFjVCxLQUFkLENBRFA7QUFBQSxVQUVDZCxNQUFNLEdBQUdxQixHQUFHLENBQUN3QyxJQUFKLENBQVUsaUJBQVYsQ0FGVjtBQUFBLFVBR0NyQyxLQUFLLEdBQUcsS0FBS0MsZUFBTCxDQUFzQkosR0FBdEIsQ0FIVDtBQUFBLFVBSUMrRCxTQUFTLEdBQUc7QUFDWC9ELFdBQUcsRUFBRUEsR0FETTtBQUVYRyxhQUFLLEVBQUVBO0FBRkksT0FKYjtBQUFBLFVBUUN0QyxRQUFRLEdBQUcsVUFBVWlILEtBQVYsRUFBaUJDLE1BQWpCLEVBQTBCO0FBQ3BDLFlBQUtBLE1BQU0sS0FBSyxPQUFoQixFQUEwQjtBQUN6Qi9MLGNBQUksQ0FBQ2tKLE1BQUwsQ0FBWThDLElBQVosQ0FBa0IsS0FBbEIsRUFBeUIsSUFBekI7QUFDQTs7QUFFRGhNLFlBQUksQ0FBQ0UsWUFBTCxDQUFtQjhHLEdBQW5CLEVBQXdCLGlCQUF4Qjs7QUFDQUcsYUFBSyxDQUFDdE4sVUFBTixDQUFrQixXQUFsQjs7QUFFQSxZQUFLaVMsS0FBSyxLQUFLOUwsSUFBSSxDQUFDb0wsR0FBcEIsRUFBMEI7QUFDekIsaUJBQU9wTCxJQUFJLENBQUNvTCxHQUFaO0FBQ0E7QUFDRCxPQW5CRixDQUY4QixDQXVCOUI7OztBQUNBLFVBQUssS0FBSzNGLFFBQUwsQ0FBZUUsTUFBTSxDQUFFLENBQUYsQ0FBckIsQ0FBTCxFQUFvQztBQUNuQztBQUNBOztBQUVELFdBQUt5RixHQUFMLEdBQVd4VCxDQUFDLENBQUNxVSxJQUFGLENBQVEsS0FBS0MsYUFBTCxDQUFvQnZHLE1BQXBCLEVBQTRCeEcsS0FBNUIsRUFBbUM0TCxTQUFuQyxDQUFSLENBQVgsQ0E1QjhCLENBOEI5QjtBQUNBO0FBQ0E7O0FBQ0EsVUFBSyxLQUFLSyxHQUFMLElBQVksS0FBS0EsR0FBTCxDQUFTZSxVQUFULEtBQXdCLFVBQXpDLEVBQXNEO0FBQ3JELGFBQUszSixTQUFMLENBQWdCd0UsR0FBaEIsRUFBcUIsaUJBQXJCOztBQUNBRyxhQUFLLENBQUNGLElBQU4sQ0FBWSxXQUFaLEVBQXlCLE1BQXpCO0FBRUEsYUFBS21FLEdBQUwsQ0FDRWdCLElBREYsQ0FDUSxVQUFVQyxRQUFWLEVBQW9CTixNQUFwQixFQUE0QkQsS0FBNUIsRUFBb0M7QUFFMUM7QUFDQTtBQUNBeEksb0JBQVUsQ0FBRSxZQUFXO0FBQ3RCNkQsaUJBQUssQ0FBQ21GLElBQU4sQ0FBWUQsUUFBWjs7QUFDQXJNLGdCQUFJLENBQUNILFFBQUwsQ0FBZSxNQUFmLEVBQXVCVixLQUF2QixFQUE4QjRMLFNBQTlCOztBQUVBbEcsb0JBQVEsQ0FBRWlILEtBQUYsRUFBU0MsTUFBVCxDQUFSO0FBQ0EsV0FMUyxFQUtQLENBTE8sQ0FBVjtBQU1BLFNBWEYsRUFZRVEsSUFaRixDQVlRLFVBQVVULEtBQVYsRUFBaUJDLE1BQWpCLEVBQTBCO0FBRWhDO0FBQ0E7QUFDQXpJLG9CQUFVLENBQUUsWUFBVztBQUN0QnVCLG9CQUFRLENBQUVpSCxLQUFGLEVBQVNDLE1BQVQsQ0FBUjtBQUNBLFdBRlMsRUFFUCxDQUZPLENBQVY7QUFHQSxTQW5CRjtBQW9CQTtBQUNELEtBLzBCbUI7QUFpMUJwQkcsaUJBQWEsRUFBRSxVQUFVdkcsTUFBVixFQUFrQnhHLEtBQWxCLEVBQXlCNEwsU0FBekIsRUFBcUM7QUFDbkQsVUFBSS9LLElBQUksR0FBRyxJQUFYO0FBQ0EsYUFBTztBQUVOO0FBQ0E7QUFDQXdNLFdBQUcsRUFBRTdHLE1BQU0sQ0FBQ3NCLElBQVAsQ0FBYSxNQUFiLEVBQXNCbEIsT0FBdEIsQ0FBK0IsTUFBL0IsRUFBdUMsRUFBdkMsQ0FKQztBQUtOMEcsa0JBQVUsRUFBRSxVQUFVWCxLQUFWLEVBQWlCWSxRQUFqQixFQUE0QjtBQUN2QyxpQkFBTzFNLElBQUksQ0FBQ0gsUUFBTCxDQUFlLFlBQWYsRUFBNkJWLEtBQTdCLEVBQ052SCxDQUFDLENBQUMwQixNQUFGLENBQVU7QUFBRXdTLGlCQUFLLEVBQUVBLEtBQVQ7QUFBZ0JhLHdCQUFZLEVBQUVEO0FBQTlCLFdBQVYsRUFBb0QzQixTQUFwRCxDQURNLENBQVA7QUFFQTtBQVJLLE9BQVA7QUFVQSxLQTcxQm1CO0FBKzFCcEIzRCxtQkFBZSxFQUFFLFVBQVVKLEdBQVYsRUFBZ0I7QUFDaEMsVUFBSXROLEVBQUUsR0FBRzlCLENBQUMsQ0FBRW9QLEdBQUYsQ0FBRCxDQUFTQyxJQUFULENBQWUsZUFBZixDQUFUO0FBQ0EsYUFBTyxLQUFLL0ssT0FBTCxDQUFhc04sSUFBYixDQUFtQixLQUFLZixpQkFBTCxDQUF3QixNQUFNL08sRUFBOUIsQ0FBbkIsQ0FBUDtBQUNBO0FBbDJCbUIsR0FBckIsRUFIbUIsQ0F3MkJuQjtBQUNBOztBQUNBLE1BQUs5QixDQUFDLENBQUNnVixZQUFGLEtBQW1CLEtBQXhCLEVBQWdDO0FBRS9CO0FBQ0FoVixLQUFDLENBQUNtRCxNQUFGLENBQVUsU0FBVixFQUFxQm5ELENBQUMsQ0FBQ0MsRUFBRixDQUFLeU8sSUFBMUIsRUFBZ0M7QUFDL0JGLGtCQUFZLEVBQUUsWUFBVztBQUN4QixhQUFLekosV0FBTCxDQUFrQlAsU0FBbEI7O0FBQ0EsYUFBS29HLFNBQUwsQ0FBZ0IsS0FBSzhELElBQXJCLEVBQTJCLFFBQTNCO0FBQ0E7QUFKOEIsS0FBaEM7QUFNQTs7QUFFRCxTQUFPMU8sQ0FBQyxDQUFDQyxFQUFGLENBQUt5TyxJQUFaO0FBRUMsQ0ExNEJELEU7Ozs7Ozs7Ozs7OztBQ2xCQTtBQUNhOztBQUViLElBQUl1RyxHQUFHLEdBQUcsNEJBQVY7QUFDQSxJQUFJQyxTQUFTLEdBQUcsa0RBQWhCO0FBQ0EsSUFBSUMsT0FBTyxHQUFHLE9BQU9DLEtBQVAsS0FBaUIsV0FBakIsR0FBK0I7QUFBQzNOLE9BQUssRUFBRTtBQUFDLHVCQUFtQjtBQUFwQjtBQUFSLENBQS9CLEdBQWlFLElBQUkyTixLQUFKLEVBQS9FO0FBQ0EsSUFBSUMsaUJBQWlCLElBQUcsZ0JBQWdCRixPQUFPLENBQUMxTixLQUEzQixDQUFyQjtBQUNBLElBQUk2TixzQkFBc0IsSUFBRyxxQkFBcUJILE9BQU8sQ0FBQzFOLEtBQWhDLENBQTFCO0FBQ0EsSUFBSThOLFdBQVcsSUFBRyxxQkFBcUJKLE9BQU8sQ0FBQzFOLEtBQWhDLENBQWY7QUFDQSxJQUFJK04sa0JBQWtCLEdBQUcsT0FBT0wsT0FBTyxDQUFDTSxVQUFmLEtBQThCLFFBQXZEO0FBQ0EsSUFBSUMsa0JBQWtCLEdBQUdQLE9BQU8sQ0FBQ1EsWUFBakM7QUFDQSxJQUFJQyxrQkFBa0IsR0FBR1QsT0FBTyxDQUFDVSxZQUFqQztBQUNBLElBQUlDLGVBQWUsR0FBRyxLQUF0Qjs7QUFFQSxTQUFTQyxpQkFBVCxDQUEyQkMsQ0FBM0IsRUFBOEJDLENBQTlCLEVBQWlDO0FBQ2hDLFNBQVEseUVBQXlFRCxDQUF6RSxHQUE2RSxZQUE3RSxHQUE0RkMsQ0FBNUYsR0FBZ0csZ0JBQXhHO0FBQ0E7O0FBRUQsU0FBU0Msa0JBQVQsQ0FBNEJDLEVBQTVCLEVBQWdDO0FBQy9CLE1BQUlBLEVBQUUsQ0FBQ0MsTUFBSCxJQUFhLENBQUNaLGtCQUFkLElBQW9DN04sTUFBTSxDQUFDME8sV0FBL0MsRUFBNEQ7QUFDM0QsUUFBSUMsRUFBRSxHQUFHM08sTUFBTSxDQUFDME8sV0FBUCxDQUFtQnpNLENBQTVCLENBRDJELENBRTNEOztBQUNBLFFBQUksQ0FBQ3VNLEVBQUUsQ0FBQ0csRUFBRSxDQUFDQyxFQUFKLENBQUgsSUFBYyxDQUFDSixFQUFFLENBQUNHLEVBQUUsQ0FBQ0MsRUFBSixDQUFGLENBQVVDLE1BQTdCLEVBQXFDO0FBQ3BDO0FBQ0FGLFFBQUUsQ0FBQ0csT0FBSCxDQUFXTixFQUFYLEVBQWU7QUFBQ08sZ0JBQVEsRUFBRTtBQUFYLE9BQWY7QUFDQTs7QUFFRCxRQUFJLENBQUNQLEVBQUUsQ0FBQ0csRUFBRSxDQUFDQyxFQUFKLENBQUYsQ0FBVUksTUFBZixFQUF1QjtBQUN0QjtBQUNBUixRQUFFLENBQUNHLEVBQUUsQ0FBQ0MsRUFBSixDQUFGLENBQVVLLFNBQVYsR0FBc0IsS0FBdEI7QUFDQU4sUUFBRSxDQUFDRyxPQUFILENBQVdOLEVBQVgsRUFBZTtBQUFDTyxnQkFBUSxFQUFFO0FBQVgsT0FBZjtBQUNBLEtBWjBELENBYzNEOzs7QUFDQVAsTUFBRSxDQUFDVixVQUFILEdBQWdCVSxFQUFFLENBQUNHLEVBQUUsQ0FBQ0MsRUFBSixDQUFGLENBQVVJLE1BQVYsSUFBb0JSLEVBQUUsQ0FBQ1UsR0FBdkM7QUFDQTtBQUNEOztBQUVELFNBQVNDLFFBQVQsQ0FBa0JYLEVBQWxCLEVBQXNCO0FBQ3JCLE1BQUkxTyxLQUFLLEdBQUdzUCxnQkFBZ0IsQ0FBQ1osRUFBRCxDQUFoQixDQUFxQmEsVUFBakM7QUFDQSxNQUFJQyxNQUFKO0FBQ0EsTUFBSUMsS0FBSyxHQUFHLEVBQVo7O0FBQ0EsU0FBTyxDQUFDRCxNQUFNLEdBQUcvQixTQUFTLENBQUNpQyxJQUFWLENBQWUxUCxLQUFmLENBQVYsTUFBcUMsSUFBNUMsRUFBa0Q7QUFDakR5UCxTQUFLLENBQUNELE1BQU0sQ0FBQyxDQUFELENBQVAsQ0FBTCxHQUFtQkEsTUFBTSxDQUFDLENBQUQsQ0FBekI7QUFDQTs7QUFDRCxTQUFPQyxLQUFQO0FBQ0E7O0FBRUQsU0FBU0UsY0FBVCxDQUF3QkMsR0FBeEIsRUFBNkJDLEtBQTdCLEVBQW9DOUUsTUFBcEMsRUFBNEM7QUFDM0M7QUFDQSxNQUFJK0UsV0FBVyxHQUFHeEIsaUJBQWlCLENBQUN1QixLQUFLLElBQUksQ0FBVixFQUFhOUUsTUFBTSxJQUFJLENBQXZCLENBQW5DLENBRjJDLENBSTNDOztBQUNBLE1BQUlrRCxrQkFBa0IsQ0FBQzdQLElBQW5CLENBQXdCd1IsR0FBeEIsRUFBNkIsS0FBN0IsTUFBd0NFLFdBQTVDLEVBQXlEO0FBQ3hEM0Isc0JBQWtCLENBQUMvUCxJQUFuQixDQUF3QndSLEdBQXhCLEVBQTZCLEtBQTdCLEVBQW9DRSxXQUFwQztBQUNBO0FBQ0Q7O0FBRUQsU0FBU0MsWUFBVCxDQUFzQkgsR0FBdEIsRUFBMkJsTCxRQUEzQixFQUFxQztBQUNwQztBQUNBO0FBQ0EsTUFBSWtMLEdBQUcsQ0FBQ0ksWUFBUixFQUFzQjtBQUNyQnRMLFlBQVEsQ0FBQ2tMLEdBQUQsQ0FBUjtBQUNBLEdBRkQsTUFFTztBQUNOM0wsY0FBVSxDQUFDOEwsWUFBRCxFQUFlLEdBQWYsRUFBb0JILEdBQXBCLEVBQXlCbEwsUUFBekIsQ0FBVjtBQUNBO0FBQ0Q7O0FBRUQsU0FBU3VMLE1BQVQsQ0FBZ0J2QixFQUFoQixFQUFvQjtBQUNuQixNQUFJMU8sS0FBSyxHQUFHcVAsUUFBUSxDQUFDWCxFQUFELENBQXBCO0FBQ0EsTUFBSXdCLEdBQUcsR0FBR3hCLEVBQUUsQ0FBQ2xCLEdBQUQsQ0FBWjtBQUNBeE4sT0FBSyxDQUFDLFlBQUQsQ0FBTCxHQUFzQkEsS0FBSyxDQUFDLFlBQUQsQ0FBTCxJQUF1QixNQUE3QyxDQUhtQixDQUdrQztBQUVyRDs7QUFDQSxNQUFJLENBQUNrUSxHQUFHLENBQUNOLEdBQVQsRUFBYztBQUNiO0FBQ0EsUUFBSTVQLEtBQUssQ0FBQyxZQUFELENBQUwsS0FBd0IsTUFBNUIsRUFBb0M7QUFDbkM7QUFDQSxLQUpZLENBTWI7OztBQUNBLFFBQ0MsQ0FBQ2tRLEdBQUcsQ0FBQ0MsUUFBTCxJQUFpQjtBQUNqQnZDLHFCQURBLElBQ3FCO0FBQ3JCLEtBQUM1TixLQUFLLENBQUMsaUJBQUQsQ0FIUCxDQUcyQjtBQUgzQixNQUlFO0FBQ0Q7QUFDQTtBQUNELEdBcEJrQixDQXNCbkI7OztBQUNBLE1BQUksQ0FBQ2tRLEdBQUcsQ0FBQ04sR0FBVCxFQUFjO0FBQ2JNLE9BQUcsQ0FBQ04sR0FBSixHQUFVLElBQUlqQyxLQUFKLENBQVVlLEVBQUUsQ0FBQ21CLEtBQWIsRUFBb0JuQixFQUFFLENBQUMzRCxNQUF2QixDQUFWO0FBQ0FtRixPQUFHLENBQUNOLEdBQUosQ0FBUWpCLE1BQVIsR0FBaUJWLGtCQUFrQixDQUFDN1AsSUFBbkIsQ0FBd0JzUSxFQUF4QixFQUE0QixpQkFBNUIsS0FBa0RBLEVBQUUsQ0FBQ0MsTUFBdEU7QUFDQXVCLE9BQUcsQ0FBQ04sR0FBSixDQUFRUixHQUFSLEdBQWNuQixrQkFBa0IsQ0FBQzdQLElBQW5CLENBQXdCc1EsRUFBeEIsRUFBNEIsY0FBNUIsS0FBK0NBLEVBQUUsQ0FBQ1UsR0FBaEUsQ0FIYSxDQUtiO0FBQ0E7O0FBQ0FqQixzQkFBa0IsQ0FBQy9QLElBQW5CLENBQXdCc1EsRUFBeEIsRUFBNEIsY0FBNUIsRUFBNENBLEVBQUUsQ0FBQ1UsR0FBL0M7O0FBQ0EsUUFBSVYsRUFBRSxDQUFDQyxNQUFQLEVBQWU7QUFDZFIsd0JBQWtCLENBQUMvUCxJQUFuQixDQUF3QnNRLEVBQXhCLEVBQTRCLGlCQUE1QixFQUErQ0EsRUFBRSxDQUFDQyxNQUFsRDtBQUNBOztBQUVEZ0Isa0JBQWMsQ0FBQ2pCLEVBQUQsRUFBS0EsRUFBRSxDQUFDc0IsWUFBSCxJQUFtQnRCLEVBQUUsQ0FBQ21CLEtBQTNCLEVBQWtDbkIsRUFBRSxDQUFDMEIsYUFBSCxJQUFvQjFCLEVBQUUsQ0FBQzNELE1BQXpELENBQWQsQ0FaYSxDQWNiOztBQUNBLFFBQUkyRCxFQUFFLENBQUNDLE1BQVAsRUFBZTtBQUNkRCxRQUFFLENBQUNDLE1BQUgsR0FBWSxFQUFaO0FBQ0E7O0FBQ0QsUUFBSTtBQUNIMEIsbUJBQWEsQ0FBQzNCLEVBQUQsQ0FBYjtBQUNBLEtBRkQsQ0FFRSxPQUFPNEIsR0FBUCxFQUFZO0FBQ2IsVUFBSXBRLE1BQU0sQ0FBQ3FRLE9BQVgsRUFBb0I7QUFDbkJBLGVBQU8sQ0FBQ0MsSUFBUixDQUFhLGdDQUFiO0FBQ0E7QUFDRDtBQUNEOztBQUVEL0Isb0JBQWtCLENBQUN5QixHQUFHLENBQUNOLEdBQUwsQ0FBbEI7QUFFQWxCLElBQUUsQ0FBQzFPLEtBQUgsQ0FBU3lRLGVBQVQsR0FBMkIsV0FBWSxDQUFDUCxHQUFHLENBQUNOLEdBQUosQ0FBUTVCLFVBQVIsSUFBc0JrQyxHQUFHLENBQUNOLEdBQUosQ0FBUVIsR0FBL0IsRUFBb0MxSSxPQUFwQyxDQUE0QyxJQUE1QyxFQUFrRCxLQUFsRCxDQUFaLEdBQXdFLEtBQW5HO0FBQ0FnSSxJQUFFLENBQUMxTyxLQUFILENBQVMwUSxrQkFBVCxHQUE4QjFRLEtBQUssQ0FBQyxpQkFBRCxDQUFMLElBQTRCLFFBQTFEO0FBQ0EwTyxJQUFFLENBQUMxTyxLQUFILENBQVMyUSxnQkFBVCxHQUE0QixXQUE1QjtBQUNBakMsSUFBRSxDQUFDMU8sS0FBSCxDQUFTNFEsZ0JBQVQsR0FBNEIsYUFBNUI7O0FBRUEsTUFBSSxhQUFhclcsSUFBYixDQUFrQnlGLEtBQUssQ0FBQyxZQUFELENBQXZCLENBQUosRUFBNEM7QUFDM0MrUCxnQkFBWSxDQUFDRyxHQUFHLENBQUNOLEdBQUwsRUFBVSxZQUFZO0FBQ2pDLFVBQUlNLEdBQUcsQ0FBQ04sR0FBSixDQUFRSSxZQUFSLEdBQXVCdEIsRUFBRSxDQUFDbUIsS0FBMUIsSUFBbUNLLEdBQUcsQ0FBQ04sR0FBSixDQUFRUSxhQUFSLEdBQXdCMUIsRUFBRSxDQUFDM0QsTUFBbEUsRUFBMEU7QUFDekUyRCxVQUFFLENBQUMxTyxLQUFILENBQVM2USxjQUFULEdBQTBCLFNBQTFCO0FBQ0EsT0FGRCxNQUVPO0FBQ05uQyxVQUFFLENBQUMxTyxLQUFILENBQVM2USxjQUFULEdBQTBCLE1BQTFCO0FBQ0E7QUFDRCxLQU5XLENBQVo7QUFPQSxHQVJELE1BUU87QUFDTm5DLE1BQUUsQ0FBQzFPLEtBQUgsQ0FBUzZRLGNBQVQsR0FBMEI3USxLQUFLLENBQUMsWUFBRCxDQUFMLENBQW9CMEcsT0FBcEIsQ0FBNEIsTUFBNUIsRUFBb0MsTUFBcEMsRUFBNENBLE9BQTVDLENBQW9ELE1BQXBELEVBQTRELFdBQTVELENBQTFCO0FBQ0E7O0FBRURxSixjQUFZLENBQUNHLEdBQUcsQ0FBQ04sR0FBTCxFQUFVLFVBQVVBLEdBQVYsRUFBZTtBQUNwQ0Qsa0JBQWMsQ0FBQ2pCLEVBQUQsRUFBS2tCLEdBQUcsQ0FBQ0ksWUFBVCxFQUF1QkosR0FBRyxDQUFDUSxhQUEzQixDQUFkO0FBQ0EsR0FGVyxDQUFaO0FBR0E7O0FBRUQsU0FBU0MsYUFBVCxDQUF1QjNCLEVBQXZCLEVBQTJCO0FBQzFCLE1BQUlvQyxXQUFXLEdBQUc7QUFDakI3UixPQUFHLEVBQUUsU0FBU0EsR0FBVCxDQUFhOUIsSUFBYixFQUFtQjtBQUN2QixhQUFPdVIsRUFBRSxDQUFDbEIsR0FBRCxDQUFGLENBQVFvQyxHQUFSLENBQVl6UyxJQUFJLEdBQUdBLElBQUgsR0FBVSxLQUExQixDQUFQO0FBQ0EsS0FIZ0I7QUFJakI0VCxPQUFHLEVBQUUsU0FBU0EsR0FBVCxDQUFhM1QsS0FBYixFQUFvQkQsSUFBcEIsRUFBMEI7QUFDOUJ1UixRQUFFLENBQUNsQixHQUFELENBQUYsQ0FBUW9DLEdBQVIsQ0FBWXpTLElBQUksR0FBR0EsSUFBSCxHQUFVLEtBQTFCLElBQW1DQyxLQUFuQztBQUNBK1Esd0JBQWtCLENBQUMvUCxJQUFuQixDQUF3QnNRLEVBQXhCLEVBQTZCLGNBQWN2UixJQUEzQyxFQUFrREMsS0FBbEQsRUFGOEIsQ0FFNEI7O0FBQzFENlMsWUFBTSxDQUFDdkIsRUFBRCxDQUFOO0FBQ0EsYUFBT3RSLEtBQVA7QUFDQTtBQVRnQixHQUFsQjtBQVdBNFQsUUFBTSxDQUFDQyxjQUFQLENBQXNCdkMsRUFBdEIsRUFBMEIsS0FBMUIsRUFBaUNvQyxXQUFqQztBQUNBRSxRQUFNLENBQUNDLGNBQVAsQ0FBc0J2QyxFQUF0QixFQUEwQixZQUExQixFQUF3QztBQUN2Q3pQLE9BQUcsRUFBRSxZQUFZO0FBQUUsYUFBTzZSLFdBQVcsQ0FBQzdSLEdBQVosQ0FBZ0IsWUFBaEIsQ0FBUDtBQUF1QztBQURuQixHQUF4QztBQUdBK1IsUUFBTSxDQUFDQyxjQUFQLENBQXNCdkMsRUFBdEIsRUFBMEIsUUFBMUIsRUFBb0M7QUFDbkN6UCxPQUFHLEVBQUUsWUFBWTtBQUFFLGFBQU82UixXQUFXLENBQUM3UixHQUFaLENBQWdCLFFBQWhCLENBQVA7QUFBbUMsS0FEbkI7QUFFbkM4UixPQUFHLEVBQUUsVUFBVUcsRUFBVixFQUFjO0FBQUUsYUFBT0osV0FBVyxDQUFDQyxHQUFaLENBQWdCRyxFQUFoQixFQUFvQixRQUFwQixDQUFQO0FBQXVDO0FBRnpCLEdBQXBDO0FBSUE7O0FBRUQsU0FBU0MsZ0JBQVQsR0FBNEI7QUFDM0IsV0FBU0MsZ0JBQVQsQ0FBMEIxQyxFQUExQixFQUE4Qi9TLElBQTlCLEVBQW9DO0FBQ25DLFdBQU8rUyxFQUFFLENBQUNsQixHQUFELENBQUYsSUFBV2tCLEVBQUUsQ0FBQ2xCLEdBQUQsQ0FBRixDQUFRb0MsR0FBbkIsS0FBMkJqVSxJQUFJLEtBQUssS0FBVCxJQUFrQkEsSUFBSSxLQUFLLFFBQXRELElBQWtFK1MsRUFBRSxDQUFDbEIsR0FBRCxDQUFGLENBQVFvQyxHQUExRSxHQUFnRmxCLEVBQXZGO0FBQ0E7O0FBQ0QsTUFBSSxDQUFDYixzQkFBTCxFQUE2QjtBQUM1QndELG9CQUFnQixDQUFDeFcsU0FBakIsQ0FBMkJxVCxZQUEzQixHQUEwQyxVQUFVdlMsSUFBVixFQUFnQjtBQUN6RCxhQUFPc1Msa0JBQWtCLENBQUM3UCxJQUFuQixDQUF3QmdULGdCQUFnQixDQUFDLElBQUQsRUFBT3pWLElBQVAsQ0FBeEMsRUFBc0RBLElBQXRELENBQVA7QUFDQSxLQUZEOztBQUlBMFYsb0JBQWdCLENBQUN4VyxTQUFqQixDQUEyQnVULFlBQTNCLEdBQTBDLFVBQVV6UyxJQUFWLEVBQWdCeUIsS0FBaEIsRUFBdUI7QUFDaEUsYUFBTytRLGtCQUFrQixDQUFDL1AsSUFBbkIsQ0FBd0JnVCxnQkFBZ0IsQ0FBQyxJQUFELEVBQU96VixJQUFQLENBQXhDLEVBQXNEQSxJQUF0RCxFQUE0RDJWLE1BQU0sQ0FBQ2xVLEtBQUQsQ0FBbEUsQ0FBUDtBQUNBLEtBRkQ7QUFHQTtBQUNEOztBQUVELFNBQVNtVSxHQUFULENBQWFDLElBQWIsRUFBbUJDLElBQW5CLEVBQXlCO0FBQ3hCLE1BQUlDLGFBQWEsR0FBRyxDQUFDckQsZUFBRCxJQUFvQixDQUFDbUQsSUFBekM7QUFDQUMsTUFBSSxHQUFHQSxJQUFJLElBQUksRUFBZjtBQUNBRCxNQUFJLEdBQUdBLElBQUksSUFBSSxLQUFmOztBQUVBLE1BQUszRCxzQkFBc0IsSUFBSSxDQUFDNEQsSUFBSSxDQUFDdEIsUUFBakMsSUFBOEMsQ0FBQ3JDLFdBQW5ELEVBQWdFO0FBQy9ELFdBQU8sS0FBUDtBQUNBLEdBUHVCLENBU3hCOzs7QUFDQSxNQUFJMEQsSUFBSSxLQUFLLEtBQWIsRUFBb0I7QUFDbkJBLFFBQUksR0FBRzdYLFFBQVEsQ0FBQ2dZLG9CQUFULENBQThCLEtBQTlCLENBQVA7QUFDQSxHQUZELE1BRU8sSUFBSSxPQUFPSCxJQUFQLEtBQWdCLFFBQXBCLEVBQThCO0FBQ3BDQSxRQUFJLEdBQUc3WCxRQUFRLENBQUNpWSxnQkFBVCxDQUEwQkosSUFBMUIsQ0FBUDtBQUNBLEdBRk0sTUFFQSxJQUFJLEVBQUUsWUFBWUEsSUFBZCxDQUFKLEVBQXlCO0FBQy9CQSxRQUFJLEdBQUcsQ0FBQ0EsSUFBRCxDQUFQO0FBQ0EsR0FoQnVCLENBa0J4Qjs7O0FBQ0EsT0FBSyxJQUFJbFcsQ0FBQyxHQUFHLENBQWIsRUFBZ0JBLENBQUMsR0FBR2tXLElBQUksQ0FBQ3hVLE1BQXpCLEVBQWlDMUIsQ0FBQyxFQUFsQyxFQUFzQztBQUNyQ2tXLFFBQUksQ0FBQ2xXLENBQUQsQ0FBSixDQUFRa1MsR0FBUixJQUFlZ0UsSUFBSSxDQUFDbFcsQ0FBRCxDQUFKLENBQVFrUyxHQUFSLEtBQWdCO0FBQzlCMkMsY0FBUSxFQUFFc0IsSUFBSSxDQUFDdEI7QUFEZSxLQUEvQjtBQUdBRixVQUFNLENBQUN1QixJQUFJLENBQUNsVyxDQUFELENBQUwsQ0FBTjtBQUNBOztBQUVELE1BQUlvVyxhQUFKLEVBQW1CO0FBQ2xCL1gsWUFBUSxDQUFDRyxJQUFULENBQWMrWCxnQkFBZCxDQUErQixNQUEvQixFQUF1QyxVQUFVQyxDQUFWLEVBQWE7QUFDbkQsVUFBSUEsQ0FBQyxDQUFDNVQsTUFBRixDQUFTNlQsT0FBVCxLQUFxQixLQUF6QixFQUFnQztBQUMvQlIsV0FBRyxDQUFDTyxDQUFDLENBQUM1VCxNQUFILEVBQVc7QUFDYmlTLGtCQUFRLEVBQUVzQixJQUFJLENBQUN0QjtBQURGLFNBQVgsQ0FBSDtBQUdBO0FBQ0QsS0FORCxFQU1HLElBTkg7QUFPQTlCLG1CQUFlLEdBQUcsSUFBbEI7QUFDQW1ELFFBQUksR0FBRyxLQUFQLENBVGtCLENBU0o7QUFDZCxHQXBDdUIsQ0FzQ3hCOzs7QUFDQSxNQUFJQyxJQUFJLENBQUNPLE9BQVQsRUFBa0I7QUFDakI5UixVQUFNLENBQUMyUixnQkFBUCxDQUF3QixRQUF4QixFQUFrQ04sR0FBRyxDQUFDVSxJQUFKLENBQVMsSUFBVCxFQUFlVCxJQUFmLEVBQXFCO0FBQ3REckIsY0FBUSxFQUFFc0IsSUFBSSxDQUFDdEI7QUFEdUMsS0FBckIsQ0FBbEM7QUFHQTtBQUNEOztBQUVEb0IsR0FBRyxDQUFDM0QsaUJBQUosR0FBd0JBLGlCQUF4QjtBQUNBMkQsR0FBRyxDQUFDMUQsc0JBQUosR0FBNkJBLHNCQUE3QjtBQUVBc0QsZ0JBQWdCO0FBRWhCZSxNQUFNLENBQUNDLE9BQVAsR0FBaUJaLEdBQWpCLEM7Ozs7Ozs7Ozs7O0FDdE9BO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUNBO0FBQ0E7O0FBQUUsV0FBU2xaLE9BQVQsRUFBa0I7QUFDaEI7O0FBQ0EsTUFBSSxJQUFKLEVBQWdEO0FBQzVDQyxxQ0FBTyxDQUFDLDJDQUFELENBQUQsb0NBQWFELE9BQWI7QUFBQTtBQUFBO0FBQUEsb0dBQU47QUFDSCxHQUZELE1BRU8sRUFJTjtBQUVKLENBVkMsRUFVQSxVQUFTRSxDQUFULEVBQVk7QUFDVjs7QUFDQSxNQUFJNlosS0FBSyxHQUFHbFMsTUFBTSxDQUFDa1MsS0FBUCxJQUFnQixFQUE1Qjs7QUFFQUEsT0FBSyxHQUFJLFlBQVc7QUFFaEIsUUFBSUMsV0FBVyxHQUFHLENBQWxCOztBQUVBLGFBQVNELEtBQVQsQ0FBZXZWLE9BQWYsRUFBd0J3USxRQUF4QixFQUFrQztBQUU5QixVQUFJbEwsQ0FBQyxHQUFHLElBQVI7QUFBQSxVQUFjbVEsWUFBZDs7QUFFQW5RLE9BQUMsQ0FBQ29RLFFBQUYsR0FBYTtBQUNUQyxxQkFBYSxFQUFFLElBRE47QUFFVEMsc0JBQWMsRUFBRSxLQUZQO0FBR1RDLG9CQUFZLEVBQUVuYSxDQUFDLENBQUNzRSxPQUFELENBSE47QUFJVDhWLGtCQUFVLEVBQUVwYSxDQUFDLENBQUNzRSxPQUFELENBSko7QUFLVCtWLGNBQU0sRUFBRSxJQUxDO0FBTVRDLGdCQUFRLEVBQUUsSUFORDtBQU9UQyxpQkFBUyxFQUFFLGtGQVBGO0FBUVRDLGlCQUFTLEVBQUUsMEVBUkY7QUFTVEMsZ0JBQVEsRUFBRSxLQVREO0FBVVRDLHFCQUFhLEVBQUUsSUFWTjtBQVdUQyxrQkFBVSxFQUFFLEtBWEg7QUFZVEMscUJBQWEsRUFBRSxNQVpOO0FBYVRDLGVBQU8sRUFBRSxNQWJBO0FBY1RDLG9CQUFZLEVBQUUsVUFBU0MsTUFBVCxFQUFpQmhZLENBQWpCLEVBQW9CO0FBQzlCLGlCQUFPL0MsQ0FBQyxDQUFDLDBCQUFELENBQUQsQ0FBOEJnYixJQUE5QixDQUFtQ2pZLENBQUMsR0FBRyxDQUF2QyxDQUFQO0FBQ0gsU0FoQlE7QUFpQlRrWSxZQUFJLEVBQUUsS0FqQkc7QUFrQlRDLGlCQUFTLEVBQUUsWUFsQkY7QUFtQlRDLGlCQUFTLEVBQUUsSUFuQkY7QUFvQlRoTyxjQUFNLEVBQUUsUUFwQkM7QUFxQlRpTyxvQkFBWSxFQUFFLElBckJMO0FBc0JUQyxZQUFJLEVBQUUsS0F0Qkc7QUF1QlRDLHFCQUFhLEVBQUUsS0F2Qk47QUF3QlRDLHFCQUFhLEVBQUUsS0F4Qk47QUF5QlRDLGdCQUFRLEVBQUUsSUF6QkQ7QUEwQlRDLG9CQUFZLEVBQUUsQ0ExQkw7QUEyQlRDLGdCQUFRLEVBQUUsVUEzQkQ7QUE0QlRDLG1CQUFXLEVBQUUsS0E1Qko7QUE2QlRDLG9CQUFZLEVBQUUsSUE3Qkw7QUE4QlRDLG9CQUFZLEVBQUUsSUE5Qkw7QUErQlRDLHdCQUFnQixFQUFFLEtBL0JUO0FBZ0NUQyxpQkFBUyxFQUFFLFFBaENGO0FBaUNUQyxrQkFBVSxFQUFFLElBakNIO0FBa0NUQyxZQUFJLEVBQUUsQ0FsQ0c7QUFtQ1RDLFdBQUcsRUFBRSxLQW5DSTtBQW9DVEMsYUFBSyxFQUFFLEVBcENFO0FBcUNUQyxvQkFBWSxFQUFFLENBckNMO0FBc0NUQyxvQkFBWSxFQUFFLENBdENMO0FBdUNUQyxzQkFBYyxFQUFFLENBdkNQO0FBd0NUQyxhQUFLLEVBQUUsR0F4Q0U7QUF5Q1RDLGFBQUssRUFBRSxJQXpDRTtBQTBDVEMsb0JBQVksRUFBRSxLQTFDTDtBQTJDVEMsaUJBQVMsRUFBRSxJQTNDRjtBQTRDVEMsc0JBQWMsRUFBRSxDQTVDUDtBQTZDVEMsY0FBTSxFQUFFLElBN0NDO0FBOENUQyxvQkFBWSxFQUFFLElBOUNMO0FBK0NUQyxxQkFBYSxFQUFFLEtBL0NOO0FBZ0RUQyxnQkFBUSxFQUFFLEtBaEREO0FBaURUQyx1QkFBZSxFQUFFLEtBakRSO0FBa0RUQyxzQkFBYyxFQUFFLElBbERQO0FBbURUQyxjQUFNLEVBQUU7QUFuREMsT0FBYjtBQXNEQXRULE9BQUMsQ0FBQ3VULFFBQUYsR0FBYTtBQUNUQyxpQkFBUyxFQUFFLEtBREY7QUFFVEMsZ0JBQVEsRUFBRSxLQUZEO0FBR1RDLHFCQUFhLEVBQUUsSUFITjtBQUlUQyx3QkFBZ0IsRUFBRSxDQUpUO0FBS1RDLG1CQUFXLEVBQUUsSUFMSjtBQU1UQyxvQkFBWSxFQUFFLENBTkw7QUFPVEMsaUJBQVMsRUFBRSxDQVBGO0FBUVRDLGFBQUssRUFBRSxJQVJFO0FBU1RDLGlCQUFTLEVBQUUsSUFURjtBQVVUQyxrQkFBVSxFQUFFLElBVkg7QUFXVEMsaUJBQVMsRUFBRSxDQVhGO0FBWVRDLGtCQUFVLEVBQUUsSUFaSDtBQWFUQyxrQkFBVSxFQUFFLElBYkg7QUFjVEMsaUJBQVMsRUFBRSxLQWRGO0FBZVRDLGtCQUFVLEVBQUUsSUFmSDtBQWdCVEMsa0JBQVUsRUFBRSxJQWhCSDtBQWlCVEMsbUJBQVcsRUFBRSxJQWpCSjtBQWtCVEMsZUFBTyxFQUFFLElBbEJBO0FBbUJUQyxlQUFPLEVBQUUsS0FuQkE7QUFvQlRDLG1CQUFXLEVBQUUsQ0FwQko7QUFxQlRDLGlCQUFTLEVBQUUsSUFyQkY7QUFzQlRDLGVBQU8sRUFBRSxLQXRCQTtBQXVCVEMsYUFBSyxFQUFFLElBdkJFO0FBd0JUQyxtQkFBVyxFQUFFLEVBeEJKO0FBeUJUQyx5QkFBaUIsRUFBRSxLQXpCVjtBQTBCVEMsaUJBQVMsRUFBRTtBQTFCRixPQUFiO0FBNkJBN2UsT0FBQyxDQUFDMEIsTUFBRixDQUFTa0ksQ0FBVCxFQUFZQSxDQUFDLENBQUN1VCxRQUFkO0FBRUF2VCxPQUFDLENBQUNrVixnQkFBRixHQUFxQixJQUFyQjtBQUNBbFYsT0FBQyxDQUFDbVYsUUFBRixHQUFhLElBQWI7QUFDQW5WLE9BQUMsQ0FBQ29WLFFBQUYsR0FBYSxJQUFiO0FBQ0FwVixPQUFDLENBQUNxVixXQUFGLEdBQWdCLEVBQWhCO0FBQ0FyVixPQUFDLENBQUNzVixrQkFBRixHQUF1QixFQUF2QjtBQUNBdFYsT0FBQyxDQUFDdVYsY0FBRixHQUFtQixLQUFuQjtBQUNBdlYsT0FBQyxDQUFDd1YsUUFBRixHQUFhLEtBQWI7QUFDQXhWLE9BQUMsQ0FBQ3lWLFdBQUYsR0FBZ0IsS0FBaEI7QUFDQXpWLE9BQUMsQ0FBQzBWLE1BQUYsR0FBVyxRQUFYO0FBQ0ExVixPQUFDLENBQUMyVixNQUFGLEdBQVcsSUFBWDtBQUNBM1YsT0FBQyxDQUFDNFYsWUFBRixHQUFpQixJQUFqQjtBQUNBNVYsT0FBQyxDQUFDbVMsU0FBRixHQUFjLElBQWQ7QUFDQW5TLE9BQUMsQ0FBQzZWLFFBQUYsR0FBYSxDQUFiO0FBQ0E3VixPQUFDLENBQUM4VixXQUFGLEdBQWdCLElBQWhCO0FBQ0E5VixPQUFDLENBQUMrVixPQUFGLEdBQVkzZixDQUFDLENBQUNzRSxPQUFELENBQWI7QUFDQXNGLE9BQUMsQ0FBQ2dXLFlBQUYsR0FBaUIsSUFBakI7QUFDQWhXLE9BQUMsQ0FBQ2lXLGFBQUYsR0FBa0IsSUFBbEI7QUFDQWpXLE9BQUMsQ0FBQ2tXLGNBQUYsR0FBbUIsSUFBbkI7QUFDQWxXLE9BQUMsQ0FBQ21XLGdCQUFGLEdBQXFCLGtCQUFyQjtBQUNBblcsT0FBQyxDQUFDb1csV0FBRixHQUFnQixDQUFoQjtBQUNBcFcsT0FBQyxDQUFDcVcsV0FBRixHQUFnQixJQUFoQjtBQUVBbEcsa0JBQVksR0FBRy9aLENBQUMsQ0FBQ3NFLE9BQUQsQ0FBRCxDQUFXRixJQUFYLENBQWdCLE9BQWhCLEtBQTRCLEVBQTNDO0FBRUF3RixPQUFDLENBQUN2RixPQUFGLEdBQVlyRSxDQUFDLENBQUMwQixNQUFGLENBQVMsRUFBVCxFQUFha0ksQ0FBQyxDQUFDb1EsUUFBZixFQUF5QmxGLFFBQXpCLEVBQW1DaUYsWUFBbkMsQ0FBWjtBQUVBblEsT0FBQyxDQUFDNlQsWUFBRixHQUFpQjdULENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW9YLFlBQTNCO0FBRUE3UixPQUFDLENBQUNzVyxnQkFBRixHQUFxQnRXLENBQUMsQ0FBQ3ZGLE9BQXZCOztBQUVBLFVBQUksT0FBT2pELFFBQVEsQ0FBQytlLFNBQWhCLEtBQThCLFdBQWxDLEVBQStDO0FBQzNDdlcsU0FBQyxDQUFDMFYsTUFBRixHQUFXLFdBQVg7QUFDQTFWLFNBQUMsQ0FBQ21XLGdCQUFGLEdBQXFCLHFCQUFyQjtBQUNILE9BSEQsTUFHTyxJQUFJLE9BQU8zZSxRQUFRLENBQUNnZixZQUFoQixLQUFpQyxXQUFyQyxFQUFrRDtBQUNyRHhXLFNBQUMsQ0FBQzBWLE1BQUYsR0FBVyxjQUFYO0FBQ0ExVixTQUFDLENBQUNtVyxnQkFBRixHQUFxQix3QkFBckI7QUFDSDs7QUFFRG5XLE9BQUMsQ0FBQ3lXLFFBQUYsR0FBYXJnQixDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDeVcsUUFBVixFQUFvQnpXLENBQXBCLENBQWI7QUFDQUEsT0FBQyxDQUFDMlcsYUFBRixHQUFrQnZnQixDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDMlcsYUFBVixFQUF5QjNXLENBQXpCLENBQWxCO0FBQ0FBLE9BQUMsQ0FBQzRXLGdCQUFGLEdBQXFCeGdCLENBQUMsQ0FBQ3NnQixLQUFGLENBQVExVyxDQUFDLENBQUM0VyxnQkFBVixFQUE0QjVXLENBQTVCLENBQXJCO0FBQ0FBLE9BQUMsQ0FBQzZXLFdBQUYsR0FBZ0J6Z0IsQ0FBQyxDQUFDc2dCLEtBQUYsQ0FBUTFXLENBQUMsQ0FBQzZXLFdBQVYsRUFBdUI3VyxDQUF2QixDQUFoQjtBQUNBQSxPQUFDLENBQUM4VyxZQUFGLEdBQWlCMWdCLENBQUMsQ0FBQ3NnQixLQUFGLENBQVExVyxDQUFDLENBQUM4VyxZQUFWLEVBQXdCOVcsQ0FBeEIsQ0FBakI7QUFDQUEsT0FBQyxDQUFDK1csYUFBRixHQUFrQjNnQixDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDK1csYUFBVixFQUF5Qi9XLENBQXpCLENBQWxCO0FBQ0FBLE9BQUMsQ0FBQ2dYLFdBQUYsR0FBZ0I1Z0IsQ0FBQyxDQUFDc2dCLEtBQUYsQ0FBUTFXLENBQUMsQ0FBQ2dYLFdBQVYsRUFBdUJoWCxDQUF2QixDQUFoQjtBQUNBQSxPQUFDLENBQUNpWCxZQUFGLEdBQWlCN2dCLENBQUMsQ0FBQ3NnQixLQUFGLENBQVExVyxDQUFDLENBQUNpWCxZQUFWLEVBQXdCalgsQ0FBeEIsQ0FBakI7QUFDQUEsT0FBQyxDQUFDa1gsV0FBRixHQUFnQjlnQixDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDa1gsV0FBVixFQUF1QmxYLENBQXZCLENBQWhCO0FBQ0FBLE9BQUMsQ0FBQ21YLFVBQUYsR0FBZS9nQixDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDbVgsVUFBVixFQUFzQm5YLENBQXRCLENBQWY7QUFFQUEsT0FBQyxDQUFDa1EsV0FBRixHQUFnQkEsV0FBVyxFQUEzQixDQTFJOEIsQ0E0STlCO0FBQ0E7QUFDQTs7QUFDQWxRLE9BQUMsQ0FBQ29YLFFBQUYsR0FBYSwyQkFBYjs7QUFHQXBYLE9BQUMsQ0FBQ3FYLG1CQUFGOztBQUNBclgsT0FBQyxDQUFDc1gsSUFBRixDQUFPLElBQVA7QUFFSDs7QUFFRCxXQUFPckgsS0FBUDtBQUVILEdBN0pRLEVBQVQ7O0FBK0pBQSxPQUFLLENBQUN2WCxTQUFOLENBQWdCNmUsV0FBaEIsR0FBOEIsWUFBVztBQUNyQyxRQUFJdlgsQ0FBQyxHQUFHLElBQVI7O0FBRUFBLEtBQUMsQ0FBQ3dVLFdBQUYsQ0FBY3hNLElBQWQsQ0FBbUIsZUFBbkIsRUFBb0N2QyxJQUFwQyxDQUF5QztBQUNyQyxxQkFBZTtBQURzQixLQUF6QyxFQUVHdUMsSUFGSCxDQUVRLDBCQUZSLEVBRW9DdkMsSUFGcEMsQ0FFeUM7QUFDckMsa0JBQVk7QUFEeUIsS0FGekM7QUFNSCxHQVREOztBQVdBd0ssT0FBSyxDQUFDdlgsU0FBTixDQUFnQjhlLFFBQWhCLEdBQTJCdkgsS0FBSyxDQUFDdlgsU0FBTixDQUFnQitlLFFBQWhCLEdBQTJCLFVBQVNDLE1BQVQsRUFBaUJ6UyxLQUFqQixFQUF3QjBTLFNBQXhCLEVBQW1DO0FBRXJGLFFBQUkzWCxDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJLE9BQU9pRixLQUFQLEtBQWtCLFNBQXRCLEVBQWlDO0FBQzdCMFMsZUFBUyxHQUFHMVMsS0FBWjtBQUNBQSxXQUFLLEdBQUcsSUFBUjtBQUNILEtBSEQsTUFHTyxJQUFJQSxLQUFLLEdBQUcsQ0FBUixJQUFjQSxLQUFLLElBQUlqRixDQUFDLENBQUNzVSxVQUE3QixFQUEwQztBQUM3QyxhQUFPLEtBQVA7QUFDSDs7QUFFRHRVLEtBQUMsQ0FBQzRYLE1BQUY7O0FBRUEsUUFBSSxPQUFPM1MsS0FBUCxLQUFrQixRQUF0QixFQUFnQztBQUM1QixVQUFJQSxLQUFLLEtBQUssQ0FBVixJQUFlakYsQ0FBQyxDQUFDeVUsT0FBRixDQUFVNVosTUFBVixLQUFxQixDQUF4QyxFQUEyQztBQUN2Q3pFLFNBQUMsQ0FBQ3NoQixNQUFELENBQUQsQ0FBVUcsUUFBVixDQUFtQjdYLENBQUMsQ0FBQ3dVLFdBQXJCO0FBQ0gsT0FGRCxNQUVPLElBQUltRCxTQUFKLEVBQWU7QUFDbEJ2aEIsU0FBQyxDQUFDc2hCLE1BQUQsQ0FBRCxDQUFVSSxZQUFWLENBQXVCOVgsQ0FBQyxDQUFDeVUsT0FBRixDQUFVL08sRUFBVixDQUFhVCxLQUFiLENBQXZCO0FBQ0gsT0FGTSxNQUVBO0FBQ0g3TyxTQUFDLENBQUNzaEIsTUFBRCxDQUFELENBQVVwUCxXQUFWLENBQXNCdEksQ0FBQyxDQUFDeVUsT0FBRixDQUFVL08sRUFBVixDQUFhVCxLQUFiLENBQXRCO0FBQ0g7QUFDSixLQVJELE1BUU87QUFDSCxVQUFJMFMsU0FBUyxLQUFLLElBQWxCLEVBQXdCO0FBQ3BCdmhCLFNBQUMsQ0FBQ3NoQixNQUFELENBQUQsQ0FBVUssU0FBVixDQUFvQi9YLENBQUMsQ0FBQ3dVLFdBQXRCO0FBQ0gsT0FGRCxNQUVPO0FBQ0hwZSxTQUFDLENBQUNzaEIsTUFBRCxDQUFELENBQVVHLFFBQVYsQ0FBbUI3WCxDQUFDLENBQUN3VSxXQUFyQjtBQUNIO0FBQ0o7O0FBRUR4VSxLQUFDLENBQUN5VSxPQUFGLEdBQVl6VSxDQUFDLENBQUN3VSxXQUFGLENBQWNuTixRQUFkLENBQXVCLEtBQUs1TSxPQUFMLENBQWE4WCxLQUFwQyxDQUFaOztBQUVBdlMsS0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixLQUFLNU0sT0FBTCxDQUFhOFgsS0FBcEMsRUFBMkN5RixNQUEzQzs7QUFFQWhZLEtBQUMsQ0FBQ3dVLFdBQUYsQ0FBY3lELE1BQWQsQ0FBcUJqWSxDQUFDLENBQUN5VSxPQUF2Qjs7QUFFQXpVLEtBQUMsQ0FBQ3lVLE9BQUYsQ0FBVXhjLElBQVYsQ0FBZSxVQUFTZ04sS0FBVCxFQUFnQnZLLE9BQWhCLEVBQXlCO0FBQ3BDdEUsT0FBQyxDQUFDc0UsT0FBRCxDQUFELENBQVcrSyxJQUFYLENBQWdCLGtCQUFoQixFQUFvQ1IsS0FBcEM7QUFDSCxLQUZEOztBQUlBakYsS0FBQyxDQUFDZ1csWUFBRixHQUFpQmhXLENBQUMsQ0FBQ3lVLE9BQW5COztBQUVBelUsS0FBQyxDQUFDa1ksTUFBRjtBQUVILEdBM0NEOztBQTZDQWpJLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J5ZixhQUFoQixHQUFnQyxZQUFXO0FBQ3ZDLFFBQUluWSxDQUFDLEdBQUcsSUFBUjs7QUFDQSxRQUFJQSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEtBQTJCLENBQTNCLElBQWdDelMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNlYsY0FBVixLQUE2QixJQUE3RCxJQUFxRXRRLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTBZLFFBQVYsS0FBdUIsS0FBaEcsRUFBdUc7QUFDbkcsVUFBSWlGLFlBQVksR0FBR3BZLENBQUMsQ0FBQ3lVLE9BQUYsQ0FBVS9PLEVBQVYsQ0FBYTFGLENBQUMsQ0FBQzZULFlBQWYsRUFBNkJoTCxXQUE3QixDQUF5QyxJQUF6QyxDQUFuQjs7QUFDQTdJLE9BQUMsQ0FBQzhVLEtBQUYsQ0FBUXVELE9BQVIsQ0FBZ0I7QUFDWnpQLGNBQU0sRUFBRXdQO0FBREksT0FBaEIsRUFFR3BZLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWtZLEtBRmI7QUFHSDtBQUNKLEdBUkQ7O0FBVUExQyxPQUFLLENBQUN2WCxTQUFOLENBQWdCNGYsWUFBaEIsR0FBK0IsVUFBU0MsVUFBVCxFQUFxQmhXLFFBQXJCLEVBQStCO0FBRTFELFFBQUlpVyxTQUFTLEdBQUcsRUFBaEI7QUFBQSxRQUNJeFksQ0FBQyxHQUFHLElBRFI7O0FBR0FBLEtBQUMsQ0FBQ21ZLGFBQUY7O0FBRUEsUUFBSW5ZLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZYLEdBQVYsS0FBa0IsSUFBbEIsSUFBMEJ0UyxDQUFDLENBQUN2RixPQUFGLENBQVUwWSxRQUFWLEtBQXVCLEtBQXJELEVBQTREO0FBQ3hEb0YsZ0JBQVUsR0FBRyxDQUFDQSxVQUFkO0FBQ0g7O0FBQ0QsUUFBSXZZLENBQUMsQ0FBQ2dWLGlCQUFGLEtBQXdCLEtBQTVCLEVBQW1DO0FBQy9CLFVBQUloVixDQUFDLENBQUN2RixPQUFGLENBQVUwWSxRQUFWLEtBQXVCLEtBQTNCLEVBQWtDO0FBQzlCblQsU0FBQyxDQUFDd1UsV0FBRixDQUFjNkQsT0FBZCxDQUFzQjtBQUNsQkksY0FBSSxFQUFFRjtBQURZLFNBQXRCLEVBRUd2WSxDQUFDLENBQUN2RixPQUFGLENBQVVrWSxLQUZiLEVBRW9CM1MsQ0FBQyxDQUFDdkYsT0FBRixDQUFVOEksTUFGOUIsRUFFc0NoQixRQUZ0QztBQUdILE9BSkQsTUFJTztBQUNIdkMsU0FBQyxDQUFDd1UsV0FBRixDQUFjNkQsT0FBZCxDQUFzQjtBQUNsQkssYUFBRyxFQUFFSDtBQURhLFNBQXRCLEVBRUd2WSxDQUFDLENBQUN2RixPQUFGLENBQVVrWSxLQUZiLEVBRW9CM1MsQ0FBQyxDQUFDdkYsT0FBRixDQUFVOEksTUFGOUIsRUFFc0NoQixRQUZ0QztBQUdIO0FBRUosS0FYRCxNQVdPO0FBRUgsVUFBSXZDLENBQUMsQ0FBQ3VWLGNBQUYsS0FBcUIsS0FBekIsRUFBZ0M7QUFDNUIsWUFBSXZWLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZYLEdBQVYsS0FBa0IsSUFBdEIsRUFBNEI7QUFDeEJ0UyxXQUFDLENBQUM0VCxXQUFGLEdBQWdCLENBQUU1VCxDQUFDLENBQUM0VCxXQUFwQjtBQUNIOztBQUNEeGQsU0FBQyxDQUFDO0FBQ0V1aUIsbUJBQVMsRUFBRTNZLENBQUMsQ0FBQzRUO0FBRGYsU0FBRCxDQUFELENBRUd5RSxPQUZILENBRVc7QUFDUE0sbUJBQVMsRUFBRUo7QUFESixTQUZYLEVBSUc7QUFDQ3BWLGtCQUFRLEVBQUVuRCxDQUFDLENBQUN2RixPQUFGLENBQVVrWSxLQURyQjtBQUVDcFAsZ0JBQU0sRUFBRXZELENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVThJLE1BRm5CO0FBR0NxVixjQUFJLEVBQUUsVUFBU0MsR0FBVCxFQUFjO0FBQ2hCQSxlQUFHLEdBQUd0UixJQUFJLENBQUN1UixJQUFMLENBQVVELEdBQVYsQ0FBTjs7QUFDQSxnQkFBSTdZLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTBZLFFBQVYsS0FBdUIsS0FBM0IsRUFBa0M7QUFDOUJxRix1QkFBUyxDQUFDeFksQ0FBQyxDQUFDbVYsUUFBSCxDQUFULEdBQXdCLGVBQ3BCMEQsR0FEb0IsR0FDZCxVQURWOztBQUVBN1ksZUFBQyxDQUFDd1UsV0FBRixDQUFjeEwsR0FBZCxDQUFrQndQLFNBQWxCO0FBQ0gsYUFKRCxNQUlPO0FBQ0hBLHVCQUFTLENBQUN4WSxDQUFDLENBQUNtVixRQUFILENBQVQsR0FBd0IsbUJBQ3BCMEQsR0FEb0IsR0FDZCxLQURWOztBQUVBN1ksZUFBQyxDQUFDd1UsV0FBRixDQUFjeEwsR0FBZCxDQUFrQndQLFNBQWxCO0FBQ0g7QUFDSixXQWRGO0FBZUNuVixrQkFBUSxFQUFFLFlBQVc7QUFDakIsZ0JBQUlkLFFBQUosRUFBYztBQUNWQSxzQkFBUSxDQUFDdEcsSUFBVDtBQUNIO0FBQ0o7QUFuQkYsU0FKSDtBQTBCSCxPQTlCRCxNQThCTztBQUVIK0QsU0FBQyxDQUFDK1ksZUFBRjs7QUFDQVIsa0JBQVUsR0FBR2hSLElBQUksQ0FBQ3VSLElBQUwsQ0FBVVAsVUFBVixDQUFiOztBQUVBLFlBQUl2WSxDQUFDLENBQUN2RixPQUFGLENBQVUwWSxRQUFWLEtBQXVCLEtBQTNCLEVBQWtDO0FBQzlCcUYsbUJBQVMsQ0FBQ3hZLENBQUMsQ0FBQ21WLFFBQUgsQ0FBVCxHQUF3QixpQkFBaUJvRCxVQUFqQixHQUE4QixlQUF0RDtBQUNILFNBRkQsTUFFTztBQUNIQyxtQkFBUyxDQUFDeFksQ0FBQyxDQUFDbVYsUUFBSCxDQUFULEdBQXdCLHFCQUFxQm9ELFVBQXJCLEdBQWtDLFVBQTFEO0FBQ0g7O0FBQ0R2WSxTQUFDLENBQUN3VSxXQUFGLENBQWN4TCxHQUFkLENBQWtCd1AsU0FBbEI7O0FBRUEsWUFBSWpXLFFBQUosRUFBYztBQUNWVCxvQkFBVSxDQUFDLFlBQVc7QUFFbEI5QixhQUFDLENBQUNnWixpQkFBRjs7QUFFQXpXLG9CQUFRLENBQUN0RyxJQUFUO0FBQ0gsV0FMUyxFQUtQK0QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1ksS0FMSCxDQUFWO0FBTUg7QUFFSjtBQUVKO0FBRUosR0E5RUQ7O0FBZ0ZBMUMsT0FBSyxDQUFDdlgsU0FBTixDQUFnQnVnQixZQUFoQixHQUErQixZQUFXO0FBRXRDLFFBQUlqWixDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0kwUSxRQUFRLEdBQUcxUSxDQUFDLENBQUN2RixPQUFGLENBQVVpVyxRQUR6Qjs7QUFHQSxRQUFLQSxRQUFRLElBQUlBLFFBQVEsS0FBSyxJQUE5QixFQUFxQztBQUNqQ0EsY0FBUSxHQUFHdGEsQ0FBQyxDQUFDc2EsUUFBRCxDQUFELENBQVlqUSxHQUFaLENBQWdCVCxDQUFDLENBQUMrVixPQUFsQixDQUFYO0FBQ0g7O0FBRUQsV0FBT3JGLFFBQVA7QUFFSCxHQVhEOztBQWFBVCxPQUFLLENBQUN2WCxTQUFOLENBQWdCZ1ksUUFBaEIsR0FBMkIsVUFBU3pMLEtBQVQsRUFBZ0I7QUFFdkMsUUFBSWpGLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSTBRLFFBQVEsR0FBRzFRLENBQUMsQ0FBQ2laLFlBQUYsRUFEZjs7QUFHQSxRQUFLdkksUUFBUSxLQUFLLElBQWIsSUFBcUIsT0FBT0EsUUFBUCxLQUFvQixRQUE5QyxFQUF5RDtBQUNyREEsY0FBUSxDQUFDelksSUFBVCxDQUFjLFlBQVc7QUFDckIsWUFBSThELE1BQU0sR0FBRzNGLENBQUMsQ0FBQyxJQUFELENBQUQsQ0FBUThpQixLQUFSLENBQWMsVUFBZCxDQUFiOztBQUNBLFlBQUcsQ0FBQ25kLE1BQU0sQ0FBQ2taLFNBQVgsRUFBc0I7QUFDbEJsWixnQkFBTSxDQUFDb2QsWUFBUCxDQUFvQmxVLEtBQXBCLEVBQTJCLElBQTNCO0FBQ0g7QUFDSixPQUxEO0FBTUg7QUFFSixHQWREOztBQWdCQWdMLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0JxZ0IsZUFBaEIsR0FBa0MsVUFBU3hHLEtBQVQsRUFBZ0I7QUFFOUMsUUFBSXZTLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSW9aLFVBQVUsR0FBRyxFQURqQjs7QUFHQSxRQUFJcFosQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1gsSUFBVixLQUFtQixLQUF2QixFQUE4QjtBQUMxQjJILGdCQUFVLENBQUNwWixDQUFDLENBQUNrVyxjQUFILENBQVYsR0FBK0JsVyxDQUFDLENBQUNpVyxhQUFGLEdBQWtCLEdBQWxCLEdBQXdCalcsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1ksS0FBbEMsR0FBMEMsS0FBMUMsR0FBa0QzUyxDQUFDLENBQUN2RixPQUFGLENBQVV3VyxPQUEzRjtBQUNILEtBRkQsTUFFTztBQUNIbUksZ0JBQVUsQ0FBQ3BaLENBQUMsQ0FBQ2tXLGNBQUgsQ0FBVixHQUErQixhQUFhbFcsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1ksS0FBdkIsR0FBK0IsS0FBL0IsR0FBdUMzUyxDQUFDLENBQUN2RixPQUFGLENBQVV3VyxPQUFoRjtBQUNIOztBQUVELFFBQUlqUixDQUFDLENBQUN2RixPQUFGLENBQVVnWCxJQUFWLEtBQW1CLEtBQXZCLEVBQThCO0FBQzFCelIsT0FBQyxDQUFDd1UsV0FBRixDQUFjeEwsR0FBZCxDQUFrQm9RLFVBQWxCO0FBQ0gsS0FGRCxNQUVPO0FBQ0hwWixPQUFDLENBQUN5VSxPQUFGLENBQVUvTyxFQUFWLENBQWE2TSxLQUFiLEVBQW9CdkosR0FBcEIsQ0FBd0JvUSxVQUF4QjtBQUNIO0FBRUosR0FqQkQ7O0FBbUJBbkosT0FBSyxDQUFDdlgsU0FBTixDQUFnQitkLFFBQWhCLEdBQTJCLFlBQVc7QUFFbEMsUUFBSXpXLENBQUMsR0FBRyxJQUFSOztBQUVBQSxLQUFDLENBQUMyVyxhQUFGOztBQUVBLFFBQUszVyxDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUE5QixFQUE2QztBQUN6Q3pTLE9BQUMsQ0FBQzBULGFBQUYsR0FBa0IyRixXQUFXLENBQUVyWixDQUFDLENBQUM0VyxnQkFBSixFQUFzQjVXLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXFXLGFBQWhDLENBQTdCO0FBQ0g7QUFFSixHQVZEOztBQVlBYixPQUFLLENBQUN2WCxTQUFOLENBQWdCaWUsYUFBaEIsR0FBZ0MsWUFBVztBQUV2QyxRQUFJM1csQ0FBQyxHQUFHLElBQVI7O0FBRUEsUUFBSUEsQ0FBQyxDQUFDMFQsYUFBTixFQUFxQjtBQUNqQjRGLG1CQUFhLENBQUN0WixDQUFDLENBQUMwVCxhQUFILENBQWI7QUFDSDtBQUVKLEdBUkQ7O0FBVUF6RCxPQUFLLENBQUN2WCxTQUFOLENBQWdCa2UsZ0JBQWhCLEdBQW1DLFlBQVc7QUFFMUMsUUFBSTVXLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSXVaLE9BQU8sR0FBR3ZaLENBQUMsQ0FBQzZULFlBQUYsR0FBaUI3VCxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUR6Qzs7QUFHQSxRQUFLLENBQUMxUyxDQUFDLENBQUMyVixNQUFILElBQWEsQ0FBQzNWLENBQUMsQ0FBQ3lWLFdBQWhCLElBQStCLENBQUN6VixDQUFDLENBQUN3VixRQUF2QyxFQUFrRDtBQUU5QyxVQUFLeFYsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVgsUUFBVixLQUF1QixLQUE1QixFQUFvQztBQUVoQyxZQUFLNVIsQ0FBQyxDQUFDOFQsU0FBRixLQUFnQixDQUFoQixJQUF1QjlULENBQUMsQ0FBQzZULFlBQUYsR0FBaUIsQ0FBbkIsS0FBNkI3VCxDQUFDLENBQUNzVSxVQUFGLEdBQWUsQ0FBdEUsRUFBMkU7QUFDdkV0VSxXQUFDLENBQUM4VCxTQUFGLEdBQWMsQ0FBZDtBQUNILFNBRkQsTUFJSyxJQUFLOVQsQ0FBQyxDQUFDOFQsU0FBRixLQUFnQixDQUFyQixFQUF5QjtBQUUxQnlGLGlCQUFPLEdBQUd2WixDQUFDLENBQUM2VCxZQUFGLEdBQWlCN1QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBckM7O0FBRUEsY0FBSzFTLENBQUMsQ0FBQzZULFlBQUYsR0FBaUIsQ0FBakIsS0FBdUIsQ0FBNUIsRUFBZ0M7QUFDNUI3VCxhQUFDLENBQUM4VCxTQUFGLEdBQWMsQ0FBZDtBQUNIO0FBRUo7QUFFSjs7QUFFRDlULE9BQUMsQ0FBQ21aLFlBQUYsQ0FBZ0JJLE9BQWhCO0FBRUg7QUFFSixHQTdCRDs7QUErQkF0SixPQUFLLENBQUN2WCxTQUFOLENBQWdCOGdCLFdBQWhCLEdBQThCLFlBQVc7QUFFckMsUUFBSXhaLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUlBLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdXLE1BQVYsS0FBcUIsSUFBekIsRUFBZ0M7QUFFNUJ6USxPQUFDLENBQUNvVSxVQUFGLEdBQWVoZSxDQUFDLENBQUM0SixDQUFDLENBQUN2RixPQUFGLENBQVVrVyxTQUFYLENBQUQsQ0FBdUJwUixRQUF2QixDQUFnQyxhQUFoQyxDQUFmO0FBQ0FTLE9BQUMsQ0FBQ21VLFVBQUYsR0FBZS9kLENBQUMsQ0FBQzRKLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW1XLFNBQVgsQ0FBRCxDQUF1QnJSLFFBQXZCLENBQWdDLGFBQWhDLENBQWY7O0FBRUEsVUFBSVMsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBN0IsRUFBNEM7QUFFeEN6UyxTQUFDLENBQUNvVSxVQUFGLENBQWFxRixXQUFiLENBQXlCLGNBQXpCLEVBQXlDcGhCLFVBQXpDLENBQW9ELHNCQUFwRDs7QUFDQTJILFNBQUMsQ0FBQ21VLFVBQUYsQ0FBYXNGLFdBQWIsQ0FBeUIsY0FBekIsRUFBeUNwaEIsVUFBekMsQ0FBb0Qsc0JBQXBEOztBQUVBLFlBQUkySCxDQUFDLENBQUNvWCxRQUFGLENBQVdoZixJQUFYLENBQWdCNEgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1csU0FBMUIsQ0FBSixFQUEwQztBQUN0QzNRLFdBQUMsQ0FBQ29VLFVBQUYsQ0FBYTJELFNBQWIsQ0FBdUIvWCxDQUFDLENBQUN2RixPQUFGLENBQVU4VixZQUFqQztBQUNIOztBQUVELFlBQUl2USxDQUFDLENBQUNvWCxRQUFGLENBQVdoZixJQUFYLENBQWdCNEgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVcsU0FBMUIsQ0FBSixFQUEwQztBQUN0QzVRLFdBQUMsQ0FBQ21VLFVBQUYsQ0FBYTBELFFBQWIsQ0FBc0I3WCxDQUFDLENBQUN2RixPQUFGLENBQVU4VixZQUFoQztBQUNIOztBQUVELFlBQUl2USxDQUFDLENBQUN2RixPQUFGLENBQVVtWCxRQUFWLEtBQXVCLElBQTNCLEVBQWlDO0FBQzdCNVIsV0FBQyxDQUFDb1UsVUFBRixDQUNLN1UsUUFETCxDQUNjLGdCQURkLEVBRUtrRyxJQUZMLENBRVUsZUFGVixFQUUyQixNQUYzQjtBQUdIO0FBRUosT0FuQkQsTUFtQk87QUFFSHpGLFNBQUMsQ0FBQ29VLFVBQUYsQ0FBYTFVLEdBQWIsQ0FBa0JNLENBQUMsQ0FBQ21VLFVBQXBCLEVBRUs1VSxRQUZMLENBRWMsY0FGZCxFQUdLa0csSUFITCxDQUdVO0FBQ0YsMkJBQWlCLE1BRGY7QUFFRixzQkFBWTtBQUZWLFNBSFY7QUFRSDtBQUVKO0FBRUosR0ExQ0Q7O0FBNENBd0ssT0FBSyxDQUFDdlgsU0FBTixDQUFnQmdoQixTQUFoQixHQUE0QixZQUFXO0FBRW5DLFFBQUkxWixDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0k3RyxDQURKO0FBQUEsUUFDT3dnQixHQURQOztBQUdBLFFBQUkzWixDQUFDLENBQUN2RixPQUFGLENBQVU0VyxJQUFWLEtBQW1CLElBQW5CLElBQTJCclIsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBeEQsRUFBc0U7QUFFbEV6UyxPQUFDLENBQUMrVixPQUFGLENBQVV4VyxRQUFWLENBQW1CLGNBQW5COztBQUVBb2EsU0FBRyxHQUFHdmpCLENBQUMsQ0FBQyxRQUFELENBQUQsQ0FBWW1KLFFBQVosQ0FBcUJTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZXLFNBQS9CLENBQU47O0FBRUEsV0FBS25ZLENBQUMsR0FBRyxDQUFULEVBQVlBLENBQUMsSUFBSTZHLENBQUMsQ0FBQzRaLFdBQUYsRUFBakIsRUFBa0N6Z0IsQ0FBQyxJQUFJLENBQXZDLEVBQTBDO0FBQ3RDd2dCLFdBQUcsQ0FBQzFCLE1BQUosQ0FBVzdoQixDQUFDLENBQUMsUUFBRCxDQUFELENBQVk2aEIsTUFBWixDQUFtQmpZLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXlXLFlBQVYsQ0FBdUJqVixJQUF2QixDQUE0QixJQUE1QixFQUFrQytELENBQWxDLEVBQXFDN0csQ0FBckMsQ0FBbkIsQ0FBWDtBQUNIOztBQUVENkcsT0FBQyxDQUFDK1QsS0FBRixHQUFVNEYsR0FBRyxDQUFDOUIsUUFBSixDQUFhN1gsQ0FBQyxDQUFDdkYsT0FBRixDQUFVK1YsVUFBdkIsQ0FBVjs7QUFFQXhRLE9BQUMsQ0FBQytULEtBQUYsQ0FBUS9MLElBQVIsQ0FBYSxJQUFiLEVBQW1CNlIsS0FBbkIsR0FBMkJ0YSxRQUEzQixDQUFvQyxjQUFwQztBQUVIO0FBRUosR0FyQkQ7O0FBdUJBMFEsT0FBSyxDQUFDdlgsU0FBTixDQUFnQm9oQixRQUFoQixHQUEyQixZQUFXO0FBRWxDLFFBQUk5WixDQUFDLEdBQUcsSUFBUjs7QUFFQUEsS0FBQyxDQUFDeVUsT0FBRixHQUNJelUsQ0FBQyxDQUFDK1YsT0FBRixDQUNLMU8sUUFETCxDQUNlckgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVOFgsS0FBVixHQUFrQixxQkFEakMsRUFFS2hULFFBRkwsQ0FFYyxhQUZkLENBREo7QUFLQVMsS0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDeVUsT0FBRixDQUFVNVosTUFBekI7O0FBRUFtRixLQUFDLENBQUN5VSxPQUFGLENBQVV4YyxJQUFWLENBQWUsVUFBU2dOLEtBQVQsRUFBZ0J2SyxPQUFoQixFQUF5QjtBQUNwQ3RFLE9BQUMsQ0FBQ3NFLE9BQUQsQ0FBRCxDQUNLK0ssSUFETCxDQUNVLGtCQURWLEVBQzhCUixLQUQ5QixFQUVLekssSUFGTCxDQUVVLGlCQUZWLEVBRTZCcEUsQ0FBQyxDQUFDc0UsT0FBRCxDQUFELENBQVcrSyxJQUFYLENBQWdCLE9BQWhCLEtBQTRCLEVBRnpEO0FBR0gsS0FKRDs7QUFNQXpGLEtBQUMsQ0FBQytWLE9BQUYsQ0FBVXhXLFFBQVYsQ0FBbUIsY0FBbkI7O0FBRUFTLEtBQUMsQ0FBQ3dVLFdBQUYsR0FBaUJ4VSxDQUFDLENBQUNzVSxVQUFGLEtBQWlCLENBQWxCLEdBQ1psZSxDQUFDLENBQUMsNEJBQUQsQ0FBRCxDQUFnQ3loQixRQUFoQyxDQUF5QzdYLENBQUMsQ0FBQytWLE9BQTNDLENBRFksR0FFWi9WLENBQUMsQ0FBQ3lVLE9BQUYsQ0FBVXNGLE9BQVYsQ0FBa0IsNEJBQWxCLEVBQWdEcFIsTUFBaEQsRUFGSjtBQUlBM0ksS0FBQyxDQUFDOFUsS0FBRixHQUFVOVUsQ0FBQyxDQUFDd1UsV0FBRixDQUFjd0YsSUFBZCxDQUNOLDJCQURNLEVBQ3VCclIsTUFEdkIsRUFBVjs7QUFFQTNJLEtBQUMsQ0FBQ3dVLFdBQUYsQ0FBY3hMLEdBQWQsQ0FBa0IsU0FBbEIsRUFBNkIsQ0FBN0I7O0FBRUEsUUFBSWhKLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXNXLFVBQVYsS0FBeUIsSUFBekIsSUFBaUMvUSxDQUFDLENBQUN2RixPQUFGLENBQVVvWSxZQUFWLEtBQTJCLElBQWhFLEVBQXNFO0FBQ2xFN1MsT0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBVixHQUEyQixDQUEzQjtBQUNIOztBQUVEdGMsS0FBQyxDQUFDLGdCQUFELEVBQW1CNEosQ0FBQyxDQUFDK1YsT0FBckIsQ0FBRCxDQUErQnRWLEdBQS9CLENBQW1DLE9BQW5DLEVBQTRDbEIsUUFBNUMsQ0FBcUQsZUFBckQ7O0FBRUFTLEtBQUMsQ0FBQ2lhLGFBQUY7O0FBRUFqYSxLQUFDLENBQUN3WixXQUFGOztBQUVBeFosS0FBQyxDQUFDMFosU0FBRjs7QUFFQTFaLEtBQUMsQ0FBQ2thLFVBQUY7O0FBR0FsYSxLQUFDLENBQUNtYSxlQUFGLENBQWtCLE9BQU9uYSxDQUFDLENBQUM2VCxZQUFULEtBQTBCLFFBQTFCLEdBQXFDN1QsQ0FBQyxDQUFDNlQsWUFBdkMsR0FBc0QsQ0FBeEU7O0FBRUEsUUFBSTdULENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVThXLFNBQVYsS0FBd0IsSUFBNUIsRUFBa0M7QUFDOUJ2UixPQUFDLENBQUM4VSxLQUFGLENBQVF2VixRQUFSLENBQWlCLFdBQWpCO0FBQ0g7QUFFSixHQWhERDs7QUFrREEwUSxPQUFLLENBQUN2WCxTQUFOLENBQWdCMGhCLFNBQWhCLEdBQTRCLFlBQVc7QUFFbkMsUUFBSXBhLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFBY3FhLENBQWQ7QUFBQSxRQUFpQkMsQ0FBakI7QUFBQSxRQUFvQkMsQ0FBcEI7QUFBQSxRQUF1QkMsU0FBdkI7QUFBQSxRQUFrQ0MsV0FBbEM7QUFBQSxRQUErQ0MsY0FBL0M7QUFBQSxRQUE4REMsZ0JBQTlEOztBQUVBSCxhQUFTLEdBQUdoakIsUUFBUSxDQUFDb2pCLHNCQUFULEVBQVo7QUFDQUYsa0JBQWMsR0FBRzFhLENBQUMsQ0FBQytWLE9BQUYsQ0FBVTFPLFFBQVYsRUFBakI7O0FBRUEsUUFBR3JILENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTRYLElBQVYsR0FBaUIsQ0FBcEIsRUFBdUI7QUFFbkJzSSxzQkFBZ0IsR0FBRzNhLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVStYLFlBQVYsR0FBeUJ4UyxDQUFDLENBQUN2RixPQUFGLENBQVU0WCxJQUF0RDtBQUNBb0ksaUJBQVcsR0FBR2xULElBQUksQ0FBQ3VSLElBQUwsQ0FDVjRCLGNBQWMsQ0FBQzdmLE1BQWYsR0FBd0I4ZixnQkFEZCxDQUFkOztBQUlBLFdBQUlOLENBQUMsR0FBRyxDQUFSLEVBQVdBLENBQUMsR0FBR0ksV0FBZixFQUE0QkosQ0FBQyxFQUE3QixFQUFnQztBQUM1QixZQUFJOUgsS0FBSyxHQUFHL2EsUUFBUSxDQUFDcWpCLGFBQVQsQ0FBdUIsS0FBdkIsQ0FBWjs7QUFDQSxhQUFJUCxDQUFDLEdBQUcsQ0FBUixFQUFXQSxDQUFDLEdBQUd0YSxDQUFDLENBQUN2RixPQUFGLENBQVU0WCxJQUF6QixFQUErQmlJLENBQUMsRUFBaEMsRUFBb0M7QUFDaEMsY0FBSVEsR0FBRyxHQUFHdGpCLFFBQVEsQ0FBQ3FqQixhQUFULENBQXVCLEtBQXZCLENBQVY7O0FBQ0EsZUFBSU4sQ0FBQyxHQUFHLENBQVIsRUFBV0EsQ0FBQyxHQUFHdmEsQ0FBQyxDQUFDdkYsT0FBRixDQUFVK1gsWUFBekIsRUFBdUMrSCxDQUFDLEVBQXhDLEVBQTRDO0FBQ3hDLGdCQUFJeGUsTUFBTSxHQUFJc2UsQ0FBQyxHQUFHTSxnQkFBSixJQUF5QkwsQ0FBQyxHQUFHdGEsQ0FBQyxDQUFDdkYsT0FBRixDQUFVK1gsWUFBZixHQUErQitILENBQXZELENBQWQ7O0FBQ0EsZ0JBQUlHLGNBQWMsQ0FBQzVkLEdBQWYsQ0FBbUJmLE1BQW5CLENBQUosRUFBZ0M7QUFDNUIrZSxpQkFBRyxDQUFDQyxXQUFKLENBQWdCTCxjQUFjLENBQUM1ZCxHQUFmLENBQW1CZixNQUFuQixDQUFoQjtBQUNIO0FBQ0o7O0FBQ0R3VyxlQUFLLENBQUN3SSxXQUFOLENBQWtCRCxHQUFsQjtBQUNIOztBQUNETixpQkFBUyxDQUFDTyxXQUFWLENBQXNCeEksS0FBdEI7QUFDSDs7QUFFRHZTLE9BQUMsQ0FBQytWLE9BQUYsQ0FBVWlGLEtBQVYsR0FBa0IvQyxNQUFsQixDQUF5QnVDLFNBQXpCOztBQUNBeGEsT0FBQyxDQUFDK1YsT0FBRixDQUFVMU8sUUFBVixHQUFxQkEsUUFBckIsR0FBZ0NBLFFBQWhDLEdBQ0syQixHQURMLENBQ1M7QUFDRCxpQkFBUyxNQUFNaEosQ0FBQyxDQUFDdkYsT0FBRixDQUFVK1gsWUFBakIsR0FBaUMsR0FEeEM7QUFFRCxtQkFBVztBQUZWLE9BRFQ7QUFNSDtBQUVKLEdBdENEOztBQXdDQXZDLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J1aUIsZUFBaEIsR0FBa0MsVUFBU0MsT0FBVCxFQUFrQkMsV0FBbEIsRUFBK0I7QUFFN0QsUUFBSW5iLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSW9iLFVBREo7QUFBQSxRQUNnQkMsZ0JBRGhCO0FBQUEsUUFDa0NDLGNBRGxDO0FBQUEsUUFDa0RDLGlCQUFpQixHQUFHLEtBRHRFOztBQUVBLFFBQUlDLFdBQVcsR0FBR3hiLENBQUMsQ0FBQytWLE9BQUYsQ0FBVXJJLEtBQVYsRUFBbEI7O0FBQ0EsUUFBSTBJLFdBQVcsR0FBR3JZLE1BQU0sQ0FBQzBkLFVBQVAsSUFBcUJybEIsQ0FBQyxDQUFDMkgsTUFBRCxDQUFELENBQVUyUCxLQUFWLEVBQXZDOztBQUVBLFFBQUkxTixDQUFDLENBQUNtUyxTQUFGLEtBQWdCLFFBQXBCLEVBQThCO0FBQzFCbUosb0JBQWMsR0FBR2xGLFdBQWpCO0FBQ0gsS0FGRCxNQUVPLElBQUlwVyxDQUFDLENBQUNtUyxTQUFGLEtBQWdCLFFBQXBCLEVBQThCO0FBQ2pDbUosb0JBQWMsR0FBR0UsV0FBakI7QUFDSCxLQUZNLE1BRUEsSUFBSXhiLENBQUMsQ0FBQ21TLFNBQUYsS0FBZ0IsS0FBcEIsRUFBMkI7QUFDOUJtSixvQkFBYyxHQUFHL1QsSUFBSSxDQUFDbVUsR0FBTCxDQUFTdEYsV0FBVCxFQUFzQm9GLFdBQXRCLENBQWpCO0FBQ0g7O0FBRUQsUUFBS3hiLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTJYLFVBQVYsSUFDRHBTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTJYLFVBQVYsQ0FBcUJ2WCxNQURwQixJQUVEbUYsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMlgsVUFBVixLQUF5QixJQUY3QixFQUVtQztBQUUvQmlKLHNCQUFnQixHQUFHLElBQW5COztBQUVBLFdBQUtELFVBQUwsSUFBbUJwYixDQUFDLENBQUNxVixXQUFyQixFQUFrQztBQUM5QixZQUFJclYsQ0FBQyxDQUFDcVYsV0FBRixDQUFjMWMsY0FBZCxDQUE2QnlpQixVQUE3QixDQUFKLEVBQThDO0FBQzFDLGNBQUlwYixDQUFDLENBQUNzVyxnQkFBRixDQUFtQnZFLFdBQW5CLEtBQW1DLEtBQXZDLEVBQThDO0FBQzFDLGdCQUFJdUosY0FBYyxHQUFHdGIsQ0FBQyxDQUFDcVYsV0FBRixDQUFjK0YsVUFBZCxDQUFyQixFQUFnRDtBQUM1Q0MsOEJBQWdCLEdBQUdyYixDQUFDLENBQUNxVixXQUFGLENBQWMrRixVQUFkLENBQW5CO0FBQ0g7QUFDSixXQUpELE1BSU87QUFDSCxnQkFBSUUsY0FBYyxHQUFHdGIsQ0FBQyxDQUFDcVYsV0FBRixDQUFjK0YsVUFBZCxDQUFyQixFQUFnRDtBQUM1Q0MsOEJBQWdCLEdBQUdyYixDQUFDLENBQUNxVixXQUFGLENBQWMrRixVQUFkLENBQW5CO0FBQ0g7QUFDSjtBQUNKO0FBQ0o7O0FBRUQsVUFBSUMsZ0JBQWdCLEtBQUssSUFBekIsRUFBK0I7QUFDM0IsWUFBSXJiLENBQUMsQ0FBQ2tWLGdCQUFGLEtBQXVCLElBQTNCLEVBQWlDO0FBQzdCLGNBQUltRyxnQkFBZ0IsS0FBS3JiLENBQUMsQ0FBQ2tWLGdCQUF2QixJQUEyQ2lHLFdBQS9DLEVBQTREO0FBQ3hEbmIsYUFBQyxDQUFDa1YsZ0JBQUYsR0FDSW1HLGdCQURKOztBQUVBLGdCQUFJcmIsQ0FBQyxDQUFDc1Ysa0JBQUYsQ0FBcUIrRixnQkFBckIsTUFBMkMsU0FBL0MsRUFBMEQ7QUFDdERyYixlQUFDLENBQUMyYixPQUFGLENBQVVOLGdCQUFWO0FBQ0gsYUFGRCxNQUVPO0FBQ0hyYixlQUFDLENBQUN2RixPQUFGLEdBQVlyRSxDQUFDLENBQUMwQixNQUFGLENBQVMsRUFBVCxFQUFha0ksQ0FBQyxDQUFDc1csZ0JBQWYsRUFDUnRXLENBQUMsQ0FBQ3NWLGtCQUFGLENBQ0krRixnQkFESixDQURRLENBQVo7O0FBR0Esa0JBQUlILE9BQU8sS0FBSyxJQUFoQixFQUFzQjtBQUNsQmxiLGlCQUFDLENBQUM2VCxZQUFGLEdBQWlCN1QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVb1gsWUFBM0I7QUFDSDs7QUFDRDdSLGVBQUMsQ0FBQ2tILE9BQUYsQ0FBVWdVLE9BQVY7QUFDSDs7QUFDREssNkJBQWlCLEdBQUdGLGdCQUFwQjtBQUNIO0FBQ0osU0FqQkQsTUFpQk87QUFDSHJiLFdBQUMsQ0FBQ2tWLGdCQUFGLEdBQXFCbUcsZ0JBQXJCOztBQUNBLGNBQUlyYixDQUFDLENBQUNzVixrQkFBRixDQUFxQitGLGdCQUFyQixNQUEyQyxTQUEvQyxFQUEwRDtBQUN0RHJiLGFBQUMsQ0FBQzJiLE9BQUYsQ0FBVU4sZ0JBQVY7QUFDSCxXQUZELE1BRU87QUFDSHJiLGFBQUMsQ0FBQ3ZGLE9BQUYsR0FBWXJFLENBQUMsQ0FBQzBCLE1BQUYsQ0FBUyxFQUFULEVBQWFrSSxDQUFDLENBQUNzVyxnQkFBZixFQUNSdFcsQ0FBQyxDQUFDc1Ysa0JBQUYsQ0FDSStGLGdCQURKLENBRFEsQ0FBWjs7QUFHQSxnQkFBSUgsT0FBTyxLQUFLLElBQWhCLEVBQXNCO0FBQ2xCbGIsZUFBQyxDQUFDNlQsWUFBRixHQUFpQjdULENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW9YLFlBQTNCO0FBQ0g7O0FBQ0Q3UixhQUFDLENBQUNrSCxPQUFGLENBQVVnVSxPQUFWO0FBQ0g7O0FBQ0RLLDJCQUFpQixHQUFHRixnQkFBcEI7QUFDSDtBQUNKLE9BakNELE1BaUNPO0FBQ0gsWUFBSXJiLENBQUMsQ0FBQ2tWLGdCQUFGLEtBQXVCLElBQTNCLEVBQWlDO0FBQzdCbFYsV0FBQyxDQUFDa1YsZ0JBQUYsR0FBcUIsSUFBckI7QUFDQWxWLFdBQUMsQ0FBQ3ZGLE9BQUYsR0FBWXVGLENBQUMsQ0FBQ3NXLGdCQUFkOztBQUNBLGNBQUk0RSxPQUFPLEtBQUssSUFBaEIsRUFBc0I7QUFDbEJsYixhQUFDLENBQUM2VCxZQUFGLEdBQWlCN1QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVb1gsWUFBM0I7QUFDSDs7QUFDRDdSLFdBQUMsQ0FBQ2tILE9BQUYsQ0FBVWdVLE9BQVY7O0FBQ0FLLDJCQUFpQixHQUFHRixnQkFBcEI7QUFDSDtBQUNKLE9BN0Q4QixDQStEL0I7OztBQUNBLFVBQUksQ0FBQ0gsT0FBRCxJQUFZSyxpQkFBaUIsS0FBSyxLQUF0QyxFQUE4QztBQUMxQ3ZiLFNBQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsWUFBbEIsRUFBZ0MsQ0FBQzFDLENBQUQsRUFBSXViLGlCQUFKLENBQWhDO0FBQ0g7QUFDSjtBQUVKLEdBdEZEOztBQXdGQXRMLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0JtZSxXQUFoQixHQUE4QixVQUFTbFosS0FBVCxFQUFnQmllLFdBQWhCLEVBQTZCO0FBRXZELFFBQUk1YixDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0k2YixPQUFPLEdBQUd6bEIsQ0FBQyxDQUFDdUgsS0FBSyxDQUFDc0UsYUFBUCxDQURmO0FBQUEsUUFFSTZaLFdBRko7QUFBQSxRQUVpQm5ILFdBRmpCO0FBQUEsUUFFOEJvSCxZQUY5QixDQUZ1RCxDQU12RDs7O0FBQ0EsUUFBR0YsT0FBTyxDQUFDemIsRUFBUixDQUFXLEdBQVgsQ0FBSCxFQUFvQjtBQUNoQnpDLFdBQUssQ0FBQ3dJLGNBQU47QUFDSCxLQVRzRCxDQVd2RDs7O0FBQ0EsUUFBRyxDQUFDMFYsT0FBTyxDQUFDemIsRUFBUixDQUFXLElBQVgsQ0FBSixFQUFzQjtBQUNsQnliLGFBQU8sR0FBR0EsT0FBTyxDQUFDOVYsT0FBUixDQUFnQixJQUFoQixDQUFWO0FBQ0g7O0FBRURnVyxnQkFBWSxHQUFJL2IsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBekIsS0FBNEMsQ0FBNUQ7QUFDQW9KLGVBQVcsR0FBR0MsWUFBWSxHQUFHLENBQUgsR0FBTyxDQUFDL2IsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDNlQsWUFBbEIsSUFBa0M3VCxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUE3RTs7QUFFQSxZQUFRL1UsS0FBSyxDQUFDbkQsSUFBTixDQUFXd2hCLE9BQW5CO0FBRUksV0FBSyxVQUFMO0FBQ0lySCxtQkFBVyxHQUFHbUgsV0FBVyxLQUFLLENBQWhCLEdBQW9COWIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBOUIsR0FBK0MxUyxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEdBQXlCcUosV0FBdEY7O0FBQ0EsWUFBSTliLENBQUMsQ0FBQ3NVLFVBQUYsR0FBZXRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQTdCLEVBQTJDO0FBQ3ZDelMsV0FBQyxDQUFDbVosWUFBRixDQUFlblosQ0FBQyxDQUFDNlQsWUFBRixHQUFpQmMsV0FBaEMsRUFBNkMsS0FBN0MsRUFBb0RpSCxXQUFwRDtBQUNIOztBQUNEOztBQUVKLFdBQUssTUFBTDtBQUNJakgsbUJBQVcsR0FBR21ILFdBQVcsS0FBSyxDQUFoQixHQUFvQjliLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBQTlCLEdBQStDb0osV0FBN0Q7O0FBQ0EsWUFBSTliLENBQUMsQ0FBQ3NVLFVBQUYsR0FBZXRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQTdCLEVBQTJDO0FBQ3ZDelMsV0FBQyxDQUFDbVosWUFBRixDQUFlblosQ0FBQyxDQUFDNlQsWUFBRixHQUFpQmMsV0FBaEMsRUFBNkMsS0FBN0MsRUFBb0RpSCxXQUFwRDtBQUNIOztBQUNEOztBQUVKLFdBQUssT0FBTDtBQUNJLFlBQUkzVyxLQUFLLEdBQUd0SCxLQUFLLENBQUNuRCxJQUFOLENBQVd5SyxLQUFYLEtBQXFCLENBQXJCLEdBQXlCLENBQXpCLEdBQ1J0SCxLQUFLLENBQUNuRCxJQUFOLENBQVd5SyxLQUFYLElBQW9CNFcsT0FBTyxDQUFDNVcsS0FBUixLQUFrQmpGLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBRHBEOztBQUdBMVMsU0FBQyxDQUFDbVosWUFBRixDQUFlblosQ0FBQyxDQUFDaWMsY0FBRixDQUFpQmhYLEtBQWpCLENBQWYsRUFBd0MsS0FBeEMsRUFBK0MyVyxXQUEvQzs7QUFDQUMsZUFBTyxDQUFDeFUsUUFBUixHQUFtQjNFLE9BQW5CLENBQTJCLE9BQTNCO0FBQ0E7O0FBRUo7QUFDSTtBQXpCUjtBQTRCSCxHQS9DRDs7QUFpREF1TixPQUFLLENBQUN2WCxTQUFOLENBQWdCdWpCLGNBQWhCLEdBQWlDLFVBQVNoWCxLQUFULEVBQWdCO0FBRTdDLFFBQUlqRixDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0lrYyxVQURKO0FBQUEsUUFDZ0JDLGFBRGhCOztBQUdBRCxjQUFVLEdBQUdsYyxDQUFDLENBQUNvYyxtQkFBRixFQUFiO0FBQ0FELGlCQUFhLEdBQUcsQ0FBaEI7O0FBQ0EsUUFBSWxYLEtBQUssR0FBR2lYLFVBQVUsQ0FBQ0EsVUFBVSxDQUFDcmhCLE1BQVgsR0FBb0IsQ0FBckIsQ0FBdEIsRUFBK0M7QUFDM0NvSyxXQUFLLEdBQUdpWCxVQUFVLENBQUNBLFVBQVUsQ0FBQ3JoQixNQUFYLEdBQW9CLENBQXJCLENBQWxCO0FBQ0gsS0FGRCxNQUVPO0FBQ0gsV0FBSyxJQUFJd2hCLENBQVQsSUFBY0gsVUFBZCxFQUEwQjtBQUN0QixZQUFJalgsS0FBSyxHQUFHaVgsVUFBVSxDQUFDRyxDQUFELENBQXRCLEVBQTJCO0FBQ3ZCcFgsZUFBSyxHQUFHa1gsYUFBUjtBQUNBO0FBQ0g7O0FBQ0RBLHFCQUFhLEdBQUdELFVBQVUsQ0FBQ0csQ0FBRCxDQUExQjtBQUNIO0FBQ0o7O0FBRUQsV0FBT3BYLEtBQVA7QUFDSCxHQXBCRDs7QUFzQkFnTCxPQUFLLENBQUN2WCxTQUFOLENBQWdCNGpCLGFBQWhCLEdBQWdDLFlBQVc7QUFFdkMsUUFBSXRjLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUlBLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTRXLElBQVYsSUFBa0JyUixDQUFDLENBQUMrVCxLQUFGLEtBQVksSUFBbEMsRUFBd0M7QUFFcEMzZCxPQUFDLENBQUMsSUFBRCxFQUFPNEosQ0FBQyxDQUFDK1QsS0FBVCxDQUFELENBQ0twVixHQURMLENBQ1MsYUFEVCxFQUN3QnFCLENBQUMsQ0FBQzZXLFdBRDFCLEVBRUtsWSxHQUZMLENBRVMsa0JBRlQsRUFFNkJ2SSxDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDdWMsU0FBVixFQUFxQnZjLENBQXJCLEVBQXdCLElBQXhCLENBRjdCLEVBR0tyQixHQUhMLENBR1Msa0JBSFQsRUFHNkJ2SSxDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDdWMsU0FBVixFQUFxQnZjLENBQXJCLEVBQXdCLEtBQXhCLENBSDdCOztBQUtBLFVBQUlBLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTRWLGFBQVYsS0FBNEIsSUFBaEMsRUFBc0M7QUFDbENyUSxTQUFDLENBQUMrVCxLQUFGLENBQVFwVixHQUFSLENBQVksZUFBWixFQUE2QnFCLENBQUMsQ0FBQ21YLFVBQS9CO0FBQ0g7QUFDSjs7QUFFRG5YLEtBQUMsQ0FBQytWLE9BQUYsQ0FBVXBYLEdBQVYsQ0FBYyx3QkFBZDs7QUFFQSxRQUFJcUIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1csTUFBVixLQUFxQixJQUFyQixJQUE2QnpRLENBQUMsQ0FBQ3NVLFVBQUYsR0FBZXRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQTFELEVBQXdFO0FBQ3BFelMsT0FBQyxDQUFDb1UsVUFBRixJQUFnQnBVLENBQUMsQ0FBQ29VLFVBQUYsQ0FBYXpWLEdBQWIsQ0FBaUIsYUFBakIsRUFBZ0NxQixDQUFDLENBQUM2VyxXQUFsQyxDQUFoQjtBQUNBN1csT0FBQyxDQUFDbVUsVUFBRixJQUFnQm5VLENBQUMsQ0FBQ21VLFVBQUYsQ0FBYXhWLEdBQWIsQ0FBaUIsYUFBakIsRUFBZ0NxQixDQUFDLENBQUM2VyxXQUFsQyxDQUFoQjs7QUFFQSxVQUFJN1csQ0FBQyxDQUFDdkYsT0FBRixDQUFVNFYsYUFBVixLQUE0QixJQUFoQyxFQUFzQztBQUNsQ3JRLFNBQUMsQ0FBQ29VLFVBQUYsSUFBZ0JwVSxDQUFDLENBQUNvVSxVQUFGLENBQWF6VixHQUFiLENBQWlCLGVBQWpCLEVBQWtDcUIsQ0FBQyxDQUFDbVgsVUFBcEMsQ0FBaEI7QUFDQW5YLFNBQUMsQ0FBQ21VLFVBQUYsSUFBZ0JuVSxDQUFDLENBQUNtVSxVQUFGLENBQWF4VixHQUFiLENBQWlCLGVBQWpCLEVBQWtDcUIsQ0FBQyxDQUFDbVgsVUFBcEMsQ0FBaEI7QUFDSDtBQUNKOztBQUVEblgsS0FBQyxDQUFDOFUsS0FBRixDQUFRblcsR0FBUixDQUFZLGtDQUFaLEVBQWdEcUIsQ0FBQyxDQUFDaVgsWUFBbEQ7O0FBQ0FqWCxLQUFDLENBQUM4VSxLQUFGLENBQVFuVyxHQUFSLENBQVksaUNBQVosRUFBK0NxQixDQUFDLENBQUNpWCxZQUFqRDs7QUFDQWpYLEtBQUMsQ0FBQzhVLEtBQUYsQ0FBUW5XLEdBQVIsQ0FBWSw4QkFBWixFQUE0Q3FCLENBQUMsQ0FBQ2lYLFlBQTlDOztBQUNBalgsS0FBQyxDQUFDOFUsS0FBRixDQUFRblcsR0FBUixDQUFZLG9DQUFaLEVBQWtEcUIsQ0FBQyxDQUFDaVgsWUFBcEQ7O0FBRUFqWCxLQUFDLENBQUM4VSxLQUFGLENBQVFuVyxHQUFSLENBQVksYUFBWixFQUEyQnFCLENBQUMsQ0FBQzhXLFlBQTdCOztBQUVBMWdCLEtBQUMsQ0FBQ29CLFFBQUQsQ0FBRCxDQUFZbUgsR0FBWixDQUFnQnFCLENBQUMsQ0FBQ21XLGdCQUFsQixFQUFvQ25XLENBQUMsQ0FBQ3djLFVBQXRDOztBQUVBeGMsS0FBQyxDQUFDeWMsa0JBQUY7O0FBRUEsUUFBSXpjLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTRWLGFBQVYsS0FBNEIsSUFBaEMsRUFBc0M7QUFDbENyUSxPQUFDLENBQUM4VSxLQUFGLENBQVFuVyxHQUFSLENBQVksZUFBWixFQUE2QnFCLENBQUMsQ0FBQ21YLFVBQS9CO0FBQ0g7O0FBRUQsUUFBSW5YLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlYLGFBQVYsS0FBNEIsSUFBaEMsRUFBc0M7QUFDbEN0YixPQUFDLENBQUM0SixDQUFDLENBQUN3VSxXQUFILENBQUQsQ0FBaUJuTixRQUFqQixHQUE0QjFJLEdBQTVCLENBQWdDLGFBQWhDLEVBQStDcUIsQ0FBQyxDQUFDK1csYUFBakQ7QUFDSDs7QUFFRDNnQixLQUFDLENBQUMySCxNQUFELENBQUQsQ0FBVVksR0FBVixDQUFjLG1DQUFtQ3FCLENBQUMsQ0FBQ2tRLFdBQW5ELEVBQWdFbFEsQ0FBQyxDQUFDMGMsaUJBQWxFO0FBRUF0bUIsS0FBQyxDQUFDMkgsTUFBRCxDQUFELENBQVVZLEdBQVYsQ0FBYyx3QkFBd0JxQixDQUFDLENBQUNrUSxXQUF4QyxFQUFxRGxRLENBQUMsQ0FBQzJjLE1BQXZEO0FBRUF2bUIsS0FBQyxDQUFDLG1CQUFELEVBQXNCNEosQ0FBQyxDQUFDd1UsV0FBeEIsQ0FBRCxDQUFzQzdWLEdBQXRDLENBQTBDLFdBQTFDLEVBQXVEcUIsQ0FBQyxDQUFDbUcsY0FBekQ7QUFFQS9QLEtBQUMsQ0FBQzJILE1BQUQsQ0FBRCxDQUFVWSxHQUFWLENBQWMsc0JBQXNCcUIsQ0FBQyxDQUFDa1EsV0FBdEMsRUFBbURsUSxDQUFDLENBQUNnWCxXQUFyRDtBQUVILEdBdkREOztBQXlEQS9HLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0IrakIsa0JBQWhCLEdBQXFDLFlBQVc7QUFFNUMsUUFBSXpjLENBQUMsR0FBRyxJQUFSOztBQUVBQSxLQUFDLENBQUM4VSxLQUFGLENBQVFuVyxHQUFSLENBQVksa0JBQVosRUFBZ0N2SSxDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDdWMsU0FBVixFQUFxQnZjLENBQXJCLEVBQXdCLElBQXhCLENBQWhDOztBQUNBQSxLQUFDLENBQUM4VSxLQUFGLENBQVFuVyxHQUFSLENBQVksa0JBQVosRUFBZ0N2SSxDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDdWMsU0FBVixFQUFxQnZjLENBQXJCLEVBQXdCLEtBQXhCLENBQWhDO0FBRUgsR0FQRDs7QUFTQWlRLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0Jra0IsV0FBaEIsR0FBOEIsWUFBVztBQUVyQyxRQUFJNWMsQ0FBQyxHQUFHLElBQVI7QUFBQSxRQUFjMGEsY0FBZDs7QUFFQSxRQUFHMWEsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNFgsSUFBVixHQUFpQixDQUFwQixFQUF1QjtBQUNuQnFJLG9CQUFjLEdBQUcxYSxDQUFDLENBQUN5VSxPQUFGLENBQVVwTixRQUFWLEdBQXFCQSxRQUFyQixFQUFqQjtBQUNBcVQsb0JBQWMsQ0FBQ3JpQixVQUFmLENBQTBCLE9BQTFCOztBQUNBMkgsT0FBQyxDQUFDK1YsT0FBRixDQUFVaUYsS0FBVixHQUFrQi9DLE1BQWxCLENBQXlCeUMsY0FBekI7QUFDSDtBQUVKLEdBVkQ7O0FBWUF6SyxPQUFLLENBQUN2WCxTQUFOLENBQWdCb2UsWUFBaEIsR0FBK0IsVUFBU25aLEtBQVQsRUFBZ0I7QUFFM0MsUUFBSXFDLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUlBLENBQUMsQ0FBQzhWLFdBQUYsS0FBa0IsS0FBdEIsRUFBNkI7QUFDekJuWSxXQUFLLENBQUNrZix3QkFBTjtBQUNBbGYsV0FBSyxDQUFDbWYsZUFBTjtBQUNBbmYsV0FBSyxDQUFDd0ksY0FBTjtBQUNIO0FBRUosR0FWRDs7QUFZQThKLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0JrRixPQUFoQixHQUEwQixVQUFTc0osT0FBVCxFQUFrQjtBQUV4QyxRQUFJbEgsQ0FBQyxHQUFHLElBQVI7O0FBRUFBLEtBQUMsQ0FBQzJXLGFBQUY7O0FBRUEzVyxLQUFDLENBQUMrVSxXQUFGLEdBQWdCLEVBQWhCOztBQUVBL1UsS0FBQyxDQUFDc2MsYUFBRjs7QUFFQWxtQixLQUFDLENBQUMsZUFBRCxFQUFrQjRKLENBQUMsQ0FBQytWLE9BQXBCLENBQUQsQ0FBOEJpQyxNQUE5Qjs7QUFFQSxRQUFJaFksQ0FBQyxDQUFDK1QsS0FBTixFQUFhO0FBQ1QvVCxPQUFDLENBQUMrVCxLQUFGLENBQVExYSxNQUFSO0FBQ0g7O0FBRUQsUUFBSzJHLENBQUMsQ0FBQ29VLFVBQUYsSUFBZ0JwVSxDQUFDLENBQUNvVSxVQUFGLENBQWF2WixNQUFsQyxFQUEyQztBQUV2Q21GLE9BQUMsQ0FBQ29VLFVBQUYsQ0FDS3FGLFdBREwsQ0FDaUIseUNBRGpCLEVBRUtwaEIsVUFGTCxDQUVnQixvQ0FGaEIsRUFHSzJRLEdBSEwsQ0FHUyxTQUhULEVBR21CLEVBSG5COztBQUtBLFVBQUtoSixDQUFDLENBQUNvWCxRQUFGLENBQVdoZixJQUFYLENBQWlCNEgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1csU0FBM0IsQ0FBTCxFQUE2QztBQUN6QzNRLFNBQUMsQ0FBQ29VLFVBQUYsQ0FBYS9hLE1BQWI7QUFDSDtBQUNKOztBQUVELFFBQUsyRyxDQUFDLENBQUNtVSxVQUFGLElBQWdCblUsQ0FBQyxDQUFDbVUsVUFBRixDQUFhdFosTUFBbEMsRUFBMkM7QUFFdkNtRixPQUFDLENBQUNtVSxVQUFGLENBQ0tzRixXQURMLENBQ2lCLHlDQURqQixFQUVLcGhCLFVBRkwsQ0FFZ0Isb0NBRmhCLEVBR0syUSxHQUhMLENBR1MsU0FIVCxFQUdtQixFQUhuQjs7QUFLQSxVQUFLaEosQ0FBQyxDQUFDb1gsUUFBRixDQUFXaGYsSUFBWCxDQUFpQjRILENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW1XLFNBQTNCLENBQUwsRUFBNkM7QUFDekM1USxTQUFDLENBQUNtVSxVQUFGLENBQWE5YSxNQUFiO0FBQ0g7QUFDSjs7QUFHRCxRQUFJMkcsQ0FBQyxDQUFDeVUsT0FBTixFQUFlO0FBRVh6VSxPQUFDLENBQUN5VSxPQUFGLENBQ0tnRixXQURMLENBQ2lCLG1FQURqQixFQUVLcGhCLFVBRkwsQ0FFZ0IsYUFGaEIsRUFHS0EsVUFITCxDQUdnQixrQkFIaEIsRUFJS0osSUFKTCxDQUlVLFlBQVU7QUFDWjdCLFNBQUMsQ0FBQyxJQUFELENBQUQsQ0FBUXFQLElBQVIsQ0FBYSxPQUFiLEVBQXNCclAsQ0FBQyxDQUFDLElBQUQsQ0FBRCxDQUFRb0UsSUFBUixDQUFhLGlCQUFiLENBQXRCO0FBQ0gsT0FOTDs7QUFRQXdGLE9BQUMsQ0FBQ3dVLFdBQUYsQ0FBY25OLFFBQWQsQ0FBdUIsS0FBSzVNLE9BQUwsQ0FBYThYLEtBQXBDLEVBQTJDeUYsTUFBM0M7O0FBRUFoWSxPQUFDLENBQUN3VSxXQUFGLENBQWN3RCxNQUFkOztBQUVBaFksT0FBQyxDQUFDOFUsS0FBRixDQUFRa0QsTUFBUjs7QUFFQWhZLE9BQUMsQ0FBQytWLE9BQUYsQ0FBVWtDLE1BQVYsQ0FBaUJqWSxDQUFDLENBQUN5VSxPQUFuQjtBQUNIOztBQUVEelUsS0FBQyxDQUFDNGMsV0FBRjs7QUFFQTVjLEtBQUMsQ0FBQytWLE9BQUYsQ0FBVTBELFdBQVYsQ0FBc0IsY0FBdEI7O0FBQ0F6WixLQUFDLENBQUMrVixPQUFGLENBQVUwRCxXQUFWLENBQXNCLG1CQUF0Qjs7QUFDQXpaLEtBQUMsQ0FBQytWLE9BQUYsQ0FBVTBELFdBQVYsQ0FBc0IsY0FBdEI7O0FBRUF6WixLQUFDLENBQUNpVixTQUFGLEdBQWMsSUFBZDs7QUFFQSxRQUFHLENBQUMvTixPQUFKLEVBQWE7QUFDVGxILE9BQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsU0FBbEIsRUFBNkIsQ0FBQzFDLENBQUQsQ0FBN0I7QUFDSDtBQUVKLEdBeEVEOztBQTBFQWlRLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0JzZ0IsaUJBQWhCLEdBQW9DLFVBQVN6RyxLQUFULEVBQWdCO0FBRWhELFFBQUl2UyxDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0lvWixVQUFVLEdBQUcsRUFEakI7O0FBR0FBLGNBQVUsQ0FBQ3BaLENBQUMsQ0FBQ2tXLGNBQUgsQ0FBVixHQUErQixFQUEvQjs7QUFFQSxRQUFJbFcsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1gsSUFBVixLQUFtQixLQUF2QixFQUE4QjtBQUMxQnpSLE9BQUMsQ0FBQ3dVLFdBQUYsQ0FBY3hMLEdBQWQsQ0FBa0JvUSxVQUFsQjtBQUNILEtBRkQsTUFFTztBQUNIcFosT0FBQyxDQUFDeVUsT0FBRixDQUFVL08sRUFBVixDQUFhNk0sS0FBYixFQUFvQnZKLEdBQXBCLENBQXdCb1EsVUFBeEI7QUFDSDtBQUVKLEdBYkQ7O0FBZUFuSixPQUFLLENBQUN2WCxTQUFOLENBQWdCcWtCLFNBQWhCLEdBQTRCLFVBQVNDLFVBQVQsRUFBcUJ6YSxRQUFyQixFQUErQjtBQUV2RCxRQUFJdkMsQ0FBQyxHQUFHLElBQVI7O0FBRUEsUUFBSUEsQ0FBQyxDQUFDdVYsY0FBRixLQUFxQixLQUF6QixFQUFnQztBQUU1QnZWLE9BQUMsQ0FBQ3lVLE9BQUYsQ0FBVS9PLEVBQVYsQ0FBYXNYLFVBQWIsRUFBeUJoVSxHQUF6QixDQUE2QjtBQUN6QnNLLGNBQU0sRUFBRXRULENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZZO0FBRE8sT0FBN0I7O0FBSUF0VCxPQUFDLENBQUN5VSxPQUFGLENBQVUvTyxFQUFWLENBQWFzWCxVQUFiLEVBQXlCM0UsT0FBekIsQ0FBaUM7QUFDN0I0RSxlQUFPLEVBQUU7QUFEb0IsT0FBakMsRUFFR2pkLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWtZLEtBRmIsRUFFb0IzUyxDQUFDLENBQUN2RixPQUFGLENBQVU4SSxNQUY5QixFQUVzQ2hCLFFBRnRDO0FBSUgsS0FWRCxNQVVPO0FBRUh2QyxPQUFDLENBQUMrWSxlQUFGLENBQWtCaUUsVUFBbEI7O0FBRUFoZCxPQUFDLENBQUN5VSxPQUFGLENBQVUvTyxFQUFWLENBQWFzWCxVQUFiLEVBQXlCaFUsR0FBekIsQ0FBNkI7QUFDekJpVSxlQUFPLEVBQUUsQ0FEZ0I7QUFFekIzSixjQUFNLEVBQUV0VCxDQUFDLENBQUN2RixPQUFGLENBQVU2WTtBQUZPLE9BQTdCOztBQUtBLFVBQUkvUSxRQUFKLEVBQWM7QUFDVlQsa0JBQVUsQ0FBQyxZQUFXO0FBRWxCOUIsV0FBQyxDQUFDZ1osaUJBQUYsQ0FBb0JnRSxVQUFwQjs7QUFFQXphLGtCQUFRLENBQUN0RyxJQUFUO0FBQ0gsU0FMUyxFQUtQK0QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1ksS0FMSCxDQUFWO0FBTUg7QUFFSjtBQUVKLEdBbENEOztBQW9DQTFDLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J3a0IsWUFBaEIsR0FBK0IsVUFBU0YsVUFBVCxFQUFxQjtBQUVoRCxRQUFJaGQsQ0FBQyxHQUFHLElBQVI7O0FBRUEsUUFBSUEsQ0FBQyxDQUFDdVYsY0FBRixLQUFxQixLQUF6QixFQUFnQztBQUU1QnZWLE9BQUMsQ0FBQ3lVLE9BQUYsQ0FBVS9PLEVBQVYsQ0FBYXNYLFVBQWIsRUFBeUIzRSxPQUF6QixDQUFpQztBQUM3QjRFLGVBQU8sRUFBRSxDQURvQjtBQUU3QjNKLGNBQU0sRUFBRXRULENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZZLE1BQVYsR0FBbUI7QUFGRSxPQUFqQyxFQUdHdFQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1ksS0FIYixFQUdvQjNTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVThJLE1BSDlCO0FBS0gsS0FQRCxNQU9PO0FBRUh2RCxPQUFDLENBQUMrWSxlQUFGLENBQWtCaUUsVUFBbEI7O0FBRUFoZCxPQUFDLENBQUN5VSxPQUFGLENBQVUvTyxFQUFWLENBQWFzWCxVQUFiLEVBQXlCaFUsR0FBekIsQ0FBNkI7QUFDekJpVSxlQUFPLEVBQUUsQ0FEZ0I7QUFFekIzSixjQUFNLEVBQUV0VCxDQUFDLENBQUN2RixPQUFGLENBQVU2WSxNQUFWLEdBQW1CO0FBRkYsT0FBN0I7QUFLSDtBQUVKLEdBdEJEOztBQXdCQXJELE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J5a0IsWUFBaEIsR0FBK0JsTixLQUFLLENBQUN2WCxTQUFOLENBQWdCMGtCLFdBQWhCLEdBQThCLFVBQVNyWSxNQUFULEVBQWlCO0FBRTFFLFFBQUkvRSxDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJK0UsTUFBTSxLQUFLLElBQWYsRUFBcUI7QUFFakIvRSxPQUFDLENBQUNnVyxZQUFGLEdBQWlCaFcsQ0FBQyxDQUFDeVUsT0FBbkI7O0FBRUF6VSxPQUFDLENBQUM0WCxNQUFGOztBQUVBNVgsT0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixLQUFLNU0sT0FBTCxDQUFhOFgsS0FBcEMsRUFBMkN5RixNQUEzQzs7QUFFQWhZLE9BQUMsQ0FBQ2dXLFlBQUYsQ0FBZWpSLE1BQWYsQ0FBc0JBLE1BQXRCLEVBQThCOFMsUUFBOUIsQ0FBdUM3WCxDQUFDLENBQUN3VSxXQUF6Qzs7QUFFQXhVLE9BQUMsQ0FBQ2tZLE1BQUY7QUFFSDtBQUVKLEdBbEJEOztBQW9CQWpJLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0Iya0IsWUFBaEIsR0FBK0IsWUFBVztBQUV0QyxRQUFJcmQsQ0FBQyxHQUFHLElBQVI7O0FBRUFBLEtBQUMsQ0FBQytWLE9BQUYsQ0FDS3BYLEdBREwsQ0FDUyx3QkFEVCxFQUVLZ0QsRUFGTCxDQUVRLHdCQUZSLEVBRWtDLEdBRmxDLEVBRXVDLFVBQVNoRSxLQUFULEVBQWdCO0FBRW5EQSxXQUFLLENBQUNrZix3QkFBTjtBQUNBLFVBQUlTLEdBQUcsR0FBR2xuQixDQUFDLENBQUMsSUFBRCxDQUFYO0FBRUEwTCxnQkFBVSxDQUFDLFlBQVc7QUFFbEIsWUFBSTlCLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXdYLFlBQWQsRUFBNkI7QUFDekJqUyxXQUFDLENBQUN3VixRQUFGLEdBQWE4SCxHQUFHLENBQUNsZCxFQUFKLENBQU8sUUFBUCxDQUFiOztBQUNBSixXQUFDLENBQUN5VyxRQUFGO0FBQ0g7QUFFSixPQVBTLEVBT1AsQ0FQTyxDQUFWO0FBU0gsS0FoQkQ7QUFpQkgsR0FyQkQ7O0FBdUJBeEcsT0FBSyxDQUFDdlgsU0FBTixDQUFnQjZrQixVQUFoQixHQUE2QnROLEtBQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0I4a0IsaUJBQWhCLEdBQW9DLFlBQVc7QUFFeEUsUUFBSXhkLENBQUMsR0FBRyxJQUFSOztBQUNBLFdBQU9BLENBQUMsQ0FBQzZULFlBQVQ7QUFFSCxHQUxEOztBQU9BNUQsT0FBSyxDQUFDdlgsU0FBTixDQUFnQmtoQixXQUFoQixHQUE4QixZQUFXO0FBRXJDLFFBQUk1WixDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJeWQsVUFBVSxHQUFHLENBQWpCO0FBQ0EsUUFBSUMsT0FBTyxHQUFHLENBQWQ7QUFDQSxRQUFJQyxRQUFRLEdBQUcsQ0FBZjs7QUFFQSxRQUFJM2QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVgsUUFBVixLQUF1QixJQUEzQixFQUFpQztBQUM3QixVQUFJNVIsQ0FBQyxDQUFDc1UsVUFBRixJQUFnQnRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQTlCLEVBQTRDO0FBQ3ZDLFVBQUVrTCxRQUFGO0FBQ0osT0FGRCxNQUVPO0FBQ0gsZUFBT0YsVUFBVSxHQUFHemQsQ0FBQyxDQUFDc1UsVUFBdEIsRUFBa0M7QUFDOUIsWUFBRXFKLFFBQUY7QUFDQUYsb0JBQVUsR0FBR0MsT0FBTyxHQUFHMWQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBakM7QUFDQWdMLGlCQUFPLElBQUkxZCxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUFWLElBQTRCMVMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBdEMsR0FBcUR6UyxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUEvRCxHQUFnRjFTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQXJHO0FBQ0g7QUFDSjtBQUNKLEtBVkQsTUFVTyxJQUFJelMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVc1csVUFBVixLQUF5QixJQUE3QixFQUFtQztBQUN0QzRNLGNBQVEsR0FBRzNkLENBQUMsQ0FBQ3NVLFVBQWI7QUFDSCxLQUZNLE1BRUEsSUFBRyxDQUFDdFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVcsUUFBZCxFQUF3QjtBQUMzQmlOLGNBQVEsR0FBRyxJQUFJcFcsSUFBSSxDQUFDdVIsSUFBTCxDQUFVLENBQUM5WSxDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUExQixJQUEwQ3pTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBQTlELENBQWY7QUFDSCxLQUZNLE1BRUQ7QUFDRixhQUFPK0ssVUFBVSxHQUFHemQsQ0FBQyxDQUFDc1UsVUFBdEIsRUFBa0M7QUFDOUIsVUFBRXFKLFFBQUY7QUFDQUYsa0JBQVUsR0FBR0MsT0FBTyxHQUFHMWQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBakM7QUFDQWdMLGVBQU8sSUFBSTFkLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBQVYsSUFBNEIxUyxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUF0QyxHQUFxRHpTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBQS9ELEdBQWdGMVMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBckc7QUFDSDtBQUNKOztBQUVELFdBQU9rTCxRQUFRLEdBQUcsQ0FBbEI7QUFFSCxHQWhDRDs7QUFrQ0ExTixPQUFLLENBQUN2WCxTQUFOLENBQWdCa2xCLE9BQWhCLEdBQTBCLFVBQVNaLFVBQVQsRUFBcUI7QUFFM0MsUUFBSWhkLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSXVZLFVBREo7QUFBQSxRQUVJc0YsY0FGSjtBQUFBLFFBR0lDLGNBQWMsR0FBRyxDQUhyQjtBQUFBLFFBSUlDLFdBSko7QUFBQSxRQUtJQyxJQUxKOztBQU9BaGUsS0FBQyxDQUFDMlUsV0FBRixHQUFnQixDQUFoQjtBQUNBa0osa0JBQWMsR0FBRzdkLENBQUMsQ0FBQ3lVLE9BQUYsQ0FBVW9GLEtBQVYsR0FBa0JoUixXQUFsQixDQUE4QixJQUE5QixDQUFqQjs7QUFFQSxRQUFJN0ksQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVgsUUFBVixLQUF1QixJQUEzQixFQUFpQztBQUM3QixVQUFJNVIsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBN0IsRUFBMkM7QUFDdkN6UyxTQUFDLENBQUMyVSxXQUFGLEdBQWlCM1UsQ0FBQyxDQUFDdVUsVUFBRixHQUFldlUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBMUIsR0FBMEMsQ0FBQyxDQUEzRDtBQUNBdUwsWUFBSSxHQUFHLENBQUMsQ0FBUjs7QUFFQSxZQUFJaGUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMFksUUFBVixLQUF1QixJQUF2QixJQUErQm5ULENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXNXLFVBQVYsS0FBeUIsSUFBNUQsRUFBa0U7QUFDOUQsY0FBSS9RLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQVYsS0FBMkIsQ0FBL0IsRUFBa0M7QUFDOUJ1TCxnQkFBSSxHQUFHLENBQUMsR0FBUjtBQUNILFdBRkQsTUFFTyxJQUFJaGUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBVixLQUEyQixDQUEvQixFQUFrQztBQUNyQ3VMLGdCQUFJLEdBQUcsQ0FBQyxDQUFSO0FBQ0g7QUFDSjs7QUFDREYsc0JBQWMsR0FBSUQsY0FBYyxHQUFHN2QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBNUIsR0FBNEN1TCxJQUE3RDtBQUNIOztBQUNELFVBQUloZSxDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUF6QixLQUE0QyxDQUFoRCxFQUFtRDtBQUMvQyxZQUFJc0ssVUFBVSxHQUFHaGQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBdkIsR0FBd0MxUyxDQUFDLENBQUNzVSxVQUExQyxJQUF3RHRVLENBQUMsQ0FBQ3NVLFVBQUYsR0FBZXRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQXJGLEVBQW1HO0FBQy9GLGNBQUl1SyxVQUFVLEdBQUdoZCxDQUFDLENBQUNzVSxVQUFuQixFQUErQjtBQUMzQnRVLGFBQUMsQ0FBQzJVLFdBQUYsR0FBaUIsQ0FBQzNVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQVYsSUFBMEJ1SyxVQUFVLEdBQUdoZCxDQUFDLENBQUNzVSxVQUF6QyxDQUFELElBQXlEdFUsQ0FBQyxDQUFDdVUsVUFBNUQsR0FBMEUsQ0FBQyxDQUEzRjtBQUNBdUosMEJBQWMsR0FBSSxDQUFDOWQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBVixJQUEwQnVLLFVBQVUsR0FBR2hkLENBQUMsQ0FBQ3NVLFVBQXpDLENBQUQsSUFBeUR1SixjQUExRCxHQUE0RSxDQUFDLENBQTlGO0FBQ0gsV0FIRCxNQUdPO0FBQ0g3ZCxhQUFDLENBQUMyVSxXQUFGLEdBQWtCM1UsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBMUIsR0FBNEMxUyxDQUFDLENBQUN1VSxVQUEvQyxHQUE2RCxDQUFDLENBQTlFO0FBQ0F1SiwwQkFBYyxHQUFLOWQsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBMUIsR0FBNENtTCxjQUE3QyxHQUErRCxDQUFDLENBQWpGO0FBQ0g7QUFDSjtBQUNKO0FBQ0osS0F6QkQsTUF5Qk87QUFDSCxVQUFJYixVQUFVLEdBQUdoZCxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUF2QixHQUFzQ3pTLENBQUMsQ0FBQ3NVLFVBQTVDLEVBQXdEO0FBQ3BEdFUsU0FBQyxDQUFDMlUsV0FBRixHQUFnQixDQUFFcUksVUFBVSxHQUFHaGQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBeEIsR0FBd0N6UyxDQUFDLENBQUNzVSxVQUEzQyxJQUF5RHRVLENBQUMsQ0FBQ3VVLFVBQTNFO0FBQ0F1SixzQkFBYyxHQUFHLENBQUVkLFVBQVUsR0FBR2hkLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQXhCLEdBQXdDelMsQ0FBQyxDQUFDc1UsVUFBM0MsSUFBeUR1SixjQUExRTtBQUNIO0FBQ0o7O0FBRUQsUUFBSTdkLENBQUMsQ0FBQ3NVLFVBQUYsSUFBZ0J0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUE5QixFQUE0QztBQUN4Q3pTLE9BQUMsQ0FBQzJVLFdBQUYsR0FBZ0IsQ0FBaEI7QUFDQW1KLG9CQUFjLEdBQUcsQ0FBakI7QUFDSDs7QUFFRCxRQUFJOWQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVc1csVUFBVixLQUF5QixJQUF6QixJQUFpQy9RLENBQUMsQ0FBQ3NVLFVBQUYsSUFBZ0J0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUEvRCxFQUE2RTtBQUN6RXpTLE9BQUMsQ0FBQzJVLFdBQUYsR0FBa0IzVSxDQUFDLENBQUN1VSxVQUFGLEdBQWVoTixJQUFJLENBQUMwVyxLQUFMLENBQVdqZSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFyQixDQUFoQixHQUFzRCxDQUF2RCxHQUE4RHpTLENBQUMsQ0FBQ3VVLFVBQUYsR0FBZXZVLENBQUMsQ0FBQ3NVLFVBQWxCLEdBQWdDLENBQTdHO0FBQ0gsS0FGRCxNQUVPLElBQUl0VSxDQUFDLENBQUN2RixPQUFGLENBQVVzVyxVQUFWLEtBQXlCLElBQXpCLElBQWlDL1EsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVgsUUFBVixLQUF1QixJQUE1RCxFQUFrRTtBQUNyRTVSLE9BQUMsQ0FBQzJVLFdBQUYsSUFBaUIzVSxDQUFDLENBQUN1VSxVQUFGLEdBQWVoTixJQUFJLENBQUMwVyxLQUFMLENBQVdqZSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEdBQXlCLENBQXBDLENBQWYsR0FBd0R6UyxDQUFDLENBQUN1VSxVQUEzRTtBQUNILEtBRk0sTUFFQSxJQUFJdlUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVc1csVUFBVixLQUF5QixJQUE3QixFQUFtQztBQUN0Qy9RLE9BQUMsQ0FBQzJVLFdBQUYsR0FBZ0IsQ0FBaEI7QUFDQTNVLE9BQUMsQ0FBQzJVLFdBQUYsSUFBaUIzVSxDQUFDLENBQUN1VSxVQUFGLEdBQWVoTixJQUFJLENBQUMwVyxLQUFMLENBQVdqZSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEdBQXlCLENBQXBDLENBQWhDO0FBQ0g7O0FBRUQsUUFBSXpTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTBZLFFBQVYsS0FBdUIsS0FBM0IsRUFBa0M7QUFDOUJvRixnQkFBVSxHQUFLeUUsVUFBVSxHQUFHaGQsQ0FBQyxDQUFDdVUsVUFBaEIsR0FBOEIsQ0FBQyxDQUFoQyxHQUFxQ3ZVLENBQUMsQ0FBQzJVLFdBQXBEO0FBQ0gsS0FGRCxNQUVPO0FBQ0g0RCxnQkFBVSxHQUFLeUUsVUFBVSxHQUFHYSxjQUFkLEdBQWdDLENBQUMsQ0FBbEMsR0FBdUNDLGNBQXBEO0FBQ0g7O0FBRUQsUUFBSTlkLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXlZLGFBQVYsS0FBNEIsSUFBaEMsRUFBc0M7QUFFbEMsVUFBSWxULENBQUMsQ0FBQ3NVLFVBQUYsSUFBZ0J0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUExQixJQUEwQ3pTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW1YLFFBQVYsS0FBdUIsS0FBckUsRUFBNEU7QUFDeEVtTSxtQkFBVyxHQUFHL2QsQ0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixjQUF2QixFQUF1QzNCLEVBQXZDLENBQTBDc1gsVUFBMUMsQ0FBZDtBQUNILE9BRkQsTUFFTztBQUNIZSxtQkFBVyxHQUFHL2QsQ0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixjQUF2QixFQUF1QzNCLEVBQXZDLENBQTBDc1gsVUFBVSxHQUFHaGQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBakUsQ0FBZDtBQUNIOztBQUVELFVBQUl6UyxDQUFDLENBQUN2RixPQUFGLENBQVU2WCxHQUFWLEtBQWtCLElBQXRCLEVBQTRCO0FBQ3hCLFlBQUl5TCxXQUFXLENBQUMsQ0FBRCxDQUFmLEVBQW9CO0FBQ2hCeEYsb0JBQVUsR0FBRyxDQUFDdlksQ0FBQyxDQUFDd1UsV0FBRixDQUFjOUcsS0FBZCxLQUF3QnFRLFdBQVcsQ0FBQyxDQUFELENBQVgsQ0FBZUcsVUFBdkMsR0FBb0RILFdBQVcsQ0FBQ3JRLEtBQVosRUFBckQsSUFBNEUsQ0FBQyxDQUExRjtBQUNILFNBRkQsTUFFTztBQUNINkssb0JBQVUsR0FBSSxDQUFkO0FBQ0g7QUFDSixPQU5ELE1BTU87QUFDSEEsa0JBQVUsR0FBR3dGLFdBQVcsQ0FBQyxDQUFELENBQVgsR0FBaUJBLFdBQVcsQ0FBQyxDQUFELENBQVgsQ0FBZUcsVUFBZixHQUE0QixDQUFDLENBQTlDLEdBQWtELENBQS9EO0FBQ0g7O0FBRUQsVUFBSWxlLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXNXLFVBQVYsS0FBeUIsSUFBN0IsRUFBbUM7QUFDL0IsWUFBSS9RLENBQUMsQ0FBQ3NVLFVBQUYsSUFBZ0J0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUExQixJQUEwQ3pTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW1YLFFBQVYsS0FBdUIsS0FBckUsRUFBNEU7QUFDeEVtTSxxQkFBVyxHQUFHL2QsQ0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixjQUF2QixFQUF1QzNCLEVBQXZDLENBQTBDc1gsVUFBMUMsQ0FBZDtBQUNILFNBRkQsTUFFTztBQUNIZSxxQkFBVyxHQUFHL2QsQ0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixjQUF2QixFQUF1QzNCLEVBQXZDLENBQTBDc1gsVUFBVSxHQUFHaGQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBdkIsR0FBc0MsQ0FBaEYsQ0FBZDtBQUNIOztBQUVELFlBQUl6UyxDQUFDLENBQUN2RixPQUFGLENBQVU2WCxHQUFWLEtBQWtCLElBQXRCLEVBQTRCO0FBQ3hCLGNBQUl5TCxXQUFXLENBQUMsQ0FBRCxDQUFmLEVBQW9CO0FBQ2hCeEYsc0JBQVUsR0FBRyxDQUFDdlksQ0FBQyxDQUFDd1UsV0FBRixDQUFjOUcsS0FBZCxLQUF3QnFRLFdBQVcsQ0FBQyxDQUFELENBQVgsQ0FBZUcsVUFBdkMsR0FBb0RILFdBQVcsQ0FBQ3JRLEtBQVosRUFBckQsSUFBNEUsQ0FBQyxDQUExRjtBQUNILFdBRkQsTUFFTztBQUNINkssc0JBQVUsR0FBSSxDQUFkO0FBQ0g7QUFDSixTQU5ELE1BTU87QUFDSEEsb0JBQVUsR0FBR3dGLFdBQVcsQ0FBQyxDQUFELENBQVgsR0FBaUJBLFdBQVcsQ0FBQyxDQUFELENBQVgsQ0FBZUcsVUFBZixHQUE0QixDQUFDLENBQTlDLEdBQWtELENBQS9EO0FBQ0g7O0FBRUQzRixrQkFBVSxJQUFJLENBQUN2WSxDQUFDLENBQUM4VSxLQUFGLENBQVFwSCxLQUFSLEtBQWtCcVEsV0FBVyxDQUFDSSxVQUFaLEVBQW5CLElBQStDLENBQTdEO0FBQ0g7QUFDSjs7QUFFRCxXQUFPNUYsVUFBUDtBQUVILEdBekdEOztBQTJHQXRJLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0IwbEIsU0FBaEIsR0FBNEJuTyxLQUFLLENBQUN2WCxTQUFOLENBQWdCMmxCLGNBQWhCLEdBQWlDLFVBQVN0aEIsTUFBVCxFQUFpQjtBQUUxRSxRQUFJaUQsQ0FBQyxHQUFHLElBQVI7O0FBRUEsV0FBT0EsQ0FBQyxDQUFDdkYsT0FBRixDQUFVc0MsTUFBVixDQUFQO0FBRUgsR0FORDs7QUFRQWtULE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0IwakIsbUJBQWhCLEdBQXNDLFlBQVc7QUFFN0MsUUFBSXBjLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSXlkLFVBQVUsR0FBRyxDQURqQjtBQUFBLFFBRUlDLE9BQU8sR0FBRyxDQUZkO0FBQUEsUUFHSVksT0FBTyxHQUFHLEVBSGQ7QUFBQSxRQUlJOVcsR0FKSjs7QUFNQSxRQUFJeEgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVgsUUFBVixLQUF1QixLQUEzQixFQUFrQztBQUM5QnBLLFNBQUcsR0FBR3hILENBQUMsQ0FBQ3NVLFVBQVI7QUFDSCxLQUZELE1BRU87QUFDSG1KLGdCQUFVLEdBQUd6ZCxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUFWLEdBQTJCLENBQUMsQ0FBekM7QUFDQWdMLGFBQU8sR0FBRzFkLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBQVYsR0FBMkIsQ0FBQyxDQUF0QztBQUNBbEwsU0FBRyxHQUFHeEgsQ0FBQyxDQUFDc1UsVUFBRixHQUFlLENBQXJCO0FBQ0g7O0FBRUQsV0FBT21KLFVBQVUsR0FBR2pXLEdBQXBCLEVBQXlCO0FBQ3JCOFcsYUFBTyxDQUFDemlCLElBQVIsQ0FBYTRoQixVQUFiO0FBQ0FBLGdCQUFVLEdBQUdDLE9BQU8sR0FBRzFkLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBQWpDO0FBQ0FnTCxhQUFPLElBQUkxZCxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUFWLElBQTRCMVMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBdEMsR0FBcUR6UyxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUEvRCxHQUFnRjFTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQXJHO0FBQ0g7O0FBRUQsV0FBTzZMLE9BQVA7QUFFSCxHQXhCRDs7QUEwQkFyTyxPQUFLLENBQUN2WCxTQUFOLENBQWdCNmxCLFFBQWhCLEdBQTJCLFlBQVc7QUFFbEMsV0FBTyxJQUFQO0FBRUgsR0FKRDs7QUFNQXRPLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0I4bEIsYUFBaEIsR0FBZ0MsWUFBVztBQUV2QyxRQUFJeGUsQ0FBQyxHQUFHLElBQVI7QUFBQSxRQUNJeWUsZUFESjtBQUFBLFFBQ3FCQyxXQURyQjtBQUFBLFFBQ2tDQyxZQURsQzs7QUFHQUEsZ0JBQVksR0FBRzNlLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXNXLFVBQVYsS0FBeUIsSUFBekIsR0FBZ0MvUSxDQUFDLENBQUN1VSxVQUFGLEdBQWVoTixJQUFJLENBQUMwVyxLQUFMLENBQVdqZSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEdBQXlCLENBQXBDLENBQS9DLEdBQXdGLENBQXZHOztBQUVBLFFBQUl6UyxDQUFDLENBQUN2RixPQUFGLENBQVVvWSxZQUFWLEtBQTJCLElBQS9CLEVBQXFDO0FBQ2pDN1MsT0FBQyxDQUFDd1UsV0FBRixDQUFjeE0sSUFBZCxDQUFtQixjQUFuQixFQUFtQy9QLElBQW5DLENBQXdDLFVBQVNnTixLQUFULEVBQWdCc04sS0FBaEIsRUFBdUI7QUFDM0QsWUFBSUEsS0FBSyxDQUFDMkwsVUFBTixHQUFtQlMsWUFBbkIsR0FBbUN2b0IsQ0FBQyxDQUFDbWMsS0FBRCxDQUFELENBQVM0TCxVQUFULEtBQXdCLENBQTNELEdBQWlFbmUsQ0FBQyxDQUFDNFUsU0FBRixHQUFjLENBQUMsQ0FBcEYsRUFBd0Y7QUFDcEY4SixxQkFBVyxHQUFHbk0sS0FBZDtBQUNBLGlCQUFPLEtBQVA7QUFDSDtBQUNKLE9BTEQ7O0FBT0FrTSxxQkFBZSxHQUFHbFgsSUFBSSxDQUFDcVgsR0FBTCxDQUFTeG9CLENBQUMsQ0FBQ3NvQixXQUFELENBQUQsQ0FBZWpaLElBQWYsQ0FBb0Isa0JBQXBCLElBQTBDekYsQ0FBQyxDQUFDNlQsWUFBckQsS0FBc0UsQ0FBeEY7QUFFQSxhQUFPNEssZUFBUDtBQUVILEtBWkQsTUFZTztBQUNILGFBQU96ZSxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUFqQjtBQUNIO0FBRUosR0F2QkQ7O0FBeUJBekMsT0FBSyxDQUFDdlgsU0FBTixDQUFnQm1tQixJQUFoQixHQUF1QjVPLEtBQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0JvbUIsU0FBaEIsR0FBNEIsVUFBU3ZNLEtBQVQsRUFBZ0JxSixXQUFoQixFQUE2QjtBQUU1RSxRQUFJNWIsQ0FBQyxHQUFHLElBQVI7O0FBRUFBLEtBQUMsQ0FBQzZXLFdBQUYsQ0FBYztBQUNWcmMsVUFBSSxFQUFFO0FBQ0Z3aEIsZUFBTyxFQUFFLE9BRFA7QUFFRi9XLGFBQUssRUFBRThaLFFBQVEsQ0FBQ3hNLEtBQUQ7QUFGYjtBQURJLEtBQWQsRUFLR3FKLFdBTEg7QUFPSCxHQVhEOztBQWFBM0wsT0FBSyxDQUFDdlgsU0FBTixDQUFnQjRlLElBQWhCLEdBQXVCLFVBQVMwSCxRQUFULEVBQW1CO0FBRXRDLFFBQUloZixDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJLENBQUM1SixDQUFDLENBQUM0SixDQUFDLENBQUMrVixPQUFILENBQUQsQ0FBYXhVLFFBQWIsQ0FBc0IsbUJBQXRCLENBQUwsRUFBaUQ7QUFFN0NuTCxPQUFDLENBQUM0SixDQUFDLENBQUMrVixPQUFILENBQUQsQ0FBYXhXLFFBQWIsQ0FBc0IsbUJBQXRCOztBQUVBUyxPQUFDLENBQUNvYSxTQUFGOztBQUNBcGEsT0FBQyxDQUFDOFosUUFBRjs7QUFDQTlaLE9BQUMsQ0FBQ2lmLFFBQUY7O0FBQ0FqZixPQUFDLENBQUNrZixTQUFGOztBQUNBbGYsT0FBQyxDQUFDbWYsVUFBRjs7QUFDQW5mLE9BQUMsQ0FBQ29mLGdCQUFGOztBQUNBcGYsT0FBQyxDQUFDcWYsWUFBRjs7QUFDQXJmLE9BQUMsQ0FBQ2thLFVBQUY7O0FBQ0FsYSxPQUFDLENBQUNpYixlQUFGLENBQWtCLElBQWxCOztBQUNBamIsT0FBQyxDQUFDcWQsWUFBRjtBQUVIOztBQUVELFFBQUkyQixRQUFKLEVBQWM7QUFDVmhmLE9BQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsTUFBbEIsRUFBMEIsQ0FBQzFDLENBQUQsQ0FBMUI7QUFDSDs7QUFFRCxRQUFJQSxDQUFDLENBQUN2RixPQUFGLENBQVU0VixhQUFWLEtBQTRCLElBQWhDLEVBQXNDO0FBQ2xDclEsT0FBQyxDQUFDc2YsT0FBRjtBQUNIOztBQUVELFFBQUt0ZixDQUFDLENBQUN2RixPQUFGLENBQVVvVyxRQUFmLEVBQTBCO0FBRXRCN1EsT0FBQyxDQUFDMlYsTUFBRixHQUFXLEtBQVg7O0FBQ0EzVixPQUFDLENBQUN5VyxRQUFGO0FBRUg7QUFFSixHQXBDRDs7QUFzQ0F4RyxPQUFLLENBQUN2WCxTQUFOLENBQWdCNG1CLE9BQWhCLEdBQTBCLFlBQVc7QUFDakMsUUFBSXRmLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDUXVmLFlBQVksR0FBR2hZLElBQUksQ0FBQ3VSLElBQUwsQ0FBVTlZLENBQUMsQ0FBQ3NVLFVBQUYsR0FBZXRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQW5DLENBRHZCO0FBQUEsUUFFUStNLGlCQUFpQixHQUFHeGYsQ0FBQyxDQUFDb2MsbUJBQUYsR0FBd0JyWCxNQUF4QixDQUErQixVQUFTMGEsR0FBVCxFQUFjO0FBQzdELGFBQVFBLEdBQUcsSUFBSSxDQUFSLElBQWVBLEdBQUcsR0FBR3pmLENBQUMsQ0FBQ3NVLFVBQTlCO0FBQ0gsS0FGbUIsQ0FGNUI7O0FBTUF0VSxLQUFDLENBQUN5VSxPQUFGLENBQVUvVSxHQUFWLENBQWNNLENBQUMsQ0FBQ3dVLFdBQUYsQ0FBY3hNLElBQWQsQ0FBbUIsZUFBbkIsQ0FBZCxFQUFtRHZDLElBQW5ELENBQXdEO0FBQ3BELHFCQUFlLE1BRHFDO0FBRXBELGtCQUFZO0FBRndDLEtBQXhELEVBR0d1QyxJQUhILENBR1EsMEJBSFIsRUFHb0N2QyxJQUhwQyxDQUd5QztBQUNyQyxrQkFBWTtBQUR5QixLQUh6Qzs7QUFPQSxRQUFJekYsQ0FBQyxDQUFDK1QsS0FBRixLQUFZLElBQWhCLEVBQXNCO0FBQ2xCL1QsT0FBQyxDQUFDeVUsT0FBRixDQUFVaFUsR0FBVixDQUFjVCxDQUFDLENBQUN3VSxXQUFGLENBQWN4TSxJQUFkLENBQW1CLGVBQW5CLENBQWQsRUFBbUQvUCxJQUFuRCxDQUF3RCxVQUFTa0IsQ0FBVCxFQUFZO0FBQ2hFLFlBQUl1bUIsaUJBQWlCLEdBQUdGLGlCQUFpQixDQUFDRyxPQUFsQixDQUEwQnhtQixDQUExQixDQUF4QjtBQUVBL0MsU0FBQyxDQUFDLElBQUQsQ0FBRCxDQUFRcVAsSUFBUixDQUFhO0FBQ1Qsa0JBQVEsVUFEQztBQUVULGdCQUFNLGdCQUFnQnpGLENBQUMsQ0FBQ2tRLFdBQWxCLEdBQWdDL1csQ0FGN0I7QUFHVCxzQkFBWSxDQUFDO0FBSEosU0FBYjs7QUFNQSxZQUFJdW1CLGlCQUFpQixLQUFLLENBQUMsQ0FBM0IsRUFBOEI7QUFDM0IsY0FBSUUsaUJBQWlCLEdBQUcsd0JBQXdCNWYsQ0FBQyxDQUFDa1EsV0FBMUIsR0FBd0N3UCxpQkFBaEU7O0FBQ0EsY0FBSXRwQixDQUFDLENBQUMsTUFBTXdwQixpQkFBUCxDQUFELENBQTJCL2tCLE1BQS9CLEVBQXVDO0FBQ3JDekUsYUFBQyxDQUFDLElBQUQsQ0FBRCxDQUFRcVAsSUFBUixDQUFhO0FBQ1Qsa0NBQW9CbWE7QUFEWCxhQUFiO0FBR0Q7QUFDSDtBQUNKLE9BakJEOztBQW1CQTVmLE9BQUMsQ0FBQytULEtBQUYsQ0FBUXRPLElBQVIsQ0FBYSxNQUFiLEVBQXFCLFNBQXJCLEVBQWdDdUMsSUFBaEMsQ0FBcUMsSUFBckMsRUFBMkMvUCxJQUEzQyxDQUFnRCxVQUFTa0IsQ0FBVCxFQUFZO0FBQ3hELFlBQUkwbUIsZ0JBQWdCLEdBQUdMLGlCQUFpQixDQUFDcm1CLENBQUQsQ0FBeEM7QUFFQS9DLFNBQUMsQ0FBQyxJQUFELENBQUQsQ0FBUXFQLElBQVIsQ0FBYTtBQUNULGtCQUFRO0FBREMsU0FBYjtBQUlBclAsU0FBQyxDQUFDLElBQUQsQ0FBRCxDQUFRNFIsSUFBUixDQUFhLFFBQWIsRUFBdUI2UixLQUF2QixHQUErQnBVLElBQS9CLENBQW9DO0FBQ2hDLGtCQUFRLEtBRHdCO0FBRWhDLGdCQUFNLHdCQUF3QnpGLENBQUMsQ0FBQ2tRLFdBQTFCLEdBQXdDL1csQ0FGZDtBQUdoQywyQkFBaUIsZ0JBQWdCNkcsQ0FBQyxDQUFDa1EsV0FBbEIsR0FBZ0MyUCxnQkFIakI7QUFJaEMsd0JBQWUxbUIsQ0FBQyxHQUFHLENBQUwsR0FBVSxNQUFWLEdBQW1Cb21CLFlBSkQ7QUFLaEMsMkJBQWlCLElBTGU7QUFNaEMsc0JBQVk7QUFOb0IsU0FBcEM7QUFTSCxPQWhCRCxFQWdCRzdaLEVBaEJILENBZ0JNMUYsQ0FBQyxDQUFDNlQsWUFoQlIsRUFnQnNCN0wsSUFoQnRCLENBZ0IyQixRQWhCM0IsRUFnQnFDdkMsSUFoQnJDLENBZ0IwQztBQUN0Qyx5QkFBaUIsTUFEcUI7QUFFdEMsb0JBQVk7QUFGMEIsT0FoQjFDLEVBbUJHcWEsR0FuQkg7QUFvQkg7O0FBRUQsU0FBSyxJQUFJM21CLENBQUMsR0FBQzZHLENBQUMsQ0FBQzZULFlBQVIsRUFBc0JyTSxHQUFHLEdBQUNyTyxDQUFDLEdBQUM2RyxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUEzQyxFQUF5RHRaLENBQUMsR0FBR3FPLEdBQTdELEVBQWtFck8sQ0FBQyxFQUFuRSxFQUF1RTtBQUNyRSxVQUFJNkcsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1gsYUFBZCxFQUE2QjtBQUMzQjNSLFNBQUMsQ0FBQ3lVLE9BQUYsQ0FBVS9PLEVBQVYsQ0FBYXZNLENBQWIsRUFBZ0JzTSxJQUFoQixDQUFxQjtBQUFDLHNCQUFZO0FBQWIsU0FBckI7QUFDRCxPQUZELE1BRU87QUFDTHpGLFNBQUMsQ0FBQ3lVLE9BQUYsQ0FBVS9PLEVBQVYsQ0FBYXZNLENBQWIsRUFBZ0JkLFVBQWhCLENBQTJCLFVBQTNCO0FBQ0Q7QUFDRjs7QUFFRDJILEtBQUMsQ0FBQ3VYLFdBQUY7QUFFSCxHQWxFRDs7QUFvRUF0SCxPQUFLLENBQUN2WCxTQUFOLENBQWdCcW5CLGVBQWhCLEdBQWtDLFlBQVc7QUFFekMsUUFBSS9mLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUlBLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdXLE1BQVYsS0FBcUIsSUFBckIsSUFBNkJ6USxDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUExRCxFQUF3RTtBQUNwRXpTLE9BQUMsQ0FBQ29VLFVBQUYsQ0FDSXpWLEdBREosQ0FDUSxhQURSLEVBRUlnRCxFQUZKLENBRU8sYUFGUCxFQUVzQjtBQUNkcWEsZUFBTyxFQUFFO0FBREssT0FGdEIsRUFJTWhjLENBQUMsQ0FBQzZXLFdBSlI7O0FBS0E3VyxPQUFDLENBQUNtVSxVQUFGLENBQ0l4VixHQURKLENBQ1EsYUFEUixFQUVJZ0QsRUFGSixDQUVPLGFBRlAsRUFFc0I7QUFDZHFhLGVBQU8sRUFBRTtBQURLLE9BRnRCLEVBSU1oYyxDQUFDLENBQUM2VyxXQUpSOztBQU1BLFVBQUk3VyxDQUFDLENBQUN2RixPQUFGLENBQVU0VixhQUFWLEtBQTRCLElBQWhDLEVBQXNDO0FBQ2xDclEsU0FBQyxDQUFDb1UsVUFBRixDQUFhelMsRUFBYixDQUFnQixlQUFoQixFQUFpQzNCLENBQUMsQ0FBQ21YLFVBQW5DOztBQUNBblgsU0FBQyxDQUFDbVUsVUFBRixDQUFheFMsRUFBYixDQUFnQixlQUFoQixFQUFpQzNCLENBQUMsQ0FBQ21YLFVBQW5DO0FBQ0g7QUFDSjtBQUVKLEdBdEJEOztBQXdCQWxILE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0JzbkIsYUFBaEIsR0FBZ0MsWUFBVztBQUV2QyxRQUFJaGdCLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUlBLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTRXLElBQVYsS0FBbUIsSUFBbkIsSUFBMkJyUixDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUF4RCxFQUFzRTtBQUNsRXJjLE9BQUMsQ0FBQyxJQUFELEVBQU80SixDQUFDLENBQUMrVCxLQUFULENBQUQsQ0FBaUJwUyxFQUFqQixDQUFvQixhQUFwQixFQUFtQztBQUMvQnFhLGVBQU8sRUFBRTtBQURzQixPQUFuQyxFQUVHaGMsQ0FBQyxDQUFDNlcsV0FGTDs7QUFJQSxVQUFJN1csQ0FBQyxDQUFDdkYsT0FBRixDQUFVNFYsYUFBVixLQUE0QixJQUFoQyxFQUFzQztBQUNsQ3JRLFNBQUMsQ0FBQytULEtBQUYsQ0FBUXBTLEVBQVIsQ0FBVyxlQUFYLEVBQTRCM0IsQ0FBQyxDQUFDbVgsVUFBOUI7QUFDSDtBQUNKOztBQUVELFFBQUluWCxDQUFDLENBQUN2RixPQUFGLENBQVU0VyxJQUFWLEtBQW1CLElBQW5CLElBQTJCclIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVeVgsZ0JBQVYsS0FBK0IsSUFBMUQsSUFBa0VsUyxDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUEvRixFQUE2RztBQUV6R3JjLE9BQUMsQ0FBQyxJQUFELEVBQU80SixDQUFDLENBQUMrVCxLQUFULENBQUQsQ0FDS3BTLEVBREwsQ0FDUSxrQkFEUixFQUM0QnZMLENBQUMsQ0FBQ3NnQixLQUFGLENBQVExVyxDQUFDLENBQUN1YyxTQUFWLEVBQXFCdmMsQ0FBckIsRUFBd0IsSUFBeEIsQ0FENUIsRUFFSzJCLEVBRkwsQ0FFUSxrQkFGUixFQUU0QnZMLENBQUMsQ0FBQ3NnQixLQUFGLENBQVExVyxDQUFDLENBQUN1YyxTQUFWLEVBQXFCdmMsQ0FBckIsRUFBd0IsS0FBeEIsQ0FGNUI7QUFJSDtBQUVKLEdBdEJEOztBQXdCQWlRLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J1bkIsZUFBaEIsR0FBa0MsWUFBVztBQUV6QyxRQUFJamdCLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUtBLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXVYLFlBQWYsRUFBOEI7QUFFMUJoUyxPQUFDLENBQUM4VSxLQUFGLENBQVFuVCxFQUFSLENBQVcsa0JBQVgsRUFBK0J2TCxDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDdWMsU0FBVixFQUFxQnZjLENBQXJCLEVBQXdCLElBQXhCLENBQS9COztBQUNBQSxPQUFDLENBQUM4VSxLQUFGLENBQVFuVCxFQUFSLENBQVcsa0JBQVgsRUFBK0J2TCxDQUFDLENBQUNzZ0IsS0FBRixDQUFRMVcsQ0FBQyxDQUFDdWMsU0FBVixFQUFxQnZjLENBQXJCLEVBQXdCLEtBQXhCLENBQS9CO0FBRUg7QUFFSixHQVhEOztBQWFBaVEsT0FBSyxDQUFDdlgsU0FBTixDQUFnQjBtQixnQkFBaEIsR0FBbUMsWUFBVztBQUUxQyxRQUFJcGYsQ0FBQyxHQUFHLElBQVI7O0FBRUFBLEtBQUMsQ0FBQytmLGVBQUY7O0FBRUEvZixLQUFDLENBQUNnZ0IsYUFBRjs7QUFDQWhnQixLQUFDLENBQUNpZ0IsZUFBRjs7QUFFQWpnQixLQUFDLENBQUM4VSxLQUFGLENBQVFuVCxFQUFSLENBQVcsa0NBQVgsRUFBK0M7QUFDM0N1ZSxZQUFNLEVBQUU7QUFEbUMsS0FBL0MsRUFFR2xnQixDQUFDLENBQUNpWCxZQUZMOztBQUdBalgsS0FBQyxDQUFDOFUsS0FBRixDQUFRblQsRUFBUixDQUFXLGlDQUFYLEVBQThDO0FBQzFDdWUsWUFBTSxFQUFFO0FBRGtDLEtBQTlDLEVBRUdsZ0IsQ0FBQyxDQUFDaVgsWUFGTDs7QUFHQWpYLEtBQUMsQ0FBQzhVLEtBQUYsQ0FBUW5ULEVBQVIsQ0FBVyw4QkFBWCxFQUEyQztBQUN2Q3VlLFlBQU0sRUFBRTtBQUQrQixLQUEzQyxFQUVHbGdCLENBQUMsQ0FBQ2lYLFlBRkw7O0FBR0FqWCxLQUFDLENBQUM4VSxLQUFGLENBQVFuVCxFQUFSLENBQVcsb0NBQVgsRUFBaUQ7QUFDN0N1ZSxZQUFNLEVBQUU7QUFEcUMsS0FBakQsRUFFR2xnQixDQUFDLENBQUNpWCxZQUZMOztBQUlBalgsS0FBQyxDQUFDOFUsS0FBRixDQUFRblQsRUFBUixDQUFXLGFBQVgsRUFBMEIzQixDQUFDLENBQUM4VyxZQUE1Qjs7QUFFQTFnQixLQUFDLENBQUNvQixRQUFELENBQUQsQ0FBWW1LLEVBQVosQ0FBZTNCLENBQUMsQ0FBQ21XLGdCQUFqQixFQUFtQy9mLENBQUMsQ0FBQ3NnQixLQUFGLENBQVExVyxDQUFDLENBQUN3YyxVQUFWLEVBQXNCeGMsQ0FBdEIsQ0FBbkM7O0FBRUEsUUFBSUEsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNFYsYUFBVixLQUE0QixJQUFoQyxFQUFzQztBQUNsQ3JRLE9BQUMsQ0FBQzhVLEtBQUYsQ0FBUW5ULEVBQVIsQ0FBVyxlQUFYLEVBQTRCM0IsQ0FBQyxDQUFDbVgsVUFBOUI7QUFDSDs7QUFFRCxRQUFJblgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVgsYUFBVixLQUE0QixJQUFoQyxFQUFzQztBQUNsQ3RiLE9BQUMsQ0FBQzRKLENBQUMsQ0FBQ3dVLFdBQUgsQ0FBRCxDQUFpQm5OLFFBQWpCLEdBQTRCMUYsRUFBNUIsQ0FBK0IsYUFBL0IsRUFBOEMzQixDQUFDLENBQUMrVyxhQUFoRDtBQUNIOztBQUVEM2dCLEtBQUMsQ0FBQzJILE1BQUQsQ0FBRCxDQUFVNEQsRUFBVixDQUFhLG1DQUFtQzNCLENBQUMsQ0FBQ2tRLFdBQWxELEVBQStEOVosQ0FBQyxDQUFDc2dCLEtBQUYsQ0FBUTFXLENBQUMsQ0FBQzBjLGlCQUFWLEVBQTZCMWMsQ0FBN0IsQ0FBL0Q7QUFFQTVKLEtBQUMsQ0FBQzJILE1BQUQsQ0FBRCxDQUFVNEQsRUFBVixDQUFhLHdCQUF3QjNCLENBQUMsQ0FBQ2tRLFdBQXZDLEVBQW9EOVosQ0FBQyxDQUFDc2dCLEtBQUYsQ0FBUTFXLENBQUMsQ0FBQzJjLE1BQVYsRUFBa0IzYyxDQUFsQixDQUFwRDtBQUVBNUosS0FBQyxDQUFDLG1CQUFELEVBQXNCNEosQ0FBQyxDQUFDd1UsV0FBeEIsQ0FBRCxDQUFzQzdTLEVBQXRDLENBQXlDLFdBQXpDLEVBQXNEM0IsQ0FBQyxDQUFDbUcsY0FBeEQ7QUFFQS9QLEtBQUMsQ0FBQzJILE1BQUQsQ0FBRCxDQUFVNEQsRUFBVixDQUFhLHNCQUFzQjNCLENBQUMsQ0FBQ2tRLFdBQXJDLEVBQWtEbFEsQ0FBQyxDQUFDZ1gsV0FBcEQ7QUFDQTVnQixLQUFDLENBQUM0SixDQUFDLENBQUNnWCxXQUFILENBQUQ7QUFFSCxHQTNDRDs7QUE2Q0EvRyxPQUFLLENBQUN2WCxTQUFOLENBQWdCeW5CLE1BQWhCLEdBQXlCLFlBQVc7QUFFaEMsUUFBSW5nQixDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJQSxDQUFDLENBQUN2RixPQUFGLENBQVVnVyxNQUFWLEtBQXFCLElBQXJCLElBQTZCelEsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBMUQsRUFBd0U7QUFFcEV6UyxPQUFDLENBQUNvVSxVQUFGLENBQWF4UixJQUFiOztBQUNBNUMsT0FBQyxDQUFDbVUsVUFBRixDQUFhdlIsSUFBYjtBQUVIOztBQUVELFFBQUk1QyxDQUFDLENBQUN2RixPQUFGLENBQVU0VyxJQUFWLEtBQW1CLElBQW5CLElBQTJCclIsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBeEQsRUFBc0U7QUFFbEV6UyxPQUFDLENBQUMrVCxLQUFGLENBQVFuUixJQUFSO0FBRUg7QUFFSixHQWpCRDs7QUFtQkFxTixPQUFLLENBQUN2WCxTQUFOLENBQWdCeWUsVUFBaEIsR0FBNkIsVUFBU3haLEtBQVQsRUFBZ0I7QUFFekMsUUFBSXFDLENBQUMsR0FBRyxJQUFSLENBRnlDLENBR3hDOzs7QUFDRCxRQUFHLENBQUNyQyxLQUFLLENBQUM1QixNQUFOLENBQWE2VCxPQUFiLENBQXFCbFAsS0FBckIsQ0FBMkIsdUJBQTNCLENBQUosRUFBeUQ7QUFDckQsVUFBSS9DLEtBQUssQ0FBQ3JILE9BQU4sS0FBa0IsRUFBbEIsSUFBd0IwSixDQUFDLENBQUN2RixPQUFGLENBQVU0VixhQUFWLEtBQTRCLElBQXhELEVBQThEO0FBQzFEclEsU0FBQyxDQUFDNlcsV0FBRixDQUFjO0FBQ1ZyYyxjQUFJLEVBQUU7QUFDRndoQixtQkFBTyxFQUFFaGMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNlgsR0FBVixLQUFrQixJQUFsQixHQUF5QixNQUF6QixHQUFtQztBQUQxQztBQURJLFNBQWQ7QUFLSCxPQU5ELE1BTU8sSUFBSTNVLEtBQUssQ0FBQ3JILE9BQU4sS0FBa0IsRUFBbEIsSUFBd0IwSixDQUFDLENBQUN2RixPQUFGLENBQVU0VixhQUFWLEtBQTRCLElBQXhELEVBQThEO0FBQ2pFclEsU0FBQyxDQUFDNlcsV0FBRixDQUFjO0FBQ1ZyYyxjQUFJLEVBQUU7QUFDRndoQixtQkFBTyxFQUFFaGMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNlgsR0FBVixLQUFrQixJQUFsQixHQUF5QixVQUF6QixHQUFzQztBQUQ3QztBQURJLFNBQWQ7QUFLSDtBQUNKO0FBRUosR0FwQkQ7O0FBc0JBckMsT0FBSyxDQUFDdlgsU0FBTixDQUFnQm9aLFFBQWhCLEdBQTJCLFlBQVc7QUFFbEMsUUFBSTlSLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSW9nQixTQURKO0FBQUEsUUFDZUMsVUFEZjtBQUFBLFFBQzJCQyxVQUQzQjtBQUFBLFFBQ3VDQyxRQUR2Qzs7QUFHQSxhQUFTQyxVQUFULENBQW9CQyxXQUFwQixFQUFpQztBQUU3QnJxQixPQUFDLENBQUMsZ0JBQUQsRUFBbUJxcUIsV0FBbkIsQ0FBRCxDQUFpQ3hvQixJQUFqQyxDQUFzQyxZQUFXO0FBRTdDLFlBQUl5b0IsS0FBSyxHQUFHdHFCLENBQUMsQ0FBQyxJQUFELENBQWI7QUFBQSxZQUNJdXFCLFdBQVcsR0FBR3ZxQixDQUFDLENBQUMsSUFBRCxDQUFELENBQVFxUCxJQUFSLENBQWEsV0FBYixDQURsQjtBQUFBLFlBRUltYixXQUFXLEdBQUd4cUIsQ0FBQyxDQUFDLElBQUQsQ0FBRCxDQUFRcVAsSUFBUixDQUFhLGFBQWIsQ0FGbEI7QUFBQSxZQUdJb2IsVUFBVSxHQUFJenFCLENBQUMsQ0FBQyxJQUFELENBQUQsQ0FBUXFQLElBQVIsQ0FBYSxZQUFiLEtBQThCekYsQ0FBQyxDQUFDK1YsT0FBRixDQUFVdFEsSUFBVixDQUFlLFlBQWYsQ0FIaEQ7QUFBQSxZQUlJcWIsV0FBVyxHQUFHdHBCLFFBQVEsQ0FBQ3FqQixhQUFULENBQXVCLEtBQXZCLENBSmxCOztBQU1BaUcsbUJBQVcsQ0FBQ0MsTUFBWixHQUFxQixZQUFXO0FBRTVCTCxlQUFLLENBQ0FySSxPQURMLENBQ2E7QUFBRTRFLG1CQUFPLEVBQUU7QUFBWCxXQURiLEVBQzZCLEdBRDdCLEVBQ2tDLFlBQVc7QUFFckMsZ0JBQUkyRCxXQUFKLEVBQWlCO0FBQ2JGLG1CQUFLLENBQ0FqYixJQURMLENBQ1UsUUFEVixFQUNvQm1iLFdBRHBCOztBQUdBLGtCQUFJQyxVQUFKLEVBQWdCO0FBQ1pILHFCQUFLLENBQ0FqYixJQURMLENBQ1UsT0FEVixFQUNtQm9iLFVBRG5CO0FBRUg7QUFDSjs7QUFFREgsaUJBQUssQ0FDQWpiLElBREwsQ0FDVSxLQURWLEVBQ2lCa2IsV0FEakIsRUFFS3RJLE9BRkwsQ0FFYTtBQUFFNEUscUJBQU8sRUFBRTtBQUFYLGFBRmIsRUFFNkIsR0FGN0IsRUFFa0MsWUFBVztBQUNyQ3lELG1CQUFLLENBQ0Fyb0IsVUFETCxDQUNnQixrQ0FEaEIsRUFFS29oQixXQUZMLENBRWlCLGVBRmpCO0FBR0gsYUFOTDs7QUFPQXpaLGFBQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsWUFBbEIsRUFBZ0MsQ0FBQzFDLENBQUQsRUFBSTBnQixLQUFKLEVBQVdDLFdBQVgsQ0FBaEM7QUFDSCxXQXJCTDtBQXVCSCxTQXpCRDs7QUEyQkFHLG1CQUFXLENBQUNFLE9BQVosR0FBc0IsWUFBVztBQUU3Qk4sZUFBSyxDQUNBcm9CLFVBREwsQ0FDaUIsV0FEakIsRUFFS29oQixXQUZMLENBRWtCLGVBRmxCLEVBR0tsYSxRQUhMLENBR2Usc0JBSGY7O0FBS0FTLFdBQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsZUFBbEIsRUFBbUMsQ0FBRTFDLENBQUYsRUFBSzBnQixLQUFMLEVBQVlDLFdBQVosQ0FBbkM7QUFFSCxTQVREOztBQVdBRyxtQkFBVyxDQUFDN1QsR0FBWixHQUFrQjBULFdBQWxCO0FBRUgsT0FoREQ7QUFrREg7O0FBRUQsUUFBSTNnQixDQUFDLENBQUN2RixPQUFGLENBQVVzVyxVQUFWLEtBQXlCLElBQTdCLEVBQW1DO0FBQy9CLFVBQUkvUSxDQUFDLENBQUN2RixPQUFGLENBQVVtWCxRQUFWLEtBQXVCLElBQTNCLEVBQWlDO0FBQzdCME8sa0JBQVUsR0FBR3RnQixDQUFDLENBQUM2VCxZQUFGLElBQWtCN1QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBVixHQUF5QixDQUF6QixHQUE2QixDQUEvQyxDQUFiO0FBQ0E4TixnQkFBUSxHQUFHRCxVQUFVLEdBQUd0Z0IsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBdkIsR0FBc0MsQ0FBakQ7QUFDSCxPQUhELE1BR087QUFDSDZOLGtCQUFVLEdBQUcvWSxJQUFJLENBQUNDLEdBQUwsQ0FBUyxDQUFULEVBQVl4SCxDQUFDLENBQUM2VCxZQUFGLElBQWtCN1QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBVixHQUF5QixDQUF6QixHQUE2QixDQUEvQyxDQUFaLENBQWI7QUFDQThOLGdCQUFRLEdBQUcsS0FBS3ZnQixDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEdBQXlCLENBQXpCLEdBQTZCLENBQWxDLElBQXVDelMsQ0FBQyxDQUFDNlQsWUFBcEQ7QUFDSDtBQUNKLEtBUkQsTUFRTztBQUNIeU0sZ0JBQVUsR0FBR3RnQixDQUFDLENBQUN2RixPQUFGLENBQVVtWCxRQUFWLEdBQXFCNVIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBVixHQUF5QnpTLENBQUMsQ0FBQzZULFlBQWhELEdBQStEN1QsQ0FBQyxDQUFDNlQsWUFBOUU7QUFDQTBNLGNBQVEsR0FBR2haLElBQUksQ0FBQ3VSLElBQUwsQ0FBVXdILFVBQVUsR0FBR3RnQixDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFqQyxDQUFYOztBQUNBLFVBQUl6UyxDQUFDLENBQUN2RixPQUFGLENBQVVnWCxJQUFWLEtBQW1CLElBQXZCLEVBQTZCO0FBQ3pCLFlBQUk2TyxVQUFVLEdBQUcsQ0FBakIsRUFBb0JBLFVBQVU7QUFDOUIsWUFBSUMsUUFBUSxJQUFJdmdCLENBQUMsQ0FBQ3NVLFVBQWxCLEVBQThCaU0sUUFBUTtBQUN6QztBQUNKOztBQUVESCxhQUFTLEdBQUdwZ0IsQ0FBQyxDQUFDK1YsT0FBRixDQUFVL04sSUFBVixDQUFlLGNBQWYsRUFBK0JuUCxLQUEvQixDQUFxQ3luQixVQUFyQyxFQUFpREMsUUFBakQsQ0FBWjs7QUFFQSxRQUFJdmdCLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXFYLFFBQVYsS0FBdUIsYUFBM0IsRUFBMEM7QUFDdEMsVUFBSW1QLFNBQVMsR0FBR1gsVUFBVSxHQUFHLENBQTdCO0FBQUEsVUFDSVksU0FBUyxHQUFHWCxRQURoQjtBQUFBLFVBRUk5TCxPQUFPLEdBQUd6VSxDQUFDLENBQUMrVixPQUFGLENBQVUvTixJQUFWLENBQWUsY0FBZixDQUZkOztBQUlBLFdBQUssSUFBSTdPLENBQUMsR0FBRyxDQUFiLEVBQWdCQSxDQUFDLEdBQUc2RyxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUE5QixFQUE4Q3ZaLENBQUMsRUFBL0MsRUFBbUQ7QUFDL0MsWUFBSThuQixTQUFTLEdBQUcsQ0FBaEIsRUFBbUJBLFNBQVMsR0FBR2poQixDQUFDLENBQUNzVSxVQUFGLEdBQWUsQ0FBM0I7QUFDbkI4TCxpQkFBUyxHQUFHQSxTQUFTLENBQUMxZ0IsR0FBVixDQUFjK1UsT0FBTyxDQUFDL08sRUFBUixDQUFXdWIsU0FBWCxDQUFkLENBQVo7QUFDQWIsaUJBQVMsR0FBR0EsU0FBUyxDQUFDMWdCLEdBQVYsQ0FBYytVLE9BQU8sQ0FBQy9PLEVBQVIsQ0FBV3diLFNBQVgsQ0FBZCxDQUFaO0FBQ0FELGlCQUFTO0FBQ1RDLGlCQUFTO0FBQ1o7QUFDSjs7QUFFRFYsY0FBVSxDQUFDSixTQUFELENBQVY7O0FBRUEsUUFBSXBnQixDQUFDLENBQUNzVSxVQUFGLElBQWdCdFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBOUIsRUFBNEM7QUFDeEM0TixnQkFBVSxHQUFHcmdCLENBQUMsQ0FBQytWLE9BQUYsQ0FBVS9OLElBQVYsQ0FBZSxjQUFmLENBQWI7QUFDQXdZLGdCQUFVLENBQUNILFVBQUQsQ0FBVjtBQUNILEtBSEQsTUFJQSxJQUFJcmdCLENBQUMsQ0FBQzZULFlBQUYsSUFBa0I3VCxDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUEvQyxFQUE2RDtBQUN6RDROLGdCQUFVLEdBQUdyZ0IsQ0FBQyxDQUFDK1YsT0FBRixDQUFVL04sSUFBVixDQUFlLGVBQWYsRUFBZ0NuUCxLQUFoQyxDQUFzQyxDQUF0QyxFQUF5Q21ILENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQW5ELENBQWI7QUFDQStOLGdCQUFVLENBQUNILFVBQUQsQ0FBVjtBQUNILEtBSEQsTUFHTyxJQUFJcmdCLENBQUMsQ0FBQzZULFlBQUYsS0FBbUIsQ0FBdkIsRUFBMEI7QUFDN0J3TSxnQkFBVSxHQUFHcmdCLENBQUMsQ0FBQytWLE9BQUYsQ0FBVS9OLElBQVYsQ0FBZSxlQUFmLEVBQWdDblAsS0FBaEMsQ0FBc0NtSCxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEdBQXlCLENBQUMsQ0FBaEUsQ0FBYjtBQUNBK04sZ0JBQVUsQ0FBQ0gsVUFBRCxDQUFWO0FBQ0g7QUFFSixHQTFHRDs7QUE0R0FwUSxPQUFLLENBQUN2WCxTQUFOLENBQWdCeW1CLFVBQWhCLEdBQTZCLFlBQVc7QUFFcEMsUUFBSW5mLENBQUMsR0FBRyxJQUFSOztBQUVBQSxLQUFDLENBQUNnWCxXQUFGOztBQUVBaFgsS0FBQyxDQUFDd1UsV0FBRixDQUFjeEwsR0FBZCxDQUFrQjtBQUNkaVUsYUFBTyxFQUFFO0FBREssS0FBbEI7O0FBSUFqZCxLQUFDLENBQUMrVixPQUFGLENBQVUwRCxXQUFWLENBQXNCLGVBQXRCOztBQUVBelosS0FBQyxDQUFDbWdCLE1BQUY7O0FBRUEsUUFBSW5nQixDQUFDLENBQUN2RixPQUFGLENBQVVxWCxRQUFWLEtBQXVCLGFBQTNCLEVBQTBDO0FBQ3RDOVIsT0FBQyxDQUFDbWhCLG1CQUFGO0FBQ0g7QUFFSixHQWxCRDs7QUFvQkFsUixPQUFLLENBQUN2WCxTQUFOLENBQWdCK0ssSUFBaEIsR0FBdUJ3TSxLQUFLLENBQUN2WCxTQUFOLENBQWdCMG9CLFNBQWhCLEdBQTRCLFlBQVc7QUFFMUQsUUFBSXBoQixDQUFDLEdBQUcsSUFBUjs7QUFFQUEsS0FBQyxDQUFDNlcsV0FBRixDQUFjO0FBQ1ZyYyxVQUFJLEVBQUU7QUFDRndoQixlQUFPLEVBQUU7QUFEUDtBQURJLEtBQWQ7QUFNSCxHQVZEOztBQVlBL0wsT0FBSyxDQUFDdlgsU0FBTixDQUFnQmdrQixpQkFBaEIsR0FBb0MsWUFBVztBQUUzQyxRQUFJMWMsQ0FBQyxHQUFHLElBQVI7O0FBRUFBLEtBQUMsQ0FBQ2liLGVBQUY7O0FBQ0FqYixLQUFDLENBQUNnWCxXQUFGO0FBRUgsR0FQRDs7QUFTQS9HLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0Iyb0IsS0FBaEIsR0FBd0JwUixLQUFLLENBQUN2WCxTQUFOLENBQWdCNG9CLFVBQWhCLEdBQTZCLFlBQVc7QUFFNUQsUUFBSXRoQixDQUFDLEdBQUcsSUFBUjs7QUFFQUEsS0FBQyxDQUFDMlcsYUFBRjs7QUFDQTNXLEtBQUMsQ0FBQzJWLE1BQUYsR0FBVyxJQUFYO0FBRUgsR0FQRDs7QUFTQTFGLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0I2b0IsSUFBaEIsR0FBdUJ0UixLQUFLLENBQUN2WCxTQUFOLENBQWdCOG9CLFNBQWhCLEdBQTRCLFlBQVc7QUFFMUQsUUFBSXhoQixDQUFDLEdBQUcsSUFBUjs7QUFFQUEsS0FBQyxDQUFDeVcsUUFBRjs7QUFDQXpXLEtBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW9XLFFBQVYsR0FBcUIsSUFBckI7QUFDQTdRLEtBQUMsQ0FBQzJWLE1BQUYsR0FBVyxLQUFYO0FBQ0EzVixLQUFDLENBQUN3VixRQUFGLEdBQWEsS0FBYjtBQUNBeFYsS0FBQyxDQUFDeVYsV0FBRixHQUFnQixLQUFoQjtBQUVILEdBVkQ7O0FBWUF4RixPQUFLLENBQUN2WCxTQUFOLENBQWdCK29CLFNBQWhCLEdBQTRCLFVBQVN4YyxLQUFULEVBQWdCO0FBRXhDLFFBQUlqRixDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJLENBQUNBLENBQUMsQ0FBQ2lWLFNBQVAsRUFBbUI7QUFFZmpWLE9BQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsYUFBbEIsRUFBaUMsQ0FBQzFDLENBQUQsRUFBSWlGLEtBQUosQ0FBakM7O0FBRUFqRixPQUFDLENBQUN3VCxTQUFGLEdBQWMsS0FBZDs7QUFFQSxVQUFJeFQsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBN0IsRUFBMkM7QUFDdkN6UyxTQUFDLENBQUNnWCxXQUFGO0FBQ0g7O0FBRURoWCxPQUFDLENBQUM0VSxTQUFGLEdBQWMsSUFBZDs7QUFFQSxVQUFLNVUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVb1csUUFBZixFQUEwQjtBQUN0QjdRLFNBQUMsQ0FBQ3lXLFFBQUY7QUFDSDs7QUFFRCxVQUFJelcsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNFYsYUFBVixLQUE0QixJQUFoQyxFQUFzQztBQUNsQ3JRLFNBQUMsQ0FBQ3NmLE9BQUY7O0FBRUEsWUFBSXRmLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWtYLGFBQWQsRUFBNkI7QUFDekIsY0FBSStQLGFBQWEsR0FBR3RyQixDQUFDLENBQUM0SixDQUFDLENBQUN5VSxPQUFGLENBQVUzWCxHQUFWLENBQWNrRCxDQUFDLENBQUM2VCxZQUFoQixDQUFELENBQXJCO0FBQ0E2Tix1QkFBYSxDQUFDamMsSUFBZCxDQUFtQixVQUFuQixFQUErQixDQUEvQixFQUFrQ2tjLEtBQWxDO0FBQ0g7QUFDSjtBQUVKO0FBRUosR0EvQkQ7O0FBaUNBMVIsT0FBSyxDQUFDdlgsU0FBTixDQUFnQnlSLElBQWhCLEdBQXVCOEYsS0FBSyxDQUFDdlgsU0FBTixDQUFnQmtwQixTQUFoQixHQUE0QixZQUFXO0FBRTFELFFBQUk1aEIsQ0FBQyxHQUFHLElBQVI7O0FBRUFBLEtBQUMsQ0FBQzZXLFdBQUYsQ0FBYztBQUNWcmMsVUFBSSxFQUFFO0FBQ0Z3aEIsZUFBTyxFQUFFO0FBRFA7QUFESSxLQUFkO0FBTUgsR0FWRDs7QUFZQS9MLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J5TixjQUFoQixHQUFpQyxVQUFTeEksS0FBVCxFQUFnQjtBQUU3Q0EsU0FBSyxDQUFDd0ksY0FBTjtBQUVILEdBSkQ7O0FBTUE4SixPQUFLLENBQUN2WCxTQUFOLENBQWdCeW9CLG1CQUFoQixHQUFzQyxVQUFVVSxRQUFWLEVBQXFCO0FBRXZEQSxZQUFRLEdBQUdBLFFBQVEsSUFBSSxDQUF2Qjs7QUFFQSxRQUFJN2hCLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSThoQixXQUFXLEdBQUcxckIsQ0FBQyxDQUFFLGdCQUFGLEVBQW9CNEosQ0FBQyxDQUFDK1YsT0FBdEIsQ0FEbkI7QUFBQSxRQUVJMkssS0FGSjtBQUFBLFFBR0lDLFdBSEo7QUFBQSxRQUlJQyxXQUpKO0FBQUEsUUFLSUMsVUFMSjtBQUFBLFFBTUlDLFdBTko7O0FBUUEsUUFBS2dCLFdBQVcsQ0FBQ2puQixNQUFqQixFQUEwQjtBQUV0QjZsQixXQUFLLEdBQUdvQixXQUFXLENBQUNqSSxLQUFaLEVBQVI7QUFDQThHLGlCQUFXLEdBQUdELEtBQUssQ0FBQ2piLElBQU4sQ0FBVyxXQUFYLENBQWQ7QUFDQW1iLGlCQUFXLEdBQUdGLEtBQUssQ0FBQ2piLElBQU4sQ0FBVyxhQUFYLENBQWQ7QUFDQW9iLGdCQUFVLEdBQUlILEtBQUssQ0FBQ2piLElBQU4sQ0FBVyxZQUFYLEtBQTRCekYsQ0FBQyxDQUFDK1YsT0FBRixDQUFVdFEsSUFBVixDQUFlLFlBQWYsQ0FBMUM7QUFDQXFiLGlCQUFXLEdBQUd0cEIsUUFBUSxDQUFDcWpCLGFBQVQsQ0FBdUIsS0FBdkIsQ0FBZDs7QUFFQWlHLGlCQUFXLENBQUNDLE1BQVosR0FBcUIsWUFBVztBQUU1QixZQUFJSCxXQUFKLEVBQWlCO0FBQ2JGLGVBQUssQ0FDQWpiLElBREwsQ0FDVSxRQURWLEVBQ29CbWIsV0FEcEI7O0FBR0EsY0FBSUMsVUFBSixFQUFnQjtBQUNaSCxpQkFBSyxDQUNBamIsSUFETCxDQUNVLE9BRFYsRUFDbUJvYixVQURuQjtBQUVIO0FBQ0o7O0FBRURILGFBQUssQ0FDQWpiLElBREwsQ0FDVyxLQURYLEVBQ2tCa2IsV0FEbEIsRUFFS3RvQixVQUZMLENBRWdCLGtDQUZoQixFQUdLb2hCLFdBSEwsQ0FHaUIsZUFIakI7O0FBS0EsWUFBS3paLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZWLGNBQVYsS0FBNkIsSUFBbEMsRUFBeUM7QUFDckN0USxXQUFDLENBQUNnWCxXQUFGO0FBQ0g7O0FBRURoWCxTQUFDLENBQUMrVixPQUFGLENBQVVyVCxPQUFWLENBQWtCLFlBQWxCLEVBQWdDLENBQUUxQyxDQUFGLEVBQUswZ0IsS0FBTCxFQUFZQyxXQUFaLENBQWhDOztBQUNBM2dCLFNBQUMsQ0FBQ21oQixtQkFBRjtBQUVILE9BeEJEOztBQTBCQUwsaUJBQVcsQ0FBQ0UsT0FBWixHQUFzQixZQUFXO0FBRTdCLFlBQUthLFFBQVEsR0FBRyxDQUFoQixFQUFvQjtBQUVoQjtBQUNwQjtBQUNBO0FBQ0E7QUFDQTtBQUNvQi9mLG9CQUFVLENBQUUsWUFBVztBQUNuQjlCLGFBQUMsQ0FBQ21oQixtQkFBRixDQUF1QlUsUUFBUSxHQUFHLENBQWxDO0FBQ0gsV0FGUyxFQUVQLEdBRk8sQ0FBVjtBQUlILFNBWEQsTUFXTztBQUVIbkIsZUFBSyxDQUNBcm9CLFVBREwsQ0FDaUIsV0FEakIsRUFFS29oQixXQUZMLENBRWtCLGVBRmxCLEVBR0tsYSxRQUhMLENBR2Usc0JBSGY7O0FBS0FTLFdBQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsZUFBbEIsRUFBbUMsQ0FBRTFDLENBQUYsRUFBSzBnQixLQUFMLEVBQVlDLFdBQVosQ0FBbkM7O0FBRUEzZ0IsV0FBQyxDQUFDbWhCLG1CQUFGO0FBRUg7QUFFSixPQTFCRDs7QUE0QkFMLGlCQUFXLENBQUM3VCxHQUFaLEdBQWtCMFQsV0FBbEI7QUFFSCxLQWhFRCxNQWdFTztBQUVIM2dCLE9BQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsaUJBQWxCLEVBQXFDLENBQUUxQyxDQUFGLENBQXJDO0FBRUg7QUFFSixHQWxGRDs7QUFvRkFpUSxPQUFLLENBQUN2WCxTQUFOLENBQWdCd08sT0FBaEIsR0FBMEIsVUFBVTZhLFlBQVYsRUFBeUI7QUFFL0MsUUFBSS9oQixDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQWM2VCxZQUFkO0FBQUEsUUFBNEJtTyxnQkFBNUI7O0FBRUFBLG9CQUFnQixHQUFHaGlCLENBQUMsQ0FBQ3NVLFVBQUYsR0FBZXRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQTVDLENBSitDLENBTS9DO0FBQ0E7O0FBQ0EsUUFBSSxDQUFDelMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVgsUUFBWCxJQUF5QjVSLENBQUMsQ0FBQzZULFlBQUYsR0FBaUJtTyxnQkFBOUMsRUFBa0U7QUFDOURoaUIsT0FBQyxDQUFDNlQsWUFBRixHQUFpQm1PLGdCQUFqQjtBQUNILEtBVjhDLENBWS9DOzs7QUFDQSxRQUFLaGlCLENBQUMsQ0FBQ3NVLFVBQUYsSUFBZ0J0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUEvQixFQUE4QztBQUMxQ3pTLE9BQUMsQ0FBQzZULFlBQUYsR0FBaUIsQ0FBakI7QUFFSDs7QUFFREEsZ0JBQVksR0FBRzdULENBQUMsQ0FBQzZULFlBQWpCOztBQUVBN1QsS0FBQyxDQUFDcEMsT0FBRixDQUFVLElBQVY7O0FBRUF4SCxLQUFDLENBQUMwQixNQUFGLENBQVNrSSxDQUFULEVBQVlBLENBQUMsQ0FBQ3VULFFBQWQsRUFBd0I7QUFBRU0sa0JBQVksRUFBRUE7QUFBaEIsS0FBeEI7O0FBRUE3VCxLQUFDLENBQUNzWCxJQUFGOztBQUVBLFFBQUksQ0FBQ3lLLFlBQUwsRUFBb0I7QUFFaEIvaEIsT0FBQyxDQUFDNlcsV0FBRixDQUFjO0FBQ1ZyYyxZQUFJLEVBQUU7QUFDRndoQixpQkFBTyxFQUFFLE9BRFA7QUFFRi9XLGVBQUssRUFBRTRPO0FBRkw7QUFESSxPQUFkLEVBS0csS0FMSDtBQU9IO0FBRUosR0FyQ0Q7O0FBdUNBNUQsT0FBSyxDQUFDdlgsU0FBTixDQUFnQjJlLG1CQUFoQixHQUFzQyxZQUFXO0FBRTdDLFFBQUlyWCxDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQWNvYixVQUFkO0FBQUEsUUFBMEI2RyxpQkFBMUI7QUFBQSxRQUE2Q0MsQ0FBN0M7QUFBQSxRQUNJQyxrQkFBa0IsR0FBR25pQixDQUFDLENBQUN2RixPQUFGLENBQVUyWCxVQUFWLElBQXdCLElBRGpEOztBQUdBLFFBQUtoYyxDQUFDLENBQUNrTSxJQUFGLENBQU82ZixrQkFBUCxNQUErQixPQUEvQixJQUEwQ0Esa0JBQWtCLENBQUN0bkIsTUFBbEUsRUFBMkU7QUFFdkVtRixPQUFDLENBQUNtUyxTQUFGLEdBQWNuUyxDQUFDLENBQUN2RixPQUFGLENBQVUwWCxTQUFWLElBQXVCLFFBQXJDOztBQUVBLFdBQU1pSixVQUFOLElBQW9CK0csa0JBQXBCLEVBQXlDO0FBRXJDRCxTQUFDLEdBQUdsaUIsQ0FBQyxDQUFDcVYsV0FBRixDQUFjeGEsTUFBZCxHQUFxQixDQUF6Qjs7QUFFQSxZQUFJc25CLGtCQUFrQixDQUFDeHBCLGNBQW5CLENBQWtDeWlCLFVBQWxDLENBQUosRUFBbUQ7QUFDL0M2RywyQkFBaUIsR0FBR0Usa0JBQWtCLENBQUMvRyxVQUFELENBQWxCLENBQStCQSxVQUFuRCxDQUQrQyxDQUcvQztBQUNBOztBQUNBLGlCQUFPOEcsQ0FBQyxJQUFJLENBQVosRUFBZ0I7QUFDWixnQkFBSWxpQixDQUFDLENBQUNxVixXQUFGLENBQWM2TSxDQUFkLEtBQW9CbGlCLENBQUMsQ0FBQ3FWLFdBQUYsQ0FBYzZNLENBQWQsTUFBcUJELGlCQUE3QyxFQUFpRTtBQUM3RGppQixlQUFDLENBQUNxVixXQUFGLENBQWMrTSxNQUFkLENBQXFCRixDQUFyQixFQUF1QixDQUF2QjtBQUNIOztBQUNEQSxhQUFDO0FBQ0o7O0FBRURsaUIsV0FBQyxDQUFDcVYsV0FBRixDQUFjeFosSUFBZCxDQUFtQm9tQixpQkFBbkI7O0FBQ0FqaUIsV0FBQyxDQUFDc1Ysa0JBQUYsQ0FBcUIyTSxpQkFBckIsSUFBMENFLGtCQUFrQixDQUFDL0csVUFBRCxDQUFsQixDQUErQmxRLFFBQXpFO0FBRUg7QUFFSjs7QUFFRGxMLE9BQUMsQ0FBQ3FWLFdBQUYsQ0FBY25RLElBQWQsQ0FBbUIsVUFBU21WLENBQVQsRUFBWUMsQ0FBWixFQUFlO0FBQzlCLGVBQVN0YSxDQUFDLENBQUN2RixPQUFGLENBQVVzWCxXQUFaLEdBQTRCc0ksQ0FBQyxHQUFDQyxDQUE5QixHQUFrQ0EsQ0FBQyxHQUFDRCxDQUEzQztBQUNILE9BRkQ7QUFJSDtBQUVKLEdBdENEOztBQXdDQXBLLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J3ZixNQUFoQixHQUF5QixZQUFXO0FBRWhDLFFBQUlsWSxDQUFDLEdBQUcsSUFBUjs7QUFFQUEsS0FBQyxDQUFDeVUsT0FBRixHQUNJelUsQ0FBQyxDQUFDd1UsV0FBRixDQUNLbk4sUUFETCxDQUNjckgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVOFgsS0FEeEIsRUFFS2hULFFBRkwsQ0FFYyxhQUZkLENBREo7QUFLQVMsS0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDeVUsT0FBRixDQUFVNVosTUFBekI7O0FBRUEsUUFBSW1GLENBQUMsQ0FBQzZULFlBQUYsSUFBa0I3VCxDQUFDLENBQUNzVSxVQUFwQixJQUFrQ3RVLENBQUMsQ0FBQzZULFlBQUYsS0FBbUIsQ0FBekQsRUFBNEQ7QUFDeEQ3VCxPQUFDLENBQUM2VCxZQUFGLEdBQWlCN1QsQ0FBQyxDQUFDNlQsWUFBRixHQUFpQjdULENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBQTVDO0FBQ0g7O0FBRUQsUUFBSTFTLENBQUMsQ0FBQ3NVLFVBQUYsSUFBZ0J0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUE5QixFQUE0QztBQUN4Q3pTLE9BQUMsQ0FBQzZULFlBQUYsR0FBaUIsQ0FBakI7QUFDSDs7QUFFRDdULEtBQUMsQ0FBQ3FYLG1CQUFGOztBQUVBclgsS0FBQyxDQUFDaWYsUUFBRjs7QUFDQWpmLEtBQUMsQ0FBQ2lhLGFBQUY7O0FBQ0FqYSxLQUFDLENBQUN3WixXQUFGOztBQUNBeFosS0FBQyxDQUFDcWYsWUFBRjs7QUFDQXJmLEtBQUMsQ0FBQytmLGVBQUY7O0FBQ0EvZixLQUFDLENBQUMwWixTQUFGOztBQUNBMVosS0FBQyxDQUFDa2EsVUFBRjs7QUFDQWxhLEtBQUMsQ0FBQ2dnQixhQUFGOztBQUNBaGdCLEtBQUMsQ0FBQ3ljLGtCQUFGOztBQUNBemMsS0FBQyxDQUFDaWdCLGVBQUY7O0FBRUFqZ0IsS0FBQyxDQUFDaWIsZUFBRixDQUFrQixLQUFsQixFQUF5QixJQUF6Qjs7QUFFQSxRQUFJamIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVgsYUFBVixLQUE0QixJQUFoQyxFQUFzQztBQUNsQ3RiLE9BQUMsQ0FBQzRKLENBQUMsQ0FBQ3dVLFdBQUgsQ0FBRCxDQUFpQm5OLFFBQWpCLEdBQTRCMUYsRUFBNUIsQ0FBK0IsYUFBL0IsRUFBOEMzQixDQUFDLENBQUMrVyxhQUFoRDtBQUNIOztBQUVEL1csS0FBQyxDQUFDbWEsZUFBRixDQUFrQixPQUFPbmEsQ0FBQyxDQUFDNlQsWUFBVCxLQUEwQixRQUExQixHQUFxQzdULENBQUMsQ0FBQzZULFlBQXZDLEdBQXNELENBQXhFOztBQUVBN1QsS0FBQyxDQUFDZ1gsV0FBRjs7QUFDQWhYLEtBQUMsQ0FBQ3FkLFlBQUY7O0FBRUFyZCxLQUFDLENBQUMyVixNQUFGLEdBQVcsQ0FBQzNWLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW9XLFFBQXRCOztBQUNBN1EsS0FBQyxDQUFDeVcsUUFBRjs7QUFFQXpXLEtBQUMsQ0FBQytWLE9BQUYsQ0FBVXJULE9BQVYsQ0FBa0IsUUFBbEIsRUFBNEIsQ0FBQzFDLENBQUQsQ0FBNUI7QUFFSCxHQWhERDs7QUFrREFpUSxPQUFLLENBQUN2WCxTQUFOLENBQWdCaWtCLE1BQWhCLEdBQXlCLFlBQVc7QUFFaEMsUUFBSTNjLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUk1SixDQUFDLENBQUMySCxNQUFELENBQUQsQ0FBVTJQLEtBQVYsT0FBc0IxTixDQUFDLENBQUNvVyxXQUE1QixFQUF5QztBQUNyQ2hRLGtCQUFZLENBQUNwRyxDQUFDLENBQUNxaUIsV0FBSCxDQUFaO0FBQ0FyaUIsT0FBQyxDQUFDcWlCLFdBQUYsR0FBZ0J0a0IsTUFBTSxDQUFDK0QsVUFBUCxDQUFrQixZQUFXO0FBQ3pDOUIsU0FBQyxDQUFDb1csV0FBRixHQUFnQmhnQixDQUFDLENBQUMySCxNQUFELENBQUQsQ0FBVTJQLEtBQVYsRUFBaEI7O0FBQ0ExTixTQUFDLENBQUNpYixlQUFGOztBQUNBLFlBQUksQ0FBQ2piLENBQUMsQ0FBQ2lWLFNBQVAsRUFBbUI7QUFBRWpWLFdBQUMsQ0FBQ2dYLFdBQUY7QUFBa0I7QUFDMUMsT0FKZSxFQUliLEVBSmEsQ0FBaEI7QUFLSDtBQUNKLEdBWkQ7O0FBY0EvRyxPQUFLLENBQUN2WCxTQUFOLENBQWdCNHBCLFdBQWhCLEdBQThCclMsS0FBSyxDQUFDdlgsU0FBTixDQUFnQjZwQixXQUFoQixHQUE4QixVQUFTdGQsS0FBVCxFQUFnQnVkLFlBQWhCLEVBQThCQyxTQUE5QixFQUF5QztBQUVqRyxRQUFJemlCLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUksT0FBT2lGLEtBQVAsS0FBa0IsU0FBdEIsRUFBaUM7QUFDN0J1ZCxrQkFBWSxHQUFHdmQsS0FBZjtBQUNBQSxXQUFLLEdBQUd1ZCxZQUFZLEtBQUssSUFBakIsR0FBd0IsQ0FBeEIsR0FBNEJ4aUIsQ0FBQyxDQUFDc1UsVUFBRixHQUFlLENBQW5EO0FBQ0gsS0FIRCxNQUdPO0FBQ0hyUCxXQUFLLEdBQUd1ZCxZQUFZLEtBQUssSUFBakIsR0FBd0IsRUFBRXZkLEtBQTFCLEdBQWtDQSxLQUExQztBQUNIOztBQUVELFFBQUlqRixDQUFDLENBQUNzVSxVQUFGLEdBQWUsQ0FBZixJQUFvQnJQLEtBQUssR0FBRyxDQUE1QixJQUFpQ0EsS0FBSyxHQUFHakYsQ0FBQyxDQUFDc1UsVUFBRixHQUFlLENBQTVELEVBQStEO0FBQzNELGFBQU8sS0FBUDtBQUNIOztBQUVEdFUsS0FBQyxDQUFDNFgsTUFBRjs7QUFFQSxRQUFJNkssU0FBUyxLQUFLLElBQWxCLEVBQXdCO0FBQ3BCemlCLE9BQUMsQ0FBQ3dVLFdBQUYsQ0FBY25OLFFBQWQsR0FBeUJoTyxNQUF6QjtBQUNILEtBRkQsTUFFTztBQUNIMkcsT0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixLQUFLNU0sT0FBTCxDQUFhOFgsS0FBcEMsRUFBMkM3TSxFQUEzQyxDQUE4Q1QsS0FBOUMsRUFBcUQ1TCxNQUFyRDtBQUNIOztBQUVEMkcsS0FBQyxDQUFDeVUsT0FBRixHQUFZelUsQ0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixLQUFLNU0sT0FBTCxDQUFhOFgsS0FBcEMsQ0FBWjs7QUFFQXZTLEtBQUMsQ0FBQ3dVLFdBQUYsQ0FBY25OLFFBQWQsQ0FBdUIsS0FBSzVNLE9BQUwsQ0FBYThYLEtBQXBDLEVBQTJDeUYsTUFBM0M7O0FBRUFoWSxLQUFDLENBQUN3VSxXQUFGLENBQWN5RCxNQUFkLENBQXFCalksQ0FBQyxDQUFDeVUsT0FBdkI7O0FBRUF6VSxLQUFDLENBQUNnVyxZQUFGLEdBQWlCaFcsQ0FBQyxDQUFDeVUsT0FBbkI7O0FBRUF6VSxLQUFDLENBQUNrWSxNQUFGO0FBRUgsR0FqQ0Q7O0FBbUNBakksT0FBSyxDQUFDdlgsU0FBTixDQUFnQmdxQixNQUFoQixHQUF5QixVQUFTM1osUUFBVCxFQUFtQjtBQUV4QyxRQUFJL0ksQ0FBQyxHQUFHLElBQVI7QUFBQSxRQUNJMmlCLGFBQWEsR0FBRyxFQURwQjtBQUFBLFFBRUlDLENBRko7QUFBQSxRQUVPQyxDQUZQOztBQUlBLFFBQUk3aUIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNlgsR0FBVixLQUFrQixJQUF0QixFQUE0QjtBQUN4QnZKLGNBQVEsR0FBRyxDQUFDQSxRQUFaO0FBQ0g7O0FBQ0Q2WixLQUFDLEdBQUc1aUIsQ0FBQyxDQUFDNFYsWUFBRixJQUFrQixNQUFsQixHQUEyQnJPLElBQUksQ0FBQ3VSLElBQUwsQ0FBVS9QLFFBQVYsSUFBc0IsSUFBakQsR0FBd0QsS0FBNUQ7QUFDQThaLEtBQUMsR0FBRzdpQixDQUFDLENBQUM0VixZQUFGLElBQWtCLEtBQWxCLEdBQTBCck8sSUFBSSxDQUFDdVIsSUFBTCxDQUFVL1AsUUFBVixJQUFzQixJQUFoRCxHQUF1RCxLQUEzRDtBQUVBNFosaUJBQWEsQ0FBQzNpQixDQUFDLENBQUM0VixZQUFILENBQWIsR0FBZ0M3TSxRQUFoQzs7QUFFQSxRQUFJL0ksQ0FBQyxDQUFDZ1YsaUJBQUYsS0FBd0IsS0FBNUIsRUFBbUM7QUFDL0JoVixPQUFDLENBQUN3VSxXQUFGLENBQWN4TCxHQUFkLENBQWtCMlosYUFBbEI7QUFDSCxLQUZELE1BRU87QUFDSEEsbUJBQWEsR0FBRyxFQUFoQjs7QUFDQSxVQUFJM2lCLENBQUMsQ0FBQ3VWLGNBQUYsS0FBcUIsS0FBekIsRUFBZ0M7QUFDNUJvTixxQkFBYSxDQUFDM2lCLENBQUMsQ0FBQ21WLFFBQUgsQ0FBYixHQUE0QixlQUFleU4sQ0FBZixHQUFtQixJQUFuQixHQUEwQkMsQ0FBMUIsR0FBOEIsR0FBMUQ7O0FBQ0E3aUIsU0FBQyxDQUFDd1UsV0FBRixDQUFjeEwsR0FBZCxDQUFrQjJaLGFBQWxCO0FBQ0gsT0FIRCxNQUdPO0FBQ0hBLHFCQUFhLENBQUMzaUIsQ0FBQyxDQUFDbVYsUUFBSCxDQUFiLEdBQTRCLGlCQUFpQnlOLENBQWpCLEdBQXFCLElBQXJCLEdBQTRCQyxDQUE1QixHQUFnQyxRQUE1RDs7QUFDQTdpQixTQUFDLENBQUN3VSxXQUFGLENBQWN4TCxHQUFkLENBQWtCMlosYUFBbEI7QUFDSDtBQUNKO0FBRUosR0EzQkQ7O0FBNkJBMVMsT0FBSyxDQUFDdlgsU0FBTixDQUFnQm9xQixhQUFoQixHQUFnQyxZQUFXO0FBRXZDLFFBQUk5aUIsQ0FBQyxHQUFHLElBQVI7O0FBRUEsUUFBSUEsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMFksUUFBVixLQUF1QixLQUEzQixFQUFrQztBQUM5QixVQUFJblQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVc1csVUFBVixLQUF5QixJQUE3QixFQUFtQztBQUMvQi9RLFNBQUMsQ0FBQzhVLEtBQUYsQ0FBUTlMLEdBQVIsQ0FBWTtBQUNSK1osaUJBQU8sRUFBRyxTQUFTL2lCLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXVXO0FBRHJCLFNBQVo7QUFHSDtBQUNKLEtBTkQsTUFNTztBQUNIaFIsT0FBQyxDQUFDOFUsS0FBRixDQUFRbE0sTUFBUixDQUFlNUksQ0FBQyxDQUFDeVUsT0FBRixDQUFVb0YsS0FBVixHQUFrQmhSLFdBQWxCLENBQThCLElBQTlCLElBQXNDN0ksQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBL0Q7O0FBQ0EsVUFBSXpTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXNXLFVBQVYsS0FBeUIsSUFBN0IsRUFBbUM7QUFDL0IvUSxTQUFDLENBQUM4VSxLQUFGLENBQVE5TCxHQUFSLENBQVk7QUFDUitaLGlCQUFPLEVBQUcvaUIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVdVcsYUFBVixHQUEwQjtBQUQ1QixTQUFaO0FBR0g7QUFDSjs7QUFFRGhSLEtBQUMsQ0FBQ2dVLFNBQUYsR0FBY2hVLENBQUMsQ0FBQzhVLEtBQUYsQ0FBUXBILEtBQVIsRUFBZDtBQUNBMU4sS0FBQyxDQUFDaVUsVUFBRixHQUFlalUsQ0FBQyxDQUFDOFUsS0FBRixDQUFRbE0sTUFBUixFQUFmOztBQUdBLFFBQUk1SSxDQUFDLENBQUN2RixPQUFGLENBQVUwWSxRQUFWLEtBQXVCLEtBQXZCLElBQWdDblQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVeVksYUFBVixLQUE0QixLQUFoRSxFQUF1RTtBQUNuRWxULE9BQUMsQ0FBQ3VVLFVBQUYsR0FBZWhOLElBQUksQ0FBQ3VSLElBQUwsQ0FBVTlZLENBQUMsQ0FBQ2dVLFNBQUYsR0FBY2hVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQWxDLENBQWY7O0FBQ0F6UyxPQUFDLENBQUN3VSxXQUFGLENBQWM5RyxLQUFkLENBQW9CbkcsSUFBSSxDQUFDdVIsSUFBTCxDQUFXOVksQ0FBQyxDQUFDdVUsVUFBRixHQUFldlUsQ0FBQyxDQUFDd1UsV0FBRixDQUFjbk4sUUFBZCxDQUF1QixjQUF2QixFQUF1Q3hNLE1BQWpFLENBQXBCO0FBRUgsS0FKRCxNQUlPLElBQUltRixDQUFDLENBQUN2RixPQUFGLENBQVV5WSxhQUFWLEtBQTRCLElBQWhDLEVBQXNDO0FBQ3pDbFQsT0FBQyxDQUFDd1UsV0FBRixDQUFjOUcsS0FBZCxDQUFvQixPQUFPMU4sQ0FBQyxDQUFDc1UsVUFBN0I7QUFDSCxLQUZNLE1BRUE7QUFDSHRVLE9BQUMsQ0FBQ3VVLFVBQUYsR0FBZWhOLElBQUksQ0FBQ3VSLElBQUwsQ0FBVTlZLENBQUMsQ0FBQ2dVLFNBQVosQ0FBZjs7QUFDQWhVLE9BQUMsQ0FBQ3dVLFdBQUYsQ0FBYzVMLE1BQWQsQ0FBcUJyQixJQUFJLENBQUN1UixJQUFMLENBQVc5WSxDQUFDLENBQUN5VSxPQUFGLENBQVVvRixLQUFWLEdBQWtCaFIsV0FBbEIsQ0FBOEIsSUFBOUIsSUFBc0M3SSxDQUFDLENBQUN3VSxXQUFGLENBQWNuTixRQUFkLENBQXVCLGNBQXZCLEVBQXVDeE0sTUFBeEYsQ0FBckI7QUFDSDs7QUFFRCxRQUFJbW9CLE1BQU0sR0FBR2hqQixDQUFDLENBQUN5VSxPQUFGLENBQVVvRixLQUFWLEdBQWtCc0UsVUFBbEIsQ0FBNkIsSUFBN0IsSUFBcUNuZSxDQUFDLENBQUN5VSxPQUFGLENBQVVvRixLQUFWLEdBQWtCbk0sS0FBbEIsRUFBbEQ7O0FBQ0EsUUFBSTFOLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXlZLGFBQVYsS0FBNEIsS0FBaEMsRUFBdUNsVCxDQUFDLENBQUN3VSxXQUFGLENBQWNuTixRQUFkLENBQXVCLGNBQXZCLEVBQXVDcUcsS0FBdkMsQ0FBNkMxTixDQUFDLENBQUN1VSxVQUFGLEdBQWV5TyxNQUE1RDtBQUUxQyxHQXJDRDs7QUF1Q0EvUyxPQUFLLENBQUN2WCxTQUFOLENBQWdCdXFCLE9BQWhCLEdBQTBCLFlBQVc7QUFFakMsUUFBSWpqQixDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0l1WSxVQURKOztBQUdBdlksS0FBQyxDQUFDeVUsT0FBRixDQUFVeGMsSUFBVixDQUFlLFVBQVNnTixLQUFULEVBQWdCdkssT0FBaEIsRUFBeUI7QUFDcEM2ZCxnQkFBVSxHQUFJdlksQ0FBQyxDQUFDdVUsVUFBRixHQUFldFAsS0FBaEIsR0FBeUIsQ0FBQyxDQUF2Qzs7QUFDQSxVQUFJakYsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNlgsR0FBVixLQUFrQixJQUF0QixFQUE0QjtBQUN4QmxjLFNBQUMsQ0FBQ3NFLE9BQUQsQ0FBRCxDQUFXc08sR0FBWCxDQUFlO0FBQ1hELGtCQUFRLEVBQUUsVUFEQztBQUVYbWEsZUFBSyxFQUFFM0ssVUFGSTtBQUdYRyxhQUFHLEVBQUUsQ0FITTtBQUlYcEYsZ0JBQU0sRUFBRXRULENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZZLE1BQVYsR0FBbUIsQ0FKaEI7QUFLWDJKLGlCQUFPLEVBQUU7QUFMRSxTQUFmO0FBT0gsT0FSRCxNQVFPO0FBQ0g3bUIsU0FBQyxDQUFDc0UsT0FBRCxDQUFELENBQVdzTyxHQUFYLENBQWU7QUFDWEQsa0JBQVEsRUFBRSxVQURDO0FBRVgwUCxjQUFJLEVBQUVGLFVBRks7QUFHWEcsYUFBRyxFQUFFLENBSE07QUFJWHBGLGdCQUFNLEVBQUV0VCxDQUFDLENBQUN2RixPQUFGLENBQVU2WSxNQUFWLEdBQW1CLENBSmhCO0FBS1gySixpQkFBTyxFQUFFO0FBTEUsU0FBZjtBQU9IO0FBQ0osS0FuQkQ7O0FBcUJBamQsS0FBQyxDQUFDeVUsT0FBRixDQUFVL08sRUFBVixDQUFhMUYsQ0FBQyxDQUFDNlQsWUFBZixFQUE2QjdLLEdBQTdCLENBQWlDO0FBQzdCc0ssWUFBTSxFQUFFdFQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNlksTUFBVixHQUFtQixDQURFO0FBRTdCMkosYUFBTyxFQUFFO0FBRm9CLEtBQWpDO0FBS0gsR0EvQkQ7O0FBaUNBaE4sT0FBSyxDQUFDdlgsU0FBTixDQUFnQnlxQixTQUFoQixHQUE0QixZQUFXO0FBRW5DLFFBQUluakIsQ0FBQyxHQUFHLElBQVI7O0FBRUEsUUFBSUEsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBVixLQUEyQixDQUEzQixJQUFnQ3pTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZWLGNBQVYsS0FBNkIsSUFBN0QsSUFBcUV0USxDQUFDLENBQUN2RixPQUFGLENBQVUwWSxRQUFWLEtBQXVCLEtBQWhHLEVBQXVHO0FBQ25HLFVBQUlpRixZQUFZLEdBQUdwWSxDQUFDLENBQUN5VSxPQUFGLENBQVUvTyxFQUFWLENBQWExRixDQUFDLENBQUM2VCxZQUFmLEVBQTZCaEwsV0FBN0IsQ0FBeUMsSUFBekMsQ0FBbkI7O0FBQ0E3SSxPQUFDLENBQUM4VSxLQUFGLENBQVE5TCxHQUFSLENBQVksUUFBWixFQUFzQm9QLFlBQXRCO0FBQ0g7QUFFSixHQVREOztBQVdBbkksT0FBSyxDQUFDdlgsU0FBTixDQUFnQjBxQixTQUFoQixHQUNBblQsS0FBSyxDQUFDdlgsU0FBTixDQUFnQjJxQixjQUFoQixHQUFpQyxZQUFXO0FBRXhDO0FBQ1I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUVRLFFBQUlyakIsQ0FBQyxHQUFHLElBQVI7QUFBQSxRQUFja2lCLENBQWQ7QUFBQSxRQUFpQm9CLElBQWpCO0FBQUEsUUFBdUJ2bUIsTUFBdkI7QUFBQSxRQUErQjlCLEtBQS9CO0FBQUEsUUFBc0NpTSxPQUFPLEdBQUcsS0FBaEQ7QUFBQSxRQUF1RDVFLElBQXZEOztBQUVBLFFBQUlsTSxDQUFDLENBQUNrTSxJQUFGLENBQVExSCxTQUFTLENBQUMsQ0FBRCxDQUFqQixNQUEyQixRQUEvQixFQUEwQztBQUV0Q21DLFlBQU0sR0FBSW5DLFNBQVMsQ0FBQyxDQUFELENBQW5CO0FBQ0FzTSxhQUFPLEdBQUd0TSxTQUFTLENBQUMsQ0FBRCxDQUFuQjtBQUNBMEgsVUFBSSxHQUFHLFVBQVA7QUFFSCxLQU5ELE1BTU8sSUFBS2xNLENBQUMsQ0FBQ2tNLElBQUYsQ0FBUTFILFNBQVMsQ0FBQyxDQUFELENBQWpCLE1BQTJCLFFBQWhDLEVBQTJDO0FBRTlDbUMsWUFBTSxHQUFJbkMsU0FBUyxDQUFDLENBQUQsQ0FBbkI7QUFDQUssV0FBSyxHQUFHTCxTQUFTLENBQUMsQ0FBRCxDQUFqQjtBQUNBc00sYUFBTyxHQUFHdE0sU0FBUyxDQUFDLENBQUQsQ0FBbkI7O0FBRUEsVUFBS0EsU0FBUyxDQUFDLENBQUQsQ0FBVCxLQUFpQixZQUFqQixJQUFpQ3hFLENBQUMsQ0FBQ2tNLElBQUYsQ0FBUTFILFNBQVMsQ0FBQyxDQUFELENBQWpCLE1BQTJCLE9BQWpFLEVBQTJFO0FBRXZFMEgsWUFBSSxHQUFHLFlBQVA7QUFFSCxPQUpELE1BSU8sSUFBSyxPQUFPMUgsU0FBUyxDQUFDLENBQUQsQ0FBaEIsS0FBd0IsV0FBN0IsRUFBMkM7QUFFOUMwSCxZQUFJLEdBQUcsUUFBUDtBQUVIO0FBRUo7O0FBRUQsUUFBS0EsSUFBSSxLQUFLLFFBQWQsRUFBeUI7QUFFckJ0QyxPQUFDLENBQUN2RixPQUFGLENBQVVzQyxNQUFWLElBQW9COUIsS0FBcEI7QUFHSCxLQUxELE1BS08sSUFBS3FILElBQUksS0FBSyxVQUFkLEVBQTJCO0FBRTlCbE0sT0FBQyxDQUFDNkIsSUFBRixDQUFROEUsTUFBUixFQUFpQixVQUFVd21CLEdBQVYsRUFBZTlELEdBQWYsRUFBcUI7QUFFbEN6ZixTQUFDLENBQUN2RixPQUFGLENBQVU4b0IsR0FBVixJQUFpQjlELEdBQWpCO0FBRUgsT0FKRDtBQU9ILEtBVE0sTUFTQSxJQUFLbmQsSUFBSSxLQUFLLFlBQWQsRUFBNkI7QUFFaEMsV0FBTWdoQixJQUFOLElBQWNyb0IsS0FBZCxFQUFzQjtBQUVsQixZQUFJN0UsQ0FBQyxDQUFDa00sSUFBRixDQUFRdEMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMlgsVUFBbEIsTUFBbUMsT0FBdkMsRUFBaUQ7QUFFN0NwUyxXQUFDLENBQUN2RixPQUFGLENBQVUyWCxVQUFWLEdBQXVCLENBQUVuWCxLQUFLLENBQUNxb0IsSUFBRCxDQUFQLENBQXZCO0FBRUgsU0FKRCxNQUlPO0FBRUhwQixXQUFDLEdBQUdsaUIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMlgsVUFBVixDQUFxQnZYLE1BQXJCLEdBQTRCLENBQWhDLENBRkcsQ0FJSDs7QUFDQSxpQkFBT3FuQixDQUFDLElBQUksQ0FBWixFQUFnQjtBQUVaLGdCQUFJbGlCLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTJYLFVBQVYsQ0FBcUI4UCxDQUFyQixFQUF3QjlHLFVBQXhCLEtBQXVDbmdCLEtBQUssQ0FBQ3FvQixJQUFELENBQUwsQ0FBWWxJLFVBQXZELEVBQW9FO0FBRWhFcGIsZUFBQyxDQUFDdkYsT0FBRixDQUFVMlgsVUFBVixDQUFxQmdRLE1BQXJCLENBQTRCRixDQUE1QixFQUE4QixDQUE5QjtBQUVIOztBQUVEQSxhQUFDO0FBRUo7O0FBRURsaUIsV0FBQyxDQUFDdkYsT0FBRixDQUFVMlgsVUFBVixDQUFxQnZXLElBQXJCLENBQTJCWixLQUFLLENBQUNxb0IsSUFBRCxDQUFoQztBQUVIO0FBRUo7QUFFSjs7QUFFRCxRQUFLcGMsT0FBTCxFQUFlO0FBRVhsSCxPQUFDLENBQUM0WCxNQUFGOztBQUNBNVgsT0FBQyxDQUFDa1ksTUFBRjtBQUVIO0FBRUosR0FoR0Q7O0FBa0dBakksT0FBSyxDQUFDdlgsU0FBTixDQUFnQnNlLFdBQWhCLEdBQThCLFlBQVc7QUFFckMsUUFBSWhYLENBQUMsR0FBRyxJQUFSOztBQUVBQSxLQUFDLENBQUM4aUIsYUFBRjs7QUFFQTlpQixLQUFDLENBQUNtakIsU0FBRjs7QUFFQSxRQUFJbmpCLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdYLElBQVYsS0FBbUIsS0FBdkIsRUFBOEI7QUFDMUJ6UixPQUFDLENBQUMwaUIsTUFBRixDQUFTMWlCLENBQUMsQ0FBQzRkLE9BQUYsQ0FBVTVkLENBQUMsQ0FBQzZULFlBQVosQ0FBVDtBQUNILEtBRkQsTUFFTztBQUNIN1QsT0FBQyxDQUFDaWpCLE9BQUY7QUFDSDs7QUFFRGpqQixLQUFDLENBQUMrVixPQUFGLENBQVVyVCxPQUFWLENBQWtCLGFBQWxCLEVBQWlDLENBQUMxQyxDQUFELENBQWpDO0FBRUgsR0FoQkQ7O0FBa0JBaVEsT0FBSyxDQUFDdlgsU0FBTixDQUFnQnVtQixRQUFoQixHQUEyQixZQUFXO0FBRWxDLFFBQUlqZixDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0l3akIsU0FBUyxHQUFHaHNCLFFBQVEsQ0FBQ0csSUFBVCxDQUFja0csS0FEOUI7O0FBR0FtQyxLQUFDLENBQUM0VixZQUFGLEdBQWlCNVYsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMFksUUFBVixLQUF1QixJQUF2QixHQUE4QixLQUE5QixHQUFzQyxNQUF2RDs7QUFFQSxRQUFJblQsQ0FBQyxDQUFDNFYsWUFBRixLQUFtQixLQUF2QixFQUE4QjtBQUMxQjVWLE9BQUMsQ0FBQytWLE9BQUYsQ0FBVXhXLFFBQVYsQ0FBbUIsZ0JBQW5CO0FBQ0gsS0FGRCxNQUVPO0FBQ0hTLE9BQUMsQ0FBQytWLE9BQUYsQ0FBVTBELFdBQVYsQ0FBc0IsZ0JBQXRCO0FBQ0g7O0FBRUQsUUFBSStKLFNBQVMsQ0FBQ0MsZ0JBQVYsS0FBK0JwbkIsU0FBL0IsSUFDQW1uQixTQUFTLENBQUNFLGFBQVYsS0FBNEJybkIsU0FENUIsSUFFQW1uQixTQUFTLENBQUNHLFlBQVYsS0FBMkJ0bkIsU0FGL0IsRUFFMEM7QUFDdEMsVUFBSTJELENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXVZLE1BQVYsS0FBcUIsSUFBekIsRUFBK0I7QUFDM0JoVCxTQUFDLENBQUN1VixjQUFGLEdBQW1CLElBQW5CO0FBQ0g7QUFDSjs7QUFFRCxRQUFLdlYsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1gsSUFBZixFQUFzQjtBQUNsQixVQUFLLE9BQU96UixDQUFDLENBQUN2RixPQUFGLENBQVU2WSxNQUFqQixLQUE0QixRQUFqQyxFQUE0QztBQUN4QyxZQUFJdFQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNlksTUFBVixHQUFtQixDQUF2QixFQUEyQjtBQUN2QnRULFdBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTZZLE1BQVYsR0FBbUIsQ0FBbkI7QUFDSDtBQUNKLE9BSkQsTUFJTztBQUNIdFQsU0FBQyxDQUFDdkYsT0FBRixDQUFVNlksTUFBVixHQUFtQnRULENBQUMsQ0FBQ29RLFFBQUYsQ0FBV2tELE1BQTlCO0FBQ0g7QUFDSjs7QUFFRCxRQUFJa1EsU0FBUyxDQUFDSSxVQUFWLEtBQXlCdm5CLFNBQTdCLEVBQXdDO0FBQ3BDMkQsT0FBQyxDQUFDbVYsUUFBRixHQUFhLFlBQWI7QUFDQW5WLE9BQUMsQ0FBQ2lXLGFBQUYsR0FBa0IsY0FBbEI7QUFDQWpXLE9BQUMsQ0FBQ2tXLGNBQUYsR0FBbUIsYUFBbkI7QUFDQSxVQUFJc04sU0FBUyxDQUFDSyxtQkFBVixLQUFrQ3huQixTQUFsQyxJQUErQ21uQixTQUFTLENBQUNNLGlCQUFWLEtBQWdDem5CLFNBQW5GLEVBQThGMkQsQ0FBQyxDQUFDbVYsUUFBRixHQUFhLEtBQWI7QUFDakc7O0FBQ0QsUUFBSXFPLFNBQVMsQ0FBQ08sWUFBVixLQUEyQjFuQixTQUEvQixFQUEwQztBQUN0QzJELE9BQUMsQ0FBQ21WLFFBQUYsR0FBYSxjQUFiO0FBQ0FuVixPQUFDLENBQUNpVyxhQUFGLEdBQWtCLGdCQUFsQjtBQUNBalcsT0FBQyxDQUFDa1csY0FBRixHQUFtQixlQUFuQjtBQUNBLFVBQUlzTixTQUFTLENBQUNLLG1CQUFWLEtBQWtDeG5CLFNBQWxDLElBQStDbW5CLFNBQVMsQ0FBQ1EsY0FBVixLQUE2QjNuQixTQUFoRixFQUEyRjJELENBQUMsQ0FBQ21WLFFBQUYsR0FBYSxLQUFiO0FBQzlGOztBQUNELFFBQUlxTyxTQUFTLENBQUNTLGVBQVYsS0FBOEI1bkIsU0FBbEMsRUFBNkM7QUFDekMyRCxPQUFDLENBQUNtVixRQUFGLEdBQWEsaUJBQWI7QUFDQW5WLE9BQUMsQ0FBQ2lXLGFBQUYsR0FBa0IsbUJBQWxCO0FBQ0FqVyxPQUFDLENBQUNrVyxjQUFGLEdBQW1CLGtCQUFuQjtBQUNBLFVBQUlzTixTQUFTLENBQUNLLG1CQUFWLEtBQWtDeG5CLFNBQWxDLElBQStDbW5CLFNBQVMsQ0FBQ00saUJBQVYsS0FBZ0N6bkIsU0FBbkYsRUFBOEYyRCxDQUFDLENBQUNtVixRQUFGLEdBQWEsS0FBYjtBQUNqRzs7QUFDRCxRQUFJcU8sU0FBUyxDQUFDVSxXQUFWLEtBQTBCN25CLFNBQTlCLEVBQXlDO0FBQ3JDMkQsT0FBQyxDQUFDbVYsUUFBRixHQUFhLGFBQWI7QUFDQW5WLE9BQUMsQ0FBQ2lXLGFBQUYsR0FBa0IsZUFBbEI7QUFDQWpXLE9BQUMsQ0FBQ2tXLGNBQUYsR0FBbUIsY0FBbkI7QUFDQSxVQUFJc04sU0FBUyxDQUFDVSxXQUFWLEtBQTBCN25CLFNBQTlCLEVBQXlDMkQsQ0FBQyxDQUFDbVYsUUFBRixHQUFhLEtBQWI7QUFDNUM7O0FBQ0QsUUFBSXFPLFNBQVMsQ0FBQ1csU0FBVixLQUF3QjluQixTQUF4QixJQUFxQzJELENBQUMsQ0FBQ21WLFFBQUYsS0FBZSxLQUF4RCxFQUErRDtBQUMzRG5WLE9BQUMsQ0FBQ21WLFFBQUYsR0FBYSxXQUFiO0FBQ0FuVixPQUFDLENBQUNpVyxhQUFGLEdBQWtCLFdBQWxCO0FBQ0FqVyxPQUFDLENBQUNrVyxjQUFGLEdBQW1CLFlBQW5CO0FBQ0g7O0FBQ0RsVyxLQUFDLENBQUNnVixpQkFBRixHQUFzQmhWLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXdZLFlBQVYsSUFBMkJqVCxDQUFDLENBQUNtVixRQUFGLEtBQWUsSUFBZixJQUF1Qm5WLENBQUMsQ0FBQ21WLFFBQUYsS0FBZSxLQUF2RjtBQUNILEdBN0REOztBQWdFQWxGLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J5aEIsZUFBaEIsR0FBa0MsVUFBU2xWLEtBQVQsRUFBZ0I7QUFFOUMsUUFBSWpGLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSTJlLFlBREo7QUFBQSxRQUNrQnlGLFNBRGxCO0FBQUEsUUFDNkJ0SSxXQUQ3QjtBQUFBLFFBQzBDdUksU0FEMUM7O0FBR0FELGFBQVMsR0FBR3BrQixDQUFDLENBQUMrVixPQUFGLENBQ1AvTixJQURPLENBQ0YsY0FERSxFQUVQeVIsV0FGTyxDQUVLLHlDQUZMLEVBR1BoVSxJQUhPLENBR0YsYUFIRSxFQUdhLE1BSGIsQ0FBWjs7QUFLQXpGLEtBQUMsQ0FBQ3lVLE9BQUYsQ0FDSy9PLEVBREwsQ0FDUVQsS0FEUixFQUVLMUYsUUFGTCxDQUVjLGVBRmQ7O0FBSUEsUUFBSVMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVc1csVUFBVixLQUF5QixJQUE3QixFQUFtQztBQUUvQixVQUFJdVQsUUFBUSxHQUFHdGtCLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQVYsR0FBeUIsQ0FBekIsS0FBK0IsQ0FBL0IsR0FBbUMsQ0FBbkMsR0FBdUMsQ0FBdEQ7QUFFQWtNLGtCQUFZLEdBQUdwWCxJQUFJLENBQUMwVyxLQUFMLENBQVdqZSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEdBQXlCLENBQXBDLENBQWY7O0FBRUEsVUFBSXpTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW1YLFFBQVYsS0FBdUIsSUFBM0IsRUFBaUM7QUFFN0IsWUFBSTNNLEtBQUssSUFBSTBaLFlBQVQsSUFBeUIxWixLQUFLLElBQUtqRixDQUFDLENBQUNzVSxVQUFGLEdBQWUsQ0FBaEIsR0FBcUJxSyxZQUEzRCxFQUF5RTtBQUNyRTNlLFdBQUMsQ0FBQ3lVLE9BQUYsQ0FDSzViLEtBREwsQ0FDV29NLEtBQUssR0FBRzBaLFlBQVIsR0FBdUIyRixRQURsQyxFQUM0Q3JmLEtBQUssR0FBRzBaLFlBQVIsR0FBdUIsQ0FEbkUsRUFFS3BmLFFBRkwsQ0FFYyxjQUZkLEVBR0trRyxJQUhMLENBR1UsYUFIVixFQUd5QixPQUh6QjtBQUtILFNBTkQsTUFNTztBQUVIcVcscUJBQVcsR0FBRzliLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQVYsR0FBeUJ4TixLQUF2QztBQUNBbWYsbUJBQVMsQ0FDSnZyQixLQURMLENBQ1dpakIsV0FBVyxHQUFHNkMsWUFBZCxHQUE2QixDQUE3QixHQUFpQzJGLFFBRDVDLEVBQ3NEeEksV0FBVyxHQUFHNkMsWUFBZCxHQUE2QixDQURuRixFQUVLcGYsUUFGTCxDQUVjLGNBRmQsRUFHS2tHLElBSEwsQ0FHVSxhQUhWLEVBR3lCLE9BSHpCO0FBS0g7O0FBRUQsWUFBSVIsS0FBSyxLQUFLLENBQWQsRUFBaUI7QUFFYm1mLG1CQUFTLENBQ0oxZSxFQURMLENBQ1EwZSxTQUFTLENBQUN2cEIsTUFBVixHQUFtQixDQUFuQixHQUF1Qm1GLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBRHpDLEVBRUtsVCxRQUZMLENBRWMsY0FGZDtBQUlILFNBTkQsTUFNTyxJQUFJMEYsS0FBSyxLQUFLakYsQ0FBQyxDQUFDc1UsVUFBRixHQUFlLENBQTdCLEVBQWdDO0FBRW5DOFAsbUJBQVMsQ0FDSjFlLEVBREwsQ0FDUTFGLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBRGxCLEVBRUtsVCxRQUZMLENBRWMsY0FGZDtBQUlIO0FBRUo7O0FBRURTLE9BQUMsQ0FBQ3lVLE9BQUYsQ0FDSy9PLEVBREwsQ0FDUVQsS0FEUixFQUVLMUYsUUFGTCxDQUVjLGNBRmQ7QUFJSCxLQTVDRCxNQTRDTztBQUVILFVBQUkwRixLQUFLLElBQUksQ0FBVCxJQUFjQSxLQUFLLElBQUtqRixDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFyRCxFQUFvRTtBQUVoRXpTLFNBQUMsQ0FBQ3lVLE9BQUYsQ0FDSzViLEtBREwsQ0FDV29NLEtBRFgsRUFDa0JBLEtBQUssR0FBR2pGLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBRHBDLEVBRUtsVCxRQUZMLENBRWMsY0FGZCxFQUdLa0csSUFITCxDQUdVLGFBSFYsRUFHeUIsT0FIekI7QUFLSCxPQVBELE1BT08sSUFBSTJlLFNBQVMsQ0FBQ3ZwQixNQUFWLElBQW9CbUYsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBbEMsRUFBZ0Q7QUFFbkQyUixpQkFBUyxDQUNKN2tCLFFBREwsQ0FDYyxjQURkLEVBRUtrRyxJQUZMLENBRVUsYUFGVixFQUV5QixPQUZ6QjtBQUlILE9BTk0sTUFNQTtBQUVINGUsaUJBQVMsR0FBR3JrQixDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFyQztBQUNBcUosbUJBQVcsR0FBRzliLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW1YLFFBQVYsS0FBdUIsSUFBdkIsR0FBOEI1UixDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLEdBQXlCeE4sS0FBdkQsR0FBK0RBLEtBQTdFOztBQUVBLFlBQUlqRixDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFWLElBQTBCelMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBcEMsSUFBdUQxUyxDQUFDLENBQUNzVSxVQUFGLEdBQWVyUCxLQUFoQixHQUF5QmpGLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQTdGLEVBQTJHO0FBRXZHMlIsbUJBQVMsQ0FDSnZyQixLQURMLENBQ1dpakIsV0FBVyxJQUFJOWIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBVixHQUF5QjRSLFNBQTdCLENBRHRCLEVBQytEdkksV0FBVyxHQUFHdUksU0FEN0UsRUFFSzlrQixRQUZMLENBRWMsY0FGZCxFQUdLa0csSUFITCxDQUdVLGFBSFYsRUFHeUIsT0FIekI7QUFLSCxTQVBELE1BT087QUFFSDJlLG1CQUFTLENBQ0p2ckIsS0FETCxDQUNXaWpCLFdBRFgsRUFDd0JBLFdBQVcsR0FBRzliLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBRGhELEVBRUtsVCxRQUZMLENBRWMsY0FGZCxFQUdLa0csSUFITCxDQUdVLGFBSFYsRUFHeUIsT0FIekI7QUFLSDtBQUVKO0FBRUo7O0FBRUQsUUFBSXpGLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXFYLFFBQVYsS0FBdUIsVUFBdkIsSUFBcUM5UixDQUFDLENBQUN2RixPQUFGLENBQVVxWCxRQUFWLEtBQXVCLGFBQWhFLEVBQStFO0FBQzNFOVIsT0FBQyxDQUFDOFIsUUFBRjtBQUNIO0FBQ0osR0FyR0Q7O0FBdUdBN0IsT0FBSyxDQUFDdlgsU0FBTixDQUFnQnVoQixhQUFoQixHQUFnQyxZQUFXO0FBRXZDLFFBQUlqYSxDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0k3RyxDQURKO0FBQUEsUUFDTzZqQixVQURQO0FBQUEsUUFDbUJ1SCxhQURuQjs7QUFHQSxRQUFJdmtCLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdYLElBQVYsS0FBbUIsSUFBdkIsRUFBNkI7QUFDekJ6UixPQUFDLENBQUN2RixPQUFGLENBQVVzVyxVQUFWLEdBQXVCLEtBQXZCO0FBQ0g7O0FBRUQsUUFBSS9RLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW1YLFFBQVYsS0FBdUIsSUFBdkIsSUFBK0I1UixDQUFDLENBQUN2RixPQUFGLENBQVVnWCxJQUFWLEtBQW1CLEtBQXRELEVBQTZEO0FBRXpEdUwsZ0JBQVUsR0FBRyxJQUFiOztBQUVBLFVBQUloZCxDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUE3QixFQUEyQztBQUV2QyxZQUFJelMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVc1csVUFBVixLQUF5QixJQUE3QixFQUFtQztBQUMvQndULHVCQUFhLEdBQUd2a0IsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBVixHQUF5QixDQUF6QztBQUNILFNBRkQsTUFFTztBQUNIOFIsdUJBQWEsR0FBR3ZrQixDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUExQjtBQUNIOztBQUVELGFBQUt0WixDQUFDLEdBQUc2RyxDQUFDLENBQUNzVSxVQUFYLEVBQXVCbmIsQ0FBQyxHQUFJNkcsQ0FBQyxDQUFDc1UsVUFBRixHQUNwQmlRLGFBRFIsRUFDd0JwckIsQ0FBQyxJQUFJLENBRDdCLEVBQ2dDO0FBQzVCNmpCLG9CQUFVLEdBQUc3akIsQ0FBQyxHQUFHLENBQWpCO0FBQ0EvQyxXQUFDLENBQUM0SixDQUFDLENBQUN5VSxPQUFGLENBQVV1SSxVQUFWLENBQUQsQ0FBRCxDQUF5QndILEtBQXpCLENBQStCLElBQS9CLEVBQXFDL2UsSUFBckMsQ0FBMEMsSUFBMUMsRUFBZ0QsRUFBaEQsRUFDS0EsSUFETCxDQUNVLGtCQURWLEVBQzhCdVgsVUFBVSxHQUFHaGQsQ0FBQyxDQUFDc1UsVUFEN0MsRUFFS3lELFNBRkwsQ0FFZS9YLENBQUMsQ0FBQ3dVLFdBRmpCLEVBRThCalYsUUFGOUIsQ0FFdUMsY0FGdkM7QUFHSDs7QUFDRCxhQUFLcEcsQ0FBQyxHQUFHLENBQVQsRUFBWUEsQ0FBQyxHQUFHb3JCLGFBQWEsR0FBSXZrQixDQUFDLENBQUNzVSxVQUFuQyxFQUErQ25iLENBQUMsSUFBSSxDQUFwRCxFQUF1RDtBQUNuRDZqQixvQkFBVSxHQUFHN2pCLENBQWI7QUFDQS9DLFdBQUMsQ0FBQzRKLENBQUMsQ0FBQ3lVLE9BQUYsQ0FBVXVJLFVBQVYsQ0FBRCxDQUFELENBQXlCd0gsS0FBekIsQ0FBK0IsSUFBL0IsRUFBcUMvZSxJQUFyQyxDQUEwQyxJQUExQyxFQUFnRCxFQUFoRCxFQUNLQSxJQURMLENBQ1Usa0JBRFYsRUFDOEJ1WCxVQUFVLEdBQUdoZCxDQUFDLENBQUNzVSxVQUQ3QyxFQUVLdUQsUUFGTCxDQUVjN1gsQ0FBQyxDQUFDd1UsV0FGaEIsRUFFNkJqVixRQUY3QixDQUVzQyxjQUZ0QztBQUdIOztBQUNEUyxTQUFDLENBQUN3VSxXQUFGLENBQWN4TSxJQUFkLENBQW1CLGVBQW5CLEVBQW9DQSxJQUFwQyxDQUF5QyxNQUF6QyxFQUFpRC9QLElBQWpELENBQXNELFlBQVc7QUFDN0Q3QixXQUFDLENBQUMsSUFBRCxDQUFELENBQVFxUCxJQUFSLENBQWEsSUFBYixFQUFtQixFQUFuQjtBQUNILFNBRkQ7QUFJSDtBQUVKO0FBRUosR0ExQ0Q7O0FBNENBd0ssT0FBSyxDQUFDdlgsU0FBTixDQUFnQjZqQixTQUFoQixHQUE0QixVQUFVa0ksTUFBVixFQUFtQjtBQUUzQyxRQUFJemtCLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUksQ0FBQ3lrQixNQUFMLEVBQWM7QUFDVnprQixPQUFDLENBQUN5VyxRQUFGO0FBQ0g7O0FBQ0R6VyxLQUFDLENBQUN5VixXQUFGLEdBQWdCZ1AsTUFBaEI7QUFFSCxHQVREOztBQVdBeFUsT0FBSyxDQUFDdlgsU0FBTixDQUFnQnFlLGFBQWhCLEdBQWdDLFVBQVNwWixLQUFULEVBQWdCO0FBRTVDLFFBQUlxQyxDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJMGtCLGFBQWEsR0FDYnR1QixDQUFDLENBQUN1SCxLQUFLLENBQUM1QixNQUFQLENBQUQsQ0FBZ0JxRSxFQUFoQixDQUFtQixjQUFuQixJQUNJaEssQ0FBQyxDQUFDdUgsS0FBSyxDQUFDNUIsTUFBUCxDQURMLEdBRUkzRixDQUFDLENBQUN1SCxLQUFLLENBQUM1QixNQUFQLENBQUQsQ0FBZ0I0b0IsT0FBaEIsQ0FBd0IsY0FBeEIsQ0FIUjtBQUtBLFFBQUkxZixLQUFLLEdBQUc4WixRQUFRLENBQUMyRixhQUFhLENBQUNqZixJQUFkLENBQW1CLGtCQUFuQixDQUFELENBQXBCO0FBRUEsUUFBSSxDQUFDUixLQUFMLEVBQVlBLEtBQUssR0FBRyxDQUFSOztBQUVaLFFBQUlqRixDQUFDLENBQUNzVSxVQUFGLElBQWdCdFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBOUIsRUFBNEM7QUFFeEN6UyxPQUFDLENBQUNtWixZQUFGLENBQWVsVSxLQUFmLEVBQXNCLEtBQXRCLEVBQTZCLElBQTdCOztBQUNBO0FBRUg7O0FBRURqRixLQUFDLENBQUNtWixZQUFGLENBQWVsVSxLQUFmO0FBRUgsR0F0QkQ7O0FBd0JBZ0wsT0FBSyxDQUFDdlgsU0FBTixDQUFnQnlnQixZQUFoQixHQUErQixVQUFTbFUsS0FBVCxFQUFnQjJmLElBQWhCLEVBQXNCaEosV0FBdEIsRUFBbUM7QUFFOUQsUUFBSW1DLFdBQUo7QUFBQSxRQUFpQjhHLFNBQWpCO0FBQUEsUUFBNEJDLFFBQTVCO0FBQUEsUUFBc0NDLFNBQXRDO0FBQUEsUUFBaUR4TSxVQUFVLEdBQUcsSUFBOUQ7QUFBQSxRQUNJdlksQ0FBQyxHQUFHLElBRFI7QUFBQSxRQUNjZ2xCLFNBRGQ7O0FBR0FKLFFBQUksR0FBR0EsSUFBSSxJQUFJLEtBQWY7O0FBRUEsUUFBSTVrQixDQUFDLENBQUN3VCxTQUFGLEtBQWdCLElBQWhCLElBQXdCeFQsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNFksY0FBVixLQUE2QixJQUF6RCxFQUErRDtBQUMzRDtBQUNIOztBQUVELFFBQUlyVCxDQUFDLENBQUN2RixPQUFGLENBQVVnWCxJQUFWLEtBQW1CLElBQW5CLElBQTJCelIsQ0FBQyxDQUFDNlQsWUFBRixLQUFtQjVPLEtBQWxELEVBQXlEO0FBQ3JEO0FBQ0g7O0FBRUQsUUFBSTJmLElBQUksS0FBSyxLQUFiLEVBQW9CO0FBQ2hCNWtCLE9BQUMsQ0FBQzBRLFFBQUYsQ0FBV3pMLEtBQVg7QUFDSDs7QUFFRDhZLGVBQVcsR0FBRzlZLEtBQWQ7QUFDQXNULGNBQVUsR0FBR3ZZLENBQUMsQ0FBQzRkLE9BQUYsQ0FBVUcsV0FBVixDQUFiO0FBQ0FnSCxhQUFTLEdBQUcva0IsQ0FBQyxDQUFDNGQsT0FBRixDQUFVNWQsQ0FBQyxDQUFDNlQsWUFBWixDQUFaO0FBRUE3VCxLQUFDLENBQUM0VCxXQUFGLEdBQWdCNVQsQ0FBQyxDQUFDNFUsU0FBRixLQUFnQixJQUFoQixHQUF1Qm1RLFNBQXZCLEdBQW1DL2tCLENBQUMsQ0FBQzRVLFNBQXJEOztBQUVBLFFBQUk1VSxDQUFDLENBQUN2RixPQUFGLENBQVVtWCxRQUFWLEtBQXVCLEtBQXZCLElBQWdDNVIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVc1csVUFBVixLQUF5QixLQUF6RCxLQUFtRTlMLEtBQUssR0FBRyxDQUFSLElBQWFBLEtBQUssR0FBR2pGLENBQUMsQ0FBQzRaLFdBQUYsS0FBa0I1WixDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUFwSCxDQUFKLEVBQXlJO0FBQ3JJLFVBQUkxUyxDQUFDLENBQUN2RixPQUFGLENBQVVnWCxJQUFWLEtBQW1CLEtBQXZCLEVBQThCO0FBQzFCc00sbUJBQVcsR0FBRy9kLENBQUMsQ0FBQzZULFlBQWhCOztBQUNBLFlBQUkrSCxXQUFXLEtBQUssSUFBaEIsSUFBd0I1YixDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFyRCxFQUFtRTtBQUMvRHpTLFdBQUMsQ0FBQ3NZLFlBQUYsQ0FBZXlNLFNBQWYsRUFBMEIsWUFBVztBQUNqQy9rQixhQUFDLENBQUN5aEIsU0FBRixDQUFZMUQsV0FBWjtBQUNILFdBRkQ7QUFHSCxTQUpELE1BSU87QUFDSC9kLFdBQUMsQ0FBQ3loQixTQUFGLENBQVkxRCxXQUFaO0FBQ0g7QUFDSjs7QUFDRDtBQUNILEtBWkQsTUFZTyxJQUFJL2QsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVgsUUFBVixLQUF1QixLQUF2QixJQUFnQzVSLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXNXLFVBQVYsS0FBeUIsSUFBekQsS0FBa0U5TCxLQUFLLEdBQUcsQ0FBUixJQUFhQSxLQUFLLEdBQUlqRixDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUFqSCxDQUFKLEVBQXVJO0FBQzFJLFVBQUkxUyxDQUFDLENBQUN2RixPQUFGLENBQVVnWCxJQUFWLEtBQW1CLEtBQXZCLEVBQThCO0FBQzFCc00sbUJBQVcsR0FBRy9kLENBQUMsQ0FBQzZULFlBQWhCOztBQUNBLFlBQUkrSCxXQUFXLEtBQUssSUFBaEIsSUFBd0I1YixDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFyRCxFQUFtRTtBQUMvRHpTLFdBQUMsQ0FBQ3NZLFlBQUYsQ0FBZXlNLFNBQWYsRUFBMEIsWUFBVztBQUNqQy9rQixhQUFDLENBQUN5aEIsU0FBRixDQUFZMUQsV0FBWjtBQUNILFdBRkQ7QUFHSCxTQUpELE1BSU87QUFDSC9kLFdBQUMsQ0FBQ3loQixTQUFGLENBQVkxRCxXQUFaO0FBQ0g7QUFDSjs7QUFDRDtBQUNIOztBQUVELFFBQUsvZCxDQUFDLENBQUN2RixPQUFGLENBQVVvVyxRQUFmLEVBQTBCO0FBQ3RCeUksbUJBQWEsQ0FBQ3RaLENBQUMsQ0FBQzBULGFBQUgsQ0FBYjtBQUNIOztBQUVELFFBQUlxSyxXQUFXLEdBQUcsQ0FBbEIsRUFBcUI7QUFDakIsVUFBSS9kLENBQUMsQ0FBQ3NVLFVBQUYsR0FBZXRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWlZLGNBQXpCLEtBQTRDLENBQWhELEVBQW1EO0FBQy9DbVMsaUJBQVMsR0FBRzdrQixDQUFDLENBQUNzVSxVQUFGLEdBQWdCdFUsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBckQ7QUFDSCxPQUZELE1BRU87QUFDSG1TLGlCQUFTLEdBQUc3a0IsQ0FBQyxDQUFDc1UsVUFBRixHQUFleUosV0FBM0I7QUFDSDtBQUNKLEtBTkQsTUFNTyxJQUFJQSxXQUFXLElBQUkvZCxDQUFDLENBQUNzVSxVQUFyQixFQUFpQztBQUNwQyxVQUFJdFUsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVaVksY0FBekIsS0FBNEMsQ0FBaEQsRUFBbUQ7QUFDL0NtUyxpQkFBUyxHQUFHLENBQVo7QUFDSCxPQUZELE1BRU87QUFDSEEsaUJBQVMsR0FBRzlHLFdBQVcsR0FBRy9kLENBQUMsQ0FBQ3NVLFVBQTVCO0FBQ0g7QUFDSixLQU5NLE1BTUE7QUFDSHVRLGVBQVMsR0FBRzlHLFdBQVo7QUFDSDs7QUFFRC9kLEtBQUMsQ0FBQ3dULFNBQUYsR0FBYyxJQUFkOztBQUVBeFQsS0FBQyxDQUFDK1YsT0FBRixDQUFVclQsT0FBVixDQUFrQixjQUFsQixFQUFrQyxDQUFDMUMsQ0FBRCxFQUFJQSxDQUFDLENBQUM2VCxZQUFOLEVBQW9CZ1IsU0FBcEIsQ0FBbEM7O0FBRUFDLFlBQVEsR0FBRzlrQixDQUFDLENBQUM2VCxZQUFiO0FBQ0E3VCxLQUFDLENBQUM2VCxZQUFGLEdBQWlCZ1IsU0FBakI7O0FBRUE3a0IsS0FBQyxDQUFDbWEsZUFBRixDQUFrQm5hLENBQUMsQ0FBQzZULFlBQXBCOztBQUVBLFFBQUs3VCxDQUFDLENBQUN2RixPQUFGLENBQVVpVyxRQUFmLEVBQTBCO0FBRXRCc1UsZUFBUyxHQUFHaGxCLENBQUMsQ0FBQ2laLFlBQUYsRUFBWjtBQUNBK0wsZUFBUyxHQUFHQSxTQUFTLENBQUM5TCxLQUFWLENBQWdCLFVBQWhCLENBQVo7O0FBRUEsVUFBSzhMLFNBQVMsQ0FBQzFRLFVBQVYsSUFBd0IwUSxTQUFTLENBQUN2cUIsT0FBVixDQUFrQmdZLFlBQS9DLEVBQThEO0FBQzFEdVMsaUJBQVMsQ0FBQzdLLGVBQVYsQ0FBMEJuYSxDQUFDLENBQUM2VCxZQUE1QjtBQUNIO0FBRUo7O0FBRUQ3VCxLQUFDLENBQUNrYSxVQUFGOztBQUNBbGEsS0FBQyxDQUFDcWYsWUFBRjs7QUFFQSxRQUFJcmYsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1gsSUFBVixLQUFtQixJQUF2QixFQUE2QjtBQUN6QixVQUFJbUssV0FBVyxLQUFLLElBQXBCLEVBQTBCO0FBRXRCNWIsU0FBQyxDQUFDa2QsWUFBRixDQUFlNEgsUUFBZjs7QUFFQTlrQixTQUFDLENBQUMrYyxTQUFGLENBQVk4SCxTQUFaLEVBQXVCLFlBQVc7QUFDOUI3a0IsV0FBQyxDQUFDeWhCLFNBQUYsQ0FBWW9ELFNBQVo7QUFDSCxTQUZEO0FBSUgsT0FSRCxNQVFPO0FBQ0g3a0IsU0FBQyxDQUFDeWhCLFNBQUYsQ0FBWW9ELFNBQVo7QUFDSDs7QUFDRDdrQixPQUFDLENBQUNtWSxhQUFGOztBQUNBO0FBQ0g7O0FBRUQsUUFBSXlELFdBQVcsS0FBSyxJQUFoQixJQUF3QjViLENBQUMsQ0FBQ3NVLFVBQUYsR0FBZXRVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQXJELEVBQW1FO0FBQy9EelMsT0FBQyxDQUFDc1ksWUFBRixDQUFlQyxVQUFmLEVBQTJCLFlBQVc7QUFDbEN2WSxTQUFDLENBQUN5aEIsU0FBRixDQUFZb0QsU0FBWjtBQUNILE9BRkQ7QUFHSCxLQUpELE1BSU87QUFDSDdrQixPQUFDLENBQUN5aEIsU0FBRixDQUFZb0QsU0FBWjtBQUNIO0FBRUosR0F0SEQ7O0FBd0hBNVUsT0FBSyxDQUFDdlgsU0FBTixDQUFnQndtQixTQUFoQixHQUE0QixZQUFXO0FBRW5DLFFBQUlsZixDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJQSxDQUFDLENBQUN2RixPQUFGLENBQVVnVyxNQUFWLEtBQXFCLElBQXJCLElBQTZCelEsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBMUQsRUFBd0U7QUFFcEV6UyxPQUFDLENBQUNvVSxVQUFGLENBQWF2UixJQUFiOztBQUNBN0MsT0FBQyxDQUFDbVUsVUFBRixDQUFhdFIsSUFBYjtBQUVIOztBQUVELFFBQUk3QyxDQUFDLENBQUN2RixPQUFGLENBQVU0VyxJQUFWLEtBQW1CLElBQW5CLElBQTJCclIsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFBeEQsRUFBc0U7QUFFbEV6UyxPQUFDLENBQUMrVCxLQUFGLENBQVFsUixJQUFSO0FBRUg7O0FBRUQ3QyxLQUFDLENBQUMrVixPQUFGLENBQVV4VyxRQUFWLENBQW1CLGVBQW5CO0FBRUgsR0FuQkQ7O0FBcUJBMFEsT0FBSyxDQUFDdlgsU0FBTixDQUFnQnVzQixjQUFoQixHQUFpQyxZQUFXO0FBRXhDLFFBQUlDLEtBQUo7QUFBQSxRQUFXQyxLQUFYO0FBQUEsUUFBa0JDLENBQWxCO0FBQUEsUUFBcUJDLFVBQXJCO0FBQUEsUUFBaUNybEIsQ0FBQyxHQUFHLElBQXJDOztBQUVBa2xCLFNBQUssR0FBR2xsQixDQUFDLENBQUMrVSxXQUFGLENBQWN1USxNQUFkLEdBQXVCdGxCLENBQUMsQ0FBQytVLFdBQUYsQ0FBY3dRLElBQTdDO0FBQ0FKLFNBQUssR0FBR25sQixDQUFDLENBQUMrVSxXQUFGLENBQWN5USxNQUFkLEdBQXVCeGxCLENBQUMsQ0FBQytVLFdBQUYsQ0FBYzBRLElBQTdDO0FBQ0FMLEtBQUMsR0FBRzdkLElBQUksQ0FBQ21lLEtBQUwsQ0FBV1AsS0FBWCxFQUFrQkQsS0FBbEIsQ0FBSjtBQUVBRyxjQUFVLEdBQUc5ZCxJQUFJLENBQUNvZSxLQUFMLENBQVdQLENBQUMsR0FBRyxHQUFKLEdBQVU3ZCxJQUFJLENBQUNxZSxFQUExQixDQUFiOztBQUNBLFFBQUlQLFVBQVUsR0FBRyxDQUFqQixFQUFvQjtBQUNoQkEsZ0JBQVUsR0FBRyxNQUFNOWQsSUFBSSxDQUFDcVgsR0FBTCxDQUFTeUcsVUFBVCxDQUFuQjtBQUNIOztBQUVELFFBQUtBLFVBQVUsSUFBSSxFQUFmLElBQXVCQSxVQUFVLElBQUksQ0FBekMsRUFBNkM7QUFDekMsYUFBUXJsQixDQUFDLENBQUN2RixPQUFGLENBQVU2WCxHQUFWLEtBQWtCLEtBQWxCLEdBQTBCLE1BQTFCLEdBQW1DLE9BQTNDO0FBQ0g7O0FBQ0QsUUFBSytTLFVBQVUsSUFBSSxHQUFmLElBQXdCQSxVQUFVLElBQUksR0FBMUMsRUFBZ0Q7QUFDNUMsYUFBUXJsQixDQUFDLENBQUN2RixPQUFGLENBQVU2WCxHQUFWLEtBQWtCLEtBQWxCLEdBQTBCLE1BQTFCLEdBQW1DLE9BQTNDO0FBQ0g7O0FBQ0QsUUFBSytTLFVBQVUsSUFBSSxHQUFmLElBQXdCQSxVQUFVLElBQUksR0FBMUMsRUFBZ0Q7QUFDNUMsYUFBUXJsQixDQUFDLENBQUN2RixPQUFGLENBQVU2WCxHQUFWLEtBQWtCLEtBQWxCLEdBQTBCLE9BQTFCLEdBQW9DLE1BQTVDO0FBQ0g7O0FBQ0QsUUFBSXRTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTJZLGVBQVYsS0FBOEIsSUFBbEMsRUFBd0M7QUFDcEMsVUFBS2lTLFVBQVUsSUFBSSxFQUFmLElBQXVCQSxVQUFVLElBQUksR0FBekMsRUFBK0M7QUFDM0MsZUFBTyxNQUFQO0FBQ0gsT0FGRCxNQUVPO0FBQ0gsZUFBTyxJQUFQO0FBQ0g7QUFDSjs7QUFFRCxXQUFPLFVBQVA7QUFFSCxHQWhDRDs7QUFrQ0FwVixPQUFLLENBQUN2WCxTQUFOLENBQWdCbXRCLFFBQWhCLEdBQTJCLFVBQVNsb0IsS0FBVCxFQUFnQjtBQUV2QyxRQUFJcUMsQ0FBQyxHQUFHLElBQVI7QUFBQSxRQUNJc1UsVUFESjtBQUFBLFFBRUlSLFNBRko7O0FBSUE5VCxLQUFDLENBQUN5VCxRQUFGLEdBQWEsS0FBYjtBQUNBelQsS0FBQyxDQUFDNlUsT0FBRixHQUFZLEtBQVo7O0FBRUEsUUFBSTdVLENBQUMsQ0FBQ3FVLFNBQU4sRUFBaUI7QUFDYnJVLE9BQUMsQ0FBQ3FVLFNBQUYsR0FBYyxLQUFkO0FBQ0EsYUFBTyxLQUFQO0FBQ0g7O0FBRURyVSxLQUFDLENBQUN5VixXQUFGLEdBQWdCLEtBQWhCO0FBQ0F6VixLQUFDLENBQUM4VixXQUFGLEdBQWtCOVYsQ0FBQyxDQUFDK1UsV0FBRixDQUFjK1EsV0FBZCxHQUE0QixFQUE5QixHQUFxQyxLQUFyQyxHQUE2QyxJQUE3RDs7QUFFQSxRQUFLOWxCLENBQUMsQ0FBQytVLFdBQUYsQ0FBY3dRLElBQWQsS0FBdUJscEIsU0FBNUIsRUFBd0M7QUFDcEMsYUFBTyxLQUFQO0FBQ0g7O0FBRUQsUUFBSzJELENBQUMsQ0FBQytVLFdBQUYsQ0FBY2dSLE9BQWQsS0FBMEIsSUFBL0IsRUFBc0M7QUFDbEMvbEIsT0FBQyxDQUFDK1YsT0FBRixDQUFVclQsT0FBVixDQUFrQixNQUFsQixFQUEwQixDQUFDMUMsQ0FBRCxFQUFJQSxDQUFDLENBQUNpbEIsY0FBRixFQUFKLENBQTFCO0FBQ0g7O0FBRUQsUUFBS2psQixDQUFDLENBQUMrVSxXQUFGLENBQWMrUSxXQUFkLElBQTZCOWxCLENBQUMsQ0FBQytVLFdBQUYsQ0FBY2lSLFFBQWhELEVBQTJEO0FBRXZEbFMsZUFBUyxHQUFHOVQsQ0FBQyxDQUFDaWxCLGNBQUYsRUFBWjs7QUFFQSxjQUFTblIsU0FBVDtBQUVJLGFBQUssTUFBTDtBQUNBLGFBQUssTUFBTDtBQUVJUSxvQkFBVSxHQUNOdFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVb1ksWUFBVixHQUNJN1MsQ0FBQyxDQUFDaWMsY0FBRixDQUFrQmpjLENBQUMsQ0FBQzZULFlBQUYsR0FBaUI3VCxDQUFDLENBQUN3ZSxhQUFGLEVBQW5DLENBREosR0FFSXhlLENBQUMsQ0FBQzZULFlBQUYsR0FBaUI3VCxDQUFDLENBQUN3ZSxhQUFGLEVBSHpCO0FBS0F4ZSxXQUFDLENBQUMyVCxnQkFBRixHQUFxQixDQUFyQjtBQUVBOztBQUVKLGFBQUssT0FBTDtBQUNBLGFBQUssSUFBTDtBQUVJVyxvQkFBVSxHQUNOdFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVb1ksWUFBVixHQUNJN1MsQ0FBQyxDQUFDaWMsY0FBRixDQUFrQmpjLENBQUMsQ0FBQzZULFlBQUYsR0FBaUI3VCxDQUFDLENBQUN3ZSxhQUFGLEVBQW5DLENBREosR0FFSXhlLENBQUMsQ0FBQzZULFlBQUYsR0FBaUI3VCxDQUFDLENBQUN3ZSxhQUFGLEVBSHpCO0FBS0F4ZSxXQUFDLENBQUMyVCxnQkFBRixHQUFxQixDQUFyQjtBQUVBOztBQUVKO0FBMUJKOztBQStCQSxVQUFJRyxTQUFTLElBQUksVUFBakIsRUFBOEI7QUFFMUI5VCxTQUFDLENBQUNtWixZQUFGLENBQWdCN0UsVUFBaEI7O0FBQ0F0VSxTQUFDLENBQUMrVSxXQUFGLEdBQWdCLEVBQWhCOztBQUNBL1UsU0FBQyxDQUFDK1YsT0FBRixDQUFVclQsT0FBVixDQUFrQixPQUFsQixFQUEyQixDQUFDMUMsQ0FBRCxFQUFJOFQsU0FBSixDQUEzQjtBQUVIO0FBRUosS0EzQ0QsTUEyQ087QUFFSCxVQUFLOVQsQ0FBQyxDQUFDK1UsV0FBRixDQUFjdVEsTUFBZCxLQUF5QnRsQixDQUFDLENBQUMrVSxXQUFGLENBQWN3USxJQUE1QyxFQUFtRDtBQUUvQ3ZsQixTQUFDLENBQUNtWixZQUFGLENBQWdCblosQ0FBQyxDQUFDNlQsWUFBbEI7O0FBQ0E3VCxTQUFDLENBQUMrVSxXQUFGLEdBQWdCLEVBQWhCO0FBRUg7QUFFSjtBQUVKLEdBL0VEOztBQWlGQTlFLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J1ZSxZQUFoQixHQUErQixVQUFTdFosS0FBVCxFQUFnQjtBQUUzQyxRQUFJcUMsQ0FBQyxHQUFHLElBQVI7O0FBRUEsUUFBS0EsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVksS0FBVixLQUFvQixLQUFyQixJQUFnQyxnQkFBZ0JwYixRQUFoQixJQUE0QndJLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVW1ZLEtBQVYsS0FBb0IsS0FBcEYsRUFBNEY7QUFDeEY7QUFDSCxLQUZELE1BRU8sSUFBSTVTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVThXLFNBQVYsS0FBd0IsS0FBeEIsSUFBaUM1VCxLQUFLLENBQUMyRSxJQUFOLENBQVdxZCxPQUFYLENBQW1CLE9BQW5CLE1BQWdDLENBQUMsQ0FBdEUsRUFBeUU7QUFDNUU7QUFDSDs7QUFFRDNmLEtBQUMsQ0FBQytVLFdBQUYsQ0FBY2tSLFdBQWQsR0FBNEJ0b0IsS0FBSyxDQUFDOEUsYUFBTixJQUF1QjlFLEtBQUssQ0FBQzhFLGFBQU4sQ0FBb0J5akIsT0FBcEIsS0FBZ0M3cEIsU0FBdkQsR0FDeEJzQixLQUFLLENBQUM4RSxhQUFOLENBQW9CeWpCLE9BQXBCLENBQTRCcnJCLE1BREosR0FDYSxDQUR6QztBQUdBbUYsS0FBQyxDQUFDK1UsV0FBRixDQUFjaVIsUUFBZCxHQUF5QmhtQixDQUFDLENBQUNnVSxTQUFGLEdBQWNoVSxDQUFDLENBQUN2RixPQUFGLENBQ2xDc1ksY0FETDs7QUFHQSxRQUFJL1MsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMlksZUFBVixLQUE4QixJQUFsQyxFQUF3QztBQUNwQ3BULE9BQUMsQ0FBQytVLFdBQUYsQ0FBY2lSLFFBQWQsR0FBeUJobUIsQ0FBQyxDQUFDaVUsVUFBRixHQUFlalUsQ0FBQyxDQUFDdkYsT0FBRixDQUNuQ3NZLGNBREw7QUFFSDs7QUFFRCxZQUFRcFYsS0FBSyxDQUFDbkQsSUFBTixDQUFXMGxCLE1BQW5CO0FBRUksV0FBSyxPQUFMO0FBQ0lsZ0IsU0FBQyxDQUFDbW1CLFVBQUYsQ0FBYXhvQixLQUFiOztBQUNBOztBQUVKLFdBQUssTUFBTDtBQUNJcUMsU0FBQyxDQUFDb21CLFNBQUYsQ0FBWXpvQixLQUFaOztBQUNBOztBQUVKLFdBQUssS0FBTDtBQUNJcUMsU0FBQyxDQUFDNmxCLFFBQUYsQ0FBV2xvQixLQUFYOztBQUNBO0FBWlI7QUFnQkgsR0FyQ0Q7O0FBdUNBc1MsT0FBSyxDQUFDdlgsU0FBTixDQUFnQjB0QixTQUFoQixHQUE0QixVQUFTem9CLEtBQVQsRUFBZ0I7QUFFeEMsUUFBSXFDLENBQUMsR0FBRyxJQUFSO0FBQUEsUUFDSXFtQixVQUFVLEdBQUcsS0FEakI7QUFBQSxRQUVJQyxPQUZKO0FBQUEsUUFFYXJCLGNBRmI7QUFBQSxRQUU2QmEsV0FGN0I7QUFBQSxRQUUwQ1MsY0FGMUM7QUFBQSxRQUUwREwsT0FGMUQ7QUFBQSxRQUVtRU0sbUJBRm5FOztBQUlBTixXQUFPLEdBQUd2b0IsS0FBSyxDQUFDOEUsYUFBTixLQUF3QnBHLFNBQXhCLEdBQW9Dc0IsS0FBSyxDQUFDOEUsYUFBTixDQUFvQnlqQixPQUF4RCxHQUFrRSxJQUE1RTs7QUFFQSxRQUFJLENBQUNsbUIsQ0FBQyxDQUFDeVQsUUFBSCxJQUFlelQsQ0FBQyxDQUFDcVUsU0FBakIsSUFBOEI2UixPQUFPLElBQUlBLE9BQU8sQ0FBQ3JyQixNQUFSLEtBQW1CLENBQWhFLEVBQW1FO0FBQy9ELGFBQU8sS0FBUDtBQUNIOztBQUVEeXJCLFdBQU8sR0FBR3RtQixDQUFDLENBQUM0ZCxPQUFGLENBQVU1ZCxDQUFDLENBQUM2VCxZQUFaLENBQVY7QUFFQTdULEtBQUMsQ0FBQytVLFdBQUYsQ0FBY3dRLElBQWQsR0FBcUJXLE9BQU8sS0FBSzdwQixTQUFaLEdBQXdCNnBCLE9BQU8sQ0FBQyxDQUFELENBQVAsQ0FBV08sS0FBbkMsR0FBMkM5b0IsS0FBSyxDQUFDK29CLE9BQXRFO0FBQ0ExbUIsS0FBQyxDQUFDK1UsV0FBRixDQUFjMFEsSUFBZCxHQUFxQlMsT0FBTyxLQUFLN3BCLFNBQVosR0FBd0I2cEIsT0FBTyxDQUFDLENBQUQsQ0FBUCxDQUFXUyxLQUFuQyxHQUEyQ2hwQixLQUFLLENBQUNpcEIsT0FBdEU7QUFFQTVtQixLQUFDLENBQUMrVSxXQUFGLENBQWMrUSxXQUFkLEdBQTRCdmUsSUFBSSxDQUFDb2UsS0FBTCxDQUFXcGUsSUFBSSxDQUFDc2YsSUFBTCxDQUNuQ3RmLElBQUksQ0FBQ3VmLEdBQUwsQ0FBUzltQixDQUFDLENBQUMrVSxXQUFGLENBQWN3USxJQUFkLEdBQXFCdmxCLENBQUMsQ0FBQytVLFdBQUYsQ0FBY3VRLE1BQTVDLEVBQW9ELENBQXBELENBRG1DLENBQVgsQ0FBNUI7QUFHQWtCLHVCQUFtQixHQUFHamYsSUFBSSxDQUFDb2UsS0FBTCxDQUFXcGUsSUFBSSxDQUFDc2YsSUFBTCxDQUM3QnRmLElBQUksQ0FBQ3VmLEdBQUwsQ0FBUzltQixDQUFDLENBQUMrVSxXQUFGLENBQWMwUSxJQUFkLEdBQXFCemxCLENBQUMsQ0FBQytVLFdBQUYsQ0FBY3lRLE1BQTVDLEVBQW9ELENBQXBELENBRDZCLENBQVgsQ0FBdEI7O0FBR0EsUUFBSSxDQUFDeGxCLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTJZLGVBQVgsSUFBOEIsQ0FBQ3BULENBQUMsQ0FBQzZVLE9BQWpDLElBQTRDMlIsbUJBQW1CLEdBQUcsQ0FBdEUsRUFBeUU7QUFDckV4bUIsT0FBQyxDQUFDcVUsU0FBRixHQUFjLElBQWQ7QUFDQSxhQUFPLEtBQVA7QUFDSDs7QUFFRCxRQUFJclUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMlksZUFBVixLQUE4QixJQUFsQyxFQUF3QztBQUNwQ3BULE9BQUMsQ0FBQytVLFdBQUYsQ0FBYytRLFdBQWQsR0FBNEJVLG1CQUE1QjtBQUNIOztBQUVEdkIsa0JBQWMsR0FBR2psQixDQUFDLENBQUNpbEIsY0FBRixFQUFqQjs7QUFFQSxRQUFJdG5CLEtBQUssQ0FBQzhFLGFBQU4sS0FBd0JwRyxTQUF4QixJQUFxQzJELENBQUMsQ0FBQytVLFdBQUYsQ0FBYytRLFdBQWQsR0FBNEIsQ0FBckUsRUFBd0U7QUFDcEU5bEIsT0FBQyxDQUFDNlUsT0FBRixHQUFZLElBQVo7QUFDQWxYLFdBQUssQ0FBQ3dJLGNBQU47QUFDSDs7QUFFRG9nQixrQkFBYyxHQUFHLENBQUN2bUIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVNlgsR0FBVixLQUFrQixLQUFsQixHQUEwQixDQUExQixHQUE4QixDQUFDLENBQWhDLEtBQXNDdFMsQ0FBQyxDQUFDK1UsV0FBRixDQUFjd1EsSUFBZCxHQUFxQnZsQixDQUFDLENBQUMrVSxXQUFGLENBQWN1USxNQUFuQyxHQUE0QyxDQUE1QyxHQUFnRCxDQUFDLENBQXZGLENBQWpCOztBQUNBLFFBQUl0bEIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMlksZUFBVixLQUE4QixJQUFsQyxFQUF3QztBQUNwQ21ULG9CQUFjLEdBQUd2bUIsQ0FBQyxDQUFDK1UsV0FBRixDQUFjMFEsSUFBZCxHQUFxQnpsQixDQUFDLENBQUMrVSxXQUFGLENBQWN5USxNQUFuQyxHQUE0QyxDQUE1QyxHQUFnRCxDQUFDLENBQWxFO0FBQ0g7O0FBR0RNLGVBQVcsR0FBRzlsQixDQUFDLENBQUMrVSxXQUFGLENBQWMrUSxXQUE1QjtBQUVBOWxCLEtBQUMsQ0FBQytVLFdBQUYsQ0FBY2dSLE9BQWQsR0FBd0IsS0FBeEI7O0FBRUEsUUFBSS9sQixDQUFDLENBQUN2RixPQUFGLENBQVVtWCxRQUFWLEtBQXVCLEtBQTNCLEVBQWtDO0FBQzlCLFVBQUs1UixDQUFDLENBQUM2VCxZQUFGLEtBQW1CLENBQW5CLElBQXdCb1IsY0FBYyxLQUFLLE9BQTVDLElBQXlEamxCLENBQUMsQ0FBQzZULFlBQUYsSUFBa0I3VCxDQUFDLENBQUM0WixXQUFGLEVBQWxCLElBQXFDcUwsY0FBYyxLQUFLLE1BQXJILEVBQThIO0FBQzFIYSxtQkFBVyxHQUFHOWxCLENBQUMsQ0FBQytVLFdBQUYsQ0FBYytRLFdBQWQsR0FBNEI5bEIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVK1csWUFBcEQ7QUFDQXhSLFNBQUMsQ0FBQytVLFdBQUYsQ0FBY2dSLE9BQWQsR0FBd0IsSUFBeEI7QUFDSDtBQUNKOztBQUVELFFBQUkvbEIsQ0FBQyxDQUFDdkYsT0FBRixDQUFVMFksUUFBVixLQUF1QixLQUEzQixFQUFrQztBQUM5Qm5ULE9BQUMsQ0FBQzRVLFNBQUYsR0FBYzBSLE9BQU8sR0FBR1IsV0FBVyxHQUFHUyxjQUF0QztBQUNILEtBRkQsTUFFTztBQUNIdm1CLE9BQUMsQ0FBQzRVLFNBQUYsR0FBYzBSLE9BQU8sR0FBSVIsV0FBVyxJQUFJOWxCLENBQUMsQ0FBQzhVLEtBQUYsQ0FBUWxNLE1BQVIsS0FBbUI1SSxDQUFDLENBQUNnVSxTQUF6QixDQUFaLEdBQW1EdVMsY0FBM0U7QUFDSDs7QUFDRCxRQUFJdm1CLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVTJZLGVBQVYsS0FBOEIsSUFBbEMsRUFBd0M7QUFDcENwVCxPQUFDLENBQUM0VSxTQUFGLEdBQWMwUixPQUFPLEdBQUdSLFdBQVcsR0FBR1MsY0FBdEM7QUFDSDs7QUFFRCxRQUFJdm1CLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdYLElBQVYsS0FBbUIsSUFBbkIsSUFBMkJ6UixDQUFDLENBQUN2RixPQUFGLENBQVVxWSxTQUFWLEtBQXdCLEtBQXZELEVBQThEO0FBQzFELGFBQU8sS0FBUDtBQUNIOztBQUVELFFBQUk5UyxDQUFDLENBQUN3VCxTQUFGLEtBQWdCLElBQXBCLEVBQTBCO0FBQ3RCeFQsT0FBQyxDQUFDNFUsU0FBRixHQUFjLElBQWQ7QUFDQSxhQUFPLEtBQVA7QUFDSDs7QUFFRDVVLEtBQUMsQ0FBQzBpQixNQUFGLENBQVMxaUIsQ0FBQyxDQUFDNFUsU0FBWDtBQUVILEdBNUVEOztBQThFQTNFLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0J5dEIsVUFBaEIsR0FBNkIsVUFBU3hvQixLQUFULEVBQWdCO0FBRXpDLFFBQUlxQyxDQUFDLEdBQUcsSUFBUjtBQUFBLFFBQ0lrbUIsT0FESjs7QUFHQWxtQixLQUFDLENBQUN5VixXQUFGLEdBQWdCLElBQWhCOztBQUVBLFFBQUl6VixDQUFDLENBQUMrVSxXQUFGLENBQWNrUixXQUFkLEtBQThCLENBQTlCLElBQW1Dam1CLENBQUMsQ0FBQ3NVLFVBQUYsSUFBZ0J0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUFqRSxFQUErRTtBQUMzRXpTLE9BQUMsQ0FBQytVLFdBQUYsR0FBZ0IsRUFBaEI7QUFDQSxhQUFPLEtBQVA7QUFDSDs7QUFFRCxRQUFJcFgsS0FBSyxDQUFDOEUsYUFBTixLQUF3QnBHLFNBQXhCLElBQXFDc0IsS0FBSyxDQUFDOEUsYUFBTixDQUFvQnlqQixPQUFwQixLQUFnQzdwQixTQUF6RSxFQUFvRjtBQUNoRjZwQixhQUFPLEdBQUd2b0IsS0FBSyxDQUFDOEUsYUFBTixDQUFvQnlqQixPQUFwQixDQUE0QixDQUE1QixDQUFWO0FBQ0g7O0FBRURsbUIsS0FBQyxDQUFDK1UsV0FBRixDQUFjdVEsTUFBZCxHQUF1QnRsQixDQUFDLENBQUMrVSxXQUFGLENBQWN3USxJQUFkLEdBQXFCVyxPQUFPLEtBQUs3cEIsU0FBWixHQUF3QjZwQixPQUFPLENBQUNPLEtBQWhDLEdBQXdDOW9CLEtBQUssQ0FBQytvQixPQUExRjtBQUNBMW1CLEtBQUMsQ0FBQytVLFdBQUYsQ0FBY3lRLE1BQWQsR0FBdUJ4bEIsQ0FBQyxDQUFDK1UsV0FBRixDQUFjMFEsSUFBZCxHQUFxQlMsT0FBTyxLQUFLN3BCLFNBQVosR0FBd0I2cEIsT0FBTyxDQUFDUyxLQUFoQyxHQUF3Q2hwQixLQUFLLENBQUNpcEIsT0FBMUY7QUFFQTVtQixLQUFDLENBQUN5VCxRQUFGLEdBQWEsSUFBYjtBQUVILEdBckJEOztBQXVCQXhELE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0JxdUIsY0FBaEIsR0FBaUM5VyxLQUFLLENBQUN2WCxTQUFOLENBQWdCc3VCLGFBQWhCLEdBQWdDLFlBQVc7QUFFeEUsUUFBSWhuQixDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFJQSxDQUFDLENBQUNnVyxZQUFGLEtBQW1CLElBQXZCLEVBQTZCO0FBRXpCaFcsT0FBQyxDQUFDNFgsTUFBRjs7QUFFQTVYLE9BQUMsQ0FBQ3dVLFdBQUYsQ0FBY25OLFFBQWQsQ0FBdUIsS0FBSzVNLE9BQUwsQ0FBYThYLEtBQXBDLEVBQTJDeUYsTUFBM0M7O0FBRUFoWSxPQUFDLENBQUNnVyxZQUFGLENBQWU2QixRQUFmLENBQXdCN1gsQ0FBQyxDQUFDd1UsV0FBMUI7O0FBRUF4VSxPQUFDLENBQUNrWSxNQUFGO0FBRUg7QUFFSixHQWhCRDs7QUFrQkFqSSxPQUFLLENBQUN2WCxTQUFOLENBQWdCa2YsTUFBaEIsR0FBeUIsWUFBVztBQUVoQyxRQUFJNVgsQ0FBQyxHQUFHLElBQVI7O0FBRUE1SixLQUFDLENBQUMsZUFBRCxFQUFrQjRKLENBQUMsQ0FBQytWLE9BQXBCLENBQUQsQ0FBOEIxYyxNQUE5Qjs7QUFFQSxRQUFJMkcsQ0FBQyxDQUFDK1QsS0FBTixFQUFhO0FBQ1QvVCxPQUFDLENBQUMrVCxLQUFGLENBQVExYSxNQUFSO0FBQ0g7O0FBRUQsUUFBSTJHLENBQUMsQ0FBQ29VLFVBQUYsSUFBZ0JwVSxDQUFDLENBQUNvWCxRQUFGLENBQVdoZixJQUFYLENBQWdCNEgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVa1csU0FBMUIsQ0FBcEIsRUFBMEQ7QUFDdEQzUSxPQUFDLENBQUNvVSxVQUFGLENBQWEvYSxNQUFiO0FBQ0g7O0FBRUQsUUFBSTJHLENBQUMsQ0FBQ21VLFVBQUYsSUFBZ0JuVSxDQUFDLENBQUNvWCxRQUFGLENBQVdoZixJQUFYLENBQWdCNEgsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVcsU0FBMUIsQ0FBcEIsRUFBMEQ7QUFDdEQ1USxPQUFDLENBQUNtVSxVQUFGLENBQWE5YSxNQUFiO0FBQ0g7O0FBRUQyRyxLQUFDLENBQUN5VSxPQUFGLENBQ0tnRixXQURMLENBQ2lCLHNEQURqQixFQUVLaFUsSUFGTCxDQUVVLGFBRlYsRUFFeUIsTUFGekIsRUFHS3VELEdBSEwsQ0FHUyxPQUhULEVBR2tCLEVBSGxCO0FBS0gsR0F2QkQ7O0FBeUJBaUgsT0FBSyxDQUFDdlgsU0FBTixDQUFnQmlqQixPQUFoQixHQUEwQixVQUFTc0wsY0FBVCxFQUF5QjtBQUUvQyxRQUFJam5CLENBQUMsR0FBRyxJQUFSOztBQUNBQSxLQUFDLENBQUMrVixPQUFGLENBQVVyVCxPQUFWLENBQWtCLFNBQWxCLEVBQTZCLENBQUMxQyxDQUFELEVBQUlpbkIsY0FBSixDQUE3Qjs7QUFDQWpuQixLQUFDLENBQUNwQyxPQUFGO0FBRUgsR0FORDs7QUFRQXFTLE9BQUssQ0FBQ3ZYLFNBQU4sQ0FBZ0IybUIsWUFBaEIsR0FBK0IsWUFBVztBQUV0QyxRQUFJcmYsQ0FBQyxHQUFHLElBQVI7QUFBQSxRQUNJMmUsWUFESjs7QUFHQUEsZ0JBQVksR0FBR3BYLElBQUksQ0FBQzBXLEtBQUwsQ0FBV2plLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVWdZLFlBQVYsR0FBeUIsQ0FBcEMsQ0FBZjs7QUFFQSxRQUFLelMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1csTUFBVixLQUFxQixJQUFyQixJQUNEelEsQ0FBQyxDQUFDc1UsVUFBRixHQUFldFUsQ0FBQyxDQUFDdkYsT0FBRixDQUFVZ1ksWUFEeEIsSUFFRCxDQUFDelMsQ0FBQyxDQUFDdkYsT0FBRixDQUFVbVgsUUFGZixFQUUwQjtBQUV0QjVSLE9BQUMsQ0FBQ29VLFVBQUYsQ0FBYXFGLFdBQWIsQ0FBeUIsZ0JBQXpCLEVBQTJDaFUsSUFBM0MsQ0FBZ0QsZUFBaEQsRUFBaUUsT0FBakU7O0FBQ0F6RixPQUFDLENBQUNtVSxVQUFGLENBQWFzRixXQUFiLENBQXlCLGdCQUF6QixFQUEyQ2hVLElBQTNDLENBQWdELGVBQWhELEVBQWlFLE9BQWpFOztBQUVBLFVBQUl6RixDQUFDLENBQUM2VCxZQUFGLEtBQW1CLENBQXZCLEVBQTBCO0FBRXRCN1QsU0FBQyxDQUFDb1UsVUFBRixDQUFhN1UsUUFBYixDQUFzQixnQkFBdEIsRUFBd0NrRyxJQUF4QyxDQUE2QyxlQUE3QyxFQUE4RCxNQUE5RDs7QUFDQXpGLFNBQUMsQ0FBQ21VLFVBQUYsQ0FBYXNGLFdBQWIsQ0FBeUIsZ0JBQXpCLEVBQTJDaFUsSUFBM0MsQ0FBZ0QsZUFBaEQsRUFBaUUsT0FBakU7QUFFSCxPQUxELE1BS08sSUFBSXpGLENBQUMsQ0FBQzZULFlBQUYsSUFBa0I3VCxDQUFDLENBQUNzVSxVQUFGLEdBQWV0VSxDQUFDLENBQUN2RixPQUFGLENBQVVnWSxZQUEzQyxJQUEyRHpTLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXNXLFVBQVYsS0FBeUIsS0FBeEYsRUFBK0Y7QUFFbEcvUSxTQUFDLENBQUNtVSxVQUFGLENBQWE1VSxRQUFiLENBQXNCLGdCQUF0QixFQUF3Q2tHLElBQXhDLENBQTZDLGVBQTdDLEVBQThELE1BQTlEOztBQUNBekYsU0FBQyxDQUFDb1UsVUFBRixDQUFhcUYsV0FBYixDQUF5QixnQkFBekIsRUFBMkNoVSxJQUEzQyxDQUFnRCxlQUFoRCxFQUFpRSxPQUFqRTtBQUVILE9BTE0sTUFLQSxJQUFJekYsQ0FBQyxDQUFDNlQsWUFBRixJQUFrQjdULENBQUMsQ0FBQ3NVLFVBQUYsR0FBZSxDQUFqQyxJQUFzQ3RVLENBQUMsQ0FBQ3ZGLE9BQUYsQ0FBVXNXLFVBQVYsS0FBeUIsSUFBbkUsRUFBeUU7QUFFNUUvUSxTQUFDLENBQUNtVSxVQUFGLENBQWE1VSxRQUFiLENBQXNCLGdCQUF0QixFQUF3Q2tHLElBQXhDLENBQTZDLGVBQTdDLEVBQThELE1BQTlEOztBQUNBekYsU0FBQyxDQUFDb1UsVUFBRixDQUFhcUYsV0FBYixDQUF5QixnQkFBekIsRUFBMkNoVSxJQUEzQyxDQUFnRCxlQUFoRCxFQUFpRSxPQUFqRTtBQUVIO0FBRUo7QUFFSixHQWpDRDs7QUFtQ0F3SyxPQUFLLENBQUN2WCxTQUFOLENBQWdCd2hCLFVBQWhCLEdBQTZCLFlBQVc7QUFFcEMsUUFBSWxhLENBQUMsR0FBRyxJQUFSOztBQUVBLFFBQUlBLENBQUMsQ0FBQytULEtBQUYsS0FBWSxJQUFoQixFQUFzQjtBQUVsQi9ULE9BQUMsQ0FBQytULEtBQUYsQ0FDSy9MLElBREwsQ0FDVSxJQURWLEVBRVN5UixXQUZULENBRXFCLGNBRnJCLEVBR1NxRyxHQUhUOztBQUtBOWYsT0FBQyxDQUFDK1QsS0FBRixDQUNLL0wsSUFETCxDQUNVLElBRFYsRUFFS3RDLEVBRkwsQ0FFUTZCLElBQUksQ0FBQzBXLEtBQUwsQ0FBV2plLENBQUMsQ0FBQzZULFlBQUYsR0FBaUI3VCxDQUFDLENBQUN2RixPQUFGLENBQVVpWSxjQUF0QyxDQUZSLEVBR0tuVCxRQUhMLENBR2MsY0FIZDtBQUtIO0FBRUosR0FsQkQ7O0FBb0JBMFEsT0FBSyxDQUFDdlgsU0FBTixDQUFnQjhqQixVQUFoQixHQUE2QixZQUFXO0FBRXBDLFFBQUl4YyxDQUFDLEdBQUcsSUFBUjs7QUFFQSxRQUFLQSxDQUFDLENBQUN2RixPQUFGLENBQVVvVyxRQUFmLEVBQTBCO0FBRXRCLFVBQUtyWixRQUFRLENBQUN3SSxDQUFDLENBQUMwVixNQUFILENBQWIsRUFBMEI7QUFFdEIxVixTQUFDLENBQUN5VixXQUFGLEdBQWdCLElBQWhCO0FBRUgsT0FKRCxNQUlPO0FBRUh6VixTQUFDLENBQUN5VixXQUFGLEdBQWdCLEtBQWhCO0FBRUg7QUFFSjtBQUVKLEdBbEJEOztBQW9CQXJmLEdBQUMsQ0FBQ3lCLEVBQUYsQ0FBS3FoQixLQUFMLEdBQWEsWUFBVztBQUNwQixRQUFJbFosQ0FBQyxHQUFHLElBQVI7QUFBQSxRQUNJdWpCLEdBQUcsR0FBRzNvQixTQUFTLENBQUMsQ0FBRCxDQURuQjtBQUFBLFFBRUlRLElBQUksR0FBRzNDLEtBQUssQ0FBQ0MsU0FBTixDQUFnQkcsS0FBaEIsQ0FBc0JvRCxJQUF0QixDQUEyQnJCLFNBQTNCLEVBQXNDLENBQXRDLENBRlg7QUFBQSxRQUdJc25CLENBQUMsR0FBR2xpQixDQUFDLENBQUNuRixNQUhWO0FBQUEsUUFJSTFCLENBSko7QUFBQSxRQUtJK3RCLEdBTEo7O0FBTUEsU0FBSy90QixDQUFDLEdBQUcsQ0FBVCxFQUFZQSxDQUFDLEdBQUcrb0IsQ0FBaEIsRUFBbUIvb0IsQ0FBQyxFQUFwQixFQUF3QjtBQUNwQixVQUFJLE9BQU9vcUIsR0FBUCxJQUFjLFFBQWQsSUFBMEIsT0FBT0EsR0FBUCxJQUFjLFdBQTVDLEVBQ0l2akIsQ0FBQyxDQUFDN0csQ0FBRCxDQUFELENBQUsrZixLQUFMLEdBQWEsSUFBSWpKLEtBQUosQ0FBVWpRLENBQUMsQ0FBQzdHLENBQUQsQ0FBWCxFQUFnQm9xQixHQUFoQixDQUFiLENBREosS0FHSTJELEdBQUcsR0FBR2xuQixDQUFDLENBQUM3RyxDQUFELENBQUQsQ0FBSytmLEtBQUwsQ0FBV3FLLEdBQVgsRUFBZ0JwcEIsS0FBaEIsQ0FBc0I2RixDQUFDLENBQUM3RyxDQUFELENBQUQsQ0FBSytmLEtBQTNCLEVBQWtDOWQsSUFBbEMsQ0FBTjtBQUNKLFVBQUksT0FBTzhyQixHQUFQLElBQWMsV0FBbEIsRUFBK0IsT0FBT0EsR0FBUDtBQUNsQzs7QUFDRCxXQUFPbG5CLENBQVA7QUFDSCxHQWZEO0FBaUJILENBajdGQyxDQUFELEM7Ozs7Ozs7Ozs7OztBQ2pCRDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUNBO0FBQ0E7Q0FHQTtBQUNBO0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE1Siw2Q0FBQyxDQUFDb0IsUUFBRCxDQUFELENBQVkydkIsS0FBWixDQUFrQixZQUFZO0FBQzVCL3dCLCtDQUFDLENBQUMsWUFBWTtBQUNaZ3hCLDREQUFlO0FBQ2hCLEdBRkEsQ0FBRDtBQUlBaHhCLCtDQUFDLENBQUMsWUFBRCxDQUFELENBQWdCb1MsS0FBaEIsQ0FBc0IsWUFBWTtBQUNoQ3BTLGlEQUFDLENBQUMsSUFBRCxDQUFELENBQVE2SyxXQUFSLENBQW9CLE1BQXBCO0FBQ0E3SyxpREFBQyxDQUFDLGNBQUQsQ0FBRCxDQUFrQjZLLFdBQWxCLENBQThCLE1BQTlCO0FBQ0QsR0FIRDtBQUtBN0ssK0NBQUMsQ0FBQyxxQkFBRCxDQUFELENBQXlCb1MsS0FBekIsQ0FBK0IsWUFBWTtBQUN6Q3BTLGlEQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QjZLLFdBQXZCLENBQW1DLE1BQW5DO0FBQ0QsR0FGRDtBQUdBN0ssK0NBQUMsQ0FBQyxZQUFELENBQUQsQ0FBZ0JvUyxLQUFoQixDQUFzQixZQUFZO0FBQ2hDcFMsaURBQUMsQ0FBQyxhQUFELENBQUQsQ0FBaUI2SyxXQUFqQixDQUE2QixPQUE3QjtBQUNBb21CLFdBQU8sQ0FBQ3pZLEdBQVIsQ0FBWSxhQUFaLEVBQTJCLE1BQTNCO0FBQ0QsR0FIRDtBQUlELENBakJEO0FBbUJBeFksNkNBQUMsQ0FBQ29CLFFBQUQsQ0FBRCxDQUFZMnZCLEtBQVosQ0FBa0IsWUFBWTtBQUM1Qi93QiwrQ0FBQyxDQUFDLGlCQUFELENBQUQsQ0FBcUI4aUIsS0FBckIsQ0FBMkI7QUFDekI3SCxRQUFJLEVBQUUsSUFEbUI7QUFFekJaLFVBQU0sRUFBRTtBQUZpQixHQUEzQjtBQUlELENBTEQ7QUFPQXJhLDZDQUFDLENBQUNvQixRQUFELENBQUQsQ0FBWTJ2QixLQUFaLENBQWtCLFlBQVk7QUFDNUIvd0IsK0NBQUMsQ0FBQyxhQUFELENBQUQsQ0FBaUJvUyxLQUFqQixDQUF1QixZQUFZO0FBQ2pDcFMsaURBQUMsQ0FBQyxrQkFBRCxDQUFELENBQXNCNkssV0FBdEIsQ0FBa0MsUUFBbEM7QUFDRCxHQUZEO0FBR0QsQ0FKRCxFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQzFDQSx3QiIsImZpbGUiOiJhcHAuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMCk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBLZXljb2RlIDEuMTMuMFxuICogaHR0cDovL2pxdWVyeXVpLmNvbVxuICpcbiAqIENvcHlyaWdodCBqUXVlcnkgRm91bmRhdGlvbiBhbmQgb3RoZXIgY29udHJpYnV0b3JzXG4gKiBSZWxlYXNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG4gKiBodHRwOi8vanF1ZXJ5Lm9yZy9saWNlbnNlXG4gKi9cblxuLy8+PmxhYmVsOiBLZXljb2RlXG4vLz4+Z3JvdXA6IENvcmVcbi8vPj5kZXNjcmlwdGlvbjogUHJvdmlkZSBrZXljb2RlcyBhcyBrZXluYW1lc1xuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL2pRdWVyeS51aS5rZXlDb2RlL1xuXG4oIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiLCBcIi4vdmVyc2lvblwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbnJldHVybiAkLnVpLmtleUNvZGUgPSB7XG5cdEJBQ0tTUEFDRTogOCxcblx0Q09NTUE6IDE4OCxcblx0REVMRVRFOiA0Nixcblx0RE9XTjogNDAsXG5cdEVORDogMzUsXG5cdEVOVEVSOiAxMyxcblx0RVNDQVBFOiAyNyxcblx0SE9NRTogMzYsXG5cdExFRlQ6IDM3LFxuXHRQQUdFX0RPV046IDM0LFxuXHRQQUdFX1VQOiAzMyxcblx0UEVSSU9EOiAxOTAsXG5cdFJJR0hUOiAzOSxcblx0U1BBQ0U6IDMyLFxuXHRUQUI6IDksXG5cdFVQOiAzOFxufTtcblxufSApO1xuIiwiKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG5yZXR1cm4gJC51aS5zYWZlQWN0aXZlRWxlbWVudCA9IGZ1bmN0aW9uKCBkb2N1bWVudCApIHtcblx0dmFyIGFjdGl2ZUVsZW1lbnQ7XG5cblx0Ly8gU3VwcG9ydDogSUUgOSBvbmx5XG5cdC8vIElFOSB0aHJvd3MgYW4gXCJVbnNwZWNpZmllZCBlcnJvclwiIGFjY2Vzc2luZyBkb2N1bWVudC5hY3RpdmVFbGVtZW50IGZyb20gYW4gPGlmcmFtZT5cblx0dHJ5IHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYWN0aXZlRWxlbWVudDtcblx0fSBjYXRjaCAoIGVycm9yICkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5ib2R5O1xuXHR9XG5cblx0Ly8gU3VwcG9ydDogSUUgOSAtIDExIG9ubHlcblx0Ly8gSUUgbWF5IHJldHVybiBudWxsIGluc3RlYWQgb2YgYW4gZWxlbWVudFxuXHQvLyBJbnRlcmVzdGluZ2x5LCB0aGlzIG9ubHkgc2VlbXMgdG8gb2NjdXIgd2hlbiBOT1QgaW4gYW4gaWZyYW1lXG5cdGlmICggIWFjdGl2ZUVsZW1lbnQgKSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmJvZHk7XG5cdH1cblxuXHQvLyBTdXBwb3J0OiBJRSAxMSBvbmx5XG5cdC8vIElFMTEgcmV0dXJucyBhIHNlZW1pbmdseSBlbXB0eSBvYmplY3QgaW4gc29tZSBjYXNlcyB3aGVuIGFjY2Vzc2luZ1xuXHQvLyBkb2N1bWVudC5hY3RpdmVFbGVtZW50IGZyb20gYW4gPGlmcmFtZT5cblx0aWYgKCAhYWN0aXZlRWxlbWVudC5ub2RlTmFtZSApIHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYm9keTtcblx0fVxuXG5cdHJldHVybiBhY3RpdmVFbGVtZW50O1xufTtcblxufSApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgVW5pcXVlIElEIDEuMTMuMFxuICogaHR0cDovL2pxdWVyeXVpLmNvbVxuICpcbiAqIENvcHlyaWdodCBqUXVlcnkgRm91bmRhdGlvbiBhbmQgb3RoZXIgY29udHJpYnV0b3JzXG4gKiBSZWxlYXNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG4gKiBodHRwOi8vanF1ZXJ5Lm9yZy9saWNlbnNlXG4gKi9cblxuLy8+PmxhYmVsOiB1bmlxdWVJZFxuLy8+Pmdyb3VwOiBDb3JlXG4vLz4+ZGVzY3JpcHRpb246IEZ1bmN0aW9ucyB0byBnZW5lcmF0ZSBhbmQgcmVtb3ZlIHVuaXF1ZUlkJ3Ncbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS91bmlxdWVJZC9cblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG5yZXR1cm4gJC5mbi5leHRlbmQoIHtcblx0dW5pcXVlSWQ6ICggZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHV1aWQgPSAwO1xuXG5cdFx0cmV0dXJuIGZ1bmN0aW9uKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdGlmICggIXRoaXMuaWQgKSB7XG5cdFx0XHRcdFx0dGhpcy5pZCA9IFwidWktaWQtXCIgKyAoICsrdXVpZCApO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0fTtcblx0fSApKCksXG5cblx0cmVtb3ZlVW5pcXVlSWQ6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0aWYgKCAvXnVpLWlkLVxcZCskLy50ZXN0KCB0aGlzLmlkICkgKSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5yZW1vdmVBdHRyKCBcImlkXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH1cbn0gKTtcblxufSApO1xuIiwiKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG4kLnVpID0gJC51aSB8fCB7fTtcblxucmV0dXJuICQudWkudmVyc2lvbiA9IFwiMS4xMy4wXCI7XG5cbn0gKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIFdpZGdldCAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogV2lkZ2V0XG4vLz4+Z3JvdXA6IENvcmVcbi8vPj5kZXNjcmlwdGlvbjogUHJvdmlkZXMgYSBmYWN0b3J5IGZvciBjcmVhdGluZyBzdGF0ZWZ1bCB3aWRnZXRzIHdpdGggYSBjb21tb24gQVBJLlxuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL2pRdWVyeS53aWRnZXQvXG4vLz4+ZGVtb3M6IGh0dHA6Ly9qcXVlcnl1aS5jb20vd2lkZ2V0L1xuXG4oIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiLCBcIi4vdmVyc2lvblwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciB3aWRnZXRVdWlkID0gMDtcbnZhciB3aWRnZXRIYXNPd25Qcm9wZXJ0eSA9IEFycmF5LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciB3aWRnZXRTbGljZSA9IEFycmF5LnByb3RvdHlwZS5zbGljZTtcblxuJC5jbGVhbkRhdGEgPSAoIGZ1bmN0aW9uKCBvcmlnICkge1xuXHRyZXR1cm4gZnVuY3Rpb24oIGVsZW1zICkge1xuXHRcdHZhciBldmVudHMsIGVsZW0sIGk7XG5cdFx0Zm9yICggaSA9IDA7ICggZWxlbSA9IGVsZW1zWyBpIF0gKSAhPSBudWxsOyBpKysgKSB7XG5cblx0XHRcdC8vIE9ubHkgdHJpZ2dlciByZW1vdmUgd2hlbiBuZWNlc3NhcnkgdG8gc2F2ZSB0aW1lXG5cdFx0XHRldmVudHMgPSAkLl9kYXRhKCBlbGVtLCBcImV2ZW50c1wiICk7XG5cdFx0XHRpZiAoIGV2ZW50cyAmJiBldmVudHMucmVtb3ZlICkge1xuXHRcdFx0XHQkKCBlbGVtICkudHJpZ2dlckhhbmRsZXIoIFwicmVtb3ZlXCIgKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0b3JpZyggZWxlbXMgKTtcblx0fTtcbn0gKSggJC5jbGVhbkRhdGEgKTtcblxuJC53aWRnZXQgPSBmdW5jdGlvbiggbmFtZSwgYmFzZSwgcHJvdG90eXBlICkge1xuXHR2YXIgZXhpc3RpbmdDb25zdHJ1Y3RvciwgY29uc3RydWN0b3IsIGJhc2VQcm90b3R5cGU7XG5cblx0Ly8gUHJveGllZFByb3RvdHlwZSBhbGxvd3MgdGhlIHByb3ZpZGVkIHByb3RvdHlwZSB0byByZW1haW4gdW5tb2RpZmllZFxuXHQvLyBzbyB0aGF0IGl0IGNhbiBiZSB1c2VkIGFzIGEgbWl4aW4gZm9yIG11bHRpcGxlIHdpZGdldHMgKCM4ODc2KVxuXHR2YXIgcHJveGllZFByb3RvdHlwZSA9IHt9O1xuXG5cdHZhciBuYW1lc3BhY2UgPSBuYW1lLnNwbGl0KCBcIi5cIiApWyAwIF07XG5cdG5hbWUgPSBuYW1lLnNwbGl0KCBcIi5cIiApWyAxIF07XG5cdHZhciBmdWxsTmFtZSA9IG5hbWVzcGFjZSArIFwiLVwiICsgbmFtZTtcblxuXHRpZiAoICFwcm90b3R5cGUgKSB7XG5cdFx0cHJvdG90eXBlID0gYmFzZTtcblx0XHRiYXNlID0gJC5XaWRnZXQ7XG5cdH1cblxuXHRpZiAoIEFycmF5LmlzQXJyYXkoIHByb3RvdHlwZSApICkge1xuXHRcdHByb3RvdHlwZSA9ICQuZXh0ZW5kLmFwcGx5KCBudWxsLCBbIHt9IF0uY29uY2F0KCBwcm90b3R5cGUgKSApO1xuXHR9XG5cblx0Ly8gQ3JlYXRlIHNlbGVjdG9yIGZvciBwbHVnaW5cblx0JC5leHByLnBzZXVkb3NbIGZ1bGxOYW1lLnRvTG93ZXJDYXNlKCkgXSA9IGZ1bmN0aW9uKCBlbGVtICkge1xuXHRcdHJldHVybiAhISQuZGF0YSggZWxlbSwgZnVsbE5hbWUgKTtcblx0fTtcblxuXHQkWyBuYW1lc3BhY2UgXSA9ICRbIG5hbWVzcGFjZSBdIHx8IHt9O1xuXHRleGlzdGluZ0NvbnN0cnVjdG9yID0gJFsgbmFtZXNwYWNlIF1bIG5hbWUgXTtcblx0Y29uc3RydWN0b3IgPSAkWyBuYW1lc3BhY2UgXVsgbmFtZSBdID0gZnVuY3Rpb24oIG9wdGlvbnMsIGVsZW1lbnQgKSB7XG5cblx0XHQvLyBBbGxvdyBpbnN0YW50aWF0aW9uIHdpdGhvdXQgXCJuZXdcIiBrZXl3b3JkXG5cdFx0aWYgKCAhdGhpcy5fY3JlYXRlV2lkZ2V0ICkge1xuXHRcdFx0cmV0dXJuIG5ldyBjb25zdHJ1Y3Rvciggb3B0aW9ucywgZWxlbWVudCApO1xuXHRcdH1cblxuXHRcdC8vIEFsbG93IGluc3RhbnRpYXRpb24gd2l0aG91dCBpbml0aWFsaXppbmcgZm9yIHNpbXBsZSBpbmhlcml0YW5jZVxuXHRcdC8vIG11c3QgdXNlIFwibmV3XCIga2V5d29yZCAodGhlIGNvZGUgYWJvdmUgYWx3YXlzIHBhc3NlcyBhcmdzKVxuXHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCApIHtcblx0XHRcdHRoaXMuX2NyZWF0ZVdpZGdldCggb3B0aW9ucywgZWxlbWVudCApO1xuXHRcdH1cblx0fTtcblxuXHQvLyBFeHRlbmQgd2l0aCB0aGUgZXhpc3RpbmcgY29uc3RydWN0b3IgdG8gY2Fycnkgb3ZlciBhbnkgc3RhdGljIHByb3BlcnRpZXNcblx0JC5leHRlbmQoIGNvbnN0cnVjdG9yLCBleGlzdGluZ0NvbnN0cnVjdG9yLCB7XG5cdFx0dmVyc2lvbjogcHJvdG90eXBlLnZlcnNpb24sXG5cblx0XHQvLyBDb3B5IHRoZSBvYmplY3QgdXNlZCB0byBjcmVhdGUgdGhlIHByb3RvdHlwZSBpbiBjYXNlIHdlIG5lZWQgdG9cblx0XHQvLyByZWRlZmluZSB0aGUgd2lkZ2V0IGxhdGVyXG5cdFx0X3Byb3RvOiAkLmV4dGVuZCgge30sIHByb3RvdHlwZSApLFxuXG5cdFx0Ly8gVHJhY2sgd2lkZ2V0cyB0aGF0IGluaGVyaXQgZnJvbSB0aGlzIHdpZGdldCBpbiBjYXNlIHRoaXMgd2lkZ2V0IGlzXG5cdFx0Ly8gcmVkZWZpbmVkIGFmdGVyIGEgd2lkZ2V0IGluaGVyaXRzIGZyb20gaXRcblx0XHRfY2hpbGRDb25zdHJ1Y3RvcnM6IFtdXG5cdH0gKTtcblxuXHRiYXNlUHJvdG90eXBlID0gbmV3IGJhc2UoKTtcblxuXHQvLyBXZSBuZWVkIHRvIG1ha2UgdGhlIG9wdGlvbnMgaGFzaCBhIHByb3BlcnR5IGRpcmVjdGx5IG9uIHRoZSBuZXcgaW5zdGFuY2Vcblx0Ly8gb3RoZXJ3aXNlIHdlJ2xsIG1vZGlmeSB0aGUgb3B0aW9ucyBoYXNoIG9uIHRoZSBwcm90b3R5cGUgdGhhdCB3ZSdyZVxuXHQvLyBpbmhlcml0aW5nIGZyb21cblx0YmFzZVByb3RvdHlwZS5vcHRpb25zID0gJC53aWRnZXQuZXh0ZW5kKCB7fSwgYmFzZVByb3RvdHlwZS5vcHRpb25zICk7XG5cdCQuZWFjaCggcHJvdG90eXBlLCBmdW5jdGlvbiggcHJvcCwgdmFsdWUgKSB7XG5cdFx0aWYgKCB0eXBlb2YgdmFsdWUgIT09IFwiZnVuY3Rpb25cIiApIHtcblx0XHRcdHByb3hpZWRQcm90b3R5cGVbIHByb3AgXSA9IHZhbHVlO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRwcm94aWVkUHJvdG90eXBlWyBwcm9wIF0gPSAoIGZ1bmN0aW9uKCkge1xuXHRcdFx0ZnVuY3Rpb24gX3N1cGVyKCkge1xuXHRcdFx0XHRyZXR1cm4gYmFzZS5wcm90b3R5cGVbIHByb3AgXS5hcHBseSggdGhpcywgYXJndW1lbnRzICk7XG5cdFx0XHR9XG5cblx0XHRcdGZ1bmN0aW9uIF9zdXBlckFwcGx5KCBhcmdzICkge1xuXHRcdFx0XHRyZXR1cm4gYmFzZS5wcm90b3R5cGVbIHByb3AgXS5hcHBseSggdGhpcywgYXJncyApO1xuXHRcdFx0fVxuXG5cdFx0XHRyZXR1cm4gZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHZhciBfX3N1cGVyID0gdGhpcy5fc3VwZXI7XG5cdFx0XHRcdHZhciBfX3N1cGVyQXBwbHkgPSB0aGlzLl9zdXBlckFwcGx5O1xuXHRcdFx0XHR2YXIgcmV0dXJuVmFsdWU7XG5cblx0XHRcdFx0dGhpcy5fc3VwZXIgPSBfc3VwZXI7XG5cdFx0XHRcdHRoaXMuX3N1cGVyQXBwbHkgPSBfc3VwZXJBcHBseTtcblxuXHRcdFx0XHRyZXR1cm5WYWx1ZSA9IHZhbHVlLmFwcGx5KCB0aGlzLCBhcmd1bWVudHMgKTtcblxuXHRcdFx0XHR0aGlzLl9zdXBlciA9IF9fc3VwZXI7XG5cdFx0XHRcdHRoaXMuX3N1cGVyQXBwbHkgPSBfX3N1cGVyQXBwbHk7XG5cblx0XHRcdFx0cmV0dXJuIHJldHVyblZhbHVlO1xuXHRcdFx0fTtcblx0XHR9ICkoKTtcblx0fSApO1xuXHRjb25zdHJ1Y3Rvci5wcm90b3R5cGUgPSAkLndpZGdldC5leHRlbmQoIGJhc2VQcm90b3R5cGUsIHtcblxuXHRcdC8vIFRPRE86IHJlbW92ZSBzdXBwb3J0IGZvciB3aWRnZXRFdmVudFByZWZpeFxuXHRcdC8vIGFsd2F5cyB1c2UgdGhlIG5hbWUgKyBhIGNvbG9uIGFzIHRoZSBwcmVmaXgsIGUuZy4sIGRyYWdnYWJsZTpzdGFydFxuXHRcdC8vIGRvbid0IHByZWZpeCBmb3Igd2lkZ2V0cyB0aGF0IGFyZW4ndCBET00tYmFzZWRcblx0XHR3aWRnZXRFdmVudFByZWZpeDogZXhpc3RpbmdDb25zdHJ1Y3RvciA/ICggYmFzZVByb3RvdHlwZS53aWRnZXRFdmVudFByZWZpeCB8fCBuYW1lICkgOiBuYW1lXG5cdH0sIHByb3hpZWRQcm90b3R5cGUsIHtcblx0XHRjb25zdHJ1Y3RvcjogY29uc3RydWN0b3IsXG5cdFx0bmFtZXNwYWNlOiBuYW1lc3BhY2UsXG5cdFx0d2lkZ2V0TmFtZTogbmFtZSxcblx0XHR3aWRnZXRGdWxsTmFtZTogZnVsbE5hbWVcblx0fSApO1xuXG5cdC8vIElmIHRoaXMgd2lkZ2V0IGlzIGJlaW5nIHJlZGVmaW5lZCB0aGVuIHdlIG5lZWQgdG8gZmluZCBhbGwgd2lkZ2V0cyB0aGF0XG5cdC8vIGFyZSBpbmhlcml0aW5nIGZyb20gaXQgYW5kIHJlZGVmaW5lIGFsbCBvZiB0aGVtIHNvIHRoYXQgdGhleSBpbmhlcml0IGZyb21cblx0Ly8gdGhlIG5ldyB2ZXJzaW9uIG9mIHRoaXMgd2lkZ2V0LiBXZSdyZSBlc3NlbnRpYWxseSB0cnlpbmcgdG8gcmVwbGFjZSBvbmVcblx0Ly8gbGV2ZWwgaW4gdGhlIHByb3RvdHlwZSBjaGFpbi5cblx0aWYgKCBleGlzdGluZ0NvbnN0cnVjdG9yICkge1xuXHRcdCQuZWFjaCggZXhpc3RpbmdDb25zdHJ1Y3Rvci5fY2hpbGRDb25zdHJ1Y3RvcnMsIGZ1bmN0aW9uKCBpLCBjaGlsZCApIHtcblx0XHRcdHZhciBjaGlsZFByb3RvdHlwZSA9IGNoaWxkLnByb3RvdHlwZTtcblxuXHRcdFx0Ly8gUmVkZWZpbmUgdGhlIGNoaWxkIHdpZGdldCB1c2luZyB0aGUgc2FtZSBwcm90b3R5cGUgdGhhdCB3YXNcblx0XHRcdC8vIG9yaWdpbmFsbHkgdXNlZCwgYnV0IGluaGVyaXQgZnJvbSB0aGUgbmV3IHZlcnNpb24gb2YgdGhlIGJhc2Vcblx0XHRcdCQud2lkZ2V0KCBjaGlsZFByb3RvdHlwZS5uYW1lc3BhY2UgKyBcIi5cIiArIGNoaWxkUHJvdG90eXBlLndpZGdldE5hbWUsIGNvbnN0cnVjdG9yLFxuXHRcdFx0XHRjaGlsZC5fcHJvdG8gKTtcblx0XHR9ICk7XG5cblx0XHQvLyBSZW1vdmUgdGhlIGxpc3Qgb2YgZXhpc3RpbmcgY2hpbGQgY29uc3RydWN0b3JzIGZyb20gdGhlIG9sZCBjb25zdHJ1Y3RvclxuXHRcdC8vIHNvIHRoZSBvbGQgY2hpbGQgY29uc3RydWN0b3JzIGNhbiBiZSBnYXJiYWdlIGNvbGxlY3RlZFxuXHRcdGRlbGV0ZSBleGlzdGluZ0NvbnN0cnVjdG9yLl9jaGlsZENvbnN0cnVjdG9ycztcblx0fSBlbHNlIHtcblx0XHRiYXNlLl9jaGlsZENvbnN0cnVjdG9ycy5wdXNoKCBjb25zdHJ1Y3RvciApO1xuXHR9XG5cblx0JC53aWRnZXQuYnJpZGdlKCBuYW1lLCBjb25zdHJ1Y3RvciApO1xuXG5cdHJldHVybiBjb25zdHJ1Y3Rvcjtcbn07XG5cbiQud2lkZ2V0LmV4dGVuZCA9IGZ1bmN0aW9uKCB0YXJnZXQgKSB7XG5cdHZhciBpbnB1dCA9IHdpZGdldFNsaWNlLmNhbGwoIGFyZ3VtZW50cywgMSApO1xuXHR2YXIgaW5wdXRJbmRleCA9IDA7XG5cdHZhciBpbnB1dExlbmd0aCA9IGlucHV0Lmxlbmd0aDtcblx0dmFyIGtleTtcblx0dmFyIHZhbHVlO1xuXG5cdGZvciAoIDsgaW5wdXRJbmRleCA8IGlucHV0TGVuZ3RoOyBpbnB1dEluZGV4KysgKSB7XG5cdFx0Zm9yICgga2V5IGluIGlucHV0WyBpbnB1dEluZGV4IF0gKSB7XG5cdFx0XHR2YWx1ZSA9IGlucHV0WyBpbnB1dEluZGV4IF1bIGtleSBdO1xuXHRcdFx0aWYgKCB3aWRnZXRIYXNPd25Qcm9wZXJ0eS5jYWxsKCBpbnB1dFsgaW5wdXRJbmRleCBdLCBrZXkgKSAmJiB2YWx1ZSAhPT0gdW5kZWZpbmVkICkge1xuXG5cdFx0XHRcdC8vIENsb25lIG9iamVjdHNcblx0XHRcdFx0aWYgKCAkLmlzUGxhaW5PYmplY3QoIHZhbHVlICkgKSB7XG5cdFx0XHRcdFx0dGFyZ2V0WyBrZXkgXSA9ICQuaXNQbGFpbk9iamVjdCggdGFyZ2V0WyBrZXkgXSApID9cblx0XHRcdFx0XHRcdCQud2lkZ2V0LmV4dGVuZCgge30sIHRhcmdldFsga2V5IF0sIHZhbHVlICkgOlxuXG5cdFx0XHRcdFx0XHQvLyBEb24ndCBleHRlbmQgc3RyaW5ncywgYXJyYXlzLCBldGMuIHdpdGggb2JqZWN0c1xuXHRcdFx0XHRcdFx0JC53aWRnZXQuZXh0ZW5kKCB7fSwgdmFsdWUgKTtcblxuXHRcdFx0XHQvLyBDb3B5IGV2ZXJ5dGhpbmcgZWxzZSBieSByZWZlcmVuY2Vcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR0YXJnZXRbIGtleSBdID0gdmFsdWU7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdH1cblx0cmV0dXJuIHRhcmdldDtcbn07XG5cbiQud2lkZ2V0LmJyaWRnZSA9IGZ1bmN0aW9uKCBuYW1lLCBvYmplY3QgKSB7XG5cdHZhciBmdWxsTmFtZSA9IG9iamVjdC5wcm90b3R5cGUud2lkZ2V0RnVsbE5hbWUgfHwgbmFtZTtcblx0JC5mblsgbmFtZSBdID0gZnVuY3Rpb24oIG9wdGlvbnMgKSB7XG5cdFx0dmFyIGlzTWV0aG9kQ2FsbCA9IHR5cGVvZiBvcHRpb25zID09PSBcInN0cmluZ1wiO1xuXHRcdHZhciBhcmdzID0gd2lkZ2V0U2xpY2UuY2FsbCggYXJndW1lbnRzLCAxICk7XG5cdFx0dmFyIHJldHVyblZhbHVlID0gdGhpcztcblxuXHRcdGlmICggaXNNZXRob2RDYWxsICkge1xuXG5cdFx0XHQvLyBJZiB0aGlzIGlzIGFuIGVtcHR5IGNvbGxlY3Rpb24sIHdlIG5lZWQgdG8gaGF2ZSB0aGUgaW5zdGFuY2UgbWV0aG9kXG5cdFx0XHQvLyByZXR1cm4gdW5kZWZpbmVkIGluc3RlYWQgb2YgdGhlIGpRdWVyeSBpbnN0YW5jZVxuXHRcdFx0aWYgKCAhdGhpcy5sZW5ndGggJiYgb3B0aW9ucyA9PT0gXCJpbnN0YW5jZVwiICkge1xuXHRcdFx0XHRyZXR1cm5WYWx1ZSA9IHVuZGVmaW5lZDtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRoaXMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdFx0dmFyIG1ldGhvZFZhbHVlO1xuXHRcdFx0XHRcdHZhciBpbnN0YW5jZSA9ICQuZGF0YSggdGhpcywgZnVsbE5hbWUgKTtcblxuXHRcdFx0XHRcdGlmICggb3B0aW9ucyA9PT0gXCJpbnN0YW5jZVwiICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuVmFsdWUgPSBpbnN0YW5jZTtcblx0XHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRpZiAoICFpbnN0YW5jZSApIHtcblx0XHRcdFx0XHRcdHJldHVybiAkLmVycm9yKCBcImNhbm5vdCBjYWxsIG1ldGhvZHMgb24gXCIgKyBuYW1lICtcblx0XHRcdFx0XHRcdFx0XCIgcHJpb3IgdG8gaW5pdGlhbGl6YXRpb247IFwiICtcblx0XHRcdFx0XHRcdFx0XCJhdHRlbXB0ZWQgdG8gY2FsbCBtZXRob2QgJ1wiICsgb3B0aW9ucyArIFwiJ1wiICk7XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0aWYgKCB0eXBlb2YgaW5zdGFuY2VbIG9wdGlvbnMgXSAhPT0gXCJmdW5jdGlvblwiIHx8XG5cdFx0XHRcdFx0XHRvcHRpb25zLmNoYXJBdCggMCApID09PSBcIl9cIiApIHtcblx0XHRcdFx0XHRcdHJldHVybiAkLmVycm9yKCBcIm5vIHN1Y2ggbWV0aG9kICdcIiArIG9wdGlvbnMgKyBcIicgZm9yIFwiICsgbmFtZSArXG5cdFx0XHRcdFx0XHRcdFwiIHdpZGdldCBpbnN0YW5jZVwiICk7XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0bWV0aG9kVmFsdWUgPSBpbnN0YW5jZVsgb3B0aW9ucyBdLmFwcGx5KCBpbnN0YW5jZSwgYXJncyApO1xuXG5cdFx0XHRcdFx0aWYgKCBtZXRob2RWYWx1ZSAhPT0gaW5zdGFuY2UgJiYgbWV0aG9kVmFsdWUgIT09IHVuZGVmaW5lZCApIHtcblx0XHRcdFx0XHRcdHJldHVyblZhbHVlID0gbWV0aG9kVmFsdWUgJiYgbWV0aG9kVmFsdWUuanF1ZXJ5ID9cblx0XHRcdFx0XHRcdFx0cmV0dXJuVmFsdWUucHVzaFN0YWNrKCBtZXRob2RWYWx1ZS5nZXQoKSApIDpcblx0XHRcdFx0XHRcdFx0bWV0aG9kVmFsdWU7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9ICk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIHtcblxuXHRcdFx0Ly8gQWxsb3cgbXVsdGlwbGUgaGFzaGVzIHRvIGJlIHBhc3NlZCBvbiBpbml0XG5cdFx0XHRpZiAoIGFyZ3MubGVuZ3RoICkge1xuXHRcdFx0XHRvcHRpb25zID0gJC53aWRnZXQuZXh0ZW5kLmFwcGx5KCBudWxsLCBbIG9wdGlvbnMgXS5jb25jYXQoIGFyZ3MgKSApO1xuXHRcdFx0fVxuXG5cdFx0XHR0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR2YXIgaW5zdGFuY2UgPSAkLmRhdGEoIHRoaXMsIGZ1bGxOYW1lICk7XG5cdFx0XHRcdGlmICggaW5zdGFuY2UgKSB7XG5cdFx0XHRcdFx0aW5zdGFuY2Uub3B0aW9uKCBvcHRpb25zIHx8IHt9ICk7XG5cdFx0XHRcdFx0aWYgKCBpbnN0YW5jZS5faW5pdCApIHtcblx0XHRcdFx0XHRcdGluc3RhbmNlLl9pbml0KCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdCQuZGF0YSggdGhpcywgZnVsbE5hbWUsIG5ldyBvYmplY3QoIG9wdGlvbnMsIHRoaXMgKSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHJldHVyblZhbHVlO1xuXHR9O1xufTtcblxuJC5XaWRnZXQgPSBmdW5jdGlvbiggLyogb3B0aW9ucywgZWxlbWVudCAqLyApIHt9O1xuJC5XaWRnZXQuX2NoaWxkQ29uc3RydWN0b3JzID0gW107XG5cbiQuV2lkZ2V0LnByb3RvdHlwZSA9IHtcblx0d2lkZ2V0TmFtZTogXCJ3aWRnZXRcIixcblx0d2lkZ2V0RXZlbnRQcmVmaXg6IFwiXCIsXG5cdGRlZmF1bHRFbGVtZW50OiBcIjxkaXY+XCIsXG5cblx0b3B0aW9uczoge1xuXHRcdGNsYXNzZXM6IHt9LFxuXHRcdGRpc2FibGVkOiBmYWxzZSxcblxuXHRcdC8vIENhbGxiYWNrc1xuXHRcdGNyZWF0ZTogbnVsbFxuXHR9LFxuXG5cdF9jcmVhdGVXaWRnZXQ6IGZ1bmN0aW9uKCBvcHRpb25zLCBlbGVtZW50ICkge1xuXHRcdGVsZW1lbnQgPSAkKCBlbGVtZW50IHx8IHRoaXMuZGVmYXVsdEVsZW1lbnQgfHwgdGhpcyApWyAwIF07XG5cdFx0dGhpcy5lbGVtZW50ID0gJCggZWxlbWVudCApO1xuXHRcdHRoaXMudXVpZCA9IHdpZGdldFV1aWQrKztcblx0XHR0aGlzLmV2ZW50TmFtZXNwYWNlID0gXCIuXCIgKyB0aGlzLndpZGdldE5hbWUgKyB0aGlzLnV1aWQ7XG5cblx0XHR0aGlzLmJpbmRpbmdzID0gJCgpO1xuXHRcdHRoaXMuaG92ZXJhYmxlID0gJCgpO1xuXHRcdHRoaXMuZm9jdXNhYmxlID0gJCgpO1xuXHRcdHRoaXMuY2xhc3Nlc0VsZW1lbnRMb29rdXAgPSB7fTtcblxuXHRcdGlmICggZWxlbWVudCAhPT0gdGhpcyApIHtcblx0XHRcdCQuZGF0YSggZWxlbWVudCwgdGhpcy53aWRnZXRGdWxsTmFtZSwgdGhpcyApO1xuXHRcdFx0dGhpcy5fb24oIHRydWUsIHRoaXMuZWxlbWVudCwge1xuXHRcdFx0XHRyZW1vdmU6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0XHRpZiAoIGV2ZW50LnRhcmdldCA9PT0gZWxlbWVudCApIHtcblx0XHRcdFx0XHRcdHRoaXMuZGVzdHJveSgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdFx0dGhpcy5kb2N1bWVudCA9ICQoIGVsZW1lbnQuc3R5bGUgP1xuXG5cdFx0XHRcdC8vIEVsZW1lbnQgd2l0aGluIHRoZSBkb2N1bWVudFxuXHRcdFx0XHRlbGVtZW50Lm93bmVyRG9jdW1lbnQgOlxuXG5cdFx0XHRcdC8vIEVsZW1lbnQgaXMgd2luZG93IG9yIGRvY3VtZW50XG5cdFx0XHRcdGVsZW1lbnQuZG9jdW1lbnQgfHwgZWxlbWVudCApO1xuXHRcdFx0dGhpcy53aW5kb3cgPSAkKCB0aGlzLmRvY3VtZW50WyAwIF0uZGVmYXVsdFZpZXcgfHwgdGhpcy5kb2N1bWVudFsgMCBdLnBhcmVudFdpbmRvdyApO1xuXHRcdH1cblxuXHRcdHRoaXMub3B0aW9ucyA9ICQud2lkZ2V0LmV4dGVuZCgge30sXG5cdFx0XHR0aGlzLm9wdGlvbnMsXG5cdFx0XHR0aGlzLl9nZXRDcmVhdGVPcHRpb25zKCksXG5cdFx0XHRvcHRpb25zICk7XG5cblx0XHR0aGlzLl9jcmVhdGUoKTtcblxuXHRcdGlmICggdGhpcy5vcHRpb25zLmRpc2FibGVkICkge1xuXHRcdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApO1xuXHRcdH1cblxuXHRcdHRoaXMuX3RyaWdnZXIoIFwiY3JlYXRlXCIsIG51bGwsIHRoaXMuX2dldENyZWF0ZUV2ZW50RGF0YSgpICk7XG5cdFx0dGhpcy5faW5pdCgpO1xuXHR9LFxuXG5cdF9nZXRDcmVhdGVPcHRpb25zOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4ge307XG5cdH0sXG5cblx0X2dldENyZWF0ZUV2ZW50RGF0YTogJC5ub29wLFxuXG5cdF9jcmVhdGU6ICQubm9vcCxcblxuXHRfaW5pdDogJC5ub29wLFxuXG5cdGRlc3Ryb3k6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciB0aGF0ID0gdGhpcztcblxuXHRcdHRoaXMuX2Rlc3Ryb3koKTtcblx0XHQkLmVhY2goIHRoaXMuY2xhc3Nlc0VsZW1lbnRMb29rdXAsIGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdFx0dGhhdC5fcmVtb3ZlQ2xhc3MoIHZhbHVlLCBrZXkgKTtcblx0XHR9ICk7XG5cblx0XHQvLyBXZSBjYW4gcHJvYmFibHkgcmVtb3ZlIHRoZSB1bmJpbmQgY2FsbHMgaW4gMi4wXG5cdFx0Ly8gYWxsIGV2ZW50IGJpbmRpbmdzIHNob3VsZCBnbyB0aHJvdWdoIHRoaXMuX29uKClcblx0XHR0aGlzLmVsZW1lbnRcblx0XHRcdC5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKVxuXHRcdFx0LnJlbW92ZURhdGEoIHRoaXMud2lkZ2V0RnVsbE5hbWUgKTtcblx0XHR0aGlzLndpZGdldCgpXG5cdFx0XHQub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlIClcblx0XHRcdC5yZW1vdmVBdHRyKCBcImFyaWEtZGlzYWJsZWRcIiApO1xuXG5cdFx0Ly8gQ2xlYW4gdXAgZXZlbnRzIGFuZCBzdGF0ZXNcblx0XHR0aGlzLmJpbmRpbmdzLm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApO1xuXHR9LFxuXG5cdF9kZXN0cm95OiAkLm5vb3AsXG5cblx0d2lkZ2V0OiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5lbGVtZW50O1xuXHR9LFxuXG5cdG9wdGlvbjogZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0dmFyIG9wdGlvbnMgPSBrZXk7XG5cdFx0dmFyIHBhcnRzO1xuXHRcdHZhciBjdXJPcHRpb247XG5cdFx0dmFyIGk7XG5cblx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggPT09IDAgKSB7XG5cblx0XHRcdC8vIERvbid0IHJldHVybiBhIHJlZmVyZW5jZSB0byB0aGUgaW50ZXJuYWwgaGFzaFxuXHRcdFx0cmV0dXJuICQud2lkZ2V0LmV4dGVuZCgge30sIHRoaXMub3B0aW9ucyApO1xuXHRcdH1cblxuXHRcdGlmICggdHlwZW9mIGtleSA9PT0gXCJzdHJpbmdcIiApIHtcblxuXHRcdFx0Ly8gSGFuZGxlIG5lc3RlZCBrZXlzLCBlLmcuLCBcImZvby5iYXJcIiA9PiB7IGZvbzogeyBiYXI6IF9fXyB9IH1cblx0XHRcdG9wdGlvbnMgPSB7fTtcblx0XHRcdHBhcnRzID0ga2V5LnNwbGl0KCBcIi5cIiApO1xuXHRcdFx0a2V5ID0gcGFydHMuc2hpZnQoKTtcblx0XHRcdGlmICggcGFydHMubGVuZ3RoICkge1xuXHRcdFx0XHRjdXJPcHRpb24gPSBvcHRpb25zWyBrZXkgXSA9ICQud2lkZ2V0LmV4dGVuZCgge30sIHRoaXMub3B0aW9uc1sga2V5IF0gKTtcblx0XHRcdFx0Zm9yICggaSA9IDA7IGkgPCBwYXJ0cy5sZW5ndGggLSAxOyBpKysgKSB7XG5cdFx0XHRcdFx0Y3VyT3B0aW9uWyBwYXJ0c1sgaSBdIF0gPSBjdXJPcHRpb25bIHBhcnRzWyBpIF0gXSB8fCB7fTtcblx0XHRcdFx0XHRjdXJPcHRpb24gPSBjdXJPcHRpb25bIHBhcnRzWyBpIF0gXTtcblx0XHRcdFx0fVxuXHRcdFx0XHRrZXkgPSBwYXJ0cy5wb3AoKTtcblx0XHRcdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoID09PSAxICkge1xuXHRcdFx0XHRcdHJldHVybiBjdXJPcHRpb25bIGtleSBdID09PSB1bmRlZmluZWQgPyBudWxsIDogY3VyT3B0aW9uWyBrZXkgXTtcblx0XHRcdFx0fVxuXHRcdFx0XHRjdXJPcHRpb25bIGtleSBdID0gdmFsdWU7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggPT09IDEgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIHRoaXMub3B0aW9uc1sga2V5IF0gPT09IHVuZGVmaW5lZCA/IG51bGwgOiB0aGlzLm9wdGlvbnNbIGtleSBdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdG9wdGlvbnNbIGtleSBdID0gdmFsdWU7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0dGhpcy5fc2V0T3B0aW9ucyggb3B0aW9ucyApO1xuXG5cdFx0cmV0dXJuIHRoaXM7XG5cdH0sXG5cblx0X3NldE9wdGlvbnM6IGZ1bmN0aW9uKCBvcHRpb25zICkge1xuXHRcdHZhciBrZXk7XG5cblx0XHRmb3IgKCBrZXkgaW4gb3B0aW9ucyApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbigga2V5LCBvcHRpb25zWyBrZXkgXSApO1xuXHRcdH1cblxuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9zZXRPcHRpb246IGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdGlmICgga2V5ID09PSBcImNsYXNzZXNcIiApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbkNsYXNzZXMoIHZhbHVlICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5vcHRpb25zWyBrZXkgXSA9IHZhbHVlO1xuXG5cdFx0aWYgKCBrZXkgPT09IFwiZGlzYWJsZWRcIiApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCB2YWx1ZSApO1xuXHRcdH1cblxuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9zZXRPcHRpb25DbGFzc2VzOiBmdW5jdGlvbiggdmFsdWUgKSB7XG5cdFx0dmFyIGNsYXNzS2V5LCBlbGVtZW50cywgY3VycmVudEVsZW1lbnRzO1xuXG5cdFx0Zm9yICggY2xhc3NLZXkgaW4gdmFsdWUgKSB7XG5cdFx0XHRjdXJyZW50RWxlbWVudHMgPSB0aGlzLmNsYXNzZXNFbGVtZW50TG9va3VwWyBjbGFzc0tleSBdO1xuXHRcdFx0aWYgKCB2YWx1ZVsgY2xhc3NLZXkgXSA9PT0gdGhpcy5vcHRpb25zLmNsYXNzZXNbIGNsYXNzS2V5IF0gfHxcblx0XHRcdFx0XHQhY3VycmVudEVsZW1lbnRzIHx8XG5cdFx0XHRcdFx0IWN1cnJlbnRFbGVtZW50cy5sZW5ndGggKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBXZSBhcmUgZG9pbmcgdGhpcyB0byBjcmVhdGUgYSBuZXcgalF1ZXJ5IG9iamVjdCBiZWNhdXNlIHRoZSBfcmVtb3ZlQ2xhc3MoKSBjYWxsXG5cdFx0XHQvLyBvbiB0aGUgbmV4dCBsaW5lIGlzIGdvaW5nIHRvIGRlc3Ryb3kgdGhlIHJlZmVyZW5jZSB0byB0aGUgY3VycmVudCBlbGVtZW50cyBiZWluZ1xuXHRcdFx0Ly8gdHJhY2tlZC4gV2UgbmVlZCB0byBzYXZlIGEgY29weSBvZiB0aGlzIGNvbGxlY3Rpb24gc28gdGhhdCB3ZSBjYW4gYWRkIHRoZSBuZXcgY2xhc3Nlc1xuXHRcdFx0Ly8gYmVsb3cuXG5cdFx0XHRlbGVtZW50cyA9ICQoIGN1cnJlbnRFbGVtZW50cy5nZXQoKSApO1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIGN1cnJlbnRFbGVtZW50cywgY2xhc3NLZXkgKTtcblxuXHRcdFx0Ly8gV2UgZG9uJ3QgdXNlIF9hZGRDbGFzcygpIGhlcmUsIGJlY2F1c2UgdGhhdCB1c2VzIHRoaXMub3B0aW9ucy5jbGFzc2VzXG5cdFx0XHQvLyBmb3IgZ2VuZXJhdGluZyB0aGUgc3RyaW5nIG9mIGNsYXNzZXMuIFdlIHdhbnQgdG8gdXNlIHRoZSB2YWx1ZSBwYXNzZWQgaW4gZnJvbVxuXHRcdFx0Ly8gX3NldE9wdGlvbigpLCB0aGlzIGlzIHRoZSBuZXcgdmFsdWUgb2YgdGhlIGNsYXNzZXMgb3B0aW9uIHdoaWNoIHdhcyBwYXNzZWQgdG9cblx0XHRcdC8vIF9zZXRPcHRpb24oKS4gV2UgcGFzcyB0aGlzIHZhbHVlIGRpcmVjdGx5IHRvIF9jbGFzc2VzKCkuXG5cdFx0XHRlbGVtZW50cy5hZGRDbGFzcyggdGhpcy5fY2xhc3Nlcygge1xuXHRcdFx0XHRlbGVtZW50OiBlbGVtZW50cyxcblx0XHRcdFx0a2V5czogY2xhc3NLZXksXG5cdFx0XHRcdGNsYXNzZXM6IHZhbHVlLFxuXHRcdFx0XHRhZGQ6IHRydWVcblx0XHRcdH0gKSApO1xuXHRcdH1cblx0fSxcblxuXHRfc2V0T3B0aW9uRGlzYWJsZWQ6IGZ1bmN0aW9uKCB2YWx1ZSApIHtcblx0XHR0aGlzLl90b2dnbGVDbGFzcyggdGhpcy53aWRnZXQoKSwgdGhpcy53aWRnZXRGdWxsTmFtZSArIFwiLWRpc2FibGVkXCIsIG51bGwsICEhdmFsdWUgKTtcblxuXHRcdC8vIElmIHRoZSB3aWRnZXQgaXMgYmVjb21pbmcgZGlzYWJsZWQsIHRoZW4gbm90aGluZyBpcyBpbnRlcmFjdGl2ZVxuXHRcdGlmICggdmFsdWUgKSB7XG5cdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggdGhpcy5ob3ZlcmFibGUsIG51bGwsIFwidWktc3RhdGUtaG92ZXJcIiApO1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIHRoaXMuZm9jdXNhYmxlLCBudWxsLCBcInVpLXN0YXRlLWZvY3VzXCIgKTtcblx0XHR9XG5cdH0sXG5cblx0ZW5hYmxlOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2V0T3B0aW9ucyggeyBkaXNhYmxlZDogZmFsc2UgfSApO1xuXHR9LFxuXG5cdGRpc2FibGU6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLl9zZXRPcHRpb25zKCB7IGRpc2FibGVkOiB0cnVlIH0gKTtcblx0fSxcblxuXHRfY2xhc3NlczogZnVuY3Rpb24oIG9wdGlvbnMgKSB7XG5cdFx0dmFyIGZ1bGwgPSBbXTtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cblx0XHRvcHRpb25zID0gJC5leHRlbmQoIHtcblx0XHRcdGVsZW1lbnQ6IHRoaXMuZWxlbWVudCxcblx0XHRcdGNsYXNzZXM6IHRoaXMub3B0aW9ucy5jbGFzc2VzIHx8IHt9XG5cdFx0fSwgb3B0aW9ucyApO1xuXG5cdFx0ZnVuY3Rpb24gYmluZFJlbW92ZUV2ZW50KCkge1xuXHRcdFx0b3B0aW9ucy5lbGVtZW50LmVhY2goIGZ1bmN0aW9uKCBfLCBlbGVtZW50ICkge1xuXHRcdFx0XHR2YXIgaXNUcmFja2VkID0gJC5tYXAoIHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXAsIGZ1bmN0aW9uKCBlbGVtZW50cyApIHtcblx0XHRcdFx0XHRyZXR1cm4gZWxlbWVudHM7XG5cdFx0XHRcdH0gKVxuXHRcdFx0XHRcdC5zb21lKCBmdW5jdGlvbiggZWxlbWVudHMgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZWxlbWVudHMuaXMoIGVsZW1lbnQgKTtcblx0XHRcdFx0XHR9ICk7XG5cblx0XHRcdFx0aWYgKCAhaXNUcmFja2VkICkge1xuXHRcdFx0XHRcdHRoYXQuX29uKCAkKCBlbGVtZW50ICksIHtcblx0XHRcdFx0XHRcdHJlbW92ZTogXCJfdW50cmFja0NsYXNzZXNFbGVtZW50XCJcblx0XHRcdFx0XHR9ICk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHR9XG5cblx0XHRmdW5jdGlvbiBwcm9jZXNzQ2xhc3NTdHJpbmcoIGNsYXNzZXMsIGNoZWNrT3B0aW9uICkge1xuXHRcdFx0dmFyIGN1cnJlbnQsIGk7XG5cdFx0XHRmb3IgKCBpID0gMDsgaSA8IGNsYXNzZXMubGVuZ3RoOyBpKysgKSB7XG5cdFx0XHRcdGN1cnJlbnQgPSB0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwWyBjbGFzc2VzWyBpIF0gXSB8fCAkKCk7XG5cdFx0XHRcdGlmICggb3B0aW9ucy5hZGQgKSB7XG5cdFx0XHRcdFx0YmluZFJlbW92ZUV2ZW50KCk7XG5cdFx0XHRcdFx0Y3VycmVudCA9ICQoICQudW5pcXVlU29ydCggY3VycmVudC5nZXQoKS5jb25jYXQoIG9wdGlvbnMuZWxlbWVudC5nZXQoKSApICkgKTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRjdXJyZW50ID0gJCggY3VycmVudC5ub3QoIG9wdGlvbnMuZWxlbWVudCApLmdldCgpICk7XG5cdFx0XHRcdH1cblx0XHRcdFx0dGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cFsgY2xhc3Nlc1sgaSBdIF0gPSBjdXJyZW50O1xuXHRcdFx0XHRmdWxsLnB1c2goIGNsYXNzZXNbIGkgXSApO1xuXHRcdFx0XHRpZiAoIGNoZWNrT3B0aW9uICYmIG9wdGlvbnMuY2xhc3Nlc1sgY2xhc3Nlc1sgaSBdIF0gKSB7XG5cdFx0XHRcdFx0ZnVsbC5wdXNoKCBvcHRpb25zLmNsYXNzZXNbIGNsYXNzZXNbIGkgXSBdICk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cblx0XHRpZiAoIG9wdGlvbnMua2V5cyApIHtcblx0XHRcdHByb2Nlc3NDbGFzc1N0cmluZyggb3B0aW9ucy5rZXlzLm1hdGNoKCAvXFxTKy9nICkgfHwgW10sIHRydWUgKTtcblx0XHR9XG5cdFx0aWYgKCBvcHRpb25zLmV4dHJhICkge1xuXHRcdFx0cHJvY2Vzc0NsYXNzU3RyaW5nKCBvcHRpb25zLmV4dHJhLm1hdGNoKCAvXFxTKy9nICkgfHwgW10gKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gZnVsbC5qb2luKCBcIiBcIiApO1xuXHR9LFxuXG5cdF91bnRyYWNrQ2xhc3Nlc0VsZW1lbnQ6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cdFx0JC5lYWNoKCB0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwLCBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRcdGlmICggJC5pbkFycmF5KCBldmVudC50YXJnZXQsIHZhbHVlICkgIT09IC0xICkge1xuXHRcdFx0XHR0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwWyBrZXkgXSA9ICQoIHZhbHVlLm5vdCggZXZlbnQudGFyZ2V0ICkuZ2V0KCkgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cblx0XHR0aGlzLl9vZmYoICQoIGV2ZW50LnRhcmdldCApICk7XG5cdH0sXG5cblx0X3JlbW92ZUNsYXNzOiBmdW5jdGlvbiggZWxlbWVudCwga2V5cywgZXh0cmEgKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3RvZ2dsZUNsYXNzKCBlbGVtZW50LCBrZXlzLCBleHRyYSwgZmFsc2UgKTtcblx0fSxcblxuXHRfYWRkQ2xhc3M6IGZ1bmN0aW9uKCBlbGVtZW50LCBrZXlzLCBleHRyYSApIHtcblx0XHRyZXR1cm4gdGhpcy5fdG9nZ2xlQ2xhc3MoIGVsZW1lbnQsIGtleXMsIGV4dHJhLCB0cnVlICk7XG5cdH0sXG5cblx0X3RvZ2dsZUNsYXNzOiBmdW5jdGlvbiggZWxlbWVudCwga2V5cywgZXh0cmEsIGFkZCApIHtcblx0XHRhZGQgPSAoIHR5cGVvZiBhZGQgPT09IFwiYm9vbGVhblwiICkgPyBhZGQgOiBleHRyYTtcblx0XHR2YXIgc2hpZnQgPSAoIHR5cGVvZiBlbGVtZW50ID09PSBcInN0cmluZ1wiIHx8IGVsZW1lbnQgPT09IG51bGwgKSxcblx0XHRcdG9wdGlvbnMgPSB7XG5cdFx0XHRcdGV4dHJhOiBzaGlmdCA/IGtleXMgOiBleHRyYSxcblx0XHRcdFx0a2V5czogc2hpZnQgPyBlbGVtZW50IDoga2V5cyxcblx0XHRcdFx0ZWxlbWVudDogc2hpZnQgPyB0aGlzLmVsZW1lbnQgOiBlbGVtZW50LFxuXHRcdFx0XHRhZGQ6IGFkZFxuXHRcdFx0fTtcblx0XHRvcHRpb25zLmVsZW1lbnQudG9nZ2xlQ2xhc3MoIHRoaXMuX2NsYXNzZXMoIG9wdGlvbnMgKSwgYWRkICk7XG5cdFx0cmV0dXJuIHRoaXM7XG5cdH0sXG5cblx0X29uOiBmdW5jdGlvbiggc3VwcHJlc3NEaXNhYmxlZENoZWNrLCBlbGVtZW50LCBoYW5kbGVycyApIHtcblx0XHR2YXIgZGVsZWdhdGVFbGVtZW50O1xuXHRcdHZhciBpbnN0YW5jZSA9IHRoaXM7XG5cblx0XHQvLyBObyBzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgZmxhZywgc2h1ZmZsZSBhcmd1bWVudHNcblx0XHRpZiAoIHR5cGVvZiBzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgIT09IFwiYm9vbGVhblwiICkge1xuXHRcdFx0aGFuZGxlcnMgPSBlbGVtZW50O1xuXHRcdFx0ZWxlbWVudCA9IHN1cHByZXNzRGlzYWJsZWRDaGVjaztcblx0XHRcdHN1cHByZXNzRGlzYWJsZWRDaGVjayA9IGZhbHNlO1xuXHRcdH1cblxuXHRcdC8vIE5vIGVsZW1lbnQgYXJndW1lbnQsIHNodWZmbGUgYW5kIHVzZSB0aGlzLmVsZW1lbnRcblx0XHRpZiAoICFoYW5kbGVycyApIHtcblx0XHRcdGhhbmRsZXJzID0gZWxlbWVudDtcblx0XHRcdGVsZW1lbnQgPSB0aGlzLmVsZW1lbnQ7XG5cdFx0XHRkZWxlZ2F0ZUVsZW1lbnQgPSB0aGlzLndpZGdldCgpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRlbGVtZW50ID0gZGVsZWdhdGVFbGVtZW50ID0gJCggZWxlbWVudCApO1xuXHRcdFx0dGhpcy5iaW5kaW5ncyA9IHRoaXMuYmluZGluZ3MuYWRkKCBlbGVtZW50ICk7XG5cdFx0fVxuXG5cdFx0JC5lYWNoKCBoYW5kbGVycywgZnVuY3Rpb24oIGV2ZW50LCBoYW5kbGVyICkge1xuXHRcdFx0ZnVuY3Rpb24gaGFuZGxlclByb3h5KCkge1xuXG5cdFx0XHRcdC8vIEFsbG93IHdpZGdldHMgdG8gY3VzdG9taXplIHRoZSBkaXNhYmxlZCBoYW5kbGluZ1xuXHRcdFx0XHQvLyAtIGRpc2FibGVkIGFzIGFuIGFycmF5IGluc3RlYWQgb2YgYm9vbGVhblxuXHRcdFx0XHQvLyAtIGRpc2FibGVkIGNsYXNzIGFzIG1ldGhvZCBmb3IgZGlzYWJsaW5nIGluZGl2aWR1YWwgcGFydHNcblx0XHRcdFx0aWYgKCAhc3VwcHJlc3NEaXNhYmxlZENoZWNrICYmXG5cdFx0XHRcdFx0XHQoIGluc3RhbmNlLm9wdGlvbnMuZGlzYWJsZWQgPT09IHRydWUgfHxcblx0XHRcdFx0XHRcdCQoIHRoaXMgKS5oYXNDbGFzcyggXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICkgKSApIHtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuICggdHlwZW9mIGhhbmRsZXIgPT09IFwic3RyaW5nXCIgPyBpbnN0YW5jZVsgaGFuZGxlciBdIDogaGFuZGxlciApXG5cdFx0XHRcdFx0LmFwcGx5KCBpbnN0YW5jZSwgYXJndW1lbnRzICk7XG5cdFx0XHR9XG5cblx0XHRcdC8vIENvcHkgdGhlIGd1aWQgc28gZGlyZWN0IHVuYmluZGluZyB3b3Jrc1xuXHRcdFx0aWYgKCB0eXBlb2YgaGFuZGxlciAhPT0gXCJzdHJpbmdcIiApIHtcblx0XHRcdFx0aGFuZGxlclByb3h5Lmd1aWQgPSBoYW5kbGVyLmd1aWQgPVxuXHRcdFx0XHRcdGhhbmRsZXIuZ3VpZCB8fCBoYW5kbGVyUHJveHkuZ3VpZCB8fCAkLmd1aWQrKztcblx0XHRcdH1cblxuXHRcdFx0dmFyIG1hdGNoID0gZXZlbnQubWF0Y2goIC9eKFtcXHc6LV0qKVxccyooLiopJC8gKTtcblx0XHRcdHZhciBldmVudE5hbWUgPSBtYXRjaFsgMSBdICsgaW5zdGFuY2UuZXZlbnROYW1lc3BhY2U7XG5cdFx0XHR2YXIgc2VsZWN0b3IgPSBtYXRjaFsgMiBdO1xuXG5cdFx0XHRpZiAoIHNlbGVjdG9yICkge1xuXHRcdFx0XHRkZWxlZ2F0ZUVsZW1lbnQub24oIGV2ZW50TmFtZSwgc2VsZWN0b3IsIGhhbmRsZXJQcm94eSApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZWxlbWVudC5vbiggZXZlbnROYW1lLCBoYW5kbGVyUHJveHkgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH0sXG5cblx0X29mZjogZnVuY3Rpb24oIGVsZW1lbnQsIGV2ZW50TmFtZSApIHtcblx0XHRldmVudE5hbWUgPSAoIGV2ZW50TmFtZSB8fCBcIlwiICkuc3BsaXQoIFwiIFwiICkuam9pbiggdGhpcy5ldmVudE5hbWVzcGFjZSArIFwiIFwiICkgK1xuXHRcdFx0dGhpcy5ldmVudE5hbWVzcGFjZTtcblx0XHRlbGVtZW50Lm9mZiggZXZlbnROYW1lICk7XG5cblx0XHQvLyBDbGVhciB0aGUgc3RhY2sgdG8gYXZvaWQgbWVtb3J5IGxlYWtzICgjMTAwNTYpXG5cdFx0dGhpcy5iaW5kaW5ncyA9ICQoIHRoaXMuYmluZGluZ3Mubm90KCBlbGVtZW50ICkuZ2V0KCkgKTtcblx0XHR0aGlzLmZvY3VzYWJsZSA9ICQoIHRoaXMuZm9jdXNhYmxlLm5vdCggZWxlbWVudCApLmdldCgpICk7XG5cdFx0dGhpcy5ob3ZlcmFibGUgPSAkKCB0aGlzLmhvdmVyYWJsZS5ub3QoIGVsZW1lbnQgKS5nZXQoKSApO1xuXHR9LFxuXG5cdF9kZWxheTogZnVuY3Rpb24oIGhhbmRsZXIsIGRlbGF5ICkge1xuXHRcdGZ1bmN0aW9uIGhhbmRsZXJQcm94eSgpIHtcblx0XHRcdHJldHVybiAoIHR5cGVvZiBoYW5kbGVyID09PSBcInN0cmluZ1wiID8gaW5zdGFuY2VbIGhhbmRsZXIgXSA6IGhhbmRsZXIgKVxuXHRcdFx0XHQuYXBwbHkoIGluc3RhbmNlLCBhcmd1bWVudHMgKTtcblx0XHR9XG5cdFx0dmFyIGluc3RhbmNlID0gdGhpcztcblx0XHRyZXR1cm4gc2V0VGltZW91dCggaGFuZGxlclByb3h5LCBkZWxheSB8fCAwICk7XG5cdH0sXG5cblx0X2hvdmVyYWJsZTogZnVuY3Rpb24oIGVsZW1lbnQgKSB7XG5cdFx0dGhpcy5ob3ZlcmFibGUgPSB0aGlzLmhvdmVyYWJsZS5hZGQoIGVsZW1lbnQgKTtcblx0XHR0aGlzLl9vbiggZWxlbWVudCwge1xuXHRcdFx0bW91c2VlbnRlcjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9hZGRDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWhvdmVyXCIgKTtcblx0XHRcdH0sXG5cdFx0XHRtb3VzZWxlYXZlOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksIG51bGwsIFwidWktc3RhdGUtaG92ZXJcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0fSxcblxuXHRfZm9jdXNhYmxlOiBmdW5jdGlvbiggZWxlbWVudCApIHtcblx0XHR0aGlzLmZvY3VzYWJsZSA9IHRoaXMuZm9jdXNhYmxlLmFkZCggZWxlbWVudCApO1xuXHRcdHRoaXMuX29uKCBlbGVtZW50LCB7XG5cdFx0XHRmb2N1c2luOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdHRoaXMuX2FkZENsYXNzKCAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksIG51bGwsIFwidWktc3RhdGUtZm9jdXNcIiApO1xuXHRcdFx0fSxcblx0XHRcdGZvY3Vzb3V0OiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksIG51bGwsIFwidWktc3RhdGUtZm9jdXNcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0fSxcblxuXHRfdHJpZ2dlcjogZnVuY3Rpb24oIHR5cGUsIGV2ZW50LCBkYXRhICkge1xuXHRcdHZhciBwcm9wLCBvcmlnO1xuXHRcdHZhciBjYWxsYmFjayA9IHRoaXMub3B0aW9uc1sgdHlwZSBdO1xuXG5cdFx0ZGF0YSA9IGRhdGEgfHwge307XG5cdFx0ZXZlbnQgPSAkLkV2ZW50KCBldmVudCApO1xuXHRcdGV2ZW50LnR5cGUgPSAoIHR5cGUgPT09IHRoaXMud2lkZ2V0RXZlbnRQcmVmaXggP1xuXHRcdFx0dHlwZSA6XG5cdFx0XHR0aGlzLndpZGdldEV2ZW50UHJlZml4ICsgdHlwZSApLnRvTG93ZXJDYXNlKCk7XG5cblx0XHQvLyBUaGUgb3JpZ2luYWwgZXZlbnQgbWF5IGNvbWUgZnJvbSBhbnkgZWxlbWVudFxuXHRcdC8vIHNvIHdlIG5lZWQgdG8gcmVzZXQgdGhlIHRhcmdldCBvbiB0aGUgbmV3IGV2ZW50XG5cdFx0ZXZlbnQudGFyZ2V0ID0gdGhpcy5lbGVtZW50WyAwIF07XG5cblx0XHQvLyBDb3B5IG9yaWdpbmFsIGV2ZW50IHByb3BlcnRpZXMgb3ZlciB0byB0aGUgbmV3IGV2ZW50XG5cdFx0b3JpZyA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQ7XG5cdFx0aWYgKCBvcmlnICkge1xuXHRcdFx0Zm9yICggcHJvcCBpbiBvcmlnICkge1xuXHRcdFx0XHRpZiAoICEoIHByb3AgaW4gZXZlbnQgKSApIHtcblx0XHRcdFx0XHRldmVudFsgcHJvcCBdID0gb3JpZ1sgcHJvcCBdO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0dGhpcy5lbGVtZW50LnRyaWdnZXIoIGV2ZW50LCBkYXRhICk7XG5cdFx0cmV0dXJuICEoIHR5cGVvZiBjYWxsYmFjayA9PT0gXCJmdW5jdGlvblwiICYmXG5cdFx0XHRjYWxsYmFjay5hcHBseSggdGhpcy5lbGVtZW50WyAwIF0sIFsgZXZlbnQgXS5jb25jYXQoIGRhdGEgKSApID09PSBmYWxzZSB8fFxuXHRcdFx0ZXZlbnQuaXNEZWZhdWx0UHJldmVudGVkKCkgKTtcblx0fVxufTtcblxuJC5lYWNoKCB7IHNob3c6IFwiZmFkZUluXCIsIGhpZGU6IFwiZmFkZU91dFwiIH0sIGZ1bmN0aW9uKCBtZXRob2QsIGRlZmF1bHRFZmZlY3QgKSB7XG5cdCQuV2lkZ2V0LnByb3RvdHlwZVsgXCJfXCIgKyBtZXRob2QgXSA9IGZ1bmN0aW9uKCBlbGVtZW50LCBvcHRpb25zLCBjYWxsYmFjayApIHtcblx0XHRpZiAoIHR5cGVvZiBvcHRpb25zID09PSBcInN0cmluZ1wiICkge1xuXHRcdFx0b3B0aW9ucyA9IHsgZWZmZWN0OiBvcHRpb25zIH07XG5cdFx0fVxuXG5cdFx0dmFyIGhhc09wdGlvbnM7XG5cdFx0dmFyIGVmZmVjdE5hbWUgPSAhb3B0aW9ucyA/XG5cdFx0XHRtZXRob2QgOlxuXHRcdFx0b3B0aW9ucyA9PT0gdHJ1ZSB8fCB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJudW1iZXJcIiA/XG5cdFx0XHRcdGRlZmF1bHRFZmZlY3QgOlxuXHRcdFx0XHRvcHRpb25zLmVmZmVjdCB8fCBkZWZhdWx0RWZmZWN0O1xuXG5cdFx0b3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG5cdFx0aWYgKCB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJudW1iZXJcIiApIHtcblx0XHRcdG9wdGlvbnMgPSB7IGR1cmF0aW9uOiBvcHRpb25zIH07XG5cdFx0fSBlbHNlIGlmICggb3B0aW9ucyA9PT0gdHJ1ZSApIHtcblx0XHRcdG9wdGlvbnMgPSB7fTtcblx0XHR9XG5cblx0XHRoYXNPcHRpb25zID0gISQuaXNFbXB0eU9iamVjdCggb3B0aW9ucyApO1xuXHRcdG9wdGlvbnMuY29tcGxldGUgPSBjYWxsYmFjaztcblxuXHRcdGlmICggb3B0aW9ucy5kZWxheSApIHtcblx0XHRcdGVsZW1lbnQuZGVsYXkoIG9wdGlvbnMuZGVsYXkgKTtcblx0XHR9XG5cblx0XHRpZiAoIGhhc09wdGlvbnMgJiYgJC5lZmZlY3RzICYmICQuZWZmZWN0cy5lZmZlY3RbIGVmZmVjdE5hbWUgXSApIHtcblx0XHRcdGVsZW1lbnRbIG1ldGhvZCBdKCBvcHRpb25zICk7XG5cdFx0fSBlbHNlIGlmICggZWZmZWN0TmFtZSAhPT0gbWV0aG9kICYmIGVsZW1lbnRbIGVmZmVjdE5hbWUgXSApIHtcblx0XHRcdGVsZW1lbnRbIGVmZmVjdE5hbWUgXSggb3B0aW9ucy5kdXJhdGlvbiwgb3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrICk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGVsZW1lbnQucXVldWUoIGZ1bmN0aW9uKCBuZXh0ICkge1xuXHRcdFx0XHQkKCB0aGlzIClbIG1ldGhvZCBdKCk7XG5cdFx0XHRcdGlmICggY2FsbGJhY2sgKSB7XG5cdFx0XHRcdFx0Y2FsbGJhY2suY2FsbCggZWxlbWVudFsgMCBdICk7XG5cdFx0XHRcdH1cblx0XHRcdFx0bmV4dCgpO1xuXHRcdFx0fSApO1xuXHRcdH1cblx0fTtcbn0gKTtcblxucmV0dXJuICQud2lkZ2V0O1xuXG59ICk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBUYWJzIDEuMTMuMFxuICogaHR0cDovL2pxdWVyeXVpLmNvbVxuICpcbiAqIENvcHlyaWdodCBqUXVlcnkgRm91bmRhdGlvbiBhbmQgb3RoZXIgY29udHJpYnV0b3JzXG4gKiBSZWxlYXNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG4gKiBodHRwOi8vanF1ZXJ5Lm9yZy9saWNlbnNlXG4gKi9cblxuLy8+PmxhYmVsOiBUYWJzXG4vLz4+Z3JvdXA6IFdpZGdldHNcbi8vPj5kZXNjcmlwdGlvbjogVHJhbnNmb3JtcyBhIHNldCBvZiBjb250YWluZXIgZWxlbWVudHMgaW50byBhIHRhYiBzdHJ1Y3R1cmUuXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20vdGFicy9cbi8vPj5kZW1vczogaHR0cDovL2pxdWVyeXVpLmNvbS90YWJzL1xuLy8+PmNzcy5zdHJ1Y3R1cmU6IC4uLy4uL3RoZW1lcy9iYXNlL2NvcmUuY3NzXG4vLz4+Y3NzLnN0cnVjdHVyZTogLi4vLi4vdGhlbWVzL2Jhc2UvdGFicy5jc3Ncbi8vPj5jc3MudGhlbWU6IC4uLy4uL3RoZW1lcy9iYXNlL3RoZW1lLmNzc1xuXG4oIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggW1xuXHRcdFx0XCJqcXVlcnlcIixcblx0XHRcdFwiLi4va2V5Y29kZVwiLFxuXHRcdFx0XCIuLi9zYWZlLWFjdGl2ZS1lbGVtZW50XCIsXG5cdFx0XHRcIi4uL3VuaXF1ZS1pZFwiLFxuXHRcdFx0XCIuLi92ZXJzaW9uXCIsXG5cdFx0XHRcIi4uL3dpZGdldFwiXG5cdFx0XSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxuJC53aWRnZXQoIFwidWkudGFic1wiLCB7XG5cdHZlcnNpb246IFwiMS4xMy4wXCIsXG5cdGRlbGF5OiAzMDAsXG5cdG9wdGlvbnM6IHtcblx0XHRhY3RpdmU6IG51bGwsXG5cdFx0Y2xhc3Nlczoge1xuXHRcdFx0XCJ1aS10YWJzXCI6IFwidWktY29ybmVyLWFsbFwiLFxuXHRcdFx0XCJ1aS10YWJzLW5hdlwiOiBcInVpLWNvcm5lci1hbGxcIixcblx0XHRcdFwidWktdGFicy1wYW5lbFwiOiBcInVpLWNvcm5lci1ib3R0b21cIixcblx0XHRcdFwidWktdGFicy10YWJcIjogXCJ1aS1jb3JuZXItdG9wXCJcblx0XHR9LFxuXHRcdGNvbGxhcHNpYmxlOiBmYWxzZSxcblx0XHRldmVudDogXCJjbGlja1wiLFxuXHRcdGhlaWdodFN0eWxlOiBcImNvbnRlbnRcIixcblx0XHRoaWRlOiBudWxsLFxuXHRcdHNob3c6IG51bGwsXG5cblx0XHQvLyBDYWxsYmFja3Ncblx0XHRhY3RpdmF0ZTogbnVsbCxcblx0XHRiZWZvcmVBY3RpdmF0ZTogbnVsbCxcblx0XHRiZWZvcmVMb2FkOiBudWxsLFxuXHRcdGxvYWQ6IG51bGxcblx0fSxcblxuXHRfaXNMb2NhbDogKCBmdW5jdGlvbigpIHtcblx0XHR2YXIgcmhhc2ggPSAvIy4qJC87XG5cblx0XHRyZXR1cm4gZnVuY3Rpb24oIGFuY2hvciApIHtcblx0XHRcdHZhciBhbmNob3JVcmwsIGxvY2F0aW9uVXJsO1xuXG5cdFx0XHRhbmNob3JVcmwgPSBhbmNob3IuaHJlZi5yZXBsYWNlKCByaGFzaCwgXCJcIiApO1xuXHRcdFx0bG9jYXRpb25VcmwgPSBsb2NhdGlvbi5ocmVmLnJlcGxhY2UoIHJoYXNoLCBcIlwiICk7XG5cblx0XHRcdC8vIERlY29kaW5nIG1heSB0aHJvdyBhbiBlcnJvciBpZiB0aGUgVVJMIGlzbid0IFVURi04ICgjOTUxOClcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGFuY2hvclVybCA9IGRlY29kZVVSSUNvbXBvbmVudCggYW5jaG9yVXJsICk7XG5cdFx0XHR9IGNhdGNoICggZXJyb3IgKSB7fVxuXHRcdFx0dHJ5IHtcblx0XHRcdFx0bG9jYXRpb25VcmwgPSBkZWNvZGVVUklDb21wb25lbnQoIGxvY2F0aW9uVXJsICk7XG5cdFx0XHR9IGNhdGNoICggZXJyb3IgKSB7fVxuXG5cdFx0XHRyZXR1cm4gYW5jaG9yLmhhc2gubGVuZ3RoID4gMSAmJiBhbmNob3JVcmwgPT09IGxvY2F0aW9uVXJsO1xuXHRcdH07XG5cdH0gKSgpLFxuXG5cdF9jcmVhdGU6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdG9wdGlvbnMgPSB0aGlzLm9wdGlvbnM7XG5cblx0XHR0aGlzLnJ1bm5pbmcgPSBmYWxzZTtcblxuXHRcdHRoaXMuX2FkZENsYXNzKCBcInVpLXRhYnNcIiwgXCJ1aS13aWRnZXQgdWktd2lkZ2V0LWNvbnRlbnRcIiApO1xuXHRcdHRoaXMuX3RvZ2dsZUNsYXNzKCBcInVpLXRhYnMtY29sbGFwc2libGVcIiwgbnVsbCwgb3B0aW9ucy5jb2xsYXBzaWJsZSApO1xuXG5cdFx0dGhpcy5fcHJvY2Vzc1RhYnMoKTtcblx0XHRvcHRpb25zLmFjdGl2ZSA9IHRoaXMuX2luaXRpYWxBY3RpdmUoKTtcblxuXHRcdC8vIFRha2UgZGlzYWJsaW5nIHRhYnMgdmlhIGNsYXNzIGF0dHJpYnV0ZSBmcm9tIEhUTUxcblx0XHQvLyBpbnRvIGFjY291bnQgYW5kIHVwZGF0ZSBvcHRpb24gcHJvcGVybHkuXG5cdFx0aWYgKCBBcnJheS5pc0FycmF5KCBvcHRpb25zLmRpc2FibGVkICkgKSB7XG5cdFx0XHRvcHRpb25zLmRpc2FibGVkID0gJC51bmlxdWVTb3J0KCBvcHRpb25zLmRpc2FibGVkLmNvbmNhdChcblx0XHRcdFx0JC5tYXAoIHRoaXMudGFicy5maWx0ZXIoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSwgZnVuY3Rpb24oIGxpICkge1xuXHRcdFx0XHRcdHJldHVybiB0aGF0LnRhYnMuaW5kZXgoIGxpICk7XG5cdFx0XHRcdH0gKVxuXHRcdFx0KSApLnNvcnQoKTtcblx0XHR9XG5cblx0XHQvLyBDaGVjayBmb3IgbGVuZ3RoIGF2b2lkcyBlcnJvciB3aGVuIGluaXRpYWxpemluZyBlbXB0eSBsaXN0XG5cdFx0aWYgKCB0aGlzLm9wdGlvbnMuYWN0aXZlICE9PSBmYWxzZSAmJiB0aGlzLmFuY2hvcnMubGVuZ3RoICkge1xuXHRcdFx0dGhpcy5hY3RpdmUgPSB0aGlzLl9maW5kQWN0aXZlKCBvcHRpb25zLmFjdGl2ZSApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR0aGlzLmFjdGl2ZSA9ICQoKTtcblx0XHR9XG5cblx0XHR0aGlzLl9yZWZyZXNoKCk7XG5cblx0XHRpZiAoIHRoaXMuYWN0aXZlLmxlbmd0aCApIHtcblx0XHRcdHRoaXMubG9hZCggb3B0aW9ucy5hY3RpdmUgKTtcblx0XHR9XG5cdH0sXG5cblx0X2luaXRpYWxBY3RpdmU6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciBhY3RpdmUgPSB0aGlzLm9wdGlvbnMuYWN0aXZlLFxuXHRcdFx0Y29sbGFwc2libGUgPSB0aGlzLm9wdGlvbnMuY29sbGFwc2libGUsXG5cdFx0XHRsb2NhdGlvbkhhc2ggPSBsb2NhdGlvbi5oYXNoLnN1YnN0cmluZyggMSApO1xuXG5cdFx0aWYgKCBhY3RpdmUgPT09IG51bGwgKSB7XG5cblx0XHRcdC8vIGNoZWNrIHRoZSBmcmFnbWVudCBpZGVudGlmaWVyIGluIHRoZSBVUkxcblx0XHRcdGlmICggbG9jYXRpb25IYXNoICkge1xuXHRcdFx0XHR0aGlzLnRhYnMuZWFjaCggZnVuY3Rpb24oIGksIHRhYiApIHtcblx0XHRcdFx0XHRpZiAoICQoIHRhYiApLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICkgPT09IGxvY2F0aW9uSGFzaCApIHtcblx0XHRcdFx0XHRcdGFjdGl2ZSA9IGk7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9ICk7XG5cdFx0XHR9XG5cblx0XHRcdC8vIENoZWNrIGZvciBhIHRhYiBtYXJrZWQgYWN0aXZlIHZpYSBhIGNsYXNzXG5cdFx0XHRpZiAoIGFjdGl2ZSA9PT0gbnVsbCApIHtcblx0XHRcdFx0YWN0aXZlID0gdGhpcy50YWJzLmluZGV4KCB0aGlzLnRhYnMuZmlsdGVyKCBcIi51aS10YWJzLWFjdGl2ZVwiICkgKTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gTm8gYWN0aXZlIHRhYiwgc2V0IHRvIGZhbHNlXG5cdFx0XHRpZiAoIGFjdGl2ZSA9PT0gbnVsbCB8fCBhY3RpdmUgPT09IC0xICkge1xuXHRcdFx0XHRhY3RpdmUgPSB0aGlzLnRhYnMubGVuZ3RoID8gMCA6IGZhbHNlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdC8vIEhhbmRsZSBudW1iZXJzOiBuZWdhdGl2ZSwgb3V0IG9mIHJhbmdlXG5cdFx0aWYgKCBhY3RpdmUgIT09IGZhbHNlICkge1xuXHRcdFx0YWN0aXZlID0gdGhpcy50YWJzLmluZGV4KCB0aGlzLnRhYnMuZXEoIGFjdGl2ZSApICk7XG5cdFx0XHRpZiAoIGFjdGl2ZSA9PT0gLTEgKSB7XG5cdFx0XHRcdGFjdGl2ZSA9IGNvbGxhcHNpYmxlID8gZmFsc2UgOiAwO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdC8vIERvbid0IGFsbG93IGNvbGxhcHNpYmxlOiBmYWxzZSBhbmQgYWN0aXZlOiBmYWxzZVxuXHRcdGlmICggIWNvbGxhcHNpYmxlICYmIGFjdGl2ZSA9PT0gZmFsc2UgJiYgdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdGFjdGl2ZSA9IDA7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGFjdGl2ZTtcblx0fSxcblxuXHRfZ2V0Q3JlYXRlRXZlbnREYXRhOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4ge1xuXHRcdFx0dGFiOiB0aGlzLmFjdGl2ZSxcblx0XHRcdHBhbmVsOiAhdGhpcy5hY3RpdmUubGVuZ3RoID8gJCgpIDogdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRoaXMuYWN0aXZlIClcblx0XHR9O1xuXHR9LFxuXG5cdF90YWJLZXlkb3duOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIGZvY3VzZWRUYWIgPSAkKCAkLnVpLnNhZmVBY3RpdmVFbGVtZW50KCB0aGlzLmRvY3VtZW50WyAwIF0gKSApLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0c2VsZWN0ZWRJbmRleCA9IHRoaXMudGFicy5pbmRleCggZm9jdXNlZFRhYiApLFxuXHRcdFx0Z29pbmdGb3J3YXJkID0gdHJ1ZTtcblxuXHRcdGlmICggdGhpcy5faGFuZGxlUGFnZU5hdiggZXZlbnQgKSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRzd2l0Y2ggKCBldmVudC5rZXlDb2RlICkge1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLlJJR0hUOlxuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkRPV046XG5cdFx0XHRzZWxlY3RlZEluZGV4Kys7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlICQudWkua2V5Q29kZS5VUDpcblx0XHRjYXNlICQudWkua2V5Q29kZS5MRUZUOlxuXHRcdFx0Z29pbmdGb3J3YXJkID0gZmFsc2U7XG5cdFx0XHRzZWxlY3RlZEluZGV4LS07XG5cdFx0XHRicmVhaztcblx0XHRjYXNlICQudWkua2V5Q29kZS5FTkQ6XG5cdFx0XHRzZWxlY3RlZEluZGV4ID0gdGhpcy5hbmNob3JzLmxlbmd0aCAtIDE7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlICQudWkua2V5Q29kZS5IT01FOlxuXHRcdFx0c2VsZWN0ZWRJbmRleCA9IDA7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlICQudWkua2V5Q29kZS5TUEFDRTpcblxuXHRcdFx0Ly8gQWN0aXZhdGUgb25seSwgbm8gY29sbGFwc2luZ1xuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdGNsZWFyVGltZW91dCggdGhpcy5hY3RpdmF0aW5nICk7XG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggc2VsZWN0ZWRJbmRleCApO1xuXHRcdFx0cmV0dXJuO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkVOVEVSOlxuXG5cdFx0XHQvLyBUb2dnbGUgKGNhbmNlbCBkZWxheWVkIGFjdGl2YXRpb24sIGFsbG93IGNvbGxhcHNpbmcpXG5cdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0Y2xlYXJUaW1lb3V0KCB0aGlzLmFjdGl2YXRpbmcgKTtcblxuXHRcdFx0Ly8gRGV0ZXJtaW5lIGlmIHdlIHNob3VsZCBjb2xsYXBzZSBvciBhY3RpdmF0ZVxuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHNlbGVjdGVkSW5kZXggPT09IHRoaXMub3B0aW9ucy5hY3RpdmUgPyBmYWxzZSA6IHNlbGVjdGVkSW5kZXggKTtcblx0XHRcdHJldHVybjtcblx0XHRkZWZhdWx0OlxuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIEZvY3VzIHRoZSBhcHByb3ByaWF0ZSB0YWIsIGJhc2VkIG9uIHdoaWNoIGtleSB3YXMgcHJlc3NlZFxuXHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0Y2xlYXJUaW1lb3V0KCB0aGlzLmFjdGl2YXRpbmcgKTtcblx0XHRzZWxlY3RlZEluZGV4ID0gdGhpcy5fZm9jdXNOZXh0VGFiKCBzZWxlY3RlZEluZGV4LCBnb2luZ0ZvcndhcmQgKTtcblxuXHRcdC8vIE5hdmlnYXRpbmcgd2l0aCBjb250cm9sL2NvbW1hbmQga2V5IHdpbGwgcHJldmVudCBhdXRvbWF0aWMgYWN0aXZhdGlvblxuXHRcdGlmICggIWV2ZW50LmN0cmxLZXkgJiYgIWV2ZW50Lm1ldGFLZXkgKSB7XG5cblx0XHRcdC8vIFVwZGF0ZSBhcmlhLXNlbGVjdGVkIGltbWVkaWF0ZWx5IHNvIHRoYXQgQVQgdGhpbmsgdGhlIHRhYiBpcyBhbHJlYWR5IHNlbGVjdGVkLlxuXHRcdFx0Ly8gT3RoZXJ3aXNlIEFUIG1heSBjb25mdXNlIHRoZSB1c2VyIGJ5IHN0YXRpbmcgdGhhdCB0aGV5IG5lZWQgdG8gYWN0aXZhdGUgdGhlIHRhYixcblx0XHRcdC8vIGJ1dCB0aGUgdGFiIHdpbGwgYWxyZWFkeSBiZSBhY3RpdmF0ZWQgYnkgdGhlIHRpbWUgdGhlIGFubm91bmNlbWVudCBmaW5pc2hlcy5cblx0XHRcdGZvY3VzZWRUYWIuYXR0ciggXCJhcmlhLXNlbGVjdGVkXCIsIFwiZmFsc2VcIiApO1xuXHRcdFx0dGhpcy50YWJzLmVxKCBzZWxlY3RlZEluZGV4ICkuYXR0ciggXCJhcmlhLXNlbGVjdGVkXCIsIFwidHJ1ZVwiICk7XG5cblx0XHRcdHRoaXMuYWN0aXZhdGluZyA9IHRoaXMuX2RlbGF5KCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dGhpcy5vcHRpb24oIFwiYWN0aXZlXCIsIHNlbGVjdGVkSW5kZXggKTtcblx0XHRcdH0sIHRoaXMuZGVsYXkgKTtcblx0XHR9XG5cdH0sXG5cblx0X3BhbmVsS2V5ZG93bjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdGlmICggdGhpcy5faGFuZGxlUGFnZU5hdiggZXZlbnQgKSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBDdHJsK3VwIG1vdmVzIGZvY3VzIHRvIHRoZSBjdXJyZW50IHRhYlxuXHRcdGlmICggZXZlbnQuY3RybEtleSAmJiBldmVudC5rZXlDb2RlID09PSAkLnVpLmtleUNvZGUuVVAgKSB7XG5cdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0dGhpcy5hY3RpdmUudHJpZ2dlciggXCJmb2N1c1wiICk7XG5cdFx0fVxuXHR9LFxuXG5cdC8vIEFsdCtwYWdlIHVwL2Rvd24gbW92ZXMgZm9jdXMgdG8gdGhlIHByZXZpb3VzL25leHQgdGFiIChhbmQgYWN0aXZhdGVzKVxuXHRfaGFuZGxlUGFnZU5hdjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdGlmICggZXZlbnQuYWx0S2V5ICYmIGV2ZW50LmtleUNvZGUgPT09ICQudWkua2V5Q29kZS5QQUdFX1VQICkge1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHRoaXMuX2ZvY3VzTmV4dFRhYiggdGhpcy5vcHRpb25zLmFjdGl2ZSAtIDEsIGZhbHNlICkgKTtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0XHRpZiAoIGV2ZW50LmFsdEtleSAmJiBldmVudC5rZXlDb2RlID09PSAkLnVpLmtleUNvZGUuUEFHRV9ET1dOICkge1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHRoaXMuX2ZvY3VzTmV4dFRhYiggdGhpcy5vcHRpb25zLmFjdGl2ZSArIDEsIHRydWUgKSApO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHR9LFxuXG5cdF9maW5kTmV4dFRhYjogZnVuY3Rpb24oIGluZGV4LCBnb2luZ0ZvcndhcmQgKSB7XG5cdFx0dmFyIGxhc3RUYWJJbmRleCA9IHRoaXMudGFicy5sZW5ndGggLSAxO1xuXG5cdFx0ZnVuY3Rpb24gY29uc3RyYWluKCkge1xuXHRcdFx0aWYgKCBpbmRleCA+IGxhc3RUYWJJbmRleCApIHtcblx0XHRcdFx0aW5kZXggPSAwO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBpbmRleCA8IDAgKSB7XG5cdFx0XHRcdGluZGV4ID0gbGFzdFRhYkluZGV4O1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGluZGV4O1xuXHRcdH1cblxuXHRcdHdoaWxlICggJC5pbkFycmF5KCBjb25zdHJhaW4oKSwgdGhpcy5vcHRpb25zLmRpc2FibGVkICkgIT09IC0xICkge1xuXHRcdFx0aW5kZXggPSBnb2luZ0ZvcndhcmQgPyBpbmRleCArIDEgOiBpbmRleCAtIDE7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGluZGV4O1xuXHR9LFxuXG5cdF9mb2N1c05leHRUYWI6IGZ1bmN0aW9uKCBpbmRleCwgZ29pbmdGb3J3YXJkICkge1xuXHRcdGluZGV4ID0gdGhpcy5fZmluZE5leHRUYWIoIGluZGV4LCBnb2luZ0ZvcndhcmQgKTtcblx0XHR0aGlzLnRhYnMuZXEoIGluZGV4ICkudHJpZ2dlciggXCJmb2N1c1wiICk7XG5cdFx0cmV0dXJuIGluZGV4O1xuXHR9LFxuXG5cdF9zZXRPcHRpb246IGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdGlmICgga2V5ID09PSBcImFjdGl2ZVwiICkge1xuXG5cdFx0XHQvLyBfYWN0aXZhdGUoKSB3aWxsIGhhbmRsZSBpbnZhbGlkIHZhbHVlcyBhbmQgdXBkYXRlIHRoaXMub3B0aW9uc1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHZhbHVlICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0dGhpcy5fc3VwZXIoIGtleSwgdmFsdWUgKTtcblxuXHRcdGlmICgga2V5ID09PSBcImNvbGxhcHNpYmxlXCIgKSB7XG5cdFx0XHR0aGlzLl90b2dnbGVDbGFzcyggXCJ1aS10YWJzLWNvbGxhcHNpYmxlXCIsIG51bGwsIHZhbHVlICk7XG5cblx0XHRcdC8vIFNldHRpbmcgY29sbGFwc2libGU6IGZhbHNlIHdoaWxlIGNvbGxhcHNlZDsgb3BlbiBmaXJzdCBwYW5lbFxuXHRcdFx0aWYgKCAhdmFsdWUgJiYgdGhpcy5vcHRpb25zLmFjdGl2ZSA9PT0gZmFsc2UgKSB7XG5cdFx0XHRcdHRoaXMuX2FjdGl2YXRlKCAwICk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0aWYgKCBrZXkgPT09IFwiZXZlbnRcIiApIHtcblx0XHRcdHRoaXMuX3NldHVwRXZlbnRzKCB2YWx1ZSApO1xuXHRcdH1cblxuXHRcdGlmICgga2V5ID09PSBcImhlaWdodFN0eWxlXCIgKSB7XG5cdFx0XHR0aGlzLl9zZXR1cEhlaWdodFN0eWxlKCB2YWx1ZSApO1xuXHRcdH1cblx0fSxcblxuXHRfc2FuaXRpemVTZWxlY3RvcjogZnVuY3Rpb24oIGhhc2ggKSB7XG5cdFx0cmV0dXJuIGhhc2ggPyBoYXNoLnJlcGxhY2UoIC9bIVwiJCUmJygpKissLlxcLzo7PD0+P0BcXFtcXF1cXF5ge3x9fl0vZywgXCJcXFxcJCZcIiApIDogXCJcIjtcblx0fSxcblxuXHRyZWZyZXNoOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgb3B0aW9ucyA9IHRoaXMub3B0aW9ucyxcblx0XHRcdGxpcyA9IHRoaXMudGFibGlzdC5jaGlsZHJlbiggXCI6aGFzKGFbaHJlZl0pXCIgKTtcblxuXHRcdC8vIEdldCBkaXNhYmxlZCB0YWJzIGZyb20gY2xhc3MgYXR0cmlidXRlIGZyb20gSFRNTFxuXHRcdC8vIHRoaXMgd2lsbCBnZXQgY29udmVydGVkIHRvIGEgYm9vbGVhbiBpZiBuZWVkZWQgaW4gX3JlZnJlc2goKVxuXHRcdG9wdGlvbnMuZGlzYWJsZWQgPSAkLm1hcCggbGlzLmZpbHRlciggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApLCBmdW5jdGlvbiggdGFiICkge1xuXHRcdFx0cmV0dXJuIGxpcy5pbmRleCggdGFiICk7XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5fcHJvY2Vzc1RhYnMoKTtcblxuXHRcdC8vIFdhcyBjb2xsYXBzZWQgb3Igbm8gdGFic1xuXHRcdGlmICggb3B0aW9ucy5hY3RpdmUgPT09IGZhbHNlIHx8ICF0aGlzLmFuY2hvcnMubGVuZ3RoICkge1xuXHRcdFx0b3B0aW9ucy5hY3RpdmUgPSBmYWxzZTtcblx0XHRcdHRoaXMuYWN0aXZlID0gJCgpO1xuXG5cdFx0Ly8gd2FzIGFjdGl2ZSwgYnV0IGFjdGl2ZSB0YWIgaXMgZ29uZVxuXHRcdH0gZWxzZSBpZiAoIHRoaXMuYWN0aXZlLmxlbmd0aCAmJiAhJC5jb250YWlucyggdGhpcy50YWJsaXN0WyAwIF0sIHRoaXMuYWN0aXZlWyAwIF0gKSApIHtcblxuXHRcdFx0Ly8gYWxsIHJlbWFpbmluZyB0YWJzIGFyZSBkaXNhYmxlZFxuXHRcdFx0aWYgKCB0aGlzLnRhYnMubGVuZ3RoID09PSBvcHRpb25zLmRpc2FibGVkLmxlbmd0aCApIHtcblx0XHRcdFx0b3B0aW9ucy5hY3RpdmUgPSBmYWxzZTtcblx0XHRcdFx0dGhpcy5hY3RpdmUgPSAkKCk7XG5cblx0XHRcdC8vIGFjdGl2YXRlIHByZXZpb3VzIHRhYlxuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dGhpcy5fYWN0aXZhdGUoIHRoaXMuX2ZpbmROZXh0VGFiKCBNYXRoLm1heCggMCwgb3B0aW9ucy5hY3RpdmUgLSAxICksIGZhbHNlICkgKTtcblx0XHRcdH1cblxuXHRcdC8vIHdhcyBhY3RpdmUsIGFjdGl2ZSB0YWIgc3RpbGwgZXhpc3RzXG5cdFx0fSBlbHNlIHtcblxuXHRcdFx0Ly8gbWFrZSBzdXJlIGFjdGl2ZSBpbmRleCBpcyBjb3JyZWN0XG5cdFx0XHRvcHRpb25zLmFjdGl2ZSA9IHRoaXMudGFicy5pbmRleCggdGhpcy5hY3RpdmUgKTtcblx0XHR9XG5cblx0XHR0aGlzLl9yZWZyZXNoKCk7XG5cdH0sXG5cblx0X3JlZnJlc2g6IGZ1bmN0aW9uKCkge1xuXHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKTtcblx0XHR0aGlzLl9zZXR1cEV2ZW50cyggdGhpcy5vcHRpb25zLmV2ZW50ICk7XG5cdFx0dGhpcy5fc2V0dXBIZWlnaHRTdHlsZSggdGhpcy5vcHRpb25zLmhlaWdodFN0eWxlICk7XG5cblx0XHR0aGlzLnRhYnMubm90KCB0aGlzLmFjdGl2ZSApLmF0dHIoIHtcblx0XHRcdFwiYXJpYS1zZWxlY3RlZFwiOiBcImZhbHNlXCIsXG5cdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJmYWxzZVwiLFxuXHRcdFx0dGFiSW5kZXg6IC0xXG5cdFx0fSApO1xuXHRcdHRoaXMucGFuZWxzLm5vdCggdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRoaXMuYWN0aXZlICkgKVxuXHRcdFx0LmhpZGUoKVxuXHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0XCJhcmlhLWhpZGRlblwiOiBcInRydWVcIlxuXHRcdFx0fSApO1xuXG5cdFx0Ly8gTWFrZSBzdXJlIG9uZSB0YWIgaXMgaW4gdGhlIHRhYiBvcmRlclxuXHRcdGlmICggIXRoaXMuYWN0aXZlLmxlbmd0aCApIHtcblx0XHRcdHRoaXMudGFicy5lcSggMCApLmF0dHIoIFwidGFiSW5kZXhcIiwgMCApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR0aGlzLmFjdGl2ZVxuXHRcdFx0XHQuYXR0cigge1xuXHRcdFx0XHRcdFwiYXJpYS1zZWxlY3RlZFwiOiBcInRydWVcIixcblx0XHRcdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHRcdFx0dGFiSW5kZXg6IDBcblx0XHRcdFx0fSApO1xuXHRcdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMuYWN0aXZlLCBcInVpLXRhYnMtYWN0aXZlXCIsIFwidWktc3RhdGUtYWN0aXZlXCIgKTtcblx0XHRcdHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0aGlzLmFjdGl2ZSApXG5cdFx0XHRcdC5zaG93KClcblx0XHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0XHRcImFyaWEtaGlkZGVuXCI6IFwiZmFsc2VcIlxuXHRcdFx0XHR9ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9wcm9jZXNzVGFiczogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzLFxuXHRcdFx0cHJldlRhYnMgPSB0aGlzLnRhYnMsXG5cdFx0XHRwcmV2QW5jaG9ycyA9IHRoaXMuYW5jaG9ycyxcblx0XHRcdHByZXZQYW5lbHMgPSB0aGlzLnBhbmVscztcblxuXHRcdHRoaXMudGFibGlzdCA9IHRoaXMuX2dldExpc3QoKS5hdHRyKCBcInJvbGVcIiwgXCJ0YWJsaXN0XCIgKTtcblx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy50YWJsaXN0LCBcInVpLXRhYnMtbmF2XCIsXG5cdFx0XHRcInVpLWhlbHBlci1yZXNldCB1aS1oZWxwZXItY2xlYXJmaXggdWktd2lkZ2V0LWhlYWRlclwiICk7XG5cblx0XHQvLyBQcmV2ZW50IHVzZXJzIGZyb20gZm9jdXNpbmcgZGlzYWJsZWQgdGFicyB2aWEgY2xpY2tcblx0XHR0aGlzLnRhYmxpc3Rcblx0XHRcdC5vbiggXCJtb3VzZWRvd25cIiArIHRoaXMuZXZlbnROYW1lc3BhY2UsIFwiPiBsaVwiLCBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdGlmICggJCggdGhpcyApLmlzKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICkgKSB7XG5cdFx0XHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApXG5cblx0XHRcdC8vIFN1cHBvcnQ6IElFIDw5XG5cdFx0XHQvLyBQcmV2ZW50aW5nIHRoZSBkZWZhdWx0IGFjdGlvbiBpbiBtb3VzZWRvd24gZG9lc24ndCBwcmV2ZW50IElFXG5cdFx0XHQvLyBmcm9tIGZvY3VzaW5nIHRoZSBlbGVtZW50LCBzbyBpZiB0aGUgYW5jaG9yIGdldHMgZm9jdXNlZCwgYmx1ci5cblx0XHRcdC8vIFdlIGRvbid0IGhhdmUgdG8gd29ycnkgYWJvdXQgZm9jdXNpbmcgdGhlIHByZXZpb3VzbHkgZm9jdXNlZFxuXHRcdFx0Ly8gZWxlbWVudCBzaW5jZSBjbGlja2luZyBvbiBhIG5vbi1mb2N1c2FibGUgZWxlbWVudCBzaG91bGQgZm9jdXNcblx0XHRcdC8vIHRoZSBib2R5IGFueXdheS5cblx0XHRcdC5vbiggXCJmb2N1c1wiICsgdGhpcy5ldmVudE5hbWVzcGFjZSwgXCIudWktdGFicy1hbmNob3JcIiwgZnVuY3Rpb24oKSB7XG5cdFx0XHRcdGlmICggJCggdGhpcyApLmNsb3Nlc3QoIFwibGlcIiApLmlzKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICkgKSB7XG5cdFx0XHRcdFx0dGhpcy5ibHVyKCk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblxuXHRcdHRoaXMudGFicyA9IHRoaXMudGFibGlzdC5maW5kKCBcIj4gbGk6aGFzKGFbaHJlZl0pXCIgKVxuXHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0cm9sZTogXCJ0YWJcIixcblx0XHRcdFx0dGFiSW5kZXg6IC0xXG5cdFx0XHR9ICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMudGFicywgXCJ1aS10YWJzLXRhYlwiLCBcInVpLXN0YXRlLWRlZmF1bHRcIiApO1xuXG5cdFx0dGhpcy5hbmNob3JzID0gdGhpcy50YWJzLm1hcCggZnVuY3Rpb24oKSB7XG5cdFx0XHRyZXR1cm4gJCggXCJhXCIsIHRoaXMgKVsgMCBdO1xuXHRcdH0gKVxuXHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0dGFiSW5kZXg6IC0xXG5cdFx0XHR9ICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMuYW5jaG9ycywgXCJ1aS10YWJzLWFuY2hvclwiICk7XG5cblx0XHR0aGlzLnBhbmVscyA9ICQoKTtcblxuXHRcdHRoaXMuYW5jaG9ycy5lYWNoKCBmdW5jdGlvbiggaSwgYW5jaG9yICkge1xuXHRcdFx0dmFyIHNlbGVjdG9yLCBwYW5lbCwgcGFuZWxJZCxcblx0XHRcdFx0YW5jaG9ySWQgPSAkKCBhbmNob3IgKS51bmlxdWVJZCgpLmF0dHIoIFwiaWRcIiApLFxuXHRcdFx0XHR0YWIgPSAkKCBhbmNob3IgKS5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdFx0b3JpZ2luYWxBcmlhQ29udHJvbHMgPSB0YWIuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKTtcblxuXHRcdFx0Ly8gSW5saW5lIHRhYlxuXHRcdFx0aWYgKCB0aGF0Ll9pc0xvY2FsKCBhbmNob3IgKSApIHtcblx0XHRcdFx0c2VsZWN0b3IgPSBhbmNob3IuaGFzaDtcblx0XHRcdFx0cGFuZWxJZCA9IHNlbGVjdG9yLnN1YnN0cmluZyggMSApO1xuXHRcdFx0XHRwYW5lbCA9IHRoYXQuZWxlbWVudC5maW5kKCB0aGF0Ll9zYW5pdGl6ZVNlbGVjdG9yKCBzZWxlY3RvciApICk7XG5cblx0XHRcdC8vIHJlbW90ZSB0YWJcblx0XHRcdH0gZWxzZSB7XG5cblx0XHRcdFx0Ly8gSWYgdGhlIHRhYiBkb2Vzbid0IGFscmVhZHkgaGF2ZSBhcmlhLWNvbnRyb2xzLFxuXHRcdFx0XHQvLyBnZW5lcmF0ZSBhbiBpZCBieSB1c2luZyBhIHRocm93LWF3YXkgZWxlbWVudFxuXHRcdFx0XHRwYW5lbElkID0gdGFiLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICkgfHwgJCgge30gKS51bmlxdWVJZCgpWyAwIF0uaWQ7XG5cdFx0XHRcdHNlbGVjdG9yID0gXCIjXCIgKyBwYW5lbElkO1xuXHRcdFx0XHRwYW5lbCA9IHRoYXQuZWxlbWVudC5maW5kKCBzZWxlY3RvciApO1xuXHRcdFx0XHRpZiAoICFwYW5lbC5sZW5ndGggKSB7XG5cdFx0XHRcdFx0cGFuZWwgPSB0aGF0Ll9jcmVhdGVQYW5lbCggcGFuZWxJZCApO1xuXHRcdFx0XHRcdHBhbmVsLmluc2VydEFmdGVyKCB0aGF0LnBhbmVsc1sgaSAtIDEgXSB8fCB0aGF0LnRhYmxpc3QgKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRwYW5lbC5hdHRyKCBcImFyaWEtbGl2ZVwiLCBcInBvbGl0ZVwiICk7XG5cdFx0XHR9XG5cblx0XHRcdGlmICggcGFuZWwubGVuZ3RoICkge1xuXHRcdFx0XHR0aGF0LnBhbmVscyA9IHRoYXQucGFuZWxzLmFkZCggcGFuZWwgKTtcblx0XHRcdH1cblx0XHRcdGlmICggb3JpZ2luYWxBcmlhQ29udHJvbHMgKSB7XG5cdFx0XHRcdHRhYi5kYXRhKCBcInVpLXRhYnMtYXJpYS1jb250cm9sc1wiLCBvcmlnaW5hbEFyaWFDb250cm9scyApO1xuXHRcdFx0fVxuXHRcdFx0dGFiLmF0dHIoIHtcblx0XHRcdFx0XCJhcmlhLWNvbnRyb2xzXCI6IHBhbmVsSWQsXG5cdFx0XHRcdFwiYXJpYS1sYWJlbGxlZGJ5XCI6IGFuY2hvcklkXG5cdFx0XHR9ICk7XG5cdFx0XHRwYW5lbC5hdHRyKCBcImFyaWEtbGFiZWxsZWRieVwiLCBhbmNob3JJZCApO1xuXHRcdH0gKTtcblxuXHRcdHRoaXMucGFuZWxzLmF0dHIoIFwicm9sZVwiLCBcInRhYnBhbmVsXCIgKTtcblx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy5wYW5lbHMsIFwidWktdGFicy1wYW5lbFwiLCBcInVpLXdpZGdldC1jb250ZW50XCIgKTtcblxuXHRcdC8vIEF2b2lkIG1lbW9yeSBsZWFrcyAoIzEwMDU2KVxuXHRcdGlmICggcHJldlRhYnMgKSB7XG5cdFx0XHR0aGlzLl9vZmYoIHByZXZUYWJzLm5vdCggdGhpcy50YWJzICkgKTtcblx0XHRcdHRoaXMuX29mZiggcHJldkFuY2hvcnMubm90KCB0aGlzLmFuY2hvcnMgKSApO1xuXHRcdFx0dGhpcy5fb2ZmKCBwcmV2UGFuZWxzLm5vdCggdGhpcy5wYW5lbHMgKSApO1xuXHRcdH1cblx0fSxcblxuXHQvLyBBbGxvdyBvdmVycmlkaW5nIGhvdyB0byBmaW5kIHRoZSBsaXN0IGZvciByYXJlIHVzYWdlIHNjZW5hcmlvcyAoIzc3MTUpXG5cdF9nZXRMaXN0OiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy50YWJsaXN0IHx8IHRoaXMuZWxlbWVudC5maW5kKCBcIm9sLCB1bFwiICkuZXEoIDAgKTtcblx0fSxcblxuXHRfY3JlYXRlUGFuZWw6IGZ1bmN0aW9uKCBpZCApIHtcblx0XHRyZXR1cm4gJCggXCI8ZGl2PlwiIClcblx0XHRcdC5hdHRyKCBcImlkXCIsIGlkIClcblx0XHRcdC5kYXRhKCBcInVpLXRhYnMtZGVzdHJveVwiLCB0cnVlICk7XG5cdH0sXG5cblx0X3NldE9wdGlvbkRpc2FibGVkOiBmdW5jdGlvbiggZGlzYWJsZWQgKSB7XG5cdFx0dmFyIGN1cnJlbnRJdGVtLCBsaSwgaTtcblxuXHRcdGlmICggQXJyYXkuaXNBcnJheSggZGlzYWJsZWQgKSApIHtcblx0XHRcdGlmICggIWRpc2FibGVkLmxlbmd0aCApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSBmYWxzZTtcblx0XHRcdH0gZWxzZSBpZiAoIGRpc2FibGVkLmxlbmd0aCA9PT0gdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSB0cnVlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdC8vIERpc2FibGUgdGFic1xuXHRcdGZvciAoIGkgPSAwOyAoIGxpID0gdGhpcy50YWJzWyBpIF0gKTsgaSsrICkge1xuXHRcdFx0Y3VycmVudEl0ZW0gPSAkKCBsaSApO1xuXHRcdFx0aWYgKCBkaXNhYmxlZCA9PT0gdHJ1ZSB8fCAkLmluQXJyYXkoIGksIGRpc2FibGVkICkgIT09IC0xICkge1xuXHRcdFx0XHRjdXJyZW50SXRlbS5hdHRyKCBcImFyaWEtZGlzYWJsZWRcIiwgXCJ0cnVlXCIgKTtcblx0XHRcdFx0dGhpcy5fYWRkQ2xhc3MoIGN1cnJlbnRJdGVtLCBudWxsLCBcInVpLXN0YXRlLWRpc2FibGVkXCIgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGN1cnJlbnRJdGVtLnJlbW92ZUF0dHIoIFwiYXJpYS1kaXNhYmxlZFwiICk7XG5cdFx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCBjdXJyZW50SXRlbSwgbnVsbCwgXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0dGhpcy5vcHRpb25zLmRpc2FibGVkID0gZGlzYWJsZWQ7XG5cblx0XHR0aGlzLl90b2dnbGVDbGFzcyggdGhpcy53aWRnZXQoKSwgdGhpcy53aWRnZXRGdWxsTmFtZSArIFwiLWRpc2FibGVkXCIsIG51bGwsXG5cdFx0XHRkaXNhYmxlZCA9PT0gdHJ1ZSApO1xuXHR9LFxuXG5cdF9zZXR1cEV2ZW50czogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciBldmVudHMgPSB7fTtcblx0XHRpZiAoIGV2ZW50ICkge1xuXHRcdFx0JC5lYWNoKCBldmVudC5zcGxpdCggXCIgXCIgKSwgZnVuY3Rpb24oIGluZGV4LCBldmVudE5hbWUgKSB7XG5cdFx0XHRcdGV2ZW50c1sgZXZlbnROYW1lIF0gPSBcIl9ldmVudEhhbmRsZXJcIjtcblx0XHRcdH0gKTtcblx0XHR9XG5cblx0XHR0aGlzLl9vZmYoIHRoaXMuYW5jaG9ycy5hZGQoIHRoaXMudGFicyApLmFkZCggdGhpcy5wYW5lbHMgKSApO1xuXG5cdFx0Ly8gQWx3YXlzIHByZXZlbnQgdGhlIGRlZmF1bHQgYWN0aW9uLCBldmVuIHdoZW4gZGlzYWJsZWRcblx0XHR0aGlzLl9vbiggdHJ1ZSwgdGhpcy5hbmNob3JzLCB7XG5cdFx0XHRjbGljazogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0XHR0aGlzLl9vbiggdGhpcy5hbmNob3JzLCBldmVudHMgKTtcblx0XHR0aGlzLl9vbiggdGhpcy50YWJzLCB7IGtleWRvd246IFwiX3RhYktleWRvd25cIiB9ICk7XG5cdFx0dGhpcy5fb24oIHRoaXMucGFuZWxzLCB7IGtleWRvd246IFwiX3BhbmVsS2V5ZG93blwiIH0gKTtcblxuXHRcdHRoaXMuX2ZvY3VzYWJsZSggdGhpcy50YWJzICk7XG5cdFx0dGhpcy5faG92ZXJhYmxlKCB0aGlzLnRhYnMgKTtcblx0fSxcblxuXHRfc2V0dXBIZWlnaHRTdHlsZTogZnVuY3Rpb24oIGhlaWdodFN0eWxlICkge1xuXHRcdHZhciBtYXhIZWlnaHQsXG5cdFx0XHRwYXJlbnQgPSB0aGlzLmVsZW1lbnQucGFyZW50KCk7XG5cblx0XHRpZiAoIGhlaWdodFN0eWxlID09PSBcImZpbGxcIiApIHtcblx0XHRcdG1heEhlaWdodCA9IHBhcmVudC5oZWlnaHQoKTtcblx0XHRcdG1heEhlaWdodCAtPSB0aGlzLmVsZW1lbnQub3V0ZXJIZWlnaHQoKSAtIHRoaXMuZWxlbWVudC5oZWlnaHQoKTtcblxuXHRcdFx0dGhpcy5lbGVtZW50LnNpYmxpbmdzKCBcIjp2aXNpYmxlXCIgKS5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dmFyIGVsZW0gPSAkKCB0aGlzICksXG5cdFx0XHRcdFx0cG9zaXRpb24gPSBlbGVtLmNzcyggXCJwb3NpdGlvblwiICk7XG5cblx0XHRcdFx0aWYgKCBwb3NpdGlvbiA9PT0gXCJhYnNvbHV0ZVwiIHx8IHBvc2l0aW9uID09PSBcImZpeGVkXCIgKSB7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdG1heEhlaWdodCAtPSBlbGVtLm91dGVySGVpZ2h0KCB0cnVlICk7XG5cdFx0XHR9ICk7XG5cblx0XHRcdHRoaXMuZWxlbWVudC5jaGlsZHJlbigpLm5vdCggdGhpcy5wYW5lbHMgKS5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0bWF4SGVpZ2h0IC09ICQoIHRoaXMgKS5vdXRlckhlaWdodCggdHJ1ZSApO1xuXHRcdFx0fSApO1xuXG5cdFx0XHR0aGlzLnBhbmVscy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0JCggdGhpcyApLmhlaWdodCggTWF0aC5tYXgoIDAsIG1heEhlaWdodCAtXG5cdFx0XHRcdFx0JCggdGhpcyApLmlubmVySGVpZ2h0KCkgKyAkKCB0aGlzICkuaGVpZ2h0KCkgKSApO1xuXHRcdFx0fSApXG5cdFx0XHRcdC5jc3MoIFwib3ZlcmZsb3dcIiwgXCJhdXRvXCIgKTtcblx0XHR9IGVsc2UgaWYgKCBoZWlnaHRTdHlsZSA9PT0gXCJhdXRvXCIgKSB7XG5cdFx0XHRtYXhIZWlnaHQgPSAwO1xuXHRcdFx0dGhpcy5wYW5lbHMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdG1heEhlaWdodCA9IE1hdGgubWF4KCBtYXhIZWlnaHQsICQoIHRoaXMgKS5oZWlnaHQoIFwiXCIgKS5oZWlnaHQoKSApO1xuXHRcdFx0fSApLmhlaWdodCggbWF4SGVpZ2h0ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9ldmVudEhhbmRsZXI6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgb3B0aW9ucyA9IHRoaXMub3B0aW9ucyxcblx0XHRcdGFjdGl2ZSA9IHRoaXMuYWN0aXZlLFxuXHRcdFx0YW5jaG9yID0gJCggZXZlbnQuY3VycmVudFRhcmdldCApLFxuXHRcdFx0dGFiID0gYW5jaG9yLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0Y2xpY2tlZElzQWN0aXZlID0gdGFiWyAwIF0gPT09IGFjdGl2ZVsgMCBdLFxuXHRcdFx0Y29sbGFwc2luZyA9IGNsaWNrZWRJc0FjdGl2ZSAmJiBvcHRpb25zLmNvbGxhcHNpYmxlLFxuXHRcdFx0dG9TaG93ID0gY29sbGFwc2luZyA/ICQoKSA6IHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0YWIgKSxcblx0XHRcdHRvSGlkZSA9ICFhY3RpdmUubGVuZ3RoID8gJCgpIDogdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIGFjdGl2ZSApLFxuXHRcdFx0ZXZlbnREYXRhID0ge1xuXHRcdFx0XHRvbGRUYWI6IGFjdGl2ZSxcblx0XHRcdFx0b2xkUGFuZWw6IHRvSGlkZSxcblx0XHRcdFx0bmV3VGFiOiBjb2xsYXBzaW5nID8gJCgpIDogdGFiLFxuXHRcdFx0XHRuZXdQYW5lbDogdG9TaG93XG5cdFx0XHR9O1xuXG5cdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuXHRcdGlmICggdGFiLmhhc0NsYXNzKCBcInVpLXN0YXRlLWRpc2FibGVkXCIgKSB8fFxuXG5cdFx0XHRcdC8vIHRhYiBpcyBhbHJlYWR5IGxvYWRpbmdcblx0XHRcdFx0dGFiLmhhc0NsYXNzKCBcInVpLXRhYnMtbG9hZGluZ1wiICkgfHxcblxuXHRcdFx0XHQvLyBjYW4ndCBzd2l0Y2ggZHVybmluZyBhbiBhbmltYXRpb25cblx0XHRcdFx0dGhpcy5ydW5uaW5nIHx8XG5cblx0XHRcdFx0Ly8gY2xpY2sgb24gYWN0aXZlIGhlYWRlciwgYnV0IG5vdCBjb2xsYXBzaWJsZVxuXHRcdFx0XHQoIGNsaWNrZWRJc0FjdGl2ZSAmJiAhb3B0aW9ucy5jb2xsYXBzaWJsZSApIHx8XG5cblx0XHRcdFx0Ly8gYWxsb3cgY2FuY2VsaW5nIGFjdGl2YXRpb25cblx0XHRcdFx0KCB0aGlzLl90cmlnZ2VyKCBcImJlZm9yZUFjdGl2YXRlXCIsIGV2ZW50LCBldmVudERhdGEgKSA9PT0gZmFsc2UgKSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRvcHRpb25zLmFjdGl2ZSA9IGNvbGxhcHNpbmcgPyBmYWxzZSA6IHRoaXMudGFicy5pbmRleCggdGFiICk7XG5cblx0XHR0aGlzLmFjdGl2ZSA9IGNsaWNrZWRJc0FjdGl2ZSA/ICQoKSA6IHRhYjtcblx0XHRpZiAoIHRoaXMueGhyICkge1xuXHRcdFx0dGhpcy54aHIuYWJvcnQoKTtcblx0XHR9XG5cblx0XHRpZiAoICF0b0hpZGUubGVuZ3RoICYmICF0b1Nob3cubGVuZ3RoICkge1xuXHRcdFx0JC5lcnJvciggXCJqUXVlcnkgVUkgVGFiczogTWlzbWF0Y2hpbmcgZnJhZ21lbnQgaWRlbnRpZmllci5cIiApO1xuXHRcdH1cblxuXHRcdGlmICggdG9TaG93Lmxlbmd0aCApIHtcblx0XHRcdHRoaXMubG9hZCggdGhpcy50YWJzLmluZGV4KCB0YWIgKSwgZXZlbnQgKTtcblx0XHR9XG5cdFx0dGhpcy5fdG9nZ2xlKCBldmVudCwgZXZlbnREYXRhICk7XG5cdH0sXG5cblx0Ly8gSGFuZGxlcyBzaG93L2hpZGUgZm9yIHNlbGVjdGluZyB0YWJzXG5cdF90b2dnbGU6IGZ1bmN0aW9uKCBldmVudCwgZXZlbnREYXRhICkge1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdHRvU2hvdyA9IGV2ZW50RGF0YS5uZXdQYW5lbCxcblx0XHRcdHRvSGlkZSA9IGV2ZW50RGF0YS5vbGRQYW5lbDtcblxuXHRcdHRoaXMucnVubmluZyA9IHRydWU7XG5cblx0XHRmdW5jdGlvbiBjb21wbGV0ZSgpIHtcblx0XHRcdHRoYXQucnVubmluZyA9IGZhbHNlO1xuXHRcdFx0dGhhdC5fdHJpZ2dlciggXCJhY3RpdmF0ZVwiLCBldmVudCwgZXZlbnREYXRhICk7XG5cdFx0fVxuXG5cdFx0ZnVuY3Rpb24gc2hvdygpIHtcblx0XHRcdHRoYXQuX2FkZENsYXNzKCBldmVudERhdGEubmV3VGFiLmNsb3Nlc3QoIFwibGlcIiApLCBcInVpLXRhYnMtYWN0aXZlXCIsIFwidWktc3RhdGUtYWN0aXZlXCIgKTtcblxuXHRcdFx0aWYgKCB0b1Nob3cubGVuZ3RoICYmIHRoYXQub3B0aW9ucy5zaG93ICkge1xuXHRcdFx0XHR0aGF0Ll9zaG93KCB0b1Nob3csIHRoYXQub3B0aW9ucy5zaG93LCBjb21wbGV0ZSApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dG9TaG93LnNob3coKTtcblx0XHRcdFx0Y29tcGxldGUoKTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBTdGFydCBvdXQgYnkgaGlkaW5nLCB0aGVuIHNob3dpbmcsIHRoZW4gY29tcGxldGluZ1xuXHRcdGlmICggdG9IaWRlLmxlbmd0aCAmJiB0aGlzLm9wdGlvbnMuaGlkZSApIHtcblx0XHRcdHRoaXMuX2hpZGUoIHRvSGlkZSwgdGhpcy5vcHRpb25zLmhpZGUsIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR0aGF0Ll9yZW1vdmVDbGFzcyggZXZlbnREYXRhLm9sZFRhYi5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdFx0XHRcInVpLXRhYnMtYWN0aXZlXCIsIFwidWktc3RhdGUtYWN0aXZlXCIgKTtcblx0XHRcdFx0c2hvdygpO1xuXHRcdFx0fSApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggZXZlbnREYXRhLm9sZFRhYi5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdFx0XCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cdFx0XHR0b0hpZGUuaGlkZSgpO1xuXHRcdFx0c2hvdygpO1xuXHRcdH1cblxuXHRcdHRvSGlkZS5hdHRyKCBcImFyaWEtaGlkZGVuXCIsIFwidHJ1ZVwiICk7XG5cdFx0ZXZlbnREYXRhLm9sZFRhYi5hdHRyKCB7XG5cdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJmYWxzZVwiLFxuXHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwiZmFsc2VcIlxuXHRcdH0gKTtcblxuXHRcdC8vIElmIHdlJ3JlIHN3aXRjaGluZyB0YWJzLCByZW1vdmUgdGhlIG9sZCB0YWIgZnJvbSB0aGUgdGFiIG9yZGVyLlxuXHRcdC8vIElmIHdlJ3JlIG9wZW5pbmcgZnJvbSBjb2xsYXBzZWQgc3RhdGUsIHJlbW92ZSB0aGUgcHJldmlvdXMgdGFiIGZyb20gdGhlIHRhYiBvcmRlci5cblx0XHQvLyBJZiB3ZSdyZSBjb2xsYXBzaW5nLCB0aGVuIGtlZXAgdGhlIGNvbGxhcHNpbmcgdGFiIGluIHRoZSB0YWIgb3JkZXIuXG5cdFx0aWYgKCB0b1Nob3cubGVuZ3RoICYmIHRvSGlkZS5sZW5ndGggKSB7XG5cdFx0XHRldmVudERhdGEub2xkVGFiLmF0dHIoIFwidGFiSW5kZXhcIiwgLTEgKTtcblx0XHR9IGVsc2UgaWYgKCB0b1Nob3cubGVuZ3RoICkge1xuXHRcdFx0dGhpcy50YWJzLmZpbHRlciggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHJldHVybiAkKCB0aGlzICkuYXR0ciggXCJ0YWJJbmRleFwiICkgPT09IDA7XG5cdFx0XHR9IClcblx0XHRcdFx0LmF0dHIoIFwidGFiSW5kZXhcIiwgLTEgKTtcblx0XHR9XG5cblx0XHR0b1Nob3cuYXR0ciggXCJhcmlhLWhpZGRlblwiLCBcImZhbHNlXCIgKTtcblx0XHRldmVudERhdGEubmV3VGFiLmF0dHIoIHtcblx0XHRcdFwiYXJpYS1zZWxlY3RlZFwiOiBcInRydWVcIixcblx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcInRydWVcIixcblx0XHRcdHRhYkluZGV4OiAwXG5cdFx0fSApO1xuXHR9LFxuXG5cdF9hY3RpdmF0ZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHZhciBhbmNob3IsXG5cdFx0XHRhY3RpdmUgPSB0aGlzLl9maW5kQWN0aXZlKCBpbmRleCApO1xuXG5cdFx0Ly8gVHJ5aW5nIHRvIGFjdGl2YXRlIHRoZSBhbHJlYWR5IGFjdGl2ZSBwYW5lbFxuXHRcdGlmICggYWN0aXZlWyAwIF0gPT09IHRoaXMuYWN0aXZlWyAwIF0gKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gVHJ5aW5nIHRvIGNvbGxhcHNlLCBzaW11bGF0ZSBhIGNsaWNrIG9uIHRoZSBjdXJyZW50IGFjdGl2ZSBoZWFkZXJcblx0XHRpZiAoICFhY3RpdmUubGVuZ3RoICkge1xuXHRcdFx0YWN0aXZlID0gdGhpcy5hY3RpdmU7XG5cdFx0fVxuXG5cdFx0YW5jaG9yID0gYWN0aXZlLmZpbmQoIFwiLnVpLXRhYnMtYW5jaG9yXCIgKVsgMCBdO1xuXHRcdHRoaXMuX2V2ZW50SGFuZGxlcigge1xuXHRcdFx0dGFyZ2V0OiBhbmNob3IsXG5cdFx0XHRjdXJyZW50VGFyZ2V0OiBhbmNob3IsXG5cdFx0XHRwcmV2ZW50RGVmYXVsdDogJC5ub29wXG5cdFx0fSApO1xuXHR9LFxuXG5cdF9maW5kQWN0aXZlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0cmV0dXJuIGluZGV4ID09PSBmYWxzZSA/ICQoKSA6IHRoaXMudGFicy5lcSggaW5kZXggKTtcblx0fSxcblxuXHRfZ2V0SW5kZXg6IGZ1bmN0aW9uKCBpbmRleCApIHtcblxuXHRcdC8vIG1ldGEtZnVuY3Rpb24gdG8gZ2l2ZSB1c2VycyBvcHRpb24gdG8gcHJvdmlkZSBhIGhyZWYgc3RyaW5nIGluc3RlYWQgb2YgYSBudW1lcmljYWwgaW5kZXguXG5cdFx0aWYgKCB0eXBlb2YgaW5kZXggPT09IFwic3RyaW5nXCIgKSB7XG5cdFx0XHRpbmRleCA9IHRoaXMuYW5jaG9ycy5pbmRleCggdGhpcy5hbmNob3JzLmZpbHRlciggXCJbaHJlZiQ9J1wiICtcblx0XHRcdFx0JC5lc2NhcGVTZWxlY3RvciggaW5kZXggKSArIFwiJ11cIiApICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGluZGV4O1xuXHR9LFxuXG5cdF9kZXN0cm95OiBmdW5jdGlvbigpIHtcblx0XHRpZiAoIHRoaXMueGhyICkge1xuXHRcdFx0dGhpcy54aHIuYWJvcnQoKTtcblx0XHR9XG5cblx0XHR0aGlzLnRhYmxpc3Rcblx0XHRcdC5yZW1vdmVBdHRyKCBcInJvbGVcIiApXG5cdFx0XHQub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlICk7XG5cblx0XHR0aGlzLmFuY2hvcnNcblx0XHRcdC5yZW1vdmVBdHRyKCBcInJvbGUgdGFiSW5kZXhcIiApXG5cdFx0XHQucmVtb3ZlVW5pcXVlSWQoKTtcblxuXHRcdHRoaXMudGFicy5hZGQoIHRoaXMucGFuZWxzICkuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRpZiAoICQuZGF0YSggdGhpcywgXCJ1aS10YWJzLWRlc3Ryb3lcIiApICkge1xuXHRcdFx0XHQkKCB0aGlzICkucmVtb3ZlKCk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHQkKCB0aGlzICkucmVtb3ZlQXR0ciggXCJyb2xlIHRhYkluZGV4IFwiICtcblx0XHRcdFx0XHRcImFyaWEtbGl2ZSBhcmlhLWJ1c3kgYXJpYS1zZWxlY3RlZCBhcmlhLWxhYmVsbGVkYnkgYXJpYS1oaWRkZW4gYXJpYS1leHBhbmRlZFwiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXG5cdFx0dGhpcy50YWJzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0dmFyIGxpID0gJCggdGhpcyApLFxuXHRcdFx0XHRwcmV2ID0gbGkuZGF0YSggXCJ1aS10YWJzLWFyaWEtY29udHJvbHNcIiApO1xuXHRcdFx0aWYgKCBwcmV2ICkge1xuXHRcdFx0XHRsaVxuXHRcdFx0XHRcdC5hdHRyKCBcImFyaWEtY29udHJvbHNcIiwgcHJldiApXG5cdFx0XHRcdFx0LnJlbW92ZURhdGEoIFwidWktdGFicy1hcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGxpLnJlbW92ZUF0dHIoIFwiYXJpYS1jb250cm9sc1wiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5wYW5lbHMuc2hvdygpO1xuXG5cdFx0aWYgKCB0aGlzLm9wdGlvbnMuaGVpZ2h0U3R5bGUgIT09IFwiY29udGVudFwiICkge1xuXHRcdFx0dGhpcy5wYW5lbHMuY3NzKCBcImhlaWdodFwiLCBcIlwiICk7XG5cdFx0fVxuXHR9LFxuXG5cdGVuYWJsZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHZhciBkaXNhYmxlZCA9IHRoaXMub3B0aW9ucy5kaXNhYmxlZDtcblx0XHRpZiAoIGRpc2FibGVkID09PSBmYWxzZSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRpZiAoIGluZGV4ID09PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRkaXNhYmxlZCA9IGZhbHNlO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbmRleCA9IHRoaXMuX2dldEluZGV4KCBpbmRleCApO1xuXHRcdFx0aWYgKCBBcnJheS5pc0FycmF5KCBkaXNhYmxlZCApICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9ICQubWFwKCBkaXNhYmxlZCwgZnVuY3Rpb24oIG51bSApIHtcblx0XHRcdFx0XHRyZXR1cm4gbnVtICE9PSBpbmRleCA/IG51bSA6IG51bGw7XG5cdFx0XHRcdH0gKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGRpc2FibGVkID0gJC5tYXAoIHRoaXMudGFicywgZnVuY3Rpb24oIGxpLCBudW0gKSB7XG5cdFx0XHRcdFx0cmV0dXJuIG51bSAhPT0gaW5kZXggPyBudW0gOiBudWxsO1xuXHRcdFx0XHR9ICk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCBkaXNhYmxlZCApO1xuXHR9LFxuXG5cdGRpc2FibGU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHR2YXIgZGlzYWJsZWQgPSB0aGlzLm9wdGlvbnMuZGlzYWJsZWQ7XG5cdFx0aWYgKCBkaXNhYmxlZCA9PT0gdHJ1ZSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRpZiAoIGluZGV4ID09PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRkaXNhYmxlZCA9IHRydWU7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGluZGV4ID0gdGhpcy5fZ2V0SW5kZXgoIGluZGV4ICk7XG5cdFx0XHRpZiAoICQuaW5BcnJheSggaW5kZXgsIGRpc2FibGVkICkgIT09IC0xICkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIGRpc2FibGVkICkgKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gJC5tZXJnZSggWyBpbmRleCBdLCBkaXNhYmxlZCApLnNvcnQoKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGRpc2FibGVkID0gWyBpbmRleCBdO1xuXHRcdFx0fVxuXHRcdH1cblx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggZGlzYWJsZWQgKTtcblx0fSxcblxuXHRsb2FkOiBmdW5jdGlvbiggaW5kZXgsIGV2ZW50ICkge1xuXHRcdGluZGV4ID0gdGhpcy5fZ2V0SW5kZXgoIGluZGV4ICk7XG5cdFx0dmFyIHRoYXQgPSB0aGlzLFxuXHRcdFx0dGFiID0gdGhpcy50YWJzLmVxKCBpbmRleCApLFxuXHRcdFx0YW5jaG9yID0gdGFiLmZpbmQoIFwiLnVpLXRhYnMtYW5jaG9yXCIgKSxcblx0XHRcdHBhbmVsID0gdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRhYiApLFxuXHRcdFx0ZXZlbnREYXRhID0ge1xuXHRcdFx0XHR0YWI6IHRhYixcblx0XHRcdFx0cGFuZWw6IHBhbmVsXG5cdFx0XHR9LFxuXHRcdFx0Y29tcGxldGUgPSBmdW5jdGlvbigganFYSFIsIHN0YXR1cyApIHtcblx0XHRcdFx0aWYgKCBzdGF0dXMgPT09IFwiYWJvcnRcIiApIHtcblx0XHRcdFx0XHR0aGF0LnBhbmVscy5zdG9wKCBmYWxzZSwgdHJ1ZSApO1xuXHRcdFx0XHR9XG5cblx0XHRcdFx0dGhhdC5fcmVtb3ZlQ2xhc3MoIHRhYiwgXCJ1aS10YWJzLWxvYWRpbmdcIiApO1xuXHRcdFx0XHRwYW5lbC5yZW1vdmVBdHRyKCBcImFyaWEtYnVzeVwiICk7XG5cblx0XHRcdFx0aWYgKCBqcVhIUiA9PT0gdGhhdC54aHIgKSB7XG5cdFx0XHRcdFx0ZGVsZXRlIHRoYXQueGhyO1xuXHRcdFx0XHR9XG5cdFx0XHR9O1xuXG5cdFx0Ly8gTm90IHJlbW90ZVxuXHRcdGlmICggdGhpcy5faXNMb2NhbCggYW5jaG9yWyAwIF0gKSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHR0aGlzLnhociA9ICQuYWpheCggdGhpcy5fYWpheFNldHRpbmdzKCBhbmNob3IsIGV2ZW50LCBldmVudERhdGEgKSApO1xuXG5cdFx0Ly8gU3VwcG9ydDogalF1ZXJ5IDwxLjhcblx0XHQvLyBqUXVlcnkgPDEuOCByZXR1cm5zIGZhbHNlIGlmIHRoZSByZXF1ZXN0IGlzIGNhbmNlbGVkIGluIGJlZm9yZVNlbmQsXG5cdFx0Ly8gYnV0IGFzIG9mIDEuOCwgJC5hamF4KCkgYWx3YXlzIHJldHVybnMgYSBqcVhIUiBvYmplY3QuXG5cdFx0aWYgKCB0aGlzLnhociAmJiB0aGlzLnhoci5zdGF0dXNUZXh0ICE9PSBcImNhbmNlbGVkXCIgKSB7XG5cdFx0XHR0aGlzLl9hZGRDbGFzcyggdGFiLCBcInVpLXRhYnMtbG9hZGluZ1wiICk7XG5cdFx0XHRwYW5lbC5hdHRyKCBcImFyaWEtYnVzeVwiLCBcInRydWVcIiApO1xuXG5cdFx0XHR0aGlzLnhoclxuXHRcdFx0XHQuZG9uZSggZnVuY3Rpb24oIHJlc3BvbnNlLCBzdGF0dXMsIGpxWEhSICkge1xuXG5cdFx0XHRcdFx0Ly8gc3VwcG9ydDogalF1ZXJ5IDwxLjhcblx0XHRcdFx0XHQvLyBodHRwOi8vYnVncy5qcXVlcnkuY29tL3RpY2tldC8xMTc3OFxuXHRcdFx0XHRcdHNldFRpbWVvdXQoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRcdFx0cGFuZWwuaHRtbCggcmVzcG9uc2UgKTtcblx0XHRcdFx0XHRcdHRoYXQuX3RyaWdnZXIoIFwibG9hZFwiLCBldmVudCwgZXZlbnREYXRhICk7XG5cblx0XHRcdFx0XHRcdGNvbXBsZXRlKCBqcVhIUiwgc3RhdHVzICk7XG5cdFx0XHRcdFx0fSwgMSApO1xuXHRcdFx0XHR9IClcblx0XHRcdFx0LmZhaWwoIGZ1bmN0aW9uKCBqcVhIUiwgc3RhdHVzICkge1xuXG5cdFx0XHRcdFx0Ly8gc3VwcG9ydDogalF1ZXJ5IDwxLjhcblx0XHRcdFx0XHQvLyBodHRwOi8vYnVncy5qcXVlcnkuY29tL3RpY2tldC8xMTc3OFxuXHRcdFx0XHRcdHNldFRpbWVvdXQoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRcdFx0Y29tcGxldGUoIGpxWEhSLCBzdGF0dXMgKTtcblx0XHRcdFx0XHR9LCAxICk7XG5cdFx0XHRcdH0gKTtcblx0XHR9XG5cdH0sXG5cblx0X2FqYXhTZXR0aW5nczogZnVuY3Rpb24oIGFuY2hvciwgZXZlbnQsIGV2ZW50RGF0YSApIHtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cdFx0cmV0dXJuIHtcblxuXHRcdFx0Ly8gU3VwcG9ydDogSUUgPDExIG9ubHlcblx0XHRcdC8vIFN0cmlwIGFueSBoYXNoIHRoYXQgZXhpc3RzIHRvIHByZXZlbnQgZXJyb3JzIHdpdGggdGhlIEFqYXggcmVxdWVzdFxuXHRcdFx0dXJsOiBhbmNob3IuYXR0ciggXCJocmVmXCIgKS5yZXBsYWNlKCAvIy4qJC8sIFwiXCIgKSxcblx0XHRcdGJlZm9yZVNlbmQ6IGZ1bmN0aW9uKCBqcVhIUiwgc2V0dGluZ3MgKSB7XG5cdFx0XHRcdHJldHVybiB0aGF0Ll90cmlnZ2VyKCBcImJlZm9yZUxvYWRcIiwgZXZlbnQsXG5cdFx0XHRcdFx0JC5leHRlbmQoIHsganFYSFI6IGpxWEhSLCBhamF4U2V0dGluZ3M6IHNldHRpbmdzIH0sIGV2ZW50RGF0YSApICk7XG5cdFx0XHR9XG5cdFx0fTtcblx0fSxcblxuXHRfZ2V0UGFuZWxGb3JUYWI6IGZ1bmN0aW9uKCB0YWIgKSB7XG5cdFx0dmFyIGlkID0gJCggdGFiICkuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRyZXR1cm4gdGhpcy5lbGVtZW50LmZpbmQoIHRoaXMuX3Nhbml0aXplU2VsZWN0b3IoIFwiI1wiICsgaWQgKSApO1xuXHR9XG59ICk7XG5cbi8vIERFUFJFQ0FURURcbi8vIFRPRE86IFN3aXRjaCByZXR1cm4gYmFjayB0byB3aWRnZXQgZGVjbGFyYXRpb24gYXQgdG9wIG9mIGZpbGUgd2hlbiB0aGlzIGlzIHJlbW92ZWRcbmlmICggJC51aUJhY2tDb21wYXQgIT09IGZhbHNlICkge1xuXG5cdC8vIEJhY2tjb21wYXQgZm9yIHVpLXRhYiBjbGFzcyAobm93IHVpLXRhYnMtdGFiKVxuXHQkLndpZGdldCggXCJ1aS50YWJzXCIsICQudWkudGFicywge1xuXHRcdF9wcm9jZXNzVGFiczogZnVuY3Rpb24oKSB7XG5cdFx0XHR0aGlzLl9zdXBlckFwcGx5KCBhcmd1bWVudHMgKTtcblx0XHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnRhYnMsIFwidWktdGFiXCIgKTtcblx0XHR9XG5cdH0gKTtcbn1cblxucmV0dXJuICQudWkudGFicztcblxufSApO1xuIiwiLyohIG5wbS5pbS9vYmplY3QtZml0LWltYWdlcyAzLjIuNCAqL1xuJ3VzZSBzdHJpY3QnO1xuXG52YXIgT0ZJID0gJ2JmcmVkLWl0Om9iamVjdC1maXQtaW1hZ2VzJztcbnZhciBwcm9wUmVnZXggPSAvKG9iamVjdC1maXR8b2JqZWN0LXBvc2l0aW9uKVxccyo6XFxzKihbLS5cXHdcXHMlXSspL2c7XG52YXIgdGVzdEltZyA9IHR5cGVvZiBJbWFnZSA9PT0gJ3VuZGVmaW5lZCcgPyB7c3R5bGU6IHsnb2JqZWN0LXBvc2l0aW9uJzogMX19IDogbmV3IEltYWdlKCk7XG52YXIgc3VwcG9ydHNPYmplY3RGaXQgPSAnb2JqZWN0LWZpdCcgaW4gdGVzdEltZy5zdHlsZTtcbnZhciBzdXBwb3J0c09iamVjdFBvc2l0aW9uID0gJ29iamVjdC1wb3NpdGlvbicgaW4gdGVzdEltZy5zdHlsZTtcbnZhciBzdXBwb3J0c09GSSA9ICdiYWNrZ3JvdW5kLXNpemUnIGluIHRlc3RJbWcuc3R5bGU7XG52YXIgc3VwcG9ydHNDdXJyZW50U3JjID0gdHlwZW9mIHRlc3RJbWcuY3VycmVudFNyYyA9PT0gJ3N0cmluZyc7XG52YXIgbmF0aXZlR2V0QXR0cmlidXRlID0gdGVzdEltZy5nZXRBdHRyaWJ1dGU7XG52YXIgbmF0aXZlU2V0QXR0cmlidXRlID0gdGVzdEltZy5zZXRBdHRyaWJ1dGU7XG52YXIgYXV0b01vZGVFbmFibGVkID0gZmFsc2U7XG5cbmZ1bmN0aW9uIGNyZWF0ZVBsYWNlaG9sZGVyKHcsIGgpIHtcblx0cmV0dXJuIChcImRhdGE6aW1hZ2Uvc3ZnK3htbCwlM0NzdmcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyB3aWR0aD0nXCIgKyB3ICsgXCInIGhlaWdodD0nXCIgKyBoICsgXCInJTNFJTNDL3N2ZyUzRVwiKTtcbn1cblxuZnVuY3Rpb24gcG9seWZpbGxDdXJyZW50U3JjKGVsKSB7XG5cdGlmIChlbC5zcmNzZXQgJiYgIXN1cHBvcnRzQ3VycmVudFNyYyAmJiB3aW5kb3cucGljdHVyZWZpbGwpIHtcblx0XHR2YXIgcGYgPSB3aW5kb3cucGljdHVyZWZpbGwuXztcblx0XHQvLyBwYXJzZSBzcmNzZXQgd2l0aCBwaWN0dXJlZmlsbCB3aGVyZSBjdXJyZW50U3JjIGlzbid0IGF2YWlsYWJsZVxuXHRcdGlmICghZWxbcGYubnNdIHx8ICFlbFtwZi5uc10uZXZhbGVkKSB7XG5cdFx0XHQvLyBmb3JjZSBzeW5jaHJvbm91cyBzcmNzZXQgcGFyc2luZ1xuXHRcdFx0cGYuZmlsbEltZyhlbCwge3Jlc2VsZWN0OiB0cnVlfSk7XG5cdFx0fVxuXG5cdFx0aWYgKCFlbFtwZi5uc10uY3VyU3JjKSB7XG5cdFx0XHQvLyBmb3JjZSBwaWN0dXJlZmlsbCB0byBwYXJzZSBzcmNzZXRcblx0XHRcdGVsW3BmLm5zXS5zdXBwb3J0ZWQgPSBmYWxzZTtcblx0XHRcdHBmLmZpbGxJbWcoZWwsIHtyZXNlbGVjdDogdHJ1ZX0pO1xuXHRcdH1cblxuXHRcdC8vIHJldHJpZXZlIHBhcnNlZCBjdXJyZW50U3JjLCBpZiBhbnlcblx0XHRlbC5jdXJyZW50U3JjID0gZWxbcGYubnNdLmN1clNyYyB8fCBlbC5zcmM7XG5cdH1cbn1cblxuZnVuY3Rpb24gZ2V0U3R5bGUoZWwpIHtcblx0dmFyIHN0eWxlID0gZ2V0Q29tcHV0ZWRTdHlsZShlbCkuZm9udEZhbWlseTtcblx0dmFyIHBhcnNlZDtcblx0dmFyIHByb3BzID0ge307XG5cdHdoaWxlICgocGFyc2VkID0gcHJvcFJlZ2V4LmV4ZWMoc3R5bGUpKSAhPT0gbnVsbCkge1xuXHRcdHByb3BzW3BhcnNlZFsxXV0gPSBwYXJzZWRbMl07XG5cdH1cblx0cmV0dXJuIHByb3BzO1xufVxuXG5mdW5jdGlvbiBzZXRQbGFjZWhvbGRlcihpbWcsIHdpZHRoLCBoZWlnaHQpIHtcblx0Ly8gRGVmYXVsdDogZmlsbCB3aWR0aCwgbm8gaGVpZ2h0XG5cdHZhciBwbGFjZWhvbGRlciA9IGNyZWF0ZVBsYWNlaG9sZGVyKHdpZHRoIHx8IDEsIGhlaWdodCB8fCAwKTtcblxuXHQvLyBPbmx5IHNldCBwbGFjZWhvbGRlciBpZiBpdCdzIGRpZmZlcmVudFxuXHRpZiAobmF0aXZlR2V0QXR0cmlidXRlLmNhbGwoaW1nLCAnc3JjJykgIT09IHBsYWNlaG9sZGVyKSB7XG5cdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoaW1nLCAnc3JjJywgcGxhY2Vob2xkZXIpO1xuXHR9XG59XG5cbmZ1bmN0aW9uIG9uSW1hZ2VSZWFkeShpbWcsIGNhbGxiYWNrKSB7XG5cdC8vIG5hdHVyYWxXaWR0aCBpcyBvbmx5IGF2YWlsYWJsZSB3aGVuIHRoZSBpbWFnZSBoZWFkZXJzIGFyZSBsb2FkZWQsXG5cdC8vIHRoaXMgbG9vcCB3aWxsIHBvbGwgaXQgZXZlcnkgMTAwbXMuXG5cdGlmIChpbWcubmF0dXJhbFdpZHRoKSB7XG5cdFx0Y2FsbGJhY2soaW1nKTtcblx0fSBlbHNlIHtcblx0XHRzZXRUaW1lb3V0KG9uSW1hZ2VSZWFkeSwgMTAwLCBpbWcsIGNhbGxiYWNrKTtcblx0fVxufVxuXG5mdW5jdGlvbiBmaXhPbmUoZWwpIHtcblx0dmFyIHN0eWxlID0gZ2V0U3R5bGUoZWwpO1xuXHR2YXIgb2ZpID0gZWxbT0ZJXTtcblx0c3R5bGVbJ29iamVjdC1maXQnXSA9IHN0eWxlWydvYmplY3QtZml0J10gfHwgJ2ZpbGwnOyAvLyBkZWZhdWx0IHZhbHVlXG5cblx0Ly8gQXZvaWQgcnVubmluZyB3aGVyZSB1bm5lY2Vzc2FyeSwgdW5sZXNzIE9GSSBoYWQgYWxyZWFkeSBkb25lIGl0cyBkZWVkXG5cdGlmICghb2ZpLmltZykge1xuXHRcdC8vIGZpbGwgaXMgdGhlIGRlZmF1bHQgYmVoYXZpb3Igc28gbm8gYWN0aW9uIGlzIG5lY2Vzc2FyeVxuXHRcdGlmIChzdHlsZVsnb2JqZWN0LWZpdCddID09PSAnZmlsbCcpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBXaGVyZSBvYmplY3QtZml0IGlzIHN1cHBvcnRlZCBhbmQgb2JqZWN0LXBvc2l0aW9uIGlzbid0IChTYWZhcmkgPCAxMClcblx0XHRpZiAoXG5cdFx0XHQhb2ZpLnNraXBUZXN0ICYmIC8vIHVubGVzcyB1c2VyIHdhbnRzIHRvIGFwcGx5IHJlZ2FyZGxlc3Mgb2YgYnJvd3NlciBzdXBwb3J0XG5cdFx0XHRzdXBwb3J0c09iamVjdEZpdCAmJiAvLyBpZiBicm93c2VyIGFscmVhZHkgc3VwcG9ydHMgb2JqZWN0LWZpdFxuXHRcdFx0IXN0eWxlWydvYmplY3QtcG9zaXRpb24nXSAvLyB1bmxlc3Mgb2JqZWN0LXBvc2l0aW9uIGlzIHVzZWRcblx0XHQpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdH1cblxuXHQvLyBrZWVwIGEgY2xvbmUgaW4gbWVtb3J5IHdoaWxlIHJlc2V0dGluZyB0aGUgb3JpZ2luYWwgdG8gYSBibGFua1xuXHRpZiAoIW9maS5pbWcpIHtcblx0XHRvZmkuaW1nID0gbmV3IEltYWdlKGVsLndpZHRoLCBlbC5oZWlnaHQpO1xuXHRcdG9maS5pbWcuc3Jjc2V0ID0gbmF0aXZlR2V0QXR0cmlidXRlLmNhbGwoZWwsIFwiZGF0YS1vZmktc3Jjc2V0XCIpIHx8IGVsLnNyY3NldDtcblx0XHRvZmkuaW1nLnNyYyA9IG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY1wiKSB8fCBlbC5zcmM7XG5cblx0XHQvLyBwcmVzZXJ2ZSBmb3IgYW55IGZ1dHVyZSBjbG9uZU5vZGUgY2FsbHNcblx0XHQvLyBodHRwczovL2dpdGh1Yi5jb20vYmZyZWQtaXQvb2JqZWN0LWZpdC1pbWFnZXMvaXNzdWVzLzUzXG5cdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZWwsIFwiZGF0YS1vZmktc3JjXCIsIGVsLnNyYyk7XG5cdFx0aWYgKGVsLnNyY3NldCkge1xuXHRcdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZWwsIFwiZGF0YS1vZmktc3Jjc2V0XCIsIGVsLnNyY3NldCk7XG5cdFx0fVxuXG5cdFx0c2V0UGxhY2Vob2xkZXIoZWwsIGVsLm5hdHVyYWxXaWR0aCB8fCBlbC53aWR0aCwgZWwubmF0dXJhbEhlaWdodCB8fCBlbC5oZWlnaHQpO1xuXG5cdFx0Ly8gcmVtb3ZlIHNyY3NldCBiZWNhdXNlIGl0IG92ZXJyaWRlcyBzcmNcblx0XHRpZiAoZWwuc3Jjc2V0KSB7XG5cdFx0XHRlbC5zcmNzZXQgPSAnJztcblx0XHR9XG5cdFx0dHJ5IHtcblx0XHRcdGtlZXBTcmNVc2FibGUoZWwpO1xuXHRcdH0gY2F0Y2ggKGVycikge1xuXHRcdFx0aWYgKHdpbmRvdy5jb25zb2xlKSB7XG5cdFx0XHRcdGNvbnNvbGUud2FybignaHR0cHM6Ly9iaXQubHkvb2ZpLW9sZC1icm93c2VyJyk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cblx0cG9seWZpbGxDdXJyZW50U3JjKG9maS5pbWcpO1xuXG5cdGVsLnN0eWxlLmJhY2tncm91bmRJbWFnZSA9IFwidXJsKFxcXCJcIiArICgob2ZpLmltZy5jdXJyZW50U3JjIHx8IG9maS5pbWcuc3JjKS5yZXBsYWNlKC9cIi9nLCAnXFxcXFwiJykpICsgXCJcXFwiKVwiO1xuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kUG9zaXRpb24gPSBzdHlsZVsnb2JqZWN0LXBvc2l0aW9uJ10gfHwgJ2NlbnRlcic7XG5cdGVsLnN0eWxlLmJhY2tncm91bmRSZXBlYXQgPSAnbm8tcmVwZWF0Jztcblx0ZWwuc3R5bGUuYmFja2dyb3VuZE9yaWdpbiA9ICdjb250ZW50LWJveCc7XG5cblx0aWYgKC9zY2FsZS1kb3duLy50ZXN0KHN0eWxlWydvYmplY3QtZml0J10pKSB7XG5cdFx0b25JbWFnZVJlYWR5KG9maS5pbWcsIGZ1bmN0aW9uICgpIHtcblx0XHRcdGlmIChvZmkuaW1nLm5hdHVyYWxXaWR0aCA+IGVsLndpZHRoIHx8IG9maS5pbWcubmF0dXJhbEhlaWdodCA+IGVsLmhlaWdodCkge1xuXHRcdFx0XHRlbC5zdHlsZS5iYWNrZ3JvdW5kU2l6ZSA9ICdjb250YWluJztcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGVsLnN0eWxlLmJhY2tncm91bmRTaXplID0gJ2F1dG8nO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHR9IGVsc2Uge1xuXHRcdGVsLnN0eWxlLmJhY2tncm91bmRTaXplID0gc3R5bGVbJ29iamVjdC1maXQnXS5yZXBsYWNlKCdub25lJywgJ2F1dG8nKS5yZXBsYWNlKCdmaWxsJywgJzEwMCUgMTAwJScpO1xuXHR9XG5cblx0b25JbWFnZVJlYWR5KG9maS5pbWcsIGZ1bmN0aW9uIChpbWcpIHtcblx0XHRzZXRQbGFjZWhvbGRlcihlbCwgaW1nLm5hdHVyYWxXaWR0aCwgaW1nLm5hdHVyYWxIZWlnaHQpO1xuXHR9KTtcbn1cblxuZnVuY3Rpb24ga2VlcFNyY1VzYWJsZShlbCkge1xuXHR2YXIgZGVzY3JpcHRvcnMgPSB7XG5cdFx0Z2V0OiBmdW5jdGlvbiBnZXQocHJvcCkge1xuXHRcdFx0cmV0dXJuIGVsW09GSV0uaW1nW3Byb3AgPyBwcm9wIDogJ3NyYyddO1xuXHRcdH0sXG5cdFx0c2V0OiBmdW5jdGlvbiBzZXQodmFsdWUsIHByb3ApIHtcblx0XHRcdGVsW09GSV0uaW1nW3Byb3AgPyBwcm9wIDogJ3NyYyddID0gdmFsdWU7XG5cdFx0XHRuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChlbCwgKFwiZGF0YS1vZmktXCIgKyBwcm9wKSwgdmFsdWUpOyAvLyBwcmVzZXJ2ZSBmb3IgYW55IGZ1dHVyZSBjbG9uZU5vZGVcblx0XHRcdGZpeE9uZShlbCk7XG5cdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0fVxuXHR9O1xuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZWwsICdzcmMnLCBkZXNjcmlwdG9ycyk7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShlbCwgJ2N1cnJlbnRTcmMnLCB7XG5cdFx0Z2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBkZXNjcmlwdG9ycy5nZXQoJ2N1cnJlbnRTcmMnKTsgfVxuXHR9KTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGVsLCAnc3Jjc2V0Jywge1xuXHRcdGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZGVzY3JpcHRvcnMuZ2V0KCdzcmNzZXQnKTsgfSxcblx0XHRzZXQ6IGZ1bmN0aW9uIChzcykgeyByZXR1cm4gZGVzY3JpcHRvcnMuc2V0KHNzLCAnc3Jjc2V0Jyk7IH1cblx0fSk7XG59XG5cbmZ1bmN0aW9uIGhpamFja0F0dHJpYnV0ZXMoKSB7XG5cdGZ1bmN0aW9uIGdldE9maUltYWdlTWF5YmUoZWwsIG5hbWUpIHtcblx0XHRyZXR1cm4gZWxbT0ZJXSAmJiBlbFtPRkldLmltZyAmJiAobmFtZSA9PT0gJ3NyYycgfHwgbmFtZSA9PT0gJ3NyY3NldCcpID8gZWxbT0ZJXS5pbWcgOiBlbDtcblx0fVxuXHRpZiAoIXN1cHBvcnRzT2JqZWN0UG9zaXRpb24pIHtcblx0XHRIVE1MSW1hZ2VFbGVtZW50LnByb3RvdHlwZS5nZXRBdHRyaWJ1dGUgPSBmdW5jdGlvbiAobmFtZSkge1xuXHRcdFx0cmV0dXJuIG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGdldE9maUltYWdlTWF5YmUodGhpcywgbmFtZSksIG5hbWUpO1xuXHRcdH07XG5cblx0XHRIVE1MSW1hZ2VFbGVtZW50LnByb3RvdHlwZS5zZXRBdHRyaWJ1dGUgPSBmdW5jdGlvbiAobmFtZSwgdmFsdWUpIHtcblx0XHRcdHJldHVybiBuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChnZXRPZmlJbWFnZU1heWJlKHRoaXMsIG5hbWUpLCBuYW1lLCBTdHJpbmcodmFsdWUpKTtcblx0XHR9O1xuXHR9XG59XG5cbmZ1bmN0aW9uIGZpeChpbWdzLCBvcHRzKSB7XG5cdHZhciBzdGFydEF1dG9Nb2RlID0gIWF1dG9Nb2RlRW5hYmxlZCAmJiAhaW1ncztcblx0b3B0cyA9IG9wdHMgfHwge307XG5cdGltZ3MgPSBpbWdzIHx8ICdpbWcnO1xuXG5cdGlmICgoc3VwcG9ydHNPYmplY3RQb3NpdGlvbiAmJiAhb3B0cy5za2lwVGVzdCkgfHwgIXN1cHBvcnRzT0ZJKSB7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9XG5cblx0Ly8gdXNlIGltZ3MgYXMgYSBzZWxlY3RvciBvciBqdXN0IHNlbGVjdCBhbGwgaW1hZ2VzXG5cdGlmIChpbWdzID09PSAnaW1nJykge1xuXHRcdGltZ3MgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZSgnaW1nJyk7XG5cdH0gZWxzZSBpZiAodHlwZW9mIGltZ3MgPT09ICdzdHJpbmcnKSB7XG5cdFx0aW1ncyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoaW1ncyk7XG5cdH0gZWxzZSBpZiAoISgnbGVuZ3RoJyBpbiBpbWdzKSkge1xuXHRcdGltZ3MgPSBbaW1nc107XG5cdH1cblxuXHQvLyBhcHBseSBmaXggdG8gYWxsXG5cdGZvciAodmFyIGkgPSAwOyBpIDwgaW1ncy5sZW5ndGg7IGkrKykge1xuXHRcdGltZ3NbaV1bT0ZJXSA9IGltZ3NbaV1bT0ZJXSB8fCB7XG5cdFx0XHRza2lwVGVzdDogb3B0cy5za2lwVGVzdFxuXHRcdH07XG5cdFx0Zml4T25lKGltZ3NbaV0pO1xuXHR9XG5cblx0aWYgKHN0YXJ0QXV0b01vZGUpIHtcblx0XHRkb2N1bWVudC5ib2R5LmFkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCBmdW5jdGlvbiAoZSkge1xuXHRcdFx0aWYgKGUudGFyZ2V0LnRhZ05hbWUgPT09ICdJTUcnKSB7XG5cdFx0XHRcdGZpeChlLnRhcmdldCwge1xuXHRcdFx0XHRcdHNraXBUZXN0OiBvcHRzLnNraXBUZXN0XG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdH0sIHRydWUpO1xuXHRcdGF1dG9Nb2RlRW5hYmxlZCA9IHRydWU7XG5cdFx0aW1ncyA9ICdpbWcnOyAvLyByZXNldCB0byBhIGdlbmVyaWMgc2VsZWN0b3IgZm9yIHdhdGNoTVFcblx0fVxuXG5cdC8vIGlmIHJlcXVlc3RlZCwgd2F0Y2ggbWVkaWEgcXVlcmllcyBmb3Igb2JqZWN0LWZpdCBjaGFuZ2Vcblx0aWYgKG9wdHMud2F0Y2hNUSkge1xuXHRcdHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBmaXguYmluZChudWxsLCBpbWdzLCB7XG5cdFx0XHRza2lwVGVzdDogb3B0cy5za2lwVGVzdFxuXHRcdH0pKTtcblx0fVxufVxuXG5maXguc3VwcG9ydHNPYmplY3RGaXQgPSBzdXBwb3J0c09iamVjdEZpdDtcbmZpeC5zdXBwb3J0c09iamVjdFBvc2l0aW9uID0gc3VwcG9ydHNPYmplY3RQb3NpdGlvbjtcblxuaGlqYWNrQXR0cmlidXRlcygpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZpeDtcbiIsIi8qXG4gICAgIF8gXyAgICAgIF8gICAgICAgX1xuIF9fX3wgKF8pIF9fX3wgfCBfXyAgKF8pX19fXG4vIF9ffCB8IHwvIF9ffCB8LyAvICB8IC8gX198XG5cXF9fIFxcIHwgfCAoX198ICAgPCBfIHwgXFxfXyBcXFxufF9fXy9ffF98XFxfX198X3xcXF8oXykvIHxfX18vXG4gICAgICAgICAgICAgICAgICAgfF9fL1xuXG4gVmVyc2lvbjogMS44LjFcbiAgQXV0aG9yOiBLZW4gV2hlZWxlclxuIFdlYnNpdGU6IGh0dHA6Ly9rZW53aGVlbGVyLmdpdGh1Yi5pb1xuICAgIERvY3M6IGh0dHA6Ly9rZW53aGVlbGVyLmdpdGh1Yi5pby9zbGlja1xuICAgIFJlcG86IGh0dHA6Ly9naXRodWIuY29tL2tlbndoZWVsZXIvc2xpY2tcbiAgSXNzdWVzOiBodHRwOi8vZ2l0aHViLmNvbS9rZW53aGVlbGVyL3NsaWNrL2lzc3Vlc1xuXG4gKi9cbi8qIGdsb2JhbCB3aW5kb3csIGRvY3VtZW50LCBkZWZpbmUsIGpRdWVyeSwgc2V0SW50ZXJ2YWwsIGNsZWFySW50ZXJ2YWwgKi9cbjsoZnVuY3Rpb24oZmFjdG9yeSkge1xuICAgICd1c2Ugc3RyaWN0JztcbiAgICBpZiAodHlwZW9mIGRlZmluZSA9PT0gJ2Z1bmN0aW9uJyAmJiBkZWZpbmUuYW1kKSB7XG4gICAgICAgIGRlZmluZShbJ2pxdWVyeSddLCBmYWN0b3J5KTtcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiBleHBvcnRzICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBtb2R1bGUuZXhwb3J0cyA9IGZhY3RvcnkocmVxdWlyZSgnanF1ZXJ5JykpO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIGZhY3RvcnkoalF1ZXJ5KTtcbiAgICB9XG5cbn0oZnVuY3Rpb24oJCkge1xuICAgICd1c2Ugc3RyaWN0JztcbiAgICB2YXIgU2xpY2sgPSB3aW5kb3cuU2xpY2sgfHwge307XG5cbiAgICBTbGljayA9IChmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgaW5zdGFuY2VVaWQgPSAwO1xuXG4gICAgICAgIGZ1bmN0aW9uIFNsaWNrKGVsZW1lbnQsIHNldHRpbmdzKSB7XG5cbiAgICAgICAgICAgIHZhciBfID0gdGhpcywgZGF0YVNldHRpbmdzO1xuXG4gICAgICAgICAgICBfLmRlZmF1bHRzID0ge1xuICAgICAgICAgICAgICAgIGFjY2Vzc2liaWxpdHk6IHRydWUsXG4gICAgICAgICAgICAgICAgYWRhcHRpdmVIZWlnaHQ6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGFwcGVuZEFycm93czogJChlbGVtZW50KSxcbiAgICAgICAgICAgICAgICBhcHBlbmREb3RzOiAkKGVsZW1lbnQpLFxuICAgICAgICAgICAgICAgIGFycm93czogdHJ1ZSxcbiAgICAgICAgICAgICAgICBhc05hdkZvcjogbnVsbCxcbiAgICAgICAgICAgICAgICBwcmV2QXJyb3c6ICc8YnV0dG9uIGNsYXNzPVwic2xpY2stcHJldlwiIGFyaWEtbGFiZWw9XCJQcmV2aW91c1wiIHR5cGU9XCJidXR0b25cIj5QcmV2aW91czwvYnV0dG9uPicsXG4gICAgICAgICAgICAgICAgbmV4dEFycm93OiAnPGJ1dHRvbiBjbGFzcz1cInNsaWNrLW5leHRcIiBhcmlhLWxhYmVsPVwiTmV4dFwiIHR5cGU9XCJidXR0b25cIj5OZXh0PC9idXR0b24+JyxcbiAgICAgICAgICAgICAgICBhdXRvcGxheTogZmFsc2UsXG4gICAgICAgICAgICAgICAgYXV0b3BsYXlTcGVlZDogMzAwMCxcbiAgICAgICAgICAgICAgICBjZW50ZXJNb2RlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBjZW50ZXJQYWRkaW5nOiAnNTBweCcsXG4gICAgICAgICAgICAgICAgY3NzRWFzZTogJ2Vhc2UnLFxuICAgICAgICAgICAgICAgIGN1c3RvbVBhZ2luZzogZnVuY3Rpb24oc2xpZGVyLCBpKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiAkKCc8YnV0dG9uIHR5cGU9XCJidXR0b25cIiAvPicpLnRleHQoaSArIDEpO1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZG90czogZmFsc2UsXG4gICAgICAgICAgICAgICAgZG90c0NsYXNzOiAnc2xpY2stZG90cycsXG4gICAgICAgICAgICAgICAgZHJhZ2dhYmxlOiB0cnVlLFxuICAgICAgICAgICAgICAgIGVhc2luZzogJ2xpbmVhcicsXG4gICAgICAgICAgICAgICAgZWRnZUZyaWN0aW9uOiAwLjM1LFxuICAgICAgICAgICAgICAgIGZhZGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGZvY3VzT25TZWxlY3Q6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGZvY3VzT25DaGFuZ2U6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGluZmluaXRlOiB0cnVlLFxuICAgICAgICAgICAgICAgIGluaXRpYWxTbGlkZTogMCxcbiAgICAgICAgICAgICAgICBsYXp5TG9hZDogJ29uZGVtYW5kJyxcbiAgICAgICAgICAgICAgICBtb2JpbGVGaXJzdDogZmFsc2UsXG4gICAgICAgICAgICAgICAgcGF1c2VPbkhvdmVyOiB0cnVlLFxuICAgICAgICAgICAgICAgIHBhdXNlT25Gb2N1czogdHJ1ZSxcbiAgICAgICAgICAgICAgICBwYXVzZU9uRG90c0hvdmVyOiBmYWxzZSxcbiAgICAgICAgICAgICAgICByZXNwb25kVG86ICd3aW5kb3cnLFxuICAgICAgICAgICAgICAgIHJlc3BvbnNpdmU6IG51bGwsXG4gICAgICAgICAgICAgICAgcm93czogMSxcbiAgICAgICAgICAgICAgICBydGw6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlOiAnJyxcbiAgICAgICAgICAgICAgICBzbGlkZXNQZXJSb3c6IDEsXG4gICAgICAgICAgICAgICAgc2xpZGVzVG9TaG93OiAxLFxuICAgICAgICAgICAgICAgIHNsaWRlc1RvU2Nyb2xsOiAxLFxuICAgICAgICAgICAgICAgIHNwZWVkOiA1MDAsXG4gICAgICAgICAgICAgICAgc3dpcGU6IHRydWUsXG4gICAgICAgICAgICAgICAgc3dpcGVUb1NsaWRlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB0b3VjaE1vdmU6IHRydWUsXG4gICAgICAgICAgICAgICAgdG91Y2hUaHJlc2hvbGQ6IDUsXG4gICAgICAgICAgICAgICAgdXNlQ1NTOiB0cnVlLFxuICAgICAgICAgICAgICAgIHVzZVRyYW5zZm9ybTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB2YXJpYWJsZVdpZHRoOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbDogZmFsc2UsXG4gICAgICAgICAgICAgICAgdmVydGljYWxTd2lwaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB3YWl0Rm9yQW5pbWF0ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IDEwMDBcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIF8uaW5pdGlhbHMgPSB7XG4gICAgICAgICAgICAgICAgYW5pbWF0aW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBkcmFnZ2luZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgYXV0b1BsYXlUaW1lcjogbnVsbCxcbiAgICAgICAgICAgICAgICBjdXJyZW50RGlyZWN0aW9uOiAwLFxuICAgICAgICAgICAgICAgIGN1cnJlbnRMZWZ0OiBudWxsLFxuICAgICAgICAgICAgICAgIGN1cnJlbnRTbGlkZTogMCxcbiAgICAgICAgICAgICAgICBkaXJlY3Rpb246IDEsXG4gICAgICAgICAgICAgICAgJGRvdHM6IG51bGwsXG4gICAgICAgICAgICAgICAgbGlzdFdpZHRoOiBudWxsLFxuICAgICAgICAgICAgICAgIGxpc3RIZWlnaHQ6IG51bGwsXG4gICAgICAgICAgICAgICAgbG9hZEluZGV4OiAwLFxuICAgICAgICAgICAgICAgICRuZXh0QXJyb3c6IG51bGwsXG4gICAgICAgICAgICAgICAgJHByZXZBcnJvdzogbnVsbCxcbiAgICAgICAgICAgICAgICBzY3JvbGxpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlQ291bnQ6IG51bGwsXG4gICAgICAgICAgICAgICAgc2xpZGVXaWR0aDogbnVsbCxcbiAgICAgICAgICAgICAgICAkc2xpZGVUcmFjazogbnVsbCxcbiAgICAgICAgICAgICAgICAkc2xpZGVzOiBudWxsLFxuICAgICAgICAgICAgICAgIHNsaWRpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0OiAwLFxuICAgICAgICAgICAgICAgIHN3aXBlTGVmdDogbnVsbCxcbiAgICAgICAgICAgICAgICBzd2lwaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAkbGlzdDogbnVsbCxcbiAgICAgICAgICAgICAgICB0b3VjaE9iamVjdDoge30sXG4gICAgICAgICAgICAgICAgdHJhbnNmb3Jtc0VuYWJsZWQ6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHVuc2xpY2tlZDogZmFsc2VcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICQuZXh0ZW5kKF8sIF8uaW5pdGlhbHMpO1xuXG4gICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPSBudWxsO1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9IG51bGw7XG4gICAgICAgICAgICBfLmFuaW1Qcm9wID0gbnVsbDtcbiAgICAgICAgICAgIF8uYnJlYWtwb2ludHMgPSBbXTtcbiAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzID0gW107XG4gICAgICAgICAgICBfLmNzc1RyYW5zaXRpb25zID0gZmFsc2U7XG4gICAgICAgICAgICBfLmZvY3Vzc2VkID0gZmFsc2U7XG4gICAgICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG4gICAgICAgICAgICBfLmhpZGRlbiA9ICdoaWRkZW4nO1xuICAgICAgICAgICAgXy5wYXVzZWQgPSB0cnVlO1xuICAgICAgICAgICAgXy5wb3NpdGlvblByb3AgPSBudWxsO1xuICAgICAgICAgICAgXy5yZXNwb25kVG8gPSBudWxsO1xuICAgICAgICAgICAgXy5yb3dDb3VudCA9IDE7XG4gICAgICAgICAgICBfLnNob3VsZENsaWNrID0gdHJ1ZTtcbiAgICAgICAgICAgIF8uJHNsaWRlciA9ICQoZWxlbWVudCk7XG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IG51bGw7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSBudWxsO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9IG51bGw7XG4gICAgICAgICAgICBfLnZpc2liaWxpdHlDaGFuZ2UgPSAndmlzaWJpbGl0eWNoYW5nZSc7XG4gICAgICAgICAgICBfLndpbmRvd1dpZHRoID0gMDtcbiAgICAgICAgICAgIF8ud2luZG93VGltZXIgPSBudWxsO1xuXG4gICAgICAgICAgICBkYXRhU2V0dGluZ3MgPSAkKGVsZW1lbnQpLmRhdGEoJ3NsaWNrJykgfHwge307XG5cbiAgICAgICAgICAgIF8ub3B0aW9ucyA9ICQuZXh0ZW5kKHt9LCBfLmRlZmF1bHRzLCBzZXR0aW5ncywgZGF0YVNldHRpbmdzKTtcblxuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuXG4gICAgICAgICAgICBfLm9yaWdpbmFsU2V0dGluZ3MgPSBfLm9wdGlvbnM7XG5cbiAgICAgICAgICAgIGlmICh0eXBlb2YgZG9jdW1lbnQubW96SGlkZGVuICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgIF8uaGlkZGVuID0gJ21vekhpZGRlbic7XG4gICAgICAgICAgICAgICAgXy52aXNpYmlsaXR5Q2hhbmdlID0gJ21venZpc2liaWxpdHljaGFuZ2UnO1xuICAgICAgICAgICAgfSBlbHNlIGlmICh0eXBlb2YgZG9jdW1lbnQud2Via2l0SGlkZGVuICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgIF8uaGlkZGVuID0gJ3dlYmtpdEhpZGRlbic7XG4gICAgICAgICAgICAgICAgXy52aXNpYmlsaXR5Q2hhbmdlID0gJ3dlYmtpdHZpc2liaWxpdHljaGFuZ2UnO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLmF1dG9QbGF5ID0gJC5wcm94eShfLmF1dG9QbGF5LCBfKTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlDbGVhciA9ICQucHJveHkoXy5hdXRvUGxheUNsZWFyLCBfKTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlJdGVyYXRvciA9ICQucHJveHkoXy5hdXRvUGxheUl0ZXJhdG9yLCBfKTtcbiAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUgPSAkLnByb3h5KF8uY2hhbmdlU2xpZGUsIF8pO1xuICAgICAgICAgICAgXy5jbGlja0hhbmRsZXIgPSAkLnByb3h5KF8uY2xpY2tIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uc2VsZWN0SGFuZGxlciA9ICQucHJveHkoXy5zZWxlY3RIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uc2V0UG9zaXRpb24gPSAkLnByb3h5KF8uc2V0UG9zaXRpb24sIF8pO1xuICAgICAgICAgICAgXy5zd2lwZUhhbmRsZXIgPSAkLnByb3h5KF8uc3dpcGVIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uZHJhZ0hhbmRsZXIgPSAkLnByb3h5KF8uZHJhZ0hhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5rZXlIYW5kbGVyID0gJC5wcm94eShfLmtleUhhbmRsZXIsIF8pO1xuXG4gICAgICAgICAgICBfLmluc3RhbmNlVWlkID0gaW5zdGFuY2VVaWQrKztcblxuICAgICAgICAgICAgLy8gQSBzaW1wbGUgd2F5IHRvIGNoZWNrIGZvciBIVE1MIHN0cmluZ3NcbiAgICAgICAgICAgIC8vIFN0cmljdCBIVE1MIHJlY29nbml0aW9uIChtdXN0IHN0YXJ0IHdpdGggPClcbiAgICAgICAgICAgIC8vIEV4dHJhY3RlZCBmcm9tIGpRdWVyeSB2MS4xMSBzb3VyY2VcbiAgICAgICAgICAgIF8uaHRtbEV4cHIgPSAvXig/OlxccyooPFtcXHdcXFddKz4pW14+XSopJC87XG5cblxuICAgICAgICAgICAgXy5yZWdpc3RlckJyZWFrcG9pbnRzKCk7XG4gICAgICAgICAgICBfLmluaXQodHJ1ZSk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBTbGljaztcblxuICAgIH0oKSk7XG5cbiAgICBTbGljay5wcm90b3R5cGUuYWN0aXZhdGVBREEgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWFjdGl2ZScpLmF0dHIoe1xuICAgICAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ2ZhbHNlJ1xuICAgICAgICB9KS5maW5kKCdhLCBpbnB1dCwgYnV0dG9uLCBzZWxlY3QnKS5hdHRyKHtcbiAgICAgICAgICAgICd0YWJpbmRleCc6ICcwJ1xuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYWRkU2xpZGUgPSBTbGljay5wcm90b3R5cGUuc2xpY2tBZGQgPSBmdW5jdGlvbihtYXJrdXAsIGluZGV4LCBhZGRCZWZvcmUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKHR5cGVvZihpbmRleCkgPT09ICdib29sZWFuJykge1xuICAgICAgICAgICAgYWRkQmVmb3JlID0gaW5kZXg7XG4gICAgICAgICAgICBpbmRleCA9IG51bGw7XG4gICAgICAgIH0gZWxzZSBpZiAoaW5kZXggPCAwIHx8IChpbmRleCA+PSBfLnNsaWRlQ291bnQpKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgIGlmICh0eXBlb2YoaW5kZXgpID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgaWYgKGluZGV4ID09PSAwICYmIF8uJHNsaWRlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGFkZEJlZm9yZSkge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5pbnNlcnRCZWZvcmUoXy4kc2xpZGVzLmVxKGluZGV4KSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5pbnNlcnRBZnRlcihfLiRzbGlkZXMuZXEoaW5kZXgpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlmIChhZGRCZWZvcmUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkucHJlcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXMgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suYXBwZW5kKF8uJHNsaWRlcyk7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVhY2goZnVuY3Rpb24oaW5kZXgsIGVsZW1lbnQpIHtcbiAgICAgICAgICAgICQoZWxlbWVudCkuYXR0cignZGF0YS1zbGljay1pbmRleCcsIGluZGV4KTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBfLiRzbGlkZXM7XG5cbiAgICAgICAgXy5yZWluaXQoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYW5pbWF0ZUhlaWdodCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAxICYmIF8ub3B0aW9ucy5hZGFwdGl2ZUhlaWdodCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB2YXIgdGFyZ2V0SGVpZ2h0ID0gXy4kc2xpZGVzLmVxKF8uY3VycmVudFNsaWRlKS5vdXRlckhlaWdodCh0cnVlKTtcbiAgICAgICAgICAgIF8uJGxpc3QuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgaGVpZ2h0OiB0YXJnZXRIZWlnaHRcbiAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCk7XG4gICAgICAgIH1cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFuaW1hdGVTbGlkZSA9IGZ1bmN0aW9uKHRhcmdldExlZnQsIGNhbGxiYWNrKSB7XG5cbiAgICAgICAgdmFyIGFuaW1Qcm9wcyA9IHt9LFxuICAgICAgICAgICAgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hbmltYXRlSGVpZ2h0KCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUgJiYgXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IC10YXJnZXRMZWZ0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLnRyYW5zZm9ybXNFbmFibGVkID09PSBmYWxzZSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICBsZWZ0OiB0YXJnZXRMZWZ0XG4gICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIHRvcDogdGFyZ2V0TGVmdFxuICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZywgY2FsbGJhY2spO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uY3VycmVudExlZnQgPSAtKF8uY3VycmVudExlZnQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAkKHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVN0YXJ0OiBfLmN1cnJlbnRMZWZ0XG4gICAgICAgICAgICAgICAgfSkuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1TdGFydDogdGFyZ2V0TGVmdFxuICAgICAgICAgICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IF8ub3B0aW9ucy5zcGVlZCxcbiAgICAgICAgICAgICAgICAgICAgZWFzaW5nOiBfLm9wdGlvbnMuZWFzaW5nLFxuICAgICAgICAgICAgICAgICAgICBzdGVwOiBmdW5jdGlvbihub3cpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vdyA9IE1hdGguY2VpbChub3cpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlKCcgK1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub3cgKyAncHgsIDBweCknO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKGFuaW1Qcm9wcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUoMHB4LCcgK1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub3cgKyAncHgpJztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhhbmltUHJvcHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZTogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYWxsYmFjay5jYWxsKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIF8uYXBwbHlUcmFuc2l0aW9uKCk7XG4gICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IE1hdGguY2VpbCh0YXJnZXRMZWZ0KTtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUzZCgnICsgdGFyZ2V0TGVmdCArICdweCwgMHB4LCAwcHgpJztcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlM2QoMHB4LCcgKyB0YXJnZXRMZWZ0ICsgJ3B4LCAwcHgpJztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoYW5pbVByb3BzKTtcblxuICAgICAgICAgICAgICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBfLmRpc2FibGVUcmFuc2l0aW9uKCk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrLmNhbGwoKTtcbiAgICAgICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE5hdlRhcmdldCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGFzTmF2Rm9yID0gXy5vcHRpb25zLmFzTmF2Rm9yO1xuXG4gICAgICAgIGlmICggYXNOYXZGb3IgJiYgYXNOYXZGb3IgIT09IG51bGwgKSB7XG4gICAgICAgICAgICBhc05hdkZvciA9ICQoYXNOYXZGb3IpLm5vdChfLiRzbGlkZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGFzTmF2Rm9yO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hc05hdkZvciA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYXNOYXZGb3IgPSBfLmdldE5hdlRhcmdldCgpO1xuXG4gICAgICAgIGlmICggYXNOYXZGb3IgIT09IG51bGwgJiYgdHlwZW9mIGFzTmF2Rm9yID09PSAnb2JqZWN0JyApIHtcbiAgICAgICAgICAgIGFzTmF2Rm9yLmVhY2goZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgdmFyIHRhcmdldCA9ICQodGhpcykuc2xpY2soJ2dldFNsaWNrJyk7XG4gICAgICAgICAgICAgICAgaWYoIXRhcmdldC51bnNsaWNrZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0LnNsaWRlSGFuZGxlcihpbmRleCwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXBwbHlUcmFuc2l0aW9uID0gZnVuY3Rpb24oc2xpZGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0cmFuc2l0aW9uID0ge307XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdHJhbnNpdGlvbltfLnRyYW5zaXRpb25UeXBlXSA9IF8udHJhbnNmb3JtVHlwZSArICcgJyArIF8ub3B0aW9ucy5zcGVlZCArICdtcyAnICsgXy5vcHRpb25zLmNzc0Vhc2U7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0cmFuc2l0aW9uW18udHJhbnNpdGlvblR5cGVdID0gJ29wYWNpdHkgJyArIF8ub3B0aW9ucy5zcGVlZCArICdtcyAnICsgXy5vcHRpb25zLmNzc0Vhc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZSkuY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmF1dG9QbGF5ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXlDbGVhcigpO1xuXG4gICAgICAgIGlmICggXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlUaW1lciA9IHNldEludGVydmFsKCBfLmF1dG9QbGF5SXRlcmF0b3IsIF8ub3B0aW9ucy5hdXRvcGxheVNwZWVkICk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXV0b1BsYXlDbGVhciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5hdXRvUGxheVRpbWVyKSB7XG4gICAgICAgICAgICBjbGVhckludGVydmFsKF8uYXV0b1BsYXlUaW1lcik7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXV0b1BsYXlJdGVyYXRvciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHNsaWRlVG8gPSBfLmN1cnJlbnRTbGlkZSArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICBpZiAoICFfLnBhdXNlZCAmJiAhXy5pbnRlcnJ1cHRlZCAmJiAhXy5mb2N1c3NlZCApIHtcblxuICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICkge1xuXG4gICAgICAgICAgICAgICAgaWYgKCBfLmRpcmVjdGlvbiA9PT0gMSAmJiAoIF8uY3VycmVudFNsaWRlICsgMSApID09PSAoIF8uc2xpZGVDb3VudCAtIDEgKSkge1xuICAgICAgICAgICAgICAgICAgICBfLmRpcmVjdGlvbiA9IDA7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgZWxzZSBpZiAoIF8uZGlyZWN0aW9uID09PSAwICkge1xuXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlVG8gPSBfLmN1cnJlbnRTbGlkZSAtIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICAgICAgICAgICAgICBpZiAoIF8uY3VycmVudFNsaWRlIC0gMSA9PT0gMCApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uZGlyZWN0aW9uID0gMTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKCBzbGlkZVRvICk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZEFycm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSApIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93ID0gJChfLm9wdGlvbnMucHJldkFycm93KS5hZGRDbGFzcygnc2xpY2stYXJyb3cnKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdyA9ICQoXy5vcHRpb25zLm5leHRBcnJvdykuYWRkQ2xhc3MoJ3NsaWNrLWFycm93Jyk7XG5cbiAgICAgICAgICAgIGlmKCBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuXG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1oaWRkZW4nKS5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiB0YWJpbmRleCcpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2staGlkZGVuJykucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gdGFiaW5kZXgnKTtcblxuICAgICAgICAgICAgICAgIGlmIChfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLnByZXZBcnJvdykpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnByZXBlbmRUbyhfLm9wdGlvbnMuYXBwZW5kQXJyb3dzKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5uZXh0QXJyb3cpKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5hcHBlbmRUbyhfLm9wdGlvbnMuYXBwZW5kQXJyb3dzKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlICE9PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvd1xuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LmFkZCggXy4kbmV4dEFycm93IClcblxuICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICdhcmlhLWRpc2FibGVkJzogJ3RydWUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGREb3RzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgaSwgZG90O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stZG90dGVkJyk7XG5cbiAgICAgICAgICAgIGRvdCA9ICQoJzx1bCAvPicpLmFkZENsYXNzKF8ub3B0aW9ucy5kb3RzQ2xhc3MpO1xuXG4gICAgICAgICAgICBmb3IgKGkgPSAwOyBpIDw9IF8uZ2V0RG90Q291bnQoKTsgaSArPSAxKSB7XG4gICAgICAgICAgICAgICAgZG90LmFwcGVuZCgkKCc8bGkgLz4nKS5hcHBlbmQoXy5vcHRpb25zLmN1c3RvbVBhZ2luZy5jYWxsKHRoaXMsIF8sIGkpKSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uJGRvdHMgPSBkb3QuYXBwZW5kVG8oXy5vcHRpb25zLmFwcGVuZERvdHMpO1xuXG4gICAgICAgICAgICBfLiRkb3RzLmZpbmQoJ2xpJykuZmlyc3QoKS5hZGRDbGFzcygnc2xpY2stYWN0aXZlJyk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZE91dCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZXMgPVxuICAgICAgICAgICAgXy4kc2xpZGVyXG4gICAgICAgICAgICAgICAgLmNoaWxkcmVuKCBfLm9wdGlvbnMuc2xpZGUgKyAnOm5vdCguc2xpY2stY2xvbmVkKScpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1zbGlkZScpO1xuXG4gICAgICAgIF8uc2xpZGVDb3VudCA9IF8uJHNsaWRlcy5sZW5ndGg7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVhY2goZnVuY3Rpb24oaW5kZXgsIGVsZW1lbnQpIHtcbiAgICAgICAgICAgICQoZWxlbWVudClcbiAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1zbGljay1pbmRleCcsIGluZGV4KVxuICAgICAgICAgICAgICAgIC5kYXRhKCdvcmlnaW5hbFN0eWxpbmcnLCAkKGVsZW1lbnQpLmF0dHIoJ3N0eWxlJykgfHwgJycpO1xuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLXNsaWRlcicpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2sgPSAoXy5zbGlkZUNvdW50ID09PSAwKSA/XG4gICAgICAgICAgICAkKCc8ZGl2IGNsYXNzPVwic2xpY2stdHJhY2tcIi8+JykuYXBwZW5kVG8oXy4kc2xpZGVyKSA6XG4gICAgICAgICAgICBfLiRzbGlkZXMud3JhcEFsbCgnPGRpdiBjbGFzcz1cInNsaWNrLXRyYWNrXCIvPicpLnBhcmVudCgpO1xuXG4gICAgICAgIF8uJGxpc3QgPSBfLiRzbGlkZVRyYWNrLndyYXAoXG4gICAgICAgICAgICAnPGRpdiBjbGFzcz1cInNsaWNrLWxpc3RcIi8+JykucGFyZW50KCk7XG4gICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKCdvcGFjaXR5JywgMCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlIHx8IF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA9IDE7XG4gICAgICAgIH1cblxuICAgICAgICAkKCdpbWdbZGF0YS1sYXp5XScsIF8uJHNsaWRlcikubm90KCdbc3JjXScpLmFkZENsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICAgICAgXy5zZXR1cEluZmluaXRlKCk7XG5cbiAgICAgICAgXy5idWlsZEFycm93cygpO1xuXG4gICAgICAgIF8uYnVpbGREb3RzKCk7XG5cbiAgICAgICAgXy51cGRhdGVEb3RzKCk7XG5cblxuICAgICAgICBfLnNldFNsaWRlQ2xhc3Nlcyh0eXBlb2YgXy5jdXJyZW50U2xpZGUgPT09ICdudW1iZXInID8gXy5jdXJyZW50U2xpZGUgOiAwKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRyYWdnYWJsZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kbGlzdC5hZGRDbGFzcygnZHJhZ2dhYmxlJyk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGRSb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBhLCBiLCBjLCBuZXdTbGlkZXMsIG51bU9mU2xpZGVzLCBvcmlnaW5hbFNsaWRlcyxzbGlkZXNQZXJTZWN0aW9uO1xuXG4gICAgICAgIG5ld1NsaWRlcyA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICAgICAgb3JpZ2luYWxTbGlkZXMgPSBfLiRzbGlkZXIuY2hpbGRyZW4oKTtcblxuICAgICAgICBpZihfLm9wdGlvbnMucm93cyA+IDApIHtcblxuICAgICAgICAgICAgc2xpZGVzUGVyU2VjdGlvbiA9IF8ub3B0aW9ucy5zbGlkZXNQZXJSb3cgKiBfLm9wdGlvbnMucm93cztcbiAgICAgICAgICAgIG51bU9mU2xpZGVzID0gTWF0aC5jZWlsKFxuICAgICAgICAgICAgICAgIG9yaWdpbmFsU2xpZGVzLmxlbmd0aCAvIHNsaWRlc1BlclNlY3Rpb25cbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGZvcihhID0gMDsgYSA8IG51bU9mU2xpZGVzOyBhKyspe1xuICAgICAgICAgICAgICAgIHZhciBzbGlkZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICAgICAgICAgIGZvcihiID0gMDsgYiA8IF8ub3B0aW9ucy5yb3dzOyBiKyspIHtcbiAgICAgICAgICAgICAgICAgICAgdmFyIHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICAgICAgICAgICAgICBmb3IoYyA9IDA7IGMgPCBfLm9wdGlvbnMuc2xpZGVzUGVyUm93OyBjKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0YXJnZXQgPSAoYSAqIHNsaWRlc1BlclNlY3Rpb24gKyAoKGIgKiBfLm9wdGlvbnMuc2xpZGVzUGVyUm93KSArIGMpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChvcmlnaW5hbFNsaWRlcy5nZXQodGFyZ2V0KSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJvdy5hcHBlbmRDaGlsZChvcmlnaW5hbFNsaWRlcy5nZXQodGFyZ2V0KSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgc2xpZGUuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbmV3U2xpZGVzLmFwcGVuZENoaWxkKHNsaWRlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy4kc2xpZGVyLmVtcHR5KCkuYXBwZW5kKG5ld1NsaWRlcyk7XG4gICAgICAgICAgICBfLiRzbGlkZXIuY2hpbGRyZW4oKS5jaGlsZHJlbigpLmNoaWxkcmVuKClcbiAgICAgICAgICAgICAgICAuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgJ3dpZHRoJzooMTAwIC8gXy5vcHRpb25zLnNsaWRlc1BlclJvdykgKyAnJScsXG4gICAgICAgICAgICAgICAgICAgICdkaXNwbGF5JzogJ2lubGluZS1ibG9jaydcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNoZWNrUmVzcG9uc2l2ZSA9IGZ1bmN0aW9uKGluaXRpYWwsIGZvcmNlVXBkYXRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYnJlYWtwb2ludCwgdGFyZ2V0QnJlYWtwb2ludCwgcmVzcG9uZFRvV2lkdGgsIHRyaWdnZXJCcmVha3BvaW50ID0gZmFsc2U7XG4gICAgICAgIHZhciBzbGlkZXJXaWR0aCA9IF8uJHNsaWRlci53aWR0aCgpO1xuICAgICAgICB2YXIgd2luZG93V2lkdGggPSB3aW5kb3cuaW5uZXJXaWR0aCB8fCAkKHdpbmRvdykud2lkdGgoKTtcblxuICAgICAgICBpZiAoXy5yZXNwb25kVG8gPT09ICd3aW5kb3cnKSB7XG4gICAgICAgICAgICByZXNwb25kVG9XaWR0aCA9IHdpbmRvd1dpZHRoO1xuICAgICAgICB9IGVsc2UgaWYgKF8ucmVzcG9uZFRvID09PSAnc2xpZGVyJykge1xuICAgICAgICAgICAgcmVzcG9uZFRvV2lkdGggPSBzbGlkZXJXaWR0aDtcbiAgICAgICAgfSBlbHNlIGlmIChfLnJlc3BvbmRUbyA9PT0gJ21pbicpIHtcbiAgICAgICAgICAgIHJlc3BvbmRUb1dpZHRoID0gTWF0aC5taW4od2luZG93V2lkdGgsIHNsaWRlcldpZHRoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLnJlc3BvbnNpdmUgJiZcbiAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlLmxlbmd0aCAmJlxuICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludCA9IG51bGw7XG5cbiAgICAgICAgICAgIGZvciAoYnJlYWtwb2ludCBpbiBfLmJyZWFrcG9pbnRzKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uYnJlYWtwb2ludHMuaGFzT3duUHJvcGVydHkoYnJlYWtwb2ludCkpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3JpZ2luYWxTZXR0aW5ncy5tb2JpbGVGaXJzdCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXNwb25kVG9XaWR0aCA8IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50ID0gXy5icmVha3BvaW50c1ticmVha3BvaW50XTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXNwb25kVG9XaWR0aCA+IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50ID0gXy5icmVha3BvaW50c1ticmVha3BvaW50XTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHRhcmdldEJyZWFrcG9pbnQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5hY3RpdmVCcmVha3BvaW50ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmICh0YXJnZXRCcmVha3BvaW50ICE9PSBfLmFjdGl2ZUJyZWFrcG9pbnQgfHwgZm9yY2VVcGRhdGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChfLmJyZWFrcG9pbnRTZXR0aW5nc1t0YXJnZXRCcmVha3BvaW50XSA9PT0gJ3Vuc2xpY2snKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy51bnNsaWNrKHRhcmdldEJyZWFrcG9pbnQpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMgPSAkLmV4dGVuZCh7fSwgXy5vcmlnaW5hbFNldHRpbmdzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5nc1tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnRdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW5pdGlhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8ucmVmcmVzaChpbml0aWFsKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIHRyaWdnZXJCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgICAgIGlmIChfLmJyZWFrcG9pbnRTZXR0aW5nc1t0YXJnZXRCcmVha3BvaW50XSA9PT0gJ3Vuc2xpY2snKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnVuc2xpY2sodGFyZ2V0QnJlYWtwb2ludCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMgPSAkLmV4dGVuZCh7fSwgXy5vcmlnaW5hbFNldHRpbmdzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50XSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW5pdGlhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucmVmcmVzaChpbml0aWFsKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB0cmlnZ2VyQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5hY3RpdmVCcmVha3BvaW50ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucyA9IF8ub3JpZ2luYWxTZXR0aW5ncztcbiAgICAgICAgICAgICAgICAgICAgaWYgKGluaXRpYWwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBfLnJlZnJlc2goaW5pdGlhbCk7XG4gICAgICAgICAgICAgICAgICAgIHRyaWdnZXJCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIG9ubHkgdHJpZ2dlciBicmVha3BvaW50cyBkdXJpbmcgYW4gYWN0dWFsIGJyZWFrLiBub3Qgb24gaW5pdGlhbGl6ZS5cbiAgICAgICAgICAgIGlmKCAhaW5pdGlhbCAmJiB0cmlnZ2VyQnJlYWtwb2ludCAhPT0gZmFsc2UgKSB7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2JyZWFrcG9pbnQnLCBbXywgdHJpZ2dlckJyZWFrcG9pbnRdKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jaGFuZ2VTbGlkZSA9IGZ1bmN0aW9uKGV2ZW50LCBkb250QW5pbWF0ZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgICR0YXJnZXQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLFxuICAgICAgICAgICAgaW5kZXhPZmZzZXQsIHNsaWRlT2Zmc2V0LCB1bmV2ZW5PZmZzZXQ7XG5cbiAgICAgICAgLy8gSWYgdGFyZ2V0IGlzIGEgbGluaywgcHJldmVudCBkZWZhdWx0IGFjdGlvbi5cbiAgICAgICAgaWYoJHRhcmdldC5pcygnYScpKSB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gSWYgdGFyZ2V0IGlzIG5vdCB0aGUgPGxpPiBlbGVtZW50IChpZTogYSBjaGlsZCksIGZpbmQgdGhlIDxsaT4uXG4gICAgICAgIGlmKCEkdGFyZ2V0LmlzKCdsaScpKSB7XG4gICAgICAgICAgICAkdGFyZ2V0ID0gJHRhcmdldC5jbG9zZXN0KCdsaScpO1xuICAgICAgICB9XG5cbiAgICAgICAgdW5ldmVuT2Zmc2V0ID0gKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCk7XG4gICAgICAgIGluZGV4T2Zmc2V0ID0gdW5ldmVuT2Zmc2V0ID8gMCA6IChfLnNsaWRlQ291bnQgLSBfLmN1cnJlbnRTbGlkZSkgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgc3dpdGNoIChldmVudC5kYXRhLm1lc3NhZ2UpIHtcblxuICAgICAgICAgICAgY2FzZSAncHJldmlvdXMnOlxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0ID0gaW5kZXhPZmZzZXQgPT09IDAgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gaW5kZXhPZmZzZXQ7XG4gICAgICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoXy5jdXJyZW50U2xpZGUgLSBzbGlkZU9mZnNldCwgZmFsc2UsIGRvbnRBbmltYXRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ25leHQnOlxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0ID0gaW5kZXhPZmZzZXQgPT09IDAgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBpbmRleE9mZnNldDtcbiAgICAgICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihfLmN1cnJlbnRTbGlkZSArIHNsaWRlT2Zmc2V0LCBmYWxzZSwgZG9udEFuaW1hdGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnaW5kZXgnOlxuICAgICAgICAgICAgICAgIHZhciBpbmRleCA9IGV2ZW50LmRhdGEuaW5kZXggPT09IDAgPyAwIDpcbiAgICAgICAgICAgICAgICAgICAgZXZlbnQuZGF0YS5pbmRleCB8fCAkdGFyZ2V0LmluZGV4KCkgKiBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihfLmNoZWNrTmF2aWdhYmxlKGluZGV4KSwgZmFsc2UsIGRvbnRBbmltYXRlKTtcbiAgICAgICAgICAgICAgICAkdGFyZ2V0LmNoaWxkcmVuKCkudHJpZ2dlcignZm9jdXMnKTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2hlY2tOYXZpZ2FibGUgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIG5hdmlnYWJsZXMsIHByZXZOYXZpZ2FibGU7XG5cbiAgICAgICAgbmF2aWdhYmxlcyA9IF8uZ2V0TmF2aWdhYmxlSW5kZXhlcygpO1xuICAgICAgICBwcmV2TmF2aWdhYmxlID0gMDtcbiAgICAgICAgaWYgKGluZGV4ID4gbmF2aWdhYmxlc1tuYXZpZ2FibGVzLmxlbmd0aCAtIDFdKSB7XG4gICAgICAgICAgICBpbmRleCA9IG5hdmlnYWJsZXNbbmF2aWdhYmxlcy5sZW5ndGggLSAxXTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGZvciAodmFyIG4gaW4gbmF2aWdhYmxlcykge1xuICAgICAgICAgICAgICAgIGlmIChpbmRleCA8IG5hdmlnYWJsZXNbbl0pIHtcbiAgICAgICAgICAgICAgICAgICAgaW5kZXggPSBwcmV2TmF2aWdhYmxlO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcHJldk5hdmlnYWJsZSA9IG5hdmlnYWJsZXNbbl07XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaW5kZXg7XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGVhblVwRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyAmJiBfLiRkb3RzICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgICQoJ2xpJywgXy4kZG90cylcbiAgICAgICAgICAgICAgICAub2ZmKCdjbGljay5zbGljaycsIF8uY2hhbmdlU2xpZGUpXG4gICAgICAgICAgICAgICAgLm9mZignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKVxuICAgICAgICAgICAgICAgIC5vZmYoJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRkb3RzLm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXIub2ZmKCdmb2N1cy5zbGljayBibHVyLnNsaWNrJyk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy4kcHJldkFycm93ICYmIF8uJHByZXZBcnJvdy5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jaGFuZ2VTbGlkZSk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cgJiYgXy4kbmV4dEFycm93Lm9mZignY2xpY2suc2xpY2snLCBfLmNoYW5nZVNsaWRlKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93ICYmIF8uJHByZXZBcnJvdy5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdyAmJiBfLiRuZXh0QXJyb3cub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaHN0YXJ0LnNsaWNrIG1vdXNlZG93bi5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNobW92ZS5zbGljayBtb3VzZW1vdmUuc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaGVuZC5zbGljayBtb3VzZXVwLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2hjYW5jZWwuc2xpY2sgbW91c2VsZWF2ZS5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcblxuICAgICAgICBfLiRsaXN0Lm9mZignY2xpY2suc2xpY2snLCBfLmNsaWNrSGFuZGxlcik7XG5cbiAgICAgICAgJChkb2N1bWVudCkub2ZmKF8udmlzaWJpbGl0eUNoYW5nZSwgXy52aXNpYmlsaXR5KTtcblxuICAgICAgICBfLmNsZWFuVXBTbGlkZUV2ZW50cygpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kbGlzdC5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uU2VsZWN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAkKF8uJHNsaWRlVHJhY2spLmNoaWxkcmVuKCkub2ZmKCdjbGljay5zbGljaycsIF8uc2VsZWN0SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICAkKHdpbmRvdykub2ZmKCdvcmllbnRhdGlvbmNoYW5nZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5vcmllbnRhdGlvbkNoYW5nZSk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9mZigncmVzaXplLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLnJlc2l6ZSk7XG5cbiAgICAgICAgJCgnW2RyYWdnYWJsZSE9dHJ1ZV0nLCBfLiRzbGlkZVRyYWNrKS5vZmYoJ2RyYWdzdGFydCcsIF8ucHJldmVudERlZmF1bHQpO1xuXG4gICAgICAgICQod2luZG93KS5vZmYoJ2xvYWQuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8uc2V0UG9zaXRpb24pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGVhblVwU2xpZGVFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kbGlzdC5vZmYoJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSk7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xlYW5VcFJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIG9yaWdpbmFsU2xpZGVzO1xuXG4gICAgICAgIGlmKF8ub3B0aW9ucy5yb3dzID4gMCkge1xuICAgICAgICAgICAgb3JpZ2luYWxTbGlkZXMgPSBfLiRzbGlkZXMuY2hpbGRyZW4oKS5jaGlsZHJlbigpO1xuICAgICAgICAgICAgb3JpZ2luYWxTbGlkZXMucmVtb3ZlQXR0cignc3R5bGUnKTtcbiAgICAgICAgICAgIF8uJHNsaWRlci5lbXB0eSgpLmFwcGVuZChvcmlnaW5hbFNsaWRlcyk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xpY2tIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uc2hvdWxkQ2xpY2sgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBldmVudC5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5kZXN0cm95ID0gZnVuY3Rpb24ocmVmcmVzaCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5Q2xlYXIoKTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG5cbiAgICAgICAgXy5jbGVhblVwRXZlbnRzKCk7XG5cbiAgICAgICAgJCgnLnNsaWNrLWNsb25lZCcsIF8uJHNsaWRlcikuZGV0YWNoKCk7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMpIHtcbiAgICAgICAgICAgIF8uJGRvdHMucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8uJHByZXZBcnJvdyAmJiBfLiRwcmV2QXJyb3cubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3dcbiAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkIHNsaWNrLWFycm93IHNsaWNrLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIGFyaWEtZGlzYWJsZWQgdGFiaW5kZXgnKVxuICAgICAgICAgICAgICAgIC5jc3MoJ2Rpc3BsYXknLCcnKTtcblxuICAgICAgICAgICAgaWYgKCBfLmh0bWxFeHByLnRlc3QoIF8ub3B0aW9ucy5wcmV2QXJyb3cgKSkge1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy4kbmV4dEFycm93ICYmIF8uJG5leHRBcnJvdy5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIF8uJG5leHRBcnJvd1xuICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQgc2xpY2stYXJyb3cgc2xpY2staGlkZGVuJylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gYXJpYS1kaXNhYmxlZCB0YWJpbmRleCcpXG4gICAgICAgICAgICAgICAgLmNzcygnZGlzcGxheScsJycpO1xuXG4gICAgICAgICAgICBpZiAoIF8uaHRtbEV4cHIudGVzdCggXy5vcHRpb25zLm5leHRBcnJvdyApKSB7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cblxuICAgICAgICBpZiAoXy4kc2xpZGVzKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stc2xpZGUgc2xpY2stYWN0aXZlIHNsaWNrLWNlbnRlciBzbGljay12aXNpYmxlIHNsaWNrLWN1cnJlbnQnKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2RhdGEtc2xpY2staW5kZXgnKVxuICAgICAgICAgICAgICAgIC5lYWNoKGZ1bmN0aW9uKCl7XG4gICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cignc3R5bGUnLCAkKHRoaXMpLmRhdGEoJ29yaWdpbmFsU3R5bGluZycpKTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRsaXN0LmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIuYXBwZW5kKF8uJHNsaWRlcyk7XG4gICAgICAgIH1cblxuICAgICAgICBfLmNsZWFuVXBSb3dzKCk7XG5cbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1zbGlkZXInKTtcbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1pbml0aWFsaXplZCcpO1xuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRvdHRlZCcpO1xuXG4gICAgICAgIF8udW5zbGlja2VkID0gdHJ1ZTtcblxuICAgICAgICBpZighcmVmcmVzaCkge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2Rlc3Ryb3knLCBbX10pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmRpc2FibGVUcmFuc2l0aW9uID0gZnVuY3Rpb24oc2xpZGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0cmFuc2l0aW9uID0ge307XG5cbiAgICAgICAgdHJhbnNpdGlvbltfLnRyYW5zaXRpb25UeXBlXSA9ICcnO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlKS5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZmFkZVNsaWRlID0gZnVuY3Rpb24oc2xpZGVJbmRleCwgY2FsbGJhY2spIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5jc3Moe1xuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleFxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAxXG4gICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrKTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBfLmFwcGx5VHJhbnNpdGlvbihzbGlkZUluZGV4KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmNzcyh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMSxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXhcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgIF8uZGlzYWJsZVRyYW5zaXRpb24oc2xpZGVJbmRleCk7XG5cbiAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2suY2FsbCgpO1xuICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5mYWRlU2xpZGVPdXQgPSBmdW5jdGlvbihzbGlkZUluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMCxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyXG4gICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcpO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIF8uYXBwbHlUcmFuc2l0aW9uKHNsaWRlSW5kZXgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuY3NzKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDJcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZmlsdGVyU2xpZGVzID0gU2xpY2sucHJvdG90eXBlLnNsaWNrRmlsdGVyID0gZnVuY3Rpb24oZmlsdGVyKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChmaWx0ZXIgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBfLiRzbGlkZXM7XG5cbiAgICAgICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUuZmlsdGVyKGZpbHRlcikuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG5cbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5mb2N1c0hhbmRsZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVyXG4gICAgICAgICAgICAub2ZmKCdmb2N1cy5zbGljayBibHVyLnNsaWNrJylcbiAgICAgICAgICAgIC5vbignZm9jdXMuc2xpY2sgYmx1ci5zbGljaycsICcqJywgZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICAgICAgZXZlbnQuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICB2YXIgJHNmID0gJCh0aGlzKTtcblxuICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMucGF1c2VPbkZvY3VzICkge1xuICAgICAgICAgICAgICAgICAgICBfLmZvY3Vzc2VkID0gJHNmLmlzKCc6Zm9jdXMnKTtcbiAgICAgICAgICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfSwgMCk7XG5cbiAgICAgICAgfSk7XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRDdXJyZW50ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrQ3VycmVudFNsaWRlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICByZXR1cm4gXy5jdXJyZW50U2xpZGU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldERvdENvdW50ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIHZhciBicmVha1BvaW50ID0gMDtcbiAgICAgICAgdmFyIGNvdW50ZXIgPSAwO1xuICAgICAgICB2YXIgcGFnZXJRdHkgPSAwO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICArK3BhZ2VyUXR5O1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB3aGlsZSAoYnJlYWtQb2ludCA8IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgICAgICArK3BhZ2VyUXR5O1xuICAgICAgICAgICAgICAgICAgICBicmVha1BvaW50ID0gY291bnRlciArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBwYWdlclF0eSA9IF8uc2xpZGVDb3VudDtcbiAgICAgICAgfSBlbHNlIGlmKCFfLm9wdGlvbnMuYXNOYXZGb3IpIHtcbiAgICAgICAgICAgIHBhZ2VyUXR5ID0gMSArIE1hdGguY2VpbCgoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgLyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpO1xuICAgICAgICB9ZWxzZSB7XG4gICAgICAgICAgICB3aGlsZSAoYnJlYWtQb2ludCA8IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgICsrcGFnZXJRdHk7XG4gICAgICAgICAgICAgICAgYnJlYWtQb2ludCA9IGNvdW50ZXIgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gcGFnZXJRdHkgLSAxO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRMZWZ0ID0gZnVuY3Rpb24oc2xpZGVJbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRhcmdldExlZnQsXG4gICAgICAgICAgICB2ZXJ0aWNhbEhlaWdodCxcbiAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gMCxcbiAgICAgICAgICAgIHRhcmdldFNsaWRlLFxuICAgICAgICAgICAgY29lZjtcblxuICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gMDtcbiAgICAgICAgdmVydGljYWxIZWlnaHQgPSBfLiRzbGlkZXMuZmlyc3QoKS5vdXRlckhlaWdodCh0cnVlKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoXy5zbGlkZVdpZHRoICogXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgKiAtMTtcbiAgICAgICAgICAgICAgICBjb2VmID0gLTFcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IHRydWUgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvZWYgPSAtMS41O1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvZWYgPSAtMlxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKHZlcnRpY2FsSGVpZ2h0ICogXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgKiBjb2VmO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCkge1xuICAgICAgICAgICAgICAgIGlmIChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsID4gXy5zbGlkZUNvdW50ICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHNsaWRlSW5kZXggPiBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSAoc2xpZGVJbmRleCAtIF8uc2xpZGVDb3VudCkpICogXy5zbGlkZVdpZHRoKSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSAoc2xpZGVJbmRleCAtIF8uc2xpZGVDb3VudCkpICogdmVydGljYWxIZWlnaHQpICogLTE7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpICogXy5zbGlkZVdpZHRoKSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkgKiB2ZXJ0aWNhbEhlaWdodCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlmIChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA+IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAtIF8uc2xpZGVDb3VudCkgKiBfLnNsaWRlV2lkdGg7XG4gICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAtIF8uc2xpZGVDb3VudCkgKiB2ZXJ0aWNhbEhlaWdodDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9IDA7XG4gICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdykpIC8gMikgLSAoKF8uc2xpZGVXaWR0aCAqIF8uc2xpZGVDb3VudCkgLyAyKTtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgKz0gXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMikgLSBfLnNsaWRlV2lkdGg7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAwO1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCArPSBfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKChzbGlkZUluZGV4ICogXy5zbGlkZVdpZHRoKSAqIC0xKSArIF8uc2xpZGVPZmZzZXQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKChzbGlkZUluZGV4ICogdmVydGljYWxIZWlnaHQpICogLTEpICsgdmVydGljYWxPZmZzZXQ7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IHRydWUpIHtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93IHx8IF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXgpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAodGFyZ2V0U2xpZGVbMF0pIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IChfLiRzbGlkZVRyYWNrLndpZHRoKCkgLSB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0IC0gdGFyZ2V0U2xpZGUud2lkdGgoKSkgKiAtMTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gIDA7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gdGFyZ2V0U2xpZGVbMF0gPyB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0ICogLTEgOiAwO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgfHwgXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXgpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyAxKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAodGFyZ2V0U2xpZGVbMF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAoXy4kc2xpZGVUcmFjay53aWR0aCgpIC0gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAtIHRhcmdldFNsaWRlLndpZHRoKCkpICogLTE7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gIDA7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gdGFyZ2V0U2xpZGVbMF0gPyB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0ICogLTEgOiAwO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIHRhcmdldExlZnQgKz0gKF8uJGxpc3Qud2lkdGgoKSAtIHRhcmdldFNsaWRlLm91dGVyV2lkdGgoKSkgLyAyO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRhcmdldExlZnQ7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE9wdGlvbiA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0dldE9wdGlvbiA9IGZ1bmN0aW9uKG9wdGlvbikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICByZXR1cm4gXy5vcHRpb25zW29wdGlvbl07XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE5hdmlnYWJsZUluZGV4ZXMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBicmVha1BvaW50ID0gMCxcbiAgICAgICAgICAgIGNvdW50ZXIgPSAwLFxuICAgICAgICAgICAgaW5kZXhlcyA9IFtdLFxuICAgICAgICAgICAgbWF4O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBtYXggPSBfLnNsaWRlQ291bnQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBicmVha1BvaW50ID0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICogLTE7XG4gICAgICAgICAgICBjb3VudGVyID0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICogLTE7XG4gICAgICAgICAgICBtYXggPSBfLnNsaWRlQ291bnQgKiAyO1xuICAgICAgICB9XG5cbiAgICAgICAgd2hpbGUgKGJyZWFrUG9pbnQgPCBtYXgpIHtcbiAgICAgICAgICAgIGluZGV4ZXMucHVzaChicmVha1BvaW50KTtcbiAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBjb3VudGVyICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaW5kZXhlcztcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0U2xpY2sgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICByZXR1cm4gdGhpcztcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0U2xpZGVDb3VudCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHNsaWRlc1RyYXZlcnNlZCwgc3dpcGVkU2xpZGUsIGNlbnRlck9mZnNldDtcblxuICAgICAgICBjZW50ZXJPZmZzZXQgPSBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSA/IF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpIDogMDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stc2xpZGUnKS5lYWNoKGZ1bmN0aW9uKGluZGV4LCBzbGlkZSkge1xuICAgICAgICAgICAgICAgIGlmIChzbGlkZS5vZmZzZXRMZWZ0IC0gY2VudGVyT2Zmc2V0ICsgKCQoc2xpZGUpLm91dGVyV2lkdGgoKSAvIDIpID4gKF8uc3dpcGVMZWZ0ICogLTEpKSB7XG4gICAgICAgICAgICAgICAgICAgIHN3aXBlZFNsaWRlID0gc2xpZGU7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgc2xpZGVzVHJhdmVyc2VkID0gTWF0aC5hYnMoJChzd2lwZWRTbGlkZSkuYXR0cignZGF0YS1zbGljay1pbmRleCcpIC0gXy5jdXJyZW50U2xpZGUpIHx8IDE7XG5cbiAgICAgICAgICAgIHJldHVybiBzbGlkZXNUcmF2ZXJzZWQ7XG5cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ29UbyA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0dvVG8gPSBmdW5jdGlvbihzbGlkZSwgZG9udEFuaW1hdGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ2luZGV4JyxcbiAgICAgICAgICAgICAgICBpbmRleDogcGFyc2VJbnQoc2xpZGUpXG4gICAgICAgICAgICB9XG4gICAgICAgIH0sIGRvbnRBbmltYXRlKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdCA9IGZ1bmN0aW9uKGNyZWF0aW9uKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICghJChfLiRzbGlkZXIpLmhhc0NsYXNzKCdzbGljay1pbml0aWFsaXplZCcpKSB7XG5cbiAgICAgICAgICAgICQoXy4kc2xpZGVyKS5hZGRDbGFzcygnc2xpY2staW5pdGlhbGl6ZWQnKTtcblxuICAgICAgICAgICAgXy5idWlsZFJvd3MoKTtcbiAgICAgICAgICAgIF8uYnVpbGRPdXQoKTtcbiAgICAgICAgICAgIF8uc2V0UHJvcHMoKTtcbiAgICAgICAgICAgIF8uc3RhcnRMb2FkKCk7XG4gICAgICAgICAgICBfLmxvYWRTbGlkZXIoKTtcbiAgICAgICAgICAgIF8uaW5pdGlhbGl6ZUV2ZW50cygpO1xuICAgICAgICAgICAgXy51cGRhdGVBcnJvd3MoKTtcbiAgICAgICAgICAgIF8udXBkYXRlRG90cygpO1xuICAgICAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUodHJ1ZSk7XG4gICAgICAgICAgICBfLmZvY3VzSGFuZGxlcigpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY3JlYXRpb24pIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdpbml0JywgW19dKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5pbml0QURBKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcblxuICAgICAgICAgICAgXy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRBREEgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgICAgIG51bURvdEdyb3VwcyA9IE1hdGguY2VpbChfLnNsaWRlQ291bnQgLyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSxcbiAgICAgICAgICAgICAgICB0YWJDb250cm9sSW5kZXhlcyA9IF8uZ2V0TmF2aWdhYmxlSW5kZXhlcygpLmZpbHRlcihmdW5jdGlvbih2YWwpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuICh2YWwgPj0gMCkgJiYgKHZhbCA8IF8uc2xpZGVDb3VudCk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVzLmFkZChfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1jbG9uZWQnKSkuYXR0cih7XG4gICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZScsXG4gICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgIH0pLmZpbmQoJ2EsIGlucHV0LCBidXR0b24sIHNlbGVjdCcpLmF0dHIoe1xuICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICB9KTtcblxuICAgICAgICBpZiAoXy4kZG90cyAhPT0gbnVsbCkge1xuICAgICAgICAgICAgXy4kc2xpZGVzLm5vdChfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1jbG9uZWQnKSkuZWFjaChmdW5jdGlvbihpKSB7XG4gICAgICAgICAgICAgICAgdmFyIHNsaWRlQ29udHJvbEluZGV4ID0gdGFiQ29udHJvbEluZGV4ZXMuaW5kZXhPZihpKTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICdyb2xlJzogJ3RhYnBhbmVsJyxcbiAgICAgICAgICAgICAgICAgICAgJ2lkJzogJ3NsaWNrLXNsaWRlJyArIF8uaW5zdGFuY2VVaWQgKyBpLFxuICAgICAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAtMVxuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgaWYgKHNsaWRlQ29udHJvbEluZGV4ICE9PSAtMSkge1xuICAgICAgICAgICAgICAgICAgIHZhciBhcmlhQnV0dG9uQ29udHJvbCA9ICdzbGljay1zbGlkZS1jb250cm9sJyArIF8uaW5zdGFuY2VVaWQgKyBzbGlkZUNvbnRyb2xJbmRleFxuICAgICAgICAgICAgICAgICAgIGlmICgkKCcjJyArIGFyaWFCdXR0b25Db250cm9sKS5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICAgICAgJ2FyaWEtZGVzY3JpYmVkYnknOiBhcmlhQnV0dG9uQ29udHJvbFxuICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBfLiRkb3RzLmF0dHIoJ3JvbGUnLCAndGFibGlzdCcpLmZpbmQoJ2xpJykuZWFjaChmdW5jdGlvbihpKSB7XG4gICAgICAgICAgICAgICAgdmFyIG1hcHBlZFNsaWRlSW5kZXggPSB0YWJDb250cm9sSW5kZXhlc1tpXTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICdyb2xlJzogJ3ByZXNlbnRhdGlvbidcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuZmluZCgnYnV0dG9uJykuZmlyc3QoKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgJ3JvbGUnOiAndGFiJyxcbiAgICAgICAgICAgICAgICAgICAgJ2lkJzogJ3NsaWNrLXNsaWRlLWNvbnRyb2wnICsgXy5pbnN0YW5jZVVpZCArIGksXG4gICAgICAgICAgICAgICAgICAgICdhcmlhLWNvbnRyb2xzJzogJ3NsaWNrLXNsaWRlJyArIF8uaW5zdGFuY2VVaWQgKyBtYXBwZWRTbGlkZUluZGV4LFxuICAgICAgICAgICAgICAgICAgICAnYXJpYS1sYWJlbCc6IChpICsgMSkgKyAnIG9mICcgKyBudW1Eb3RHcm91cHMsXG4gICAgICAgICAgICAgICAgICAgICdhcmlhLXNlbGVjdGVkJzogbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9KS5lcShfLmN1cnJlbnRTbGlkZSkuZmluZCgnYnV0dG9uJykuYXR0cih7XG4gICAgICAgICAgICAgICAgJ2FyaWEtc2VsZWN0ZWQnOiAndHJ1ZScsXG4gICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJzAnXG4gICAgICAgICAgICB9KS5lbmQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAodmFyIGk9Xy5jdXJyZW50U2xpZGUsIG1heD1pK18ub3B0aW9ucy5zbGlkZXNUb1Nob3c7IGkgPCBtYXg7IGkrKykge1xuICAgICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPbkNoYW5nZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKGkpLmF0dHIoeyd0YWJpbmRleCc6ICcwJ30pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoaSkucmVtb3ZlQXR0cigndGFiaW5kZXgnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLmFjdGl2YXRlQURBKCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRBcnJvd0V2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLiRwcmV2QXJyb3dcbiAgICAgICAgICAgICAgIC5vZmYoJ2NsaWNrLnNsaWNrJylcbiAgICAgICAgICAgICAgIC5vbignY2xpY2suc2xpY2snLCB7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdwcmV2aW91cydcbiAgICAgICAgICAgICAgIH0sIF8uY2hhbmdlU2xpZGUpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93XG4gICAgICAgICAgICAgICAub2ZmKCdjbGljay5zbGljaycpXG4gICAgICAgICAgICAgICAub24oJ2NsaWNrLnNsaWNrJywge1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiAnbmV4dCdcbiAgICAgICAgICAgICAgIH0sIF8uY2hhbmdlU2xpZGUpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdERvdEV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgJCgnbGknLCBfLiRkb3RzKS5vbignY2xpY2suc2xpY2snLCB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ2luZGV4J1xuICAgICAgICAgICAgfSwgXy5jaGFuZ2VTbGlkZSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGRvdHMub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8ub3B0aW9ucy5wYXVzZU9uRG90c0hvdmVyID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgJCgnbGknLCBfLiRkb3RzKVxuICAgICAgICAgICAgICAgIC5vbignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKVxuICAgICAgICAgICAgICAgIC5vbignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0U2xpZGVFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMucGF1c2VPbkhvdmVyICkge1xuXG4gICAgICAgICAgICBfLiRsaXN0Lm9uKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpO1xuICAgICAgICAgICAgXy4kbGlzdC5vbignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0aWFsaXplRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uaW5pdEFycm93RXZlbnRzKCk7XG5cbiAgICAgICAgXy5pbml0RG90RXZlbnRzKCk7XG4gICAgICAgIF8uaW5pdFNsaWRlRXZlbnRzKCk7XG5cbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2hzdGFydC5zbGljayBtb3VzZWRvd24uc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdzdGFydCdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaG1vdmUuc2xpY2sgbW91c2Vtb3ZlLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnbW92ZSdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaGVuZC5zbGljayBtb3VzZXVwLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnZW5kJ1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNoY2FuY2VsLnNsaWNrIG1vdXNlbGVhdmUuc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdlbmQnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcblxuICAgICAgICBfLiRsaXN0Lm9uKCdjbGljay5zbGljaycsIF8uY2xpY2tIYW5kbGVyKTtcblxuICAgICAgICAkKGRvY3VtZW50KS5vbihfLnZpc2liaWxpdHlDaGFuZ2UsICQucHJveHkoXy52aXNpYmlsaXR5LCBfKSk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRsaXN0Lm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPblNlbGVjdCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgJChfLiRzbGlkZVRyYWNrKS5jaGlsZHJlbigpLm9uKCdjbGljay5zbGljaycsIF8uc2VsZWN0SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICAkKHdpbmRvdykub24oJ29yaWVudGF0aW9uY2hhbmdlLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCAkLnByb3h5KF8ub3JpZW50YXRpb25DaGFuZ2UsIF8pKTtcblxuICAgICAgICAkKHdpbmRvdykub24oJ3Jlc2l6ZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgJC5wcm94eShfLnJlc2l6ZSwgXykpO1xuXG4gICAgICAgICQoJ1tkcmFnZ2FibGUhPXRydWVdJywgXy4kc2xpZGVUcmFjaykub24oJ2RyYWdzdGFydCcsIF8ucHJldmVudERlZmF1bHQpO1xuXG4gICAgICAgICQod2luZG93KS5vbignbG9hZC5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5zZXRQb3NpdGlvbik7XG4gICAgICAgICQoXy5zZXRQb3NpdGlvbik7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRVSSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5zaG93KCk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cuc2hvdygpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRkb3RzLnNob3coKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmtleUhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgIC8vRG9udCBzbGlkZSBpZiB0aGUgY3Vyc29yIGlzIGluc2lkZSB0aGUgZm9ybSBmaWVsZHMgYW5kIGFycm93IGtleXMgYXJlIHByZXNzZWRcbiAgICAgICAgaWYoIWV2ZW50LnRhcmdldC50YWdOYW1lLm1hdGNoKCdURVhUQVJFQXxJTlBVVHxTRUxFQ1QnKSkge1xuICAgICAgICAgICAgaWYgKGV2ZW50LmtleUNvZGUgPT09IDM3ICYmIF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6IF8ub3B0aW9ucy5ydGwgPT09IHRydWUgPyAnbmV4dCcgOiAgJ3ByZXZpb3VzJ1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IDM5ICYmIF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6IF8ub3B0aW9ucy5ydGwgPT09IHRydWUgPyAncHJldmlvdXMnIDogJ25leHQnXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5sYXp5TG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGxvYWRSYW5nZSwgY2xvbmVSYW5nZSwgcmFuZ2VTdGFydCwgcmFuZ2VFbmQ7XG5cbiAgICAgICAgZnVuY3Rpb24gbG9hZEltYWdlcyhpbWFnZXNTY29wZSkge1xuXG4gICAgICAgICAgICAkKCdpbWdbZGF0YS1sYXp5XScsIGltYWdlc1Njb3BlKS5lYWNoKGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgdmFyIGltYWdlID0gJCh0aGlzKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VTb3VyY2UgPSAkKHRoaXMpLmF0dHIoJ2RhdGEtbGF6eScpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVNyY1NldCA9ICQodGhpcykuYXR0cignZGF0YS1zcmNzZXQnKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VTaXplcyAgPSAkKHRoaXMpLmF0dHIoJ2RhdGEtc2l6ZXMnKSB8fCBfLiRzbGlkZXIuYXR0cignZGF0YS1zaXplcycpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2ltZycpO1xuXG4gICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25sb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hbmltYXRlKHsgb3BhY2l0eTogMCB9LCAxMDAsIGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGltYWdlU3JjU2V0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc3Jjc2V0JywgaW1hZ2VTcmNTZXQgKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTaXplcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc2l6ZXMnLCBpbWFnZVNpemVzICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc3JjJywgaW1hZ2VTb3VyY2UpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hbmltYXRlKHsgb3BhY2l0eTogMSB9LCAyMDAsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignZGF0YS1sYXp5IGRhdGEtc3Jjc2V0IGRhdGEtc2l6ZXMnKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stbG9hZGluZycpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRlZCcsIFtfLCBpbWFnZSwgaW1hZ2VTb3VyY2VdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9uZXJyb3IgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoICdkYXRhLWxhenknIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcyggJ3NsaWNrLWxvYWRpbmcnIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcyggJ3NsaWNrLWxhenlsb2FkLWVycm9yJyApO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZEVycm9yJywgWyBfLCBpbWFnZSwgaW1hZ2VTb3VyY2UgXSk7XG5cbiAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQuc3JjID0gaW1hZ2VTb3VyY2U7XG5cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICByYW5nZVN0YXJ0ID0gXy5jdXJyZW50U2xpZGUgKyAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIgKyAxKTtcbiAgICAgICAgICAgICAgICByYW5nZUVuZCA9IHJhbmdlU3RhcnQgKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgMjtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcmFuZ2VTdGFydCA9IE1hdGgubWF4KDAsIF8uY3VycmVudFNsaWRlIC0gKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyICsgMSkpO1xuICAgICAgICAgICAgICAgIHJhbmdlRW5kID0gMiArIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMiArIDEpICsgXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByYW5nZVN0YXJ0ID0gXy5vcHRpb25zLmluZmluaXRlID8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIF8uY3VycmVudFNsaWRlIDogXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICByYW5nZUVuZCA9IE1hdGguY2VpbChyYW5nZVN0YXJ0ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAocmFuZ2VTdGFydCA+IDApIHJhbmdlU3RhcnQtLTtcbiAgICAgICAgICAgICAgICBpZiAocmFuZ2VFbmQgPD0gXy5zbGlkZUNvdW50KSByYW5nZUVuZCsrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgbG9hZFJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1zbGlkZScpLnNsaWNlKHJhbmdlU3RhcnQsIHJhbmdlRW5kKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAnYW50aWNpcGF0ZWQnKSB7XG4gICAgICAgICAgICB2YXIgcHJldlNsaWRlID0gcmFuZ2VTdGFydCAtIDEsXG4gICAgICAgICAgICAgICAgbmV4dFNsaWRlID0gcmFuZ2VFbmQsXG4gICAgICAgICAgICAgICAgJHNsaWRlcyA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stc2xpZGUnKTtcblxuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7IGkrKykge1xuICAgICAgICAgICAgICAgIGlmIChwcmV2U2xpZGUgPCAwKSBwcmV2U2xpZGUgPSBfLnNsaWRlQ291bnQgLSAxO1xuICAgICAgICAgICAgICAgIGxvYWRSYW5nZSA9IGxvYWRSYW5nZS5hZGQoJHNsaWRlcy5lcShwcmV2U2xpZGUpKTtcbiAgICAgICAgICAgICAgICBsb2FkUmFuZ2UgPSBsb2FkUmFuZ2UuYWRkKCRzbGlkZXMuZXEobmV4dFNsaWRlKSk7XG4gICAgICAgICAgICAgICAgcHJldlNsaWRlLS07XG4gICAgICAgICAgICAgICAgbmV4dFNsaWRlKys7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsb2FkSW1hZ2VzKGxvYWRSYW5nZSk7XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBjbG9uZVJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1zbGlkZScpO1xuICAgICAgICAgICAgbG9hZEltYWdlcyhjbG9uZVJhbmdlKTtcbiAgICAgICAgfSBlbHNlXG4gICAgICAgIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBjbG9uZVJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1jbG9uZWQnKS5zbGljZSgwLCBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIGxvYWRJbWFnZXMoY2xvbmVSYW5nZSk7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5jdXJyZW50U2xpZGUgPT09IDApIHtcbiAgICAgICAgICAgIGNsb25lUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLWNsb25lZCcpLnNsaWNlKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKiAtMSk7XG4gICAgICAgICAgICBsb2FkSW1hZ2VzKGNsb25lUmFuZ2UpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmxvYWRTbGlkZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHtcbiAgICAgICAgICAgIG9wYWNpdHk6IDFcbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICAgICAgXy5pbml0VUkoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAncHJvZ3Jlc3NpdmUnKSB7XG4gICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5uZXh0ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrTmV4dCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAnbmV4dCdcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLm9yaWVudGF0aW9uQ2hhbmdlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKCk7XG4gICAgICAgIF8uc2V0UG9zaXRpb24oKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucGF1c2UgPSBTbGljay5wcm90b3R5cGUuc2xpY2tQYXVzZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5Q2xlYXIoKTtcbiAgICAgICAgXy5wYXVzZWQgPSB0cnVlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wbGF5ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUGxheSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgIF8ub3B0aW9ucy5hdXRvcGxheSA9IHRydWU7XG4gICAgICAgIF8ucGF1c2VkID0gZmFsc2U7XG4gICAgICAgIF8uZm9jdXNzZWQgPSBmYWxzZTtcbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wb3N0U2xpZGUgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiggIV8udW5zbGlja2VkICkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYWZ0ZXJDaGFuZ2UnLCBbXywgaW5kZXhdKTtcblxuICAgICAgICAgICAgXy5hbmltYXRpbmcgPSBmYWxzZTtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gbnVsbDtcblxuICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG4gICAgICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmluaXRBREEoKTtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPbkNoYW5nZSkge1xuICAgICAgICAgICAgICAgICAgICB2YXIgJGN1cnJlbnRTbGlkZSA9ICQoXy4kc2xpZGVzLmdldChfLmN1cnJlbnRTbGlkZSkpO1xuICAgICAgICAgICAgICAgICAgICAkY3VycmVudFNsaWRlLmF0dHIoJ3RhYmluZGV4JywgMCkuZm9jdXMoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wcmV2ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUHJldiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAncHJldmlvdXMnXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wcmV2ZW50RGVmYXVsdCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucHJvZ3Jlc3NpdmVMYXp5TG9hZCA9IGZ1bmN0aW9uKCB0cnlDb3VudCApIHtcblxuICAgICAgICB0cnlDb3VudCA9IHRyeUNvdW50IHx8IDE7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgJGltZ3NUb0xvYWQgPSAkKCAnaW1nW2RhdGEtbGF6eV0nLCBfLiRzbGlkZXIgKSxcbiAgICAgICAgICAgIGltYWdlLFxuICAgICAgICAgICAgaW1hZ2VTb3VyY2UsXG4gICAgICAgICAgICBpbWFnZVNyY1NldCxcbiAgICAgICAgICAgIGltYWdlU2l6ZXMsXG4gICAgICAgICAgICBpbWFnZVRvTG9hZDtcblxuICAgICAgICBpZiAoICRpbWdzVG9Mb2FkLmxlbmd0aCApIHtcblxuICAgICAgICAgICAgaW1hZ2UgPSAkaW1nc1RvTG9hZC5maXJzdCgpO1xuICAgICAgICAgICAgaW1hZ2VTb3VyY2UgPSBpbWFnZS5hdHRyKCdkYXRhLWxhenknKTtcbiAgICAgICAgICAgIGltYWdlU3JjU2V0ID0gaW1hZ2UuYXR0cignZGF0YS1zcmNzZXQnKTtcbiAgICAgICAgICAgIGltYWdlU2l6ZXMgID0gaW1hZ2UuYXR0cignZGF0YS1zaXplcycpIHx8IF8uJHNsaWRlci5hdHRyKCdkYXRhLXNpemVzJyk7XG4gICAgICAgICAgICBpbWFnZVRvTG9hZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2ltZycpO1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIGlmIChpbWFnZVNyY1NldCkge1xuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NyY3NldCcsIGltYWdlU3JjU2V0ICk7XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKGltYWdlU2l6ZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NpemVzJywgaW1hZ2VTaXplcyApO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoICdzcmMnLCBpbWFnZVNvdXJjZSApXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdkYXRhLWxhenkgZGF0YS1zcmNzZXQgZGF0YS1zaXplcycpXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuYWRhcHRpdmVIZWlnaHQgPT09IHRydWUgKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uc2V0UG9zaXRpb24oKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRlZCcsIFsgXywgaW1hZ2UsIGltYWdlU291cmNlIF0pO1xuICAgICAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCgpO1xuXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmVycm9yID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoIHRyeUNvdW50IDwgMyApIHtcblxuICAgICAgICAgICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAgICAgICAgICogdHJ5IHRvIGxvYWQgdGhlIGltYWdlIDMgdGltZXMsXG4gICAgICAgICAgICAgICAgICAgICAqIGxlYXZlIGEgc2xpZ2h0IGRlbGF5IHNvIHdlIGRvbid0IGdldFxuICAgICAgICAgICAgICAgICAgICAgKiBzZXJ2ZXJzIGJsb2NraW5nIHRoZSByZXF1ZXN0LlxuICAgICAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICAgICAgc2V0VGltZW91dCggZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoIHRyeUNvdW50ICsgMSApO1xuICAgICAgICAgICAgICAgICAgICB9LCA1MDAgKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCAnZGF0YS1sYXp5JyApXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoICdzbGljay1sb2FkaW5nJyApXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoICdzbGljay1sYXp5bG9hZC1lcnJvcicgKTtcblxuICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRFcnJvcicsIFsgXywgaW1hZ2UsIGltYWdlU291cmNlIF0pO1xuXG4gICAgICAgICAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCgpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5zcmMgPSBpbWFnZVNvdXJjZTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYWxsSW1hZ2VzTG9hZGVkJywgWyBfIF0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVmcmVzaCA9IGZ1bmN0aW9uKCBpbml0aWFsaXppbmcgKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBjdXJyZW50U2xpZGUsIGxhc3RWaXNpYmxlSW5kZXg7XG5cbiAgICAgICAgbGFzdFZpc2libGVJbmRleCA9IF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG5cbiAgICAgICAgLy8gaW4gbm9uLWluZmluaXRlIHNsaWRlcnMsIHdlIGRvbid0IHdhbnQgdG8gZ28gcGFzdCB0aGVcbiAgICAgICAgLy8gbGFzdCB2aXNpYmxlIGluZGV4LlxuICAgICAgICBpZiggIV8ub3B0aW9ucy5pbmZpbml0ZSAmJiAoIF8uY3VycmVudFNsaWRlID4gbGFzdFZpc2libGVJbmRleCApKSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IGxhc3RWaXNpYmxlSW5kZXg7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBpZiBsZXNzIHNsaWRlcyB0aGFuIHRvIHNob3csIGdvIHRvIHN0YXJ0LlxuICAgICAgICBpZiAoIF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSAwO1xuXG4gICAgICAgIH1cblxuICAgICAgICBjdXJyZW50U2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcblxuICAgICAgICBfLmRlc3Ryb3kodHJ1ZSk7XG5cbiAgICAgICAgJC5leHRlbmQoXywgXy5pbml0aWFscywgeyBjdXJyZW50U2xpZGU6IGN1cnJlbnRTbGlkZSB9KTtcblxuICAgICAgICBfLmluaXQoKTtcblxuICAgICAgICBpZiggIWluaXRpYWxpemluZyApIHtcblxuICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiAnaW5kZXgnLFxuICAgICAgICAgICAgICAgICAgICBpbmRleDogY3VycmVudFNsaWRlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSwgZmFsc2UpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVnaXN0ZXJCcmVha3BvaW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgYnJlYWtwb2ludCwgY3VycmVudEJyZWFrcG9pbnQsIGwsXG4gICAgICAgICAgICByZXNwb25zaXZlU2V0dGluZ3MgPSBfLm9wdGlvbnMucmVzcG9uc2l2ZSB8fCBudWxsO1xuXG4gICAgICAgIGlmICggJC50eXBlKHJlc3BvbnNpdmVTZXR0aW5ncykgPT09ICdhcnJheScgJiYgcmVzcG9uc2l2ZVNldHRpbmdzLmxlbmd0aCApIHtcblxuICAgICAgICAgICAgXy5yZXNwb25kVG8gPSBfLm9wdGlvbnMucmVzcG9uZFRvIHx8ICd3aW5kb3cnO1xuXG4gICAgICAgICAgICBmb3IgKCBicmVha3BvaW50IGluIHJlc3BvbnNpdmVTZXR0aW5ncyApIHtcblxuICAgICAgICAgICAgICAgIGwgPSBfLmJyZWFrcG9pbnRzLmxlbmd0aC0xO1xuXG4gICAgICAgICAgICAgICAgaWYgKHJlc3BvbnNpdmVTZXR0aW5ncy5oYXNPd25Qcm9wZXJ0eShicmVha3BvaW50KSkge1xuICAgICAgICAgICAgICAgICAgICBjdXJyZW50QnJlYWtwb2ludCA9IHJlc3BvbnNpdmVTZXR0aW5nc1ticmVha3BvaW50XS5icmVha3BvaW50O1xuXG4gICAgICAgICAgICAgICAgICAgIC8vIGxvb3AgdGhyb3VnaCB0aGUgYnJlYWtwb2ludHMgYW5kIGN1dCBvdXQgYW55IGV4aXN0aW5nXG4gICAgICAgICAgICAgICAgICAgIC8vIG9uZXMgd2l0aCB0aGUgc2FtZSBicmVha3BvaW50IG51bWJlciwgd2UgZG9uJ3Qgd2FudCBkdXBlcy5cbiAgICAgICAgICAgICAgICAgICAgd2hpbGUoIGwgPj0gMCApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKCBfLmJyZWFrcG9pbnRzW2xdICYmIF8uYnJlYWtwb2ludHNbbF0gPT09IGN1cnJlbnRCcmVha3BvaW50ICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludHMuc3BsaWNlKGwsMSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBsLS07XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRzLnB1c2goY3VycmVudEJyZWFrcG9pbnQpO1xuICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5nc1tjdXJyZW50QnJlYWtwb2ludF0gPSByZXNwb25zaXZlU2V0dGluZ3NbYnJlYWtwb2ludF0uc2V0dGluZ3M7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5icmVha3BvaW50cy5zb3J0KGZ1bmN0aW9uKGEsIGIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gKCBfLm9wdGlvbnMubW9iaWxlRmlyc3QgKSA/IGEtYiA6IGItYTtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVpbml0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlcyA9XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrXG4gICAgICAgICAgICAgICAgLmNoaWxkcmVuKF8ub3B0aW9ucy5zbGlkZSlcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgXy5zbGlkZUNvdW50ID0gXy4kc2xpZGVzLmxlbmd0aDtcblxuICAgICAgICBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50ICYmIF8uY3VycmVudFNsaWRlICE9PSAwKSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8uY3VycmVudFNsaWRlIC0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICBfLnJlZ2lzdGVyQnJlYWtwb2ludHMoKTtcblxuICAgICAgICBfLnNldFByb3BzKCk7XG4gICAgICAgIF8uc2V0dXBJbmZpbml0ZSgpO1xuICAgICAgICBfLmJ1aWxkQXJyb3dzKCk7XG4gICAgICAgIF8udXBkYXRlQXJyb3dzKCk7XG4gICAgICAgIF8uaW5pdEFycm93RXZlbnRzKCk7XG4gICAgICAgIF8uYnVpbGREb3RzKCk7XG4gICAgICAgIF8udXBkYXRlRG90cygpO1xuICAgICAgICBfLmluaXREb3RFdmVudHMoKTtcbiAgICAgICAgXy5jbGVhblVwU2xpZGVFdmVudHMoKTtcbiAgICAgICAgXy5pbml0U2xpZGVFdmVudHMoKTtcblxuICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZShmYWxzZSwgdHJ1ZSk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uU2VsZWN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAkKF8uJHNsaWRlVHJhY2spLmNoaWxkcmVuKCkub24oJ2NsaWNrLnNsaWNrJywgXy5zZWxlY3RIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uc2V0U2xpZGVDbGFzc2VzKHR5cGVvZiBfLmN1cnJlbnRTbGlkZSA9PT0gJ251bWJlcicgPyBfLmN1cnJlbnRTbGlkZSA6IDApO1xuXG4gICAgICAgIF8uc2V0UG9zaXRpb24oKTtcbiAgICAgICAgXy5mb2N1c0hhbmRsZXIoKTtcblxuICAgICAgICBfLnBhdXNlZCA9ICFfLm9wdGlvbnMuYXV0b3BsYXk7XG4gICAgICAgIF8uYXV0b1BsYXkoKTtcblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcigncmVJbml0JywgW19dKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVzaXplID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICgkKHdpbmRvdykud2lkdGgoKSAhPT0gXy53aW5kb3dXaWR0aCkge1xuICAgICAgICAgICAgY2xlYXJUaW1lb3V0KF8ud2luZG93RGVsYXkpO1xuICAgICAgICAgICAgXy53aW5kb3dEZWxheSA9IHdpbmRvdy5zZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIF8ud2luZG93V2lkdGggPSAkKHdpbmRvdykud2lkdGgoKTtcbiAgICAgICAgICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZSgpO1xuICAgICAgICAgICAgICAgIGlmKCAhXy51bnNsaWNrZWQgKSB7IF8uc2V0UG9zaXRpb24oKTsgfVxuICAgICAgICAgICAgfSwgNTApO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZW1vdmVTbGlkZSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1JlbW92ZSA9IGZ1bmN0aW9uKGluZGV4LCByZW1vdmVCZWZvcmUsIHJlbW92ZUFsbCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAodHlwZW9mKGluZGV4KSA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgICAgICByZW1vdmVCZWZvcmUgPSBpbmRleDtcbiAgICAgICAgICAgIGluZGV4ID0gcmVtb3ZlQmVmb3JlID09PSB0cnVlID8gMCA6IF8uc2xpZGVDb3VudCAtIDE7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpbmRleCA9IHJlbW92ZUJlZm9yZSA9PT0gdHJ1ZSA/IC0taW5kZXggOiBpbmRleDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPCAxIHx8IGluZGV4IDwgMCB8fCBpbmRleCA+IF8uc2xpZGVDb3VudCAtIDEpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgaWYgKHJlbW92ZUFsbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbigpLnJlbW92ZSgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmVxKGluZGV4KS5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlcyA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5hcHBlbmQoXy4kc2xpZGVzKTtcblxuICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IF8uJHNsaWRlcztcblxuICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRDU1MgPSBmdW5jdGlvbihwb3NpdGlvbikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHBvc2l0aW9uUHJvcHMgPSB7fSxcbiAgICAgICAgICAgIHgsIHk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHBvc2l0aW9uID0gLXBvc2l0aW9uO1xuICAgICAgICB9XG4gICAgICAgIHggPSBfLnBvc2l0aW9uUHJvcCA9PSAnbGVmdCcgPyBNYXRoLmNlaWwocG9zaXRpb24pICsgJ3B4JyA6ICcwcHgnO1xuICAgICAgICB5ID0gXy5wb3NpdGlvblByb3AgPT0gJ3RvcCcgPyBNYXRoLmNlaWwocG9zaXRpb24pICsgJ3B4JyA6ICcwcHgnO1xuXG4gICAgICAgIHBvc2l0aW9uUHJvcHNbXy5wb3NpdGlvblByb3BdID0gcG9zaXRpb247XG5cbiAgICAgICAgaWYgKF8udHJhbnNmb3Jtc0VuYWJsZWQgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhwb3NpdGlvblByb3BzKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHBvc2l0aW9uUHJvcHMgPSB7fTtcbiAgICAgICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHBvc2l0aW9uUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlKCcgKyB4ICsgJywgJyArIHkgKyAnKSc7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MocG9zaXRpb25Qcm9wcyk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHBvc2l0aW9uUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlM2QoJyArIHggKyAnLCAnICsgeSArICcsIDBweCknO1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHBvc2l0aW9uUHJvcHMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldERpbWVuc2lvbnMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGxpc3QuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogKCcwcHggJyArIF8ub3B0aW9ucy5jZW50ZXJQYWRkaW5nKVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kbGlzdC5oZWlnaHQoXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJIZWlnaHQodHJ1ZSkgKiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGxpc3QuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogKF8ub3B0aW9ucy5jZW50ZXJQYWRkaW5nICsgJyAwcHgnKVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy5saXN0V2lkdGggPSBfLiRsaXN0LndpZHRoKCk7XG4gICAgICAgIF8ubGlzdEhlaWdodCA9IF8uJGxpc3QuaGVpZ2h0KCk7XG5cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSAmJiBfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uc2xpZGVXaWR0aCA9IE1hdGguY2VpbChfLmxpc3RXaWR0aCAvIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay53aWR0aChNYXRoLmNlaWwoKF8uc2xpZGVXaWR0aCAqIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmxlbmd0aCkpKTtcblxuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLndpZHRoKDUwMDAgKiBfLnNsaWRlQ291bnQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5zbGlkZVdpZHRoID0gTWF0aC5jZWlsKF8ubGlzdFdpZHRoKTtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suaGVpZ2h0KE1hdGguY2VpbCgoXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJIZWlnaHQodHJ1ZSkgKiBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5sZW5ndGgpKSk7XG4gICAgICAgIH1cblxuICAgICAgICB2YXIgb2Zmc2V0ID0gXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJXaWR0aCh0cnVlKSAtIF8uJHNsaWRlcy5maXJzdCgpLndpZHRoKCk7XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gZmFsc2UpIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLndpZHRoKF8uc2xpZGVXaWR0aCAtIG9mZnNldCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldEZhZGUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0YXJnZXRMZWZ0O1xuXG4gICAgICAgIF8uJHNsaWRlcy5lYWNoKGZ1bmN0aW9uKGluZGV4LCBlbGVtZW50KSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKF8uc2xpZGVXaWR0aCAqIGluZGV4KSAqIC0xO1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAkKGVsZW1lbnQpLmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiAncmVsYXRpdmUnLFxuICAgICAgICAgICAgICAgICAgICByaWdodDogdGFyZ2V0TGVmdCxcbiAgICAgICAgICAgICAgICAgICAgdG9wOiAwLFxuICAgICAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyLFxuICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiAwXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQoZWxlbWVudCkuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246ICdyZWxhdGl2ZScsXG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IHRhcmdldExlZnQsXG4gICAgICAgICAgICAgICAgICAgIHRvcDogMCxcbiAgICAgICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMixcbiAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogMFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXMuZXEoXy5jdXJyZW50U2xpZGUpLmNzcyh7XG4gICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAxLFxuICAgICAgICAgICAgb3BhY2l0eTogMVxuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0SGVpZ2h0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAxICYmIF8ub3B0aW9ucy5hZGFwdGl2ZUhlaWdodCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB2YXIgdGFyZ2V0SGVpZ2h0ID0gXy4kc2xpZGVzLmVxKF8uY3VycmVudFNsaWRlKS5vdXRlckhlaWdodCh0cnVlKTtcbiAgICAgICAgICAgIF8uJGxpc3QuY3NzKCdoZWlnaHQnLCB0YXJnZXRIZWlnaHQpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldE9wdGlvbiA9XG4gICAgU2xpY2sucHJvdG90eXBlLnNsaWNrU2V0T3B0aW9uID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgLyoqXG4gICAgICAgICAqIGFjY2VwdHMgYXJndW1lbnRzIGluIGZvcm1hdCBvZjpcbiAgICAgICAgICpcbiAgICAgICAgICogIC0gZm9yIGNoYW5naW5nIGEgc2luZ2xlIG9wdGlvbidzIHZhbHVlOlxuICAgICAgICAgKiAgICAgLnNsaWNrKFwic2V0T3B0aW9uXCIsIG9wdGlvbiwgdmFsdWUsIHJlZnJlc2ggKVxuICAgICAgICAgKlxuICAgICAgICAgKiAgLSBmb3IgY2hhbmdpbmcgYSBzZXQgb2YgcmVzcG9uc2l2ZSBvcHRpb25zOlxuICAgICAgICAgKiAgICAgLnNsaWNrKFwic2V0T3B0aW9uXCIsICdyZXNwb25zaXZlJywgW3t9LCAuLi5dLCByZWZyZXNoIClcbiAgICAgICAgICpcbiAgICAgICAgICogIC0gZm9yIHVwZGF0aW5nIG11bHRpcGxlIHZhbHVlcyBhdCBvbmNlIChub3QgcmVzcG9uc2l2ZSlcbiAgICAgICAgICogICAgIC5zbGljayhcInNldE9wdGlvblwiLCB7ICdvcHRpb24nOiB2YWx1ZSwgLi4uIH0sIHJlZnJlc2ggKVxuICAgICAgICAgKi9cblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGwsIGl0ZW0sIG9wdGlvbiwgdmFsdWUsIHJlZnJlc2ggPSBmYWxzZSwgdHlwZTtcblxuICAgICAgICBpZiggJC50eXBlKCBhcmd1bWVudHNbMF0gKSA9PT0gJ29iamVjdCcgKSB7XG5cbiAgICAgICAgICAgIG9wdGlvbiA9ICBhcmd1bWVudHNbMF07XG4gICAgICAgICAgICByZWZyZXNoID0gYXJndW1lbnRzWzFdO1xuICAgICAgICAgICAgdHlwZSA9ICdtdWx0aXBsZSc7XG5cbiAgICAgICAgfSBlbHNlIGlmICggJC50eXBlKCBhcmd1bWVudHNbMF0gKSA9PT0gJ3N0cmluZycgKSB7XG5cbiAgICAgICAgICAgIG9wdGlvbiA9ICBhcmd1bWVudHNbMF07XG4gICAgICAgICAgICB2YWx1ZSA9IGFyZ3VtZW50c1sxXTtcbiAgICAgICAgICAgIHJlZnJlc2ggPSBhcmd1bWVudHNbMl07XG5cbiAgICAgICAgICAgIGlmICggYXJndW1lbnRzWzBdID09PSAncmVzcG9uc2l2ZScgJiYgJC50eXBlKCBhcmd1bWVudHNbMV0gKSA9PT0gJ2FycmF5JyApIHtcblxuICAgICAgICAgICAgICAgIHR5cGUgPSAncmVzcG9uc2l2ZSc7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIHR5cGVvZiBhcmd1bWVudHNbMV0gIT09ICd1bmRlZmluZWQnICkge1xuXG4gICAgICAgICAgICAgICAgdHlwZSA9ICdzaW5nbGUnO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggdHlwZSA9PT0gJ3NpbmdsZScgKSB7XG5cbiAgICAgICAgICAgIF8ub3B0aW9uc1tvcHRpb25dID0gdmFsdWU7XG5cblxuICAgICAgICB9IGVsc2UgaWYgKCB0eXBlID09PSAnbXVsdGlwbGUnICkge1xuXG4gICAgICAgICAgICAkLmVhY2goIG9wdGlvbiAsIGZ1bmN0aW9uKCBvcHQsIHZhbCApIHtcblxuICAgICAgICAgICAgICAgIF8ub3B0aW9uc1tvcHRdID0gdmFsO1xuXG4gICAgICAgICAgICB9KTtcblxuXG4gICAgICAgIH0gZWxzZSBpZiAoIHR5cGUgPT09ICdyZXNwb25zaXZlJyApIHtcblxuICAgICAgICAgICAgZm9yICggaXRlbSBpbiB2YWx1ZSApIHtcblxuICAgICAgICAgICAgICAgIGlmKCAkLnR5cGUoIF8ub3B0aW9ucy5yZXNwb25zaXZlICkgIT09ICdhcnJheScgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUgPSBbIHZhbHVlW2l0ZW1dIF07XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGwgPSBfLm9wdGlvbnMucmVzcG9uc2l2ZS5sZW5ndGgtMTtcblxuICAgICAgICAgICAgICAgICAgICAvLyBsb29wIHRocm91Z2ggdGhlIHJlc3BvbnNpdmUgb2JqZWN0IGFuZCBzcGxpY2Ugb3V0IGR1cGxpY2F0ZXMuXG4gICAgICAgICAgICAgICAgICAgIHdoaWxlKCBsID49IDAgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMucmVzcG9uc2l2ZVtsXS5icmVha3BvaW50ID09PSB2YWx1ZVtpdGVtXS5icmVha3BvaW50ICkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUuc3BsaWNlKGwsMSk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAgICAgbC0tO1xuXG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZS5wdXNoKCB2YWx1ZVtpdGVtXSApO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggcmVmcmVzaCApIHtcblxuICAgICAgICAgICAgXy51bmxvYWQoKTtcbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRQb3NpdGlvbiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLnNldERpbWVuc2lvbnMoKTtcblxuICAgICAgICBfLnNldEhlaWdodCgpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uc2V0Q1NTKF8uZ2V0TGVmdChfLmN1cnJlbnRTbGlkZSkpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5zZXRGYWRlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignc2V0UG9zaXRpb24nLCBbX10pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRQcm9wcyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGJvZHlTdHlsZSA9IGRvY3VtZW50LmJvZHkuc3R5bGU7XG5cbiAgICAgICAgXy5wb3NpdGlvblByb3AgPSBfLm9wdGlvbnMudmVydGljYWwgPT09IHRydWUgPyAndG9wJyA6ICdsZWZ0JztcblxuICAgICAgICBpZiAoXy5wb3NpdGlvblByb3AgPT09ICd0b3AnKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLXZlcnRpY2FsJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLXZlcnRpY2FsJyk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYm9keVN0eWxlLldlYmtpdFRyYW5zaXRpb24gIT09IHVuZGVmaW5lZCB8fFxuICAgICAgICAgICAgYm9keVN0eWxlLk1velRyYW5zaXRpb24gIT09IHVuZGVmaW5lZCB8fFxuICAgICAgICAgICAgYm9keVN0eWxlLm1zVHJhbnNpdGlvbiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnVzZUNTUyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uY3NzVHJhbnNpdGlvbnMgPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuZmFkZSApIHtcbiAgICAgICAgICAgIGlmICggdHlwZW9mIF8ub3B0aW9ucy56SW5kZXggPT09ICdudW1iZXInICkge1xuICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMuekluZGV4IDwgMyApIHtcbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnpJbmRleCA9IDM7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBfLm9wdGlvbnMuekluZGV4ID0gXy5kZWZhdWx0cy56SW5kZXg7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYm9keVN0eWxlLk9UcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICdPVHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctby10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICdPVHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLnBlcnNwZWN0aXZlUHJvcGVydHkgPT09IHVuZGVmaW5lZCAmJiBib2R5U3R5bGUud2Via2l0UGVyc3BlY3RpdmUgPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUuTW96VHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnTW96VHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctbW96LXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ01velRyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5wZXJzcGVjdGl2ZVByb3BlcnR5ID09PSB1bmRlZmluZWQgJiYgYm9keVN0eWxlLk1velBlcnNwZWN0aXZlID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLndlYmtpdFRyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ3dlYmtpdFRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLXdlYmtpdC10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICd3ZWJraXRUcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUucGVyc3BlY3RpdmVQcm9wZXJ0eSA9PT0gdW5kZWZpbmVkICYmIGJvZHlTdHlsZS53ZWJraXRQZXJzcGVjdGl2ZSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5tc1RyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ21zVHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctbXMtdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnbXNUcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUubXNUcmFuc2Zvcm0gPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUudHJhbnNmb3JtICE9PSB1bmRlZmluZWQgJiYgXy5hbmltVHlwZSAhPT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAndHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICd0cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICd0cmFuc2l0aW9uJztcbiAgICAgICAgfVxuICAgICAgICBfLnRyYW5zZm9ybXNFbmFibGVkID0gXy5vcHRpb25zLnVzZVRyYW5zZm9ybSAmJiAoXy5hbmltVHlwZSAhPT0gbnVsbCAmJiBfLmFuaW1UeXBlICE9PSBmYWxzZSk7XG4gICAgfTtcblxuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldFNsaWRlQ2xhc3NlcyA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgY2VudGVyT2Zmc2V0LCBhbGxTbGlkZXMsIGluZGV4T2Zmc2V0LCByZW1haW5kZXI7XG5cbiAgICAgICAgYWxsU2xpZGVzID0gXy4kc2xpZGVyXG4gICAgICAgICAgICAuZmluZCgnLnNsaWNrLXNsaWRlJylcbiAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stYWN0aXZlIHNsaWNrLWNlbnRlciBzbGljay1jdXJyZW50JylcbiAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICd0cnVlJyk7XG5cbiAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAuZXEoaW5kZXgpXG4gICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWN1cnJlbnQnKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcblxuICAgICAgICAgICAgdmFyIGV2ZW5Db2VmID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAlIDIgPT09IDAgPyAxIDogMDtcblxuICAgICAgICAgICAgY2VudGVyT2Zmc2V0ID0gTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMik7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcblxuICAgICAgICAgICAgICAgIGlmIChpbmRleCA+PSBjZW50ZXJPZmZzZXQgJiYgaW5kZXggPD0gKF8uc2xpZGVDb3VudCAtIDEpIC0gY2VudGVyT2Zmc2V0KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4IC0gY2VudGVyT2Zmc2V0ICsgZXZlbkNvZWYsIGluZGV4ICsgY2VudGVyT2Zmc2V0ICsgMSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBpbmRleE9mZnNldCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyBpbmRleDtcbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXhPZmZzZXQgLSBjZW50ZXJPZmZzZXQgKyAxICsgZXZlbkNvZWYsIGluZGV4T2Zmc2V0ICsgY2VudGVyT2Zmc2V0ICsgMilcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKGluZGV4ID09PSAwKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuZXEoYWxsU2xpZGVzLmxlbmd0aCAtIDEgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoaW5kZXggPT09IF8uc2xpZGVDb3VudCAtIDEpIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5lcShfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAuZXEoaW5kZXgpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBpZiAoaW5kZXggPj0gMCAmJiBpbmRleCA8PSAoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykpIHtcblxuICAgICAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXgsIGluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChhbGxTbGlkZXMubGVuZ3RoIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgcmVtYWluZGVyID0gXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgICAgICBpbmRleE9mZnNldCA9IF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSA/IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyBpbmRleCA6IGluZGV4O1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICYmIChfLnNsaWRlQ291bnQgLSBpbmRleCkgPCBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXhPZmZzZXQgLSAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIHJlbWFpbmRlciksIGluZGV4T2Zmc2V0ICsgcmVtYWluZGVyKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4T2Zmc2V0LCBpbmRleE9mZnNldCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAnb25kZW1hbmQnIHx8IF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ2FudGljaXBhdGVkJykge1xuICAgICAgICAgICAgXy5sYXp5TG9hZCgpO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXR1cEluZmluaXRlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgaSwgc2xpZGVJbmRleCwgaW5maW5pdGVDb3VudDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8ub3B0aW9ucy5jZW50ZXJNb2RlID0gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlICYmIF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICBzbGlkZUluZGV4ID0gbnVsbDtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZUNvdW50ID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIDE7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgaW5maW5pdGVDb3VudCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgZm9yIChpID0gXy5zbGlkZUNvdW50OyBpID4gKF8uc2xpZGVDb3VudCAtXG4gICAgICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZUNvdW50KTsgaSAtPSAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHNsaWRlSW5kZXggPSBpIC0gMTtcbiAgICAgICAgICAgICAgICAgICAgJChfLiRzbGlkZXNbc2xpZGVJbmRleF0pLmNsb25lKHRydWUpLmF0dHIoJ2lkJywgJycpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1zbGljay1pbmRleCcsIHNsaWRlSW5kZXggLSBfLnNsaWRlQ291bnQpXG4gICAgICAgICAgICAgICAgICAgICAgICAucHJlcGVuZFRvKF8uJHNsaWRlVHJhY2spLmFkZENsYXNzKCdzbGljay1jbG9uZWQnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZm9yIChpID0gMDsgaSA8IGluZmluaXRlQ291bnQgICsgXy5zbGlkZUNvdW50OyBpICs9IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgc2xpZGVJbmRleCA9IGk7XG4gICAgICAgICAgICAgICAgICAgICQoXy4kc2xpZGVzW3NsaWRlSW5kZXhdKS5jbG9uZSh0cnVlKS5hdHRyKCdpZCcsICcnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBzbGlkZUluZGV4ICsgXy5zbGlkZUNvdW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spLmFkZENsYXNzKCdzbGljay1jbG9uZWQnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stY2xvbmVkJykuZmluZCgnW2lkXScpLmVhY2goZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cignaWQnLCAnJyk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmludGVycnVwdCA9IGZ1bmN0aW9uKCB0b2dnbGUgKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmKCAhdG9nZ2xlICkge1xuICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICB9XG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSB0b2dnbGU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNlbGVjdEhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICB2YXIgdGFyZ2V0RWxlbWVudCA9XG4gICAgICAgICAgICAkKGV2ZW50LnRhcmdldCkuaXMoJy5zbGljay1zbGlkZScpID9cbiAgICAgICAgICAgICAgICAkKGV2ZW50LnRhcmdldCkgOlxuICAgICAgICAgICAgICAgICQoZXZlbnQudGFyZ2V0KS5wYXJlbnRzKCcuc2xpY2stc2xpZGUnKTtcblxuICAgICAgICB2YXIgaW5kZXggPSBwYXJzZUludCh0YXJnZXRFbGVtZW50LmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnKSk7XG5cbiAgICAgICAgaWYgKCFpbmRleCkgaW5kZXggPSAwO1xuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihpbmRleCwgZmFsc2UsIHRydWUpO1xuICAgICAgICAgICAgcmV0dXJuO1xuXG4gICAgICAgIH1cblxuICAgICAgICBfLnNsaWRlSGFuZGxlcihpbmRleCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNsaWRlSGFuZGxlciA9IGZ1bmN0aW9uKGluZGV4LCBzeW5jLCBkb250QW5pbWF0ZSkge1xuXG4gICAgICAgIHZhciB0YXJnZXRTbGlkZSwgYW5pbVNsaWRlLCBvbGRTbGlkZSwgc2xpZGVMZWZ0LCB0YXJnZXRMZWZ0ID0gbnVsbCxcbiAgICAgICAgICAgIF8gPSB0aGlzLCBuYXZUYXJnZXQ7XG5cbiAgICAgICAgc3luYyA9IHN5bmMgfHwgZmFsc2U7XG5cbiAgICAgICAgaWYgKF8uYW5pbWF0aW5nID09PSB0cnVlICYmIF8ub3B0aW9ucy53YWl0Rm9yQW5pbWF0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlICYmIF8uY3VycmVudFNsaWRlID09PSBpbmRleCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN5bmMgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLmFzTmF2Rm9yKGluZGV4KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRhcmdldFNsaWRlID0gaW5kZXg7XG4gICAgICAgIHRhcmdldExlZnQgPSBfLmdldExlZnQodGFyZ2V0U2xpZGUpO1xuICAgICAgICBzbGlkZUxlZnQgPSBfLmdldExlZnQoXy5jdXJyZW50U2xpZGUpO1xuXG4gICAgICAgIF8uY3VycmVudExlZnQgPSBfLnN3aXBlTGVmdCA9PT0gbnVsbCA/IHNsaWRlTGVmdCA6IF8uc3dpcGVMZWZ0O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSBmYWxzZSAmJiAoaW5kZXggPCAwIHx8IGluZGV4ID4gXy5nZXREb3RDb3VudCgpICogXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hbmltYXRlU2xpZGUoc2xpZGVMZWZ0LCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlICYmIChpbmRleCA8IDAgfHwgaW5kZXggPiAoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSkpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYW5pbWF0ZVNsaWRlKHNsaWRlTGVmdCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcbiAgICAgICAgICAgIGNsZWFySW50ZXJ2YWwoXy5hdXRvUGxheVRpbWVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0YXJnZXRTbGlkZSA8IDApIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSBfLnNsaWRlQ291bnQgLSAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gXy5zbGlkZUNvdW50ICsgdGFyZ2V0U2xpZGU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodGFyZ2V0U2xpZGUgPj0gXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gMDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gdGFyZ2V0U2xpZGUgLSBfLnNsaWRlQ291bnQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBhbmltU2xpZGUgPSB0YXJnZXRTbGlkZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uYW5pbWF0aW5nID0gdHJ1ZTtcblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYmVmb3JlQ2hhbmdlJywgW18sIF8uY3VycmVudFNsaWRlLCBhbmltU2xpZGVdKTtcblxuICAgICAgICBvbGRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IGFuaW1TbGlkZTtcblxuICAgICAgICBfLnNldFNsaWRlQ2xhc3NlcyhfLmN1cnJlbnRTbGlkZSk7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXNOYXZGb3IgKSB7XG5cbiAgICAgICAgICAgIG5hdlRhcmdldCA9IF8uZ2V0TmF2VGFyZ2V0KCk7XG4gICAgICAgICAgICBuYXZUYXJnZXQgPSBuYXZUYXJnZXQuc2xpY2soJ2dldFNsaWNrJyk7XG5cbiAgICAgICAgICAgIGlmICggbmF2VGFyZ2V0LnNsaWRlQ291bnQgPD0gbmF2VGFyZ2V0Lm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuICAgICAgICAgICAgICAgIG5hdlRhcmdldC5zZXRTbGlkZUNsYXNzZXMoXy5jdXJyZW50U2xpZGUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBfLnVwZGF0ZURvdHMoKTtcbiAgICAgICAgXy51cGRhdGVBcnJvd3MoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICAgICAgXy5mYWRlU2xpZGVPdXQob2xkU2xpZGUpO1xuXG4gICAgICAgICAgICAgICAgXy5mYWRlU2xpZGUoYW5pbVNsaWRlLCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgXy5hbmltYXRlSGVpZ2h0KCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5hbmltYXRlU2xpZGUodGFyZ2V0TGVmdCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zdGFydExvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cuaGlkZSgpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LmhpZGUoKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kZG90cy5oaWRlKCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZURpcmVjdGlvbiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciB4RGlzdCwgeURpc3QsIHIsIHN3aXBlQW5nbGUsIF8gPSB0aGlzO1xuXG4gICAgICAgIHhEaXN0ID0gXy50b3VjaE9iamVjdC5zdGFydFggLSBfLnRvdWNoT2JqZWN0LmN1clg7XG4gICAgICAgIHlEaXN0ID0gXy50b3VjaE9iamVjdC5zdGFydFkgLSBfLnRvdWNoT2JqZWN0LmN1clk7XG4gICAgICAgIHIgPSBNYXRoLmF0YW4yKHlEaXN0LCB4RGlzdCk7XG5cbiAgICAgICAgc3dpcGVBbmdsZSA9IE1hdGgucm91bmQociAqIDE4MCAvIE1hdGguUEkpO1xuICAgICAgICBpZiAoc3dpcGVBbmdsZSA8IDApIHtcbiAgICAgICAgICAgIHN3aXBlQW5nbGUgPSAzNjAgLSBNYXRoLmFicyhzd2lwZUFuZ2xlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICgoc3dpcGVBbmdsZSA8PSA0NSkgJiYgKHN3aXBlQW5nbGUgPj0gMCkpIHtcbiAgICAgICAgICAgIHJldHVybiAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAnbGVmdCcgOiAncmlnaHQnKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPD0gMzYwKSAmJiAoc3dpcGVBbmdsZSA+PSAzMTUpKSB7XG4gICAgICAgICAgICByZXR1cm4gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gJ2xlZnQnIDogJ3JpZ2h0Jyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKChzd2lwZUFuZ2xlID49IDEzNSkgJiYgKHN3aXBlQW5nbGUgPD0gMjI1KSkge1xuICAgICAgICAgICAgcmV0dXJuIChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/ICdyaWdodCcgOiAnbGVmdCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPj0gMzUpICYmIChzd2lwZUFuZ2xlIDw9IDEzNSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gJ2Rvd24nO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gJ3VwJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiAndmVydGljYWwnO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZUVuZCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgc2xpZGVDb3VudCxcbiAgICAgICAgICAgIGRpcmVjdGlvbjtcblxuICAgICAgICBfLmRyYWdnaW5nID0gZmFsc2U7XG4gICAgICAgIF8uc3dpcGluZyA9IGZhbHNlO1xuXG4gICAgICAgIGlmIChfLnNjcm9sbGluZykge1xuICAgICAgICAgICAgXy5zY3JvbGxpbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcbiAgICAgICAgXy5zaG91bGRDbGljayA9ICggXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA+IDEwICkgPyBmYWxzZSA6IHRydWU7XG5cbiAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LmN1clggPT09IHVuZGVmaW5lZCApIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy50b3VjaE9iamVjdC5lZGdlSGl0ID09PSB0cnVlICkge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2VkZ2UnLCBbXywgXy5zd2lwZURpcmVjdGlvbigpIF0pO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID49IF8udG91Y2hPYmplY3QubWluU3dpcGUgKSB7XG5cbiAgICAgICAgICAgIGRpcmVjdGlvbiA9IF8uc3dpcGVEaXJlY3Rpb24oKTtcblxuICAgICAgICAgICAgc3dpdGNoICggZGlyZWN0aW9uICkge1xuXG4gICAgICAgICAgICAgICAgY2FzZSAnbGVmdCc6XG4gICAgICAgICAgICAgICAgY2FzZSAnZG93bic6XG5cbiAgICAgICAgICAgICAgICAgICAgc2xpZGVDb3VudCA9XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmNoZWNrTmF2aWdhYmxlKCBfLmN1cnJlbnRTbGlkZSArIF8uZ2V0U2xpZGVDb3VudCgpICkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlICsgXy5nZXRTbGlkZUNvdW50KCk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50RGlyZWN0aW9uID0gMDtcblxuICAgICAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgICAgIGNhc2UgJ3JpZ2h0JzpcbiAgICAgICAgICAgICAgICBjYXNlICd1cCc6XG5cbiAgICAgICAgICAgICAgICAgICAgc2xpZGVDb3VudCA9XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmNoZWNrTmF2aWdhYmxlKCBfLmN1cnJlbnRTbGlkZSAtIF8uZ2V0U2xpZGVDb3VudCgpICkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlIC0gXy5nZXRTbGlkZUNvdW50KCk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50RGlyZWN0aW9uID0gMTtcblxuICAgICAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgICAgIGRlZmF1bHQ6XG5cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiggZGlyZWN0aW9uICE9ICd2ZXJ0aWNhbCcgKSB7XG5cbiAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlciggc2xpZGVDb3VudCApO1xuICAgICAgICAgICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignc3dpcGUnLCBbXywgZGlyZWN0aW9uIF0pO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LnN0YXJ0WCAhPT0gXy50b3VjaE9iamVjdC5jdXJYICkge1xuXG4gICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoIF8uY3VycmVudFNsaWRlICk7XG4gICAgICAgICAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZUhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoKF8ub3B0aW9ucy5zd2lwZSA9PT0gZmFsc2UpIHx8ICgnb250b3VjaGVuZCcgaW4gZG9jdW1lbnQgJiYgXy5vcHRpb25zLnN3aXBlID09PSBmYWxzZSkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuZHJhZ2dhYmxlID09PSBmYWxzZSAmJiBldmVudC50eXBlLmluZGV4T2YoJ21vdXNlJykgIT09IC0xKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBfLnRvdWNoT2JqZWN0LmZpbmdlckNvdW50ID0gZXZlbnQub3JpZ2luYWxFdmVudCAmJiBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMgIT09IHVuZGVmaW5lZCA/XG4gICAgICAgICAgICBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMubGVuZ3RoIDogMTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0Lm1pblN3aXBlID0gXy5saXN0V2lkdGggLyBfLm9wdGlvbnNcbiAgICAgICAgICAgIC50b3VjaFRocmVzaG9sZDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdC5taW5Td2lwZSA9IF8ubGlzdEhlaWdodCAvIF8ub3B0aW9uc1xuICAgICAgICAgICAgICAgIC50b3VjaFRocmVzaG9sZDtcbiAgICAgICAgfVxuXG4gICAgICAgIHN3aXRjaCAoZXZlbnQuZGF0YS5hY3Rpb24pIHtcblxuICAgICAgICAgICAgY2FzZSAnc3RhcnQnOlxuICAgICAgICAgICAgICAgIF8uc3dpcGVTdGFydChldmVudCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ21vdmUnOlxuICAgICAgICAgICAgICAgIF8uc3dpcGVNb3ZlKGV2ZW50KTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnZW5kJzpcbiAgICAgICAgICAgICAgICBfLnN3aXBlRW5kKGV2ZW50KTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlTW92ZSA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgZWRnZVdhc0hpdCA9IGZhbHNlLFxuICAgICAgICAgICAgY3VyTGVmdCwgc3dpcGVEaXJlY3Rpb24sIHN3aXBlTGVuZ3RoLCBwb3NpdGlvbk9mZnNldCwgdG91Y2hlcywgdmVydGljYWxTd2lwZUxlbmd0aDtcblxuICAgICAgICB0b3VjaGVzID0gZXZlbnQub3JpZ2luYWxFdmVudCAhPT0gdW5kZWZpbmVkID8gZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzIDogbnVsbDtcblxuICAgICAgICBpZiAoIV8uZHJhZ2dpbmcgfHwgXy5zY3JvbGxpbmcgfHwgdG91Y2hlcyAmJiB0b3VjaGVzLmxlbmd0aCAhPT0gMSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgY3VyTGVmdCA9IF8uZ2V0TGVmdChfLmN1cnJlbnRTbGlkZSk7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5jdXJYID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlc1swXS5wYWdlWCA6IGV2ZW50LmNsaWVudFg7XG4gICAgICAgIF8udG91Y2hPYmplY3QuY3VyWSA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXNbMF0ucGFnZVkgOiBldmVudC5jbGllbnRZO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPSBNYXRoLnJvdW5kKE1hdGguc3FydChcbiAgICAgICAgICAgIE1hdGgucG93KF8udG91Y2hPYmplY3QuY3VyWCAtIF8udG91Y2hPYmplY3Quc3RhcnRYLCAyKSkpO1xuXG4gICAgICAgIHZlcnRpY2FsU3dpcGVMZW5ndGggPSBNYXRoLnJvdW5kKE1hdGguc3FydChcbiAgICAgICAgICAgIE1hdGgucG93KF8udG91Y2hPYmplY3QuY3VyWSAtIF8udG91Y2hPYmplY3Quc3RhcnRZLCAyKSkpO1xuXG4gICAgICAgIGlmICghXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyAmJiAhXy5zd2lwaW5nICYmIHZlcnRpY2FsU3dpcGVMZW5ndGggPiA0KSB7XG4gICAgICAgICAgICBfLnNjcm9sbGluZyA9IHRydWU7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA9IHZlcnRpY2FsU3dpcGVMZW5ndGg7XG4gICAgICAgIH1cblxuICAgICAgICBzd2lwZURpcmVjdGlvbiA9IF8uc3dpcGVEaXJlY3Rpb24oKTtcblxuICAgICAgICBpZiAoZXZlbnQub3JpZ2luYWxFdmVudCAhPT0gdW5kZWZpbmVkICYmIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPiA0KSB7XG4gICAgICAgICAgICBfLnN3aXBpbmcgPSB0cnVlO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHBvc2l0aW9uT2Zmc2V0ID0gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gMSA6IC0xKSAqIChfLnRvdWNoT2JqZWN0LmN1clggPiBfLnRvdWNoT2JqZWN0LnN0YXJ0WCA/IDEgOiAtMSk7XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBwb3NpdGlvbk9mZnNldCA9IF8udG91Y2hPYmplY3QuY3VyWSA+IF8udG91Y2hPYmplY3Quc3RhcnRZID8gMSA6IC0xO1xuICAgICAgICB9XG5cblxuICAgICAgICBzd2lwZUxlbmd0aCA9IF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGg7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5lZGdlSGl0ID0gZmFsc2U7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGlmICgoXy5jdXJyZW50U2xpZGUgPT09IDAgJiYgc3dpcGVEaXJlY3Rpb24gPT09ICdyaWdodCcpIHx8IChfLmN1cnJlbnRTbGlkZSA+PSBfLmdldERvdENvdW50KCkgJiYgc3dpcGVEaXJlY3Rpb24gPT09ICdsZWZ0JykpIHtcbiAgICAgICAgICAgICAgICBzd2lwZUxlbmd0aCA9IF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggKiBfLm9wdGlvbnMuZWRnZUZyaWN0aW9uO1xuICAgICAgICAgICAgICAgIF8udG91Y2hPYmplY3QuZWRnZUhpdCA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBjdXJMZWZ0ICsgc3dpcGVMZW5ndGggKiBwb3NpdGlvbk9mZnNldDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gY3VyTGVmdCArIChzd2lwZUxlbmd0aCAqIChfLiRsaXN0LmhlaWdodCgpIC8gXy5saXN0V2lkdGgpKSAqIHBvc2l0aW9uT2Zmc2V0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IGN1ckxlZnQgKyBzd2lwZUxlbmd0aCAqIHBvc2l0aW9uT2Zmc2V0O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlIHx8IF8ub3B0aW9ucy50b3VjaE1vdmUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5hbmltYXRpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gbnVsbDtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uc2V0Q1NTKF8uc3dpcGVMZWZ0KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVTdGFydCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdG91Y2hlcztcblxuICAgICAgICBfLmludGVycnVwdGVkID0gdHJ1ZTtcblxuICAgICAgICBpZiAoXy50b3VjaE9iamVjdC5maW5nZXJDb3VudCAhPT0gMSB8fCBfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGV2ZW50Lm9yaWdpbmFsRXZlbnQgIT09IHVuZGVmaW5lZCAmJiBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdG91Y2hlcyA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlc1swXTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udG91Y2hPYmplY3Quc3RhcnRYID0gXy50b3VjaE9iamVjdC5jdXJYID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlcy5wYWdlWCA6IGV2ZW50LmNsaWVudFg7XG4gICAgICAgIF8udG91Y2hPYmplY3Quc3RhcnRZID0gXy50b3VjaE9iamVjdC5jdXJZID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlcy5wYWdlWSA6IGV2ZW50LmNsaWVudFk7XG5cbiAgICAgICAgXy5kcmFnZ2luZyA9IHRydWU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVuZmlsdGVyU2xpZGVzID0gU2xpY2sucHJvdG90eXBlLnNsaWNrVW5maWx0ZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uJHNsaWRlc0NhY2hlICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG5cbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51bmxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgJCgnLnNsaWNrLWNsb25lZCcsIF8uJHNsaWRlcikucmVtb3ZlKCk7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMpIHtcbiAgICAgICAgICAgIF8uJGRvdHMucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy4kcHJldkFycm93ICYmIF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMucHJldkFycm93KSkge1xuICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uJG5leHRBcnJvdyAmJiBfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLm5leHRBcnJvdykpIHtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1zbGlkZSBzbGljay1hY3RpdmUgc2xpY2stdmlzaWJsZSBzbGljay1jdXJyZW50JylcbiAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICd0cnVlJylcbiAgICAgICAgICAgIC5jc3MoJ3dpZHRoJywgJycpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51bnNsaWNrID0gZnVuY3Rpb24oZnJvbUJyZWFrcG9pbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCd1bnNsaWNrJywgW18sIGZyb21CcmVha3BvaW50XSk7XG4gICAgICAgIF8uZGVzdHJveSgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51cGRhdGVBcnJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBjZW50ZXJPZmZzZXQ7XG5cbiAgICAgICAgY2VudGVyT2Zmc2V0ID0gTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMik7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmXG4gICAgICAgICAgICBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICYmXG4gICAgICAgICAgICAhXy5vcHRpb25zLmluZmluaXRlICkge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgaWYgKF8uY3VycmVudFNsaWRlID09PSAwKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50IC0gMSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVwZGF0ZURvdHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgXy4kZG90c1xuICAgICAgICAgICAgICAgIC5maW5kKCdsaScpXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgLmVuZCgpO1xuXG4gICAgICAgICAgICBfLiRkb3RzXG4gICAgICAgICAgICAgICAgLmZpbmQoJ2xpJylcbiAgICAgICAgICAgICAgICAuZXEoTWF0aC5mbG9vcihfLmN1cnJlbnRTbGlkZSAvIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnZpc2liaWxpdHkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG5cbiAgICAgICAgICAgIGlmICggZG9jdW1lbnRbXy5oaWRkZW5dICkge1xuXG4gICAgICAgICAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IHRydWU7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgJC5mbi5zbGljayA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBvcHQgPSBhcmd1bWVudHNbMF0sXG4gICAgICAgICAgICBhcmdzID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJndW1lbnRzLCAxKSxcbiAgICAgICAgICAgIGwgPSBfLmxlbmd0aCxcbiAgICAgICAgICAgIGksXG4gICAgICAgICAgICByZXQ7XG4gICAgICAgIGZvciAoaSA9IDA7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgICAgIGlmICh0eXBlb2Ygb3B0ID09ICdvYmplY3QnIHx8IHR5cGVvZiBvcHQgPT0gJ3VuZGVmaW5lZCcpXG4gICAgICAgICAgICAgICAgX1tpXS5zbGljayA9IG5ldyBTbGljayhfW2ldLCBvcHQpO1xuICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgIHJldCA9IF9baV0uc2xpY2tbb3B0XS5hcHBseShfW2ldLnNsaWNrLCBhcmdzKTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgcmV0ICE9ICd1bmRlZmluZWQnKSByZXR1cm4gcmV0O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBfO1xuICAgIH07XG5cbn0pKTtcbiIsImltcG9ydCAkIGZyb20gXCJqcXVlcnlcIjtcbmltcG9ydCBcImpxdWVyeS11aS91aS93aWRnZXRzL3RhYnNcIjtcbmltcG9ydCBcInNsaWNrLWNhcm91c2VsXCI7XG5pbXBvcnQgb2JqZWN0Rml0SW1hZ2VzIGZyb20gXCJvYmplY3QtZml0LWltYWdlc1wiO1xuXG4vLyAkKGRvY3VtZW50KS5vbihcImNsaWNrXCIsICdhW2hyZWZePVwiI1wiXScsIGZ1bmN0aW9uIChldmVudCkge1xuLy8gICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4vLyAgICQoXCJodG1sLCBib2R5XCIpLmFuaW1hdGUoXG4vLyAgICAge1xuLy8gICAgICAgc2Nyb2xsVG9wOiAkKCQuYXR0cih0aGlzLCBcImhyZWZcIikpLm9mZnNldCgpLnRvcCxcbi8vICAgICB9LFxuLy8gICAgIDUwMFxuLy8gICApO1xuLy8gfSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgJChmdW5jdGlvbiAoKSB7XG4gICAgb2JqZWN0Rml0SW1hZ2VzKCk7XG4gIH0pO1xuXG4gICQoXCIuaGFtYnVyZ2VyXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICAkKHRoaXMpLnRvZ2dsZUNsYXNzKFwib3BlblwiKTtcbiAgICAkKFwiI21vYmlsZS1tZW51XCIpLnRvZ2dsZUNsYXNzKFwib3BlblwiKTtcbiAgfSk7XG5cbiAgJChcIiNzZWFyY2gtaWNvbi1tb2JpbGVcIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoXCIjc2VhcmNoYmFyLW1vYmlsZVwiKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gIH0pO1xuICAkKFwiLmNyb3NzLWltZ1wiKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJChcIi5taW5pLXBvcHVwXCIpLnRvZ2dsZUNsYXNzKFwiY2xvc2VcIik7XG4gICAgQ29va2llcy5zZXQoJ21pbmlfYmFubmVyJywgXCJ0cnVlXCIpO1xuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoJy5sYW5kaW5nLXNsaWRlcicpLnNsaWNrKHtcbiAgICBkb3RzOiB0cnVlLFxuICAgIGFycm93czogZmFsc2UsXG4gIH0pO1xufSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgJCgnLnNlYXJjaC1idG4nKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJCgnLmF3cy1zZWFyY2gtZm9ybScpLnRvZ2dsZUNsYXNzKCdhY3RpdmUnKTtcbiAgfSk7XG59KTtcbiIsIm1vZHVsZS5leHBvcnRzID0galF1ZXJ5OyJdLCJzb3VyY2VSb290IjoiIn0=