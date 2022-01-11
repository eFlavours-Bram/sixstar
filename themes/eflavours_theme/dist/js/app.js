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




jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).on("click", 'a[href^="#"]', function (event) {
  event.preventDefault();
  jquery__WEBPACK_IMPORTED_MODULE_0___default()("html, body").animate({
    scrollTop: jquery__WEBPACK_IMPORTED_MODULE_0___default()(jquery__WEBPACK_IMPORTED_MODULE_0___default.a.attr(this, "href")).offset().top
  }, 500);
});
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
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.landing-slider').slick({
    dots: true,
    arrows: false
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".search-btn").click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('.aws-search-form').toggleClass("active");
  });
});

/***/ }),

/***/ 0:
/*!*****************************!*\
  !*** multi ./src/js/app.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Users/akbelcolak/Desktop/projects/sixstarracingcom/themes/eflavours_theme/src/js/app.js */"./src/js/app.js");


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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS9rZXljb2RlLmpzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9qcXVlcnktdWkvdWkvc2FmZS1hY3RpdmUtZWxlbWVudC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3VuaXF1ZS1pZC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3ZlcnNpb24uanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXQuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXRzL3RhYnMuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL29iamVjdC1maXQtaW1hZ2VzL2Rpc3Qvb2ZpLmNvbW1vbi1qcy5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvc2xpY2stY2Fyb3VzZWwvc2xpY2svc2xpY2suanMiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2FwcC5qcyIsIndlYnBhY2s6Ly8vZXh0ZXJuYWwgXCJqUXVlcnlcIiJdLCJuYW1lcyI6WyJmYWN0b3J5IiwiZGVmaW5lIiwiJCIsInVpIiwia2V5Q29kZSIsIkJBQ0tTUEFDRSIsIkNPTU1BIiwiREVMRVRFIiwiRE9XTiIsIkVORCIsIkVOVEVSIiwiRVNDQVBFIiwiSE9NRSIsIkxFRlQiLCJQQUdFX0RPV04iLCJQQUdFX1VQIiwiUEVSSU9EIiwiUklHSFQiLCJTUEFDRSIsIlRBQiIsIlVQIiwic2FmZUFjdGl2ZUVsZW1lbnQiLCJkb2N1bWVudCIsImFjdGl2ZUVsZW1lbnQiLCJlcnJvciIsImJvZHkiLCJub2RlTmFtZSIsImZuIiwiZXh0ZW5kIiwidW5pcXVlSWQiLCJ1dWlkIiwiZWFjaCIsImlkIiwicmVtb3ZlVW5pcXVlSWQiLCJ0ZXN0IiwicmVtb3ZlQXR0ciIsInZlcnNpb24iLCJ3aWRnZXRVdWlkIiwid2lkZ2V0SGFzT3duUHJvcGVydHkiLCJBcnJheSIsInByb3RvdHlwZSIsImhhc093blByb3BlcnR5Iiwid2lkZ2V0U2xpY2UiLCJzbGljZSIsImNsZWFuRGF0YSIsIm9yaWciLCJlbGVtcyIsImV2ZW50cyIsImVsZW0iLCJpIiwiX2RhdGEiLCJyZW1vdmUiLCJ0cmlnZ2VySGFuZGxlciIsIndpZGdldCIsIm5hbWUiLCJiYXNlIiwiZXhpc3RpbmdDb25zdHJ1Y3RvciIsImNvbnN0cnVjdG9yIiwiYmFzZVByb3RvdHlwZSIsInByb3hpZWRQcm90b3R5cGUiLCJuYW1lc3BhY2UiLCJzcGxpdCIsImZ1bGxOYW1lIiwiV2lkZ2V0IiwiaXNBcnJheSIsImFwcGx5IiwiY29uY2F0IiwiZXhwciIsInBzZXVkb3MiLCJ0b0xvd2VyQ2FzZSIsImRhdGEiLCJvcHRpb25zIiwiZWxlbWVudCIsIl9jcmVhdGVXaWRnZXQiLCJhcmd1bWVudHMiLCJsZW5ndGgiLCJfcHJvdG8iLCJfY2hpbGRDb25zdHJ1Y3RvcnMiLCJwcm9wIiwidmFsdWUiLCJfc3VwZXIiLCJfc3VwZXJBcHBseSIsImFyZ3MiLCJfX3N1cGVyIiwiX19zdXBlckFwcGx5IiwicmV0dXJuVmFsdWUiLCJ3aWRnZXRFdmVudFByZWZpeCIsIndpZGdldE5hbWUiLCJ3aWRnZXRGdWxsTmFtZSIsImNoaWxkIiwiY2hpbGRQcm90b3R5cGUiLCJwdXNoIiwiYnJpZGdlIiwidGFyZ2V0IiwiaW5wdXQiLCJjYWxsIiwiaW5wdXRJbmRleCIsImlucHV0TGVuZ3RoIiwia2V5IiwidW5kZWZpbmVkIiwiaXNQbGFpbk9iamVjdCIsIm9iamVjdCIsImlzTWV0aG9kQ2FsbCIsIm1ldGhvZFZhbHVlIiwiaW5zdGFuY2UiLCJjaGFyQXQiLCJqcXVlcnkiLCJwdXNoU3RhY2siLCJnZXQiLCJvcHRpb24iLCJfaW5pdCIsImRlZmF1bHRFbGVtZW50IiwiY2xhc3NlcyIsImRpc2FibGVkIiwiY3JlYXRlIiwiZXZlbnROYW1lc3BhY2UiLCJiaW5kaW5ncyIsImhvdmVyYWJsZSIsImZvY3VzYWJsZSIsImNsYXNzZXNFbGVtZW50TG9va3VwIiwiX29uIiwiZXZlbnQiLCJkZXN0cm95Iiwic3R5bGUiLCJvd25lckRvY3VtZW50Iiwid2luZG93IiwiZGVmYXVsdFZpZXciLCJwYXJlbnRXaW5kb3ciLCJfZ2V0Q3JlYXRlT3B0aW9ucyIsIl9jcmVhdGUiLCJfc2V0T3B0aW9uRGlzYWJsZWQiLCJfdHJpZ2dlciIsIl9nZXRDcmVhdGVFdmVudERhdGEiLCJub29wIiwidGhhdCIsIl9kZXN0cm95IiwiX3JlbW92ZUNsYXNzIiwib2ZmIiwicmVtb3ZlRGF0YSIsInBhcnRzIiwiY3VyT3B0aW9uIiwic2hpZnQiLCJwb3AiLCJfc2V0T3B0aW9ucyIsIl9zZXRPcHRpb24iLCJfc2V0T3B0aW9uQ2xhc3NlcyIsImNsYXNzS2V5IiwiZWxlbWVudHMiLCJjdXJyZW50RWxlbWVudHMiLCJhZGRDbGFzcyIsIl9jbGFzc2VzIiwia2V5cyIsImFkZCIsIl90b2dnbGVDbGFzcyIsImVuYWJsZSIsImRpc2FibGUiLCJmdWxsIiwiYmluZFJlbW92ZUV2ZW50IiwiXyIsImlzVHJhY2tlZCIsIm1hcCIsInNvbWUiLCJpcyIsInByb2Nlc3NDbGFzc1N0cmluZyIsImNoZWNrT3B0aW9uIiwiY3VycmVudCIsInVuaXF1ZVNvcnQiLCJub3QiLCJtYXRjaCIsImV4dHJhIiwiam9pbiIsIl91bnRyYWNrQ2xhc3Nlc0VsZW1lbnQiLCJpbkFycmF5IiwiX29mZiIsIl9hZGRDbGFzcyIsInRvZ2dsZUNsYXNzIiwic3VwcHJlc3NEaXNhYmxlZENoZWNrIiwiaGFuZGxlcnMiLCJkZWxlZ2F0ZUVsZW1lbnQiLCJoYW5kbGVyIiwiaGFuZGxlclByb3h5IiwiaGFzQ2xhc3MiLCJndWlkIiwiZXZlbnROYW1lIiwic2VsZWN0b3IiLCJvbiIsIl9kZWxheSIsImRlbGF5Iiwic2V0VGltZW91dCIsIl9ob3ZlcmFibGUiLCJtb3VzZWVudGVyIiwiY3VycmVudFRhcmdldCIsIm1vdXNlbGVhdmUiLCJfZm9jdXNhYmxlIiwiZm9jdXNpbiIsImZvY3Vzb3V0IiwidHlwZSIsImNhbGxiYWNrIiwiRXZlbnQiLCJvcmlnaW5hbEV2ZW50IiwidHJpZ2dlciIsImlzRGVmYXVsdFByZXZlbnRlZCIsInNob3ciLCJoaWRlIiwibWV0aG9kIiwiZGVmYXVsdEVmZmVjdCIsImVmZmVjdCIsImhhc09wdGlvbnMiLCJlZmZlY3ROYW1lIiwiZHVyYXRpb24iLCJpc0VtcHR5T2JqZWN0IiwiY29tcGxldGUiLCJlZmZlY3RzIiwiZWFzaW5nIiwicXVldWUiLCJuZXh0IiwiYWN0aXZlIiwiY29sbGFwc2libGUiLCJoZWlnaHRTdHlsZSIsImFjdGl2YXRlIiwiYmVmb3JlQWN0aXZhdGUiLCJiZWZvcmVMb2FkIiwibG9hZCIsIl9pc0xvY2FsIiwicmhhc2giLCJhbmNob3IiLCJhbmNob3JVcmwiLCJsb2NhdGlvblVybCIsImhyZWYiLCJyZXBsYWNlIiwibG9jYXRpb24iLCJkZWNvZGVVUklDb21wb25lbnQiLCJoYXNoIiwicnVubmluZyIsIl9wcm9jZXNzVGFicyIsIl9pbml0aWFsQWN0aXZlIiwidGFicyIsImZpbHRlciIsImxpIiwiaW5kZXgiLCJzb3J0IiwiYW5jaG9ycyIsIl9maW5kQWN0aXZlIiwiX3JlZnJlc2giLCJsb2NhdGlvbkhhc2giLCJzdWJzdHJpbmciLCJ0YWIiLCJhdHRyIiwiZXEiLCJwYW5lbCIsIl9nZXRQYW5lbEZvclRhYiIsIl90YWJLZXlkb3duIiwiZm9jdXNlZFRhYiIsImNsb3Nlc3QiLCJzZWxlY3RlZEluZGV4IiwiZ29pbmdGb3J3YXJkIiwiX2hhbmRsZVBhZ2VOYXYiLCJwcmV2ZW50RGVmYXVsdCIsImNsZWFyVGltZW91dCIsImFjdGl2YXRpbmciLCJfYWN0aXZhdGUiLCJfZm9jdXNOZXh0VGFiIiwiY3RybEtleSIsIm1ldGFLZXkiLCJfcGFuZWxLZXlkb3duIiwiYWx0S2V5IiwiX2ZpbmROZXh0VGFiIiwibGFzdFRhYkluZGV4IiwiY29uc3RyYWluIiwiX3NldHVwRXZlbnRzIiwiX3NldHVwSGVpZ2h0U3R5bGUiLCJfc2FuaXRpemVTZWxlY3RvciIsInJlZnJlc2giLCJsaXMiLCJ0YWJsaXN0IiwiY2hpbGRyZW4iLCJjb250YWlucyIsIk1hdGgiLCJtYXgiLCJ0YWJJbmRleCIsInBhbmVscyIsInByZXZUYWJzIiwicHJldkFuY2hvcnMiLCJwcmV2UGFuZWxzIiwiX2dldExpc3QiLCJibHVyIiwiZmluZCIsInJvbGUiLCJwYW5lbElkIiwiYW5jaG9ySWQiLCJvcmlnaW5hbEFyaWFDb250cm9scyIsIl9jcmVhdGVQYW5lbCIsImluc2VydEFmdGVyIiwiY3VycmVudEl0ZW0iLCJjbGljayIsImtleWRvd24iLCJtYXhIZWlnaHQiLCJwYXJlbnQiLCJoZWlnaHQiLCJvdXRlckhlaWdodCIsInNpYmxpbmdzIiwicG9zaXRpb24iLCJjc3MiLCJpbm5lckhlaWdodCIsIl9ldmVudEhhbmRsZXIiLCJjbGlja2VkSXNBY3RpdmUiLCJjb2xsYXBzaW5nIiwidG9TaG93IiwidG9IaWRlIiwiZXZlbnREYXRhIiwib2xkVGFiIiwib2xkUGFuZWwiLCJuZXdUYWIiLCJuZXdQYW5lbCIsInhociIsImFib3J0IiwiX3RvZ2dsZSIsIl9zaG93IiwiX2hpZGUiLCJfZ2V0SW5kZXgiLCJlc2NhcGVTZWxlY3RvciIsInByZXYiLCJudW0iLCJtZXJnZSIsImpxWEhSIiwic3RhdHVzIiwic3RvcCIsImFqYXgiLCJfYWpheFNldHRpbmdzIiwic3RhdHVzVGV4dCIsImRvbmUiLCJyZXNwb25zZSIsImh0bWwiLCJmYWlsIiwidXJsIiwiYmVmb3JlU2VuZCIsInNldHRpbmdzIiwiYWpheFNldHRpbmdzIiwidWlCYWNrQ29tcGF0IiwiT0ZJIiwicHJvcFJlZ2V4IiwidGVzdEltZyIsIkltYWdlIiwic3VwcG9ydHNPYmplY3RGaXQiLCJzdXBwb3J0c09iamVjdFBvc2l0aW9uIiwic3VwcG9ydHNPRkkiLCJzdXBwb3J0c0N1cnJlbnRTcmMiLCJjdXJyZW50U3JjIiwibmF0aXZlR2V0QXR0cmlidXRlIiwiZ2V0QXR0cmlidXRlIiwibmF0aXZlU2V0QXR0cmlidXRlIiwic2V0QXR0cmlidXRlIiwiYXV0b01vZGVFbmFibGVkIiwiY3JlYXRlUGxhY2Vob2xkZXIiLCJ3IiwiaCIsInBvbHlmaWxsQ3VycmVudFNyYyIsImVsIiwic3Jjc2V0IiwicGljdHVyZWZpbGwiLCJwZiIsIm5zIiwiZXZhbGVkIiwiZmlsbEltZyIsInJlc2VsZWN0IiwiY3VyU3JjIiwic3VwcG9ydGVkIiwic3JjIiwiZ2V0U3R5bGUiLCJnZXRDb21wdXRlZFN0eWxlIiwiZm9udEZhbWlseSIsInBhcnNlZCIsInByb3BzIiwiZXhlYyIsInNldFBsYWNlaG9sZGVyIiwiaW1nIiwid2lkdGgiLCJwbGFjZWhvbGRlciIsIm9uSW1hZ2VSZWFkeSIsIm5hdHVyYWxXaWR0aCIsImZpeE9uZSIsIm9maSIsInNraXBUZXN0IiwibmF0dXJhbEhlaWdodCIsImtlZXBTcmNVc2FibGUiLCJlcnIiLCJjb25zb2xlIiwid2FybiIsImJhY2tncm91bmRJbWFnZSIsImJhY2tncm91bmRQb3NpdGlvbiIsImJhY2tncm91bmRSZXBlYXQiLCJiYWNrZ3JvdW5kT3JpZ2luIiwiYmFja2dyb3VuZFNpemUiLCJkZXNjcmlwdG9ycyIsInNldCIsIk9iamVjdCIsImRlZmluZVByb3BlcnR5Iiwic3MiLCJoaWphY2tBdHRyaWJ1dGVzIiwiZ2V0T2ZpSW1hZ2VNYXliZSIsIkhUTUxJbWFnZUVsZW1lbnQiLCJTdHJpbmciLCJmaXgiLCJpbWdzIiwib3B0cyIsInN0YXJ0QXV0b01vZGUiLCJnZXRFbGVtZW50c0J5VGFnTmFtZSIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJhZGRFdmVudExpc3RlbmVyIiwiZSIsInRhZ05hbWUiLCJ3YXRjaE1RIiwiYmluZCIsIm1vZHVsZSIsImV4cG9ydHMiLCJTbGljayIsImluc3RhbmNlVWlkIiwiZGF0YVNldHRpbmdzIiwiZGVmYXVsdHMiLCJhY2Nlc3NpYmlsaXR5IiwiYWRhcHRpdmVIZWlnaHQiLCJhcHBlbmRBcnJvd3MiLCJhcHBlbmREb3RzIiwiYXJyb3dzIiwiYXNOYXZGb3IiLCJwcmV2QXJyb3ciLCJuZXh0QXJyb3ciLCJhdXRvcGxheSIsImF1dG9wbGF5U3BlZWQiLCJjZW50ZXJNb2RlIiwiY2VudGVyUGFkZGluZyIsImNzc0Vhc2UiLCJjdXN0b21QYWdpbmciLCJzbGlkZXIiLCJ0ZXh0IiwiZG90cyIsImRvdHNDbGFzcyIsImRyYWdnYWJsZSIsImVkZ2VGcmljdGlvbiIsImZhZGUiLCJmb2N1c09uU2VsZWN0IiwiZm9jdXNPbkNoYW5nZSIsImluZmluaXRlIiwiaW5pdGlhbFNsaWRlIiwibGF6eUxvYWQiLCJtb2JpbGVGaXJzdCIsInBhdXNlT25Ib3ZlciIsInBhdXNlT25Gb2N1cyIsInBhdXNlT25Eb3RzSG92ZXIiLCJyZXNwb25kVG8iLCJyZXNwb25zaXZlIiwicm93cyIsInJ0bCIsInNsaWRlIiwic2xpZGVzUGVyUm93Iiwic2xpZGVzVG9TaG93Iiwic2xpZGVzVG9TY3JvbGwiLCJzcGVlZCIsInN3aXBlIiwic3dpcGVUb1NsaWRlIiwidG91Y2hNb3ZlIiwidG91Y2hUaHJlc2hvbGQiLCJ1c2VDU1MiLCJ1c2VUcmFuc2Zvcm0iLCJ2YXJpYWJsZVdpZHRoIiwidmVydGljYWwiLCJ2ZXJ0aWNhbFN3aXBpbmciLCJ3YWl0Rm9yQW5pbWF0ZSIsInpJbmRleCIsImluaXRpYWxzIiwiYW5pbWF0aW5nIiwiZHJhZ2dpbmciLCJhdXRvUGxheVRpbWVyIiwiY3VycmVudERpcmVjdGlvbiIsImN1cnJlbnRMZWZ0IiwiY3VycmVudFNsaWRlIiwiZGlyZWN0aW9uIiwiJGRvdHMiLCJsaXN0V2lkdGgiLCJsaXN0SGVpZ2h0IiwibG9hZEluZGV4IiwiJG5leHRBcnJvdyIsIiRwcmV2QXJyb3ciLCJzY3JvbGxpbmciLCJzbGlkZUNvdW50Iiwic2xpZGVXaWR0aCIsIiRzbGlkZVRyYWNrIiwiJHNsaWRlcyIsInNsaWRpbmciLCJzbGlkZU9mZnNldCIsInN3aXBlTGVmdCIsInN3aXBpbmciLCIkbGlzdCIsInRvdWNoT2JqZWN0IiwidHJhbnNmb3Jtc0VuYWJsZWQiLCJ1bnNsaWNrZWQiLCJhY3RpdmVCcmVha3BvaW50IiwiYW5pbVR5cGUiLCJhbmltUHJvcCIsImJyZWFrcG9pbnRzIiwiYnJlYWtwb2ludFNldHRpbmdzIiwiY3NzVHJhbnNpdGlvbnMiLCJmb2N1c3NlZCIsImludGVycnVwdGVkIiwiaGlkZGVuIiwicGF1c2VkIiwicG9zaXRpb25Qcm9wIiwicm93Q291bnQiLCJzaG91bGRDbGljayIsIiRzbGlkZXIiLCIkc2xpZGVzQ2FjaGUiLCJ0cmFuc2Zvcm1UeXBlIiwidHJhbnNpdGlvblR5cGUiLCJ2aXNpYmlsaXR5Q2hhbmdlIiwid2luZG93V2lkdGgiLCJ3aW5kb3dUaW1lciIsIm9yaWdpbmFsU2V0dGluZ3MiLCJtb3pIaWRkZW4iLCJ3ZWJraXRIaWRkZW4iLCJhdXRvUGxheSIsInByb3h5IiwiYXV0b1BsYXlDbGVhciIsImF1dG9QbGF5SXRlcmF0b3IiLCJjaGFuZ2VTbGlkZSIsImNsaWNrSGFuZGxlciIsInNlbGVjdEhhbmRsZXIiLCJzZXRQb3NpdGlvbiIsInN3aXBlSGFuZGxlciIsImRyYWdIYW5kbGVyIiwia2V5SGFuZGxlciIsImh0bWxFeHByIiwicmVnaXN0ZXJCcmVha3BvaW50cyIsImluaXQiLCJhY3RpdmF0ZUFEQSIsImFkZFNsaWRlIiwic2xpY2tBZGQiLCJtYXJrdXAiLCJhZGRCZWZvcmUiLCJ1bmxvYWQiLCJhcHBlbmRUbyIsImluc2VydEJlZm9yZSIsInByZXBlbmRUbyIsImRldGFjaCIsImFwcGVuZCIsInJlaW5pdCIsImFuaW1hdGVIZWlnaHQiLCJ0YXJnZXRIZWlnaHQiLCJhbmltYXRlIiwiYW5pbWF0ZVNsaWRlIiwidGFyZ2V0TGVmdCIsImFuaW1Qcm9wcyIsImxlZnQiLCJ0b3AiLCJhbmltU3RhcnQiLCJzdGVwIiwibm93IiwiY2VpbCIsImFwcGx5VHJhbnNpdGlvbiIsImRpc2FibGVUcmFuc2l0aW9uIiwiZ2V0TmF2VGFyZ2V0Iiwic2xpY2siLCJzbGlkZUhhbmRsZXIiLCJ0cmFuc2l0aW9uIiwic2V0SW50ZXJ2YWwiLCJjbGVhckludGVydmFsIiwic2xpZGVUbyIsImJ1aWxkQXJyb3dzIiwicmVtb3ZlQ2xhc3MiLCJidWlsZERvdHMiLCJkb3QiLCJnZXREb3RDb3VudCIsImZpcnN0IiwiYnVpbGRPdXQiLCJ3cmFwQWxsIiwid3JhcCIsInNldHVwSW5maW5pdGUiLCJ1cGRhdGVEb3RzIiwic2V0U2xpZGVDbGFzc2VzIiwiYnVpbGRSb3dzIiwiYSIsImIiLCJjIiwibmV3U2xpZGVzIiwibnVtT2ZTbGlkZXMiLCJvcmlnaW5hbFNsaWRlcyIsInNsaWRlc1BlclNlY3Rpb24iLCJjcmVhdGVEb2N1bWVudEZyYWdtZW50IiwiY3JlYXRlRWxlbWVudCIsInJvdyIsImFwcGVuZENoaWxkIiwiZW1wdHkiLCJjaGVja1Jlc3BvbnNpdmUiLCJpbml0aWFsIiwiZm9yY2VVcGRhdGUiLCJicmVha3BvaW50IiwidGFyZ2V0QnJlYWtwb2ludCIsInJlc3BvbmRUb1dpZHRoIiwidHJpZ2dlckJyZWFrcG9pbnQiLCJzbGlkZXJXaWR0aCIsImlubmVyV2lkdGgiLCJtaW4iLCJ1bnNsaWNrIiwiZG9udEFuaW1hdGUiLCIkdGFyZ2V0IiwiaW5kZXhPZmZzZXQiLCJ1bmV2ZW5PZmZzZXQiLCJtZXNzYWdlIiwiY2hlY2tOYXZpZ2FibGUiLCJuYXZpZ2FibGVzIiwicHJldk5hdmlnYWJsZSIsImdldE5hdmlnYWJsZUluZGV4ZXMiLCJuIiwiY2xlYW5VcEV2ZW50cyIsImludGVycnVwdCIsInZpc2liaWxpdHkiLCJjbGVhblVwU2xpZGVFdmVudHMiLCJvcmllbnRhdGlvbkNoYW5nZSIsInJlc2l6ZSIsImNsZWFuVXBSb3dzIiwic3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uIiwic3RvcFByb3BhZ2F0aW9uIiwiZmFkZVNsaWRlIiwic2xpZGVJbmRleCIsIm9wYWNpdHkiLCJmYWRlU2xpZGVPdXQiLCJmaWx0ZXJTbGlkZXMiLCJzbGlja0ZpbHRlciIsImZvY3VzSGFuZGxlciIsIiRzZiIsImdldEN1cnJlbnQiLCJzbGlja0N1cnJlbnRTbGlkZSIsImJyZWFrUG9pbnQiLCJjb3VudGVyIiwicGFnZXJRdHkiLCJnZXRMZWZ0IiwidmVydGljYWxIZWlnaHQiLCJ2ZXJ0aWNhbE9mZnNldCIsInRhcmdldFNsaWRlIiwiY29lZiIsImZsb29yIiwib2Zmc2V0TGVmdCIsIm91dGVyV2lkdGgiLCJnZXRPcHRpb24iLCJzbGlja0dldE9wdGlvbiIsImluZGV4ZXMiLCJnZXRTbGljayIsImdldFNsaWRlQ291bnQiLCJzbGlkZXNUcmF2ZXJzZWQiLCJzd2lwZWRTbGlkZSIsImNlbnRlck9mZnNldCIsImFicyIsImdvVG8iLCJzbGlja0dvVG8iLCJwYXJzZUludCIsImNyZWF0aW9uIiwic2V0UHJvcHMiLCJzdGFydExvYWQiLCJsb2FkU2xpZGVyIiwiaW5pdGlhbGl6ZUV2ZW50cyIsInVwZGF0ZUFycm93cyIsImluaXRBREEiLCJudW1Eb3RHcm91cHMiLCJ0YWJDb250cm9sSW5kZXhlcyIsInZhbCIsInNsaWRlQ29udHJvbEluZGV4IiwiaW5kZXhPZiIsImFyaWFCdXR0b25Db250cm9sIiwibWFwcGVkU2xpZGVJbmRleCIsImVuZCIsImluaXRBcnJvd0V2ZW50cyIsImluaXREb3RFdmVudHMiLCJpbml0U2xpZGVFdmVudHMiLCJhY3Rpb24iLCJpbml0VUkiLCJsb2FkUmFuZ2UiLCJjbG9uZVJhbmdlIiwicmFuZ2VTdGFydCIsInJhbmdlRW5kIiwibG9hZEltYWdlcyIsImltYWdlc1Njb3BlIiwiaW1hZ2UiLCJpbWFnZVNvdXJjZSIsImltYWdlU3JjU2V0IiwiaW1hZ2VTaXplcyIsImltYWdlVG9Mb2FkIiwib25sb2FkIiwib25lcnJvciIsInByZXZTbGlkZSIsIm5leHRTbGlkZSIsInByb2dyZXNzaXZlTGF6eUxvYWQiLCJzbGlja05leHQiLCJwYXVzZSIsInNsaWNrUGF1c2UiLCJwbGF5Iiwic2xpY2tQbGF5IiwicG9zdFNsaWRlIiwiJGN1cnJlbnRTbGlkZSIsImZvY3VzIiwic2xpY2tQcmV2IiwidHJ5Q291bnQiLCIkaW1nc1RvTG9hZCIsImluaXRpYWxpemluZyIsImxhc3RWaXNpYmxlSW5kZXgiLCJjdXJyZW50QnJlYWtwb2ludCIsImwiLCJyZXNwb25zaXZlU2V0dGluZ3MiLCJzcGxpY2UiLCJ3aW5kb3dEZWxheSIsInJlbW92ZVNsaWRlIiwic2xpY2tSZW1vdmUiLCJyZW1vdmVCZWZvcmUiLCJyZW1vdmVBbGwiLCJzZXRDU1MiLCJwb3NpdGlvblByb3BzIiwieCIsInkiLCJzZXREaW1lbnNpb25zIiwicGFkZGluZyIsIm9mZnNldCIsInNldEZhZGUiLCJyaWdodCIsInNldEhlaWdodCIsInNldE9wdGlvbiIsInNsaWNrU2V0T3B0aW9uIiwiaXRlbSIsIm9wdCIsImJvZHlTdHlsZSIsIldlYmtpdFRyYW5zaXRpb24iLCJNb3pUcmFuc2l0aW9uIiwibXNUcmFuc2l0aW9uIiwiT1RyYW5zZm9ybSIsInBlcnNwZWN0aXZlUHJvcGVydHkiLCJ3ZWJraXRQZXJzcGVjdGl2ZSIsIk1velRyYW5zZm9ybSIsIk1velBlcnNwZWN0aXZlIiwid2Via2l0VHJhbnNmb3JtIiwibXNUcmFuc2Zvcm0iLCJ0cmFuc2Zvcm0iLCJhbGxTbGlkZXMiLCJyZW1haW5kZXIiLCJldmVuQ29lZiIsImluZmluaXRlQ291bnQiLCJjbG9uZSIsInRvZ2dsZSIsInRhcmdldEVsZW1lbnQiLCJwYXJlbnRzIiwic3luYyIsImFuaW1TbGlkZSIsIm9sZFNsaWRlIiwic2xpZGVMZWZ0IiwibmF2VGFyZ2V0Iiwic3dpcGVEaXJlY3Rpb24iLCJ4RGlzdCIsInlEaXN0IiwiciIsInN3aXBlQW5nbGUiLCJzdGFydFgiLCJjdXJYIiwic3RhcnRZIiwiY3VyWSIsImF0YW4yIiwicm91bmQiLCJQSSIsInN3aXBlRW5kIiwic3dpcGVMZW5ndGgiLCJlZGdlSGl0IiwibWluU3dpcGUiLCJmaW5nZXJDb3VudCIsInRvdWNoZXMiLCJzd2lwZVN0YXJ0Iiwic3dpcGVNb3ZlIiwiZWRnZVdhc0hpdCIsImN1ckxlZnQiLCJwb3NpdGlvbk9mZnNldCIsInZlcnRpY2FsU3dpcGVMZW5ndGgiLCJwYWdlWCIsImNsaWVudFgiLCJwYWdlWSIsImNsaWVudFkiLCJzcXJ0IiwicG93IiwidW5maWx0ZXJTbGlkZXMiLCJzbGlja1VuZmlsdGVyIiwiZnJvbUJyZWFrcG9pbnQiLCJyZXQiLCJzY3JvbGxUb3AiLCJyZWFkeSIsIm9iamVjdEZpdEltYWdlcyJdLCJtYXBwaW5ncyI6IjtRQUFBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBOzs7UUFHQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0EsMENBQTBDLGdDQUFnQztRQUMxRTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBLHdEQUF3RCxrQkFBa0I7UUFDMUU7UUFDQSxpREFBaUQsY0FBYztRQUMvRDs7UUFFQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0EseUNBQXlDLGlDQUFpQztRQUMxRSxnSEFBZ0gsbUJBQW1CLEVBQUU7UUFDckk7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQSwyQkFBMkIsMEJBQTBCLEVBQUU7UUFDdkQsaUNBQWlDLGVBQWU7UUFDaEQ7UUFDQTtRQUNBOztRQUVBO1FBQ0Esc0RBQXNELCtEQUErRDs7UUFFckg7UUFDQTs7O1FBR0E7UUFDQTs7Ozs7Ozs7Ozs7O0FDbEZBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUVBLENBQUUsVUFBVUEsT0FBVixFQUFvQjtBQUNyQjs7QUFFQSxNQUFLLElBQUwsRUFBa0Q7QUFFakQ7QUFDQUMscUNBQVEsQ0FBRSwyQ0FBRixFQUFZLDhFQUFaLENBQUYsb0NBQTZCRCxPQUE3QjtBQUFBO0FBQUE7QUFBQSxvR0FBTjtBQUNBLEdBSkQsTUFJTyxFQUlOO0FBQ0QsQ0FaRCxFQVlLLFVBQVVFLENBQVYsRUFBYztBQUNuQjs7QUFFQSxTQUFPQSxDQUFDLENBQUNDLEVBQUYsQ0FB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LENBVEQ7QUFXQXRpQiw2Q0FBQyxDQUFDb0IsUUFBRCxDQUFELENBQVk0dkIsS0FBWixDQUFrQixZQUFZO0FBQzVCaHhCLCtDQUFDLENBQUMsWUFBWTtBQUNaaXhCLDREQUFlO0FBQ2hCLEdBRkEsQ0FBRDtBQUlBanhCLCtDQUFDLENBQUMsWUFBRCxDQUFELENBQWdCb1MsS0FBaEIsQ0FBc0IsWUFBWTtBQUNoQ3BTLGlEQUFDLENBQUMsSUFBRCxDQUFELENBQVE2SyxXQUFSLENBQW9CLE1BQXBCO0FBQ0E3SyxpREFBQyxDQUFDLGNBQUQsQ0FBRCxDQUFrQjZLLFdBQWxCLENBQThCLE1BQTlCO0FBQ0QsR0FIRDtBQUtBN0ssK0NBQUMsQ0FBQyxxQkFBRCxDQUFELENBQXlCb1MsS0FBekIsQ0FBK0IsWUFBWTtBQUN6Q3BTLGlEQUFDLENBQUMsbUJBQUQsQ0FBRCxDQUF1QjZLLFdBQXZCLENBQW1DLE1BQW5DO0FBQ0QsR0FGRDtBQUdBN0ssK0NBQUMsQ0FBQyxZQUFELENBQUQsQ0FBZ0JvUyxLQUFoQixDQUFzQixZQUFZO0FBQ2hDcFMsaURBQUMsQ0FBQyxhQUFELENBQUQsQ0FBaUI2SyxXQUFqQixDQUE2QixPQUE3QjtBQUNELEdBRkQ7QUFHRCxDQWhCRDtBQWtCQTdLLDZDQUFDLENBQUNvQixRQUFELENBQUQsQ0FBWTR2QixLQUFaLENBQWtCLFlBQVk7QUFDNUJoeEIsK0NBQUMsQ0FBQyxpQkFBRCxDQUFELENBQXFCOGlCLEtBQXJCLENBQTJCO0FBQ3pCN0gsUUFBSSxFQUFFLElBRG1CO0FBRXpCWixVQUFNLEVBQUU7QUFGaUIsR0FBM0I7QUFJRCxDQUxELEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDbENBLHdCIiwiZmlsZSI6ImFwcC5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSAwKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIEtleWNvZGUgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IEtleWNvZGVcbi8vPj5ncm91cDogQ29yZVxuLy8+PmRlc2NyaXB0aW9uOiBQcm92aWRlIGtleWNvZGVzIGFzIGtleW5hbWVzXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20valF1ZXJ5LnVpLmtleUNvZGUvXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxucmV0dXJuICQudWkua2V5Q29kZSA9IHtcblx0QkFDS1NQQUNFOiA4LFxuXHRDT01NQTogMTg4LFxuXHRERUxFVEU6IDQ2LFxuXHRET1dOOiA0MCxcblx0RU5EOiAzNSxcblx0RU5URVI6IDEzLFxuXHRFU0NBUEU6IDI3LFxuXHRIT01FOiAzNixcblx0TEVGVDogMzcsXG5cdFBBR0VfRE9XTjogMzQsXG5cdFBBR0VfVVA6IDMzLFxuXHRQRVJJT0Q6IDE5MCxcblx0UklHSFQ6IDM5LFxuXHRTUEFDRTogMzIsXG5cdFRBQjogOSxcblx0VVA6IDM4XG59O1xuXG59ICk7XG4iLCIoIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiLCBcIi4vdmVyc2lvblwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbnJldHVybiAkLnVpLnNhZmVBY3RpdmVFbGVtZW50ID0gZnVuY3Rpb24oIGRvY3VtZW50ICkge1xuXHR2YXIgYWN0aXZlRWxlbWVudDtcblxuXHQvLyBTdXBwb3J0OiBJRSA5IG9ubHlcblx0Ly8gSUU5IHRocm93cyBhbiBcIlVuc3BlY2lmaWVkIGVycm9yXCIgYWNjZXNzaW5nIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgZnJvbSBhbiA8aWZyYW1lPlxuXHR0cnkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5hY3RpdmVFbGVtZW50O1xuXHR9IGNhdGNoICggZXJyb3IgKSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmJvZHk7XG5cdH1cblxuXHQvLyBTdXBwb3J0OiBJRSA5IC0gMTEgb25seVxuXHQvLyBJRSBtYXkgcmV0dXJuIG51bGwgaW5zdGVhZCBvZiBhbiBlbGVtZW50XG5cdC8vIEludGVyZXN0aW5nbHksIHRoaXMgb25seSBzZWVtcyB0byBvY2N1ciB3aGVuIE5PVCBpbiBhbiBpZnJhbWVcblx0aWYgKCAhYWN0aXZlRWxlbWVudCApIHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYm9keTtcblx0fVxuXG5cdC8vIFN1cHBvcnQ6IElFIDExIG9ubHlcblx0Ly8gSUUxMSByZXR1cm5zIGEgc2VlbWluZ2x5IGVtcHR5IG9iamVjdCBpbiBzb21lIGNhc2VzIHdoZW4gYWNjZXNzaW5nXG5cdC8vIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgZnJvbSBhbiA8aWZyYW1lPlxuXHRpZiAoICFhY3RpdmVFbGVtZW50Lm5vZGVOYW1lICkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5ib2R5O1xuXHR9XG5cblx0cmV0dXJuIGFjdGl2ZUVsZW1lbnQ7XG59O1xuXG59ICk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBVbmlxdWUgSUQgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IHVuaXF1ZUlkXG4vLz4+Z3JvdXA6IENvcmVcbi8vPj5kZXNjcmlwdGlvbjogRnVuY3Rpb25zIHRvIGdlbmVyYXRlIGFuZCByZW1vdmUgdW5pcXVlSWQnc1xuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL3VuaXF1ZUlkL1xuXG4oIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiLCBcIi4vdmVyc2lvblwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbnJldHVybiAkLmZuLmV4dGVuZCgge1xuXHR1bmlxdWVJZDogKCBmdW5jdGlvbigpIHtcblx0XHR2YXIgdXVpZCA9IDA7XG5cblx0XHRyZXR1cm4gZnVuY3Rpb24oKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0aWYgKCAhdGhpcy5pZCApIHtcblx0XHRcdFx0XHR0aGlzLmlkID0gXCJ1aS1pZC1cIiArICggKyt1dWlkICk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHR9O1xuXHR9ICkoKSxcblxuXHRyZW1vdmVVbmlxdWVJZDogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRpZiAoIC9edWktaWQtXFxkKyQvLnRlc3QoIHRoaXMuaWQgKSApIHtcblx0XHRcdFx0JCggdGhpcyApLnJlbW92ZUF0dHIoIFwiaWRcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0fVxufSApO1xuXG59ICk7XG4iLCIoIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbiQudWkgPSAkLnVpIHx8IHt9O1xuXG5yZXR1cm4gJC51aS52ZXJzaW9uID0gXCIxLjEzLjBcIjtcblxufSApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgV2lkZ2V0IDEuMTMuMFxuICogaHR0cDovL2pxdWVyeXVpLmNvbVxuICpcbiAqIENvcHlyaWdodCBqUXVlcnkgRm91bmRhdGlvbiBhbmQgb3RoZXIgY29udHJpYnV0b3JzXG4gKiBSZWxlYXNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG4gKiBodHRwOi8vanF1ZXJ5Lm9yZy9saWNlbnNlXG4gKi9cblxuLy8+PmxhYmVsOiBXaWRnZXRcbi8vPj5ncm91cDogQ29yZVxuLy8+PmRlc2NyaXB0aW9uOiBQcm92aWRlcyBhIGZhY3RvcnkgZm9yIGNyZWF0aW5nIHN0YXRlZnVsIHdpZGdldHMgd2l0aCBhIGNvbW1vbiBBUEkuXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20valF1ZXJ5LndpZGdldC9cbi8vPj5kZW1vczogaHR0cDovL2pxdWVyeXVpLmNvbS93aWRnZXQvXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxudmFyIHdpZGdldFV1aWQgPSAwO1xudmFyIHdpZGdldEhhc093blByb3BlcnR5ID0gQXJyYXkucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIHdpZGdldFNsaWNlID0gQXJyYXkucHJvdG90eXBlLnNsaWNlO1xuXG4kLmNsZWFuRGF0YSA9ICggZnVuY3Rpb24oIG9yaWcgKSB7XG5cdHJldHVybiBmdW5jdGlvbiggZWxlbXMgKSB7XG5cdFx0dmFyIGV2ZW50cywgZWxlbSwgaTtcblx0XHRmb3IgKCBpID0gMDsgKCBlbGVtID0gZWxlbXNbIGkgXSApICE9IG51bGw7IGkrKyApIHtcblxuXHRcdFx0Ly8gT25seSB0cmlnZ2VyIHJlbW92ZSB3aGVuIG5lY2Vzc2FyeSB0byBzYXZlIHRpbWVcblx0XHRcdGV2ZW50cyA9ICQuX2RhdGEoIGVsZW0sIFwiZXZlbnRzXCIgKTtcblx0XHRcdGlmICggZXZlbnRzICYmIGV2ZW50cy5yZW1vdmUgKSB7XG5cdFx0XHRcdCQoIGVsZW0gKS50cmlnZ2VySGFuZGxlciggXCJyZW1vdmVcIiApO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRvcmlnKCBlbGVtcyApO1xuXHR9O1xufSApKCAkLmNsZWFuRGF0YSApO1xuXG4kLndpZGdldCA9IGZ1bmN0aW9uKCBuYW1lLCBiYXNlLCBwcm90b3R5cGUgKSB7XG5cdHZhciBleGlzdGluZ0NvbnN0cnVjdG9yLCBjb25zdHJ1Y3RvciwgYmFzZVByb3RvdHlwZTtcblxuXHQvLyBQcm94aWVkUHJvdG90eXBlIGFsbG93cyB0aGUgcHJvdmlkZWQgcHJvdG90eXBlIHRvIHJlbWFpbiB1bm1vZGlmaWVkXG5cdC8vIHNvIHRoYXQgaXQgY2FuIGJlIHVzZWQgYXMgYSBtaXhpbiBmb3IgbXVsdGlwbGUgd2lkZ2V0cyAoIzg4NzYpXG5cdHZhciBwcm94aWVkUHJvdG90eXBlID0ge307XG5cblx0dmFyIG5hbWVzcGFjZSA9IG5hbWUuc3BsaXQoIFwiLlwiIClbIDAgXTtcblx0bmFtZSA9IG5hbWUuc3BsaXQoIFwiLlwiIClbIDEgXTtcblx0dmFyIGZ1bGxOYW1lID0gbmFtZXNwYWNlICsgXCItXCIgKyBuYW1lO1xuXG5cdGlmICggIXByb3RvdHlwZSApIHtcblx0XHRwcm90b3R5cGUgPSBiYXNlO1xuXHRcdGJhc2UgPSAkLldpZGdldDtcblx0fVxuXG5cdGlmICggQXJyYXkuaXNBcnJheSggcHJvdG90eXBlICkgKSB7XG5cdFx0cHJvdG90eXBlID0gJC5leHRlbmQuYXBwbHkoIG51bGwsIFsge30gXS5jb25jYXQoIHByb3RvdHlwZSApICk7XG5cdH1cblxuXHQvLyBDcmVhdGUgc2VsZWN0b3IgZm9yIHBsdWdpblxuXHQkLmV4cHIucHNldWRvc1sgZnVsbE5hbWUudG9Mb3dlckNhc2UoKSBdID0gZnVuY3Rpb24oIGVsZW0gKSB7XG5cdFx0cmV0dXJuICEhJC5kYXRhKCBlbGVtLCBmdWxsTmFtZSApO1xuXHR9O1xuXG5cdCRbIG5hbWVzcGFjZSBdID0gJFsgbmFtZXNwYWNlIF0gfHwge307XG5cdGV4aXN0aW5nQ29uc3RydWN0b3IgPSAkWyBuYW1lc3BhY2UgXVsgbmFtZSBdO1xuXHRjb25zdHJ1Y3RvciA9ICRbIG5hbWVzcGFjZSBdWyBuYW1lIF0gPSBmdW5jdGlvbiggb3B0aW9ucywgZWxlbWVudCApIHtcblxuXHRcdC8vIEFsbG93IGluc3RhbnRpYXRpb24gd2l0aG91dCBcIm5ld1wiIGtleXdvcmRcblx0XHRpZiAoICF0aGlzLl9jcmVhdGVXaWRnZXQgKSB7XG5cdFx0XHRyZXR1cm4gbmV3IGNvbnN0cnVjdG9yKCBvcHRpb25zLCBlbGVtZW50ICk7XG5cdFx0fVxuXG5cdFx0Ly8gQWxsb3cgaW5zdGFudGlhdGlvbiB3aXRob3V0IGluaXRpYWxpemluZyBmb3Igc2ltcGxlIGluaGVyaXRhbmNlXG5cdFx0Ly8gbXVzdCB1c2UgXCJuZXdcIiBrZXl3b3JkICh0aGUgY29kZSBhYm92ZSBhbHdheXMgcGFzc2VzIGFyZ3MpXG5cdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoICkge1xuXHRcdFx0dGhpcy5fY3JlYXRlV2lkZ2V0KCBvcHRpb25zLCBlbGVtZW50ICk7XG5cdFx0fVxuXHR9O1xuXG5cdC8vIEV4dGVuZCB3aXRoIHRoZSBleGlzdGluZyBjb25zdHJ1Y3RvciB0byBjYXJyeSBvdmVyIGFueSBzdGF0aWMgcHJvcGVydGllc1xuXHQkLmV4dGVuZCggY29uc3RydWN0b3IsIGV4aXN0aW5nQ29uc3RydWN0b3IsIHtcblx0XHR2ZXJzaW9uOiBwcm90b3R5cGUudmVyc2lvbixcblxuXHRcdC8vIENvcHkgdGhlIG9iamVjdCB1c2VkIHRvIGNyZWF0ZSB0aGUgcHJvdG90eXBlIGluIGNhc2Ugd2UgbmVlZCB0b1xuXHRcdC8vIHJlZGVmaW5lIHRoZSB3aWRnZXQgbGF0ZXJcblx0XHRfcHJvdG86ICQuZXh0ZW5kKCB7fSwgcHJvdG90eXBlICksXG5cblx0XHQvLyBUcmFjayB3aWRnZXRzIHRoYXQgaW5oZXJpdCBmcm9tIHRoaXMgd2lkZ2V0IGluIGNhc2UgdGhpcyB3aWRnZXQgaXNcblx0XHQvLyByZWRlZmluZWQgYWZ0ZXIgYSB3aWRnZXQgaW5oZXJpdHMgZnJvbSBpdFxuXHRcdF9jaGlsZENvbnN0cnVjdG9yczogW11cblx0fSApO1xuXG5cdGJhc2VQcm90b3R5cGUgPSBuZXcgYmFzZSgpO1xuXG5cdC8vIFdlIG5lZWQgdG8gbWFrZSB0aGUgb3B0aW9ucyBoYXNoIGEgcHJvcGVydHkgZGlyZWN0bHkgb24gdGhlIG5ldyBpbnN0YW5jZVxuXHQvLyBvdGhlcndpc2Ugd2UnbGwgbW9kaWZ5IHRoZSBvcHRpb25zIGhhc2ggb24gdGhlIHByb3RvdHlwZSB0aGF0IHdlJ3JlXG5cdC8vIGluaGVyaXRpbmcgZnJvbVxuXHRiYXNlUHJvdG90eXBlLm9wdGlvbnMgPSAkLndpZGdldC5leHRlbmQoIHt9LCBiYXNlUHJvdG90eXBlLm9wdGlvbnMgKTtcblx0JC5lYWNoKCBwcm90b3R5cGUsIGZ1bmN0aW9uKCBwcm9wLCB2YWx1ZSApIHtcblx0XHRpZiAoIHR5cGVvZiB2YWx1ZSAhPT0gXCJmdW5jdGlvblwiICkge1xuXHRcdFx0cHJveGllZFByb3RvdHlwZVsgcHJvcCBdID0gdmFsdWU7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdHByb3hpZWRQcm90b3R5cGVbIHByb3AgXSA9ICggZnVuY3Rpb24oKSB7XG5cdFx0XHRmdW5jdGlvbiBfc3VwZXIoKSB7XG5cdFx0XHRcdHJldHVybiBiYXNlLnByb3RvdHlwZVsgcHJvcCBdLmFwcGx5KCB0aGlzLCBhcmd1bWVudHMgKTtcblx0XHRcdH1cblxuXHRcdFx0ZnVuY3Rpb24gX3N1cGVyQXBwbHkoIGFyZ3MgKSB7XG5cdFx0XHRcdHJldHVybiBiYXNlLnByb3RvdHlwZVsgcHJvcCBdLmFwcGx5KCB0aGlzLCBhcmdzICk7XG5cdFx0XHR9XG5cblx0XHRcdHJldHVybiBmdW5jdGlvbigpIHtcblx0XHRcdFx0dmFyIF9fc3VwZXIgPSB0aGlzLl9zdXBlcjtcblx0XHRcdFx0dmFyIF9fc3VwZXJBcHBseSA9IHRoaXMuX3N1cGVyQXBwbHk7XG5cdFx0XHRcdHZhciByZXR1cm5WYWx1ZTtcblxuXHRcdFx0XHR0aGlzLl9zdXBlciA9IF9zdXBlcjtcblx0XHRcdFx0dGhpcy5fc3VwZXJBcHBseSA9IF9zdXBlckFwcGx5O1xuXG5cdFx0XHRcdHJldHVyblZhbHVlID0gdmFsdWUuYXBwbHkoIHRoaXMsIGFyZ3VtZW50cyApO1xuXG5cdFx0XHRcdHRoaXMuX3N1cGVyID0gX19zdXBlcjtcblx0XHRcdFx0dGhpcy5fc3VwZXJBcHBseSA9IF9fc3VwZXJBcHBseTtcblxuXHRcdFx0XHRyZXR1cm4gcmV0dXJuVmFsdWU7XG5cdFx0XHR9O1xuXHRcdH0gKSgpO1xuXHR9ICk7XG5cdGNvbnN0cnVjdG9yLnByb3RvdHlwZSA9ICQud2lkZ2V0LmV4dGVuZCggYmFzZVByb3RvdHlwZSwge1xuXG5cdFx0Ly8gVE9ETzogcmVtb3ZlIHN1cHBvcnQgZm9yIHdpZGdldEV2ZW50UHJlZml4XG5cdFx0Ly8gYWx3YXlzIHVzZSB0aGUgbmFtZSArIGEgY29sb24gYXMgdGhlIHByZWZpeCwgZS5nLiwgZHJhZ2dhYmxlOnN0YXJ0XG5cdFx0Ly8gZG9uJ3QgcHJlZml4IGZvciB3aWRnZXRzIHRoYXQgYXJlbid0IERPTS1iYXNlZFxuXHRcdHdpZGdldEV2ZW50UHJlZml4OiBleGlzdGluZ0NvbnN0cnVjdG9yID8gKCBiYXNlUHJvdG90eXBlLndpZGdldEV2ZW50UHJlZml4IHx8IG5hbWUgKSA6IG5hbWVcblx0fSwgcHJveGllZFByb3RvdHlwZSwge1xuXHRcdGNvbnN0cnVjdG9yOiBjb25zdHJ1Y3Rvcixcblx0XHRuYW1lc3BhY2U6IG5hbWVzcGFjZSxcblx0XHR3aWRnZXROYW1lOiBuYW1lLFxuXHRcdHdpZGdldEZ1bGxOYW1lOiBmdWxsTmFtZVxuXHR9ICk7XG5cblx0Ly8gSWYgdGhpcyB3aWRnZXQgaXMgYmVpbmcgcmVkZWZpbmVkIHRoZW4gd2UgbmVlZCB0byBmaW5kIGFsbCB3aWRnZXRzIHRoYXRcblx0Ly8gYXJlIGluaGVyaXRpbmcgZnJvbSBpdCBhbmQgcmVkZWZpbmUgYWxsIG9mIHRoZW0gc28gdGhhdCB0aGV5IGluaGVyaXQgZnJvbVxuXHQvLyB0aGUgbmV3IHZlcnNpb24gb2YgdGhpcyB3aWRnZXQuIFdlJ3JlIGVzc2VudGlhbGx5IHRyeWluZyB0byByZXBsYWNlIG9uZVxuXHQvLyBsZXZlbCBpbiB0aGUgcHJvdG90eXBlIGNoYWluLlxuXHRpZiAoIGV4aXN0aW5nQ29uc3RydWN0b3IgKSB7XG5cdFx0JC5lYWNoKCBleGlzdGluZ0NvbnN0cnVjdG9yLl9jaGlsZENvbnN0cnVjdG9ycywgZnVuY3Rpb24oIGksIGNoaWxkICkge1xuXHRcdFx0dmFyIGNoaWxkUHJvdG90eXBlID0gY2hpbGQucHJvdG90eXBlO1xuXG5cdFx0XHQvLyBSZWRlZmluZSB0aGUgY2hpbGQgd2lkZ2V0IHVzaW5nIHRoZSBzYW1lIHByb3RvdHlwZSB0aGF0IHdhc1xuXHRcdFx0Ly8gb3JpZ2luYWxseSB1c2VkLCBidXQgaW5oZXJpdCBmcm9tIHRoZSBuZXcgdmVyc2lvbiBvZiB0aGUgYmFzZVxuXHRcdFx0JC53aWRnZXQoIGNoaWxkUHJvdG90eXBlLm5hbWVzcGFjZSArIFwiLlwiICsgY2hpbGRQcm90b3R5cGUud2lkZ2V0TmFtZSwgY29uc3RydWN0b3IsXG5cdFx0XHRcdGNoaWxkLl9wcm90byApO1xuXHRcdH0gKTtcblxuXHRcdC8vIFJlbW92ZSB0aGUgbGlzdCBvZiBleGlzdGluZyBjaGlsZCBjb25zdHJ1Y3RvcnMgZnJvbSB0aGUgb2xkIGNvbnN0cnVjdG9yXG5cdFx0Ly8gc28gdGhlIG9sZCBjaGlsZCBjb25zdHJ1Y3RvcnMgY2FuIGJlIGdhcmJhZ2UgY29sbGVjdGVkXG5cdFx0ZGVsZXRlIGV4aXN0aW5nQ29uc3RydWN0b3IuX2NoaWxkQ29uc3RydWN0b3JzO1xuXHR9IGVsc2Uge1xuXHRcdGJhc2UuX2NoaWxkQ29uc3RydWN0b3JzLnB1c2goIGNvbnN0cnVjdG9yICk7XG5cdH1cblxuXHQkLndpZGdldC5icmlkZ2UoIG5hbWUsIGNvbnN0cnVjdG9yICk7XG5cblx0cmV0dXJuIGNvbnN0cnVjdG9yO1xufTtcblxuJC53aWRnZXQuZXh0ZW5kID0gZnVuY3Rpb24oIHRhcmdldCApIHtcblx0dmFyIGlucHV0ID0gd2lkZ2V0U2xpY2UuY2FsbCggYXJndW1lbnRzLCAxICk7XG5cdHZhciBpbnB1dEluZGV4ID0gMDtcblx0dmFyIGlucHV0TGVuZ3RoID0gaW5wdXQubGVuZ3RoO1xuXHR2YXIga2V5O1xuXHR2YXIgdmFsdWU7XG5cblx0Zm9yICggOyBpbnB1dEluZGV4IDwgaW5wdXRMZW5ndGg7IGlucHV0SW5kZXgrKyApIHtcblx0XHRmb3IgKCBrZXkgaW4gaW5wdXRbIGlucHV0SW5kZXggXSApIHtcblx0XHRcdHZhbHVlID0gaW5wdXRbIGlucHV0SW5kZXggXVsga2V5IF07XG5cdFx0XHRpZiAoIHdpZGdldEhhc093blByb3BlcnR5LmNhbGwoIGlucHV0WyBpbnB1dEluZGV4IF0sIGtleSApICYmIHZhbHVlICE9PSB1bmRlZmluZWQgKSB7XG5cblx0XHRcdFx0Ly8gQ2xvbmUgb2JqZWN0c1xuXHRcdFx0XHRpZiAoICQuaXNQbGFpbk9iamVjdCggdmFsdWUgKSApIHtcblx0XHRcdFx0XHR0YXJnZXRbIGtleSBdID0gJC5pc1BsYWluT2JqZWN0KCB0YXJnZXRbIGtleSBdICkgP1xuXHRcdFx0XHRcdFx0JC53aWRnZXQuZXh0ZW5kKCB7fSwgdGFyZ2V0WyBrZXkgXSwgdmFsdWUgKSA6XG5cblx0XHRcdFx0XHRcdC8vIERvbid0IGV4dGVuZCBzdHJpbmdzLCBhcnJheXMsIGV0Yy4gd2l0aCBvYmplY3RzXG5cdFx0XHRcdFx0XHQkLndpZGdldC5leHRlbmQoIHt9LCB2YWx1ZSApO1xuXG5cdFx0XHRcdC8vIENvcHkgZXZlcnl0aGluZyBlbHNlIGJ5IHJlZmVyZW5jZVxuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdHRhcmdldFsga2V5IF0gPSB2YWx1ZTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblx0fVxuXHRyZXR1cm4gdGFyZ2V0O1xufTtcblxuJC53aWRnZXQuYnJpZGdlID0gZnVuY3Rpb24oIG5hbWUsIG9iamVjdCApIHtcblx0dmFyIGZ1bGxOYW1lID0gb2JqZWN0LnByb3RvdHlwZS53aWRnZXRGdWxsTmFtZSB8fCBuYW1lO1xuXHQkLmZuWyBuYW1lIF0gPSBmdW5jdGlvbiggb3B0aW9ucyApIHtcblx0XHR2YXIgaXNNZXRob2RDYWxsID0gdHlwZW9mIG9wdGlvbnMgPT09IFwic3RyaW5nXCI7XG5cdFx0dmFyIGFyZ3MgPSB3aWRnZXRTbGljZS5jYWxsKCBhcmd1bWVudHMsIDEgKTtcblx0XHR2YXIgcmV0dXJuVmFsdWUgPSB0aGlzO1xuXG5cdFx0aWYgKCBpc01ldGhvZENhbGwgKSB7XG5cblx0XHRcdC8vIElmIHRoaXMgaXMgYW4gZW1wdHkgY29sbGVjdGlvbiwgd2UgbmVlZCB0byBoYXZlIHRoZSBpbnN0YW5jZSBtZXRob2Rcblx0XHRcdC8vIHJldHVybiB1bmRlZmluZWQgaW5zdGVhZCBvZiB0aGUgalF1ZXJ5IGluc3RhbmNlXG5cdFx0XHRpZiAoICF0aGlzLmxlbmd0aCAmJiBvcHRpb25zID09PSBcImluc3RhbmNlXCIgKSB7XG5cdFx0XHRcdHJldHVyblZhbHVlID0gdW5kZWZpbmVkO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0XHR2YXIgbWV0aG9kVmFsdWU7XG5cdFx0XHRcdFx0dmFyIGluc3RhbmNlID0gJC5kYXRhKCB0aGlzLCBmdWxsTmFtZSApO1xuXG5cdFx0XHRcdFx0aWYgKCBvcHRpb25zID09PSBcImluc3RhbmNlXCIgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm5WYWx1ZSA9IGluc3RhbmNlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdGlmICggIWluc3RhbmNlICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICQuZXJyb3IoIFwiY2Fubm90IGNhbGwgbWV0aG9kcyBvbiBcIiArIG5hbWUgK1xuXHRcdFx0XHRcdFx0XHRcIiBwcmlvciB0byBpbml0aWFsaXphdGlvbjsgXCIgK1xuXHRcdFx0XHRcdFx0XHRcImF0dGVtcHRlZCB0byBjYWxsIG1ldGhvZCAnXCIgKyBvcHRpb25zICsgXCInXCIgKTtcblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRpZiAoIHR5cGVvZiBpbnN0YW5jZVsgb3B0aW9ucyBdICE9PSBcImZ1bmN0aW9uXCIgfHxcblx0XHRcdFx0XHRcdG9wdGlvbnMuY2hhckF0KCAwICkgPT09IFwiX1wiICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICQuZXJyb3IoIFwibm8gc3VjaCBtZXRob2QgJ1wiICsgb3B0aW9ucyArIFwiJyBmb3IgXCIgKyBuYW1lICtcblx0XHRcdFx0XHRcdFx0XCIgd2lkZ2V0IGluc3RhbmNlXCIgKTtcblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRtZXRob2RWYWx1ZSA9IGluc3RhbmNlWyBvcHRpb25zIF0uYXBwbHkoIGluc3RhbmNlLCBhcmdzICk7XG5cblx0XHRcdFx0XHRpZiAoIG1ldGhvZFZhbHVlICE9PSBpbnN0YW5jZSAmJiBtZXRob2RWYWx1ZSAhPT0gdW5kZWZpbmVkICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuVmFsdWUgPSBtZXRob2RWYWx1ZSAmJiBtZXRob2RWYWx1ZS5qcXVlcnkgP1xuXHRcdFx0XHRcdFx0XHRyZXR1cm5WYWx1ZS5wdXNoU3RhY2soIG1ldGhvZFZhbHVlLmdldCgpICkgOlxuXHRcdFx0XHRcdFx0XHRtZXRob2RWYWx1ZTtcblx0XHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gKTtcblx0XHRcdH1cblx0XHR9IGVsc2Uge1xuXG5cdFx0XHQvLyBBbGxvdyBtdWx0aXBsZSBoYXNoZXMgdG8gYmUgcGFzc2VkIG9uIGluaXRcblx0XHRcdGlmICggYXJncy5sZW5ndGggKSB7XG5cdFx0XHRcdG9wdGlvbnMgPSAkLndpZGdldC5leHRlbmQuYXBwbHkoIG51bGwsIFsgb3B0aW9ucyBdLmNvbmNhdCggYXJncyApICk7XG5cdFx0XHR9XG5cblx0XHRcdHRoaXMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHZhciBpbnN0YW5jZSA9ICQuZGF0YSggdGhpcywgZnVsbE5hbWUgKTtcblx0XHRcdFx0aWYgKCBpbnN0YW5jZSApIHtcblx0XHRcdFx0XHRpbnN0YW5jZS5vcHRpb24oIG9wdGlvbnMgfHwge30gKTtcblx0XHRcdFx0XHRpZiAoIGluc3RhbmNlLl9pbml0ICkge1xuXHRcdFx0XHRcdFx0aW5zdGFuY2UuX2luaXQoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0JC5kYXRhKCB0aGlzLCBmdWxsTmFtZSwgbmV3IG9iamVjdCggb3B0aW9ucywgdGhpcyApICk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gcmV0dXJuVmFsdWU7XG5cdH07XG59O1xuXG4kLldpZGdldCA9IGZ1bmN0aW9uKCAvKiBvcHRpb25zLCBlbGVtZW50ICovICkge307XG4kLldpZGdldC5fY2hpbGRDb25zdHJ1Y3RvcnMgPSBbXTtcblxuJC5XaWRnZXQucHJvdG90eXBlID0ge1xuXHR3aWRnZXROYW1lOiBcIndpZGdldFwiLFxuXHR3aWRnZXRFdmVudFByZWZpeDogXCJcIixcblx0ZGVmYXVsdEVsZW1lbnQ6IFwiPGRpdj5cIixcblxuXHRvcHRpb25zOiB7XG5cdFx0Y2xhc3Nlczoge30sXG5cdFx0ZGlzYWJsZWQ6IGZhbHNlLFxuXG5cdFx0Ly8gQ2FsbGJhY2tzXG5cdFx0Y3JlYXRlOiBudWxsXG5cdH0sXG5cblx0X2NyZWF0ZVdpZGdldDogZnVuY3Rpb24oIG9wdGlvbnMsIGVsZW1lbnQgKSB7XG5cdFx0ZWxlbWVudCA9ICQoIGVsZW1lbnQgfHwgdGhpcy5kZWZhdWx0RWxlbWVudCB8fCB0aGlzIClbIDAgXTtcblx0XHR0aGlzLmVsZW1lbnQgPSAkKCBlbGVtZW50ICk7XG5cdFx0dGhpcy51dWlkID0gd2lkZ2V0VXVpZCsrO1xuXHRcdHRoaXMuZXZlbnROYW1lc3BhY2UgPSBcIi5cIiArIHRoaXMud2lkZ2V0TmFtZSArIHRoaXMudXVpZDtcblxuXHRcdHRoaXMuYmluZGluZ3MgPSAkKCk7XG5cdFx0dGhpcy5ob3ZlcmFibGUgPSAkKCk7XG5cdFx0dGhpcy5mb2N1c2FibGUgPSAkKCk7XG5cdFx0dGhpcy5jbGFzc2VzRWxlbWVudExvb2t1cCA9IHt9O1xuXG5cdFx0aWYgKCBlbGVtZW50ICE9PSB0aGlzICkge1xuXHRcdFx0JC5kYXRhKCBlbGVtZW50LCB0aGlzLndpZGdldEZ1bGxOYW1lLCB0aGlzICk7XG5cdFx0XHR0aGlzLl9vbiggdHJ1ZSwgdGhpcy5lbGVtZW50LCB7XG5cdFx0XHRcdHJlbW92ZTogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHRcdGlmICggZXZlbnQudGFyZ2V0ID09PSBlbGVtZW50ICkge1xuXHRcdFx0XHRcdFx0dGhpcy5kZXN0cm95KCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0XHR0aGlzLmRvY3VtZW50ID0gJCggZWxlbWVudC5zdHlsZSA/XG5cblx0XHRcdFx0Ly8gRWxlbWVudCB3aXRoaW4gdGhlIGRvY3VtZW50XG5cdFx0XHRcdGVsZW1lbnQub3duZXJEb2N1bWVudCA6XG5cblx0XHRcdFx0Ly8gRWxlbWVudCBpcyB3aW5kb3cgb3IgZG9jdW1lbnRcblx0XHRcdFx0ZWxlbWVudC5kb2N1bWVudCB8fCBlbGVtZW50ICk7XG5cdFx0XHR0aGlzLndpbmRvdyA9ICQoIHRoaXMuZG9jdW1lbnRbIDAgXS5kZWZhdWx0VmlldyB8fCB0aGlzLmRvY3VtZW50WyAwIF0ucGFyZW50V2luZG93ICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5vcHRpb25zID0gJC53aWRnZXQuZXh0ZW5kKCB7fSxcblx0XHRcdHRoaXMub3B0aW9ucyxcblx0XHRcdHRoaXMuX2dldENyZWF0ZU9wdGlvbnMoKSxcblx0XHRcdG9wdGlvbnMgKTtcblxuXHRcdHRoaXMuX2NyZWF0ZSgpO1xuXG5cdFx0aWYgKCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggdGhpcy5vcHRpb25zLmRpc2FibGVkICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fdHJpZ2dlciggXCJjcmVhdGVcIiwgbnVsbCwgdGhpcy5fZ2V0Q3JlYXRlRXZlbnREYXRhKCkgKTtcblx0XHR0aGlzLl9pbml0KCk7XG5cdH0sXG5cblx0X2dldENyZWF0ZU9wdGlvbnM6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB7fTtcblx0fSxcblxuXHRfZ2V0Q3JlYXRlRXZlbnREYXRhOiAkLm5vb3AsXG5cblx0X2NyZWF0ZTogJC5ub29wLFxuXG5cdF9pbml0OiAkLm5vb3AsXG5cblx0ZGVzdHJveTogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXG5cdFx0dGhpcy5fZGVzdHJveSgpO1xuXHRcdCQuZWFjaCggdGhpcy5jbGFzc2VzRWxlbWVudExvb2t1cCwgZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0XHR0aGF0Ll9yZW1vdmVDbGFzcyggdmFsdWUsIGtleSApO1xuXHRcdH0gKTtcblxuXHRcdC8vIFdlIGNhbiBwcm9iYWJseSByZW1vdmUgdGhlIHVuYmluZCBjYWxscyBpbiAyLjBcblx0XHQvLyBhbGwgZXZlbnQgYmluZGluZ3Mgc2hvdWxkIGdvIHRocm91Z2ggdGhpcy5fb24oKVxuXHRcdHRoaXMuZWxlbWVudFxuXHRcdFx0Lm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApXG5cdFx0XHQucmVtb3ZlRGF0YSggdGhpcy53aWRnZXRGdWxsTmFtZSApO1xuXHRcdHRoaXMud2lkZ2V0KClcblx0XHRcdC5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKVxuXHRcdFx0LnJlbW92ZUF0dHIoIFwiYXJpYS1kaXNhYmxlZFwiICk7XG5cblx0XHQvLyBDbGVhbiB1cCBldmVudHMgYW5kIHN0YXRlc1xuXHRcdHRoaXMuYmluZGluZ3Mub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlICk7XG5cdH0sXG5cblx0X2Rlc3Ryb3k6ICQubm9vcCxcblxuXHR3aWRnZXQ6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLmVsZW1lbnQ7XG5cdH0sXG5cblx0b3B0aW9uOiBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHR2YXIgb3B0aW9ucyA9IGtleTtcblx0XHR2YXIgcGFydHM7XG5cdFx0dmFyIGN1ck9wdGlvbjtcblx0XHR2YXIgaTtcblxuXHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCA9PT0gMCApIHtcblxuXHRcdFx0Ly8gRG9uJ3QgcmV0dXJuIGEgcmVmZXJlbmNlIHRvIHRoZSBpbnRlcm5hbCBoYXNoXG5cdFx0XHRyZXR1cm4gJC53aWRnZXQuZXh0ZW5kKCB7fSwgdGhpcy5vcHRpb25zICk7XG5cdFx0fVxuXG5cdFx0aWYgKCB0eXBlb2Yga2V5ID09PSBcInN0cmluZ1wiICkge1xuXG5cdFx0XHQvLyBIYW5kbGUgbmVzdGVkIGtleXMsIGUuZy4sIFwiZm9vLmJhclwiID0+IHsgZm9vOiB7IGJhcjogX19fIH0gfVxuXHRcdFx0b3B0aW9ucyA9IHt9O1xuXHRcdFx0cGFydHMgPSBrZXkuc3BsaXQoIFwiLlwiICk7XG5cdFx0XHRrZXkgPSBwYXJ0cy5zaGlmdCgpO1xuXHRcdFx0aWYgKCBwYXJ0cy5sZW5ndGggKSB7XG5cdFx0XHRcdGN1ck9wdGlvbiA9IG9wdGlvbnNbIGtleSBdID0gJC53aWRnZXQuZXh0ZW5kKCB7fSwgdGhpcy5vcHRpb25zWyBrZXkgXSApO1xuXHRcdFx0XHRmb3IgKCBpID0gMDsgaSA8IHBhcnRzLmxlbmd0aCAtIDE7IGkrKyApIHtcblx0XHRcdFx0XHRjdXJPcHRpb25bIHBhcnRzWyBpIF0gXSA9IGN1ck9wdGlvblsgcGFydHNbIGkgXSBdIHx8IHt9O1xuXHRcdFx0XHRcdGN1ck9wdGlvbiA9IGN1ck9wdGlvblsgcGFydHNbIGkgXSBdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGtleSA9IHBhcnRzLnBvcCgpO1xuXHRcdFx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggPT09IDEgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGN1ck9wdGlvblsga2V5IF0gPT09IHVuZGVmaW5lZCA/IG51bGwgOiBjdXJPcHRpb25bIGtleSBdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGN1ck9wdGlvblsga2V5IF0gPSB2YWx1ZTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCA9PT0gMSApIHtcblx0XHRcdFx0XHRyZXR1cm4gdGhpcy5vcHRpb25zWyBrZXkgXSA9PT0gdW5kZWZpbmVkID8gbnVsbCA6IHRoaXMub3B0aW9uc1sga2V5IF07XG5cdFx0XHRcdH1cblx0XHRcdFx0b3B0aW9uc1sga2V5IF0gPSB2YWx1ZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHR0aGlzLl9zZXRPcHRpb25zKCBvcHRpb25zICk7XG5cblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfc2V0T3B0aW9uczogZnVuY3Rpb24oIG9wdGlvbnMgKSB7XG5cdFx0dmFyIGtleTtcblxuXHRcdGZvciAoIGtleSBpbiBvcHRpb25zICkge1xuXHRcdFx0dGhpcy5fc2V0T3B0aW9uKCBrZXksIG9wdGlvbnNbIGtleSBdICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHRoaXM7XG5cdH0sXG5cblx0X3NldE9wdGlvbjogZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0aWYgKCBrZXkgPT09IFwiY2xhc3Nlc1wiICkge1xuXHRcdFx0dGhpcy5fc2V0T3B0aW9uQ2xhc3NlcyggdmFsdWUgKTtcblx0XHR9XG5cblx0XHR0aGlzLm9wdGlvbnNbIGtleSBdID0gdmFsdWU7XG5cblx0XHRpZiAoIGtleSA9PT0gXCJkaXNhYmxlZFwiICkge1xuXHRcdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIHZhbHVlICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHRoaXM7XG5cdH0sXG5cblx0X3NldE9wdGlvbkNsYXNzZXM6IGZ1bmN0aW9uKCB2YWx1ZSApIHtcblx0XHR2YXIgY2xhc3NLZXksIGVsZW1lbnRzLCBjdXJyZW50RWxlbWVudHM7XG5cblx0XHRmb3IgKCBjbGFzc0tleSBpbiB2YWx1ZSApIHtcblx0XHRcdGN1cnJlbnRFbGVtZW50cyA9IHRoaXMuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGNsYXNzS2V5IF07XG5cdFx0XHRpZiAoIHZhbHVlWyBjbGFzc0tleSBdID09PSB0aGlzLm9wdGlvbnMuY2xhc3Nlc1sgY2xhc3NLZXkgXSB8fFxuXHRcdFx0XHRcdCFjdXJyZW50RWxlbWVudHMgfHxcblx0XHRcdFx0XHQhY3VycmVudEVsZW1lbnRzLmxlbmd0aCApIHtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cblx0XHRcdC8vIFdlIGFyZSBkb2luZyB0aGlzIHRvIGNyZWF0ZSBhIG5ldyBqUXVlcnkgb2JqZWN0IGJlY2F1c2UgdGhlIF9yZW1vdmVDbGFzcygpIGNhbGxcblx0XHRcdC8vIG9uIHRoZSBuZXh0IGxpbmUgaXMgZ29pbmcgdG8gZGVzdHJveSB0aGUgcmVmZXJlbmNlIHRvIHRoZSBjdXJyZW50IGVsZW1lbnRzIGJlaW5nXG5cdFx0XHQvLyB0cmFja2VkLiBXZSBuZWVkIHRvIHNhdmUgYSBjb3B5IG9mIHRoaXMgY29sbGVjdGlvbiBzbyB0aGF0IHdlIGNhbiBhZGQgdGhlIG5ldyBjbGFzc2VzXG5cdFx0XHQvLyBiZWxvdy5cblx0XHRcdGVsZW1lbnRzID0gJCggY3VycmVudEVsZW1lbnRzLmdldCgpICk7XG5cdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggY3VycmVudEVsZW1lbnRzLCBjbGFzc0tleSApO1xuXG5cdFx0XHQvLyBXZSBkb24ndCB1c2UgX2FkZENsYXNzKCkgaGVyZSwgYmVjYXVzZSB0aGF0IHVzZXMgdGhpcy5vcHRpb25zLmNsYXNzZXNcblx0XHRcdC8vIGZvciBnZW5lcmF0aW5nIHRoZSBzdHJpbmcgb2YgY2xhc3Nlcy4gV2Ugd2FudCB0byB1c2UgdGhlIHZhbHVlIHBhc3NlZCBpbiBmcm9tXG5cdFx0XHQvLyBfc2V0T3B0aW9uKCksIHRoaXMgaXMgdGhlIG5ldyB2YWx1ZSBvZiB0aGUgY2xhc3NlcyBvcHRpb24gd2hpY2ggd2FzIHBhc3NlZCB0b1xuXHRcdFx0Ly8gX3NldE9wdGlvbigpLiBXZSBwYXNzIHRoaXMgdmFsdWUgZGlyZWN0bHkgdG8gX2NsYXNzZXMoKS5cblx0XHRcdGVsZW1lbnRzLmFkZENsYXNzKCB0aGlzLl9jbGFzc2VzKCB7XG5cdFx0XHRcdGVsZW1lbnQ6IGVsZW1lbnRzLFxuXHRcdFx0XHRrZXlzOiBjbGFzc0tleSxcblx0XHRcdFx0Y2xhc3NlczogdmFsdWUsXG5cdFx0XHRcdGFkZDogdHJ1ZVxuXHRcdFx0fSApICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9zZXRPcHRpb25EaXNhYmxlZDogZnVuY3Rpb24oIHZhbHVlICkge1xuXHRcdHRoaXMuX3RvZ2dsZUNsYXNzKCB0aGlzLndpZGdldCgpLCB0aGlzLndpZGdldEZ1bGxOYW1lICsgXCItZGlzYWJsZWRcIiwgbnVsbCwgISF2YWx1ZSApO1xuXG5cdFx0Ly8gSWYgdGhlIHdpZGdldCBpcyBiZWNvbWluZyBkaXNhYmxlZCwgdGhlbiBub3RoaW5nIGlzIGludGVyYWN0aXZlXG5cdFx0aWYgKCB2YWx1ZSApIHtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCB0aGlzLmhvdmVyYWJsZSwgbnVsbCwgXCJ1aS1zdGF0ZS1ob3ZlclwiICk7XG5cdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggdGhpcy5mb2N1c2FibGUsIG51bGwsIFwidWktc3RhdGUtZm9jdXNcIiApO1xuXHRcdH1cblx0fSxcblxuXHRlbmFibGU6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLl9zZXRPcHRpb25zKCB7IGRpc2FibGVkOiBmYWxzZSB9ICk7XG5cdH0sXG5cblx0ZGlzYWJsZTogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3NldE9wdGlvbnMoIHsgZGlzYWJsZWQ6IHRydWUgfSApO1xuXHR9LFxuXG5cdF9jbGFzc2VzOiBmdW5jdGlvbiggb3B0aW9ucyApIHtcblx0XHR2YXIgZnVsbCA9IFtdO1xuXHRcdHZhciB0aGF0ID0gdGhpcztcblxuXHRcdG9wdGlvbnMgPSAkLmV4dGVuZCgge1xuXHRcdFx0ZWxlbWVudDogdGhpcy5lbGVtZW50LFxuXHRcdFx0Y2xhc3NlczogdGhpcy5vcHRpb25zLmNsYXNzZXMgfHwge31cblx0XHR9LCBvcHRpb25zICk7XG5cblx0XHRmdW5jdGlvbiBiaW5kUmVtb3ZlRXZlbnQoKSB7XG5cdFx0XHRvcHRpb25zLmVsZW1lbnQuZWFjaCggZnVuY3Rpb24oIF8sIGVsZW1lbnQgKSB7XG5cdFx0XHRcdHZhciBpc1RyYWNrZWQgPSAkLm1hcCggdGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cCwgZnVuY3Rpb24oIGVsZW1lbnRzICkge1xuXHRcdFx0XHRcdHJldHVybiBlbGVtZW50cztcblx0XHRcdFx0fSApXG5cdFx0XHRcdFx0LnNvbWUoIGZ1bmN0aW9uKCBlbGVtZW50cyApIHtcblx0XHRcdFx0XHRcdHJldHVybiBlbGVtZW50cy5pcyggZWxlbWVudCApO1xuXHRcdFx0XHRcdH0gKTtcblxuXHRcdFx0XHRpZiAoICFpc1RyYWNrZWQgKSB7XG5cdFx0XHRcdFx0dGhhdC5fb24oICQoIGVsZW1lbnQgKSwge1xuXHRcdFx0XHRcdFx0cmVtb3ZlOiBcIl91bnRyYWNrQ2xhc3Nlc0VsZW1lbnRcIlxuXHRcdFx0XHRcdH0gKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdH1cblxuXHRcdGZ1bmN0aW9uIHByb2Nlc3NDbGFzc1N0cmluZyggY2xhc3NlcywgY2hlY2tPcHRpb24gKSB7XG5cdFx0XHR2YXIgY3VycmVudCwgaTtcblx0XHRcdGZvciAoIGkgPSAwOyBpIDwgY2xhc3Nlcy5sZW5ndGg7IGkrKyApIHtcblx0XHRcdFx0Y3VycmVudCA9IHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGNsYXNzZXNbIGkgXSBdIHx8ICQoKTtcblx0XHRcdFx0aWYgKCBvcHRpb25zLmFkZCApIHtcblx0XHRcdFx0XHRiaW5kUmVtb3ZlRXZlbnQoKTtcblx0XHRcdFx0XHRjdXJyZW50ID0gJCggJC51bmlxdWVTb3J0KCBjdXJyZW50LmdldCgpLmNvbmNhdCggb3B0aW9ucy5lbGVtZW50LmdldCgpICkgKSApO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGN1cnJlbnQgPSAkKCBjdXJyZW50Lm5vdCggb3B0aW9ucy5lbGVtZW50ICkuZ2V0KCkgKTtcblx0XHRcdFx0fVxuXHRcdFx0XHR0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwWyBjbGFzc2VzWyBpIF0gXSA9IGN1cnJlbnQ7XG5cdFx0XHRcdGZ1bGwucHVzaCggY2xhc3Nlc1sgaSBdICk7XG5cdFx0XHRcdGlmICggY2hlY2tPcHRpb24gJiYgb3B0aW9ucy5jbGFzc2VzWyBjbGFzc2VzWyBpIF0gXSApIHtcblx0XHRcdFx0XHRmdWxsLnB1c2goIG9wdGlvbnMuY2xhc3Nlc1sgY2xhc3Nlc1sgaSBdIF0gKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGlmICggb3B0aW9ucy5rZXlzICkge1xuXHRcdFx0cHJvY2Vzc0NsYXNzU3RyaW5nKCBvcHRpb25zLmtleXMubWF0Y2goIC9cXFMrL2cgKSB8fCBbXSwgdHJ1ZSApO1xuXHRcdH1cblx0XHRpZiAoIG9wdGlvbnMuZXh0cmEgKSB7XG5cdFx0XHRwcm9jZXNzQ2xhc3NTdHJpbmcoIG9wdGlvbnMuZXh0cmEubWF0Y2goIC9cXFMrL2cgKSB8fCBbXSApO1xuXHRcdH1cblxuXHRcdHJldHVybiBmdWxsLmpvaW4oIFwiIFwiICk7XG5cdH0sXG5cblx0X3VudHJhY2tDbGFzc2VzRWxlbWVudDogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciB0aGF0ID0gdGhpcztcblx0XHQkLmVhY2goIHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXAsIGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdFx0aWYgKCAkLmluQXJyYXkoIGV2ZW50LnRhcmdldCwgdmFsdWUgKSAhPT0gLTEgKSB7XG5cdFx0XHRcdHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGtleSBdID0gJCggdmFsdWUubm90KCBldmVudC50YXJnZXQgKS5nZXQoKSApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblxuXHRcdHRoaXMuX29mZiggJCggZXZlbnQudGFyZ2V0ICkgKTtcblx0fSxcblxuXHRfcmVtb3ZlQ2xhc3M6IGZ1bmN0aW9uKCBlbGVtZW50LCBrZXlzLCBleHRyYSApIHtcblx0XHRyZXR1cm4gdGhpcy5fdG9nZ2xlQ2xhc3MoIGVsZW1lbnQsIGtleXMsIGV4dHJhLCBmYWxzZSApO1xuXHR9LFxuXG5cdF9hZGRDbGFzczogZnVuY3Rpb24oIGVsZW1lbnQsIGtleXMsIGV4dHJhICkge1xuXHRcdHJldHVybiB0aGlzLl90b2dnbGVDbGFzcyggZWxlbWVudCwga2V5cywgZXh0cmEsIHRydWUgKTtcblx0fSxcblxuXHRfdG9nZ2xlQ2xhc3M6IGZ1bmN0aW9uKCBlbGVtZW50LCBrZXlzLCBleHRyYSwgYWRkICkge1xuXHRcdGFkZCA9ICggdHlwZW9mIGFkZCA9PT0gXCJib29sZWFuXCIgKSA/IGFkZCA6IGV4dHJhO1xuXHRcdHZhciBzaGlmdCA9ICggdHlwZW9mIGVsZW1lbnQgPT09IFwic3RyaW5nXCIgfHwgZWxlbWVudCA9PT0gbnVsbCApLFxuXHRcdFx0b3B0aW9ucyA9IHtcblx0XHRcdFx0ZXh0cmE6IHNoaWZ0ID8ga2V5cyA6IGV4dHJhLFxuXHRcdFx0XHRrZXlzOiBzaGlmdCA/IGVsZW1lbnQgOiBrZXlzLFxuXHRcdFx0XHRlbGVtZW50OiBzaGlmdCA/IHRoaXMuZWxlbWVudCA6IGVsZW1lbnQsXG5cdFx0XHRcdGFkZDogYWRkXG5cdFx0XHR9O1xuXHRcdG9wdGlvbnMuZWxlbWVudC50b2dnbGVDbGFzcyggdGhpcy5fY2xhc3Nlcyggb3B0aW9ucyApLCBhZGQgKTtcblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfb246IGZ1bmN0aW9uKCBzdXBwcmVzc0Rpc2FibGVkQ2hlY2ssIGVsZW1lbnQsIGhhbmRsZXJzICkge1xuXHRcdHZhciBkZWxlZ2F0ZUVsZW1lbnQ7XG5cdFx0dmFyIGluc3RhbmNlID0gdGhpcztcblxuXHRcdC8vIE5vIHN1cHByZXNzRGlzYWJsZWRDaGVjayBmbGFnLCBzaHVmZmxlIGFyZ3VtZW50c1xuXHRcdGlmICggdHlwZW9mIHN1cHByZXNzRGlzYWJsZWRDaGVjayAhPT0gXCJib29sZWFuXCIgKSB7XG5cdFx0XHRoYW5kbGVycyA9IGVsZW1lbnQ7XG5cdFx0XHRlbGVtZW50ID0gc3VwcHJlc3NEaXNhYmxlZENoZWNrO1xuXHRcdFx0c3VwcHJlc3NEaXNhYmxlZENoZWNrID0gZmFsc2U7XG5cdFx0fVxuXG5cdFx0Ly8gTm8gZWxlbWVudCBhcmd1bWVudCwgc2h1ZmZsZSBhbmQgdXNlIHRoaXMuZWxlbWVudFxuXHRcdGlmICggIWhhbmRsZXJzICkge1xuXHRcdFx0aGFuZGxlcnMgPSBlbGVtZW50O1xuXHRcdFx0ZWxlbWVudCA9IHRoaXMuZWxlbWVudDtcblx0XHRcdGRlbGVnYXRlRWxlbWVudCA9IHRoaXMud2lkZ2V0KCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGVsZW1lbnQgPSBkZWxlZ2F0ZUVsZW1lbnQgPSAkKCBlbGVtZW50ICk7XG5cdFx0XHR0aGlzLmJpbmRpbmdzID0gdGhpcy5iaW5kaW5ncy5hZGQoIGVsZW1lbnQgKTtcblx0XHR9XG5cblx0XHQkLmVhY2goIGhhbmRsZXJzLCBmdW5jdGlvbiggZXZlbnQsIGhhbmRsZXIgKSB7XG5cdFx0XHRmdW5jdGlvbiBoYW5kbGVyUHJveHkoKSB7XG5cblx0XHRcdFx0Ly8gQWxsb3cgd2lkZ2V0cyB0byBjdXN0b21pemUgdGhlIGRpc2FibGVkIGhhbmRsaW5nXG5cdFx0XHRcdC8vIC0gZGlzYWJsZWQgYXMgYW4gYXJyYXkgaW5zdGVhZCBvZiBib29sZWFuXG5cdFx0XHRcdC8vIC0gZGlzYWJsZWQgY2xhc3MgYXMgbWV0aG9kIGZvciBkaXNhYmxpbmcgaW5kaXZpZHVhbCBwYXJ0c1xuXHRcdFx0XHRpZiAoICFzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgJiZcblx0XHRcdFx0XHRcdCggaW5zdGFuY2Uub3B0aW9ucy5kaXNhYmxlZCA9PT0gdHJ1ZSB8fFxuXHRcdFx0XHRcdFx0JCggdGhpcyApLmhhc0NsYXNzKCBcInVpLXN0YXRlLWRpc2FibGVkXCIgKSApICkge1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gKCB0eXBlb2YgaGFuZGxlciA9PT0gXCJzdHJpbmdcIiA/IGluc3RhbmNlWyBoYW5kbGVyIF0gOiBoYW5kbGVyIClcblx0XHRcdFx0XHQuYXBwbHkoIGluc3RhbmNlLCBhcmd1bWVudHMgKTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gQ29weSB0aGUgZ3VpZCBzbyBkaXJlY3QgdW5iaW5kaW5nIHdvcmtzXG5cdFx0XHRpZiAoIHR5cGVvZiBoYW5kbGVyICE9PSBcInN0cmluZ1wiICkge1xuXHRcdFx0XHRoYW5kbGVyUHJveHkuZ3VpZCA9IGhhbmRsZXIuZ3VpZCA9XG5cdFx0XHRcdFx0aGFuZGxlci5ndWlkIHx8IGhhbmRsZXJQcm94eS5ndWlkIHx8ICQuZ3VpZCsrO1xuXHRcdFx0fVxuXG5cdFx0XHR2YXIgbWF0Y2ggPSBldmVudC5tYXRjaCggL14oW1xcdzotXSopXFxzKiguKikkLyApO1xuXHRcdFx0dmFyIGV2ZW50TmFtZSA9IG1hdGNoWyAxIF0gKyBpbnN0YW5jZS5ldmVudE5hbWVzcGFjZTtcblx0XHRcdHZhciBzZWxlY3RvciA9IG1hdGNoWyAyIF07XG5cblx0XHRcdGlmICggc2VsZWN0b3IgKSB7XG5cdFx0XHRcdGRlbGVnYXRlRWxlbWVudC5vbiggZXZlbnROYW1lLCBzZWxlY3RvciwgaGFuZGxlclByb3h5ICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRlbGVtZW50Lm9uKCBldmVudE5hbWUsIGhhbmRsZXJQcm94eSApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0fSxcblxuXHRfb2ZmOiBmdW5jdGlvbiggZWxlbWVudCwgZXZlbnROYW1lICkge1xuXHRcdGV2ZW50TmFtZSA9ICggZXZlbnROYW1lIHx8IFwiXCIgKS5zcGxpdCggXCIgXCIgKS5qb2luKCB0aGlzLmV2ZW50TmFtZXNwYWNlICsgXCIgXCIgKSArXG5cdFx0XHR0aGlzLmV2ZW50TmFtZXNwYWNlO1xuXHRcdGVsZW1lbnQub2ZmKCBldmVudE5hbWUgKTtcblxuXHRcdC8vIENsZWFyIHRoZSBzdGFjayB0byBhdm9pZCBtZW1vcnkgbGVha3MgKCMxMDA1Nilcblx0XHR0aGlzLmJpbmRpbmdzID0gJCggdGhpcy5iaW5kaW5ncy5ub3QoIGVsZW1lbnQgKS5nZXQoKSApO1xuXHRcdHRoaXMuZm9jdXNhYmxlID0gJCggdGhpcy5mb2N1c2FibGUubm90KCBlbGVtZW50ICkuZ2V0KCkgKTtcblx0XHR0aGlzLmhvdmVyYWJsZSA9ICQoIHRoaXMuaG92ZXJhYmxlLm5vdCggZWxlbWVudCApLmdldCgpICk7XG5cdH0sXG5cblx0X2RlbGF5OiBmdW5jdGlvbiggaGFuZGxlciwgZGVsYXkgKSB7XG5cdFx0ZnVuY3Rpb24gaGFuZGxlclByb3h5KCkge1xuXHRcdFx0cmV0dXJuICggdHlwZW9mIGhhbmRsZXIgPT09IFwic3RyaW5nXCIgPyBpbnN0YW5jZVsgaGFuZGxlciBdIDogaGFuZGxlciApXG5cdFx0XHRcdC5hcHBseSggaW5zdGFuY2UsIGFyZ3VtZW50cyApO1xuXHRcdH1cblx0XHR2YXIgaW5zdGFuY2UgPSB0aGlzO1xuXHRcdHJldHVybiBzZXRUaW1lb3V0KCBoYW5kbGVyUHJveHksIGRlbGF5IHx8IDAgKTtcblx0fSxcblxuXHRfaG92ZXJhYmxlOiBmdW5jdGlvbiggZWxlbWVudCApIHtcblx0XHR0aGlzLmhvdmVyYWJsZSA9IHRoaXMuaG92ZXJhYmxlLmFkZCggZWxlbWVudCApO1xuXHRcdHRoaXMuX29uKCBlbGVtZW50LCB7XG5cdFx0XHRtb3VzZWVudGVyOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdHRoaXMuX2FkZENsYXNzKCAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksIG51bGwsIFwidWktc3RhdGUtaG92ZXJcIiApO1xuXHRcdFx0fSxcblx0XHRcdG1vdXNlbGVhdmU6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1ob3ZlclwiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9LFxuXG5cdF9mb2N1c2FibGU6IGZ1bmN0aW9uKCBlbGVtZW50ICkge1xuXHRcdHRoaXMuZm9jdXNhYmxlID0gdGhpcy5mb2N1c2FibGUuYWRkKCBlbGVtZW50ICk7XG5cdFx0dGhpcy5fb24oIGVsZW1lbnQsIHtcblx0XHRcdGZvY3VzaW46IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fYWRkQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1mb2N1c1wiICk7XG5cdFx0XHR9LFxuXHRcdFx0Zm9jdXNvdXQ6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1mb2N1c1wiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9LFxuXG5cdF90cmlnZ2VyOiBmdW5jdGlvbiggdHlwZSwgZXZlbnQsIGRhdGEgKSB7XG5cdFx0dmFyIHByb3AsIG9yaWc7XG5cdFx0dmFyIGNhbGxiYWNrID0gdGhpcy5vcHRpb25zWyB0eXBlIF07XG5cblx0XHRkYXRhID0gZGF0YSB8fCB7fTtcblx0XHRldmVudCA9ICQuRXZlbnQoIGV2ZW50ICk7XG5cdFx0ZXZlbnQudHlwZSA9ICggdHlwZSA9PT0gdGhpcy53aWRnZXRFdmVudFByZWZpeCA/XG5cdFx0XHR0eXBlIDpcblx0XHRcdHRoaXMud2lkZ2V0RXZlbnRQcmVmaXggKyB0eXBlICkudG9Mb3dlckNhc2UoKTtcblxuXHRcdC8vIFRoZSBvcmlnaW5hbCBldmVudCBtYXkgY29tZSBmcm9tIGFueSBlbGVtZW50XG5cdFx0Ly8gc28gd2UgbmVlZCB0byByZXNldCB0aGUgdGFyZ2V0IG9uIHRoZSBuZXcgZXZlbnRcblx0XHRldmVudC50YXJnZXQgPSB0aGlzLmVsZW1lbnRbIDAgXTtcblxuXHRcdC8vIENvcHkgb3JpZ2luYWwgZXZlbnQgcHJvcGVydGllcyBvdmVyIHRvIHRoZSBuZXcgZXZlbnRcblx0XHRvcmlnID0gZXZlbnQub3JpZ2luYWxFdmVudDtcblx0XHRpZiAoIG9yaWcgKSB7XG5cdFx0XHRmb3IgKCBwcm9wIGluIG9yaWcgKSB7XG5cdFx0XHRcdGlmICggISggcHJvcCBpbiBldmVudCApICkge1xuXHRcdFx0XHRcdGV2ZW50WyBwcm9wIF0gPSBvcmlnWyBwcm9wIF07XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cblx0XHR0aGlzLmVsZW1lbnQudHJpZ2dlciggZXZlbnQsIGRhdGEgKTtcblx0XHRyZXR1cm4gISggdHlwZW9mIGNhbGxiYWNrID09PSBcImZ1bmN0aW9uXCIgJiZcblx0XHRcdGNhbGxiYWNrLmFwcGx5KCB0aGlzLmVsZW1lbnRbIDAgXSwgWyBldmVudCBdLmNvbmNhdCggZGF0YSApICkgPT09IGZhbHNlIHx8XG5cdFx0XHRldmVudC5pc0RlZmF1bHRQcmV2ZW50ZWQoKSApO1xuXHR9XG59O1xuXG4kLmVhY2goIHsgc2hvdzogXCJmYWRlSW5cIiwgaGlkZTogXCJmYWRlT3V0XCIgfSwgZnVuY3Rpb24oIG1ldGhvZCwgZGVmYXVsdEVmZmVjdCApIHtcblx0JC5XaWRnZXQucHJvdG90eXBlWyBcIl9cIiArIG1ldGhvZCBdID0gZnVuY3Rpb24oIGVsZW1lbnQsIG9wdGlvbnMsIGNhbGxiYWNrICkge1xuXHRcdGlmICggdHlwZW9mIG9wdGlvbnMgPT09IFwic3RyaW5nXCIgKSB7XG5cdFx0XHRvcHRpb25zID0geyBlZmZlY3Q6IG9wdGlvbnMgfTtcblx0XHR9XG5cblx0XHR2YXIgaGFzT3B0aW9ucztcblx0XHR2YXIgZWZmZWN0TmFtZSA9ICFvcHRpb25zID9cblx0XHRcdG1ldGhvZCA6XG5cdFx0XHRvcHRpb25zID09PSB0cnVlIHx8IHR5cGVvZiBvcHRpb25zID09PSBcIm51bWJlclwiID9cblx0XHRcdFx0ZGVmYXVsdEVmZmVjdCA6XG5cdFx0XHRcdG9wdGlvbnMuZWZmZWN0IHx8IGRlZmF1bHRFZmZlY3Q7XG5cblx0XHRvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcblx0XHRpZiAoIHR5cGVvZiBvcHRpb25zID09PSBcIm51bWJlclwiICkge1xuXHRcdFx0b3B0aW9ucyA9IHsgZHVyYXRpb246IG9wdGlvbnMgfTtcblx0XHR9IGVsc2UgaWYgKCBvcHRpb25zID09PSB0cnVlICkge1xuXHRcdFx0b3B0aW9ucyA9IHt9O1xuXHRcdH1cblxuXHRcdGhhc09wdGlvbnMgPSAhJC5pc0VtcHR5T2JqZWN0KCBvcHRpb25zICk7XG5cdFx0b3B0aW9ucy5jb21wbGV0ZSA9IGNhbGxiYWNrO1xuXG5cdFx0aWYgKCBvcHRpb25zLmRlbGF5ICkge1xuXHRcdFx0ZWxlbWVudC5kZWxheSggb3B0aW9ucy5kZWxheSApO1xuXHRcdH1cblxuXHRcdGlmICggaGFzT3B0aW9ucyAmJiAkLmVmZmVjdHMgJiYgJC5lZmZlY3RzLmVmZmVjdFsgZWZmZWN0TmFtZSBdICkge1xuXHRcdFx0ZWxlbWVudFsgbWV0aG9kIF0oIG9wdGlvbnMgKTtcblx0XHR9IGVsc2UgaWYgKCBlZmZlY3ROYW1lICE9PSBtZXRob2QgJiYgZWxlbWVudFsgZWZmZWN0TmFtZSBdICkge1xuXHRcdFx0ZWxlbWVudFsgZWZmZWN0TmFtZSBdKCBvcHRpb25zLmR1cmF0aW9uLCBvcHRpb25zLmVhc2luZywgY2FsbGJhY2sgKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0ZWxlbWVudC5xdWV1ZSggZnVuY3Rpb24oIG5leHQgKSB7XG5cdFx0XHRcdCQoIHRoaXMgKVsgbWV0aG9kIF0oKTtcblx0XHRcdFx0aWYgKCBjYWxsYmFjayApIHtcblx0XHRcdFx0XHRjYWxsYmFjay5jYWxsKCBlbGVtZW50WyAwIF0gKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRuZXh0KCk7XG5cdFx0XHR9ICk7XG5cdFx0fVxuXHR9O1xufSApO1xuXG5yZXR1cm4gJC53aWRnZXQ7XG5cbn0gKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIFRhYnMgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IFRhYnNcbi8vPj5ncm91cDogV2lkZ2V0c1xuLy8+PmRlc2NyaXB0aW9uOiBUcmFuc2Zvcm1zIGEgc2V0IG9mIGNvbnRhaW5lciBlbGVtZW50cyBpbnRvIGEgdGFiIHN0cnVjdHVyZS5cbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS90YWJzL1xuLy8+PmRlbW9zOiBodHRwOi8vanF1ZXJ5dWkuY29tL3RhYnMvXG4vLz4+Y3NzLnN0cnVjdHVyZTogLi4vLi4vdGhlbWVzL2Jhc2UvY29yZS5jc3Ncbi8vPj5jc3Muc3RydWN0dXJlOiAuLi8uLi90aGVtZXMvYmFzZS90YWJzLmNzc1xuLy8+PmNzcy50aGVtZTogLi4vLi4vdGhlbWVzL2Jhc2UvdGhlbWUuY3NzXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbXG5cdFx0XHRcImpxdWVyeVwiLFxuXHRcdFx0XCIuLi9rZXljb2RlXCIsXG5cdFx0XHRcIi4uL3NhZmUtYWN0aXZlLWVsZW1lbnRcIixcblx0XHRcdFwiLi4vdW5pcXVlLWlkXCIsXG5cdFx0XHRcIi4uL3ZlcnNpb25cIixcblx0XHRcdFwiLi4vd2lkZ2V0XCJcblx0XHRdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG4kLndpZGdldCggXCJ1aS50YWJzXCIsIHtcblx0dmVyc2lvbjogXCIxLjEzLjBcIixcblx0ZGVsYXk6IDMwMCxcblx0b3B0aW9uczoge1xuXHRcdGFjdGl2ZTogbnVsbCxcblx0XHRjbGFzc2VzOiB7XG5cdFx0XHRcInVpLXRhYnNcIjogXCJ1aS1jb3JuZXItYWxsXCIsXG5cdFx0XHRcInVpLXRhYnMtbmF2XCI6IFwidWktY29ybmVyLWFsbFwiLFxuXHRcdFx0XCJ1aS10YWJzLXBhbmVsXCI6IFwidWktY29ybmVyLWJvdHRvbVwiLFxuXHRcdFx0XCJ1aS10YWJzLXRhYlwiOiBcInVpLWNvcm5lci10b3BcIlxuXHRcdH0sXG5cdFx0Y29sbGFwc2libGU6IGZhbHNlLFxuXHRcdGV2ZW50OiBcImNsaWNrXCIsXG5cdFx0aGVpZ2h0U3R5bGU6IFwiY29udGVudFwiLFxuXHRcdGhpZGU6IG51bGwsXG5cdFx0c2hvdzogbnVsbCxcblxuXHRcdC8vIENhbGxiYWNrc1xuXHRcdGFjdGl2YXRlOiBudWxsLFxuXHRcdGJlZm9yZUFjdGl2YXRlOiBudWxsLFxuXHRcdGJlZm9yZUxvYWQ6IG51bGwsXG5cdFx0bG9hZDogbnVsbFxuXHR9LFxuXG5cdF9pc0xvY2FsOiAoIGZ1bmN0aW9uKCkge1xuXHRcdHZhciByaGFzaCA9IC8jLiokLztcblxuXHRcdHJldHVybiBmdW5jdGlvbiggYW5jaG9yICkge1xuXHRcdFx0dmFyIGFuY2hvclVybCwgbG9jYXRpb25Vcmw7XG5cblx0XHRcdGFuY2hvclVybCA9IGFuY2hvci5ocmVmLnJlcGxhY2UoIHJoYXNoLCBcIlwiICk7XG5cdFx0XHRsb2NhdGlvblVybCA9IGxvY2F0aW9uLmhyZWYucmVwbGFjZSggcmhhc2gsIFwiXCIgKTtcblxuXHRcdFx0Ly8gRGVjb2RpbmcgbWF5IHRocm93IGFuIGVycm9yIGlmIHRoZSBVUkwgaXNuJ3QgVVRGLTggKCM5NTE4KVxuXHRcdFx0dHJ5IHtcblx0XHRcdFx0YW5jaG9yVXJsID0gZGVjb2RlVVJJQ29tcG9uZW50KCBhbmNob3JVcmwgKTtcblx0XHRcdH0gY2F0Y2ggKCBlcnJvciApIHt9XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRsb2NhdGlvblVybCA9IGRlY29kZVVSSUNvbXBvbmVudCggbG9jYXRpb25VcmwgKTtcblx0XHRcdH0gY2F0Y2ggKCBlcnJvciApIHt9XG5cblx0XHRcdHJldHVybiBhbmNob3IuaGFzaC5sZW5ndGggPiAxICYmIGFuY2hvclVybCA9PT0gbG9jYXRpb25Vcmw7XG5cdFx0fTtcblx0fSApKCksXG5cblx0X2NyZWF0ZTogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzLFxuXHRcdFx0b3B0aW9ucyA9IHRoaXMub3B0aW9ucztcblxuXHRcdHRoaXMucnVubmluZyA9IGZhbHNlO1xuXG5cdFx0dGhpcy5fYWRkQ2xhc3MoIFwidWktdGFic1wiLCBcInVpLXdpZGdldCB1aS13aWRnZXQtY29udGVudFwiICk7XG5cdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIFwidWktdGFicy1jb2xsYXBzaWJsZVwiLCBudWxsLCBvcHRpb25zLmNvbGxhcHNpYmxlICk7XG5cblx0XHR0aGlzLl9wcm9jZXNzVGFicygpO1xuXHRcdG9wdGlvbnMuYWN0aXZlID0gdGhpcy5faW5pdGlhbEFjdGl2ZSgpO1xuXG5cdFx0Ly8gVGFrZSBkaXNhYmxpbmcgdGFicyB2aWEgY2xhc3MgYXR0cmlidXRlIGZyb20gSFRNTFxuXHRcdC8vIGludG8gYWNjb3VudCBhbmQgdXBkYXRlIG9wdGlvbiBwcm9wZXJseS5cblx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIG9wdGlvbnMuZGlzYWJsZWQgKSApIHtcblx0XHRcdG9wdGlvbnMuZGlzYWJsZWQgPSAkLnVuaXF1ZVNvcnQoIG9wdGlvbnMuZGlzYWJsZWQuY29uY2F0KFxuXHRcdFx0XHQkLm1hcCggdGhpcy50YWJzLmZpbHRlciggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApLCBmdW5jdGlvbiggbGkgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIHRoYXQudGFicy5pbmRleCggbGkgKTtcblx0XHRcdFx0fSApXG5cdFx0XHQpICkuc29ydCgpO1xuXHRcdH1cblxuXHRcdC8vIENoZWNrIGZvciBsZW5ndGggYXZvaWRzIGVycm9yIHdoZW4gaW5pdGlhbGl6aW5nIGVtcHR5IGxpc3Rcblx0XHRpZiAoIHRoaXMub3B0aW9ucy5hY3RpdmUgIT09IGZhbHNlICYmIHRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLmFjdGl2ZSA9IHRoaXMuX2ZpbmRBY3RpdmUoIG9wdGlvbnMuYWN0aXZlICk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMuYWN0aXZlID0gJCgpO1xuXHRcdH1cblxuXHRcdHRoaXMuX3JlZnJlc2goKTtcblxuXHRcdGlmICggdGhpcy5hY3RpdmUubGVuZ3RoICkge1xuXHRcdFx0dGhpcy5sb2FkKCBvcHRpb25zLmFjdGl2ZSApO1xuXHRcdH1cblx0fSxcblxuXHRfaW5pdGlhbEFjdGl2ZTogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIGFjdGl2ZSA9IHRoaXMub3B0aW9ucy5hY3RpdmUsXG5cdFx0XHRjb2xsYXBzaWJsZSA9IHRoaXMub3B0aW9ucy5jb2xsYXBzaWJsZSxcblx0XHRcdGxvY2F0aW9uSGFzaCA9IGxvY2F0aW9uLmhhc2guc3Vic3RyaW5nKCAxICk7XG5cblx0XHRpZiAoIGFjdGl2ZSA9PT0gbnVsbCApIHtcblxuXHRcdFx0Ly8gY2hlY2sgdGhlIGZyYWdtZW50IGlkZW50aWZpZXIgaW4gdGhlIFVSTFxuXHRcdFx0aWYgKCBsb2NhdGlvbkhhc2ggKSB7XG5cdFx0XHRcdHRoaXMudGFicy5lYWNoKCBmdW5jdGlvbiggaSwgdGFiICkge1xuXHRcdFx0XHRcdGlmICggJCggdGFiICkuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKSA9PT0gbG9jYXRpb25IYXNoICkge1xuXHRcdFx0XHRcdFx0YWN0aXZlID0gaTtcblx0XHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gKTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gQ2hlY2sgZm9yIGEgdGFiIG1hcmtlZCBhY3RpdmUgdmlhIGEgY2xhc3Ncblx0XHRcdGlmICggYWN0aXZlID09PSBudWxsICkge1xuXHRcdFx0XHRhY3RpdmUgPSB0aGlzLnRhYnMuaW5kZXgoIHRoaXMudGFicy5maWx0ZXIoIFwiLnVpLXRhYnMtYWN0aXZlXCIgKSApO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBObyBhY3RpdmUgdGFiLCBzZXQgdG8gZmFsc2Vcblx0XHRcdGlmICggYWN0aXZlID09PSBudWxsIHx8IGFjdGl2ZSA9PT0gLTEgKSB7XG5cdFx0XHRcdGFjdGl2ZSA9IHRoaXMudGFicy5sZW5ndGggPyAwIDogZmFsc2U7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gSGFuZGxlIG51bWJlcnM6IG5lZ2F0aXZlLCBvdXQgb2YgcmFuZ2Vcblx0XHRpZiAoIGFjdGl2ZSAhPT0gZmFsc2UgKSB7XG5cdFx0XHRhY3RpdmUgPSB0aGlzLnRhYnMuaW5kZXgoIHRoaXMudGFicy5lcSggYWN0aXZlICkgKTtcblx0XHRcdGlmICggYWN0aXZlID09PSAtMSApIHtcblx0XHRcdFx0YWN0aXZlID0gY29sbGFwc2libGUgPyBmYWxzZSA6IDA7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gRG9uJ3QgYWxsb3cgY29sbGFwc2libGU6IGZhbHNlIGFuZCBhY3RpdmU6IGZhbHNlXG5cdFx0aWYgKCAhY29sbGFwc2libGUgJiYgYWN0aXZlID09PSBmYWxzZSAmJiB0aGlzLmFuY2hvcnMubGVuZ3RoICkge1xuXHRcdFx0YWN0aXZlID0gMDtcblx0XHR9XG5cblx0XHRyZXR1cm4gYWN0aXZlO1xuXHR9LFxuXG5cdF9nZXRDcmVhdGVFdmVudERhdGE6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB7XG5cdFx0XHR0YWI6IHRoaXMuYWN0aXZlLFxuXHRcdFx0cGFuZWw6ICF0aGlzLmFjdGl2ZS5sZW5ndGggPyAkKCkgOiB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGhpcy5hY3RpdmUgKVxuXHRcdH07XG5cdH0sXG5cblx0X3RhYktleWRvd246IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgZm9jdXNlZFRhYiA9ICQoICQudWkuc2FmZUFjdGl2ZUVsZW1lbnQoIHRoaXMuZG9jdW1lbnRbIDAgXSApICkuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRzZWxlY3RlZEluZGV4ID0gdGhpcy50YWJzLmluZGV4KCBmb2N1c2VkVGFiICksXG5cdFx0XHRnb2luZ0ZvcndhcmQgPSB0cnVlO1xuXG5cdFx0aWYgKCB0aGlzLl9oYW5kbGVQYWdlTmF2KCBldmVudCApICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdHN3aXRjaCAoIGV2ZW50LmtleUNvZGUgKSB7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuUklHSFQ6XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuRE9XTjpcblx0XHRcdHNlbGVjdGVkSW5kZXgrKztcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLlVQOlxuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkxFRlQ6XG5cdFx0XHRnb2luZ0ZvcndhcmQgPSBmYWxzZTtcblx0XHRcdHNlbGVjdGVkSW5kZXgtLTtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkVORDpcblx0XHRcdHNlbGVjdGVkSW5kZXggPSB0aGlzLmFuY2hvcnMubGVuZ3RoIC0gMTtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkhPTUU6XG5cdFx0XHRzZWxlY3RlZEluZGV4ID0gMDtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLlNQQUNFOlxuXG5cdFx0XHQvLyBBY3RpdmF0ZSBvbmx5LCBubyBjb2xsYXBzaW5nXG5cdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0Y2xlYXJUaW1lb3V0KCB0aGlzLmFjdGl2YXRpbmcgKTtcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCBzZWxlY3RlZEluZGV4ICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuRU5URVI6XG5cblx0XHRcdC8vIFRvZ2dsZSAoY2FuY2VsIGRlbGF5ZWQgYWN0aXZhdGlvbiwgYWxsb3cgY29sbGFwc2luZylcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRjbGVhclRpbWVvdXQoIHRoaXMuYWN0aXZhdGluZyApO1xuXG5cdFx0XHQvLyBEZXRlcm1pbmUgaWYgd2Ugc2hvdWxkIGNvbGxhcHNlIG9yIGFjdGl2YXRlXG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggc2VsZWN0ZWRJbmRleCA9PT0gdGhpcy5vcHRpb25zLmFjdGl2ZSA/IGZhbHNlIDogc2VsZWN0ZWRJbmRleCApO1xuXHRcdFx0cmV0dXJuO1xuXHRcdGRlZmF1bHQ6XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gRm9jdXMgdGhlIGFwcHJvcHJpYXRlIHRhYiwgYmFzZWQgb24gd2hpY2gga2V5IHdhcyBwcmVzc2VkXG5cdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRjbGVhclRpbWVvdXQoIHRoaXMuYWN0aXZhdGluZyApO1xuXHRcdHNlbGVjdGVkSW5kZXggPSB0aGlzLl9mb2N1c05leHRUYWIoIHNlbGVjdGVkSW5kZXgsIGdvaW5nRm9yd2FyZCApO1xuXG5cdFx0Ly8gTmF2aWdhdGluZyB3aXRoIGNvbnRyb2wvY29tbWFuZCBrZXkgd2lsbCBwcmV2ZW50IGF1dG9tYXRpYyBhY3RpdmF0aW9uXG5cdFx0aWYgKCAhZXZlbnQuY3RybEtleSAmJiAhZXZlbnQubWV0YUtleSApIHtcblxuXHRcdFx0Ly8gVXBkYXRlIGFyaWEtc2VsZWN0ZWQgaW1tZWRpYXRlbHkgc28gdGhhdCBBVCB0aGluayB0aGUgdGFiIGlzIGFscmVhZHkgc2VsZWN0ZWQuXG5cdFx0XHQvLyBPdGhlcndpc2UgQVQgbWF5IGNvbmZ1c2UgdGhlIHVzZXIgYnkgc3RhdGluZyB0aGF0IHRoZXkgbmVlZCB0byBhY3RpdmF0ZSB0aGUgdGFiLFxuXHRcdFx0Ly8gYnV0IHRoZSB0YWIgd2lsbCBhbHJlYWR5IGJlIGFjdGl2YXRlZCBieSB0aGUgdGltZSB0aGUgYW5ub3VuY2VtZW50IGZpbmlzaGVzLlxuXHRcdFx0Zm9jdXNlZFRhYi5hdHRyKCBcImFyaWEtc2VsZWN0ZWRcIiwgXCJmYWxzZVwiICk7XG5cdFx0XHR0aGlzLnRhYnMuZXEoIHNlbGVjdGVkSW5kZXggKS5hdHRyKCBcImFyaWEtc2VsZWN0ZWRcIiwgXCJ0cnVlXCIgKTtcblxuXHRcdFx0dGhpcy5hY3RpdmF0aW5nID0gdGhpcy5fZGVsYXkoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR0aGlzLm9wdGlvbiggXCJhY3RpdmVcIiwgc2VsZWN0ZWRJbmRleCApO1xuXHRcdFx0fSwgdGhpcy5kZWxheSApO1xuXHRcdH1cblx0fSxcblxuXHRfcGFuZWxLZXlkb3duOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0aWYgKCB0aGlzLl9oYW5kbGVQYWdlTmF2KCBldmVudCApICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIEN0cmwrdXAgbW92ZXMgZm9jdXMgdG8gdGhlIGN1cnJlbnQgdGFiXG5cdFx0aWYgKCBldmVudC5jdHJsS2V5ICYmIGV2ZW50LmtleUNvZGUgPT09ICQudWkua2V5Q29kZS5VUCApIHtcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHR0aGlzLmFjdGl2ZS50cmlnZ2VyKCBcImZvY3VzXCIgKTtcblx0XHR9XG5cdH0sXG5cblx0Ly8gQWx0K3BhZ2UgdXAvZG93biBtb3ZlcyBmb2N1cyB0byB0aGUgcHJldmlvdXMvbmV4dCB0YWIgKGFuZCBhY3RpdmF0ZXMpXG5cdF9oYW5kbGVQYWdlTmF2OiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0aWYgKCBldmVudC5hbHRLZXkgJiYgZXZlbnQua2V5Q29kZSA9PT0gJC51aS5rZXlDb2RlLlBBR0VfVVAgKSB7XG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggdGhpcy5fZm9jdXNOZXh0VGFiKCB0aGlzLm9wdGlvbnMuYWN0aXZlIC0gMSwgZmFsc2UgKSApO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHRcdGlmICggZXZlbnQuYWx0S2V5ICYmIGV2ZW50LmtleUNvZGUgPT09ICQudWkua2V5Q29kZS5QQUdFX0RPV04gKSB7XG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggdGhpcy5fZm9jdXNOZXh0VGFiKCB0aGlzLm9wdGlvbnMuYWN0aXZlICsgMSwgdHJ1ZSApICk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdH0sXG5cblx0X2ZpbmROZXh0VGFiOiBmdW5jdGlvbiggaW5kZXgsIGdvaW5nRm9yd2FyZCApIHtcblx0XHR2YXIgbGFzdFRhYkluZGV4ID0gdGhpcy50YWJzLmxlbmd0aCAtIDE7XG5cblx0XHRmdW5jdGlvbiBjb25zdHJhaW4oKSB7XG5cdFx0XHRpZiAoIGluZGV4ID4gbGFzdFRhYkluZGV4ICkge1xuXHRcdFx0XHRpbmRleCA9IDA7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIGluZGV4IDwgMCApIHtcblx0XHRcdFx0aW5kZXggPSBsYXN0VGFiSW5kZXg7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gaW5kZXg7XG5cdFx0fVxuXG5cdFx0d2hpbGUgKCAkLmluQXJyYXkoIGNvbnN0cmFpbigpLCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKSAhPT0gLTEgKSB7XG5cdFx0XHRpbmRleCA9IGdvaW5nRm9yd2FyZCA/IGluZGV4ICsgMSA6IGluZGV4IC0gMTtcblx0XHR9XG5cblx0XHRyZXR1cm4gaW5kZXg7XG5cdH0sXG5cblx0X2ZvY3VzTmV4dFRhYjogZnVuY3Rpb24oIGluZGV4LCBnb2luZ0ZvcndhcmQgKSB7XG5cdFx0aW5kZXggPSB0aGlzLl9maW5kTmV4dFRhYiggaW5kZXgsIGdvaW5nRm9yd2FyZCApO1xuXHRcdHRoaXMudGFicy5lcSggaW5kZXggKS50cmlnZ2VyKCBcImZvY3VzXCIgKTtcblx0XHRyZXR1cm4gaW5kZXg7XG5cdH0sXG5cblx0X3NldE9wdGlvbjogZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0aWYgKCBrZXkgPT09IFwiYWN0aXZlXCIgKSB7XG5cblx0XHRcdC8vIF9hY3RpdmF0ZSgpIHdpbGwgaGFuZGxlIGludmFsaWQgdmFsdWVzIGFuZCB1cGRhdGUgdGhpcy5vcHRpb25zXG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggdmFsdWUgKTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHR0aGlzLl9zdXBlcigga2V5LCB2YWx1ZSApO1xuXG5cdFx0aWYgKCBrZXkgPT09IFwiY29sbGFwc2libGVcIiApIHtcblx0XHRcdHRoaXMuX3RvZ2dsZUNsYXNzKCBcInVpLXRhYnMtY29sbGFwc2libGVcIiwgbnVsbCwgdmFsdWUgKTtcblxuXHRcdFx0Ly8gU2V0dGluZyBjb2xsYXBzaWJsZTogZmFsc2Ugd2hpbGUgY29sbGFwc2VkOyBvcGVuIGZpcnN0IHBhbmVsXG5cdFx0XHRpZiAoICF2YWx1ZSAmJiB0aGlzLm9wdGlvbnMuYWN0aXZlID09PSBmYWxzZSApIHtcblx0XHRcdFx0dGhpcy5fYWN0aXZhdGUoIDAgKTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHRpZiAoIGtleSA9PT0gXCJldmVudFwiICkge1xuXHRcdFx0dGhpcy5fc2V0dXBFdmVudHMoIHZhbHVlICk7XG5cdFx0fVxuXG5cdFx0aWYgKCBrZXkgPT09IFwiaGVpZ2h0U3R5bGVcIiApIHtcblx0XHRcdHRoaXMuX3NldHVwSGVpZ2h0U3R5bGUoIHZhbHVlICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9zYW5pdGl6ZVNlbGVjdG9yOiBmdW5jdGlvbiggaGFzaCApIHtcblx0XHRyZXR1cm4gaGFzaCA/IGhhc2gucmVwbGFjZSggL1shXCIkJSYnKCkqKywuXFwvOjs8PT4/QFxcW1xcXVxcXmB7fH1+XS9nLCBcIlxcXFwkJlwiICkgOiBcIlwiO1xuXHR9LFxuXG5cdHJlZnJlc2g6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciBvcHRpb25zID0gdGhpcy5vcHRpb25zLFxuXHRcdFx0bGlzID0gdGhpcy50YWJsaXN0LmNoaWxkcmVuKCBcIjpoYXMoYVtocmVmXSlcIiApO1xuXG5cdFx0Ly8gR2V0IGRpc2FibGVkIHRhYnMgZnJvbSBjbGFzcyBhdHRyaWJ1dGUgZnJvbSBIVE1MXG5cdFx0Ly8gdGhpcyB3aWxsIGdldCBjb252ZXJ0ZWQgdG8gYSBib29sZWFuIGlmIG5lZWRlZCBpbiBfcmVmcmVzaCgpXG5cdFx0b3B0aW9ucy5kaXNhYmxlZCA9ICQubWFwKCBsaXMuZmlsdGVyKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICksIGZ1bmN0aW9uKCB0YWIgKSB7XG5cdFx0XHRyZXR1cm4gbGlzLmluZGV4KCB0YWIgKTtcblx0XHR9ICk7XG5cblx0XHR0aGlzLl9wcm9jZXNzVGFicygpO1xuXG5cdFx0Ly8gV2FzIGNvbGxhcHNlZCBvciBubyB0YWJzXG5cdFx0aWYgKCBvcHRpb25zLmFjdGl2ZSA9PT0gZmFsc2UgfHwgIXRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHRvcHRpb25zLmFjdGl2ZSA9IGZhbHNlO1xuXHRcdFx0dGhpcy5hY3RpdmUgPSAkKCk7XG5cblx0XHQvLyB3YXMgYWN0aXZlLCBidXQgYWN0aXZlIHRhYiBpcyBnb25lXG5cdFx0fSBlbHNlIGlmICggdGhpcy5hY3RpdmUubGVuZ3RoICYmICEkLmNvbnRhaW5zKCB0aGlzLnRhYmxpc3RbIDAgXSwgdGhpcy5hY3RpdmVbIDAgXSApICkge1xuXG5cdFx0XHQvLyBhbGwgcmVtYWluaW5nIHRhYnMgYXJlIGRpc2FibGVkXG5cdFx0XHRpZiAoIHRoaXMudGFicy5sZW5ndGggPT09IG9wdGlvbnMuZGlzYWJsZWQubGVuZ3RoICkge1xuXHRcdFx0XHRvcHRpb25zLmFjdGl2ZSA9IGZhbHNlO1xuXHRcdFx0XHR0aGlzLmFjdGl2ZSA9ICQoKTtcblxuXHRcdFx0Ly8gYWN0aXZhdGUgcHJldmlvdXMgdGFiXG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR0aGlzLl9hY3RpdmF0ZSggdGhpcy5fZmluZE5leHRUYWIoIE1hdGgubWF4KCAwLCBvcHRpb25zLmFjdGl2ZSAtIDEgKSwgZmFsc2UgKSApO1xuXHRcdFx0fVxuXG5cdFx0Ly8gd2FzIGFjdGl2ZSwgYWN0aXZlIHRhYiBzdGlsbCBleGlzdHNcblx0XHR9IGVsc2Uge1xuXG5cdFx0XHQvLyBtYWtlIHN1cmUgYWN0aXZlIGluZGV4IGlzIGNvcnJlY3Rcblx0XHRcdG9wdGlvbnMuYWN0aXZlID0gdGhpcy50YWJzLmluZGV4KCB0aGlzLmFjdGl2ZSApO1xuXHRcdH1cblxuXHRcdHRoaXMuX3JlZnJlc2goKTtcblx0fSxcblxuXHRfcmVmcmVzaDogZnVuY3Rpb24oKSB7XG5cdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApO1xuXHRcdHRoaXMuX3NldHVwRXZlbnRzKCB0aGlzLm9wdGlvbnMuZXZlbnQgKTtcblx0XHR0aGlzLl9zZXR1cEhlaWdodFN0eWxlKCB0aGlzLm9wdGlvbnMuaGVpZ2h0U3R5bGUgKTtcblxuXHRcdHRoaXMudGFicy5ub3QoIHRoaXMuYWN0aXZlICkuYXR0cigge1xuXHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwiZmFsc2VcIixcblx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcImZhbHNlXCIsXG5cdFx0XHR0YWJJbmRleDogLTFcblx0XHR9ICk7XG5cdFx0dGhpcy5wYW5lbHMubm90KCB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGhpcy5hY3RpdmUgKSApXG5cdFx0XHQuaGlkZSgpXG5cdFx0XHQuYXR0cigge1xuXHRcdFx0XHRcImFyaWEtaGlkZGVuXCI6IFwidHJ1ZVwiXG5cdFx0XHR9ICk7XG5cblx0XHQvLyBNYWtlIHN1cmUgb25lIHRhYiBpcyBpbiB0aGUgdGFiIG9yZGVyXG5cdFx0aWYgKCAhdGhpcy5hY3RpdmUubGVuZ3RoICkge1xuXHRcdFx0dGhpcy50YWJzLmVxKCAwICkuYXR0ciggXCJ0YWJJbmRleFwiLCAwICk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMuYWN0aXZlXG5cdFx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcInRydWVcIixcblx0XHRcdFx0XHR0YWJJbmRleDogMFxuXHRcdFx0XHR9ICk7XG5cdFx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy5hY3RpdmUsIFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXHRcdFx0dGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRoaXMuYWN0aXZlIClcblx0XHRcdFx0LnNob3coKVxuXHRcdFx0XHQuYXR0cigge1xuXHRcdFx0XHRcdFwiYXJpYS1oaWRkZW5cIjogXCJmYWxzZVwiXG5cdFx0XHRcdH0gKTtcblx0XHR9XG5cdH0sXG5cblx0X3Byb2Nlc3NUYWJzOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHRwcmV2VGFicyA9IHRoaXMudGFicyxcblx0XHRcdHByZXZBbmNob3JzID0gdGhpcy5hbmNob3JzLFxuXHRcdFx0cHJldlBhbmVscyA9IHRoaXMucGFuZWxzO1xuXG5cdFx0dGhpcy50YWJsaXN0ID0gdGhpcy5fZ2V0TGlzdCgpLmF0dHIoIFwicm9sZVwiLCBcInRhYmxpc3RcIiApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnRhYmxpc3QsIFwidWktdGFicy1uYXZcIixcblx0XHRcdFwidWktaGVscGVyLXJlc2V0IHVpLWhlbHBlci1jbGVhcmZpeCB1aS13aWRnZXQtaGVhZGVyXCIgKTtcblxuXHRcdC8vIFByZXZlbnQgdXNlcnMgZnJvbSBmb2N1c2luZyBkaXNhYmxlZCB0YWJzIHZpYSBjbGlja1xuXHRcdHRoaXMudGFibGlzdFxuXHRcdFx0Lm9uKCBcIm1vdXNlZG93blwiICsgdGhpcy5ldmVudE5hbWVzcGFjZSwgXCI+IGxpXCIsIGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0aWYgKCAkKCB0aGlzICkuaXMoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSApIHtcblx0XHRcdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IClcblxuXHRcdFx0Ly8gU3VwcG9ydDogSUUgPDlcblx0XHRcdC8vIFByZXZlbnRpbmcgdGhlIGRlZmF1bHQgYWN0aW9uIGluIG1vdXNlZG93biBkb2Vzbid0IHByZXZlbnQgSUVcblx0XHRcdC8vIGZyb20gZm9jdXNpbmcgdGhlIGVsZW1lbnQsIHNvIGlmIHRoZSBhbmNob3IgZ2V0cyBmb2N1c2VkLCBibHVyLlxuXHRcdFx0Ly8gV2UgZG9uJ3QgaGF2ZSB0byB3b3JyeSBhYm91dCBmb2N1c2luZyB0aGUgcHJldmlvdXNseSBmb2N1c2VkXG5cdFx0XHQvLyBlbGVtZW50IHNpbmNlIGNsaWNraW5nIG9uIGEgbm9uLWZvY3VzYWJsZSBlbGVtZW50IHNob3VsZCBmb2N1c1xuXHRcdFx0Ly8gdGhlIGJvZHkgYW55d2F5LlxuXHRcdFx0Lm9uKCBcImZvY3VzXCIgKyB0aGlzLmV2ZW50TmFtZXNwYWNlLCBcIi51aS10YWJzLWFuY2hvclwiLCBmdW5jdGlvbigpIHtcblx0XHRcdFx0aWYgKCAkKCB0aGlzICkuY2xvc2VzdCggXCJsaVwiICkuaXMoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSApIHtcblx0XHRcdFx0XHR0aGlzLmJsdXIoKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXG5cdFx0dGhpcy50YWJzID0gdGhpcy50YWJsaXN0LmZpbmQoIFwiPiBsaTpoYXMoYVtocmVmXSlcIiApXG5cdFx0XHQuYXR0cigge1xuXHRcdFx0XHRyb2xlOiBcInRhYlwiLFxuXHRcdFx0XHR0YWJJbmRleDogLTFcblx0XHRcdH0gKTtcblx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy50YWJzLCBcInVpLXRhYnMtdGFiXCIsIFwidWktc3RhdGUtZGVmYXVsdFwiICk7XG5cblx0XHR0aGlzLmFuY2hvcnMgPSB0aGlzLnRhYnMubWFwKCBmdW5jdGlvbigpIHtcblx0XHRcdHJldHVybiAkKCBcImFcIiwgdGhpcyApWyAwIF07XG5cdFx0fSApXG5cdFx0XHQuYXR0cigge1xuXHRcdFx0XHR0YWJJbmRleDogLTFcblx0XHRcdH0gKTtcblx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy5hbmNob3JzLCBcInVpLXRhYnMtYW5jaG9yXCIgKTtcblxuXHRcdHRoaXMucGFuZWxzID0gJCgpO1xuXG5cdFx0dGhpcy5hbmNob3JzLmVhY2goIGZ1bmN0aW9uKCBpLCBhbmNob3IgKSB7XG5cdFx0XHR2YXIgc2VsZWN0b3IsIHBhbmVsLCBwYW5lbElkLFxuXHRcdFx0XHRhbmNob3JJZCA9ICQoIGFuY2hvciApLnVuaXF1ZUlkKCkuYXR0ciggXCJpZFwiICksXG5cdFx0XHRcdHRhYiA9ICQoIGFuY2hvciApLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0XHRvcmlnaW5hbEFyaWFDb250cm9scyA9IHRhYi5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApO1xuXG5cdFx0XHQvLyBJbmxpbmUgdGFiXG5cdFx0XHRpZiAoIHRoYXQuX2lzTG9jYWwoIGFuY2hvciApICkge1xuXHRcdFx0XHRzZWxlY3RvciA9IGFuY2hvci5oYXNoO1xuXHRcdFx0XHRwYW5lbElkID0gc2VsZWN0b3Iuc3Vic3RyaW5nKCAxICk7XG5cdFx0XHRcdHBhbmVsID0gdGhhdC5lbGVtZW50LmZpbmQoIHRoYXQuX3Nhbml0aXplU2VsZWN0b3IoIHNlbGVjdG9yICkgKTtcblxuXHRcdFx0Ly8gcmVtb3RlIHRhYlxuXHRcdFx0fSBlbHNlIHtcblxuXHRcdFx0XHQvLyBJZiB0aGUgdGFiIGRvZXNuJ3QgYWxyZWFkeSBoYXZlIGFyaWEtY29udHJvbHMsXG5cdFx0XHRcdC8vIGdlbmVyYXRlIGFuIGlkIGJ5IHVzaW5nIGEgdGhyb3ctYXdheSBlbGVtZW50XG5cdFx0XHRcdHBhbmVsSWQgPSB0YWIuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKSB8fCAkKCB7fSApLnVuaXF1ZUlkKClbIDAgXS5pZDtcblx0XHRcdFx0c2VsZWN0b3IgPSBcIiNcIiArIHBhbmVsSWQ7XG5cdFx0XHRcdHBhbmVsID0gdGhhdC5lbGVtZW50LmZpbmQoIHNlbGVjdG9yICk7XG5cdFx0XHRcdGlmICggIXBhbmVsLmxlbmd0aCApIHtcblx0XHRcdFx0XHRwYW5lbCA9IHRoYXQuX2NyZWF0ZVBhbmVsKCBwYW5lbElkICk7XG5cdFx0XHRcdFx0cGFuZWwuaW5zZXJ0QWZ0ZXIoIHRoYXQucGFuZWxzWyBpIC0gMSBdIHx8IHRoYXQudGFibGlzdCApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHBhbmVsLmF0dHIoIFwiYXJpYS1saXZlXCIsIFwicG9saXRlXCIgKTtcblx0XHRcdH1cblxuXHRcdFx0aWYgKCBwYW5lbC5sZW5ndGggKSB7XG5cdFx0XHRcdHRoYXQucGFuZWxzID0gdGhhdC5wYW5lbHMuYWRkKCBwYW5lbCApO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBvcmlnaW5hbEFyaWFDb250cm9scyApIHtcblx0XHRcdFx0dGFiLmRhdGEoIFwidWktdGFicy1hcmlhLWNvbnRyb2xzXCIsIG9yaWdpbmFsQXJpYUNvbnRyb2xzICk7XG5cdFx0XHR9XG5cdFx0XHR0YWIuYXR0cigge1xuXHRcdFx0XHRcImFyaWEtY29udHJvbHNcIjogcGFuZWxJZCxcblx0XHRcdFx0XCJhcmlhLWxhYmVsbGVkYnlcIjogYW5jaG9ySWRcblx0XHRcdH0gKTtcblx0XHRcdHBhbmVsLmF0dHIoIFwiYXJpYS1sYWJlbGxlZGJ5XCIsIGFuY2hvcklkICk7XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5wYW5lbHMuYXR0ciggXCJyb2xlXCIsIFwidGFicGFuZWxcIiApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnBhbmVscywgXCJ1aS10YWJzLXBhbmVsXCIsIFwidWktd2lkZ2V0LWNvbnRlbnRcIiApO1xuXG5cdFx0Ly8gQXZvaWQgbWVtb3J5IGxlYWtzICgjMTAwNTYpXG5cdFx0aWYgKCBwcmV2VGFicyApIHtcblx0XHRcdHRoaXMuX29mZiggcHJldlRhYnMubm90KCB0aGlzLnRhYnMgKSApO1xuXHRcdFx0dGhpcy5fb2ZmKCBwcmV2QW5jaG9ycy5ub3QoIHRoaXMuYW5jaG9ycyApICk7XG5cdFx0XHR0aGlzLl9vZmYoIHByZXZQYW5lbHMubm90KCB0aGlzLnBhbmVscyApICk7XG5cdFx0fVxuXHR9LFxuXG5cdC8vIEFsbG93IG92ZXJyaWRpbmcgaG93IHRvIGZpbmQgdGhlIGxpc3QgZm9yIHJhcmUgdXNhZ2Ugc2NlbmFyaW9zICgjNzcxNSlcblx0X2dldExpc3Q6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLnRhYmxpc3QgfHwgdGhpcy5lbGVtZW50LmZpbmQoIFwib2wsIHVsXCIgKS5lcSggMCApO1xuXHR9LFxuXG5cdF9jcmVhdGVQYW5lbDogZnVuY3Rpb24oIGlkICkge1xuXHRcdHJldHVybiAkKCBcIjxkaXY+XCIgKVxuXHRcdFx0LmF0dHIoIFwiaWRcIiwgaWQgKVxuXHRcdFx0LmRhdGEoIFwidWktdGFicy1kZXN0cm95XCIsIHRydWUgKTtcblx0fSxcblxuXHRfc2V0T3B0aW9uRGlzYWJsZWQ6IGZ1bmN0aW9uKCBkaXNhYmxlZCApIHtcblx0XHR2YXIgY3VycmVudEl0ZW0sIGxpLCBpO1xuXG5cdFx0aWYgKCBBcnJheS5pc0FycmF5KCBkaXNhYmxlZCApICkge1xuXHRcdFx0aWYgKCAhZGlzYWJsZWQubGVuZ3RoICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9IGZhbHNlO1xuXHRcdFx0fSBlbHNlIGlmICggZGlzYWJsZWQubGVuZ3RoID09PSB0aGlzLmFuY2hvcnMubGVuZ3RoICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9IHRydWU7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gRGlzYWJsZSB0YWJzXG5cdFx0Zm9yICggaSA9IDA7ICggbGkgPSB0aGlzLnRhYnNbIGkgXSApOyBpKysgKSB7XG5cdFx0XHRjdXJyZW50SXRlbSA9ICQoIGxpICk7XG5cdFx0XHRpZiAoIGRpc2FibGVkID09PSB0cnVlIHx8ICQuaW5BcnJheSggaSwgZGlzYWJsZWQgKSAhPT0gLTEgKSB7XG5cdFx0XHRcdGN1cnJlbnRJdGVtLmF0dHIoIFwiYXJpYS1kaXNhYmxlZFwiLCBcInRydWVcIiApO1xuXHRcdFx0XHR0aGlzLl9hZGRDbGFzcyggY3VycmVudEl0ZW0sIG51bGwsIFwidWktc3RhdGUtZGlzYWJsZWRcIiApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Y3VycmVudEl0ZW0ucmVtb3ZlQXR0ciggXCJhcmlhLWRpc2FibGVkXCIgKTtcblx0XHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIGN1cnJlbnRJdGVtLCBudWxsLCBcInVpLXN0YXRlLWRpc2FibGVkXCIgKTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHR0aGlzLm9wdGlvbnMuZGlzYWJsZWQgPSBkaXNhYmxlZDtcblxuXHRcdHRoaXMuX3RvZ2dsZUNsYXNzKCB0aGlzLndpZGdldCgpLCB0aGlzLndpZGdldEZ1bGxOYW1lICsgXCItZGlzYWJsZWRcIiwgbnVsbCxcblx0XHRcdGRpc2FibGVkID09PSB0cnVlICk7XG5cdH0sXG5cblx0X3NldHVwRXZlbnRzOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIGV2ZW50cyA9IHt9O1xuXHRcdGlmICggZXZlbnQgKSB7XG5cdFx0XHQkLmVhY2goIGV2ZW50LnNwbGl0KCBcIiBcIiApLCBmdW5jdGlvbiggaW5kZXgsIGV2ZW50TmFtZSApIHtcblx0XHRcdFx0ZXZlbnRzWyBldmVudE5hbWUgXSA9IFwiX2V2ZW50SGFuZGxlclwiO1xuXHRcdFx0fSApO1xuXHRcdH1cblxuXHRcdHRoaXMuX29mZiggdGhpcy5hbmNob3JzLmFkZCggdGhpcy50YWJzICkuYWRkKCB0aGlzLnBhbmVscyApICk7XG5cblx0XHQvLyBBbHdheXMgcHJldmVudCB0aGUgZGVmYXVsdCBhY3Rpb24sIGV2ZW4gd2hlbiBkaXNhYmxlZFxuXHRcdHRoaXMuX29uKCB0cnVlLCB0aGlzLmFuY2hvcnMsIHtcblx0XHRcdGNsaWNrOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHRcdHRoaXMuX29uKCB0aGlzLmFuY2hvcnMsIGV2ZW50cyApO1xuXHRcdHRoaXMuX29uKCB0aGlzLnRhYnMsIHsga2V5ZG93bjogXCJfdGFiS2V5ZG93blwiIH0gKTtcblx0XHR0aGlzLl9vbiggdGhpcy5wYW5lbHMsIHsga2V5ZG93bjogXCJfcGFuZWxLZXlkb3duXCIgfSApO1xuXG5cdFx0dGhpcy5fZm9jdXNhYmxlKCB0aGlzLnRhYnMgKTtcblx0XHR0aGlzLl9ob3ZlcmFibGUoIHRoaXMudGFicyApO1xuXHR9LFxuXG5cdF9zZXR1cEhlaWdodFN0eWxlOiBmdW5jdGlvbiggaGVpZ2h0U3R5bGUgKSB7XG5cdFx0dmFyIG1heEhlaWdodCxcblx0XHRcdHBhcmVudCA9IHRoaXMuZWxlbWVudC5wYXJlbnQoKTtcblxuXHRcdGlmICggaGVpZ2h0U3R5bGUgPT09IFwiZmlsbFwiICkge1xuXHRcdFx0bWF4SGVpZ2h0ID0gcGFyZW50LmhlaWdodCgpO1xuXHRcdFx0bWF4SGVpZ2h0IC09IHRoaXMuZWxlbWVudC5vdXRlckhlaWdodCgpIC0gdGhpcy5lbGVtZW50LmhlaWdodCgpO1xuXG5cdFx0XHR0aGlzLmVsZW1lbnQuc2libGluZ3MoIFwiOnZpc2libGVcIiApLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR2YXIgZWxlbSA9ICQoIHRoaXMgKSxcblx0XHRcdFx0XHRwb3NpdGlvbiA9IGVsZW0uY3NzKCBcInBvc2l0aW9uXCIgKTtcblxuXHRcdFx0XHRpZiAoIHBvc2l0aW9uID09PSBcImFic29sdXRlXCIgfHwgcG9zaXRpb24gPT09IFwiZml4ZWRcIiApIHtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0bWF4SGVpZ2h0IC09IGVsZW0ub3V0ZXJIZWlnaHQoIHRydWUgKTtcblx0XHRcdH0gKTtcblxuXHRcdFx0dGhpcy5lbGVtZW50LmNoaWxkcmVuKCkubm90KCB0aGlzLnBhbmVscyApLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRtYXhIZWlnaHQgLT0gJCggdGhpcyApLm91dGVySGVpZ2h0KCB0cnVlICk7XG5cdFx0XHR9ICk7XG5cblx0XHRcdHRoaXMucGFuZWxzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHQkKCB0aGlzICkuaGVpZ2h0KCBNYXRoLm1heCggMCwgbWF4SGVpZ2h0IC1cblx0XHRcdFx0XHQkKCB0aGlzICkuaW5uZXJIZWlnaHQoKSArICQoIHRoaXMgKS5oZWlnaHQoKSApICk7XG5cdFx0XHR9IClcblx0XHRcdFx0LmNzcyggXCJvdmVyZmxvd1wiLCBcImF1dG9cIiApO1xuXHRcdH0gZWxzZSBpZiAoIGhlaWdodFN0eWxlID09PSBcImF1dG9cIiApIHtcblx0XHRcdG1heEhlaWdodCA9IDA7XG5cdFx0XHR0aGlzLnBhbmVscy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0bWF4SGVpZ2h0ID0gTWF0aC5tYXgoIG1heEhlaWdodCwgJCggdGhpcyApLmhlaWdodCggXCJcIiApLmhlaWdodCgpICk7XG5cdFx0XHR9ICkuaGVpZ2h0KCBtYXhIZWlnaHQgKTtcblx0XHR9XG5cdH0sXG5cblx0X2V2ZW50SGFuZGxlcjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciBvcHRpb25zID0gdGhpcy5vcHRpb25zLFxuXHRcdFx0YWN0aXZlID0gdGhpcy5hY3RpdmUsXG5cdFx0XHRhbmNob3IgPSAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksXG5cdFx0XHR0YWIgPSBhbmNob3IuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRjbGlja2VkSXNBY3RpdmUgPSB0YWJbIDAgXSA9PT0gYWN0aXZlWyAwIF0sXG5cdFx0XHRjb2xsYXBzaW5nID0gY2xpY2tlZElzQWN0aXZlICYmIG9wdGlvbnMuY29sbGFwc2libGUsXG5cdFx0XHR0b1Nob3cgPSBjb2xsYXBzaW5nID8gJCgpIDogdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRhYiApLFxuXHRcdFx0dG9IaWRlID0gIWFjdGl2ZS5sZW5ndGggPyAkKCkgOiB0aGlzLl9nZXRQYW5lbEZvclRhYiggYWN0aXZlICksXG5cdFx0XHRldmVudERhdGEgPSB7XG5cdFx0XHRcdG9sZFRhYjogYWN0aXZlLFxuXHRcdFx0XHRvbGRQYW5lbDogdG9IaWRlLFxuXHRcdFx0XHRuZXdUYWI6IGNvbGxhcHNpbmcgPyAkKCkgOiB0YWIsXG5cdFx0XHRcdG5ld1BhbmVsOiB0b1Nob3dcblx0XHRcdH07XG5cblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG5cdFx0aWYgKCB0YWIuaGFzQ2xhc3MoIFwidWktc3RhdGUtZGlzYWJsZWRcIiApIHx8XG5cblx0XHRcdFx0Ly8gdGFiIGlzIGFscmVhZHkgbG9hZGluZ1xuXHRcdFx0XHR0YWIuaGFzQ2xhc3MoIFwidWktdGFicy1sb2FkaW5nXCIgKSB8fFxuXG5cdFx0XHRcdC8vIGNhbid0IHN3aXRjaCBkdXJuaW5nIGFuIGFuaW1hdGlvblxuXHRcdFx0XHR0aGlzLnJ1bm5pbmcgfHxcblxuXHRcdFx0XHQvLyBjbGljayBvbiBhY3RpdmUgaGVhZGVyLCBidXQgbm90IGNvbGxhcHNpYmxlXG5cdFx0XHRcdCggY2xpY2tlZElzQWN0aXZlICYmICFvcHRpb25zLmNvbGxhcHNpYmxlICkgfHxcblxuXHRcdFx0XHQvLyBhbGxvdyBjYW5jZWxpbmcgYWN0aXZhdGlvblxuXHRcdFx0XHQoIHRoaXMuX3RyaWdnZXIoIFwiYmVmb3JlQWN0aXZhdGVcIiwgZXZlbnQsIGV2ZW50RGF0YSApID09PSBmYWxzZSApICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdG9wdGlvbnMuYWN0aXZlID0gY29sbGFwc2luZyA/IGZhbHNlIDogdGhpcy50YWJzLmluZGV4KCB0YWIgKTtcblxuXHRcdHRoaXMuYWN0aXZlID0gY2xpY2tlZElzQWN0aXZlID8gJCgpIDogdGFiO1xuXHRcdGlmICggdGhpcy54aHIgKSB7XG5cdFx0XHR0aGlzLnhoci5hYm9ydCgpO1xuXHRcdH1cblxuXHRcdGlmICggIXRvSGlkZS5sZW5ndGggJiYgIXRvU2hvdy5sZW5ndGggKSB7XG5cdFx0XHQkLmVycm9yKCBcImpRdWVyeSBVSSBUYWJzOiBNaXNtYXRjaGluZyBmcmFnbWVudCBpZGVudGlmaWVyLlwiICk7XG5cdFx0fVxuXG5cdFx0aWYgKCB0b1Nob3cubGVuZ3RoICkge1xuXHRcdFx0dGhpcy5sb2FkKCB0aGlzLnRhYnMuaW5kZXgoIHRhYiApLCBldmVudCApO1xuXHRcdH1cblx0XHR0aGlzLl90b2dnbGUoIGV2ZW50LCBldmVudERhdGEgKTtcblx0fSxcblxuXHQvLyBIYW5kbGVzIHNob3cvaGlkZSBmb3Igc2VsZWN0aW5nIHRhYnNcblx0X3RvZ2dsZTogZnVuY3Rpb24oIGV2ZW50LCBldmVudERhdGEgKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzLFxuXHRcdFx0dG9TaG93ID0gZXZlbnREYXRhLm5ld1BhbmVsLFxuXHRcdFx0dG9IaWRlID0gZXZlbnREYXRhLm9sZFBhbmVsO1xuXG5cdFx0dGhpcy5ydW5uaW5nID0gdHJ1ZTtcblxuXHRcdGZ1bmN0aW9uIGNvbXBsZXRlKCkge1xuXHRcdFx0dGhhdC5ydW5uaW5nID0gZmFsc2U7XG5cdFx0XHR0aGF0Ll90cmlnZ2VyKCBcImFjdGl2YXRlXCIsIGV2ZW50LCBldmVudERhdGEgKTtcblx0XHR9XG5cblx0XHRmdW5jdGlvbiBzaG93KCkge1xuXHRcdFx0dGhhdC5fYWRkQ2xhc3MoIGV2ZW50RGF0YS5uZXdUYWIuY2xvc2VzdCggXCJsaVwiICksIFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXG5cdFx0XHRpZiAoIHRvU2hvdy5sZW5ndGggJiYgdGhhdC5vcHRpb25zLnNob3cgKSB7XG5cdFx0XHRcdHRoYXQuX3Nob3coIHRvU2hvdywgdGhhdC5vcHRpb25zLnNob3csIGNvbXBsZXRlICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR0b1Nob3cuc2hvdygpO1xuXHRcdFx0XHRjb21wbGV0ZSgpO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdC8vIFN0YXJ0IG91dCBieSBoaWRpbmcsIHRoZW4gc2hvd2luZywgdGhlbiBjb21wbGV0aW5nXG5cdFx0aWYgKCB0b0hpZGUubGVuZ3RoICYmIHRoaXMub3B0aW9ucy5oaWRlICkge1xuXHRcdFx0dGhpcy5faGlkZSggdG9IaWRlLCB0aGlzLm9wdGlvbnMuaGlkZSwgZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHRoYXQuX3JlbW92ZUNsYXNzKCBldmVudERhdGEub2xkVGFiLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0XHRcdFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXHRcdFx0XHRzaG93KCk7XG5cdFx0XHR9ICk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCBldmVudERhdGEub2xkVGFiLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0XHRcInVpLXRhYnMtYWN0aXZlXCIsIFwidWktc3RhdGUtYWN0aXZlXCIgKTtcblx0XHRcdHRvSGlkZS5oaWRlKCk7XG5cdFx0XHRzaG93KCk7XG5cdFx0fVxuXG5cdFx0dG9IaWRlLmF0dHIoIFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIgKTtcblx0XHRldmVudERhdGEub2xkVGFiLmF0dHIoIHtcblx0XHRcdFwiYXJpYS1zZWxlY3RlZFwiOiBcImZhbHNlXCIsXG5cdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJmYWxzZVwiXG5cdFx0fSApO1xuXG5cdFx0Ly8gSWYgd2UncmUgc3dpdGNoaW5nIHRhYnMsIHJlbW92ZSB0aGUgb2xkIHRhYiBmcm9tIHRoZSB0YWIgb3JkZXIuXG5cdFx0Ly8gSWYgd2UncmUgb3BlbmluZyBmcm9tIGNvbGxhcHNlZCBzdGF0ZSwgcmVtb3ZlIHRoZSBwcmV2aW91cyB0YWIgZnJvbSB0aGUgdGFiIG9yZGVyLlxuXHRcdC8vIElmIHdlJ3JlIGNvbGxhcHNpbmcsIHRoZW4ga2VlcCB0aGUgY29sbGFwc2luZyB0YWIgaW4gdGhlIHRhYiBvcmRlci5cblx0XHRpZiAoIHRvU2hvdy5sZW5ndGggJiYgdG9IaWRlLmxlbmd0aCApIHtcblx0XHRcdGV2ZW50RGF0YS5vbGRUYWIuYXR0ciggXCJ0YWJJbmRleFwiLCAtMSApO1xuXHRcdH0gZWxzZSBpZiAoIHRvU2hvdy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLnRhYnMuZmlsdGVyKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0cmV0dXJuICQoIHRoaXMgKS5hdHRyKCBcInRhYkluZGV4XCIgKSA9PT0gMDtcblx0XHRcdH0gKVxuXHRcdFx0XHQuYXR0ciggXCJ0YWJJbmRleFwiLCAtMSApO1xuXHRcdH1cblxuXHRcdHRvU2hvdy5hdHRyKCBcImFyaWEtaGlkZGVuXCIsIFwiZmFsc2VcIiApO1xuXHRcdGV2ZW50RGF0YS5uZXdUYWIuYXR0cigge1xuXHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0dGFiSW5kZXg6IDBcblx0XHR9ICk7XG5cdH0sXG5cblx0X2FjdGl2YXRlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0dmFyIGFuY2hvcixcblx0XHRcdGFjdGl2ZSA9IHRoaXMuX2ZpbmRBY3RpdmUoIGluZGV4ICk7XG5cblx0XHQvLyBUcnlpbmcgdG8gYWN0aXZhdGUgdGhlIGFscmVhZHkgYWN0aXZlIHBhbmVsXG5cdFx0aWYgKCBhY3RpdmVbIDAgXSA9PT0gdGhpcy5hY3RpdmVbIDAgXSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBUcnlpbmcgdG8gY29sbGFwc2UsIHNpbXVsYXRlIGEgY2xpY2sgb24gdGhlIGN1cnJlbnQgYWN0aXZlIGhlYWRlclxuXHRcdGlmICggIWFjdGl2ZS5sZW5ndGggKSB7XG5cdFx0XHRhY3RpdmUgPSB0aGlzLmFjdGl2ZTtcblx0XHR9XG5cblx0XHRhbmNob3IgPSBhY3RpdmUuZmluZCggXCIudWktdGFicy1hbmNob3JcIiApWyAwIF07XG5cdFx0dGhpcy5fZXZlbnRIYW5kbGVyKCB7XG5cdFx0XHR0YXJnZXQ6IGFuY2hvcixcblx0XHRcdGN1cnJlbnRUYXJnZXQ6IGFuY2hvcixcblx0XHRcdHByZXZlbnREZWZhdWx0OiAkLm5vb3Bcblx0XHR9ICk7XG5cdH0sXG5cblx0X2ZpbmRBY3RpdmU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHRyZXR1cm4gaW5kZXggPT09IGZhbHNlID8gJCgpIDogdGhpcy50YWJzLmVxKCBpbmRleCApO1xuXHR9LFxuXG5cdF9nZXRJbmRleDogZnVuY3Rpb24oIGluZGV4ICkge1xuXG5cdFx0Ly8gbWV0YS1mdW5jdGlvbiB0byBnaXZlIHVzZXJzIG9wdGlvbiB0byBwcm92aWRlIGEgaHJlZiBzdHJpbmcgaW5zdGVhZCBvZiBhIG51bWVyaWNhbCBpbmRleC5cblx0XHRpZiAoIHR5cGVvZiBpbmRleCA9PT0gXCJzdHJpbmdcIiApIHtcblx0XHRcdGluZGV4ID0gdGhpcy5hbmNob3JzLmluZGV4KCB0aGlzLmFuY2hvcnMuZmlsdGVyKCBcIltocmVmJD0nXCIgK1xuXHRcdFx0XHQkLmVzY2FwZVNlbGVjdG9yKCBpbmRleCApICsgXCInXVwiICkgKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gaW5kZXg7XG5cdH0sXG5cblx0X2Rlc3Ryb3k6IGZ1bmN0aW9uKCkge1xuXHRcdGlmICggdGhpcy54aHIgKSB7XG5cdFx0XHR0aGlzLnhoci5hYm9ydCgpO1xuXHRcdH1cblxuXHRcdHRoaXMudGFibGlzdFxuXHRcdFx0LnJlbW92ZUF0dHIoIFwicm9sZVwiIClcblx0XHRcdC5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKTtcblxuXHRcdHRoaXMuYW5jaG9yc1xuXHRcdFx0LnJlbW92ZUF0dHIoIFwicm9sZSB0YWJJbmRleFwiIClcblx0XHRcdC5yZW1vdmVVbmlxdWVJZCgpO1xuXG5cdFx0dGhpcy50YWJzLmFkZCggdGhpcy5wYW5lbHMgKS5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdGlmICggJC5kYXRhKCB0aGlzLCBcInVpLXRhYnMtZGVzdHJveVwiICkgKSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5yZW1vdmUoKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5yZW1vdmVBdHRyKCBcInJvbGUgdGFiSW5kZXggXCIgK1xuXHRcdFx0XHRcdFwiYXJpYS1saXZlIGFyaWEtYnVzeSBhcmlhLXNlbGVjdGVkIGFyaWEtbGFiZWxsZWRieSBhcmlhLWhpZGRlbiBhcmlhLWV4cGFuZGVkXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cblx0XHR0aGlzLnRhYnMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHR2YXIgbGkgPSAkKCB0aGlzICksXG5cdFx0XHRcdHByZXYgPSBsaS5kYXRhKCBcInVpLXRhYnMtYXJpYS1jb250cm9sc1wiICk7XG5cdFx0XHRpZiAoIHByZXYgKSB7XG5cdFx0XHRcdGxpXG5cdFx0XHRcdFx0LmF0dHIoIFwiYXJpYS1jb250cm9sc1wiLCBwcmV2IClcblx0XHRcdFx0XHQucmVtb3ZlRGF0YSggXCJ1aS10YWJzLWFyaWEtY29udHJvbHNcIiApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0bGkucmVtb3ZlQXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cblx0XHR0aGlzLnBhbmVscy5zaG93KCk7XG5cblx0XHRpZiAoIHRoaXMub3B0aW9ucy5oZWlnaHRTdHlsZSAhPT0gXCJjb250ZW50XCIgKSB7XG5cdFx0XHR0aGlzLnBhbmVscy5jc3MoIFwiaGVpZ2h0XCIsIFwiXCIgKTtcblx0XHR9XG5cdH0sXG5cblx0ZW5hYmxlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0dmFyIGRpc2FibGVkID0gdGhpcy5vcHRpb25zLmRpc2FibGVkO1xuXHRcdGlmICggZGlzYWJsZWQgPT09IGZhbHNlICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdGlmICggaW5kZXggPT09IHVuZGVmaW5lZCApIHtcblx0XHRcdGRpc2FibGVkID0gZmFsc2U7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGluZGV4ID0gdGhpcy5fZ2V0SW5kZXgoIGluZGV4ICk7XG5cdFx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIGRpc2FibGVkICkgKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gJC5tYXAoIGRpc2FibGVkLCBmdW5jdGlvbiggbnVtICkge1xuXHRcdFx0XHRcdHJldHVybiBudW0gIT09IGluZGV4ID8gbnVtIDogbnVsbDtcblx0XHRcdFx0fSApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSAkLm1hcCggdGhpcy50YWJzLCBmdW5jdGlvbiggbGksIG51bSApIHtcblx0XHRcdFx0XHRyZXR1cm4gbnVtICE9PSBpbmRleCA/IG51bSA6IG51bGw7XG5cdFx0XHRcdH0gKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIGRpc2FibGVkICk7XG5cdH0sXG5cblx0ZGlzYWJsZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHZhciBkaXNhYmxlZCA9IHRoaXMub3B0aW9ucy5kaXNhYmxlZDtcblx0XHRpZiAoIGRpc2FibGVkID09PSB0cnVlICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdGlmICggaW5kZXggPT09IHVuZGVmaW5lZCApIHtcblx0XHRcdGRpc2FibGVkID0gdHJ1ZTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0aW5kZXggPSB0aGlzLl9nZXRJbmRleCggaW5kZXggKTtcblx0XHRcdGlmICggJC5pbkFycmF5KCBpbmRleCwgZGlzYWJsZWQgKSAhPT0gLTEgKSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGlmICggQXJyYXkuaXNBcnJheSggZGlzYWJsZWQgKSApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSAkLm1lcmdlKCBbIGluZGV4IF0sIGRpc2FibGVkICkuc29ydCgpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSBbIGluZGV4IF07XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCBkaXNhYmxlZCApO1xuXHR9LFxuXG5cdGxvYWQ6IGZ1bmN0aW9uKCBpbmRleCwgZXZlbnQgKSB7XG5cdFx0aW5kZXggPSB0aGlzLl9nZXRJbmRleCggaW5kZXggKTtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHR0YWIgPSB0aGlzLnRhYnMuZXEoIGluZGV4ICksXG5cdFx0XHRhbmNob3IgPSB0YWIuZmluZCggXCIudWktdGFicy1hbmNob3JcIiApLFxuXHRcdFx0cGFuZWwgPSB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGFiICksXG5cdFx0XHRldmVudERhdGEgPSB7XG5cdFx0XHRcdHRhYjogdGFiLFxuXHRcdFx0XHRwYW5lbDogcGFuZWxcblx0XHRcdH0sXG5cdFx0XHRjb21wbGV0ZSA9IGZ1bmN0aW9uKCBqcVhIUiwgc3RhdHVzICkge1xuXHRcdFx0XHRpZiAoIHN0YXR1cyA9PT0gXCJhYm9ydFwiICkge1xuXHRcdFx0XHRcdHRoYXQucGFuZWxzLnN0b3AoIGZhbHNlLCB0cnVlICk7XG5cdFx0XHRcdH1cblxuXHRcdFx0XHR0aGF0Ll9yZW1vdmVDbGFzcyggdGFiLCBcInVpLXRhYnMtbG9hZGluZ1wiICk7XG5cdFx0XHRcdHBhbmVsLnJlbW92ZUF0dHIoIFwiYXJpYS1idXN5XCIgKTtcblxuXHRcdFx0XHRpZiAoIGpxWEhSID09PSB0aGF0LnhociApIHtcblx0XHRcdFx0XHRkZWxldGUgdGhhdC54aHI7XG5cdFx0XHRcdH1cblx0XHRcdH07XG5cblx0XHQvLyBOb3QgcmVtb3RlXG5cdFx0aWYgKCB0aGlzLl9pc0xvY2FsKCBhbmNob3JbIDAgXSApICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdHRoaXMueGhyID0gJC5hamF4KCB0aGlzLl9hamF4U2V0dGluZ3MoIGFuY2hvciwgZXZlbnQsIGV2ZW50RGF0YSApICk7XG5cblx0XHQvLyBTdXBwb3J0OiBqUXVlcnkgPDEuOFxuXHRcdC8vIGpRdWVyeSA8MS44IHJldHVybnMgZmFsc2UgaWYgdGhlIHJlcXVlc3QgaXMgY2FuY2VsZWQgaW4gYmVmb3JlU2VuZCxcblx0XHQvLyBidXQgYXMgb2YgMS44LCAkLmFqYXgoKSBhbHdheXMgcmV0dXJucyBhIGpxWEhSIG9iamVjdC5cblx0XHRpZiAoIHRoaXMueGhyICYmIHRoaXMueGhyLnN0YXR1c1RleHQgIT09IFwiY2FuY2VsZWRcIiApIHtcblx0XHRcdHRoaXMuX2FkZENsYXNzKCB0YWIsIFwidWktdGFicy1sb2FkaW5nXCIgKTtcblx0XHRcdHBhbmVsLmF0dHIoIFwiYXJpYS1idXN5XCIsIFwidHJ1ZVwiICk7XG5cblx0XHRcdHRoaXMueGhyXG5cdFx0XHRcdC5kb25lKCBmdW5jdGlvbiggcmVzcG9uc2UsIHN0YXR1cywganFYSFIgKSB7XG5cblx0XHRcdFx0XHQvLyBzdXBwb3J0OiBqUXVlcnkgPDEuOFxuXHRcdFx0XHRcdC8vIGh0dHA6Ly9idWdzLmpxdWVyeS5jb20vdGlja2V0LzExNzc4XG5cdFx0XHRcdFx0c2V0VGltZW91dCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdFx0XHRwYW5lbC5odG1sKCByZXNwb25zZSApO1xuXHRcdFx0XHRcdFx0dGhhdC5fdHJpZ2dlciggXCJsb2FkXCIsIGV2ZW50LCBldmVudERhdGEgKTtcblxuXHRcdFx0XHRcdFx0Y29tcGxldGUoIGpxWEhSLCBzdGF0dXMgKTtcblx0XHRcdFx0XHR9LCAxICk7XG5cdFx0XHRcdH0gKVxuXHRcdFx0XHQuZmFpbCggZnVuY3Rpb24oIGpxWEhSLCBzdGF0dXMgKSB7XG5cblx0XHRcdFx0XHQvLyBzdXBwb3J0OiBqUXVlcnkgPDEuOFxuXHRcdFx0XHRcdC8vIGh0dHA6Ly9idWdzLmpxdWVyeS5jb20vdGlja2V0LzExNzc4XG5cdFx0XHRcdFx0c2V0VGltZW91dCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdFx0XHRjb21wbGV0ZSgganFYSFIsIHN0YXR1cyApO1xuXHRcdFx0XHRcdH0sIDEgKTtcblx0XHRcdFx0fSApO1xuXHRcdH1cblx0fSxcblxuXHRfYWpheFNldHRpbmdzOiBmdW5jdGlvbiggYW5jaG9yLCBldmVudCwgZXZlbnREYXRhICkge1xuXHRcdHZhciB0aGF0ID0gdGhpcztcblx0XHRyZXR1cm4ge1xuXG5cdFx0XHQvLyBTdXBwb3J0OiBJRSA8MTEgb25seVxuXHRcdFx0Ly8gU3RyaXAgYW55IGhhc2ggdGhhdCBleGlzdHMgdG8gcHJldmVudCBlcnJvcnMgd2l0aCB0aGUgQWpheCByZXF1ZXN0XG5cdFx0XHR1cmw6IGFuY2hvci5hdHRyKCBcImhyZWZcIiApLnJlcGxhY2UoIC8jLiokLywgXCJcIiApLFxuXHRcdFx0YmVmb3JlU2VuZDogZnVuY3Rpb24oIGpxWEhSLCBzZXR0aW5ncyApIHtcblx0XHRcdFx0cmV0dXJuIHRoYXQuX3RyaWdnZXIoIFwiYmVmb3JlTG9hZFwiLCBldmVudCxcblx0XHRcdFx0XHQkLmV4dGVuZCggeyBqcVhIUjoganFYSFIsIGFqYXhTZXR0aW5nczogc2V0dGluZ3MgfSwgZXZlbnREYXRhICkgKTtcblx0XHRcdH1cblx0XHR9O1xuXHR9LFxuXG5cdF9nZXRQYW5lbEZvclRhYjogZnVuY3Rpb24oIHRhYiApIHtcblx0XHR2YXIgaWQgPSAkKCB0YWIgKS5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApO1xuXHRcdHJldHVybiB0aGlzLmVsZW1lbnQuZmluZCggdGhpcy5fc2FuaXRpemVTZWxlY3RvciggXCIjXCIgKyBpZCApICk7XG5cdH1cbn0gKTtcblxuLy8gREVQUkVDQVRFRFxuLy8gVE9ETzogU3dpdGNoIHJldHVybiBiYWNrIHRvIHdpZGdldCBkZWNsYXJhdGlvbiBhdCB0b3Agb2YgZmlsZSB3aGVuIHRoaXMgaXMgcmVtb3ZlZFxuaWYgKCAkLnVpQmFja0NvbXBhdCAhPT0gZmFsc2UgKSB7XG5cblx0Ly8gQmFja2NvbXBhdCBmb3IgdWktdGFiIGNsYXNzIChub3cgdWktdGFicy10YWIpXG5cdCQud2lkZ2V0KCBcInVpLnRhYnNcIiwgJC51aS50YWJzLCB7XG5cdFx0X3Byb2Nlc3NUYWJzOiBmdW5jdGlvbigpIHtcblx0XHRcdHRoaXMuX3N1cGVyQXBwbHkoIGFyZ3VtZW50cyApO1xuXHRcdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMudGFicywgXCJ1aS10YWJcIiApO1xuXHRcdH1cblx0fSApO1xufVxuXG5yZXR1cm4gJC51aS50YWJzO1xuXG59ICk7XG4iLCIvKiEgbnBtLmltL29iamVjdC1maXQtaW1hZ2VzIDMuMi40ICovXG4ndXNlIHN0cmljdCc7XG5cbnZhciBPRkkgPSAnYmZyZWQtaXQ6b2JqZWN0LWZpdC1pbWFnZXMnO1xudmFyIHByb3BSZWdleCA9IC8ob2JqZWN0LWZpdHxvYmplY3QtcG9zaXRpb24pXFxzKjpcXHMqKFstLlxcd1xccyVdKykvZztcbnZhciB0ZXN0SW1nID0gdHlwZW9mIEltYWdlID09PSAndW5kZWZpbmVkJyA/IHtzdHlsZTogeydvYmplY3QtcG9zaXRpb24nOiAxfX0gOiBuZXcgSW1hZ2UoKTtcbnZhciBzdXBwb3J0c09iamVjdEZpdCA9ICdvYmplY3QtZml0JyBpbiB0ZXN0SW1nLnN0eWxlO1xudmFyIHN1cHBvcnRzT2JqZWN0UG9zaXRpb24gPSAnb2JqZWN0LXBvc2l0aW9uJyBpbiB0ZXN0SW1nLnN0eWxlO1xudmFyIHN1cHBvcnRzT0ZJID0gJ2JhY2tncm91bmQtc2l6ZScgaW4gdGVzdEltZy5zdHlsZTtcbnZhciBzdXBwb3J0c0N1cnJlbnRTcmMgPSB0eXBlb2YgdGVzdEltZy5jdXJyZW50U3JjID09PSAnc3RyaW5nJztcbnZhciBuYXRpdmVHZXRBdHRyaWJ1dGUgPSB0ZXN0SW1nLmdldEF0dHJpYnV0ZTtcbnZhciBuYXRpdmVTZXRBdHRyaWJ1dGUgPSB0ZXN0SW1nLnNldEF0dHJpYnV0ZTtcbnZhciBhdXRvTW9kZUVuYWJsZWQgPSBmYWxzZTtcblxuZnVuY3Rpb24gY3JlYXRlUGxhY2Vob2xkZXIodywgaCkge1xuXHRyZXR1cm4gKFwiZGF0YTppbWFnZS9zdmcreG1sLCUzQ3N2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSdcIiArIHcgKyBcIicgaGVpZ2h0PSdcIiArIGggKyBcIiclM0UlM0Mvc3ZnJTNFXCIpO1xufVxuXG5mdW5jdGlvbiBwb2x5ZmlsbEN1cnJlbnRTcmMoZWwpIHtcblx0aWYgKGVsLnNyY3NldCAmJiAhc3VwcG9ydHNDdXJyZW50U3JjICYmIHdpbmRvdy5waWN0dXJlZmlsbCkge1xuXHRcdHZhciBwZiA9IHdpbmRvdy5waWN0dXJlZmlsbC5fO1xuXHRcdC8vIHBhcnNlIHNyY3NldCB3aXRoIHBpY3R1cmVmaWxsIHdoZXJlIGN1cnJlbnRTcmMgaXNuJ3QgYXZhaWxhYmxlXG5cdFx0aWYgKCFlbFtwZi5uc10gfHwgIWVsW3BmLm5zXS5ldmFsZWQpIHtcblx0XHRcdC8vIGZvcmNlIHN5bmNocm9ub3VzIHNyY3NldCBwYXJzaW5nXG5cdFx0XHRwZi5maWxsSW1nKGVsLCB7cmVzZWxlY3Q6IHRydWV9KTtcblx0XHR9XG5cblx0XHRpZiAoIWVsW3BmLm5zXS5jdXJTcmMpIHtcblx0XHRcdC8vIGZvcmNlIHBpY3R1cmVmaWxsIHRvIHBhcnNlIHNyY3NldFxuXHRcdFx0ZWxbcGYubnNdLnN1cHBvcnRlZCA9IGZhbHNlO1xuXHRcdFx0cGYuZmlsbEltZyhlbCwge3Jlc2VsZWN0OiB0cnVlfSk7XG5cdFx0fVxuXG5cdFx0Ly8gcmV0cmlldmUgcGFyc2VkIGN1cnJlbnRTcmMsIGlmIGFueVxuXHRcdGVsLmN1cnJlbnRTcmMgPSBlbFtwZi5uc10uY3VyU3JjIHx8IGVsLnNyYztcblx0fVxufVxuXG5mdW5jdGlvbiBnZXRTdHlsZShlbCkge1xuXHR2YXIgc3R5bGUgPSBnZXRDb21wdXRlZFN0eWxlKGVsKS5mb250RmFtaWx5O1xuXHR2YXIgcGFyc2VkO1xuXHR2YXIgcHJvcHMgPSB7fTtcblx0d2hpbGUgKChwYXJzZWQgPSBwcm9wUmVnZXguZXhlYyhzdHlsZSkpICE9PSBudWxsKSB7XG5cdFx0cHJvcHNbcGFyc2VkWzFdXSA9IHBhcnNlZFsyXTtcblx0fVxuXHRyZXR1cm4gcHJvcHM7XG59XG5cbmZ1bmN0aW9uIHNldFBsYWNlaG9sZGVyKGltZywgd2lkdGgsIGhlaWdodCkge1xuXHQvLyBEZWZhdWx0OiBmaWxsIHdpZHRoLCBubyBoZWlnaHRcblx0dmFyIHBsYWNlaG9sZGVyID0gY3JlYXRlUGxhY2Vob2xkZXIod2lkdGggfHwgMSwgaGVpZ2h0IHx8IDApO1xuXG5cdC8vIE9ubHkgc2V0IHBsYWNlaG9sZGVyIGlmIGl0J3MgZGlmZmVyZW50XG5cdGlmIChuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChpbWcsICdzcmMnKSAhPT0gcGxhY2Vob2xkZXIpIHtcblx0XHRuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChpbWcsICdzcmMnLCBwbGFjZWhvbGRlcik7XG5cdH1cbn1cblxuZnVuY3Rpb24gb25JbWFnZVJlYWR5KGltZywgY2FsbGJhY2spIHtcblx0Ly8gbmF0dXJhbFdpZHRoIGlzIG9ubHkgYXZhaWxhYmxlIHdoZW4gdGhlIGltYWdlIGhlYWRlcnMgYXJlIGxvYWRlZCxcblx0Ly8gdGhpcyBsb29wIHdpbGwgcG9sbCBpdCBldmVyeSAxMDBtcy5cblx0aWYgKGltZy5uYXR1cmFsV2lkdGgpIHtcblx0XHRjYWxsYmFjayhpbWcpO1xuXHR9IGVsc2Uge1xuXHRcdHNldFRpbWVvdXQob25JbWFnZVJlYWR5LCAxMDAsIGltZywgY2FsbGJhY2spO1xuXHR9XG59XG5cbmZ1bmN0aW9uIGZpeE9uZShlbCkge1xuXHR2YXIgc3R5bGUgPSBnZXRTdHlsZShlbCk7XG5cdHZhciBvZmkgPSBlbFtPRkldO1xuXHRzdHlsZVsnb2JqZWN0LWZpdCddID0gc3R5bGVbJ29iamVjdC1maXQnXSB8fCAnZmlsbCc7IC8vIGRlZmF1bHQgdmFsdWVcblxuXHQvLyBBdm9pZCBydW5uaW5nIHdoZXJlIHVubmVjZXNzYXJ5LCB1bmxlc3MgT0ZJIGhhZCBhbHJlYWR5IGRvbmUgaXRzIGRlZWRcblx0aWYgKCFvZmkuaW1nKSB7XG5cdFx0Ly8gZmlsbCBpcyB0aGUgZGVmYXVsdCBiZWhhdmlvciBzbyBubyBhY3Rpb24gaXMgbmVjZXNzYXJ5XG5cdFx0aWYgKHN0eWxlWydvYmplY3QtZml0J10gPT09ICdmaWxsJykge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIFdoZXJlIG9iamVjdC1maXQgaXMgc3VwcG9ydGVkIGFuZCBvYmplY3QtcG9zaXRpb24gaXNuJ3QgKFNhZmFyaSA8IDEwKVxuXHRcdGlmIChcblx0XHRcdCFvZmkuc2tpcFRlc3QgJiYgLy8gdW5sZXNzIHVzZXIgd2FudHMgdG8gYXBwbHkgcmVnYXJkbGVzcyBvZiBicm93c2VyIHN1cHBvcnRcblx0XHRcdHN1cHBvcnRzT2JqZWN0Rml0ICYmIC8vIGlmIGJyb3dzZXIgYWxyZWFkeSBzdXBwb3J0cyBvYmplY3QtZml0XG5cdFx0XHQhc3R5bGVbJ29iamVjdC1wb3NpdGlvbiddIC8vIHVubGVzcyBvYmplY3QtcG9zaXRpb24gaXMgdXNlZFxuXHRcdCkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0fVxuXG5cdC8vIGtlZXAgYSBjbG9uZSBpbiBtZW1vcnkgd2hpbGUgcmVzZXR0aW5nIHRoZSBvcmlnaW5hbCB0byBhIGJsYW5rXG5cdGlmICghb2ZpLmltZykge1xuXHRcdG9maS5pbWcgPSBuZXcgSW1hZ2UoZWwud2lkdGgsIGVsLmhlaWdodCk7XG5cdFx0b2ZpLmltZy5zcmNzZXQgPSBuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNzZXRcIikgfHwgZWwuc3Jjc2V0O1xuXHRcdG9maS5pbWcuc3JjID0gbmF0aXZlR2V0QXR0cmlidXRlLmNhbGwoZWwsIFwiZGF0YS1vZmktc3JjXCIpIHx8IGVsLnNyYztcblxuXHRcdC8vIHByZXNlcnZlIGZvciBhbnkgZnV0dXJlIGNsb25lTm9kZSBjYWxsc1xuXHRcdC8vIGh0dHBzOi8vZ2l0aHViLmNvbS9iZnJlZC1pdC9vYmplY3QtZml0LWltYWdlcy9pc3N1ZXMvNTNcblx0XHRuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNcIiwgZWwuc3JjKTtcblx0XHRpZiAoZWwuc3Jjc2V0KSB7XG5cdFx0XHRuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNzZXRcIiwgZWwuc3Jjc2V0KTtcblx0XHR9XG5cblx0XHRzZXRQbGFjZWhvbGRlcihlbCwgZWwubmF0dXJhbFdpZHRoIHx8IGVsLndpZHRoLCBlbC5uYXR1cmFsSGVpZ2h0IHx8IGVsLmhlaWdodCk7XG5cblx0XHQvLyByZW1vdmUgc3Jjc2V0IGJlY2F1c2UgaXQgb3ZlcnJpZGVzIHNyY1xuXHRcdGlmIChlbC5zcmNzZXQpIHtcblx0XHRcdGVsLnNyY3NldCA9ICcnO1xuXHRcdH1cblx0XHR0cnkge1xuXHRcdFx0a2VlcFNyY1VzYWJsZShlbCk7XG5cdFx0fSBjYXRjaCAoZXJyKSB7XG5cdFx0XHRpZiAod2luZG93LmNvbnNvbGUpIHtcblx0XHRcdFx0Y29uc29sZS53YXJuKCdodHRwczovL2JpdC5seS9vZmktb2xkLWJyb3dzZXInKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblxuXHRwb2x5ZmlsbEN1cnJlbnRTcmMob2ZpLmltZyk7XG5cblx0ZWwuc3R5bGUuYmFja2dyb3VuZEltYWdlID0gXCJ1cmwoXFxcIlwiICsgKChvZmkuaW1nLmN1cnJlbnRTcmMgfHwgb2ZpLmltZy5zcmMpLnJlcGxhY2UoL1wiL2csICdcXFxcXCInKSkgKyBcIlxcXCIpXCI7XG5cdGVsLnN0eWxlLmJhY2tncm91bmRQb3NpdGlvbiA9IHN0eWxlWydvYmplY3QtcG9zaXRpb24nXSB8fCAnY2VudGVyJztcblx0ZWwuc3R5bGUuYmFja2dyb3VuZFJlcGVhdCA9ICduby1yZXBlYXQnO1xuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kT3JpZ2luID0gJ2NvbnRlbnQtYm94JztcblxuXHRpZiAoL3NjYWxlLWRvd24vLnRlc3Qoc3R5bGVbJ29iamVjdC1maXQnXSkpIHtcblx0XHRvbkltYWdlUmVhZHkob2ZpLmltZywgZnVuY3Rpb24gKCkge1xuXHRcdFx0aWYgKG9maS5pbWcubmF0dXJhbFdpZHRoID4gZWwud2lkdGggfHwgb2ZpLmltZy5uYXR1cmFsSGVpZ2h0ID4gZWwuaGVpZ2h0KSB7XG5cdFx0XHRcdGVsLnN0eWxlLmJhY2tncm91bmRTaXplID0gJ2NvbnRhaW4nO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZWwuc3R5bGUuYmFja2dyb3VuZFNpemUgPSAnYXV0byc7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH0gZWxzZSB7XG5cdFx0ZWwuc3R5bGUuYmFja2dyb3VuZFNpemUgPSBzdHlsZVsnb2JqZWN0LWZpdCddLnJlcGxhY2UoJ25vbmUnLCAnYXV0bycpLnJlcGxhY2UoJ2ZpbGwnLCAnMTAwJSAxMDAlJyk7XG5cdH1cblxuXHRvbkltYWdlUmVhZHkob2ZpLmltZywgZnVuY3Rpb24gKGltZykge1xuXHRcdHNldFBsYWNlaG9sZGVyKGVsLCBpbWcubmF0dXJhbFdpZHRoLCBpbWcubmF0dXJhbEhlaWdodCk7XG5cdH0pO1xufVxuXG5mdW5jdGlvbiBrZWVwU3JjVXNhYmxlKGVsKSB7XG5cdHZhciBkZXNjcmlwdG9ycyA9IHtcblx0XHRnZXQ6IGZ1bmN0aW9uIGdldChwcm9wKSB7XG5cdFx0XHRyZXR1cm4gZWxbT0ZJXS5pbWdbcHJvcCA/IHByb3AgOiAnc3JjJ107XG5cdFx0fSxcblx0XHRzZXQ6IGZ1bmN0aW9uIHNldCh2YWx1ZSwgcHJvcCkge1xuXHRcdFx0ZWxbT0ZJXS5pbWdbcHJvcCA/IHByb3AgOiAnc3JjJ10gPSB2YWx1ZTtcblx0XHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGVsLCAoXCJkYXRhLW9maS1cIiArIHByb3ApLCB2YWx1ZSk7IC8vIHByZXNlcnZlIGZvciBhbnkgZnV0dXJlIGNsb25lTm9kZVxuXHRcdFx0Zml4T25lKGVsKTtcblx0XHRcdHJldHVybiB2YWx1ZTtcblx0XHR9XG5cdH07XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShlbCwgJ3NyYycsIGRlc2NyaXB0b3JzKTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGVsLCAnY3VycmVudFNyYycsIHtcblx0XHRnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGRlc2NyaXB0b3JzLmdldCgnY3VycmVudFNyYycpOyB9XG5cdH0pO1xuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZWwsICdzcmNzZXQnLCB7XG5cdFx0Z2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBkZXNjcmlwdG9ycy5nZXQoJ3NyY3NldCcpOyB9LFxuXHRcdHNldDogZnVuY3Rpb24gKHNzKSB7IHJldHVybiBkZXNjcmlwdG9ycy5zZXQoc3MsICdzcmNzZXQnKTsgfVxuXHR9KTtcbn1cblxuZnVuY3Rpb24gaGlqYWNrQXR0cmlidXRlcygpIHtcblx0ZnVuY3Rpb24gZ2V0T2ZpSW1hZ2VNYXliZShlbCwgbmFtZSkge1xuXHRcdHJldHVybiBlbFtPRkldICYmIGVsW09GSV0uaW1nICYmIChuYW1lID09PSAnc3JjJyB8fCBuYW1lID09PSAnc3Jjc2V0JykgPyBlbFtPRkldLmltZyA6IGVsO1xuXHR9XG5cdGlmICghc3VwcG9ydHNPYmplY3RQb3NpdGlvbikge1xuXHRcdEhUTUxJbWFnZUVsZW1lbnQucHJvdG90eXBlLmdldEF0dHJpYnV0ZSA9IGZ1bmN0aW9uIChuYW1lKSB7XG5cdFx0XHRyZXR1cm4gbmF0aXZlR2V0QXR0cmlidXRlLmNhbGwoZ2V0T2ZpSW1hZ2VNYXliZSh0aGlzLCBuYW1lKSwgbmFtZSk7XG5cdFx0fTtcblxuXHRcdEhUTUxJbWFnZUVsZW1lbnQucHJvdG90eXBlLnNldEF0dHJpYnV0ZSA9IGZ1bmN0aW9uIChuYW1lLCB2YWx1ZSkge1xuXHRcdFx0cmV0dXJuIG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGdldE9maUltYWdlTWF5YmUodGhpcywgbmFtZSksIG5hbWUsIFN0cmluZyh2YWx1ZSkpO1xuXHRcdH07XG5cdH1cbn1cblxuZnVuY3Rpb24gZml4KGltZ3MsIG9wdHMpIHtcblx0dmFyIHN0YXJ0QXV0b01vZGUgPSAhYXV0b01vZGVFbmFibGVkICYmICFpbWdzO1xuXHRvcHRzID0gb3B0cyB8fCB7fTtcblx0aW1ncyA9IGltZ3MgfHwgJ2ltZyc7XG5cblx0aWYgKChzdXBwb3J0c09iamVjdFBvc2l0aW9uICYmICFvcHRzLnNraXBUZXN0KSB8fCAhc3VwcG9ydHNPRkkpIHtcblx0XHRyZXR1cm4gZmFsc2U7XG5cdH1cblxuXHQvLyB1c2UgaW1ncyBhcyBhIHNlbGVjdG9yIG9yIGp1c3Qgc2VsZWN0IGFsbCBpbWFnZXNcblx0aWYgKGltZ3MgPT09ICdpbWcnKSB7XG5cdFx0aW1ncyA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKCdpbWcnKTtcblx0fSBlbHNlIGlmICh0eXBlb2YgaW1ncyA9PT0gJ3N0cmluZycpIHtcblx0XHRpbWdzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChpbWdzKTtcblx0fSBlbHNlIGlmICghKCdsZW5ndGgnIGluIGltZ3MpKSB7XG5cdFx0aW1ncyA9IFtpbWdzXTtcblx0fVxuXG5cdC8vIGFwcGx5IGZpeCB0byBhbGxcblx0Zm9yICh2YXIgaSA9IDA7IGkgPCBpbWdzLmxlbmd0aDsgaSsrKSB7XG5cdFx0aW1nc1tpXVtPRkldID0gaW1nc1tpXVtPRkldIHx8IHtcblx0XHRcdHNraXBUZXN0OiBvcHRzLnNraXBUZXN0XG5cdFx0fTtcblx0XHRmaXhPbmUoaW1nc1tpXSk7XG5cdH1cblxuXHRpZiAoc3RhcnRBdXRvTW9kZSkge1xuXHRcdGRvY3VtZW50LmJvZHkuYWRkRXZlbnRMaXN0ZW5lcignbG9hZCcsIGZ1bmN0aW9uIChlKSB7XG5cdFx0XHRpZiAoZS50YXJnZXQudGFnTmFtZSA9PT0gJ0lNRycpIHtcblx0XHRcdFx0Zml4KGUudGFyZ2V0LCB7XG5cdFx0XHRcdFx0c2tpcFRlc3Q6IG9wdHMuc2tpcFRlc3Rcblx0XHRcdFx0fSk7XG5cdFx0XHR9XG5cdFx0fSwgdHJ1ZSk7XG5cdFx0YXV0b01vZGVFbmFibGVkID0gdHJ1ZTtcblx0XHRpbWdzID0gJ2ltZyc7IC8vIHJlc2V0IHRvIGEgZ2VuZXJpYyBzZWxlY3RvciBmb3Igd2F0Y2hNUVxuXHR9XG5cblx0Ly8gaWYgcmVxdWVzdGVkLCB3YXRjaCBtZWRpYSBxdWVyaWVzIGZvciBvYmplY3QtZml0IGNoYW5nZVxuXHRpZiAob3B0cy53YXRjaE1RKSB7XG5cdFx0d2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIGZpeC5iaW5kKG51bGwsIGltZ3MsIHtcblx0XHRcdHNraXBUZXN0OiBvcHRzLnNraXBUZXN0XG5cdFx0fSkpO1xuXHR9XG59XG5cbmZpeC5zdXBwb3J0c09iamVjdEZpdCA9IHN1cHBvcnRzT2JqZWN0Rml0O1xuZml4LnN1cHBvcnRzT2JqZWN0UG9zaXRpb24gPSBzdXBwb3J0c09iamVjdFBvc2l0aW9uO1xuXG5oaWphY2tBdHRyaWJ1dGVzKCk7XG5cbm1vZHVsZS5leHBvcnRzID0gZml4O1xuIiwiLypcbiAgICAgXyBfICAgICAgXyAgICAgICBfXG4gX19ffCAoXykgX19ffCB8IF9fICAoXylfX19cbi8gX198IHwgfC8gX198IHwvIC8gIHwgLyBfX3xcblxcX18gXFwgfCB8IChfX3wgICA8IF8gfCBcXF9fIFxcXG58X19fL198X3xcXF9fX3xffFxcXyhfKS8gfF9fXy9cbiAgICAgICAgICAgICAgICAgICB8X18vXG5cbiBWZXJzaW9uOiAxLjguMVxuICBBdXRob3I6IEtlbiBXaGVlbGVyXG4gV2Vic2l0ZTogaHR0cDovL2tlbndoZWVsZXIuZ2l0aHViLmlvXG4gICAgRG9jczogaHR0cDovL2tlbndoZWVsZXIuZ2l0aHViLmlvL3NsaWNrXG4gICAgUmVwbzogaHR0cDovL2dpdGh1Yi5jb20va2Vud2hlZWxlci9zbGlja1xuICBJc3N1ZXM6IGh0dHA6Ly9naXRodWIuY29tL2tlbndoZWVsZXIvc2xpY2svaXNzdWVzXG5cbiAqL1xuLyogZ2xvYmFsIHdpbmRvdywgZG9jdW1lbnQsIGRlZmluZSwgalF1ZXJ5LCBzZXRJbnRlcnZhbCwgY2xlYXJJbnRlcnZhbCAqL1xuOyhmdW5jdGlvbihmYWN0b3J5KSB7XG4gICAgJ3VzZSBzdHJpY3QnO1xuICAgIGlmICh0eXBlb2YgZGVmaW5lID09PSAnZnVuY3Rpb24nICYmIGRlZmluZS5hbWQpIHtcbiAgICAgICAgZGVmaW5lKFsnanF1ZXJ5J10sIGZhY3RvcnkpO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIGV4cG9ydHMgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIG1vZHVsZS5leHBvcnRzID0gZmFjdG9yeShyZXF1aXJlKCdqcXVlcnknKSk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgZmFjdG9yeShqUXVlcnkpO1xuICAgIH1cblxufShmdW5jdGlvbigkKSB7XG4gICAgJ3VzZSBzdHJpY3QnO1xuICAgIHZhciBTbGljayA9IHdpbmRvdy5TbGljayB8fCB7fTtcblxuICAgIFNsaWNrID0gKGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBpbnN0YW5jZVVpZCA9IDA7XG5cbiAgICAgICAgZnVuY3Rpb24gU2xpY2soZWxlbWVudCwgc2V0dGluZ3MpIHtcblxuICAgICAgICAgICAgdmFyIF8gPSB0aGlzLCBkYXRhU2V0dGluZ3M7XG5cbiAgICAgICAgICAgIF8uZGVmYXVsdHMgPSB7XG4gICAgICAgICAgICAgICAgYWNjZXNzaWJpbGl0eTogdHJ1ZSxcbiAgICAgICAgICAgICAgICBhZGFwdGl2ZUhlaWdodDogZmFsc2UsXG4gICAgICAgICAgICAgICAgYXBwZW5kQXJyb3dzOiAkKGVsZW1lbnQpLFxuICAgICAgICAgICAgICAgIGFwcGVuZERvdHM6ICQoZWxlbWVudCksXG4gICAgICAgICAgICAgICAgYXJyb3dzOiB0cnVlLFxuICAgICAgICAgICAgICAgIGFzTmF2Rm9yOiBudWxsLFxuICAgICAgICAgICAgICAgIHByZXZBcnJvdzogJzxidXR0b24gY2xhc3M9XCJzbGljay1wcmV2XCIgYXJpYS1sYWJlbD1cIlByZXZpb3VzXCIgdHlwZT1cImJ1dHRvblwiPlByZXZpb3VzPC9idXR0b24+JyxcbiAgICAgICAgICAgICAgICBuZXh0QXJyb3c6ICc8YnV0dG9uIGNsYXNzPVwic2xpY2stbmV4dFwiIGFyaWEtbGFiZWw9XCJOZXh0XCIgdHlwZT1cImJ1dHRvblwiPk5leHQ8L2J1dHRvbj4nLFxuICAgICAgICAgICAgICAgIGF1dG9wbGF5OiBmYWxzZSxcbiAgICAgICAgICAgICAgICBhdXRvcGxheVNwZWVkOiAzMDAwLFxuICAgICAgICAgICAgICAgIGNlbnRlck1vZGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGNlbnRlclBhZGRpbmc6ICc1MHB4JyxcbiAgICAgICAgICAgICAgICBjc3NFYXNlOiAnZWFzZScsXG4gICAgICAgICAgICAgICAgY3VzdG9tUGFnaW5nOiBmdW5jdGlvbihzbGlkZXIsIGkpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuICQoJzxidXR0b24gdHlwZT1cImJ1dHRvblwiIC8+JykudGV4dChpICsgMSk7XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBkb3RzOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBkb3RzQ2xhc3M6ICdzbGljay1kb3RzJyxcbiAgICAgICAgICAgICAgICBkcmFnZ2FibGU6IHRydWUsXG4gICAgICAgICAgICAgICAgZWFzaW5nOiAnbGluZWFyJyxcbiAgICAgICAgICAgICAgICBlZGdlRnJpY3Rpb246IDAuMzUsXG4gICAgICAgICAgICAgICAgZmFkZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgZm9jdXNPblNlbGVjdDogZmFsc2UsXG4gICAgICAgICAgICAgICAgZm9jdXNPbkNoYW5nZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgaW5maW5pdGU6IHRydWUsXG4gICAgICAgICAgICAgICAgaW5pdGlhbFNsaWRlOiAwLFxuICAgICAgICAgICAgICAgIGxhenlMb2FkOiAnb25kZW1hbmQnLFxuICAgICAgICAgICAgICAgIG1vYmlsZUZpcnN0OiBmYWxzZSxcbiAgICAgICAgICAgICAgICBwYXVzZU9uSG92ZXI6IHRydWUsXG4gICAgICAgICAgICAgICAgcGF1c2VPbkZvY3VzOiB0cnVlLFxuICAgICAgICAgICAgICAgIHBhdXNlT25Eb3RzSG92ZXI6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHJlc3BvbmRUbzogJ3dpbmRvdycsXG4gICAgICAgICAgICAgICAgcmVzcG9uc2l2ZTogbnVsbCxcbiAgICAgICAgICAgICAgICByb3dzOiAxLFxuICAgICAgICAgICAgICAgIHJ0bDogZmFsc2UsXG4gICAgICAgICAgICAgICAgc2xpZGU6ICcnLFxuICAgICAgICAgICAgICAgIHNsaWRlc1BlclJvdzogMSxcbiAgICAgICAgICAgICAgICBzbGlkZXNUb1Nob3c6IDEsXG4gICAgICAgICAgICAgICAgc2xpZGVzVG9TY3JvbGw6IDEsXG4gICAgICAgICAgICAgICAgc3BlZWQ6IDUwMCxcbiAgICAgICAgICAgICAgICBzd2lwZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICBzd2lwZVRvU2xpZGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHRvdWNoTW92ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB0b3VjaFRocmVzaG9sZDogNSxcbiAgICAgICAgICAgICAgICB1c2VDU1M6IHRydWUsXG4gICAgICAgICAgICAgICAgdXNlVHJhbnNmb3JtOiB0cnVlLFxuICAgICAgICAgICAgICAgIHZhcmlhYmxlV2lkdGg6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHZlcnRpY2FsOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbFN3aXBpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHdhaXRGb3JBbmltYXRlOiB0cnVlLFxuICAgICAgICAgICAgICAgIHpJbmRleDogMTAwMFxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgXy5pbml0aWFscyA9IHtcbiAgICAgICAgICAgICAgICBhbmltYXRpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGRyYWdnaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBhdXRvUGxheVRpbWVyOiBudWxsLFxuICAgICAgICAgICAgICAgIGN1cnJlbnREaXJlY3Rpb246IDAsXG4gICAgICAgICAgICAgICAgY3VycmVudExlZnQ6IG51bGwsXG4gICAgICAgICAgICAgICAgY3VycmVudFNsaWRlOiAwLFxuICAgICAgICAgICAgICAgIGRpcmVjdGlvbjogMSxcbiAgICAgICAgICAgICAgICAkZG90czogbnVsbCxcbiAgICAgICAgICAgICAgICBsaXN0V2lkdGg6IG51bGwsXG4gICAgICAgICAgICAgICAgbGlzdEhlaWdodDogbnVsbCxcbiAgICAgICAgICAgICAgICBsb2FkSW5kZXg6IDAsXG4gICAgICAgICAgICAgICAgJG5leHRBcnJvdzogbnVsbCxcbiAgICAgICAgICAgICAgICAkcHJldkFycm93OiBudWxsLFxuICAgICAgICAgICAgICAgIHNjcm9sbGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgc2xpZGVDb3VudDogbnVsbCxcbiAgICAgICAgICAgICAgICBzbGlkZVdpZHRoOiBudWxsLFxuICAgICAgICAgICAgICAgICRzbGlkZVRyYWNrOiBudWxsLFxuICAgICAgICAgICAgICAgICRzbGlkZXM6IG51bGwsXG4gICAgICAgICAgICAgICAgc2xpZGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgc2xpZGVPZmZzZXQ6IDAsXG4gICAgICAgICAgICAgICAgc3dpcGVMZWZ0OiBudWxsLFxuICAgICAgICAgICAgICAgIHN3aXBpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgICRsaXN0OiBudWxsLFxuICAgICAgICAgICAgICAgIHRvdWNoT2JqZWN0OiB7fSxcbiAgICAgICAgICAgICAgICB0cmFuc2Zvcm1zRW5hYmxlZDogZmFsc2UsXG4gICAgICAgICAgICAgICAgdW5zbGlja2VkOiBmYWxzZVxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgJC5leHRlbmQoXywgXy5pbml0aWFscyk7XG5cbiAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9IG51bGw7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gbnVsbDtcbiAgICAgICAgICAgIF8uYW5pbVByb3AgPSBudWxsO1xuICAgICAgICAgICAgXy5icmVha3BvaW50cyA9IFtdO1xuICAgICAgICAgICAgXy5icmVha3BvaW50U2V0dGluZ3MgPSBbXTtcbiAgICAgICAgICAgIF8uY3NzVHJhbnNpdGlvbnMgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uZm9jdXNzZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uaGlkZGVuID0gJ2hpZGRlbic7XG4gICAgICAgICAgICBfLnBhdXNlZCA9IHRydWU7XG4gICAgICAgICAgICBfLnBvc2l0aW9uUHJvcCA9IG51bGw7XG4gICAgICAgICAgICBfLnJlc3BvbmRUbyA9IG51bGw7XG4gICAgICAgICAgICBfLnJvd0NvdW50ID0gMTtcbiAgICAgICAgICAgIF8uc2hvdWxkQ2xpY2sgPSB0cnVlO1xuICAgICAgICAgICAgXy4kc2xpZGVyID0gJChlbGVtZW50KTtcbiAgICAgICAgICAgIF8uJHNsaWRlc0NhY2hlID0gbnVsbDtcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9IG51bGw7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gbnVsbDtcbiAgICAgICAgICAgIF8udmlzaWJpbGl0eUNoYW5nZSA9ICd2aXNpYmlsaXR5Y2hhbmdlJztcbiAgICAgICAgICAgIF8ud2luZG93V2lkdGggPSAwO1xuICAgICAgICAgICAgXy53aW5kb3dUaW1lciA9IG51bGw7XG5cbiAgICAgICAgICAgIGRhdGFTZXR0aW5ncyA9ICQoZWxlbWVudCkuZGF0YSgnc2xpY2snKSB8fCB7fTtcblxuICAgICAgICAgICAgXy5vcHRpb25zID0gJC5leHRlbmQoe30sIF8uZGVmYXVsdHMsIHNldHRpbmdzLCBkYXRhU2V0dGluZ3MpO1xuXG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG5cbiAgICAgICAgICAgIF8ub3JpZ2luYWxTZXR0aW5ncyA9IF8ub3B0aW9ucztcblxuICAgICAgICAgICAgaWYgKHR5cGVvZiBkb2N1bWVudC5tb3pIaWRkZW4gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgXy5oaWRkZW4gPSAnbW96SGlkZGVuJztcbiAgICAgICAgICAgICAgICBfLnZpc2liaWxpdHlDaGFuZ2UgPSAnbW96dmlzaWJpbGl0eWNoYW5nZSc7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHR5cGVvZiBkb2N1bWVudC53ZWJraXRIaWRkZW4gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgXy5oaWRkZW4gPSAnd2Via2l0SGlkZGVuJztcbiAgICAgICAgICAgICAgICBfLnZpc2liaWxpdHlDaGFuZ2UgPSAnd2Via2l0dmlzaWJpbGl0eWNoYW5nZSc7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uYXV0b1BsYXkgPSAkLnByb3h5KF8uYXV0b1BsYXksIF8pO1xuICAgICAgICAgICAgXy5hdXRvUGxheUNsZWFyID0gJC5wcm94eShfLmF1dG9QbGF5Q2xlYXIsIF8pO1xuICAgICAgICAgICAgXy5hdXRvUGxheUl0ZXJhdG9yID0gJC5wcm94eShfLmF1dG9QbGF5SXRlcmF0b3IsIF8pO1xuICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSA9ICQucHJveHkoXy5jaGFuZ2VTbGlkZSwgXyk7XG4gICAgICAgICAgICBfLmNsaWNrSGFuZGxlciA9ICQucHJveHkoXy5jbGlja0hhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5zZWxlY3RIYW5kbGVyID0gJC5wcm94eShfLnNlbGVjdEhhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5zZXRQb3NpdGlvbiA9ICQucHJveHkoXy5zZXRQb3NpdGlvbiwgXyk7XG4gICAgICAgICAgICBfLnN3aXBlSGFuZGxlciA9ICQucHJveHkoXy5zd2lwZUhhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5kcmFnSGFuZGxlciA9ICQucHJveHkoXy5kcmFnSGFuZGxlciwgXyk7XG4gICAgICAgICAgICBfLmtleUhhbmRsZXIgPSAkLnByb3h5KF8ua2V5SGFuZGxlciwgXyk7XG5cbiAgICAgICAgICAgIF8uaW5zdGFuY2VVaWQgPSBpbnN0YW5jZVVpZCsrO1xuXG4gICAgICAgICAgICAvLyBBIHNpbXBsZSB3YXkgdG8gY2hlY2sgZm9yIEhUTUwgc3RyaW5nc1xuICAgICAgICAgICAgLy8gU3RyaWN0IEhUTUwgcmVjb2duaXRpb24gKG11c3Qgc3RhcnQgd2l0aCA8KVxuICAgICAgICAgICAgLy8gRXh0cmFjdGVkIGZyb20galF1ZXJ5IHYxLjExIHNvdXJjZVxuICAgICAgICAgICAgXy5odG1sRXhwciA9IC9eKD86XFxzKig8W1xcd1xcV10rPilbXj5dKikkLztcblxuXG4gICAgICAgICAgICBfLnJlZ2lzdGVyQnJlYWtwb2ludHMoKTtcbiAgICAgICAgICAgIF8uaW5pdCh0cnVlKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIFNsaWNrO1xuXG4gICAgfSgpKTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hY3RpdmF0ZUFEQSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stYWN0aXZlJykuYXR0cih7XG4gICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAnZmFsc2UnXG4gICAgICAgIH0pLmZpbmQoJ2EsIGlucHV0LCBidXR0b24sIHNlbGVjdCcpLmF0dHIoe1xuICAgICAgICAgICAgJ3RhYmluZGV4JzogJzAnXG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hZGRTbGlkZSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0FkZCA9IGZ1bmN0aW9uKG1hcmt1cCwgaW5kZXgsIGFkZEJlZm9yZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAodHlwZW9mKGluZGV4KSA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgICAgICBhZGRCZWZvcmUgPSBpbmRleDtcbiAgICAgICAgICAgIGluZGV4ID0gbnVsbDtcbiAgICAgICAgfSBlbHNlIGlmIChpbmRleCA8IDAgfHwgKGluZGV4ID49IF8uc2xpZGVDb3VudCkpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgaWYgKHR5cGVvZihpbmRleCkgPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgICBpZiAoaW5kZXggPT09IDAgJiYgXy4kc2xpZGVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoYWRkQmVmb3JlKSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLmluc2VydEJlZm9yZShfLiRzbGlkZXMuZXEoaW5kZXgpKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLmluc2VydEFmdGVyKF8uJHNsaWRlcy5lcShpbmRleCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKGFkZEJlZm9yZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5wcmVwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlcyA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5hcHBlbmQoXy4kc2xpZGVzKTtcblxuICAgICAgICBfLiRzbGlkZXMuZWFjaChmdW5jdGlvbihpbmRleCwgZWxlbWVudCkge1xuICAgICAgICAgICAgJChlbGVtZW50KS5hdHRyKCdkYXRhLXNsaWNrLWluZGV4JywgaW5kZXgpO1xuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IF8uJHNsaWRlcztcblxuICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hbmltYXRlSGVpZ2h0ID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDEgJiYgXy5vcHRpb25zLmFkYXB0aXZlSGVpZ2h0ID09PSB0cnVlICYmIF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHZhciB0YXJnZXRIZWlnaHQgPSBfLiRzbGlkZXMuZXEoXy5jdXJyZW50U2xpZGUpLm91dGVySGVpZ2h0KHRydWUpO1xuICAgICAgICAgICAgXy4kbGlzdC5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICBoZWlnaHQ6IHRhcmdldEhlaWdodFxuICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkKTtcbiAgICAgICAgfVxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYW5pbWF0ZVNsaWRlID0gZnVuY3Rpb24odGFyZ2V0TGVmdCwgY2FsbGJhY2spIHtcblxuICAgICAgICB2YXIgYW5pbVByb3BzID0ge30sXG4gICAgICAgICAgICBfID0gdGhpcztcblxuICAgICAgICBfLmFuaW1hdGVIZWlnaHQoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gLXRhcmdldExlZnQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKF8udHJhbnNmb3Jtc0VuYWJsZWQgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IHRhcmdldExlZnRcbiAgICAgICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICAgICAgdG9wOiB0YXJnZXRMZWZ0XG4gICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50TGVmdCA9IC0oXy5jdXJyZW50TGVmdCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICQoe1xuICAgICAgICAgICAgICAgICAgICBhbmltU3RhcnQ6IF8uY3VycmVudExlZnRcbiAgICAgICAgICAgICAgICB9KS5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVN0YXJ0OiB0YXJnZXRMZWZ0XG4gICAgICAgICAgICAgICAgfSwge1xuICAgICAgICAgICAgICAgICAgICBkdXJhdGlvbjogXy5vcHRpb25zLnNwZWVkLFxuICAgICAgICAgICAgICAgICAgICBlYXNpbmc6IF8ub3B0aW9ucy5lYXNpbmcsXG4gICAgICAgICAgICAgICAgICAgIHN0ZXA6IGZ1bmN0aW9uKG5vdykge1xuICAgICAgICAgICAgICAgICAgICAgICAgbm93ID0gTWF0aC5jZWlsKG5vdyk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUoJyArXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vdyArICdweCwgMHB4KSc7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoYW5pbVByb3BzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYW5pbVByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZSgwcHgsJyArXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vdyArICdweCknO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKGFuaW1Qcm9wcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrLmNhbGwoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgXy5hcHBseVRyYW5zaXRpb24oKTtcbiAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gTWF0aC5jZWlsKHRhcmdldExlZnQpO1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZTNkKCcgKyB0YXJnZXRMZWZ0ICsgJ3B4LCAwcHgsIDBweCknO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUzZCgwcHgsJyArIHRhcmdldExlZnQgKyAncHgsIDBweCknO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhhbmltUHJvcHMpO1xuXG4gICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIF8uZGlzYWJsZVRyYW5zaXRpb24oKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2suY2FsbCgpO1xuICAgICAgICAgICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0TmF2VGFyZ2V0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYXNOYXZGb3IgPSBfLm9wdGlvbnMuYXNOYXZGb3I7XG5cbiAgICAgICAgaWYgKCBhc05hdkZvciAmJiBhc05hdkZvciAhPT0gbnVsbCApIHtcbiAgICAgICAgICAgIGFzTmF2Rm9yID0gJChhc05hdkZvcikubm90KF8uJHNsaWRlcik7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gYXNOYXZGb3I7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFzTmF2Rm9yID0gZnVuY3Rpb24oaW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBhc05hdkZvciA9IF8uZ2V0TmF2VGFyZ2V0KCk7XG5cbiAgICAgICAgaWYgKCBhc05hdkZvciAhPT0gbnVsbCAmJiB0eXBlb2YgYXNOYXZGb3IgPT09ICdvYmplY3QnICkge1xuICAgICAgICAgICAgYXNOYXZGb3IuZWFjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICB2YXIgdGFyZ2V0ID0gJCh0aGlzKS5zbGljaygnZ2V0U2xpY2snKTtcbiAgICAgICAgICAgICAgICBpZighdGFyZ2V0LnVuc2xpY2tlZCkge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXQuc2xpZGVIYW5kbGVyKGluZGV4LCB0cnVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hcHBseVRyYW5zaXRpb24gPSBmdW5jdGlvbihzbGlkZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRyYW5zaXRpb24gPSB7fTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB0cmFuc2l0aW9uW18udHJhbnNpdGlvblR5cGVdID0gXy50cmFuc2Zvcm1UeXBlICsgJyAnICsgXy5vcHRpb25zLnNwZWVkICsgJ21zICcgKyBfLm9wdGlvbnMuY3NzRWFzZTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRyYW5zaXRpb25bXy50cmFuc2l0aW9uVHlwZV0gPSAnb3BhY2l0eSAnICsgXy5vcHRpb25zLnNwZWVkICsgJ21zICcgKyBfLm9wdGlvbnMuY3NzRWFzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlKS5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXV0b1BsYXkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hdXRvUGxheUNsZWFyKCk7XG5cbiAgICAgICAgaWYgKCBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuICAgICAgICAgICAgXy5hdXRvUGxheVRpbWVyID0gc2V0SW50ZXJ2YWwoIF8uYXV0b1BsYXlJdGVyYXRvciwgXy5vcHRpb25zLmF1dG9wbGF5U3BlZWQgKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hdXRvUGxheUNsZWFyID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLmF1dG9QbGF5VGltZXIpIHtcbiAgICAgICAgICAgIGNsZWFySW50ZXJ2YWwoXy5hdXRvUGxheVRpbWVyKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hdXRvUGxheUl0ZXJhdG9yID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgc2xpZGVUbyA9IF8uY3VycmVudFNsaWRlICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuXG4gICAgICAgIGlmICggIV8ucGF1c2VkICYmICFfLmludGVycnVwdGVkICYmICFfLmZvY3Vzc2VkICkge1xuXG4gICAgICAgICAgICBpZiAoIF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UgKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoIF8uZGlyZWN0aW9uID09PSAxICYmICggXy5jdXJyZW50U2xpZGUgKyAxICkgPT09ICggXy5zbGlkZUNvdW50IC0gMSApKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uZGlyZWN0aW9uID0gMDtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBlbHNlIGlmICggXy5kaXJlY3Rpb24gPT09IDAgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgc2xpZGVUbyA9IF8uY3VycmVudFNsaWRlIC0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmICggXy5jdXJyZW50U2xpZGUgLSAxID09PSAwICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5kaXJlY3Rpb24gPSAxO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoIHNsaWRlVG8gKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmJ1aWxkQXJyb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICkge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cgPSAkKF8ub3B0aW9ucy5wcmV2QXJyb3cpLmFkZENsYXNzKCdzbGljay1hcnJvdycpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93ID0gJChfLm9wdGlvbnMubmV4dEFycm93KS5hZGRDbGFzcygnc2xpY2stYXJyb3cnKTtcblxuICAgICAgICAgICAgaWYoIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWhpZGRlbicpLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIHRhYmluZGV4Jyk7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZUNsYXNzKCdzbGljay1oaWRkZW4nKS5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiB0YWJpbmRleCcpO1xuXG4gICAgICAgICAgICAgICAgaWYgKF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMucHJldkFycm93KSkge1xuICAgICAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucHJlcGVuZFRvKF8ub3B0aW9ucy5hcHBlbmRBcnJvd3MpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLm5leHRBcnJvdykpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LmFwcGVuZFRvKF8ub3B0aW9ucy5hcHBlbmRBcnJvd3MpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgIT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kcHJldkFycm93XG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ3RydWUnKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cuYWRkKCBfLiRuZXh0QXJyb3cgKVxuXG4gICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2staGlkZGVuJylcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2FyaWEtZGlzYWJsZWQnOiAndHJ1ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZERvdHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBpLCBkb3Q7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVyLmFkZENsYXNzKCdzbGljay1kb3R0ZWQnKTtcblxuICAgICAgICAgICAgZG90ID0gJCgnPHVsIC8+JykuYWRkQ2xhc3MoXy5vcHRpb25zLmRvdHNDbGFzcyk7XG5cbiAgICAgICAgICAgIGZvciAoaSA9IDA7IGkgPD0gXy5nZXREb3RDb3VudCgpOyBpICs9IDEpIHtcbiAgICAgICAgICAgICAgICBkb3QuYXBwZW5kKCQoJzxsaSAvPicpLmFwcGVuZChfLm9wdGlvbnMuY3VzdG9tUGFnaW5nLmNhbGwodGhpcywgXywgaSkpKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy4kZG90cyA9IGRvdC5hcHBlbmRUbyhfLm9wdGlvbnMuYXBwZW5kRG90cyk7XG5cbiAgICAgICAgICAgIF8uJGRvdHMuZmluZCgnbGknKS5maXJzdCgpLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmJ1aWxkT3V0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlcyA9XG4gICAgICAgICAgICBfLiRzbGlkZXJcbiAgICAgICAgICAgICAgICAuY2hpbGRyZW4oIF8ub3B0aW9ucy5zbGlkZSArICc6bm90KC5zbGljay1jbG9uZWQpJylcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgXy5zbGlkZUNvdW50ID0gXy4kc2xpZGVzLmxlbmd0aDtcblxuICAgICAgICBfLiRzbGlkZXMuZWFjaChmdW5jdGlvbihpbmRleCwgZWxlbWVudCkge1xuICAgICAgICAgICAgJChlbGVtZW50KVxuICAgICAgICAgICAgICAgIC5hdHRyKCdkYXRhLXNsaWNrLWluZGV4JywgaW5kZXgpXG4gICAgICAgICAgICAgICAgLmRhdGEoJ29yaWdpbmFsU3R5bGluZycsICQoZWxlbWVudCkuYXR0cignc3R5bGUnKSB8fCAnJyk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stc2xpZGVyJyk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjayA9IChfLnNsaWRlQ291bnQgPT09IDApID9cbiAgICAgICAgICAgICQoJzxkaXYgY2xhc3M9XCJzbGljay10cmFja1wiLz4nKS5hcHBlbmRUbyhfLiRzbGlkZXIpIDpcbiAgICAgICAgICAgIF8uJHNsaWRlcy53cmFwQWxsKCc8ZGl2IGNsYXNzPVwic2xpY2stdHJhY2tcIi8+JykucGFyZW50KCk7XG5cbiAgICAgICAgXy4kbGlzdCA9IF8uJHNsaWRlVHJhY2sud3JhcChcbiAgICAgICAgICAgICc8ZGl2IGNsYXNzPVwic2xpY2stbGlzdFwiLz4nKS5wYXJlbnQoKTtcbiAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoJ29wYWNpdHknLCAwKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgfHwgXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsID0gMTtcbiAgICAgICAgfVxuXG4gICAgICAgICQoJ2ltZ1tkYXRhLWxhenldJywgXy4kc2xpZGVyKS5ub3QoJ1tzcmNdJykuYWRkQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcblxuICAgICAgICBfLnNldHVwSW5maW5pdGUoKTtcblxuICAgICAgICBfLmJ1aWxkQXJyb3dzKCk7XG5cbiAgICAgICAgXy5idWlsZERvdHMoKTtcblxuICAgICAgICBfLnVwZGF0ZURvdHMoKTtcblxuXG4gICAgICAgIF8uc2V0U2xpZGVDbGFzc2VzKHR5cGVvZiBfLmN1cnJlbnRTbGlkZSA9PT0gJ251bWJlcicgPyBfLmN1cnJlbnRTbGlkZSA6IDApO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZHJhZ2dhYmxlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRsaXN0LmFkZENsYXNzKCdkcmFnZ2FibGUnKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZFJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGEsIGIsIGMsIG5ld1NsaWRlcywgbnVtT2ZTbGlkZXMsIG9yaWdpbmFsU2xpZGVzLHNsaWRlc1BlclNlY3Rpb247XG5cbiAgICAgICAgbmV3U2xpZGVzID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuICAgICAgICBvcmlnaW5hbFNsaWRlcyA9IF8uJHNsaWRlci5jaGlsZHJlbigpO1xuXG4gICAgICAgIGlmKF8ub3B0aW9ucy5yb3dzID4gMCkge1xuXG4gICAgICAgICAgICBzbGlkZXNQZXJTZWN0aW9uID0gXy5vcHRpb25zLnNsaWRlc1BlclJvdyAqIF8ub3B0aW9ucy5yb3dzO1xuICAgICAgICAgICAgbnVtT2ZTbGlkZXMgPSBNYXRoLmNlaWwoXG4gICAgICAgICAgICAgICAgb3JpZ2luYWxTbGlkZXMubGVuZ3RoIC8gc2xpZGVzUGVyU2VjdGlvblxuICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgZm9yKGEgPSAwOyBhIDwgbnVtT2ZTbGlkZXM7IGErKyl7XG4gICAgICAgICAgICAgICAgdmFyIHNsaWRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgICAgICAgICAgZm9yKGIgPSAwOyBiIDwgXy5vcHRpb25zLnJvd3M7IGIrKykge1xuICAgICAgICAgICAgICAgICAgICB2YXIgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgICAgICAgICAgICAgIGZvcihjID0gMDsgYyA8IF8ub3B0aW9ucy5zbGlkZXNQZXJSb3c7IGMrKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHRhcmdldCA9IChhICogc2xpZGVzUGVyU2VjdGlvbiArICgoYiAqIF8ub3B0aW9ucy5zbGlkZXNQZXJSb3cpICsgYykpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG9yaWdpbmFsU2xpZGVzLmdldCh0YXJnZXQpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcm93LmFwcGVuZENoaWxkKG9yaWdpbmFsU2xpZGVzLmdldCh0YXJnZXQpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBzbGlkZS5hcHBlbmRDaGlsZChyb3cpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBuZXdTbGlkZXMuYXBwZW5kQ2hpbGQoc2xpZGUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLiRzbGlkZXIuZW1wdHkoKS5hcHBlbmQobmV3U2xpZGVzKTtcbiAgICAgICAgICAgIF8uJHNsaWRlci5jaGlsZHJlbigpLmNoaWxkcmVuKCkuY2hpbGRyZW4oKVxuICAgICAgICAgICAgICAgIC5jc3Moe1xuICAgICAgICAgICAgICAgICAgICAnd2lkdGgnOigxMDAgLyBfLm9wdGlvbnMuc2xpZGVzUGVyUm93KSArICclJyxcbiAgICAgICAgICAgICAgICAgICAgJ2Rpc3BsYXknOiAnaW5saW5lLWJsb2NrJ1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2hlY2tSZXNwb25zaXZlID0gZnVuY3Rpb24oaW5pdGlhbCwgZm9yY2VVcGRhdGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBicmVha3BvaW50LCB0YXJnZXRCcmVha3BvaW50LCByZXNwb25kVG9XaWR0aCwgdHJpZ2dlckJyZWFrcG9pbnQgPSBmYWxzZTtcbiAgICAgICAgdmFyIHNsaWRlcldpZHRoID0gXy4kc2xpZGVyLndpZHRoKCk7XG4gICAgICAgIHZhciB3aW5kb3dXaWR0aCA9IHdpbmRvdy5pbm5lcldpZHRoIHx8ICQod2luZG93KS53aWR0aCgpO1xuXG4gICAgICAgIGlmIChfLnJlc3BvbmRUbyA9PT0gJ3dpbmRvdycpIHtcbiAgICAgICAgICAgIHJlc3BvbmRUb1dpZHRoID0gd2luZG93V2lkdGg7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5yZXNwb25kVG8gPT09ICdzbGlkZXInKSB7XG4gICAgICAgICAgICByZXNwb25kVG9XaWR0aCA9IHNsaWRlcldpZHRoO1xuICAgICAgICB9IGVsc2UgaWYgKF8ucmVzcG9uZFRvID09PSAnbWluJykge1xuICAgICAgICAgICAgcmVzcG9uZFRvV2lkdGggPSBNYXRoLm1pbih3aW5kb3dXaWR0aCwgc2xpZGVyV2lkdGgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMucmVzcG9uc2l2ZSAmJlxuICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUubGVuZ3RoICYmXG4gICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZSAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50ID0gbnVsbDtcblxuICAgICAgICAgICAgZm9yIChicmVha3BvaW50IGluIF8uYnJlYWtwb2ludHMpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5icmVha3BvaW50cy5oYXNPd25Qcm9wZXJ0eShicmVha3BvaW50KSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoXy5vcmlnaW5hbFNldHRpbmdzLm1vYmlsZUZpcnN0ID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3BvbmRUb1dpZHRoIDwgXy5icmVha3BvaW50c1ticmVha3BvaW50XSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnQgPSBfLmJyZWFrcG9pbnRzW2JyZWFrcG9pbnRdO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3BvbmRUb1dpZHRoID4gXy5icmVha3BvaW50c1ticmVha3BvaW50XSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnQgPSBfLmJyZWFrcG9pbnRzW2JyZWFrcG9pbnRdO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodGFyZ2V0QnJlYWtwb2ludCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIGlmIChfLmFjdGl2ZUJyZWFrcG9pbnQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRhcmdldEJyZWFrcG9pbnQgIT09IF8uYWN0aXZlQnJlYWtwb2ludCB8fCBmb3JjZVVwZGF0ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5hY3RpdmVCcmVha3BvaW50ID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKF8uYnJlYWtwb2ludFNldHRpbmdzW3RhcmdldEJyZWFrcG9pbnRdID09PSAndW5zbGljaycpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLnVuc2xpY2sodGFyZ2V0QnJlYWtwb2ludCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucyA9ICQuZXh0ZW5kKHt9LCBfLm9yaWdpbmFsU2V0dGluZ3MsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludF0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbml0aWFsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5yZWZyZXNoKGluaXRpYWwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgdHJpZ2dlckJyZWFrcG9pbnQgPSB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hY3RpdmVCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF8uYnJlYWtwb2ludFNldHRpbmdzW3RhcmdldEJyZWFrcG9pbnRdID09PSAndW5zbGljaycpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8udW5zbGljayh0YXJnZXRCcmVha3BvaW50KTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucyA9ICQuZXh0ZW5kKHt9LCBfLm9yaWdpbmFsU2V0dGluZ3MsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50U2V0dGluZ3NbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnRdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbml0aWFsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgXy5yZWZyZXNoKGluaXRpYWwpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHRyaWdnZXJCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGlmIChfLmFjdGl2ZUJyZWFrcG9pbnQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hY3RpdmVCcmVha3BvaW50ID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zID0gXy5vcmlnaW5hbFNldHRpbmdzO1xuICAgICAgICAgICAgICAgICAgICBpZiAoaW5pdGlhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIF8ucmVmcmVzaChpbml0aWFsKTtcbiAgICAgICAgICAgICAgICAgICAgdHJpZ2dlckJyZWFrcG9pbnQgPSB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gb25seSB0cmlnZ2VyIGJyZWFrcG9pbnRzIGR1cmluZyBhbiBhY3R1YWwgYnJlYWsuIG5vdCBvbiBpbml0aWFsaXplLlxuICAgICAgICAgICAgaWYoICFpbml0aWFsICYmIHRyaWdnZXJCcmVha3BvaW50ICE9PSBmYWxzZSApIHtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYnJlYWtwb2ludCcsIFtfLCB0cmlnZ2VyQnJlYWtwb2ludF0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNoYW5nZVNsaWRlID0gZnVuY3Rpb24oZXZlbnQsIGRvbnRBbmltYXRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCksXG4gICAgICAgICAgICBpbmRleE9mZnNldCwgc2xpZGVPZmZzZXQsIHVuZXZlbk9mZnNldDtcblxuICAgICAgICAvLyBJZiB0YXJnZXQgaXMgYSBsaW5rLCBwcmV2ZW50IGRlZmF1bHQgYWN0aW9uLlxuICAgICAgICBpZigkdGFyZ2V0LmlzKCdhJykpIHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBJZiB0YXJnZXQgaXMgbm90IHRoZSA8bGk+IGVsZW1lbnQgKGllOiBhIGNoaWxkKSwgZmluZCB0aGUgPGxpPi5cbiAgICAgICAgaWYoISR0YXJnZXQuaXMoJ2xpJykpIHtcbiAgICAgICAgICAgICR0YXJnZXQgPSAkdGFyZ2V0LmNsb3Nlc3QoJ2xpJyk7XG4gICAgICAgIH1cblxuICAgICAgICB1bmV2ZW5PZmZzZXQgPSAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKTtcbiAgICAgICAgaW5kZXhPZmZzZXQgPSB1bmV2ZW5PZmZzZXQgPyAwIDogKF8uc2xpZGVDb3VudCAtIF8uY3VycmVudFNsaWRlKSAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICBzd2l0Y2ggKGV2ZW50LmRhdGEubWVzc2FnZSkge1xuXG4gICAgICAgICAgICBjYXNlICdwcmV2aW91cyc6XG4gICAgICAgICAgICAgICAgc2xpZGVPZmZzZXQgPSBpbmRleE9mZnNldCA9PT0gMCA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSBpbmRleE9mZnNldDtcbiAgICAgICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihfLmN1cnJlbnRTbGlkZSAtIHNsaWRlT2Zmc2V0LCBmYWxzZSwgZG9udEFuaW1hdGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnbmV4dCc6XG4gICAgICAgICAgICAgICAgc2xpZGVPZmZzZXQgPSBpbmRleE9mZnNldCA9PT0gMCA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IGluZGV4T2Zmc2V0O1xuICAgICAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKF8uY3VycmVudFNsaWRlICsgc2xpZGVPZmZzZXQsIGZhbHNlLCBkb250QW5pbWF0ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlICdpbmRleCc6XG4gICAgICAgICAgICAgICAgdmFyIGluZGV4ID0gZXZlbnQuZGF0YS5pbmRleCA9PT0gMCA/IDAgOlxuICAgICAgICAgICAgICAgICAgICBldmVudC5kYXRhLmluZGV4IHx8ICR0YXJnZXQuaW5kZXgoKSAqIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKF8uY2hlY2tOYXZpZ2FibGUoaW5kZXgpLCBmYWxzZSwgZG9udEFuaW1hdGUpO1xuICAgICAgICAgICAgICAgICR0YXJnZXQuY2hpbGRyZW4oKS50cmlnZ2VyKCdmb2N1cycpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jaGVja05hdmlnYWJsZSA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgbmF2aWdhYmxlcywgcHJldk5hdmlnYWJsZTtcblxuICAgICAgICBuYXZpZ2FibGVzID0gXy5nZXROYXZpZ2FibGVJbmRleGVzKCk7XG4gICAgICAgIHByZXZOYXZpZ2FibGUgPSAwO1xuICAgICAgICBpZiAoaW5kZXggPiBuYXZpZ2FibGVzW25hdmlnYWJsZXMubGVuZ3RoIC0gMV0pIHtcbiAgICAgICAgICAgIGluZGV4ID0gbmF2aWdhYmxlc1tuYXZpZ2FibGVzLmxlbmd0aCAtIDFdO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZm9yICh2YXIgbiBpbiBuYXZpZ2FibGVzKSB7XG4gICAgICAgICAgICAgICAgaWYgKGluZGV4IDwgbmF2aWdhYmxlc1tuXSkge1xuICAgICAgICAgICAgICAgICAgICBpbmRleCA9IHByZXZOYXZpZ2FibGU7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBwcmV2TmF2aWdhYmxlID0gbmF2aWdhYmxlc1tuXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBpbmRleDtcbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNsZWFuVXBFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzICYmIF8uJGRvdHMgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgJCgnbGknLCBfLiRkb3RzKVxuICAgICAgICAgICAgICAgIC5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jaGFuZ2VTbGlkZSlcbiAgICAgICAgICAgICAgICAub2ZmKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpXG4gICAgICAgICAgICAgICAgLm9mZignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGRvdHMub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlci5vZmYoJ2ZvY3VzLnNsaWNrIGJsdXIuc2xpY2snKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cgJiYgXy4kcHJldkFycm93Lm9mZignY2xpY2suc2xpY2snLCBfLmNoYW5nZVNsaWRlKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdyAmJiBfLiRuZXh0QXJyb3cub2ZmKCdjbGljay5zbGljaycsIF8uY2hhbmdlU2xpZGUpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cgJiYgXy4kcHJldkFycm93Lm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93ICYmIF8uJG5leHRBcnJvdy5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNoc3RhcnQuc2xpY2sgbW91c2Vkb3duLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2htb3ZlLnNsaWNrIG1vdXNlbW92ZS5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNoZW5kLnNsaWNrIG1vdXNldXAuc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaGNhbmNlbC5zbGljayBtb3VzZWxlYXZlLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuXG4gICAgICAgIF8uJGxpc3Qub2ZmKCdjbGljay5zbGljaycsIF8uY2xpY2tIYW5kbGVyKTtcblxuICAgICAgICAkKGRvY3VtZW50KS5vZmYoXy52aXNpYmlsaXR5Q2hhbmdlLCBfLnZpc2liaWxpdHkpO1xuXG4gICAgICAgIF8uY2xlYW5VcFNsaWRlRXZlbnRzKCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRsaXN0Lm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25TZWxlY3QgPT09IHRydWUpIHtcbiAgICAgICAgICAgICQoXy4kc2xpZGVUcmFjaykuY2hpbGRyZW4oKS5vZmYoJ2NsaWNrLnNsaWNrJywgXy5zZWxlY3RIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgICQod2luZG93KS5vZmYoJ29yaWVudGF0aW9uY2hhbmdlLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLm9yaWVudGF0aW9uQ2hhbmdlKTtcblxuICAgICAgICAkKHdpbmRvdykub2ZmKCdyZXNpemUuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8ucmVzaXplKTtcblxuICAgICAgICAkKCdbZHJhZ2dhYmxlIT10cnVlXScsIF8uJHNsaWRlVHJhY2spLm9mZignZHJhZ3N0YXJ0JywgXy5wcmV2ZW50RGVmYXVsdCk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9mZignbG9hZC5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5zZXRQb3NpdGlvbik7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNsZWFuVXBTbGlkZUV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRsaXN0Lm9mZignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGVhblVwUm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgb3JpZ2luYWxTbGlkZXM7XG5cbiAgICAgICAgaWYoXy5vcHRpb25zLnJvd3MgPiAwKSB7XG4gICAgICAgICAgICBvcmlnaW5hbFNsaWRlcyA9IF8uJHNsaWRlcy5jaGlsZHJlbigpLmNoaWxkcmVuKCk7XG4gICAgICAgICAgICBvcmlnaW5hbFNsaWRlcy5yZW1vdmVBdHRyKCdzdHlsZScpO1xuICAgICAgICAgICAgXy4kc2xpZGVyLmVtcHR5KCkuYXBwZW5kKG9yaWdpbmFsU2xpZGVzKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGlja0hhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5zaG91bGRDbGljayA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmRlc3Ryb3kgPSBmdW5jdGlvbihyZWZyZXNoKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXlDbGVhcigpO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcblxuICAgICAgICBfLmNsZWFuVXBFdmVudHMoKTtcblxuICAgICAgICAkKCcuc2xpY2stY2xvbmVkJywgXy4kc2xpZGVyKS5kZXRhY2goKTtcblxuICAgICAgICBpZiAoXy4kZG90cykge1xuICAgICAgICAgICAgXy4kZG90cy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy4kcHJldkFycm93ICYmIF8uJHByZXZBcnJvdy5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvd1xuICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQgc2xpY2stYXJyb3cgc2xpY2staGlkZGVuJylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gYXJpYS1kaXNhYmxlZCB0YWJpbmRleCcpXG4gICAgICAgICAgICAgICAgLmNzcygnZGlzcGxheScsJycpO1xuXG4gICAgICAgICAgICBpZiAoIF8uaHRtbEV4cHIudGVzdCggXy5vcHRpb25zLnByZXZBcnJvdyApKSB7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLiRuZXh0QXJyb3cgJiYgXy4kbmV4dEFycm93Lmxlbmd0aCApIHtcblxuICAgICAgICAgICAgXy4kbmV4dEFycm93XG4gICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCBzbGljay1hcnJvdyBzbGljay1oaWRkZW4nKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiBhcmlhLWRpc2FibGVkIHRhYmluZGV4JylcbiAgICAgICAgICAgICAgICAuY3NzKCdkaXNwbGF5JywnJyk7XG5cbiAgICAgICAgICAgIGlmICggXy5odG1sRXhwci50ZXN0KCBfLm9wdGlvbnMubmV4dEFycm93ICkpIHtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuXG4gICAgICAgIGlmIChfLiRzbGlkZXMpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1zbGlkZSBzbGljay1hY3RpdmUgc2xpY2stY2VudGVyIHNsaWNrLXZpc2libGUgc2xpY2stY3VycmVudCcpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuJylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignZGF0YS1zbGljay1pbmRleCcpXG4gICAgICAgICAgICAgICAgLmVhY2goZnVuY3Rpb24oKXtcbiAgICAgICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKCdzdHlsZScsICQodGhpcykuZGF0YSgnb3JpZ2luYWxTdHlsaW5nJykpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJGxpc3QuZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci5hcHBlbmQoXy4kc2xpZGVzKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uY2xlYW5VcFJvd3MoKTtcblxuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLXNsaWRlcicpO1xuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLWluaXRpYWxpemVkJyk7XG4gICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2stZG90dGVkJyk7XG5cbiAgICAgICAgXy51bnNsaWNrZWQgPSB0cnVlO1xuXG4gICAgICAgIGlmKCFyZWZyZXNoKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignZGVzdHJveScsIFtfXSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZGlzYWJsZVRyYW5zaXRpb24gPSBmdW5jdGlvbihzbGlkZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRyYW5zaXRpb24gPSB7fTtcblxuICAgICAgICB0cmFuc2l0aW9uW18udHJhbnNpdGlvblR5cGVdID0gJyc7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGUpLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5mYWRlU2xpZGUgPSBmdW5jdGlvbihzbGlkZUluZGV4LCBjYWxsYmFjaykge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5jc3NUcmFuc2l0aW9ucyA9PT0gZmFsc2UpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmNzcyh7XG4gICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDFcbiAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZywgY2FsbGJhY2spO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIF8uYXBwbHlUcmFuc2l0aW9uKHNsaWRlSW5kZXgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuY3NzKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAxLFxuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleFxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5kaXNhYmxlVHJhbnNpdGlvbihzbGlkZUluZGV4KTtcblxuICAgICAgICAgICAgICAgICAgICBjYWxsYmFjay5jYWxsKCk7XG4gICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmZhZGVTbGlkZU91dCA9IGZ1bmN0aW9uKHNsaWRlSW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDJcbiAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZyk7XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgXy5hcHBseVRyYW5zaXRpb24oc2xpZGVJbmRleCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5jc3Moe1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDAsXG4gICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMlxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5maWx0ZXJTbGlkZXMgPSBTbGljay5wcm90b3R5cGUuc2xpY2tGaWx0ZXIgPSBmdW5jdGlvbihmaWx0ZXIpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKGZpbHRlciAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IF8uJHNsaWRlcztcblxuICAgICAgICAgICAgXy51bmxvYWQoKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZS5maWx0ZXIoZmlsdGVyKS5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcblxuICAgICAgICAgICAgXy5yZWluaXQoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmZvY3VzSGFuZGxlciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZXJcbiAgICAgICAgICAgIC5vZmYoJ2ZvY3VzLnNsaWNrIGJsdXIuc2xpY2snKVxuICAgICAgICAgICAgLm9uKCdmb2N1cy5zbGljayBibHVyLnNsaWNrJywgJyonLCBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgICAgICBldmVudC5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIHZhciAkc2YgPSAkKHRoaXMpO1xuXG4gICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgaWYoIF8ub3B0aW9ucy5wYXVzZU9uRm9jdXMgKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uZm9jdXNzZWQgPSAkc2YuaXMoJzpmb2N1cycpO1xuICAgICAgICAgICAgICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9LCAwKTtcblxuICAgICAgICB9KTtcbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldEN1cnJlbnQgPSBTbGljay5wcm90b3R5cGUuc2xpY2tDdXJyZW50U2xpZGUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgIHJldHVybiBfLmN1cnJlbnRTbGlkZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0RG90Q291bnQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgdmFyIGJyZWFrUG9pbnQgPSAwO1xuICAgICAgICB2YXIgY291bnRlciA9IDA7XG4gICAgICAgIHZhciBwYWdlclF0eSA9IDA7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICsrcGFnZXJRdHk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHdoaWxlIChicmVha1BvaW50IDwgXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgICAgICsrcGFnZXJRdHk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBjb3VudGVyICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICAgICAgICAgICAgICBjb3VudGVyICs9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHBhZ2VyUXR5ID0gXy5zbGlkZUNvdW50O1xuICAgICAgICB9IGVsc2UgaWYoIV8ub3B0aW9ucy5hc05hdkZvcikge1xuICAgICAgICAgICAgcGFnZXJRdHkgPSAxICsgTWF0aC5jZWlsKChfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAvIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCk7XG4gICAgICAgIH1lbHNlIHtcbiAgICAgICAgICAgIHdoaWxlIChicmVha1BvaW50IDwgXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgKytwYWdlclF0eTtcbiAgICAgICAgICAgICAgICBicmVha1BvaW50ID0gY291bnRlciArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgICAgICAgICBjb3VudGVyICs9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBwYWdlclF0eSAtIDE7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldExlZnQgPSBmdW5jdGlvbihzbGlkZUluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdGFyZ2V0TGVmdCxcbiAgICAgICAgICAgIHZlcnRpY2FsSGVpZ2h0LFxuICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAwLFxuICAgICAgICAgICAgdGFyZ2V0U2xpZGUsXG4gICAgICAgICAgICBjb2VmO1xuXG4gICAgICAgIF8uc2xpZGVPZmZzZXQgPSAwO1xuICAgICAgICB2ZXJ0aWNhbEhlaWdodCA9IF8uJHNsaWRlcy5maXJzdCgpLm91dGVySGVpZ2h0KHRydWUpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9IChfLnNsaWRlV2lkdGggKiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAqIC0xO1xuICAgICAgICAgICAgICAgIGNvZWYgPSAtMVxuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PT0gMikge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29lZiA9IC0xLjU7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PT0gMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29lZiA9IC0yXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAodmVydGljYWxIZWlnaHQgKiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAqIGNvZWY7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPiBfLnNsaWRlQ291bnQgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBpZiAoc2xpZGVJbmRleCA+IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9ICgoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIChzbGlkZUluZGV4IC0gXy5zbGlkZUNvdW50KSkgKiBfLnNsaWRlV2lkdGgpICogLTE7XG4gICAgICAgICAgICAgICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9ICgoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIChzbGlkZUluZGV4IC0gXy5zbGlkZUNvdW50KSkgKiB2ZXJ0aWNhbEhlaWdodCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkgKiBfLnNsaWRlV2lkdGgpICogLTE7XG4gICAgICAgICAgICAgICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9ICgoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSAqIHZlcnRpY2FsSGVpZ2h0KSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID4gXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9ICgoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIC0gXy5zbGlkZUNvdW50KSAqIF8uc2xpZGVXaWR0aDtcbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9ICgoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIC0gXy5zbGlkZUNvdW50KSAqIHZlcnRpY2FsSGVpZ2h0O1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gMDtcbiAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gMDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9ICgoXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSkgLyAyKSAtICgoXy5zbGlkZVdpZHRoICogXy5zbGlkZUNvdW50KSAvIDIpO1xuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlICYmIF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCArPSBfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKSAtIF8uc2xpZGVXaWR0aDtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9IDA7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ICs9IF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHRhcmdldExlZnQgPSAoKHNsaWRlSW5kZXggKiBfLnNsaWRlV2lkdGgpICogLTEpICsgXy5zbGlkZU9mZnNldDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRhcmdldExlZnQgPSAoKHNsaWRlSW5kZXggKiB2ZXJ0aWNhbEhlaWdodCkgKiAtMSkgKyB2ZXJ0aWNhbE9mZnNldDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgfHwgXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIGlmICh0YXJnZXRTbGlkZVswXSkge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKF8uJHNsaWRlVHJhY2sud2lkdGgoKSAtIHRhcmdldFNsaWRlWzBdLm9mZnNldExlZnQgLSB0YXJnZXRTbGlkZS53aWR0aCgpKSAqIC0xO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAgMDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSB0YXJnZXRTbGlkZVswXSA/IHRhcmdldFNsaWRlWzBdLm9mZnNldExlZnQgKiAtMSA6IDA7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyB8fCBfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5lcShzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIDEpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmICh0YXJnZXRTbGlkZVswXSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IChfLiRzbGlkZVRyYWNrLndpZHRoKCkgLSB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0IC0gdGFyZ2V0U2xpZGUud2lkdGgoKSkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAgMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSB0YXJnZXRTbGlkZVswXSA/IHRhcmdldFNsaWRlWzBdLm9mZnNldExlZnQgKiAtMSA6IDA7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCArPSAoXy4kbGlzdC53aWR0aCgpIC0gdGFyZ2V0U2xpZGUub3V0ZXJXaWR0aCgpKSAvIDI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gdGFyZ2V0TGVmdDtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0T3B0aW9uID0gU2xpY2sucHJvdG90eXBlLnNsaWNrR2V0T3B0aW9uID0gZnVuY3Rpb24ob3B0aW9uKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIHJldHVybiBfLm9wdGlvbnNbb3B0aW9uXTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0TmF2aWdhYmxlSW5kZXhlcyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGJyZWFrUG9pbnQgPSAwLFxuICAgICAgICAgICAgY291bnRlciA9IDAsXG4gICAgICAgICAgICBpbmRleGVzID0gW10sXG4gICAgICAgICAgICBtYXg7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIG1heCA9IF8uc2xpZGVDb3VudDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgKiAtMTtcbiAgICAgICAgICAgIGNvdW50ZXIgPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgKiAtMTtcbiAgICAgICAgICAgIG1heCA9IF8uc2xpZGVDb3VudCAqIDI7XG4gICAgICAgIH1cblxuICAgICAgICB3aGlsZSAoYnJlYWtQb2ludCA8IG1heCkge1xuICAgICAgICAgICAgaW5kZXhlcy5wdXNoKGJyZWFrUG9pbnQpO1xuICAgICAgICAgICAgYnJlYWtQb2ludCA9IGNvdW50ZXIgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgICAgICBjb3VudGVyICs9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBpbmRleGVzO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRTbGljayA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHJldHVybiB0aGlzO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRTbGlkZUNvdW50ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgc2xpZGVzVHJhdmVyc2VkLCBzd2lwZWRTbGlkZSwgY2VudGVyT2Zmc2V0O1xuXG4gICAgICAgIGNlbnRlck9mZnNldCA9IF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlID8gXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMikgOiAwO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1zbGlkZScpLmVhY2goZnVuY3Rpb24oaW5kZXgsIHNsaWRlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHNsaWRlLm9mZnNldExlZnQgLSBjZW50ZXJPZmZzZXQgKyAoJChzbGlkZSkub3V0ZXJXaWR0aCgpIC8gMikgPiAoXy5zd2lwZUxlZnQgKiAtMSkpIHtcbiAgICAgICAgICAgICAgICAgICAgc3dpcGVkU2xpZGUgPSBzbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBzbGlkZXNUcmF2ZXJzZWQgPSBNYXRoLmFicygkKHN3aXBlZFNsaWRlKS5hdHRyKCdkYXRhLXNsaWNrLWluZGV4JykgLSBfLmN1cnJlbnRTbGlkZSkgfHwgMTtcblxuICAgICAgICAgICAgcmV0dXJuIHNsaWRlc1RyYXZlcnNlZDtcblxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nb1RvID0gU2xpY2sucHJvdG90eXBlLnNsaWNrR29UbyA9IGZ1bmN0aW9uKHNsaWRlLCBkb250QW5pbWF0ZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAnaW5kZXgnLFxuICAgICAgICAgICAgICAgIGluZGV4OiBwYXJzZUludChzbGlkZSlcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSwgZG9udEFuaW1hdGUpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0ID0gZnVuY3Rpb24oY3JlYXRpb24pIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCEkKF8uJHNsaWRlcikuaGFzQ2xhc3MoJ3NsaWNrLWluaXRpYWxpemVkJykpIHtcblxuICAgICAgICAgICAgJChfLiRzbGlkZXIpLmFkZENsYXNzKCdzbGljay1pbml0aWFsaXplZCcpO1xuXG4gICAgICAgICAgICBfLmJ1aWxkUm93cygpO1xuICAgICAgICAgICAgXy5idWlsZE91dCgpO1xuICAgICAgICAgICAgXy5zZXRQcm9wcygpO1xuICAgICAgICAgICAgXy5zdGFydExvYWQoKTtcbiAgICAgICAgICAgIF8ubG9hZFNsaWRlcigpO1xuICAgICAgICAgICAgXy5pbml0aWFsaXplRXZlbnRzKCk7XG4gICAgICAgICAgICBfLnVwZGF0ZUFycm93cygpO1xuICAgICAgICAgICAgXy51cGRhdGVEb3RzKCk7XG4gICAgICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZSh0cnVlKTtcbiAgICAgICAgICAgIF8uZm9jdXNIYW5kbGVyKCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjcmVhdGlvbikge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2luaXQnLCBbX10pO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLmluaXRBREEoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmF1dG9wbGF5ICkge1xuXG4gICAgICAgICAgICBfLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdEFEQSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICAgICAgbnVtRG90R3JvdXBzID0gTWF0aC5jZWlsKF8uc2xpZGVDb3VudCAvIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpLFxuICAgICAgICAgICAgICAgIHRhYkNvbnRyb2xJbmRleGVzID0gXy5nZXROYXZpZ2FibGVJbmRleGVzKCkuZmlsdGVyKGZ1bmN0aW9uKHZhbCkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gKHZhbCA+PSAwKSAmJiAodmFsIDwgXy5zbGlkZUNvdW50KTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXMuYWRkKF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWNsb25lZCcpKS5hdHRyKHtcbiAgICAgICAgICAgICdhcmlhLWhpZGRlbic6ICd0cnVlJyxcbiAgICAgICAgICAgICd0YWJpbmRleCc6ICctMSdcbiAgICAgICAgfSkuZmluZCgnYSwgaW5wdXQsIGJ1dHRvbiwgc2VsZWN0JykuYXR0cih7XG4gICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGlmIChfLiRkb3RzICE9PSBudWxsKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMubm90KF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWNsb25lZCcpKS5lYWNoKGZ1bmN0aW9uKGkpIHtcbiAgICAgICAgICAgICAgICB2YXIgc2xpZGVDb250cm9sSW5kZXggPSB0YWJDb250cm9sSW5kZXhlcy5pbmRleE9mKGkpO1xuXG4gICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgJ3JvbGUnOiAndGFicGFuZWwnLFxuICAgICAgICAgICAgICAgICAgICAnaWQnOiAnc2xpY2stc2xpZGUnICsgXy5pbnN0YW5jZVVpZCArIGksXG4gICAgICAgICAgICAgICAgICAgICd0YWJpbmRleCc6IC0xXG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICAgICBpZiAoc2xpZGVDb250cm9sSW5kZXggIT09IC0xKSB7XG4gICAgICAgICAgICAgICAgICAgdmFyIGFyaWFCdXR0b25Db250cm9sID0gJ3NsaWNrLXNsaWRlLWNvbnRyb2wnICsgXy5pbnN0YW5jZVVpZCArIHNsaWRlQ29udHJvbEluZGV4XG4gICAgICAgICAgICAgICAgICAgaWYgKCQoJyMnICsgYXJpYUJ1dHRvbkNvbnRyb2wpLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAnYXJpYS1kZXNjcmliZWRieSc6IGFyaWFCdXR0b25Db250cm9sXG4gICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIF8uJGRvdHMuYXR0cigncm9sZScsICd0YWJsaXN0JykuZmluZCgnbGknKS5lYWNoKGZ1bmN0aW9uKGkpIHtcbiAgICAgICAgICAgICAgICB2YXIgbWFwcGVkU2xpZGVJbmRleCA9IHRhYkNvbnRyb2xJbmRleGVzW2ldO1xuXG4gICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgJ3JvbGUnOiAncHJlc2VudGF0aW9uJ1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgJCh0aGlzKS5maW5kKCdidXR0b24nKS5maXJzdCgpLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAncm9sZSc6ICd0YWInLFxuICAgICAgICAgICAgICAgICAgICAnaWQnOiAnc2xpY2stc2xpZGUtY29udHJvbCcgKyBfLmluc3RhbmNlVWlkICsgaSxcbiAgICAgICAgICAgICAgICAgICAgJ2FyaWEtY29udHJvbHMnOiAnc2xpY2stc2xpZGUnICsgXy5pbnN0YW5jZVVpZCArIG1hcHBlZFNsaWRlSW5kZXgsXG4gICAgICAgICAgICAgICAgICAgICdhcmlhLWxhYmVsJzogKGkgKyAxKSArICcgb2YgJyArIG51bURvdEdyb3VwcyxcbiAgICAgICAgICAgICAgICAgICAgJ2FyaWEtc2VsZWN0ZWQnOiBudWxsLFxuICAgICAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH0pLmVxKF8uY3VycmVudFNsaWRlKS5maW5kKCdidXR0b24nKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAnYXJpYS1zZWxlY3RlZCc6ICd0cnVlJyxcbiAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAnMCdcbiAgICAgICAgICAgIH0pLmVuZCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgZm9yICh2YXIgaT1fLmN1cnJlbnRTbGlkZSwgbWF4PWkrXy5vcHRpb25zLnNsaWRlc1RvU2hvdzsgaSA8IG1heDsgaSsrKSB7XG4gICAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uQ2hhbmdlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoaSkuYXR0cih7J3RhYmluZGV4JzogJzAnfSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShpKS5yZW1vdmVBdHRyKCd0YWJpbmRleCcpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uYWN0aXZhdGVBREEoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdEFycm93RXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uJHByZXZBcnJvd1xuICAgICAgICAgICAgICAgLm9mZignY2xpY2suc2xpY2snKVxuICAgICAgICAgICAgICAgLm9uKCdjbGljay5zbGljaycsIHtcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogJ3ByZXZpb3VzJ1xuICAgICAgICAgICAgICAgfSwgXy5jaGFuZ2VTbGlkZSk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3dcbiAgICAgICAgICAgICAgIC5vZmYoJ2NsaWNrLnNsaWNrJylcbiAgICAgICAgICAgICAgIC5vbignY2xpY2suc2xpY2snLCB7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICduZXh0J1xuICAgICAgICAgICAgICAgfSwgXy5jaGFuZ2VTbGlkZSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93Lm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0RG90RXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAkKCdsaScsIF8uJGRvdHMpLm9uKCdjbGljay5zbGljaycsIHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAnaW5kZXgnXG4gICAgICAgICAgICB9LCBfLmNoYW5nZVNsaWRlKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kZG90cy5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5vcHRpb25zLnBhdXNlT25Eb3RzSG92ZXIgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICAkKCdsaScsIF8uJGRvdHMpXG4gICAgICAgICAgICAgICAgLm9uKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpXG4gICAgICAgICAgICAgICAgLm9uKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRTbGlkZUV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5wYXVzZU9uSG92ZXIgKSB7XG5cbiAgICAgICAgICAgIF8uJGxpc3Qub24oJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSk7XG4gICAgICAgICAgICBfLiRsaXN0Lm9uKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRpYWxpemVFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5pbml0QXJyb3dFdmVudHMoKTtcblxuICAgICAgICBfLmluaXREb3RFdmVudHMoKTtcbiAgICAgICAgXy5pbml0U2xpZGVFdmVudHMoKTtcblxuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaHN0YXJ0LnNsaWNrIG1vdXNlZG93bi5zbGljaycsIHtcbiAgICAgICAgICAgIGFjdGlvbjogJ3N0YXJ0J1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNobW92ZS5zbGljayBtb3VzZW1vdmUuc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdtb3ZlJ1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNoZW5kLnNsaWNrIG1vdXNldXAuc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdlbmQnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2hjYW5jZWwuc2xpY2sgbW91c2VsZWF2ZS5zbGljaycsIHtcbiAgICAgICAgICAgIGFjdGlvbjogJ2VuZCdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuXG4gICAgICAgIF8uJGxpc3Qub24oJ2NsaWNrLnNsaWNrJywgXy5jbGlja0hhbmRsZXIpO1xuXG4gICAgICAgICQoZG9jdW1lbnQpLm9uKF8udmlzaWJpbGl0eUNoYW5nZSwgJC5wcm94eShfLnZpc2liaWxpdHksIF8pKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJGxpc3Qub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uU2VsZWN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAkKF8uJHNsaWRlVHJhY2spLmNoaWxkcmVuKCkub24oJ2NsaWNrLnNsaWNrJywgXy5zZWxlY3RIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgICQod2luZG93KS5vbignb3JpZW50YXRpb25jaGFuZ2Uuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsICQucHJveHkoXy5vcmllbnRhdGlvbkNoYW5nZSwgXykpO1xuXG4gICAgICAgICQod2luZG93KS5vbigncmVzaXplLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCAkLnByb3h5KF8ucmVzaXplLCBfKSk7XG5cbiAgICAgICAgJCgnW2RyYWdnYWJsZSE9dHJ1ZV0nLCBfLiRzbGlkZVRyYWNrKS5vbignZHJhZ3N0YXJ0JywgXy5wcmV2ZW50RGVmYXVsdCk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uKCdsb2FkLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLnNldFBvc2l0aW9uKTtcbiAgICAgICAgJChfLnNldFBvc2l0aW9uKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdFVJID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93LnNob3coKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5zaG93KCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJGRvdHMuc2hvdygpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUua2V5SGFuZGxlciA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICAgLy9Eb250IHNsaWRlIGlmIHRoZSBjdXJzb3IgaXMgaW5zaWRlIHRoZSBmb3JtIGZpZWxkcyBhbmQgYXJyb3cga2V5cyBhcmUgcHJlc3NlZFxuICAgICAgICBpZighZXZlbnQudGFyZ2V0LnRhZ05hbWUubWF0Y2goJ1RFWFRBUkVBfElOUFVUfFNFTEVDVCcpKSB7XG4gICAgICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gMzcgJiYgXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSA/ICduZXh0JyA6ICAncHJldmlvdXMnXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gMzkgJiYgXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSA/ICdwcmV2aW91cycgOiAnbmV4dCdcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmxhenlMb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgbG9hZFJhbmdlLCBjbG9uZVJhbmdlLCByYW5nZVN0YXJ0LCByYW5nZUVuZDtcblxuICAgICAgICBmdW5jdGlvbiBsb2FkSW1hZ2VzKGltYWdlc1Njb3BlKSB7XG5cbiAgICAgICAgICAgICQoJ2ltZ1tkYXRhLWxhenldJywgaW1hZ2VzU2NvcGUpLmVhY2goZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICB2YXIgaW1hZ2UgPSAkKHRoaXMpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVNvdXJjZSA9ICQodGhpcykuYXR0cignZGF0YS1sYXp5JyksXG4gICAgICAgICAgICAgICAgICAgIGltYWdlU3JjU2V0ID0gJCh0aGlzKS5hdHRyKCdkYXRhLXNyY3NldCcpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVNpemVzICA9ICQodGhpcykuYXR0cignZGF0YS1zaXplcycpIHx8IF8uJHNsaWRlci5hdHRyKCdkYXRhLXNpemVzJyksXG4gICAgICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG5cbiAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFuaW1hdGUoeyBvcGFjaXR5OiAwIH0sIDEwMCwgZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTcmNTZXQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzcmNzZXQnLCBpbWFnZVNyY1NldCApO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbWFnZVNpemVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzaXplcycsIGltYWdlU2l6ZXMgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzcmMnLCBpbWFnZVNvdXJjZSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmFuaW1hdGUoeyBvcGFjaXR5OiAxIH0sIDIwMCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdkYXRhLWxhenkgZGF0YS1zcmNzZXQgZGF0YS1zaXplcycpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1sb2FkaW5nJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZGVkJywgW18sIGltYWdlLCBpbWFnZVNvdXJjZV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25lcnJvciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0ciggJ2RhdGEtbGF6eScgKVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCAnc2xpY2stbG9hZGluZycgKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCAnc2xpY2stbGF6eWxvYWQtZXJyb3InICk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2xhenlMb2FkRXJyb3InLCBbIF8sIGltYWdlLCBpbWFnZVNvdXJjZSBdKTtcblxuICAgICAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZC5zcmMgPSBpbWFnZVNvdXJjZTtcblxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIHJhbmdlU3RhcnQgPSBfLmN1cnJlbnRTbGlkZSArIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMiArIDEpO1xuICAgICAgICAgICAgICAgIHJhbmdlRW5kID0gcmFuZ2VTdGFydCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyAyO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByYW5nZVN0YXJ0ID0gTWF0aC5tYXgoMCwgXy5jdXJyZW50U2xpZGUgLSAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIgKyAxKSk7XG4gICAgICAgICAgICAgICAgcmFuZ2VFbmQgPSAyICsgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyICsgMSkgKyBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJhbmdlU3RhcnQgPSBfLm9wdGlvbnMuaW5maW5pdGUgPyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgXy5jdXJyZW50U2xpZGUgOiBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgICAgIHJhbmdlRW5kID0gTWF0aC5jZWlsKHJhbmdlU3RhcnQgKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIGlmIChyYW5nZVN0YXJ0ID4gMCkgcmFuZ2VTdGFydC0tO1xuICAgICAgICAgICAgICAgIGlmIChyYW5nZUVuZCA8PSBfLnNsaWRlQ291bnQpIHJhbmdlRW5kKys7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsb2FkUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLXNsaWRlJykuc2xpY2UocmFuZ2VTdGFydCwgcmFuZ2VFbmQpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMubGF6eUxvYWQgPT09ICdhbnRpY2lwYXRlZCcpIHtcbiAgICAgICAgICAgIHZhciBwcmV2U2xpZGUgPSByYW5nZVN0YXJ0IC0gMSxcbiAgICAgICAgICAgICAgICBuZXh0U2xpZGUgPSByYW5nZUVuZCxcbiAgICAgICAgICAgICAgICAkc2xpZGVzID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1zbGlkZScpO1xuXG4gICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgaWYgKHByZXZTbGlkZSA8IDApIHByZXZTbGlkZSA9IF8uc2xpZGVDb3VudCAtIDE7XG4gICAgICAgICAgICAgICAgbG9hZFJhbmdlID0gbG9hZFJhbmdlLmFkZCgkc2xpZGVzLmVxKHByZXZTbGlkZSkpO1xuICAgICAgICAgICAgICAgIGxvYWRSYW5nZSA9IGxvYWRSYW5nZS5hZGQoJHNsaWRlcy5lcShuZXh0U2xpZGUpKTtcbiAgICAgICAgICAgICAgICBwcmV2U2xpZGUtLTtcbiAgICAgICAgICAgICAgICBuZXh0U2xpZGUrKztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGxvYWRJbWFnZXMobG9hZFJhbmdlKTtcblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIGNsb25lUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLXNsaWRlJyk7XG4gICAgICAgICAgICBsb2FkSW1hZ2VzKGNsb25lUmFuZ2UpO1xuICAgICAgICB9IGVsc2VcbiAgICAgICAgaWYgKF8uY3VycmVudFNsaWRlID49IF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIGNsb25lUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLWNsb25lZCcpLnNsaWNlKDAsIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgbG9hZEltYWdlcyhjbG9uZVJhbmdlKTtcbiAgICAgICAgfSBlbHNlIGlmIChfLmN1cnJlbnRTbGlkZSA9PT0gMCkge1xuICAgICAgICAgICAgY2xvbmVSYW5nZSA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stY2xvbmVkJykuc2xpY2UoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAqIC0xKTtcbiAgICAgICAgICAgIGxvYWRJbWFnZXMoY2xvbmVSYW5nZSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUubG9hZFNsaWRlciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5jc3Moe1xuICAgICAgICAgICAgb3BhY2l0eTogMVxuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcblxuICAgICAgICBfLmluaXRVSSgpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMubGF6eUxvYWQgPT09ICdwcm9ncmVzc2l2ZScpIHtcbiAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCgpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLm5leHQgPSBTbGljay5wcm90b3R5cGUuc2xpY2tOZXh0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICduZXh0J1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUub3JpZW50YXRpb25DaGFuZ2UgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUoKTtcbiAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wYXVzZSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1BhdXNlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXlDbGVhcigpO1xuICAgICAgICBfLnBhdXNlZCA9IHRydWU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnBsYXkgPSBTbGljay5wcm90b3R5cGUuc2xpY2tQbGF5ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXkoKTtcbiAgICAgICAgXy5vcHRpb25zLmF1dG9wbGF5ID0gdHJ1ZTtcbiAgICAgICAgXy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgXy5mb2N1c3NlZCA9IGZhbHNlO1xuICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnBvc3RTbGlkZSA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmKCAhXy51bnNsaWNrZWQgKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdhZnRlckNoYW5nZScsIFtfLCBpbmRleF0pO1xuXG4gICAgICAgICAgICBfLmFuaW1hdGluZyA9IGZhbHNlO1xuXG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgIF8uc2V0UG9zaXRpb24oKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBudWxsO1xuXG4gICAgICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcbiAgICAgICAgICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uaW5pdEFEQSgpO1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uQ2hhbmdlKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciAkY3VycmVudFNsaWRlID0gJChfLiRzbGlkZXMuZ2V0KF8uY3VycmVudFNsaWRlKSk7XG4gICAgICAgICAgICAgICAgICAgICRjdXJyZW50U2xpZGUuYXR0cigndGFiaW5kZXgnLCAwKS5mb2N1cygpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnByZXYgPSBTbGljay5wcm90b3R5cGUuc2xpY2tQcmV2ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdwcmV2aW91cydcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnByZXZlbnREZWZhdWx0ID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wcm9ncmVzc2l2ZUxhenlMb2FkID0gZnVuY3Rpb24oIHRyeUNvdW50ICkge1xuXG4gICAgICAgIHRyeUNvdW50ID0gdHJ5Q291bnQgfHwgMTtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICAkaW1nc1RvTG9hZCA9ICQoICdpbWdbZGF0YS1sYXp5XScsIF8uJHNsaWRlciApLFxuICAgICAgICAgICAgaW1hZ2UsXG4gICAgICAgICAgICBpbWFnZVNvdXJjZSxcbiAgICAgICAgICAgIGltYWdlU3JjU2V0LFxuICAgICAgICAgICAgaW1hZ2VTaXplcyxcbiAgICAgICAgICAgIGltYWdlVG9Mb2FkO1xuXG4gICAgICAgIGlmICggJGltZ3NUb0xvYWQubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBpbWFnZSA9ICRpbWdzVG9Mb2FkLmZpcnN0KCk7XG4gICAgICAgICAgICBpbWFnZVNvdXJjZSA9IGltYWdlLmF0dHIoJ2RhdGEtbGF6eScpO1xuICAgICAgICAgICAgaW1hZ2VTcmNTZXQgPSBpbWFnZS5hdHRyKCdkYXRhLXNyY3NldCcpO1xuICAgICAgICAgICAgaW1hZ2VTaXplcyAgPSBpbWFnZS5hdHRyKCdkYXRhLXNpemVzJykgfHwgXy4kc2xpZGVyLmF0dHIoJ2RhdGEtc2l6ZXMnKTtcbiAgICAgICAgICAgIGltYWdlVG9Mb2FkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG5cbiAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9ubG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgaWYgKGltYWdlU3JjU2V0KSB7XG4gICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc3Jjc2V0JywgaW1hZ2VTcmNTZXQgKTtcblxuICAgICAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTaXplcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc2l6ZXMnLCBpbWFnZVNpemVzICk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAuYXR0ciggJ3NyYycsIGltYWdlU291cmNlIClcbiAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2RhdGEtbGF6eSBkYXRhLXNyY3NldCBkYXRhLXNpemVzJylcbiAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICAgICAgICAgICAgICBpZiAoIF8ub3B0aW9ucy5hZGFwdGl2ZUhlaWdodCA9PT0gdHJ1ZSApIHtcbiAgICAgICAgICAgICAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZGVkJywgWyBfLCBpbWFnZSwgaW1hZ2VTb3VyY2UgXSk7XG4gICAgICAgICAgICAgICAgXy5wcm9ncmVzc2l2ZUxhenlMb2FkKCk7XG5cbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9uZXJyb3IgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIGlmICggdHJ5Q291bnQgPCAzICkge1xuXG4gICAgICAgICAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICAgICAgICAgKiB0cnkgdG8gbG9hZCB0aGUgaW1hZ2UgMyB0aW1lcyxcbiAgICAgICAgICAgICAgICAgICAgICogbGVhdmUgYSBzbGlnaHQgZGVsYXkgc28gd2UgZG9uJ3QgZ2V0XG4gICAgICAgICAgICAgICAgICAgICAqIHNlcnZlcnMgYmxvY2tpbmcgdGhlIHJlcXVlc3QuXG4gICAgICAgICAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCggdHJ5Q291bnQgKyAxICk7XG4gICAgICAgICAgICAgICAgICAgIH0sIDUwMCApO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoICdkYXRhLWxhenknIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcyggJ3NsaWNrLWxvYWRpbmcnIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcyggJ3NsaWNrLWxhenlsb2FkLWVycm9yJyApO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZEVycm9yJywgWyBfLCBpbWFnZSwgaW1hZ2VTb3VyY2UgXSk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5wcm9ncmVzc2l2ZUxhenlMb2FkKCk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIGltYWdlVG9Mb2FkLnNyYyA9IGltYWdlU291cmNlO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdhbGxJbWFnZXNMb2FkZWQnLCBbIF8gXSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZWZyZXNoID0gZnVuY3Rpb24oIGluaXRpYWxpemluZyApIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGN1cnJlbnRTbGlkZSwgbGFzdFZpc2libGVJbmRleDtcblxuICAgICAgICBsYXN0VmlzaWJsZUluZGV4ID0gXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcblxuICAgICAgICAvLyBpbiBub24taW5maW5pdGUgc2xpZGVycywgd2UgZG9uJ3Qgd2FudCB0byBnbyBwYXN0IHRoZVxuICAgICAgICAvLyBsYXN0IHZpc2libGUgaW5kZXguXG4gICAgICAgIGlmKCAhXy5vcHRpb25zLmluZmluaXRlICYmICggXy5jdXJyZW50U2xpZGUgPiBsYXN0VmlzaWJsZUluZGV4ICkpIHtcbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gbGFzdFZpc2libGVJbmRleDtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGlmIGxlc3Mgc2xpZGVzIHRoYW4gdG8gc2hvdywgZ28gdG8gc3RhcnQuXG4gICAgICAgIGlmICggXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IDA7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGN1cnJlbnRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuXG4gICAgICAgIF8uZGVzdHJveSh0cnVlKTtcblxuICAgICAgICAkLmV4dGVuZChfLCBfLmluaXRpYWxzLCB7IGN1cnJlbnRTbGlkZTogY3VycmVudFNsaWRlIH0pO1xuXG4gICAgICAgIF8uaW5pdCgpO1xuXG4gICAgICAgIGlmKCAhaW5pdGlhbGl6aW5nICkge1xuXG4gICAgICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdpbmRleCcsXG4gICAgICAgICAgICAgICAgICAgIGluZGV4OiBjdXJyZW50U2xpZGVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LCBmYWxzZSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZWdpc3RlckJyZWFrcG9pbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBicmVha3BvaW50LCBjdXJyZW50QnJlYWtwb2ludCwgbCxcbiAgICAgICAgICAgIHJlc3BvbnNpdmVTZXR0aW5ncyA9IF8ub3B0aW9ucy5yZXNwb25zaXZlIHx8IG51bGw7XG5cbiAgICAgICAgaWYgKCAkLnR5cGUocmVzcG9uc2l2ZVNldHRpbmdzKSA9PT0gJ2FycmF5JyAmJiByZXNwb25zaXZlU2V0dGluZ3MubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBfLnJlc3BvbmRUbyA9IF8ub3B0aW9ucy5yZXNwb25kVG8gfHwgJ3dpbmRvdyc7XG5cbiAgICAgICAgICAgIGZvciAoIGJyZWFrcG9pbnQgaW4gcmVzcG9uc2l2ZVNldHRpbmdzICkge1xuXG4gICAgICAgICAgICAgICAgbCA9IF8uYnJlYWtwb2ludHMubGVuZ3RoLTE7XG5cbiAgICAgICAgICAgICAgICBpZiAocmVzcG9uc2l2ZVNldHRpbmdzLmhhc093blByb3BlcnR5KGJyZWFrcG9pbnQpKSB7XG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRCcmVha3BvaW50ID0gcmVzcG9uc2l2ZVNldHRpbmdzW2JyZWFrcG9pbnRdLmJyZWFrcG9pbnQ7XG5cbiAgICAgICAgICAgICAgICAgICAgLy8gbG9vcCB0aHJvdWdoIHRoZSBicmVha3BvaW50cyBhbmQgY3V0IG91dCBhbnkgZXhpc3RpbmdcbiAgICAgICAgICAgICAgICAgICAgLy8gb25lcyB3aXRoIHRoZSBzYW1lIGJyZWFrcG9pbnQgbnVtYmVyLCB3ZSBkb24ndCB3YW50IGR1cGVzLlxuICAgICAgICAgICAgICAgICAgICB3aGlsZSggbCA+PSAwICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYoIF8uYnJlYWtwb2ludHNbbF0gJiYgXy5icmVha3BvaW50c1tsXSA9PT0gY3VycmVudEJyZWFrcG9pbnQgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50cy5zcGxpY2UobCwxKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGwtLTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludHMucHVzaChjdXJyZW50QnJlYWtwb2ludCk7XG4gICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzW2N1cnJlbnRCcmVha3BvaW50XSA9IHJlc3BvbnNpdmVTZXR0aW5nc1ticmVha3BvaW50XS5zZXR0aW5ncztcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLmJyZWFrcG9pbnRzLnNvcnQoZnVuY3Rpb24oYSwgYikge1xuICAgICAgICAgICAgICAgIHJldHVybiAoIF8ub3B0aW9ucy5tb2JpbGVGaXJzdCApID8gYS1iIDogYi1hO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZWluaXQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVzID1cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2tcbiAgICAgICAgICAgICAgICAuY2hpbGRyZW4oXy5vcHRpb25zLnNsaWRlKVxuICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stc2xpZGUnKTtcblxuICAgICAgICBfLnNsaWRlQ291bnQgPSBfLiRzbGlkZXMubGVuZ3RoO1xuXG4gICAgICAgIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgJiYgXy5jdXJyZW50U2xpZGUgIT09IDApIHtcbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5jdXJyZW50U2xpZGUgLSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gMDtcbiAgICAgICAgfVxuXG4gICAgICAgIF8ucmVnaXN0ZXJCcmVha3BvaW50cygpO1xuXG4gICAgICAgIF8uc2V0UHJvcHMoKTtcbiAgICAgICAgXy5zZXR1cEluZmluaXRlKCk7XG4gICAgICAgIF8uYnVpbGRBcnJvd3MoKTtcbiAgICAgICAgXy51cGRhdGVBcnJvd3MoKTtcbiAgICAgICAgXy5pbml0QXJyb3dFdmVudHMoKTtcbiAgICAgICAgXy5idWlsZERvdHMoKTtcbiAgICAgICAgXy51cGRhdGVEb3RzKCk7XG4gICAgICAgIF8uaW5pdERvdEV2ZW50cygpO1xuICAgICAgICBfLmNsZWFuVXBTbGlkZUV2ZW50cygpO1xuICAgICAgICBfLmluaXRTbGlkZUV2ZW50cygpO1xuXG4gICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKGZhbHNlLCB0cnVlKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25TZWxlY3QgPT09IHRydWUpIHtcbiAgICAgICAgICAgICQoXy4kc2xpZGVUcmFjaykuY2hpbGRyZW4oKS5vbignY2xpY2suc2xpY2snLCBfLnNlbGVjdEhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5zZXRTbGlkZUNsYXNzZXModHlwZW9mIF8uY3VycmVudFNsaWRlID09PSAnbnVtYmVyJyA/IF8uY3VycmVudFNsaWRlIDogMCk7XG5cbiAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuICAgICAgICBfLmZvY3VzSGFuZGxlcigpO1xuXG4gICAgICAgIF8ucGF1c2VkID0gIV8ub3B0aW9ucy5hdXRvcGxheTtcbiAgICAgICAgXy5hdXRvUGxheSgpO1xuXG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdyZUluaXQnLCBbX10pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZXNpemUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCQod2luZG93KS53aWR0aCgpICE9PSBfLndpbmRvd1dpZHRoKSB7XG4gICAgICAgICAgICBjbGVhclRpbWVvdXQoXy53aW5kb3dEZWxheSk7XG4gICAgICAgICAgICBfLndpbmRvd0RlbGF5ID0gd2luZG93LnNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgXy53aW5kb3dXaWR0aCA9ICQod2luZG93KS53aWR0aCgpO1xuICAgICAgICAgICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKCk7XG4gICAgICAgICAgICAgICAgaWYoICFfLnVuc2xpY2tlZCApIHsgXy5zZXRQb3NpdGlvbigpOyB9XG4gICAgICAgICAgICB9LCA1MCk7XG4gICAgICAgIH1cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlbW92ZVNsaWRlID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUmVtb3ZlID0gZnVuY3Rpb24oaW5kZXgsIHJlbW92ZUJlZm9yZSwgcmVtb3ZlQWxsKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICh0eXBlb2YoaW5kZXgpID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICAgIHJlbW92ZUJlZm9yZSA9IGluZGV4O1xuICAgICAgICAgICAgaW5kZXggPSByZW1vdmVCZWZvcmUgPT09IHRydWUgPyAwIDogXy5zbGlkZUNvdW50IC0gMTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGluZGV4ID0gcmVtb3ZlQmVmb3JlID09PSB0cnVlID8gLS1pbmRleCA6IGluZGV4O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8IDEgfHwgaW5kZXggPCAwIHx8IGluZGV4ID4gXy5zbGlkZUNvdW50IC0gMSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy51bmxvYWQoKTtcblxuICAgICAgICBpZiAocmVtb3ZlQWxsID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCkucmVtb3ZlKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZXEoaW5kZXgpLnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVzID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmFwcGVuZChfLiRzbGlkZXMpO1xuXG4gICAgICAgIF8uJHNsaWRlc0NhY2hlID0gXy4kc2xpZGVzO1xuXG4gICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldENTUyA9IGZ1bmN0aW9uKHBvc2l0aW9uKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgcG9zaXRpb25Qcm9wcyA9IHt9LFxuICAgICAgICAgICAgeCwgeTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcG9zaXRpb24gPSAtcG9zaXRpb247XG4gICAgICAgIH1cbiAgICAgICAgeCA9IF8ucG9zaXRpb25Qcm9wID09ICdsZWZ0JyA/IE1hdGguY2VpbChwb3NpdGlvbikgKyAncHgnIDogJzBweCc7XG4gICAgICAgIHkgPSBfLnBvc2l0aW9uUHJvcCA9PSAndG9wJyA/IE1hdGguY2VpbChwb3NpdGlvbikgKyAncHgnIDogJzBweCc7XG5cbiAgICAgICAgcG9zaXRpb25Qcm9wc1tfLnBvc2l0aW9uUHJvcF0gPSBwb3NpdGlvbjtcblxuICAgICAgICBpZiAoXy50cmFuc2Zvcm1zRW5hYmxlZCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHBvc2l0aW9uUHJvcHMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcG9zaXRpb25Qcm9wcyA9IHt9O1xuICAgICAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgcG9zaXRpb25Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUoJyArIHggKyAnLCAnICsgeSArICcpJztcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhwb3NpdGlvblByb3BzKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcG9zaXRpb25Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUzZCgnICsgeCArICcsICcgKyB5ICsgJywgMHB4KSc7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MocG9zaXRpb25Qcm9wcyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0RGltZW5zaW9ucyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kbGlzdC5jc3Moe1xuICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAoJzBweCAnICsgXy5vcHRpb25zLmNlbnRlclBhZGRpbmcpXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRsaXN0LmhlaWdodChfLiRzbGlkZXMuZmlyc3QoKS5vdXRlckhlaWdodCh0cnVlKSAqIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kbGlzdC5jc3Moe1xuICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAoXy5vcHRpb25zLmNlbnRlclBhZGRpbmcgKyAnIDBweCcpXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLmxpc3RXaWR0aCA9IF8uJGxpc3Qud2lkdGgoKTtcbiAgICAgICAgXy5saXN0SGVpZ2h0ID0gXy4kbGlzdC5oZWlnaHQoKTtcblxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlICYmIF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5zbGlkZVdpZHRoID0gTWF0aC5jZWlsKF8ubGlzdFdpZHRoIC8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLndpZHRoKE1hdGguY2VpbCgoXy5zbGlkZVdpZHRoICogXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykubGVuZ3RoKSkpO1xuXG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2sud2lkdGgoNTAwMCAqIF8uc2xpZGVDb3VudCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLnNsaWRlV2lkdGggPSBNYXRoLmNlaWwoXy5saXN0V2lkdGgpO1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5oZWlnaHQoTWF0aC5jZWlsKChfLiRzbGlkZXMuZmlyc3QoKS5vdXRlckhlaWdodCh0cnVlKSAqIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmxlbmd0aCkpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHZhciBvZmZzZXQgPSBfLiRzbGlkZXMuZmlyc3QoKS5vdXRlcldpZHRoKHRydWUpIC0gXy4kc2xpZGVzLmZpcnN0KCkud2lkdGgoKTtcbiAgICAgICAgaWYgKF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSBmYWxzZSkgXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykud2lkdGgoXy5zbGlkZVdpZHRoIC0gb2Zmc2V0KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0RmFkZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRhcmdldExlZnQ7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVhY2goZnVuY3Rpb24oaW5kZXgsIGVsZW1lbnQpIHtcbiAgICAgICAgICAgIHRhcmdldExlZnQgPSAoXy5zbGlkZVdpZHRoICogaW5kZXgpICogLTE7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICQoZWxlbWVudCkuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246ICdyZWxhdGl2ZScsXG4gICAgICAgICAgICAgICAgICAgIHJpZ2h0OiB0YXJnZXRMZWZ0LFxuICAgICAgICAgICAgICAgICAgICB0b3A6IDAsXG4gICAgICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDIsXG4gICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IDBcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJChlbGVtZW50KS5jc3Moe1xuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogJ3JlbGF0aXZlJyxcbiAgICAgICAgICAgICAgICAgICAgbGVmdDogdGFyZ2V0TGVmdCxcbiAgICAgICAgICAgICAgICAgICAgdG9wOiAwLFxuICAgICAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyLFxuICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiAwXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlcy5lcShfLmN1cnJlbnRTbGlkZSkuY3NzKHtcbiAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDEsXG4gICAgICAgICAgICBvcGFjaXR5OiAxXG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRIZWlnaHQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDEgJiYgXy5vcHRpb25zLmFkYXB0aXZlSGVpZ2h0ID09PSB0cnVlICYmIF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHZhciB0YXJnZXRIZWlnaHQgPSBfLiRzbGlkZXMuZXEoXy5jdXJyZW50U2xpZGUpLm91dGVySGVpZ2h0KHRydWUpO1xuICAgICAgICAgICAgXy4kbGlzdC5jc3MoJ2hlaWdodCcsIHRhcmdldEhlaWdodCk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0T3B0aW9uID1cbiAgICBTbGljay5wcm90b3R5cGUuc2xpY2tTZXRPcHRpb24gPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAvKipcbiAgICAgICAgICogYWNjZXB0cyBhcmd1bWVudHMgaW4gZm9ybWF0IG9mOlxuICAgICAgICAgKlxuICAgICAgICAgKiAgLSBmb3IgY2hhbmdpbmcgYSBzaW5nbGUgb3B0aW9uJ3MgdmFsdWU6XG4gICAgICAgICAqICAgICAuc2xpY2soXCJzZXRPcHRpb25cIiwgb3B0aW9uLCB2YWx1ZSwgcmVmcmVzaCApXG4gICAgICAgICAqXG4gICAgICAgICAqICAtIGZvciBjaGFuZ2luZyBhIHNldCBvZiByZXNwb25zaXZlIG9wdGlvbnM6XG4gICAgICAgICAqICAgICAuc2xpY2soXCJzZXRPcHRpb25cIiwgJ3Jlc3BvbnNpdmUnLCBbe30sIC4uLl0sIHJlZnJlc2ggKVxuICAgICAgICAgKlxuICAgICAgICAgKiAgLSBmb3IgdXBkYXRpbmcgbXVsdGlwbGUgdmFsdWVzIGF0IG9uY2UgKG5vdCByZXNwb25zaXZlKVxuICAgICAgICAgKiAgICAgLnNsaWNrKFwic2V0T3B0aW9uXCIsIHsgJ29wdGlvbic6IHZhbHVlLCAuLi4gfSwgcmVmcmVzaCApXG4gICAgICAgICAqL1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgbCwgaXRlbSwgb3B0aW9uLCB2YWx1ZSwgcmVmcmVzaCA9IGZhbHNlLCB0eXBlO1xuXG4gICAgICAgIGlmKCAkLnR5cGUoIGFyZ3VtZW50c1swXSApID09PSAnb2JqZWN0JyApIHtcblxuICAgICAgICAgICAgb3B0aW9uID0gIGFyZ3VtZW50c1swXTtcbiAgICAgICAgICAgIHJlZnJlc2ggPSBhcmd1bWVudHNbMV07XG4gICAgICAgICAgICB0eXBlID0gJ211bHRpcGxlJztcblxuICAgICAgICB9IGVsc2UgaWYgKCAkLnR5cGUoIGFyZ3VtZW50c1swXSApID09PSAnc3RyaW5nJyApIHtcblxuICAgICAgICAgICAgb3B0aW9uID0gIGFyZ3VtZW50c1swXTtcbiAgICAgICAgICAgIHZhbHVlID0gYXJndW1lbnRzWzFdO1xuICAgICAgICAgICAgcmVmcmVzaCA9IGFyZ3VtZW50c1syXTtcblxuICAgICAgICAgICAgaWYgKCBhcmd1bWVudHNbMF0gPT09ICdyZXNwb25zaXZlJyAmJiAkLnR5cGUoIGFyZ3VtZW50c1sxXSApID09PSAnYXJyYXknICkge1xuXG4gICAgICAgICAgICAgICAgdHlwZSA9ICdyZXNwb25zaXZlJztcblxuICAgICAgICAgICAgfSBlbHNlIGlmICggdHlwZW9mIGFyZ3VtZW50c1sxXSAhPT0gJ3VuZGVmaW5lZCcgKSB7XG5cbiAgICAgICAgICAgICAgICB0eXBlID0gJ3NpbmdsZSc7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCB0eXBlID09PSAnc2luZ2xlJyApIHtcblxuICAgICAgICAgICAgXy5vcHRpb25zW29wdGlvbl0gPSB2YWx1ZTtcblxuXG4gICAgICAgIH0gZWxzZSBpZiAoIHR5cGUgPT09ICdtdWx0aXBsZScgKSB7XG5cbiAgICAgICAgICAgICQuZWFjaCggb3B0aW9uICwgZnVuY3Rpb24oIG9wdCwgdmFsICkge1xuXG4gICAgICAgICAgICAgICAgXy5vcHRpb25zW29wdF0gPSB2YWw7XG5cbiAgICAgICAgICAgIH0pO1xuXG5cbiAgICAgICAgfSBlbHNlIGlmICggdHlwZSA9PT0gJ3Jlc3BvbnNpdmUnICkge1xuXG4gICAgICAgICAgICBmb3IgKCBpdGVtIGluIHZhbHVlICkge1xuXG4gICAgICAgICAgICAgICAgaWYoICQudHlwZSggXy5vcHRpb25zLnJlc3BvbnNpdmUgKSAhPT0gJ2FycmF5JyApIHtcblxuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZSA9IFsgdmFsdWVbaXRlbV0gXTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgbCA9IF8ub3B0aW9ucy5yZXNwb25zaXZlLmxlbmd0aC0xO1xuXG4gICAgICAgICAgICAgICAgICAgIC8vIGxvb3AgdGhyb3VnaCB0aGUgcmVzcG9uc2l2ZSBvYmplY3QgYW5kIHNwbGljZSBvdXQgZHVwbGljYXRlcy5cbiAgICAgICAgICAgICAgICAgICAgd2hpbGUoIGwgPj0gMCApIHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgaWYoIF8ub3B0aW9ucy5yZXNwb25zaXZlW2xdLmJyZWFrcG9pbnQgPT09IHZhbHVlW2l0ZW1dLmJyZWFrcG9pbnQgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZS5zcGxpY2UobCwxKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICBsLS07XG5cbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlLnB1c2goIHZhbHVlW2l0ZW1dICk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCByZWZyZXNoICkge1xuXG4gICAgICAgICAgICBfLnVubG9hZCgpO1xuICAgICAgICAgICAgXy5yZWluaXQoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldFBvc2l0aW9uID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uc2V0RGltZW5zaW9ucygpO1xuXG4gICAgICAgIF8uc2V0SGVpZ2h0KCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5zZXRDU1MoXy5nZXRMZWZ0KF8uY3VycmVudFNsaWRlKSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLnNldEZhZGUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdzZXRQb3NpdGlvbicsIFtfXSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldFByb3BzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYm9keVN0eWxlID0gZG9jdW1lbnQuYm9keS5zdHlsZTtcblxuICAgICAgICBfLnBvc2l0aW9uUHJvcCA9IF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gdHJ1ZSA/ICd0b3AnIDogJ2xlZnQnO1xuXG4gICAgICAgIGlmIChfLnBvc2l0aW9uUHJvcCA9PT0gJ3RvcCcpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stdmVydGljYWwnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2stdmVydGljYWwnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChib2R5U3R5bGUuV2Via2l0VHJhbnNpdGlvbiAhPT0gdW5kZWZpbmVkIHx8XG4gICAgICAgICAgICBib2R5U3R5bGUuTW96VHJhbnNpdGlvbiAhPT0gdW5kZWZpbmVkIHx8XG4gICAgICAgICAgICBib2R5U3R5bGUubXNUcmFuc2l0aW9uICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudXNlQ1NTID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5jc3NUcmFuc2l0aW9ucyA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5mYWRlICkge1xuICAgICAgICAgICAgaWYgKCB0eXBlb2YgXy5vcHRpb25zLnpJbmRleCA9PT0gJ251bWJlcicgKSB7XG4gICAgICAgICAgICAgICAgaWYoIF8ub3B0aW9ucy56SW5kZXggPCAzICkge1xuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMuekluZGV4ID0gMztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIF8ub3B0aW9ucy56SW5kZXggPSBfLmRlZmF1bHRzLnpJbmRleDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChib2R5U3R5bGUuT1RyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ09UcmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJy1vLXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ09UcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUucGVyc3BlY3RpdmVQcm9wZXJ0eSA9PT0gdW5kZWZpbmVkICYmIGJvZHlTdHlsZS53ZWJraXRQZXJzcGVjdGl2ZSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5Nb3pUcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICdNb3pUcmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJy1tb3otdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnTW96VHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLnBlcnNwZWN0aXZlUHJvcGVydHkgPT09IHVuZGVmaW5lZCAmJiBib2R5U3R5bGUuTW96UGVyc3BlY3RpdmUgPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUud2Via2l0VHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnd2Via2l0VHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctd2Via2l0LXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ3dlYmtpdFRyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5wZXJzcGVjdGl2ZVByb3BlcnR5ID09PSB1bmRlZmluZWQgJiYgYm9keVN0eWxlLndlYmtpdFBlcnNwZWN0aXZlID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLm1zVHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnbXNUcmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJy1tcy10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICdtc1RyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5tc1RyYW5zZm9ybSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS50cmFuc2Zvcm0gIT09IHVuZGVmaW5lZCAmJiBfLmFuaW1UeXBlICE9PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICd0cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJ3RyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ3RyYW5zaXRpb24nO1xuICAgICAgICB9XG4gICAgICAgIF8udHJhbnNmb3Jtc0VuYWJsZWQgPSBfLm9wdGlvbnMudXNlVHJhbnNmb3JtICYmIChfLmFuaW1UeXBlICE9PSBudWxsICYmIF8uYW5pbVR5cGUgIT09IGZhbHNlKTtcbiAgICB9O1xuXG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0U2xpZGVDbGFzc2VzID0gZnVuY3Rpb24oaW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBjZW50ZXJPZmZzZXQsIGFsbFNsaWRlcywgaW5kZXhPZmZzZXQsIHJlbWFpbmRlcjtcblxuICAgICAgICBhbGxTbGlkZXMgPSBfLiRzbGlkZXJcbiAgICAgICAgICAgIC5maW5kKCcuc2xpY2stc2xpZGUnKVxuICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1hY3RpdmUgc2xpY2stY2VudGVyIHNsaWNrLWN1cnJlbnQnKVxuICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ3RydWUnKTtcblxuICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgIC5lcShpbmRleClcbiAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stY3VycmVudCcpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICB2YXIgZXZlbkNvZWYgPSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICUgMiA9PT0gMCA/IDEgOiAwO1xuXG4gICAgICAgICAgICBjZW50ZXJPZmZzZXQgPSBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICAgICAgaWYgKGluZGV4ID49IGNlbnRlck9mZnNldCAmJiBpbmRleCA8PSAoXy5zbGlkZUNvdW50IC0gMSkgLSBjZW50ZXJPZmZzZXQpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXggLSBjZW50ZXJPZmZzZXQgKyBldmVuQ29lZiwgaW5kZXggKyBjZW50ZXJPZmZzZXQgKyAxKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGluZGV4T2Zmc2V0ID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIGluZGV4O1xuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleE9mZnNldCAtIGNlbnRlck9mZnNldCArIDEgKyBldmVuQ29lZiwgaW5kZXhPZmZzZXQgKyBjZW50ZXJPZmZzZXQgKyAyKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoaW5kZXggPT09IDApIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5lcShhbGxTbGlkZXMubGVuZ3RoIC0gMSAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWNlbnRlcicpO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChpbmRleCA9PT0gXy5zbGlkZUNvdW50IC0gMSkge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLmVxKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWNlbnRlcicpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgIC5lcShpbmRleClcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWNlbnRlcicpO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIGlmIChpbmRleCA+PSAwICYmIGluZGV4IDw9IChfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSkge1xuXG4gICAgICAgICAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleCwgaW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKGFsbFNsaWRlcy5sZW5ndGggPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICByZW1haW5kZXIgPSBfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICAgICAgICAgIGluZGV4T2Zmc2V0ID0gXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlID8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIGluZGV4IDogaW5kZXg7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgJiYgKF8uc2xpZGVDb3VudCAtIGluZGV4KSA8IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleE9mZnNldCAtIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gcmVtYWluZGVyKSwgaW5kZXhPZmZzZXQgKyByZW1haW5kZXIpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXhPZmZzZXQsIGluZGV4T2Zmc2V0ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMubGF6eUxvYWQgPT09ICdvbmRlbWFuZCcgfHwgXy5vcHRpb25zLmxhenlMb2FkID09PSAnYW50aWNpcGF0ZWQnKSB7XG4gICAgICAgICAgICBfLmxhenlMb2FkKCk7XG4gICAgICAgIH1cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldHVwSW5maW5pdGUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBpLCBzbGlkZUluZGV4LCBpbmZpbml0ZUNvdW50O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5vcHRpb25zLmNlbnRlck1vZGUgPSBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUgJiYgXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgIHNsaWRlSW5kZXggPSBudWxsO1xuXG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGluZmluaXRlQ291bnQgPSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgMTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZUNvdW50ID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBmb3IgKGkgPSBfLnNsaWRlQ291bnQ7IGkgPiAoXy5zbGlkZUNvdW50IC1cbiAgICAgICAgICAgICAgICAgICAgICAgIGluZmluaXRlQ291bnQpOyBpIC09IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgc2xpZGVJbmRleCA9IGkgLSAxO1xuICAgICAgICAgICAgICAgICAgICAkKF8uJHNsaWRlc1tzbGlkZUluZGV4XSkuY2xvbmUodHJ1ZSkuYXR0cignaWQnLCAnJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdkYXRhLXNsaWNrLWluZGV4Jywgc2xpZGVJbmRleCAtIF8uc2xpZGVDb3VudClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5wcmVwZW5kVG8oXy4kc2xpZGVUcmFjaykuYWRkQ2xhc3MoJ3NsaWNrLWNsb25lZCcpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBmb3IgKGkgPSAwOyBpIDwgaW5maW5pdGVDb3VudCAgKyBfLnNsaWRlQ291bnQ7IGkgKz0gMSkge1xuICAgICAgICAgICAgICAgICAgICBzbGlkZUluZGV4ID0gaTtcbiAgICAgICAgICAgICAgICAgICAgJChfLiRzbGlkZXNbc2xpZGVJbmRleF0pLmNsb25lKHRydWUpLmF0dHIoJ2lkJywgJycpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1zbGljay1pbmRleCcsIHNsaWRlSW5kZXggKyBfLnNsaWRlQ291bnQpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXBwZW5kVG8oXy4kc2xpZGVUcmFjaykuYWRkQ2xhc3MoJ3NsaWNrLWNsb25lZCcpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1jbG9uZWQnKS5maW5kKCdbaWRdJykuZWFjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKCdpZCcsICcnKTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW50ZXJydXB0ID0gZnVuY3Rpb24oIHRvZ2dsZSApIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYoICF0b2dnbGUgKSB7XG4gICAgICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgIH1cbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IHRvZ2dsZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2VsZWN0SGFuZGxlciA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIHZhciB0YXJnZXRFbGVtZW50ID1cbiAgICAgICAgICAgICQoZXZlbnQudGFyZ2V0KS5pcygnLnNsaWNrLXNsaWRlJykgP1xuICAgICAgICAgICAgICAgICQoZXZlbnQudGFyZ2V0KSA6XG4gICAgICAgICAgICAgICAgJChldmVudC50YXJnZXQpLnBhcmVudHMoJy5zbGljay1zbGlkZScpO1xuXG4gICAgICAgIHZhciBpbmRleCA9IHBhcnNlSW50KHRhcmdldEVsZW1lbnQuYXR0cignZGF0YS1zbGljay1pbmRleCcpKTtcblxuICAgICAgICBpZiAoIWluZGV4KSBpbmRleCA9IDA7XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKGluZGV4LCBmYWxzZSwgdHJ1ZSk7XG4gICAgICAgICAgICByZXR1cm47XG5cbiAgICAgICAgfVxuXG4gICAgICAgIF8uc2xpZGVIYW5kbGVyKGluZGV4KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2xpZGVIYW5kbGVyID0gZnVuY3Rpb24oaW5kZXgsIHN5bmMsIGRvbnRBbmltYXRlKSB7XG5cbiAgICAgICAgdmFyIHRhcmdldFNsaWRlLCBhbmltU2xpZGUsIG9sZFNsaWRlLCBzbGlkZUxlZnQsIHRhcmdldExlZnQgPSBudWxsLFxuICAgICAgICAgICAgXyA9IHRoaXMsIG5hdlRhcmdldDtcblxuICAgICAgICBzeW5jID0gc3luYyB8fCBmYWxzZTtcblxuICAgICAgICBpZiAoXy5hbmltYXRpbmcgPT09IHRydWUgJiYgXy5vcHRpb25zLndhaXRGb3JBbmltYXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUgJiYgXy5jdXJyZW50U2xpZGUgPT09IGluZGV4KSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc3luYyA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uYXNOYXZGb3IoaW5kZXgpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGFyZ2V0U2xpZGUgPSBpbmRleDtcbiAgICAgICAgdGFyZ2V0TGVmdCA9IF8uZ2V0TGVmdCh0YXJnZXRTbGlkZSk7XG4gICAgICAgIHNsaWRlTGVmdCA9IF8uZ2V0TGVmdChfLmN1cnJlbnRTbGlkZSk7XG5cbiAgICAgICAgXy5jdXJyZW50TGVmdCA9IF8uc3dpcGVMZWZ0ID09PSBudWxsID8gc2xpZGVMZWZ0IDogXy5zd2lwZUxlZnQ7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IGZhbHNlICYmIChpbmRleCA8IDAgfHwgaW5kZXggPiBfLmdldERvdENvdW50KCkgKiBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLmFuaW1hdGVTbGlkZShzbGlkZUxlZnQsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgJiYgKGluZGV4IDwgMCB8fCBpbmRleCA+IChfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpKSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hbmltYXRlU2xpZGUoc2xpZGVMZWZ0LCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmF1dG9wbGF5ICkge1xuICAgICAgICAgICAgY2xlYXJJbnRlcnZhbChfLmF1dG9QbGF5VGltZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRhcmdldFNsaWRlIDwgMCkge1xuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCkge1xuICAgICAgICAgICAgICAgIGFuaW1TbGlkZSA9IF8uc2xpZGVDb3VudCAtIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSBfLnNsaWRlQ291bnQgKyB0YXJnZXRTbGlkZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmICh0YXJnZXRTbGlkZSA+PSBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSAwO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSB0YXJnZXRTbGlkZSAtIF8uc2xpZGVDb3VudDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGFuaW1TbGlkZSA9IHRhcmdldFNsaWRlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5hbmltYXRpbmcgPSB0cnVlO1xuXG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdiZWZvcmVDaGFuZ2UnLCBbXywgXy5jdXJyZW50U2xpZGUsIGFuaW1TbGlkZV0pO1xuXG4gICAgICAgIG9sZFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG4gICAgICAgIF8uY3VycmVudFNsaWRlID0gYW5pbVNsaWRlO1xuXG4gICAgICAgIF8uc2V0U2xpZGVDbGFzc2VzKF8uY3VycmVudFNsaWRlKTtcblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hc05hdkZvciApIHtcblxuICAgICAgICAgICAgbmF2VGFyZ2V0ID0gXy5nZXROYXZUYXJnZXQoKTtcbiAgICAgICAgICAgIG5hdlRhcmdldCA9IG5hdlRhcmdldC5zbGljaygnZ2V0U2xpY2snKTtcblxuICAgICAgICAgICAgaWYgKCBuYXZUYXJnZXQuc2xpZGVDb3VudCA8PSBuYXZUYXJnZXQub3B0aW9ucy5zbGlkZXNUb1Nob3cgKSB7XG4gICAgICAgICAgICAgICAgbmF2VGFyZ2V0LnNldFNsaWRlQ2xhc3NlcyhfLmN1cnJlbnRTbGlkZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIF8udXBkYXRlRG90cygpO1xuICAgICAgICBfLnVwZGF0ZUFycm93cygpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlKSB7XG5cbiAgICAgICAgICAgICAgICBfLmZhZGVTbGlkZU91dChvbGRTbGlkZSk7XG5cbiAgICAgICAgICAgICAgICBfLmZhZGVTbGlkZShhbmltU2xpZGUsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKGFuaW1TbGlkZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBfLmFuaW1hdGVIZWlnaHQoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLmFuaW1hdGVTbGlkZSh0YXJnZXRMZWZ0LCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN0YXJ0TG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5oaWRlKCk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cuaGlkZSgpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRkb3RzLmhpZGUoKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVyLmFkZENsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlRGlyZWN0aW9uID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIHhEaXN0LCB5RGlzdCwgciwgc3dpcGVBbmdsZSwgXyA9IHRoaXM7XG5cbiAgICAgICAgeERpc3QgPSBfLnRvdWNoT2JqZWN0LnN0YXJ0WCAtIF8udG91Y2hPYmplY3QuY3VyWDtcbiAgICAgICAgeURpc3QgPSBfLnRvdWNoT2JqZWN0LnN0YXJ0WSAtIF8udG91Y2hPYmplY3QuY3VyWTtcbiAgICAgICAgciA9IE1hdGguYXRhbjIoeURpc3QsIHhEaXN0KTtcblxuICAgICAgICBzd2lwZUFuZ2xlID0gTWF0aC5yb3VuZChyICogMTgwIC8gTWF0aC5QSSk7XG4gICAgICAgIGlmIChzd2lwZUFuZ2xlIDwgMCkge1xuICAgICAgICAgICAgc3dpcGVBbmdsZSA9IDM2MCAtIE1hdGguYWJzKHN3aXBlQW5nbGUpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKChzd2lwZUFuZ2xlIDw9IDQ1KSAmJiAoc3dpcGVBbmdsZSA+PSAwKSkge1xuICAgICAgICAgICAgcmV0dXJuIChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/ICdsZWZ0JyA6ICdyaWdodCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmICgoc3dpcGVBbmdsZSA8PSAzNjApICYmIChzd2lwZUFuZ2xlID49IDMxNSkpIHtcbiAgICAgICAgICAgIHJldHVybiAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAnbGVmdCcgOiAncmlnaHQnKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPj0gMTM1KSAmJiAoc3dpcGVBbmdsZSA8PSAyMjUpKSB7XG4gICAgICAgICAgICByZXR1cm4gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gJ3JpZ2h0JyA6ICdsZWZ0Jyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmICgoc3dpcGVBbmdsZSA+PSAzNSkgJiYgKHN3aXBlQW5nbGUgPD0gMTM1KSkge1xuICAgICAgICAgICAgICAgIHJldHVybiAnZG93bic7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiAndXAnO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuICd2ZXJ0aWNhbCc7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlRW5kID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBzbGlkZUNvdW50LFxuICAgICAgICAgICAgZGlyZWN0aW9uO1xuXG4gICAgICAgIF8uZHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgICAgXy5zd2lwaW5nID0gZmFsc2U7XG5cbiAgICAgICAgaWYgKF8uc2Nyb2xsaW5nKSB7XG4gICAgICAgICAgICBfLnNjcm9sbGluZyA9IGZhbHNlO1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuICAgICAgICBfLnNob3VsZENsaWNrID0gKCBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID4gMTAgKSA/IGZhbHNlIDogdHJ1ZTtcblxuICAgICAgICBpZiAoIF8udG91Y2hPYmplY3QuY3VyWCA9PT0gdW5kZWZpbmVkICkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LmVkZ2VIaXQgPT09IHRydWUgKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignZWRnZScsIFtfLCBfLnN3aXBlRGlyZWN0aW9uKCkgXSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPj0gXy50b3VjaE9iamVjdC5taW5Td2lwZSApIHtcblxuICAgICAgICAgICAgZGlyZWN0aW9uID0gXy5zd2lwZURpcmVjdGlvbigpO1xuXG4gICAgICAgICAgICBzd2l0Y2ggKCBkaXJlY3Rpb24gKSB7XG5cbiAgICAgICAgICAgICAgICBjYXNlICdsZWZ0JzpcbiAgICAgICAgICAgICAgICBjYXNlICdkb3duJzpcblxuICAgICAgICAgICAgICAgICAgICBzbGlkZUNvdW50ID1cbiAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY2hlY2tOYXZpZ2FibGUoIF8uY3VycmVudFNsaWRlICsgXy5nZXRTbGlkZUNvdW50KCkgKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgKyBfLmdldFNsaWRlQ291bnQoKTtcblxuICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnREaXJlY3Rpb24gPSAwO1xuXG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICAgICAgY2FzZSAncmlnaHQnOlxuICAgICAgICAgICAgICAgIGNhc2UgJ3VwJzpcblxuICAgICAgICAgICAgICAgICAgICBzbGlkZUNvdW50ID1cbiAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY2hlY2tOYXZpZ2FibGUoIF8uY3VycmVudFNsaWRlIC0gXy5nZXRTbGlkZUNvdW50KCkgKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgLSBfLmdldFNsaWRlQ291bnQoKTtcblxuICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnREaXJlY3Rpb24gPSAxO1xuXG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICAgICAgZGVmYXVsdDpcblxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmKCBkaXJlY3Rpb24gIT0gJ3ZlcnRpY2FsJyApIHtcblxuICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKCBzbGlkZUNvdW50ICk7XG4gICAgICAgICAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdzd2lwZScsIFtfLCBkaXJlY3Rpb24gXSk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBpZiAoIF8udG91Y2hPYmplY3Quc3RhcnRYICE9PSBfLnRvdWNoT2JqZWN0LmN1clggKSB7XG5cbiAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlciggXy5jdXJyZW50U2xpZGUgKTtcbiAgICAgICAgICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlSGFuZGxlciA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICgoXy5vcHRpb25zLnN3aXBlID09PSBmYWxzZSkgfHwgKCdvbnRvdWNoZW5kJyBpbiBkb2N1bWVudCAmJiBfLm9wdGlvbnMuc3dpcGUgPT09IGZhbHNlKSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5kcmFnZ2FibGUgPT09IGZhbHNlICYmIGV2ZW50LnR5cGUuaW5kZXhPZignbW91c2UnKSAhPT0gLTEpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udG91Y2hPYmplY3QuZmluZ2VyQ291bnQgPSBldmVudC5vcmlnaW5hbEV2ZW50ICYmIGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlcyAhPT0gdW5kZWZpbmVkID9cbiAgICAgICAgICAgIGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlcy5sZW5ndGggOiAxO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3QubWluU3dpcGUgPSBfLmxpc3RXaWR0aCAvIF8ub3B0aW9uc1xuICAgICAgICAgICAgLnRvdWNoVGhyZXNob2xkO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnRvdWNoT2JqZWN0Lm1pblN3aXBlID0gXy5saXN0SGVpZ2h0IC8gXy5vcHRpb25zXG4gICAgICAgICAgICAgICAgLnRvdWNoVGhyZXNob2xkO1xuICAgICAgICB9XG5cbiAgICAgICAgc3dpdGNoIChldmVudC5kYXRhLmFjdGlvbikge1xuXG4gICAgICAgICAgICBjYXNlICdzdGFydCc6XG4gICAgICAgICAgICAgICAgXy5zd2lwZVN0YXJ0KGV2ZW50KTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnbW92ZSc6XG4gICAgICAgICAgICAgICAgXy5zd2lwZU1vdmUoZXZlbnQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlICdlbmQnOlxuICAgICAgICAgICAgICAgIF8uc3dpcGVFbmQoZXZlbnQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVNb3ZlID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBlZGdlV2FzSGl0ID0gZmFsc2UsXG4gICAgICAgICAgICBjdXJMZWZ0LCBzd2lwZURpcmVjdGlvbiwgc3dpcGVMZW5ndGgsIHBvc2l0aW9uT2Zmc2V0LCB0b3VjaGVzLCB2ZXJ0aWNhbFN3aXBlTGVuZ3RoO1xuXG4gICAgICAgIHRvdWNoZXMgPSBldmVudC5vcmlnaW5hbEV2ZW50ICE9PSB1bmRlZmluZWQgPyBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMgOiBudWxsO1xuXG4gICAgICAgIGlmICghXy5kcmFnZ2luZyB8fCBfLnNjcm9sbGluZyB8fCB0b3VjaGVzICYmIHRvdWNoZXMubGVuZ3RoICE9PSAxKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBjdXJMZWZ0ID0gXy5nZXRMZWZ0KF8uY3VycmVudFNsaWRlKTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0LmN1clggPSB0b3VjaGVzICE9PSB1bmRlZmluZWQgPyB0b3VjaGVzWzBdLnBhZ2VYIDogZXZlbnQuY2xpZW50WDtcbiAgICAgICAgXy50b3VjaE9iamVjdC5jdXJZID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlc1swXS5wYWdlWSA6IGV2ZW50LmNsaWVudFk7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA9IE1hdGgucm91bmQoTWF0aC5zcXJ0KFxuICAgICAgICAgICAgTWF0aC5wb3coXy50b3VjaE9iamVjdC5jdXJYIC0gXy50b3VjaE9iamVjdC5zdGFydFgsIDIpKSk7XG5cbiAgICAgICAgdmVydGljYWxTd2lwZUxlbmd0aCA9IE1hdGgucm91bmQoTWF0aC5zcXJ0KFxuICAgICAgICAgICAgTWF0aC5wb3coXy50b3VjaE9iamVjdC5jdXJZIC0gXy50b3VjaE9iamVjdC5zdGFydFksIDIpKSk7XG5cbiAgICAgICAgaWYgKCFfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nICYmICFfLnN3aXBpbmcgJiYgdmVydGljYWxTd2lwZUxlbmd0aCA+IDQpIHtcbiAgICAgICAgICAgIF8uc2Nyb2xsaW5nID0gdHJ1ZTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID0gdmVydGljYWxTd2lwZUxlbmd0aDtcbiAgICAgICAgfVxuXG4gICAgICAgIHN3aXBlRGlyZWN0aW9uID0gXy5zd2lwZURpcmVjdGlvbigpO1xuXG4gICAgICAgIGlmIChldmVudC5vcmlnaW5hbEV2ZW50ICE9PSB1bmRlZmluZWQgJiYgXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA+IDQpIHtcbiAgICAgICAgICAgIF8uc3dpcGluZyA9IHRydWU7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgcG9zaXRpb25PZmZzZXQgPSAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAxIDogLTEpICogKF8udG91Y2hPYmplY3QuY3VyWCA+IF8udG91Y2hPYmplY3Quc3RhcnRYID8gMSA6IC0xKTtcbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHBvc2l0aW9uT2Zmc2V0ID0gXy50b3VjaE9iamVjdC5jdXJZID4gXy50b3VjaE9iamVjdC5zdGFydFkgPyAxIDogLTE7XG4gICAgICAgIH1cblxuXG4gICAgICAgIHN3aXBlTGVuZ3RoID0gXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aDtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0LmVkZ2VIaXQgPSBmYWxzZTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgaWYgKChfLmN1cnJlbnRTbGlkZSA9PT0gMCAmJiBzd2lwZURpcmVjdGlvbiA9PT0gJ3JpZ2h0JykgfHwgKF8uY3VycmVudFNsaWRlID49IF8uZ2V0RG90Q291bnQoKSAmJiBzd2lwZURpcmVjdGlvbiA9PT0gJ2xlZnQnKSkge1xuICAgICAgICAgICAgICAgIHN3aXBlTGVuZ3RoID0gXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCAqIF8ub3B0aW9ucy5lZGdlRnJpY3Rpb247XG4gICAgICAgICAgICAgICAgXy50b3VjaE9iamVjdC5lZGdlSGl0ID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IGN1ckxlZnQgKyBzd2lwZUxlbmd0aCAqIHBvc2l0aW9uT2Zmc2V0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBjdXJMZWZ0ICsgKHN3aXBlTGVuZ3RoICogKF8uJGxpc3QuaGVpZ2h0KCkgLyBfLmxpc3RXaWR0aCkpICogcG9zaXRpb25PZmZzZXQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gY3VyTGVmdCArIHN3aXBlTGVuZ3RoICogcG9zaXRpb25PZmZzZXQ7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUgfHwgXy5vcHRpb25zLnRvdWNoTW92ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLmFuaW1hdGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBudWxsO1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5zZXRDU1MoXy5zd2lwZUxlZnQpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZVN0YXJ0ID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0b3VjaGVzO1xuXG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSB0cnVlO1xuXG4gICAgICAgIGlmIChfLnRvdWNoT2JqZWN0LmZpbmdlckNvdW50ICE9PSAxIHx8IF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZXZlbnQub3JpZ2luYWxFdmVudCAhPT0gdW5kZWZpbmVkICYmIGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlcyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICB0b3VjaGVzID0gZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzWzBdO1xuICAgICAgICB9XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5zdGFydFggPSBfLnRvdWNoT2JqZWN0LmN1clggPSB0b3VjaGVzICE9PSB1bmRlZmluZWQgPyB0b3VjaGVzLnBhZ2VYIDogZXZlbnQuY2xpZW50WDtcbiAgICAgICAgXy50b3VjaE9iamVjdC5zdGFydFkgPSBfLnRvdWNoT2JqZWN0LmN1clkgPSB0b3VjaGVzICE9PSB1bmRlZmluZWQgPyB0b3VjaGVzLnBhZ2VZIDogZXZlbnQuY2xpZW50WTtcblxuICAgICAgICBfLmRyYWdnaW5nID0gdHJ1ZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudW5maWx0ZXJTbGlkZXMgPSBTbGljay5wcm90b3R5cGUuc2xpY2tVbmZpbHRlciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy4kc2xpZGVzQ2FjaGUgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgXy51bmxvYWQoKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZS5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcblxuICAgICAgICAgICAgXy5yZWluaXQoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVubG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICAkKCcuc2xpY2stY2xvbmVkJywgXy4kc2xpZGVyKS5yZW1vdmUoKTtcblxuICAgICAgICBpZiAoXy4kZG90cykge1xuICAgICAgICAgICAgXy4kZG90cy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLiRwcmV2QXJyb3cgJiYgXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5wcmV2QXJyb3cpKSB7XG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy4kbmV4dEFycm93ICYmIF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMubmV4dEFycm93KSkge1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLXNsaWRlIHNsaWNrLWFjdGl2ZSBzbGljay12aXNpYmxlIHNsaWNrLWN1cnJlbnQnKVxuICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ3RydWUnKVxuICAgICAgICAgICAgLmNzcygnd2lkdGgnLCAnJyk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVuc2xpY2sgPSBmdW5jdGlvbihmcm9tQnJlYWtwb2ludCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ3Vuc2xpY2snLCBbXywgZnJvbUJyZWFrcG9pbnRdKTtcbiAgICAgICAgXy5kZXN0cm95KCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVwZGF0ZUFycm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGNlbnRlck9mZnNldDtcblxuICAgICAgICBjZW50ZXJPZmZzZXQgPSBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKTtcblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiZcbiAgICAgICAgICAgIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgJiZcbiAgICAgICAgICAgICFfLm9wdGlvbnMuaW5maW5pdGUgKSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuXG4gICAgICAgICAgICBpZiAoXy5jdXJyZW50U2xpZGUgPT09IDApIHtcblxuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5hZGRDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ3RydWUnKTtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKF8uY3VycmVudFNsaWRlID49IF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgLSAxICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudXBkYXRlRG90cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy4kZG90cyAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICBfLiRkb3RzXG4gICAgICAgICAgICAgICAgLmZpbmQoJ2xpJylcbiAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuZW5kKCk7XG5cbiAgICAgICAgICAgIF8uJGRvdHNcbiAgICAgICAgICAgICAgICAuZmluZCgnbGknKVxuICAgICAgICAgICAgICAgIC5lcShNYXRoLmZsb29yKF8uY3VycmVudFNsaWRlIC8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSlcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudmlzaWJpbGl0eSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcblxuICAgICAgICAgICAgaWYgKCBkb2N1bWVudFtfLmhpZGRlbl0gKSB7XG5cbiAgICAgICAgICAgICAgICBfLmludGVycnVwdGVkID0gdHJ1ZTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICAkLmZuLnNsaWNrID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIG9wdCA9IGFyZ3VtZW50c1swXSxcbiAgICAgICAgICAgIGFyZ3MgPSBBcnJheS5wcm90b3R5cGUuc2xpY2UuY2FsbChhcmd1bWVudHMsIDEpLFxuICAgICAgICAgICAgbCA9IF8ubGVuZ3RoLFxuICAgICAgICAgICAgaSxcbiAgICAgICAgICAgIHJldDtcbiAgICAgICAgZm9yIChpID0gMDsgaSA8IGw7IGkrKykge1xuICAgICAgICAgICAgaWYgKHR5cGVvZiBvcHQgPT0gJ29iamVjdCcgfHwgdHlwZW9mIG9wdCA9PSAndW5kZWZpbmVkJylcbiAgICAgICAgICAgICAgICBfW2ldLnNsaWNrID0gbmV3IFNsaWNrKF9baV0sIG9wdCk7XG4gICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgcmV0ID0gX1tpXS5zbGlja1tvcHRdLmFwcGx5KF9baV0uc2xpY2ssIGFyZ3MpO1xuICAgICAgICAgICAgaWYgKHR5cGVvZiByZXQgIT0gJ3VuZGVmaW5lZCcpIHJldHVybiByZXQ7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIF87XG4gICAgfTtcblxufSkpO1xuIiwiaW1wb3J0ICQgZnJvbSBcImpxdWVyeVwiO1xuaW1wb3J0IFwianF1ZXJ5LXVpL3VpL3dpZGdldHMvdGFic1wiO1xuaW1wb3J0IFwic2xpY2stY2Fyb3VzZWxcIjtcbmltcG9ydCBvYmplY3RGaXRJbWFnZXMgZnJvbSBcIm9iamVjdC1maXQtaW1hZ2VzXCI7XG5cbiQoZG9jdW1lbnQpLm9uKFwiY2xpY2tcIiwgJ2FbaHJlZl49XCIjXCJdJywgZnVuY3Rpb24gKGV2ZW50KSB7XG4gIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgJChcImh0bWwsIGJvZHlcIikuYW5pbWF0ZShcbiAgICB7XG4gICAgICBzY3JvbGxUb3A6ICQoJC5hdHRyKHRoaXMsIFwiaHJlZlwiKSkub2Zmc2V0KCkudG9wLFxuICAgIH0sXG4gICAgNTAwXG4gICk7XG59KTtcblxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24gKCkge1xuICAkKGZ1bmN0aW9uICgpIHtcbiAgICBvYmplY3RGaXRJbWFnZXMoKTtcbiAgfSk7XG5cbiAgJChcIi5oYW1idXJnZXJcIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQodGhpcykudG9nZ2xlQ2xhc3MoXCJvcGVuXCIpO1xuICAgICQoXCIjbW9iaWxlLW1lbnVcIikudG9nZ2xlQ2xhc3MoXCJvcGVuXCIpO1xuICB9KTtcblxuICAkKFwiI3NlYXJjaC1pY29uLW1vYmlsZVwiKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJChcIiNzZWFyY2hiYXItbW9iaWxlXCIpLnRvZ2dsZUNsYXNzKFwib3BlblwiKTtcbiAgfSk7XG4gICQoXCIuY3Jvc3MtaW1nXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICAkKFwiLm1pbmktcG9wdXBcIikudG9nZ2xlQ2xhc3MoXCJjbG9zZVwiKTtcbiAgfSk7XG59KTtcblxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24gKCkge1xuICAkKCcubGFuZGluZy1zbGlkZXInKS5zbGljayh7XG4gICAgZG90czogdHJ1ZSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICB9KTtcbn0pO1xuIiwibW9kdWxlLmV4cG9ydHMgPSBqUXVlcnk7Il0sInNvdXJjZVJvb3QiOiIifQ==