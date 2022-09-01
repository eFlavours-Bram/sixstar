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

/***/ "./node_modules/seamless-scroll-polyfill/lib/bundle.min.js":
/*!*****************************************************************!*\
  !*** ./node_modules/seamless-scroll-polyfill/lib/bundle.min.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

!function (t, e) {
   true ? e(exports) : undefined;
}(this, function (t) {
  "use strict";
  /*! *****************************************************************************
      Copyright (c) Microsoft Corporation.
  
      Permission to use, copy, modify, and/or distribute this software for any
      purpose with or without fee is hereby granted.
  
      THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
      REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
      AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
      INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
      LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
      OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
      PERFORMANCE OF THIS SOFTWARE.
      ***************************************************************************** */

  var e = function () {
    return e = Object.assign || function (t) {
      for (var e, n = 1, o = arguments.length; n < o; n++) for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);

      return t;
    }, e.apply(this, arguments);
  };

  function n(t, e) {
    var n = "function" == typeof Symbol && t[Symbol.iterator];
    if (!n) return t;
    var o,
        r,
        l = n.call(t),
        i = [];

    try {
      for (; (void 0 === e || e-- > 0) && !(o = l.next()).done;) i.push(o.value);
    } catch (t) {
      r = {
        error: t
      };
    } finally {
      try {
        o && !o.done && (n = l.return) && n.call(l);
      } finally {
        if (r) throw r.error;
      }
    }

    return i;
  }

  var o = function (t) {
    return void 0 === t || "auto" === t || "instant" === t || "smooth" === t;
  };

  function r(t, e) {
    this.scrollLeft = t, this.scrollTop = e;
  }

  var l = function (t, e, n) {
    return void 0 === n && (n = "cannot convert to dictionary."), "Failed to execute '".concat(t, "' on '").concat(e, "': ").concat(n);
  },
      i = function (t, e, n) {
    return l(t, e, "The provided value '".concat(n, "' is not a valid enum value of type ScrollBehavior."));
  },
      c = function (t, e, n) {
    var o,
        r = "__SEAMLESS.BACKUP$".concat(e);
    return t[r] || !t[e] || (null === (o = t[e]) || void 0 === o ? void 0 : o.__isPolyfill) || (t[r] = t[e]), t[r] || n;
  },
      u = function (t) {
    var e = typeof t;
    return null !== t && ("object" === e || "function" === e);
  },
      a = function () {
    return "scrollBehavior" in window.document.documentElement.style;
  },
      f = function (t) {
    Object.defineProperty(t, "__isPolyfill", {
      value: !0
    });
  },
      s = function (t, e) {
    f(e), [HTMLElement.prototype, SVGElement.prototype, Element.prototype].forEach(function (n) {
      c(n, t), n[t] = e;
    });
  },
      d = function (t) {
    return t.ownerDocument.scrollingElement || t.ownerDocument.documentElement;
  },
      v = function (t) {
    return .5 * (1 - Math.cos(Math.PI * t));
  },
      w = function () {
    var t, e, n;
    return null !== (n = null === (e = null === (t = window.performance) || void 0 === t ? void 0 : t.now) || void 0 === e ? void 0 : e.call(t)) && void 0 !== n ? n : window.Date.now();
  },
      m = function (t) {
    var e = (w() - t.timeStamp) / (t.duration || 500);
    if (e > 1) return t.method(t.targetX, t.targetY), void t.callback();
    var n = (t.timingFunc || v)(e),
        o = t.startX + (t.targetX - t.startX) * n,
        r = t.startY + (t.targetY - t.startY) * n;
    t.method(o, r), t.rafId = window.requestAnimationFrame(function () {
      m(t);
    });
  },
      h = function (t) {
    return isFinite(t) ? Number(t) : 0;
  },
      p = function (t) {
    return function (a, f, s) {
      var v,
          p = n((v = a).window === v ? [d(a.document.documentElement), "Window"] : [a, "Element"], 2),
          y = p[0],
          g = p[1],
          b = null != f ? f : {};
      if (!u(b)) throw new TypeError(l(t, g));
      if (!o(b.behavior)) throw new TypeError(i(t, g, b.behavior));
      "scrollBy" === t && (b.left = h(b.left) + y.scrollLeft, b.top = h(b.top) + y.scrollTop), function (t, n, o) {
        var l, i;

        if (function (t) {
          var e;
          return null !== (e = t.isConnected) && void 0 !== e ? e : !(t.ownerDocument && 1 & t.ownerDocument.compareDocumentPosition(t));
        }(t)) {
          var u = t.scrollLeft,
              a = t.scrollTop,
              f = h(null !== (l = n.left) && void 0 !== l ? l : u),
              s = h(null !== (i = n.top) && void 0 !== i ? i : a);

          if (f !== u || s !== a) {
            var d = c(HTMLElement.prototype, "scroll", r),
                v = c(Object.getPrototypeOf(t), "scroll", d).bind(t);

            if ("smooth" === n.behavior) {
              var p = function () {
                window.removeEventListener("wheel", g), window.removeEventListener("touchmove", g);
              },
                  y = e(e({}, o), {
                timeStamp: w(),
                startX: u,
                startY: a,
                targetX: f,
                targetY: s,
                rafId: 0,
                method: v,
                callback: p
              }),
                  g = function () {
                window.cancelAnimationFrame(y.rafId), p();
              };

              window.addEventListener("wheel", g, {
                passive: !0,
                once: !0
              }), window.addEventListener("touchmove", g, {
                passive: !0,
                once: !0
              }), m(y);
            } else v(f, s);
          }
        }
      }(y, b, s);
    };
  },
      y = p("scroll"),
      g = p("scrollTo"),
      b = p("scrollBy"),
      T = y,
      E = g,
      S = b,
      P = y,
      L = g,
      B = b,
      V = function (t) {
    switch (t) {
      case "horizontal-tb":
      case "lr":
      case "lr-tb":
      case "rl":
      case "rl-tb":
        return 0;

      case "vertical-rl":
      case "tb":
      case "tb-rl":
        return 1;

      case "vertical-lr":
      case "tb-lr":
        return 2;

      case "sideways-rl":
        return 3;

      case "sideways-lr":
        return 4;
    }

    return 0;
  },
      M = function (t, e, o, r) {
    var l,
        i = 0;

    switch (e || (i ^= 2), t) {
      case 0:
        i = i >> 1 | (1 & i) << 1, o = (l = n([r, o], 2))[0], r = l[1];
        break;

      case 1:
      case 3:
        i ^= 1;
        break;

      case 4:
        i ^= 2;
    }

    return [i, o, r];
  },
      D = function (t) {
    return 1 == (1 & M(V(t.writingMode), "rtl" !== t.direction, void 0, void 0)[0]);
  },
      I = function (t, e, n, o, r, l, i) {
    return 0 !== t ? t : r < e && l > n || r > e && l < n ? null : r <= e && i <= o || l >= n && i >= o ? 2 : l > n && i < o || r < e && i > o ? 3 : null;
  },
      W = function (t) {
    return "visible" !== t && "clip" !== t;
  },
      H = function (t, e) {
    return (t.clientHeight < t.scrollHeight || t.clientWidth < t.scrollWidth) && (W(e.overflowY) || W(e.overflowX) || t === d(t));
  },
      k = function (t) {
    var e = t.parentNode,
        n = t.parentElement;

    if (null === n && null !== e) {
      if (11 === e.nodeType) return e.host;
      if (9 === e.nodeType) return function (t) {
        var e;

        try {
          return (null === (e = t.ownerDocument.defaultView) || void 0 === e ? void 0 : e.frameElement) || null;
        } catch (t) {
          return null;
        }
      }(t);
    }

    return n;
  },
      x = function (t, e, n) {
    return t < e ? e : t > n ? n : t;
  },
      _ = function (t, e, n) {
    switch (t) {
      case 1:
        return (e + n) / 2;

      case 3:
        return n;

      case 2:
      case 0:
        return e;
    }
  },
      j = function (t, e) {
    var o,
        r,
        l,
        i = null === (o = t.ownerDocument.defaultView) || void 0 === o ? void 0 : o.visualViewport,
        c = n(t === d(t) ? [0, 0, null !== (r = null == i ? void 0 : i.width) && void 0 !== r ? r : t.clientWidth, null !== (l = null == i ? void 0 : i.height) && void 0 !== l ? l : t.clientHeight] : [e.left, e.top, t.clientWidth, t.clientHeight], 4),
        u = c[0],
        a = c[1],
        f = c[2],
        s = c[3],
        v = u + t.clientLeft,
        w = a + t.clientTop;
    return [w, v + f, w + s, v];
  },
      C = function (t, e) {
    var o = [],
        r = t.ownerDocument,
        l = r.defaultView;
    if (!l) return o;

    for (var i = window.getComputedStyle(t), c = "rtl" !== i.direction, u = n(function (t, e, o) {
      var r = n(M(e, o, t.block || "start", t.inline || "nearest"), 3),
          l = r[0];
      return [r[1], r[2]].map(function (t, e) {
        switch (t) {
          case "center":
            return 1;

          case "nearest":
            return 0;

          default:
            return "start" === t == !(l >> e & 1) ? 2 : 3;
        }
      });
    }(e, V(i.writingMode || i.getPropertyValue("-webkit-writing-mode") || i.getPropertyValue("-ms-writing-mode")), c), 2), a = u[0], f = u[1], s = n(function (t, e, n) {
      var o,
          r = e.top,
          l = e.right,
          i = e.bottom,
          c = e.left,
          u = (o = t.ownerDocument, ["scroll-margin", "scroll-snap-margin"].filter(function (t) {
        return (t in o.documentElement.style);
      })[0]);
      if (!u) return [r, l, i, c];

      var a = function (t) {
        var e = n.getPropertyValue("".concat(u, "-").concat(t));
        return parseInt(e, 10) || 0;
      };

      return [r - a("top"), l + a("right"), i + a("bottom"), c - a("left")];
    }(t, t.getBoundingClientRect(), i), 4), d = s[0], v = s[1], w = s[2], m = s[3], h = k(t); null !== h; h = k(h)) {
      if (r !== h.ownerDocument) {
        if (!(l = (r = h.ownerDocument).defaultView)) break;
        var p = h.getBoundingClientRect(),
            y = p.left,
            g = p.top;
        d += g, v += y, w += g, m += y;
      }

      var b = l.getComputedStyle(h);
      if ("fixed" === b.position) break;

      if (H(h, b)) {
        var T = h.getBoundingClientRect(),
            E = n(j(h, T), 4),
            S = E[0],
            P = E[1],
            L = E[2],
            B = E[3],
            W = I(a, B, P, h.clientWidth, m, v, v - m),
            C = I(f, S, L, h.clientHeight, d, w, w - d),
            O = null === W ? 0 : _(W, m, v) - _(W, B, P),
            X = null === C ? 0 : _(C, d, w) - _(C, S, L),
            Y = D(b) ? x(O, -h.scrollWidth + h.clientWidth - h.scrollLeft, -h.scrollLeft) : x(O, -h.scrollLeft, h.scrollWidth - h.clientWidth - h.scrollLeft),
            F = x(X, -h.scrollTop, h.scrollHeight - h.clientHeight - h.scrollTop);
        o.push([h, {
          left: h.scrollLeft + Y,
          top: h.scrollTop + F,
          behavior: e.behavior
        }]), d = Math.max(d - F, S), v = Math.min(v - Y, P), w = Math.min(w - F, L), m = Math.max(m - Y, B);
      }
    }

    return o;
  },
      O = function (t, e, r) {
    var l = e || {};
    if (!o(l.behavior)) throw new TypeError(i("scrollIntoView", "Element", l.behavior));
    C(t, l).forEach(function (t) {
      var e = n(t, 2),
          o = e[0],
          l = e[1];
      T(o, l, r);
    });
  },
      X = O,
      Y = function (t, e) {
    return function (n) {
      if (!a()) {
        var o = {
          scroll: y,
          scrollTo: g,
          scrollBy: b
        }[t];
        e(t, function () {
          var t = arguments;

          if (1 !== arguments.length) {
            var e = t[0],
                r = t[1];
            o(this, {
              left: e,
              top: r
            });
          } else o(this, t[0], n);
        });
      }
    };
  },
      F = Y("scroll", s),
      A = Y("scrollTo", s),
      R = Y("scrollBy", s),
      N = function (t, e) {
    f(e), c(window, t), window[t] = e;
  },
      q = Y("scroll", N),
      z = Y("scrollTo", N),
      G = Y("scrollBy", N);

  function K(t) {
    X(this, {
      block: null == t || t ? "start" : "end",
      inline: "nearest"
    });
  }

  var U = function (t) {
    if (!a()) {
      var e = c(window.HTMLElement.prototype, "scrollIntoView", K);
      s("scrollIntoView", function () {
        var n = arguments,
            o = n[0];
        1 === n.length && u(o) ? X(this, o, t) : e.apply(this, n);
      });
    }
  };

  t.elementScroll = T, t.elementScrollBy = S, t.elementScrollByPolyfill = R, t.elementScrollIntoView = X, t.elementScrollIntoViewPolyfill = U, t.elementScrollPolyfill = F, t.elementScrollTo = E, t.elementScrollToPolyfill = A, t.modifyWindow = N, t.polyfill = function (t) {
    a() || (F(t), A(t), R(t), U(t), q(t), z(t), G(t));
  }, t.scroll = y, t.scrollBy = b, t.scrollIntoView = O, t.scrollTo = g, t.windowScroll = P, t.windowScrollBy = B, t.windowScrollByPolyfill = G, t.windowScrollPolyfill = q, t.windowScrollTo = L, t.windowScrollToPolyfill = z, Object.defineProperty(t, "__esModule", {
    value: !0
  });
});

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
/* harmony import */ var seamless_scroll_polyfill__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! seamless-scroll-polyfill */ "./node_modules/seamless-scroll-polyfill/lib/bundle.min.js");
/* harmony import */ var seamless_scroll_polyfill__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(seamless_scroll_polyfill__WEBPACK_IMPORTED_MODULE_4__);



 // import { polyfill } from "seamless-scroll-polyfill";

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
  }); // polyfill();

  Object(seamless_scroll_polyfill__WEBPACK_IMPORTED_MODULE_4__["elementScrollIntoView"])(document.querySelector("#top"), {
    behavior: "smooth",
    block: "center",
    inline: "center"
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.size_modal_btn').click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('.modal').addClass('bg-active');
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.size_modal_close').click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('.modal').removeClass('bg-active');
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  //slider 
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.slick-for').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: '.slick-nav'
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.slick-nav').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: '.slick-for',
    dots: false,
    arrows: false,
    focusOnSelect: true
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
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this).toggleClass('open');
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('#show-moto .button').click(function () {
    if (jquery__WEBPACK_IMPORTED_MODULE_0___default()('.motorcycles').hasClass('open')) {
      jquery__WEBPACK_IMPORTED_MODULE_0___default()('.motorcycles').removeClass('open');
      jquery__WEBPACK_IMPORTED_MODULE_0___default()('#show-moto .button').text('Show all');
    } else {
      jquery__WEBPACK_IMPORTED_MODULE_0___default()('.motorcycles').addClass('open');
      jquery__WEBPACK_IMPORTED_MODULE_0___default()('#show-moto .button').text('Hide some');
    }
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.archive .sidebar_menu > li b').click(function (e) {
    e.preventDefault();
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('.sidebar_submenu').toggleClass('open');
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  const max = jquery__WEBPACK_IMPORTED_MODULE_0___default()(".input-text.qty").attr("max");
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".input-text.qty").on("change", function () {
    var val = jquery__WEBPACK_IMPORTED_MODULE_0___default()(".input-text.qty").val(); //console.log(max, val);

    if (val >= max) {
      console.log('less or even');
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(".checkout-button").removeClass("disabled");
    } else {
      console.log('more');
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(".checkout-button").addClass("disabled");
    }
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()("#brands").change(function () {
  var brands = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#brands").val();
  var types = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#types select").val();
  var years = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#years select").val(); //console.table(subjects, types);

  var data = {
    action: "filter_parts_brands",
    brands: brands,
    types: types,
    years,
    years
  };
  jquery__WEBPACK_IMPORTED_MODULE_0___default.a.ajax({
    url: ajax_object.ajax_url,
    dataType: "json",
    data: data,
    type: "POST",
    success: function (data) {
      //console.table(data.types);
      var types = '<select name="types" id="types"><option value="">All Types</option>';

      for (let type in data.types) {
        types += `<option value="${type}">${data.types[type]}</option>`;
      }

      types += '</select>';
      document.querySelector(".filter-types").innerHTML = types;
      document.querySelector(".filter-years").innerHTML = "";
    }
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()("#types").change(function () {
  var brands = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#brands").val();
  var types = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#types select").val();
  var years = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#years select").val(); //console.table(subjects, types);

  var data = {
    action: "filter_parts_types",
    brands: brands,
    types: types,
    years,
    years
  };
  jquery__WEBPACK_IMPORTED_MODULE_0___default.a.ajax({
    url: ajax_object.ajax_url,
    data: data,
    dataType: "json",
    type: "POST",
    success: function (data) {
      //console.table(data.years);
      var years = '<select name="years" id="years"><option value="">All Years</option>';

      for (let year in data.years) {
        years += `<option value="${year}">${data.years[year]}</option>`;
      }

      years += '</select>';
      document.querySelector(".filter-years").innerHTML = years;
    }
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()("#years").change(function () {
  var brands = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#brands").val();
  var types = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#types select").val();
  var years = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#years select").val();
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.parts-finder-content').addClass('loading-background');
  var data = {
    action: "filter_parts_years",
    brands: brands,
    types: types,
    years,
    years
  };
  jquery__WEBPACK_IMPORTED_MODULE_0___default.a.ajax({
    url: ajax_object.ajax_url,
    data: data,
    type: "POST",
    success: function (data) {
      if (data) {
        window.location.href = data;
      }

      if (data.indexOf("https://") >= 0) {
        window.location.href = data;
      } else {
        alert(data);
      }
    }
  });
});

/***/ }),

/***/ 0:
/*!*****************************!*\
  !*** multi ./src/js/app.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Users/nicolasvanhuynegem/Desktop/Eflavours/github/sixstarracingcom/themes/eflavours_theme/src/js/app.js */"./src/js/app.js");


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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS9rZXljb2RlLmpzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9qcXVlcnktdWkvdWkvc2FmZS1hY3RpdmUtZWxlbWVudC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3VuaXF1ZS1pZC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3ZlcnNpb24uanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXQuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXRzL3RhYnMuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL29iamVjdC1maXQtaW1hZ2VzL2Rpc3Qvb2ZpLmNvbW1vbi1qcy5qcyIsIndlYnBhY2s6Ly8vLi4vc3JjL2NvbW1vbi50cyIsIndlYnBhY2s6Ly8vLi4vc3JjL3Njcm9sbC1zdGVwLnRzIiwid2VicGFjazovLy8uLi9zcmMvc2Nyb2xsLnRzIiwid2VicGFjazovLy8uLi9zcmMvc2Nyb2xsSW50b1ZpZXcudHMiLCJ3ZWJwYWNrOi8vLy4uL3NyYy9zY3JvbGwucG9seWZpbGwudHMiLCJ3ZWJwYWNrOi8vLy4uL3NyYy9zY3JvbGxJbnRvVmlldy5wb2x5ZmlsbC50cyIsIndlYnBhY2s6Ly8vLi4vc3JjL3BvbHlmaWxsLnRzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9zbGljay1jYXJvdXNlbC9zbGljay9zbGljay5qcyIsIndlYnBhY2s6Ly8vLi9zcmMvanMvYXBwLmpzIiwid2VicGFjazovLy9leHRlcm5hbCBcImpRdWVyeVwiIl0sIm5hbWVzIjpbImZhY3RvcnkiLCJkZWZpbmUiLCIkIiwidWkiLCJrZXlDb2RlIiwiQkFDS1NQQUNFIiwiQ09NTUEiLCJERUxFVEUiLCJET1dOIiwiRU5EIiwiRU5URVIiLCJFU0NBUEUiLCJIT01FIiwiTEVGVCIsIlBBR0VfRE9XTiIsIlBBR0VfVVAiLCJQRVJJT0QiLCJSSUdIVCIsIlNQQUNFIiwiVEFCIiwiVVAiLCJzYWZlQWN0aXZlRWxlbWVudCIsImRvY3VtZW50IiwiYWN0aXZlRWxlbWVudCIsImVycm9yIiwiYm9keSIsIm5vZGVOYW1lIiwiZm4iLCJleHRlbmQiLCJ1bmlxdWVJZCIsInV1aWQiLCJlYWNoIiwiaWQiLCJyZW1vdmVVbmlxdWVJZCIsInRlc3QiLCJyZW1vdmVBdHRyIiwidmVyc2lvbiIsIndpZGdldFV1aWQiLCJ3aWRnZXRIYXNPd25Qcm9wZXJ0eSIsIkFycmF5IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJ3aWRnZXRTbGljZSIsInNsaWNlIiwiY2xlYW5EYXRhIiwib3JpZyIsImVsZW1zIiwiZXZlbnRzIiwiZWxlbSIsImkiLCJfZGF0YSIsInJlbW92ZSIsInRyaWdnZXJIYW5kbGVyIiwid2lkZ2V0IiwibmFtZSIsImJhc2UiLCJleGlzdGluZ0NvbnN0cnVjdG9yIiwiY29uc3RydWN0b3IiLCJiYXNlUHJvdG90eXBlIiwicHJveGllZFByb3RvdHlwZSIsIm5hbWVzcGFjZSIsInNwbGl0IiwiZnVsbE5hbWUiLCJXaWRnZXQiLCJpc0FycmF5IiwiYXBwbHkiLCJjb25jYXQiLCJleHByIiwicHNldWRvcyIsInRvTG93ZXJDYXNlIiwiZGF0YSIsIm9wdGlvbnMiLCJlbGVtZW50IiwiX2NyZWF0ZVdpZGdldCIsImFyZ3VtZW50cyIsImxlbmd0aCIsIl9wcm90byIsIl9jaGlsZENvbnN0cnVjdG9ycyIsInByb3AiLCJ2YWx1ZSIsIl9zdXBlciIsIl9zdXBlckFwcGx5IiwiYXJncyIsIl9fc3VwZXIiLCJfX3N1cGVyQXBwbHkiLCJyZXR1cm5WYWx1ZSIsIndpZGdldEV2ZW50UHJlZml4Iiwid2lkZ2V0TmFtZSIsIndpZGdldEZ1bGxOYW1lIiwiY2hpbGQiLCJjaGlsZFByb3RvdHlwZSIsInB1c2giLCJicmlkZ2UiLCJ0YXJnZXQiLCJpbnB1dCIsImNhbGwiLCJpbnB1dEluZGV4IiwiaW5wdXRMZW5ndGgiLCJrZXkiLCJ1bmRlZmluZWQiLCJpc1BsYWluT2JqZWN0Iiwib2JqZWN0IiwiaXNNZXRob2RDYWxsIiwibWV0aG9kVmFsdWUiLCJpbnN0YW5jZSIsImNoYXJBdCIsImpxdWVyeSIsInB1c2hTdGFjayIsImdldCIsIm9wdGlvbiIsIl9pbml0IiwiZGVmYXVsdEVsZW1lbnQiLCJjbGFzc2VzIiwiZGlzYWJsZWQiLCJjcmVhdGUiLCJldmVudE5hbWVzcGFjZSIsImJpbmRpbmdzIiwiaG92ZXJhYmxlIiwiZm9jdXNhYmxlIiwiY2xhc3Nlc0VsZW1lbnRMb29rdXAiLCJfb24iLCJldmVudCIsImRlc3Ryb3kiLCJzdHlsZSIsIm93bmVyRG9jdW1lbnQiLCJ3aW5kb3ciLCJkZWZhdWx0VmlldyIsInBhcmVudFdpbmRvdyIsIl9nZXRDcmVhdGVPcHRpb25zIiwiX2NyZWF0ZSIsIl9zZXRPcHRpb25EaXNhYmxlZCIsIl90cmlnZ2VyIiwiX2dldENyZWF0ZUV2ZW50RGF0YSIsIm5vb3AiLCJ0aGF0IiwiX2Rlc3Ryb3kiLCJfcmVtb3ZlQ2xhc3MiLCJvZmYiLCJyZW1vdmVEYXRhIiwicGFydHMiLCJjdXJPcHRpb24iLCJzaGlmdCIsInBvcCIsIl9zZXRPcHRpb25zIiwiX3NldE9wdGlvbiIsIl9zZXRPcHRpb25DbGFzc2VzIiwiY2xhc3NLZXkiLCJlbGVtZW50cyIsImN1cnJlbnRFbGVtZW50cyIsImFkZENsYXNzIiwiX2NsYXNzZXMiLCJrZXlzIiwiYWRkIiwiX3RvZ2dsZUNsYXNzIiwiZW5hYmxlIiwiZGlzYWJsZSIsImZ1bGwiLCJiaW5kUmVtb3ZlRXZlbnQiLCJfIiwiaXNUcmFja2VkIiwibWFwIiwic29tZSIsImlzIiwicHJvY2Vzc0NsYXNzU3RyaW5nIiwiY2hlY2tPcHRpb24iLCJjdXJyZW50IiwidW5pcXVlU29ydCIsIm5vdCIsIm1hdGNoIiwiZXh0cmEiLCJqb2luIiwiX3VudHJhY2tDbGFzc2VzRWxlbWVudCIsImluQXJyYXkiLCJfb2ZmIiwiX2FkZENsYXNzIiwidG9nZ2xlQ2xhc3MiLCJzdXBwcmVzc0Rpc2FibGVkQ2hlY2siLCJoYW5kbGVycyIsImRlbGVnYXRlRWxlbWVudCIsImhhbmRsZXIiLCJoYW5kbGVyUHJveHkiLCJoYXNDbGFzcyIsImd1aWQiLCJldmVudE5hbWUiLCJzZWxlY3RvciIsIm9uIiwiX2RlbGF5IiwiZGVsYXkiLCJzZXRUaW1lb3V0IiwiX2hvdmVyYWJsZSIsIm1vdXNlZW50ZXIiLCJjdXJyZW50VGFyZ2V0IiwibW91c2VsZWF2ZSIsIl9mb2N1c2FibGUiLCJmb2N1c2luIiwiZm9jdXNvdXQiLCJ0eXBlIiwiY2FsbGJhY2siLCJFdmVudCIsIm9yaWdpbmFsRXZlbnQiLCJ0cmlnZ2VyIiwiaXNEZWZhdWx0UHJldmVudGVkIiwic2hvdyIsImhpZGUiLCJtZXRob2QiLCJkZWZhdWx0RWZmZWN0IiwiZWZmZWN0IiwiaGFzT3B0aW9ucyIsImVmZmVjdE5hbWUiLCJkdXJhdGlvbiIsImlzRW1wdHlPYmplY3QiLCJjb21wbGV0ZSIsImVmZmVjdHMiLCJlYXNpbmciLCJxdWV1ZSIsIm5leHQiLCJhY3RpdmUiLCJjb2xsYXBzaWJsZSIsImhlaWdodFN0eWxlIiwiYWN0aXZhdGUiLCJiZWZvcmVBY3RpdmF0ZSIsImJlZm9yZUxvYWQiLCJsb2FkIiwiX2lzTG9jYWwiLCJyaGFzaCIsImFuY2hvciIsImFuY2hvclVybCIsImxvY2F0aW9uVXJsIiwiaHJlZiIsInJlcGxhY2UiLCJsb2NhdGlvbiIsImRlY29kZVVSSUNvbXBvbmVudCIsImhhc2giLCJydW5uaW5nIiwiX3Byb2Nlc3NUYWJzIiwiX2luaXRpYWxBY3RpdmUiLCJ0YWJzIiwiZmlsdGVyIiwibGkiLCJpbmRleCIsInNvcnQiLCJhbmNob3JzIiwiX2ZpbmRBY3RpdmUiLCJfcmVmcmVzaCIsImxvY2F0aW9uSGFzaCIsInN1YnN0cmluZyIsInRhYiIsImF0dHIiLCJlcSIsInBhbmVsIiwiX2dldFBhbmVsRm9yVGFiIiwiX3RhYktleWRvd24iLCJmb2N1c2VkVGFiIiwiY2xvc2VzdCIsInNlbGVjdGVkSW5kZXgiLCJnb2luZ0ZvcndhcmQiLCJfaGFuZGxlUGFnZU5hdiIsInByZXZlbnREZWZhdWx0IiwiY2xlYXJUaW1lb3V0IiwiYWN0aXZhdGluZyIsIl9hY3RpdmF0ZSIsIl9mb2N1c05leHRUYWIiLCJjdHJsS2V5IiwibWV0YUtleSIsIl9wYW5lbEtleWRvd24iLCJhbHRLZXkiLCJfZmluZE5leHRUYWIiLCJsYXN0VGFiSW5kZXgiLCJjb25zdHJhaW4iLCJfc2V0dXBFdmVudHMiLCJfc2V0dXBIZWlnaHRTdHlsZSIsIl9zYW5pdGl6ZVNlbGVjdG9yIiwicmVmcmVzaCIsImxpcyIsInRhYmxpc3QiLCJjaGlsZHJlbiIsImNvbnRhaW5zIiwiTWF0aCIsIm1heCIsInRhYkluZGV4IiwicGFuZWxzIiwicHJldlRhYnMiLCJwcmV2QW5jaG9ycyIsInByZXZQYW5lbHMiLCJfZ2V0TGlzdCIsImJsdXIiLCJmaW5kIiwicm9sZSIsInBhbmVsSWQiLCJhbmNob3JJZCIsIm9yaWdpbmFsQXJpYUNvbnRyb2xzIiwiX2NyZWF0ZVBhbmVsIiwiaW5zZXJ0QWZ0ZXIiLCJjdXJyZW50SXRlbSIsImNsaWNrIiwia2V5ZG93biIsIm1heEhlaWdodCIsInBhcmVudCIsImhlaWdodCIsIm91dGVySGVpZ2h0Iiwic2libGluZ3MiLCJwb3NpdGlvbiIsImNzcyIsImlubmVySGVpZ2h0IiwiX2V2ZW50SGFuZGxlciIsImNsaWNrZWRJc0FjdGl2ZSIsImNvbGxhcHNpbmciLCJ0b1Nob3ciLCJ0b0hpZGUiLCJldmVudERhdGEiLCJvbGRUYWIiLCJvbGRQYW5lbCIsIm5ld1RhYiIsIm5ld1BhbmVsIiwieGhyIiwiYWJvcnQiLCJfdG9nZ2xlIiwiX3Nob3ciLCJfaGlkZSIsIl9nZXRJbmRleCIsImVzY2FwZVNlbGVjdG9yIiwicHJldiIsIm51bSIsIm1lcmdlIiwianFYSFIiLCJzdGF0dXMiLCJzdG9wIiwiYWpheCIsIl9hamF4U2V0dGluZ3MiLCJzdGF0dXNUZXh0IiwiZG9uZSIsInJlc3BvbnNlIiwiaHRtbCIsImZhaWwiLCJ1cmwiLCJiZWZvcmVTZW5kIiwic2V0dGluZ3MiLCJhamF4U2V0dGluZ3MiLCJ1aUJhY2tDb21wYXQiLCJPRkkiLCJwcm9wUmVnZXgiLCJ0ZXN0SW1nIiwiSW1hZ2UiLCJzdXBwb3J0c09iamVjdEZpdCIsInN1cHBvcnRzT2JqZWN0UG9zaXRpb24iLCJzdXBwb3J0c09GSSIsInN1cHBvcnRzQ3VycmVudFNyYyIsImN1cnJlbnRTcmMiLCJuYXRpdmVHZXRBdHRyaWJ1dGUiLCJnZXRBdHRyaWJ1dGUiLCJuYXRpdmVTZXRBdHRyaWJ1dGUiLCJzZXRBdHRyaWJ1dGUiLCJhdXRvTW9kZUVuYWJsZWQiLCJjcmVhdGVQbGFjZWhvbGRlciIsInciLCJoIiwicG9seWZpbGxDdXJyZW50U3JjIiwiZWwiLCJzcmNzZXQiLCJwaWN0dXJlZmlsbCIsInBmIiwibnMiLCJldmFsZWQiLCJmaWxsSW1nIiwicmVzZWxlY3QiLCJjdXJTcmMiLCJzdXBwb3J0ZWQiLCJzcmMiLCJnZXRTdHlsZSIsImdldENvbXB1dGVkU3R5bGUiLCJmb250RmFtaWx5IiwicGFyc2VkIiwicHJvcHMiLCJleGVjIiwic2V0UGxhY2Vob2xkZXIiLCJpbWciLCJ3aWR0aCIsInBsYWNlaG9sZGVyIiwib25JbWFnZVJlYWR5IiwibmF0dXJhbFdpZHRoIiwiZml4T25lIiwib2ZpIiwic2tpcFRlc3QiLCJuYXR1cmFsSGVpZ2h0Iiwia2VlcFNyY1VzYWJsZSIsImVyciIsImNvbnNvbGUiLCJ3YXJuIiwiYmFja2dyb3VuZEltYWdlIiwiYmFja2dyb3VuZFBvc2l0aW9uIiwiYmFja2dyb3VuZFJlcGVhdCIsImJhY2tncm91bmRPcmlnaW4iLCJiYWNrZ3JvdW5kU2l6ZSIsImRlc2NyaXB0b3JzIiwic2V0IiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJzcyIsImhpamFja0F0dHJpYnV0ZXMiLCJnZXRPZmlJbWFnZU1heWJlIiwiSFRNTEltYWdlRWxlbWVudCIsIlN0cmluZyIsImZpeCIsImltZ3MiLCJvcHRzIiwic3RhcnRBdXRvTW9kZSIsImdldEVsZW1lbnRzQnlUYWdOYW1lIiwicXVlcnlTZWxlY3RvckFsbCIsImFkZEV2ZW50TGlzdGVuZXIiLCJlIiwidGFnTmFtZSIsIndhdGNoTVEiLCJiaW5kIiwibW9kdWxlIiwiZXhwb3J0cyIsImNoZWNrQmVoYXZpb3IiLCJiZWhhdmlvciIsImVsZW1lbnRTY3JvbGxYWSIsIngiLCJ5IiwidGhpcyIsInNjcm9sbExlZnQiLCJzY3JvbGxUb3AiLCJmYWlsZWRFeGVjdXRlIiwicmVhc29uIiwiZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUiLCJiYWNrdXBNZXRob2QiLCJwcm90byIsImZhbGxiYWNrIiwiYmFja3VwIiwiX19pc1BvbHlmaWxsIiwiaXNPYmplY3QiLCJpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkIiwiZG9jdW1lbnRFbGVtZW50IiwibWFya1BvbHlmaWxsIiwibW9kaWZ5UHJvdG90eXBlcyIsImZ1bmMiLCJIVE1MRWxlbWVudCIsIlNWR0VsZW1lbnQiLCJFbGVtZW50IiwiZm9yRWFjaCIsInNjcm9sbGluZ0VsZW1lbnQiLCJlYXNlIiwiayIsImNvcyIsIlBJIiwibm93IiwicGVyZm9ybWFuY2UiLCJEYXRlIiwic3RlcCIsImNvbnRleHQiLCJlbGFwc2VkIiwidGltZVN0YW1wIiwidGFyZ2V0WCIsInRhcmdldFkiLCJ0aW1pbmdGdW5jIiwiY3VycmVudFgiLCJzdGFydFgiLCJjdXJyZW50WSIsInN0YXJ0WSIsInJhZklkIiwicmVxdWVzdEFuaW1hdGlvbkZyYW1lIiwibm9uRmluaXRlIiwiaXNGaW5pdGUiLCJOdW1iZXIiLCJjcmVhdGVTY3JvbGwiLCJzY3JvbGxOYW1lIiwic2Nyb2xsT3B0aW9ucyIsImNvbmZpZyIsIm9iaiIsInNjcm9sbFR5cGUiLCJUeXBlRXJyb3IiLCJsZWZ0IiwidG9wIiwibm9kZSIsImlzQ29ubmVjdGVkIiwiY29tcGFyZURvY3VtZW50UG9zaXRpb24iLCJnZXRQcm90b3R5cGVPZiIsInJlbW92ZUV2ZW50TGlzdGVuZXIiLCJjYW5jZWxTY3JvbGwiLCJjYW5jZWxBbmltYXRpb25GcmFtZSIsInBhc3NpdmUiLCJvbmNlIiwic2Nyb2xsV2l0aE9wdGlvbnMiLCJzY3JvbGwiLCJzY3JvbGxUbyIsInNjcm9sbEJ5IiwiZWxlbWVudFNjcm9sbCIsImVsZW1lbnRTY3JvbGxUbyIsImVsZW1lbnRTY3JvbGxCeSIsIndpbmRvd1Njcm9sbCIsIndpbmRvd1Njcm9sbFRvIiwid2luZG93U2Nyb2xsQnkiLCJub3JtYWxpemVXcml0aW5nTW9kZSIsIndyaXRpbmdNb2RlIiwiY2FsY1BoeXNpY2FsQXhpcyIsImlzTFRSIiwiaFBvcyIsInZQb3MiLCJsYXlvdXQiLCJfYSIsImlzWFJldmVyc2VkIiwiY29tcHV0ZWRTdHlsZSIsImRpcmVjdGlvbiIsIm1hcE5lYXJlc3QiLCJhbGlnbiIsInNjcm9sbGluZ0VkZ2VTdGFydCIsInNjcm9sbGluZ0VkZ2VFbmQiLCJzY3JvbGxpbmdTaXplIiwiZWxlbWVudEVkZ2VTdGFydCIsImVsZW1lbnRFZGdlRW5kIiwiZWxlbWVudFNpemUiLCJjYW5PdmVyZmxvdyIsIm92ZXJmbG93IiwiaXNTY3JvbGxhYmxlIiwiY2xpZW50SGVpZ2h0Iiwic2Nyb2xsSGVpZ2h0IiwiY2xpZW50V2lkdGgiLCJzY3JvbGxXaWR0aCIsIm92ZXJmbG93WSIsIm92ZXJmbG93WCIsInBhcmVudEVsZW1lbnQiLCJwTm9kZSIsInBhcmVudE5vZGUiLCJwRWxlbWVudCIsIm5vZGVUeXBlIiwiaG9zdCIsImZyYW1lRWxlbWVudCIsImdldEZyYW1lRWxlbWVudCIsImNsYW1wIiwibWluIiwiY2FsY0FsaWduRWRnZSIsInN0YXJ0IiwiZW5kIiwiZ2V0RnJhbWVWaWV3cG9ydCIsImZyYW1lIiwiZnJhbWVSZWN0IiwidmlzdWFsVmlld3BvcnQiLCJfZCIsImNsaWVudExlZnQiLCJjbGllbnRUb3AiLCJjb21wdXRlU2Nyb2xsSW50b1ZpZXciLCJhY3Rpb25zIiwib3duZXJXaW5kb3ciLCJibG9jayIsImlubGluZSIsInRvUGh5c2ljYWxBbGlnbm1lbnQiLCJnZXRQcm9wZXJ0eVZhbHVlIiwiYWxpZ25IIiwiYWxpZ25WIiwiX2IiLCJlbGVtZW50UmVjdCIsInJpZ2h0IiwiYm90dG9tIiwic2Nyb2xsUHJvcGVydHkiLCJwcm9wZXJ0eSIsInNjcm9sbE1hcmdpblZhbHVlIiwiZWRnZSIsInBhcnNlSW50IiwiZ2V0RWxlbWVudFNjcm9sbFNuYXBBcmVhIiwiZ2V0Qm91bmRpbmdDbGllbnRSZWN0IiwiZFgiLCJkWSIsImZyYW1lU3R5bGUiLCJmcmFtZVRvcCIsImZyYW1lUmlnaHQiLCJmcmFtZUJvdHRvbSIsImZyYW1lTGVmdCIsImVBbGlnbkgiLCJlQWxpZ25WIiwiZGlmZlgiLCJkaWZmWSIsIm1vdmVYIiwibW92ZVkiLCJzY3JvbGxJbnRvVmlldyIsInNjcm9sbEludG9WaWV3T3B0aW9ucyIsInNjcm9sbFRvT3B0aW9ucyIsImVsZW1lbnRTY3JvbGxJbnRvVmlldyIsImNyZWF0ZVBvbHlmaWxsIiwicGF0Y2giLCJzY3JvbGxNZXRob2QiLCJlbGVtZW50U2Nyb2xsUG9seWZpbGwiLCJlbGVtZW50U2Nyb2xsVG9Qb2x5ZmlsbCIsImVsZW1lbnRTY3JvbGxCeVBvbHlmaWxsIiwibW9kaWZ5V2luZG93Iiwid2luZG93U2Nyb2xsUG9seWZpbGwiLCJ3aW5kb3dTY3JvbGxUb1BvbHlmaWxsIiwid2luZG93U2Nyb2xsQnlQb2x5ZmlsbCIsImVsZW1lbnRTY3JvbGxJbnRvVmlld0Jvb2xlYW4iLCJhbGlnblRvVG9wIiwiZWxlbWVudFNjcm9sbEludG9WaWV3UG9seWZpbGwiLCJvcmlnaW5hbEZ1bmMiLCJTbGljayIsImluc3RhbmNlVWlkIiwiZGF0YVNldHRpbmdzIiwiZGVmYXVsdHMiLCJhY2Nlc3NpYmlsaXR5IiwiYWRhcHRpdmVIZWlnaHQiLCJhcHBlbmRBcnJvd3MiLCJhcHBlbmREb3RzIiwiYXJyb3dzIiwiYXNOYXZGb3IiLCJwcmV2QXJyb3ciLCJuZXh0QXJyb3ciLCJhdXRvcGxheSIsImF1dG9wbGF5U3BlZWQiLCJjZW50ZXJNb2RlIiwiY2VudGVyUGFkZGluZyIsImNzc0Vhc2UiLCJjdXN0b21QYWdpbmciLCJzbGlkZXIiLCJ0ZXh0IiwiZG90cyIsImRvdHNDbGFzcyIsImRyYWdnYWJsZSIsImVkZ2VGcmljdGlvbiIsImZhZGUiLCJmb2N1c09uU2VsZWN0IiwiZm9jdXNPbkNoYW5nZSIsImluZmluaXRlIiwiaW5pdGlhbFNsaWRlIiwibGF6eUxvYWQiLCJtb2JpbGVGaXJzdCIsInBhdXNlT25Ib3ZlciIsInBhdXNlT25Gb2N1cyIsInBhdXNlT25Eb3RzSG92ZXIiLCJyZXNwb25kVG8iLCJyZXNwb25zaXZlIiwicm93cyIsInJ0bCIsInNsaWRlIiwic2xpZGVzUGVyUm93Iiwic2xpZGVzVG9TaG93Iiwic2xpZGVzVG9TY3JvbGwiLCJzcGVlZCIsInN3aXBlIiwic3dpcGVUb1NsaWRlIiwidG91Y2hNb3ZlIiwidG91Y2hUaHJlc2hvbGQiLCJ1c2VDU1MiLCJ1c2VUcmFuc2Zvcm0iLCJ2YXJpYWJsZVdpZHRoIiwidmVydGljYWwiLCJ2ZXJ0aWNhbFN3aXBpbmciLCJ3YWl0Rm9yQW5pbWF0ZSIsInpJbmRleCIsImluaXRpYWxzIiwiYW5pbWF0aW5nIiwiZHJhZ2dpbmciLCJhdXRvUGxheVRpbWVyIiwiY3VycmVudERpcmVjdGlvbiIsImN1cnJlbnRMZWZ0IiwiY3VycmVudFNsaWRlIiwiJGRvdHMiLCJsaXN0V2lkdGgiLCJsaXN0SGVpZ2h0IiwibG9hZEluZGV4IiwiJG5leHRBcnJvdyIsIiRwcmV2QXJyb3ciLCJzY3JvbGxpbmciLCJzbGlkZUNvdW50Iiwic2xpZGVXaWR0aCIsIiRzbGlkZVRyYWNrIiwiJHNsaWRlcyIsInNsaWRpbmciLCJzbGlkZU9mZnNldCIsInN3aXBlTGVmdCIsInN3aXBpbmciLCIkbGlzdCIsInRvdWNoT2JqZWN0IiwidHJhbnNmb3Jtc0VuYWJsZWQiLCJ1bnNsaWNrZWQiLCJhY3RpdmVCcmVha3BvaW50IiwiYW5pbVR5cGUiLCJhbmltUHJvcCIsImJyZWFrcG9pbnRzIiwiYnJlYWtwb2ludFNldHRpbmdzIiwiY3NzVHJhbnNpdGlvbnMiLCJmb2N1c3NlZCIsImludGVycnVwdGVkIiwiaGlkZGVuIiwicGF1c2VkIiwicG9zaXRpb25Qcm9wIiwicm93Q291bnQiLCJzaG91bGRDbGljayIsIiRzbGlkZXIiLCIkc2xpZGVzQ2FjaGUiLCJ0cmFuc2Zvcm1UeXBlIiwidHJhbnNpdGlvblR5cGUiLCJ2aXNpYmlsaXR5Q2hhbmdlIiwid2luZG93V2lkdGgiLCJ3aW5kb3dUaW1lciIsIm9yaWdpbmFsU2V0dGluZ3MiLCJtb3pIaWRkZW4iLCJ3ZWJraXRIaWRkZW4iLCJhdXRvUGxheSIsInByb3h5IiwiYXV0b1BsYXlDbGVhciIsImF1dG9QbGF5SXRlcmF0b3IiLCJjaGFuZ2VTbGlkZSIsImNsaWNrSGFuZGxlciIsInNlbGVjdEhhbmRsZXIiLCJzZXRQb3NpdGlvbiIsInN3aXBlSGFuZGxlciIsImRyYWdIYW5kbGVyIiwia2V5SGFuZGxlciIsImh0bWxFeHByIiwicmVnaXN0ZXJCcmVha3BvaW50cyIsImluaXQiLCJhY3RpdmF0ZUFEQSIsImFkZFNsaWRlIiwic2xpY2tBZGQiLCJtYXJrdXAiLCJhZGRCZWZvcmUiLCJ1bmxvYWQiLCJhcHBlbmRUbyIsImluc2VydEJlZm9yZSIsInByZXBlbmRUbyIsImRldGFjaCIsImFwcGVuZCIsInJlaW5pdCIsImFuaW1hdGVIZWlnaHQiLCJ0YXJnZXRIZWlnaHQiLCJhbmltYXRlIiwiYW5pbWF0ZVNsaWRlIiwidGFyZ2V0TGVmdCIsImFuaW1Qcm9wcyIsImFuaW1TdGFydCIsImNlaWwiLCJhcHBseVRyYW5zaXRpb24iLCJkaXNhYmxlVHJhbnNpdGlvbiIsImdldE5hdlRhcmdldCIsInNsaWNrIiwic2xpZGVIYW5kbGVyIiwidHJhbnNpdGlvbiIsInNldEludGVydmFsIiwiY2xlYXJJbnRlcnZhbCIsInNsaWRlVG8iLCJidWlsZEFycm93cyIsInJlbW92ZUNsYXNzIiwiYnVpbGREb3RzIiwiZG90IiwiZ2V0RG90Q291bnQiLCJmaXJzdCIsImJ1aWxkT3V0Iiwid3JhcEFsbCIsIndyYXAiLCJzZXR1cEluZmluaXRlIiwidXBkYXRlRG90cyIsInNldFNsaWRlQ2xhc3NlcyIsImJ1aWxkUm93cyIsImEiLCJiIiwiYyIsIm5ld1NsaWRlcyIsIm51bU9mU2xpZGVzIiwib3JpZ2luYWxTbGlkZXMiLCJzbGlkZXNQZXJTZWN0aW9uIiwiY3JlYXRlRG9jdW1lbnRGcmFnbWVudCIsImNyZWF0ZUVsZW1lbnQiLCJyb3ciLCJhcHBlbmRDaGlsZCIsImVtcHR5IiwiY2hlY2tSZXNwb25zaXZlIiwiaW5pdGlhbCIsImZvcmNlVXBkYXRlIiwiYnJlYWtwb2ludCIsInRhcmdldEJyZWFrcG9pbnQiLCJyZXNwb25kVG9XaWR0aCIsInRyaWdnZXJCcmVha3BvaW50Iiwic2xpZGVyV2lkdGgiLCJpbm5lcldpZHRoIiwidW5zbGljayIsImRvbnRBbmltYXRlIiwiJHRhcmdldCIsImluZGV4T2Zmc2V0IiwidW5ldmVuT2Zmc2V0IiwibWVzc2FnZSIsImNoZWNrTmF2aWdhYmxlIiwibmF2aWdhYmxlcyIsInByZXZOYXZpZ2FibGUiLCJnZXROYXZpZ2FibGVJbmRleGVzIiwibiIsImNsZWFuVXBFdmVudHMiLCJpbnRlcnJ1cHQiLCJ2aXNpYmlsaXR5IiwiY2xlYW5VcFNsaWRlRXZlbnRzIiwib3JpZW50YXRpb25DaGFuZ2UiLCJyZXNpemUiLCJjbGVhblVwUm93cyIsInN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbiIsInN0b3BQcm9wYWdhdGlvbiIsImZhZGVTbGlkZSIsInNsaWRlSW5kZXgiLCJvcGFjaXR5IiwiZmFkZVNsaWRlT3V0IiwiZmlsdGVyU2xpZGVzIiwic2xpY2tGaWx0ZXIiLCJmb2N1c0hhbmRsZXIiLCIkc2YiLCJnZXRDdXJyZW50Iiwic2xpY2tDdXJyZW50U2xpZGUiLCJicmVha1BvaW50IiwiY291bnRlciIsInBhZ2VyUXR5IiwiZ2V0TGVmdCIsInZlcnRpY2FsSGVpZ2h0IiwidmVydGljYWxPZmZzZXQiLCJ0YXJnZXRTbGlkZSIsImNvZWYiLCJmbG9vciIsIm9mZnNldExlZnQiLCJvdXRlcldpZHRoIiwiZ2V0T3B0aW9uIiwic2xpY2tHZXRPcHRpb24iLCJpbmRleGVzIiwiZ2V0U2xpY2siLCJnZXRTbGlkZUNvdW50Iiwic2xpZGVzVHJhdmVyc2VkIiwic3dpcGVkU2xpZGUiLCJjZW50ZXJPZmZzZXQiLCJhYnMiLCJnb1RvIiwic2xpY2tHb1RvIiwiY3JlYXRpb24iLCJzZXRQcm9wcyIsInN0YXJ0TG9hZCIsImxvYWRTbGlkZXIiLCJpbml0aWFsaXplRXZlbnRzIiwidXBkYXRlQXJyb3dzIiwiaW5pdEFEQSIsIm51bURvdEdyb3VwcyIsInRhYkNvbnRyb2xJbmRleGVzIiwidmFsIiwic2xpZGVDb250cm9sSW5kZXgiLCJpbmRleE9mIiwiYXJpYUJ1dHRvbkNvbnRyb2wiLCJtYXBwZWRTbGlkZUluZGV4IiwiaW5pdEFycm93RXZlbnRzIiwiaW5pdERvdEV2ZW50cyIsImluaXRTbGlkZUV2ZW50cyIsImFjdGlvbiIsImluaXRVSSIsImxvYWRSYW5nZSIsImNsb25lUmFuZ2UiLCJyYW5nZVN0YXJ0IiwicmFuZ2VFbmQiLCJsb2FkSW1hZ2VzIiwiaW1hZ2VzU2NvcGUiLCJpbWFnZSIsImltYWdlU291cmNlIiwiaW1hZ2VTcmNTZXQiLCJpbWFnZVNpemVzIiwiaW1hZ2VUb0xvYWQiLCJvbmxvYWQiLCJvbmVycm9yIiwicHJldlNsaWRlIiwibmV4dFNsaWRlIiwicHJvZ3Jlc3NpdmVMYXp5TG9hZCIsInNsaWNrTmV4dCIsInBhdXNlIiwic2xpY2tQYXVzZSIsInBsYXkiLCJzbGlja1BsYXkiLCJwb3N0U2xpZGUiLCIkY3VycmVudFNsaWRlIiwiZm9jdXMiLCJzbGlja1ByZXYiLCJ0cnlDb3VudCIsIiRpbWdzVG9Mb2FkIiwiaW5pdGlhbGl6aW5nIiwibGFzdFZpc2libGVJbmRleCIsImN1cnJlbnRCcmVha3BvaW50IiwibCIsInJlc3BvbnNpdmVTZXR0aW5ncyIsInNwbGljZSIsIndpbmRvd0RlbGF5IiwicmVtb3ZlU2xpZGUiLCJzbGlja1JlbW92ZSIsInJlbW92ZUJlZm9yZSIsInJlbW92ZUFsbCIsInNldENTUyIsInBvc2l0aW9uUHJvcHMiLCJzZXREaW1lbnNpb25zIiwicGFkZGluZyIsIm9mZnNldCIsInNldEZhZGUiLCJzZXRIZWlnaHQiLCJzZXRPcHRpb24iLCJzbGlja1NldE9wdGlvbiIsIml0ZW0iLCJvcHQiLCJib2R5U3R5bGUiLCJXZWJraXRUcmFuc2l0aW9uIiwiTW96VHJhbnNpdGlvbiIsIm1zVHJhbnNpdGlvbiIsIk9UcmFuc2Zvcm0iLCJwZXJzcGVjdGl2ZVByb3BlcnR5Iiwid2Via2l0UGVyc3BlY3RpdmUiLCJNb3pUcmFuc2Zvcm0iLCJNb3pQZXJzcGVjdGl2ZSIsIndlYmtpdFRyYW5zZm9ybSIsIm1zVHJhbnNmb3JtIiwidHJhbnNmb3JtIiwiYWxsU2xpZGVzIiwicmVtYWluZGVyIiwiZXZlbkNvZWYiLCJpbmZpbml0ZUNvdW50IiwiY2xvbmUiLCJ0b2dnbGUiLCJ0YXJnZXRFbGVtZW50IiwicGFyZW50cyIsInN5bmMiLCJhbmltU2xpZGUiLCJvbGRTbGlkZSIsInNsaWRlTGVmdCIsIm5hdlRhcmdldCIsInN3aXBlRGlyZWN0aW9uIiwieERpc3QiLCJ5RGlzdCIsInIiLCJzd2lwZUFuZ2xlIiwiY3VyWCIsImN1clkiLCJhdGFuMiIsInJvdW5kIiwic3dpcGVFbmQiLCJzd2lwZUxlbmd0aCIsImVkZ2VIaXQiLCJtaW5Td2lwZSIsImZpbmdlckNvdW50IiwidG91Y2hlcyIsInN3aXBlU3RhcnQiLCJzd2lwZU1vdmUiLCJlZGdlV2FzSGl0IiwiY3VyTGVmdCIsInBvc2l0aW9uT2Zmc2V0IiwidmVydGljYWxTd2lwZUxlbmd0aCIsInBhZ2VYIiwiY2xpZW50WCIsInBhZ2VZIiwiY2xpZW50WSIsInNxcnQiLCJwb3ciLCJ1bmZpbHRlclNsaWRlcyIsInNsaWNrVW5maWx0ZXIiLCJmcm9tQnJlYWtwb2ludCIsInJldCIsInJlYWR5Iiwib2JqZWN0Rml0SW1hZ2VzIiwiQ29va2llcyIsInF1ZXJ5U2VsZWN0b3IiLCJsb2ciLCJjaGFuZ2UiLCJicmFuZHMiLCJ0eXBlcyIsInllYXJzIiwiYWpheF9vYmpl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QUUsb0JBREM7QUFFVGlILFVBQU0sRUFBRUEsTUFGQztBQUdUQyxTQUFLLEVBQUVBLEtBSEU7QUFJVEMsU0FKUztBQUlGQTtBQUpFLEdBQVg7QUFNQTE3QiwrQ0FBQyxDQUFDcVUsSUFBRixDQUFPO0FBQ0xPLE9BQUcsRUFBRSttQixXQUFXLENBQUNDLFFBRFo7QUFFTHgzQixRQUFJLEVBQUVBLElBRkQ7QUFHTDhILFFBQUksRUFBRSxNQUhEO0FBSUw0dkIsV0FBTyxFQUFFLFVBQVUxM0IsSUFBVixFQUFnQjtBQUN2QixVQUFJQSxJQUFKLEVBQVU7QUFDUnVELGNBQU0sQ0FBQ3lHLFFBQVAsQ0FBZ0JGLElBQWhCLEdBQXVCOUosSUFBdkI7QUFDRDs7QUFDQyxVQUFJQSxJQUFJLENBQUM2dkIsT0FBTCxDQUFhLFVBQWIsS0FBNEIsQ0FBaEMsRUFBbUM7QUFDakN0c0IsY0FBTSxDQUFDeUcsUUFBUCxDQUFnQkYsSUFBaEIsR0FBdUI5SixJQUF2QjtBQUNELE9BRkQsTUFFTztBQUNENjNCLGFBQUssQ0FBQzczQixJQUFELENBQUw7QUFDTDtBQUVKO0FBZEksR0FBUDtBQWdCRCxDQTVCRCxFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2hMQSx3QiIsImZpbGUiOiJhcHAuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gMCk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBLZXljb2RlIDEuMTMuMFxuICogaHR0cDovL2pxdWVyeXVpLmNvbVxuICpcbiAqIENvcHlyaWdodCBqUXVlcnkgRm91bmRhdGlvbiBhbmQgb3RoZXIgY29udHJpYnV0b3JzXG4gKiBSZWxlYXNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG4gKiBodHRwOi8vanF1ZXJ5Lm9yZy9saWNlbnNlXG4gKi9cblxuLy8+PmxhYmVsOiBLZXljb2RlXG4vLz4+Z3JvdXA6IENvcmVcbi8vPj5kZXNjcmlwdGlvbjogUHJvdmlkZSBrZXljb2RlcyBhcyBrZXluYW1lc1xuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL2pRdWVyeS51aS5rZXlDb2RlL1xuXG4oIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiLCBcIi4vdmVyc2lvblwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbnJldHVybiAkLnVpLmtleUNvZGUgPSB7XG5cdEJBQ0tTUEFDRTogOCxcblx0Q09NTUE6IDE4OCxcblx0REVMRVRFOiA0Nixcblx0RE9XTjogNDAsXG5cdEVORDogMzUsXG5cdEVOVEVSOiAxMyxcblx0RVNDQVBFOiAyNyxcblx0SE9NRTogMzYsXG5cdExFRlQ6IDM3LFxuXHRQQUdFX0RPV046IDM0LFxuXHRQQUdFX1VQOiAzMyxcblx0UEVSSU9EOiAxOTAsXG5cdFJJR0hUOiAzOSxcblx0U1BBQ0U6IDMyLFxuXHRUQUI6IDksXG5cdFVQOiAzOFxufTtcblxufSApO1xuIiwiKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG5yZXR1cm4gJC51aS5zYWZlQWN0aXZlRWxlbWVudCA9IGZ1bmN0aW9uKCBkb2N1bWVudCApIHtcblx0dmFyIGFjdGl2ZUVsZW1lbnQ7XG5cblx0Ly8gU3VwcG9ydDogSUUgOSBvbmx5XG5cdC8vIElFOSB0aHJvd3MgYW4gXCJVbnNwZWNpZmllZCBlcnJvclwiIGFjY2Vzc2luZyBkb2N1bWVudC5hY3RpdmVFbGVtZW50IGZyb20gYW4gPGlmcmFtZT5cblx0dHJ5IHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYWN0aXZlRWxlbWVudDtcblx0fSBjYXRjaCAoIGVycm9yICkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5ib2R5O1xuXHR9XG5cblx0Ly8gU3VwcG9ydDogSUUgOSAtIDExIG9ubHlcblx0Ly8gSUUgbWF5IHJldHVybiBudWxsIGluc3RlYWQgb2YgYW4gZWxlbWVudFxuXHQvLyBJbnRlcmVzdGluZ2x5LCB0aGlzIG9ubHkgc2VlbXMgdG8gb2NjdXIgd2hlbiBOT1QgaW4gYW4gaWZyYW1lXG5cdGlmICggIWFjdGl2ZUVsZW1lbnQgKSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmJvZHk7XG5cdH1cblxuXHQvLyBTdXBwb3J0OiBJRSAxMSBvbmx5XG5cdC8vIElFMTEgcmV0dXJucyBhIHNlZW1pbmdseSBlbXB0eSBvYmplY3QgaW4gc29tZSBjYXNlcyB3aGVuIGFjY2Vzc2luZ1xuXHQvLyBkb2N1bWVudC5hY3RpdmVFbGVtZW50IGZyb20gYW4gPGlmcmFtZT5cblx0aWYgKCAhYWN0aXZlRWxlbWVudC5ub2RlTmFtZSApIHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYm9keTtcblx0fVxuXG5cdHJldHVybiBhY3RpdmVFbGVtZW50O1xufTtcblxufSApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgVW5pcXVlIElEIDEuMTMuMFxuICogaHR0cDovL2pxdWVyeXVpLmNvbVxuICpcbiAqIENvcHlyaWdodCBqUXVlcnkgRm91bmRhdGlvbiBhbmQgb3RoZXIgY29udHJpYnV0b3JzXG4gKiBSZWxlYXNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG4gKiBodHRwOi8vanF1ZXJ5Lm9yZy9saWNlbnNlXG4gKi9cblxuLy8+PmxhYmVsOiB1bmlxdWVJZFxuLy8+Pmdyb3VwOiBDb3JlXG4vLz4+ZGVzY3JpcHRpb246IEZ1bmN0aW9ucyB0byBnZW5lcmF0ZSBhbmQgcmVtb3ZlIHVuaXF1ZUlkJ3Ncbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS91bmlxdWVJZC9cblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG5yZXR1cm4gJC5mbi5leHRlbmQoIHtcblx0dW5pcXVlSWQ6ICggZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHV1aWQgPSAwO1xuXG5cdFx0cmV0dXJuIGZ1bmN0aW9uKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdGlmICggIXRoaXMuaWQgKSB7XG5cdFx0XHRcdFx0dGhpcy5pZCA9IFwidWktaWQtXCIgKyAoICsrdXVpZCApO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0fTtcblx0fSApKCksXG5cblx0cmVtb3ZlVW5pcXVlSWQ6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0aWYgKCAvXnVpLWlkLVxcZCskLy50ZXN0KCB0aGlzLmlkICkgKSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5yZW1vdmVBdHRyKCBcImlkXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH1cbn0gKTtcblxufSApO1xuIiwiKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG4kLnVpID0gJC51aSB8fCB7fTtcblxucmV0dXJuICQudWkudmVyc2lvbiA9IFwiMS4xMy4wXCI7XG5cbn0gKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIFdpZGdldCAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogV2lkZ2V0XG4vLz4+Z3JvdXA6IENvcmVcbi8vPj5kZXNjcmlwdGlvbjogUHJvdmlkZXMgYSBmYWN0b3J5IGZvciBjcmVhdGluZyBzdGF0ZWZ1bCB3aWRnZXRzIHdpdGggYSBjb21tb24gQVBJLlxuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL2pRdWVyeS53aWRnZXQvXG4vLz4+ZGVtb3M6IGh0dHA6Ly9qcXVlcnl1aS5jb20vd2lkZ2V0L1xuXG4oIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiLCBcIi4vdmVyc2lvblwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciB3aWRnZXRVdWlkID0gMDtcbnZhciB3aWRnZXRIYXNPd25Qcm9wZXJ0eSA9IEFycmF5LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciB3aWRnZXRTbGljZSA9IEFycmF5LnByb3RvdHlwZS5zbGljZTtcblxuJC5jbGVhbkRhdGEgPSAoIGZ1bmN0aW9uKCBvcmlnICkge1xuXHRyZXR1cm4gZnVuY3Rpb24oIGVsZW1zICkge1xuXHRcdHZhciBldmVudHMsIGVsZW0sIGk7XG5cdFx0Zm9yICggaSA9IDA7ICggZWxlbSA9IGVsZW1zWyBpIF0gKSAhPSBudWxsOyBpKysgKSB7XG5cblx0XHRcdC8vIE9ubHkgdHJpZ2dlciByZW1vdmUgd2hlbiBuZWNlc3NhcnkgdG8gc2F2ZSB0aW1lXG5cdFx0XHRldmVudHMgPSAkLl9kYXRhKCBlbGVtLCBcImV2ZW50c1wiICk7XG5cdFx0XHRpZiAoIGV2ZW50cyAmJiBldmVudHMucmVtb3ZlICkge1xuXHRcdFx0XHQkKCBlbGVtICkudHJpZ2dlckhhbmRsZXIoIFwicmVtb3ZlXCIgKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0b3JpZyggZWxlbXMgKTtcblx0fTtcbn0gKSggJC5jbGVhbkRhdGEgKTtcblxuJC53aWRnZXQgPSBmdW5jdGlvbiggbmFtZSwgYmFzZSwgcHJvdG90eXBlICkge1xuXHR2YXIgZXhpc3RpbmdDb25zdHJ1Y3RvciwgY29uc3RydWN0b3IsIGJhc2VQcm90b3R5cGU7XG5cblx0Ly8gUHJveGllZFByb3RvdHlwZSBhbGxvd3MgdGhlIHByb3ZpZGVkIHByb3RvdHlwZSB0byByZW1haW4gdW5tb2RpZmllZFxuXHQvLyBzbyB0aGF0IGl0IGNhbiBiZSB1c2VkIGFzIGEgbWl4aW4gZm9yIG11bHRpcGxlIHdpZGdldHMgKCM4ODc2KVxuXHR2YXIgcHJveGllZFByb3RvdHlwZSA9IHt9O1xuXG5cdHZhciBuYW1lc3BhY2UgPSBuYW1lLnNwbGl0KCBcIi5cIiApWyAwIF07XG5cdG5hbWUgPSBuYW1lLnNwbGl0KCBcIi5cIiApWyAxIF07XG5cdHZhciBmdWxsTmFtZSA9IG5hbWVzcGFjZSArIFwiLVwiICsgbmFtZTtcblxuXHRpZiAoICFwcm90b3R5cGUgKSB7XG5cdFx0cHJvdG90eXBlID0gYmFzZTtcblx0XHRiYXNlID0gJC5XaWRnZXQ7XG5cdH1cblxuXHRpZiAoIEFycmF5LmlzQXJyYXkoIHByb3RvdHlwZSApICkge1xuXHRcdHByb3RvdHlwZSA9ICQuZXh0ZW5kLmFwcGx5KCBudWxsLCBbIHt9IF0uY29uY2F0KCBwcm90b3R5cGUgKSApO1xuXHR9XG5cblx0Ly8gQ3JlYXRlIHNlbGVjdG9yIGZvciBwbHVnaW5cblx0JC5leHByLnBzZXVkb3NbIGZ1bGxOYW1lLnRvTG93ZXJDYXNlKCkgXSA9IGZ1bmN0aW9uKCBlbGVtICkge1xuXHRcdHJldHVybiAhISQuZGF0YSggZWxlbSwgZnVsbE5hbWUgKTtcblx0fTtcblxuXHQkWyBuYW1lc3BhY2UgXSA9ICRbIG5hbWVzcGFjZSBdIHx8IHt9O1xuXHRleGlzdGluZ0NvbnN0cnVjdG9yID0gJFsgbmFtZXNwYWNlIF1bIG5hbWUgXTtcblx0Y29uc3RydWN0b3IgPSAkWyBuYW1lc3BhY2UgXVsgbmFtZSBdID0gZnVuY3Rpb24oIG9wdGlvbnMsIGVsZW1lbnQgKSB7XG5cblx0XHQvLyBBbGxvdyBpbnN0YW50aWF0aW9uIHdpdGhvdXQgXCJuZXdcIiBrZXl3b3JkXG5cdFx0aWYgKCAhdGhpcy5fY3JlYXRlV2lkZ2V0ICkge1xuXHRcdFx0cmV0dXJuIG5ldyBjb25zdHJ1Y3Rvciggb3B0aW9ucywgZWxlbWVudCApO1xuXHRcdH1cblxuXHRcdC8vIEFsbG93IGluc3RhbnRpYXRpb24gd2l0aG91dCBpbml0aWFsaXppbmcgZm9yIHNpbXBsZSBpbmhlcml0YW5jZVxuXHRcdC8vIG11c3QgdXNlIFwibmV3XCIga2V5d29yZCAodGhlIGNvZGUgYWJvdmUgYWx3YXlzIHBhc3NlcyBhcmdzKVxuXHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCApIHtcblx0XHRcdHRoaXMuX2NyZWF0ZVdpZGdldCggb3B0aW9ucywgZWxlbWVudCApO1xuXHRcdH1cblx0fTtcblxuXHQvLyBFeHRlbmQgd2l0aCB0aGUgZXhpc3RpbmcgY29uc3RydWN0b3IgdG8gY2Fycnkgb3ZlciBhbnkgc3RhdGljIHByb3BlcnRpZXNcblx0JC5leHRlbmQoIGNvbnN0cnVjdG9yLCBleGlzdGluZ0NvbnN0cnVjdG9yLCB7XG5cdFx0dmVyc2lvbjogcHJvdG90eXBlLnZlcnNpb24sXG5cblx0XHQvLyBDb3B5IHRoZSBvYmplY3QgdXNlZCB0byBjcmVhdGUgdGhlIHByb3RvdHlwZSBpbiBjYXNlIHdlIG5lZWQgdG9cblx0XHQvLyByZWRlZmluZSB0aGUgd2lkZ2V0IGxhdGVyXG5cdFx0X3Byb3RvOiAkLmV4dGVuZCgge30sIHByb3RvdHlwZSApLFxuXG5cdFx0Ly8gVHJhY2sgd2lkZ2V0cyB0aGF0IGluaGVyaXQgZnJvbSB0aGlzIHdpZGdldCBpbiBjYXNlIHRoaXMgd2lkZ2V0IGlzXG5cdFx0Ly8gcmVkZWZpbmVkIGFmdGVyIGEgd2lkZ2V0IGluaGVyaXRzIGZyb20gaXRcblx0XHRfY2hpbGRDb25zdHJ1Y3RvcnM6IFtdXG5cdH0gKTtcblxuXHRiYXNlUHJvdG90eXBlID0gbmV3IGJhc2UoKTtcblxuXHQvLyBXZSBuZWVkIHRvIG1ha2UgdGhlIG9wdGlvbnMgaGFzaCBhIHByb3BlcnR5IGRpcmVjdGx5IG9uIHRoZSBuZXcgaW5zdGFuY2Vcblx0Ly8gb3RoZXJ3aXNlIHdlJ2xsIG1vZGlmeSB0aGUgb3B0aW9ucyBoYXNoIG9uIHRoZSBwcm90b3R5cGUgdGhhdCB3ZSdyZVxuXHQvLyBpbmhlcml0aW5nIGZyb21cblx0YmFzZVByb3RvdHlwZS5vcHRpb25zID0gJC53aWRnZXQuZXh0ZW5kKCB7fSwgYmFzZVByb3RvdHlwZS5vcHRpb25zICk7XG5cdCQuZWFjaCggcHJvdG90eXBlLCBmdW5jdGlvbiggcHJvcCwgdmFsdWUgKSB7XG5cdFx0aWYgKCB0eXBlb2YgdmFsdWUgIT09IFwiZnVuY3Rpb25cIiApIHtcblx0XHRcdHByb3hpZWRQcm90b3R5cGVbIHByb3AgXSA9IHZhbHVlO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0XHRwcm94aWVkUHJvdG90eXBlWyBwcm9wIF0gPSAoIGZ1bmN0aW9uKCkge1xuXHRcdFx0ZnVuY3Rpb24gX3N1cGVyKCkge1xuXHRcdFx0XHRyZXR1cm4gYmFzZS5wcm90b3R5cGVbIHByb3AgXS5hcHBseSggdGhpcywgYXJndW1lbnRzICk7XG5cdFx0XHR9XG5cblx0XHRcdGZ1bmN0aW9uIF9zdXBlckFwcGx5KCBhcmdzICkge1xuXHRcdFx0XHRyZXR1cm4gYmFzZS5wcm90b3R5cGVbIHByb3AgXS5hcHBseSggdGhpcywgYXJncyApO1xuXHRcdFx0fVxuXG5cdFx0XHRyZXR1cm4gZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHZhciBfX3N1cGVyID0gdGhpcy5fc3VwZXI7XG5cdFx0XHRcdHZhciBfX3N1cGVyQXBwbHkgPSB0aGlzLl9zdXBlckFwcGx5O1xuXHRcdFx0XHR2YXIgcmV0dXJuVmFsdWU7XG5cblx0XHRcdFx0dGhpcy5fc3VwZXIgPSBfc3VwZXI7XG5cdFx0XHRcdHRoaXMuX3N1cGVyQXBwbHkgPSBfc3VwZXJBcHBseTtcblxuXHRcdFx0XHRyZXR1cm5WYWx1ZSA9IHZhbHVlLmFwcGx5KCB0aGlzLCBhcmd1bWVudHMgKTtcblxuXHRcdFx0XHR0aGlzLl9zdXBlciA9IF9fc3VwZXI7XG5cdFx0XHRcdHRoaXMuX3N1cGVyQXBwbHkgPSBfX3N1cGVyQXBwbHk7XG5cblx0XHRcdFx0cmV0dXJuIHJldHVyblZhbHVlO1xuXHRcdFx0fTtcblx0XHR9ICkoKTtcblx0fSApO1xuXHRjb25zdHJ1Y3Rvci5wcm90b3R5cGUgPSAkLndpZGdldC5leHRlbmQoIGJhc2VQcm90b3R5cGUsIHtcblxuXHRcdC8vIFRPRE86IHJlbW92ZSBzdXBwb3J0IGZvciB3aWRnZXRFdmVudFByZWZpeFxuXHRcdC8vIGFsd2F5cyB1c2UgdGhlIG5hbWUgKyBhIGNvbG9uIGFzIHRoZSBwcmVmaXgsIGUuZy4sIGRyYWdnYWJsZTpzdGFydFxuXHRcdC8vIGRvbid0IHByZWZpeCBmb3Igd2lkZ2V0cyB0aGF0IGFyZW4ndCBET00tYmFzZWRcblx0XHR3aWRnZXRFdmVudFByZWZpeDogZXhpc3RpbmdDb25zdHJ1Y3RvciA/ICggYmFzZVByb3RvdHlwZS53aWRnZXRFdmVudFByZWZpeCB8fCBuYW1lICkgOiBuYW1lXG5cdH0sIHByb3hpZWRQcm90b3R5cGUsIHtcblx0XHRjb25zdHJ1Y3RvcjogY29uc3RydWN0b3IsXG5cdFx0bmFtZXNwYWNlOiBuYW1lc3BhY2UsXG5cdFx0d2lkZ2V0TmFtZTogbmFtZSxcblx0XHR3aWRnZXRGdWxsTmFtZTogZnVsbE5hbWVcblx0fSApO1xuXG5cdC8vIElmIHRoaXMgd2lkZ2V0IGlzIGJlaW5nIHJlZGVmaW5lZCB0aGVuIHdlIG5lZWQgdG8gZmluZCBhbGwgd2lkZ2V0cyB0aGF0XG5cdC8vIGFyZSBpbmhlcml0aW5nIGZyb20gaXQgYW5kIHJlZGVmaW5lIGFsbCBvZiB0aGVtIHNvIHRoYXQgdGhleSBpbmhlcml0IGZyb21cblx0Ly8gdGhlIG5ldyB2ZXJzaW9uIG9mIHRoaXMgd2lkZ2V0LiBXZSdyZSBlc3NlbnRpYWxseSB0cnlpbmcgdG8gcmVwbGFjZSBvbmVcblx0Ly8gbGV2ZWwgaW4gdGhlIHByb3RvdHlwZSBjaGFpbi5cblx0aWYgKCBleGlzdGluZ0NvbnN0cnVjdG9yICkge1xuXHRcdCQuZWFjaCggZXhpc3RpbmdDb25zdHJ1Y3Rvci5fY2hpbGRDb25zdHJ1Y3RvcnMsIGZ1bmN0aW9uKCBpLCBjaGlsZCApIHtcblx0XHRcdHZhciBjaGlsZFByb3RvdHlwZSA9IGNoaWxkLnByb3RvdHlwZTtcblxuXHRcdFx0Ly8gUmVkZWZpbmUgdGhlIGNoaWxkIHdpZGdldCB1c2luZyB0aGUgc2FtZSBwcm90b3R5cGUgdGhhdCB3YXNcblx0XHRcdC8vIG9yaWdpbmFsbHkgdXNlZCwgYnV0IGluaGVyaXQgZnJvbSB0aGUgbmV3IHZlcnNpb24gb2YgdGhlIGJhc2Vcblx0XHRcdCQud2lkZ2V0KCBjaGlsZFByb3RvdHlwZS5uYW1lc3BhY2UgKyBcIi5cIiArIGNoaWxkUHJvdG90eXBlLndpZGdldE5hbWUsIGNvbnN0cnVjdG9yLFxuXHRcdFx0XHRjaGlsZC5fcHJvdG8gKTtcblx0XHR9ICk7XG5cblx0XHQvLyBSZW1vdmUgdGhlIGxpc3Qgb2YgZXhpc3RpbmcgY2hpbGQgY29uc3RydWN0b3JzIGZyb20gdGhlIG9sZCBjb25zdHJ1Y3RvclxuXHRcdC8vIHNvIHRoZSBvbGQgY2hpbGQgY29uc3RydWN0b3JzIGNhbiBiZSBnYXJiYWdlIGNvbGxlY3RlZFxuXHRcdGRlbGV0ZSBleGlzdGluZ0NvbnN0cnVjdG9yLl9jaGlsZENvbnN0cnVjdG9ycztcblx0fSBlbHNlIHtcblx0XHRiYXNlLl9jaGlsZENvbnN0cnVjdG9ycy5wdXNoKCBjb25zdHJ1Y3RvciApO1xuXHR9XG5cblx0JC53aWRnZXQuYnJpZGdlKCBuYW1lLCBjb25zdHJ1Y3RvciApO1xuXG5cdHJldHVybiBjb25zdHJ1Y3Rvcjtcbn07XG5cbiQud2lkZ2V0LmV4dGVuZCA9IGZ1bmN0aW9uKCB0YXJnZXQgKSB7XG5cdHZhciBpbnB1dCA9IHdpZGdldFNsaWNlLmNhbGwoIGFyZ3VtZW50cywgMSApO1xuXHR2YXIgaW5wdXRJbmRleCA9IDA7XG5cdHZhciBpbnB1dExlbmd0aCA9IGlucHV0Lmxlbmd0aDtcblx0dmFyIGtleTtcblx0dmFyIHZhbHVlO1xuXG5cdGZvciAoIDsgaW5wdXRJbmRleCA8IGlucHV0TGVuZ3RoOyBpbnB1dEluZGV4KysgKSB7XG5cdFx0Zm9yICgga2V5IGluIGlucHV0WyBpbnB1dEluZGV4IF0gKSB7XG5cdFx0XHR2YWx1ZSA9IGlucHV0WyBpbnB1dEluZGV4IF1bIGtleSBdO1xuXHRcdFx0aWYgKCB3aWRnZXRIYXNPd25Qcm9wZXJ0eS5jYWxsKCBpbnB1dFsgaW5wdXRJbmRleCBdLCBrZXkgKSAmJiB2YWx1ZSAhPT0gdW5kZWZpbmVkICkge1xuXG5cdFx0XHRcdC8vIENsb25lIG9iamVjdHNcblx0XHRcdFx0aWYgKCAkLmlzUGxhaW5PYmplY3QoIHZhbHVlICkgKSB7XG5cdFx0XHRcdFx0dGFyZ2V0WyBrZXkgXSA9ICQuaXNQbGFpbk9iamVjdCggdGFyZ2V0WyBrZXkgXSApID9cblx0XHRcdFx0XHRcdCQud2lkZ2V0LmV4dGVuZCgge30sIHRhcmdldFsga2V5IF0sIHZhbHVlICkgOlxuXG5cdFx0XHRcdFx0XHQvLyBEb24ndCBleHRlbmQgc3RyaW5ncywgYXJyYXlzLCBldGMuIHdpdGggb2JqZWN0c1xuXHRcdFx0XHRcdFx0JC53aWRnZXQuZXh0ZW5kKCB7fSwgdmFsdWUgKTtcblxuXHRcdFx0XHQvLyBDb3B5IGV2ZXJ5dGhpbmcgZWxzZSBieSByZWZlcmVuY2Vcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR0YXJnZXRbIGtleSBdID0gdmFsdWU7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdH1cblx0cmV0dXJuIHRhcmdldDtcbn07XG5cbiQud2lkZ2V0LmJyaWRnZSA9IGZ1bmN0aW9uKCBuYW1lLCBvYmplY3QgKSB7XG5cdHZhciBmdWxsTmFtZSA9IG9iamVjdC5wcm90b3R5cGUud2lkZ2V0RnVsbE5hbWUgfHwgbmFtZTtcblx0JC5mblsgbmFtZSBdID0gZnVuY3Rpb24oIG9wdGlvbnMgKSB7XG5cdFx0dmFyIGlzTWV0aG9kQ2FsbCA9IHR5cGVvZiBvcHRpb25zID09PSBcInN0cmluZ1wiO1xuXHRcdHZhciBhcmdzID0gd2lkZ2V0U2xpY2UuY2FsbCggYXJndW1lbnRzLCAxICk7XG5cdFx0dmFyIHJldHVyblZhbHVlID0gdGhpcztcblxuXHRcdGlmICggaXNNZXRob2RDYWxsICkge1xuXG5cdFx0XHQvLyBJZiB0aGlzIGlzIGFuIGVtcHR5IGNvbGxlY3Rpb24sIHdlIG5lZWQgdG8gaGF2ZSB0aGUgaW5zdGFuY2UgbWV0aG9kXG5cdFx0XHQvLyByZXR1cm4gdW5kZWZpbmVkIGluc3RlYWQgb2YgdGhlIGpRdWVyeSBpbnN0YW5jZVxuXHRcdFx0aWYgKCAhdGhpcy5sZW5ndGggJiYgb3B0aW9ucyA9PT0gXCJpbnN0YW5jZVwiICkge1xuXHRcdFx0XHRyZXR1cm5WYWx1ZSA9IHVuZGVmaW5lZDtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRoaXMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdFx0dmFyIG1ldGhvZFZhbHVlO1xuXHRcdFx0XHRcdHZhciBpbnN0YW5jZSA9ICQuZGF0YSggdGhpcywgZnVsbE5hbWUgKTtcblxuXHRcdFx0XHRcdGlmICggb3B0aW9ucyA9PT0gXCJpbnN0YW5jZVwiICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuVmFsdWUgPSBpbnN0YW5jZTtcblx0XHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRpZiAoICFpbnN0YW5jZSApIHtcblx0XHRcdFx0XHRcdHJldHVybiAkLmVycm9yKCBcImNhbm5vdCBjYWxsIG1ldGhvZHMgb24gXCIgKyBuYW1lICtcblx0XHRcdFx0XHRcdFx0XCIgcHJpb3IgdG8gaW5pdGlhbGl6YXRpb247IFwiICtcblx0XHRcdFx0XHRcdFx0XCJhdHRlbXB0ZWQgdG8gY2FsbCBtZXRob2QgJ1wiICsgb3B0aW9ucyArIFwiJ1wiICk7XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0aWYgKCB0eXBlb2YgaW5zdGFuY2VbIG9wdGlvbnMgXSAhPT0gXCJmdW5jdGlvblwiIHx8XG5cdFx0XHRcdFx0XHRvcHRpb25zLmNoYXJBdCggMCApID09PSBcIl9cIiApIHtcblx0XHRcdFx0XHRcdHJldHVybiAkLmVycm9yKCBcIm5vIHN1Y2ggbWV0aG9kICdcIiArIG9wdGlvbnMgKyBcIicgZm9yIFwiICsgbmFtZSArXG5cdFx0XHRcdFx0XHRcdFwiIHdpZGdldCBpbnN0YW5jZVwiICk7XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0bWV0aG9kVmFsdWUgPSBpbnN0YW5jZVsgb3B0aW9ucyBdLmFwcGx5KCBpbnN0YW5jZSwgYXJncyApO1xuXG5cdFx0XHRcdFx0aWYgKCBtZXRob2RWYWx1ZSAhPT0gaW5zdGFuY2UgJiYgbWV0aG9kVmFsdWUgIT09IHVuZGVmaW5lZCApIHtcblx0XHRcdFx0XHRcdHJldHVyblZhbHVlID0gbWV0aG9kVmFsdWUgJiYgbWV0aG9kVmFsdWUuanF1ZXJ5ID9cblx0XHRcdFx0XHRcdFx0cmV0dXJuVmFsdWUucHVzaFN0YWNrKCBtZXRob2RWYWx1ZS5nZXQoKSApIDpcblx0XHRcdFx0XHRcdFx0bWV0aG9kVmFsdWU7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9ICk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIHtcblxuXHRcdFx0Ly8gQWxsb3cgbXVsdGlwbGUgaGFzaGVzIHRvIGJlIHBhc3NlZCBvbiBpbml0XG5cdFx0XHRpZiAoIGFyZ3MubGVuZ3RoICkge1xuXHRcdFx0XHRvcHRpb25zID0gJC53aWRnZXQuZXh0ZW5kLmFwcGx5KCBudWxsLCBbIG9wdGlvbnMgXS5jb25jYXQoIGFyZ3MgKSApO1xuXHRcdFx0fVxuXG5cdFx0XHR0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR2YXIgaW5zdGFuY2UgPSAkLmRhdGEoIHRoaXMsIGZ1bGxOYW1lICk7XG5cdFx0XHRcdGlmICggaW5zdGFuY2UgKSB7XG5cdFx0XHRcdFx0aW5zdGFuY2Uub3B0aW9uKCBvcHRpb25zIHx8IHt9ICk7XG5cdFx0XHRcdFx0aWYgKCBpbnN0YW5jZS5faW5pdCApIHtcblx0XHRcdFx0XHRcdGluc3RhbmNlLl9pbml0KCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdCQuZGF0YSggdGhpcywgZnVsbE5hbWUsIG5ldyBvYmplY3QoIG9wdGlvbnMsIHRoaXMgKSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHJldHVyblZhbHVlO1xuXHR9O1xufTtcblxuJC5XaWRnZXQgPSBmdW5jdGlvbiggLyogb3B0aW9ucywgZWxlbWVudCAqLyApIHt9O1xuJC5XaWRnZXQuX2NoaWxkQ29uc3RydWN0b3JzID0gW107XG5cbiQuV2lkZ2V0LnByb3RvdHlwZSA9IHtcblx0d2lkZ2V0TmFtZTogXCJ3aWRnZXRcIixcblx0d2lkZ2V0RXZlbnRQcmVmaXg6IFwiXCIsXG5cdGRlZmF1bHRFbGVtZW50OiBcIjxkaXY+XCIsXG5cblx0b3B0aW9uczoge1xuXHRcdGNsYXNzZXM6IHt9LFxuXHRcdGRpc2FibGVkOiBmYWxzZSxcblxuXHRcdC8vIENhbGxiYWNrc1xuXHRcdGNyZWF0ZTogbnVsbFxuXHR9LFxuXG5cdF9jcmVhdGVXaWRnZXQ6IGZ1bmN0aW9uKCBvcHRpb25zLCBlbGVtZW50ICkge1xuXHRcdGVsZW1lbnQgPSAkKCBlbGVtZW50IHx8IHRoaXMuZGVmYXVsdEVsZW1lbnQgfHwgdGhpcyApWyAwIF07XG5cdFx0dGhpcy5lbGVtZW50ID0gJCggZWxlbWVudCApO1xuXHRcdHRoaXMudXVpZCA9IHdpZGdldFV1aWQrKztcblx0XHR0aGlzLmV2ZW50TmFtZXNwYWNlID0gXCIuXCIgKyB0aGlzLndpZGdldE5hbWUgKyB0aGlzLnV1aWQ7XG5cblx0XHR0aGlzLmJpbmRpbmdzID0gJCgpO1xuXHRcdHRoaXMuaG92ZXJhYmxlID0gJCgpO1xuXHRcdHRoaXMuZm9jdXNhYmxlID0gJCgpO1xuXHRcdHRoaXMuY2xhc3Nlc0VsZW1lbnRMb29rdXAgPSB7fTtcblxuXHRcdGlmICggZWxlbWVudCAhPT0gdGhpcyApIHtcblx0XHRcdCQuZGF0YSggZWxlbWVudCwgdGhpcy53aWRnZXRGdWxsTmFtZSwgdGhpcyApO1xuXHRcdFx0dGhpcy5fb24oIHRydWUsIHRoaXMuZWxlbWVudCwge1xuXHRcdFx0XHRyZW1vdmU6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0XHRpZiAoIGV2ZW50LnRhcmdldCA9PT0gZWxlbWVudCApIHtcblx0XHRcdFx0XHRcdHRoaXMuZGVzdHJveSgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdFx0dGhpcy5kb2N1bWVudCA9ICQoIGVsZW1lbnQuc3R5bGUgP1xuXG5cdFx0XHRcdC8vIEVsZW1lbnQgd2l0aGluIHRoZSBkb2N1bWVudFxuXHRcdFx0XHRlbGVtZW50Lm93bmVyRG9jdW1lbnQgOlxuXG5cdFx0XHRcdC8vIEVsZW1lbnQgaXMgd2luZG93IG9yIGRvY3VtZW50XG5cdFx0XHRcdGVsZW1lbnQuZG9jdW1lbnQgfHwgZWxlbWVudCApO1xuXHRcdFx0dGhpcy53aW5kb3cgPSAkKCB0aGlzLmRvY3VtZW50WyAwIF0uZGVmYXVsdFZpZXcgfHwgdGhpcy5kb2N1bWVudFsgMCBdLnBhcmVudFdpbmRvdyApO1xuXHRcdH1cblxuXHRcdHRoaXMub3B0aW9ucyA9ICQud2lkZ2V0LmV4dGVuZCgge30sXG5cdFx0XHR0aGlzLm9wdGlvbnMsXG5cdFx0XHR0aGlzLl9nZXRDcmVhdGVPcHRpb25zKCksXG5cdFx0XHRvcHRpb25zICk7XG5cblx0XHR0aGlzLl9jcmVhdGUoKTtcblxuXHRcdGlmICggdGhpcy5vcHRpb25zLmRpc2FibGVkICkge1xuXHRcdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApO1xuXHRcdH1cblxuXHRcdHRoaXMuX3RyaWdnZXIoIFwiY3JlYXRlXCIsIG51bGwsIHRoaXMuX2dldENyZWF0ZUV2ZW50RGF0YSgpICk7XG5cdFx0dGhpcy5faW5pdCgpO1xuXHR9LFxuXG5cdF9nZXRDcmVhdGVPcHRpb25zOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4ge307XG5cdH0sXG5cblx0X2dldENyZWF0ZUV2ZW50RGF0YTogJC5ub29wLFxuXG5cdF9jcmVhdGU6ICQubm9vcCxcblxuXHRfaW5pdDogJC5ub29wLFxuXG5cdGRlc3Ryb3k6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciB0aGF0ID0gdGhpcztcblxuXHRcdHRoaXMuX2Rlc3Ryb3koKTtcblx0XHQkLmVhY2goIHRoaXMuY2xhc3Nlc0VsZW1lbnRMb29rdXAsIGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdFx0dGhhdC5fcmVtb3ZlQ2xhc3MoIHZhbHVlLCBrZXkgKTtcblx0XHR9ICk7XG5cblx0XHQvLyBXZSBjYW4gcHJvYmFibHkgcmVtb3ZlIHRoZSB1bmJpbmQgY2FsbHMgaW4gMi4wXG5cdFx0Ly8gYWxsIGV2ZW50IGJpbmRpbmdzIHNob3VsZCBnbyB0aHJvdWdoIHRoaXMuX29uKClcblx0XHR0aGlzLmVsZW1lbnRcblx0XHRcdC5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKVxuXHRcdFx0LnJlbW92ZURhdGEoIHRoaXMud2lkZ2V0RnVsbE5hbWUgKTtcblx0XHR0aGlzLndpZGdldCgpXG5cdFx0XHQub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlIClcblx0XHRcdC5yZW1vdmVBdHRyKCBcImFyaWEtZGlzYWJsZWRcIiApO1xuXG5cdFx0Ly8gQ2xlYW4gdXAgZXZlbnRzIGFuZCBzdGF0ZXNcblx0XHR0aGlzLmJpbmRpbmdzLm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApO1xuXHR9LFxuXG5cdF9kZXN0cm95OiAkLm5vb3AsXG5cblx0d2lkZ2V0OiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5lbGVtZW50O1xuXHR9LFxuXG5cdG9wdGlvbjogZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0dmFyIG9wdGlvbnMgPSBrZXk7XG5cdFx0dmFyIHBhcnRzO1xuXHRcdHZhciBjdXJPcHRpb247XG5cdFx0dmFyIGk7XG5cblx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggPT09IDAgKSB7XG5cblx0XHRcdC8vIERvbid0IHJldHVybiBhIHJlZmVyZW5jZSB0byB0aGUgaW50ZXJuYWwgaGFzaFxuXHRcdFx0cmV0dXJuICQud2lkZ2V0LmV4dGVuZCgge30sIHRoaXMub3B0aW9ucyApO1xuXHRcdH1cblxuXHRcdGlmICggdHlwZW9mIGtleSA9PT0gXCJzdHJpbmdcIiApIHtcblxuXHRcdFx0Ly8gSGFuZGxlIG5lc3RlZCBrZXlzLCBlLmcuLCBcImZvby5iYXJcIiA9PiB7IGZvbzogeyBiYXI6IF9fXyB9IH1cblx0XHRcdG9wdGlvbnMgPSB7fTtcblx0XHRcdHBhcnRzID0ga2V5LnNwbGl0KCBcIi5cIiApO1xuXHRcdFx0a2V5ID0gcGFydHMuc2hpZnQoKTtcblx0XHRcdGlmICggcGFydHMubGVuZ3RoICkge1xuXHRcdFx0XHRjdXJPcHRpb24gPSBvcHRpb25zWyBrZXkgXSA9ICQud2lkZ2V0LmV4dGVuZCgge30sIHRoaXMub3B0aW9uc1sga2V5IF0gKTtcblx0XHRcdFx0Zm9yICggaSA9IDA7IGkgPCBwYXJ0cy5sZW5ndGggLSAxOyBpKysgKSB7XG5cdFx0XHRcdFx0Y3VyT3B0aW9uWyBwYXJ0c1sgaSBdIF0gPSBjdXJPcHRpb25bIHBhcnRzWyBpIF0gXSB8fCB7fTtcblx0XHRcdFx0XHRjdXJPcHRpb24gPSBjdXJPcHRpb25bIHBhcnRzWyBpIF0gXTtcblx0XHRcdFx0fVxuXHRcdFx0XHRrZXkgPSBwYXJ0cy5wb3AoKTtcblx0XHRcdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoID09PSAxICkge1xuXHRcdFx0XHRcdHJldHVybiBjdXJPcHRpb25bIGtleSBdID09PSB1bmRlZmluZWQgPyBudWxsIDogY3VyT3B0aW9uWyBrZXkgXTtcblx0XHRcdFx0fVxuXHRcdFx0XHRjdXJPcHRpb25bIGtleSBdID0gdmFsdWU7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggPT09IDEgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIHRoaXMub3B0aW9uc1sga2V5IF0gPT09IHVuZGVmaW5lZCA/IG51bGwgOiB0aGlzLm9wdGlvbnNbIGtleSBdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdG9wdGlvbnNbIGtleSBdID0gdmFsdWU7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0dGhpcy5fc2V0T3B0aW9ucyggb3B0aW9ucyApO1xuXG5cdFx0cmV0dXJuIHRoaXM7XG5cdH0sXG5cblx0X3NldE9wdGlvbnM6IGZ1bmN0aW9uKCBvcHRpb25zICkge1xuXHRcdHZhciBrZXk7XG5cblx0XHRmb3IgKCBrZXkgaW4gb3B0aW9ucyApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbigga2V5LCBvcHRpb25zWyBrZXkgXSApO1xuXHRcdH1cblxuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9zZXRPcHRpb246IGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdGlmICgga2V5ID09PSBcImNsYXNzZXNcIiApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbkNsYXNzZXMoIHZhbHVlICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5vcHRpb25zWyBrZXkgXSA9IHZhbHVlO1xuXG5cdFx0aWYgKCBrZXkgPT09IFwiZGlzYWJsZWRcIiApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCB2YWx1ZSApO1xuXHRcdH1cblxuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9zZXRPcHRpb25DbGFzc2VzOiBmdW5jdGlvbiggdmFsdWUgKSB7XG5cdFx0dmFyIGNsYXNzS2V5LCBlbGVtZW50cywgY3VycmVudEVsZW1lbnRzO1xuXG5cdFx0Zm9yICggY2xhc3NLZXkgaW4gdmFsdWUgKSB7XG5cdFx0XHRjdXJyZW50RWxlbWVudHMgPSB0aGlzLmNsYXNzZXNFbGVtZW50TG9va3VwWyBjbGFzc0tleSBdO1xuXHRcdFx0aWYgKCB2YWx1ZVsgY2xhc3NLZXkgXSA9PT0gdGhpcy5vcHRpb25zLmNsYXNzZXNbIGNsYXNzS2V5IF0gfHxcblx0XHRcdFx0XHQhY3VycmVudEVsZW1lbnRzIHx8XG5cdFx0XHRcdFx0IWN1cnJlbnRFbGVtZW50cy5sZW5ndGggKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBXZSBhcmUgZG9pbmcgdGhpcyB0byBjcmVhdGUgYSBuZXcgalF1ZXJ5IG9iamVjdCBiZWNhdXNlIHRoZSBfcmVtb3ZlQ2xhc3MoKSBjYWxsXG5cdFx0XHQvLyBvbiB0aGUgbmV4dCBsaW5lIGlzIGdvaW5nIHRvIGRlc3Ryb3kgdGhlIHJlZmVyZW5jZSB0byB0aGUgY3VycmVudCBlbGVtZW50cyBiZWluZ1xuXHRcdFx0Ly8gdHJhY2tlZC4gV2UgbmVlZCB0byBzYXZlIGEgY29weSBvZiB0aGlzIGNvbGxlY3Rpb24gc28gdGhhdCB3ZSBjYW4gYWRkIHRoZSBuZXcgY2xhc3Nlc1xuXHRcdFx0Ly8gYmVsb3cuXG5cdFx0XHRlbGVtZW50cyA9ICQoIGN1cnJlbnRFbGVtZW50cy5nZXQoKSApO1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIGN1cnJlbnRFbGVtZW50cywgY2xhc3NLZXkgKTtcblxuXHRcdFx0Ly8gV2UgZG9uJ3QgdXNlIF9hZGRDbGFzcygpIGhlcmUsIGJlY2F1c2UgdGhhdCB1c2VzIHRoaXMub3B0aW9ucy5jbGFzc2VzXG5cdFx0XHQvLyBmb3IgZ2VuZXJhdGluZyB0aGUgc3RyaW5nIG9mIGNsYXNzZXMuIFdlIHdhbnQgdG8gdXNlIHRoZSB2YWx1ZSBwYXNzZWQgaW4gZnJvbVxuXHRcdFx0Ly8gX3NldE9wdGlvbigpLCB0aGlzIGlzIHRoZSBuZXcgdmFsdWUgb2YgdGhlIGNsYXNzZXMgb3B0aW9uIHdoaWNoIHdhcyBwYXNzZWQgdG9cblx0XHRcdC8vIF9zZXRPcHRpb24oKS4gV2UgcGFzcyB0aGlzIHZhbHVlIGRpcmVjdGx5IHRvIF9jbGFzc2VzKCkuXG5cdFx0XHRlbGVtZW50cy5hZGRDbGFzcyggdGhpcy5fY2xhc3Nlcygge1xuXHRcdFx0XHRlbGVtZW50OiBlbGVtZW50cyxcblx0XHRcdFx0a2V5czogY2xhc3NLZXksXG5cdFx0XHRcdGNsYXNzZXM6IHZhbHVlLFxuXHRcdFx0XHRhZGQ6IHRydWVcblx0XHRcdH0gKSApO1xuXHRcdH1cblx0fSxcblxuXHRfc2V0T3B0aW9uRGlzYWJsZWQ6IGZ1bmN0aW9uKCB2YWx1ZSApIHtcblx0XHR0aGlzLl90b2dnbGVDbGFzcyggdGhpcy53aWRnZXQoKSwgdGhpcy53aWRnZXRGdWxsTmFtZSArIFwiLWRpc2FibGVkXCIsIG51bGwsICEhdmFsdWUgKTtcblxuXHRcdC8vIElmIHRoZSB3aWRnZXQgaXMgYmVjb21pbmcgZGlzYWJsZWQsIHRoZW4gbm90aGluZyBpcyBpbnRlcmFjdGl2ZVxuXHRcdGlmICggdmFsdWUgKSB7XG5cdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggdGhpcy5ob3ZlcmFibGUsIG51bGwsIFwidWktc3RhdGUtaG92ZXJcIiApO1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIHRoaXMuZm9jdXNhYmxlLCBudWxsLCBcInVpLXN0YXRlLWZvY3VzXCIgKTtcblx0XHR9XG5cdH0sXG5cblx0ZW5hYmxlOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2V0T3B0aW9ucyggeyBkaXNhYmxlZDogZmFsc2UgfSApO1xuXHR9LFxuXG5cdGRpc2FibGU6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLl9zZXRPcHRpb25zKCB7IGRpc2FibGVkOiB0cnVlIH0gKTtcblx0fSxcblxuXHRfY2xhc3NlczogZnVuY3Rpb24oIG9wdGlvbnMgKSB7XG5cdFx0dmFyIGZ1bGwgPSBbXTtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cblx0XHRvcHRpb25zID0gJC5leHRlbmQoIHtcblx0XHRcdGVsZW1lbnQ6IHRoaXMuZWxlbWVudCxcblx0XHRcdGNsYXNzZXM6IHRoaXMub3B0aW9ucy5jbGFzc2VzIHx8IHt9XG5cdFx0fSwgb3B0aW9ucyApO1xuXG5cdFx0ZnVuY3Rpb24gYmluZFJlbW92ZUV2ZW50KCkge1xuXHRcdFx0b3B0aW9ucy5lbGVtZW50LmVhY2goIGZ1bmN0aW9uKCBfLCBlbGVtZW50ICkge1xuXHRcdFx0XHR2YXIgaXNUcmFja2VkID0gJC5tYXAoIHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXAsIGZ1bmN0aW9uKCBlbGVtZW50cyApIHtcblx0XHRcdFx0XHRyZXR1cm4gZWxlbWVudHM7XG5cdFx0XHRcdH0gKVxuXHRcdFx0XHRcdC5zb21lKCBmdW5jdGlvbiggZWxlbWVudHMgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZWxlbWVudHMuaXMoIGVsZW1lbnQgKTtcblx0XHRcdFx0XHR9ICk7XG5cblx0XHRcdFx0aWYgKCAhaXNUcmFja2VkICkge1xuXHRcdFx0XHRcdHRoYXQuX29uKCAkKCBlbGVtZW50ICksIHtcblx0XHRcdFx0XHRcdHJlbW92ZTogXCJfdW50cmFja0NsYXNzZXNFbGVtZW50XCJcblx0XHRcdFx0XHR9ICk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHR9XG5cblx0XHRmdW5jdGlvbiBwcm9jZXNzQ2xhc3NTdHJpbmcoIGNsYXNzZXMsIGNoZWNrT3B0aW9uICkge1xuXHRcdFx0dmFyIGN1cnJlbnQsIGk7XG5cdFx0XHRmb3IgKCBpID0gMDsgaSA8IGNsYXNzZXMubGVuZ3RoOyBpKysgKSB7XG5cdFx0XHRcdGN1cnJlbnQgPSB0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwWyBjbGFzc2VzWyBpIF0gXSB8fCAkKCk7XG5cdFx0XHRcdGlmICggb3B0aW9ucy5hZGQgKSB7XG5cdFx0XHRcdFx0YmluZFJlbW92ZUV2ZW50KCk7XG5cdFx0XHRcdFx0Y3VycmVudCA9ICQoICQudW5pcXVlU29ydCggY3VycmVudC5nZXQoKS5jb25jYXQoIG9wdGlvbnMuZWxlbWVudC5nZXQoKSApICkgKTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRjdXJyZW50ID0gJCggY3VycmVudC5ub3QoIG9wdGlvbnMuZWxlbWVudCApLmdldCgpICk7XG5cdFx0XHRcdH1cblx0XHRcdFx0dGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cFsgY2xhc3Nlc1sgaSBdIF0gPSBjdXJyZW50O1xuXHRcdFx0XHRmdWxsLnB1c2goIGNsYXNzZXNbIGkgXSApO1xuXHRcdFx0XHRpZiAoIGNoZWNrT3B0aW9uICYmIG9wdGlvbnMuY2xhc3Nlc1sgY2xhc3Nlc1sgaSBdIF0gKSB7XG5cdFx0XHRcdFx0ZnVsbC5wdXNoKCBvcHRpb25zLmNsYXNzZXNbIGNsYXNzZXNbIGkgXSBdICk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cblx0XHRpZiAoIG9wdGlvbnMua2V5cyApIHtcblx0XHRcdHByb2Nlc3NDbGFzc1N0cmluZyggb3B0aW9ucy5rZXlzLm1hdGNoKCAvXFxTKy9nICkgfHwgW10sIHRydWUgKTtcblx0XHR9XG5cdFx0aWYgKCBvcHRpb25zLmV4dHJhICkge1xuXHRcdFx0cHJvY2Vzc0NsYXNzU3RyaW5nKCBvcHRpb25zLmV4dHJhLm1hdGNoKCAvXFxTKy9nICkgfHwgW10gKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gZnVsbC5qb2luKCBcIiBcIiApO1xuXHR9LFxuXG5cdF91bnRyYWNrQ2xhc3Nlc0VsZW1lbnQ6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cdFx0JC5lYWNoKCB0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwLCBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRcdGlmICggJC5pbkFycmF5KCBldmVudC50YXJnZXQsIHZhbHVlICkgIT09IC0xICkge1xuXHRcdFx0XHR0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwWyBrZXkgXSA9ICQoIHZhbHVlLm5vdCggZXZlbnQudGFyZ2V0ICkuZ2V0KCkgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cblx0XHR0aGlzLl9vZmYoICQoIGV2ZW50LnRhcmdldCApICk7XG5cdH0sXG5cblx0X3JlbW92ZUNsYXNzOiBmdW5jdGlvbiggZWxlbWVudCwga2V5cywgZXh0cmEgKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3RvZ2dsZUNsYXNzKCBlbGVtZW50LCBrZXlzLCBleHRyYSwgZmFsc2UgKTtcblx0fSxcblxuXHRfYWRkQ2xhc3M6IGZ1bmN0aW9uKCBlbGVtZW50LCBrZXlzLCBleHRyYSApIHtcblx0XHRyZXR1cm4gdGhpcy5fdG9nZ2xlQ2xhc3MoIGVsZW1lbnQsIGtleXMsIGV4dHJhLCB0cnVlICk7XG5cdH0sXG5cblx0X3RvZ2dsZUNsYXNzOiBmdW5jdGlvbiggZWxlbWVudCwga2V5cywgZXh0cmEsIGFkZCApIHtcblx0XHRhZGQgPSAoIHR5cGVvZiBhZGQgPT09IFwiYm9vbGVhblwiICkgPyBhZGQgOiBleHRyYTtcblx0XHR2YXIgc2hpZnQgPSAoIHR5cGVvZiBlbGVtZW50ID09PSBcInN0cmluZ1wiIHx8IGVsZW1lbnQgPT09IG51bGwgKSxcblx0XHRcdG9wdGlvbnMgPSB7XG5cdFx0XHRcdGV4dHJhOiBzaGlmdCA/IGtleXMgOiBleHRyYSxcblx0XHRcdFx0a2V5czogc2hpZnQgPyBlbGVtZW50IDoga2V5cyxcblx0XHRcdFx0ZWxlbWVudDogc2hpZnQgPyB0aGlzLmVsZW1lbnQgOiBlbGVtZW50LFxuXHRcdFx0XHRhZGQ6IGFkZFxuXHRcdFx0fTtcblx0XHRvcHRpb25zLmVsZW1lbnQudG9nZ2xlQ2xhc3MoIHRoaXMuX2NsYXNzZXMoIG9wdGlvbnMgKSwgYWRkICk7XG5cdFx0cmV0dXJuIHRoaXM7XG5cdH0sXG5cblx0X29uOiBmdW5jdGlvbiggc3VwcHJlc3NEaXNhYmxlZENoZWNrLCBlbGVtZW50LCBoYW5kbGVycyApIHtcblx0XHR2YXIgZGVsZWdhdGVFbGVtZW50O1xuXHRcdHZhciBpbnN0YW5jZSA9IHRoaXM7XG5cblx0XHQvLyBObyBzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgZmxhZywgc2h1ZmZsZSBhcmd1bWVudHNcblx0XHRpZiAoIHR5cGVvZiBzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgIT09IFwiYm9vbGVhblwiICkge1xuXHRcdFx0aGFuZGxlcnMgPSBlbGVtZW50O1xuXHRcdFx0ZWxlbWVudCA9IHN1cHByZXNzRGlzYWJsZWRDaGVjaztcblx0XHRcdHN1cHByZXNzRGlzYWJsZWRDaGVjayA9IGZhbHNlO1xuXHRcdH1cblxuXHRcdC8vIE5vIGVsZW1lbnQgYXJndW1lbnQsIHNodWZmbGUgYW5kIHVzZSB0aGlzLmVsZW1lbnRcblx0XHRpZiAoICFoYW5kbGVycyApIHtcblx0XHRcdGhhbmRsZXJzID0gZWxlbWVudDtcblx0XHRcdGVsZW1lbnQgPSB0aGlzLmVsZW1lbnQ7XG5cdFx0XHRkZWxlZ2F0ZUVsZW1lbnQgPSB0aGlzLndpZGdldCgpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRlbGVtZW50ID0gZGVsZWdhdGVFbGVtZW50ID0gJCggZWxlbWVudCApO1xuXHRcdFx0dGhpcy5iaW5kaW5ncyA9IHRoaXMuYmluZGluZ3MuYWRkKCBlbGVtZW50ICk7XG5cdFx0fVxuXG5cdFx0JC5lYWNoKCBoYW5kbGVycywgZnVuY3Rpb24oIGV2ZW50LCBoYW5kbGVyICkge1xuXHRcdFx0ZnVuY3Rpb24gaGFuZGxlclByb3h5KCkge1xuXG5cdFx0XHRcdC8vIEFsbG93IHdpZGdldHMgdG8gY3VzdG9taXplIHRoZSBkaXNhYmxlZCBoYW5kbGluZ1xuXHRcdFx0XHQvLyAtIGRpc2FibGVkIGFzIGFuIGFycmF5IGluc3RlYWQgb2YgYm9vbGVhblxuXHRcdFx0XHQvLyAtIGRpc2FibGVkIGNsYXNzIGFzIG1ldGhvZCBmb3IgZGlzYWJsaW5nIGluZGl2aWR1YWwgcGFydHNcblx0XHRcdFx0aWYgKCAhc3VwcHJlc3NEaXNhYmxlZENoZWNrICYmXG5cdFx0XHRcdFx0XHQoIGluc3RhbmNlLm9wdGlvbnMuZGlzYWJsZWQgPT09IHRydWUgfHxcblx0XHRcdFx0XHRcdCQoIHRoaXMgKS5oYXNDbGFzcyggXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICkgKSApIHtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuICggdHlwZW9mIGhhbmRsZXIgPT09IFwic3RyaW5nXCIgPyBpbnN0YW5jZVsgaGFuZGxlciBdIDogaGFuZGxlciApXG5cdFx0XHRcdFx0LmFwcGx5KCBpbnN0YW5jZSwgYXJndW1lbnRzICk7XG5cdFx0XHR9XG5cblx0XHRcdC8vIENvcHkgdGhlIGd1aWQgc28gZGlyZWN0IHVuYmluZGluZyB3b3Jrc1xuXHRcdFx0aWYgKCB0eXBlb2YgaGFuZGxlciAhPT0gXCJzdHJpbmdcIiApIHtcblx0XHRcdFx0aGFuZGxlclByb3h5Lmd1aWQgPSBoYW5kbGVyLmd1aWQgPVxuXHRcdFx0XHRcdGhhbmRsZXIuZ3VpZCB8fCBoYW5kbGVyUHJveHkuZ3VpZCB8fCAkLmd1aWQrKztcblx0XHRcdH1cblxuXHRcdFx0dmFyIG1hdGNoID0gZXZlbnQubWF0Y2goIC9eKFtcXHc6LV0qKVxccyooLiopJC8gKTtcblx0XHRcdHZhciBldmVudE5hbWUgPSBtYXRjaFsgMSBdICsgaW5zdGFuY2UuZXZlbnROYW1lc3BhY2U7XG5cdFx0XHR2YXIgc2VsZWN0b3IgPSBtYXRjaFsgMiBdO1xuXG5cdFx0XHRpZiAoIHNlbGVjdG9yICkge1xuXHRcdFx0XHRkZWxlZ2F0ZUVsZW1lbnQub24oIGV2ZW50TmFtZSwgc2VsZWN0b3IsIGhhbmRsZXJQcm94eSApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZWxlbWVudC5vbiggZXZlbnROYW1lLCBoYW5kbGVyUHJveHkgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH0sXG5cblx0X29mZjogZnVuY3Rpb24oIGVsZW1lbnQsIGV2ZW50TmFtZSApIHtcblx0XHRldmVudE5hbWUgPSAoIGV2ZW50TmFtZSB8fCBcIlwiICkuc3BsaXQoIFwiIFwiICkuam9pbiggdGhpcy5ldmVudE5hbWVzcGFjZSArIFwiIFwiICkgK1xuXHRcdFx0dGhpcy5ldmVudE5hbWVzcGFjZTtcblx0XHRlbGVtZW50Lm9mZiggZXZlbnROYW1lICk7XG5cblx0XHQvLyBDbGVhciB0aGUgc3RhY2sgdG8gYXZvaWQgbWVtb3J5IGxlYWtzICgjMTAwNTYpXG5cdFx0dGhpcy5iaW5kaW5ncyA9ICQoIHRoaXMuYmluZGluZ3Mubm90KCBlbGVtZW50ICkuZ2V0KCkgKTtcblx0XHR0aGlzLmZvY3VzYWJsZSA9ICQoIHRoaXMuZm9jdXNhYmxlLm5vdCggZWxlbWVudCApLmdldCgpICk7XG5cdFx0dGhpcy5ob3ZlcmFibGUgPSAkKCB0aGlzLmhvdmVyYWJsZS5ub3QoIGVsZW1lbnQgKS5nZXQoKSApO1xuXHR9LFxuXG5cdF9kZWxheTogZnVuY3Rpb24oIGhhbmRsZXIsIGRlbGF5ICkge1xuXHRcdGZ1bmN0aW9uIGhhbmRsZXJQcm94eSgpIHtcblx0XHRcdHJldHVybiAoIHR5cGVvZiBoYW5kbGVyID09PSBcInN0cmluZ1wiID8gaW5zdGFuY2VbIGhhbmRsZXIgXSA6IGhhbmRsZXIgKVxuXHRcdFx0XHQuYXBwbHkoIGluc3RhbmNlLCBhcmd1bWVudHMgKTtcblx0XHR9XG5cdFx0dmFyIGluc3RhbmNlID0gdGhpcztcblx0XHRyZXR1cm4gc2V0VGltZW91dCggaGFuZGxlclByb3h5LCBkZWxheSB8fCAwICk7XG5cdH0sXG5cblx0X2hvdmVyYWJsZTogZnVuY3Rpb24oIGVsZW1lbnQgKSB7XG5cdFx0dGhpcy5ob3ZlcmFibGUgPSB0aGlzLmhvdmVyYWJsZS5hZGQoIGVsZW1lbnQgKTtcblx0XHR0aGlzLl9vbiggZWxlbWVudCwge1xuXHRcdFx0bW91c2VlbnRlcjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9hZGRDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWhvdmVyXCIgKTtcblx0XHRcdH0sXG5cdFx0XHRtb3VzZWxlYXZlOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksIG51bGwsIFwidWktc3RhdGUtaG92ZXJcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0fSxcblxuXHRfZm9jdXNhYmxlOiBmdW5jdGlvbiggZWxlbWVudCApIHtcblx0XHR0aGlzLmZvY3VzYWJsZSA9IHRoaXMuZm9jdXNhYmxlLmFkZCggZWxlbWVudCApO1xuXHRcdHRoaXMuX29uKCBlbGVtZW50LCB7XG5cdFx0XHRmb2N1c2luOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdHRoaXMuX2FkZENsYXNzKCAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksIG51bGwsIFwidWktc3RhdGUtZm9jdXNcIiApO1xuXHRcdFx0fSxcblx0XHRcdGZvY3Vzb3V0OiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksIG51bGwsIFwidWktc3RhdGUtZm9jdXNcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0fSxcblxuXHRfdHJpZ2dlcjogZnVuY3Rpb24oIHR5cGUsIGV2ZW50LCBkYXRhICkge1xuXHRcdHZhciBwcm9wLCBvcmlnO1xuXHRcdHZhciBjYWxsYmFjayA9IHRoaXMub3B0aW9uc1sgdHlwZSBdO1xuXG5cdFx0ZGF0YSA9IGRhdGEgfHwge307XG5cdFx0ZXZlbnQgPSAkLkV2ZW50KCBldmVudCApO1xuXHRcdGV2ZW50LnR5cGUgPSAoIHR5cGUgPT09IHRoaXMud2lkZ2V0RXZlbnRQcmVmaXggP1xuXHRcdFx0dHlwZSA6XG5cdFx0XHR0aGlzLndpZGdldEV2ZW50UHJlZml4ICsgdHlwZSApLnRvTG93ZXJDYXNlKCk7XG5cblx0XHQvLyBUaGUgb3JpZ2luYWwgZXZlbnQgbWF5IGNvbWUgZnJvbSBhbnkgZWxlbWVudFxuXHRcdC8vIHNvIHdlIG5lZWQgdG8gcmVzZXQgdGhlIHRhcmdldCBvbiB0aGUgbmV3IGV2ZW50XG5cdFx0ZXZlbnQudGFyZ2V0ID0gdGhpcy5lbGVtZW50WyAwIF07XG5cblx0XHQvLyBDb3B5IG9yaWdpbmFsIGV2ZW50IHByb3BlcnRpZXMgb3ZlciB0byB0aGUgbmV3IGV2ZW50XG5cdFx0b3JpZyA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQ7XG5cdFx0aWYgKCBvcmlnICkge1xuXHRcdFx0Zm9yICggcHJvcCBpbiBvcmlnICkge1xuXHRcdFx0XHRpZiAoICEoIHByb3AgaW4gZXZlbnQgKSApIHtcblx0XHRcdFx0XHRldmVudFsgcHJvcCBdID0gb3JpZ1sgcHJvcCBdO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0dGhpcy5lbGVtZW50LnRyaWdnZXIoIGV2ZW50LCBkYXRhICk7XG5cdFx0cmV0dXJuICEoIHR5cGVvZiBjYWxsYmFjayA9PT0gXCJmdW5jdGlvblwiICYmXG5cdFx0XHRjYWxsYmFjay5hcHBseSggdGhpcy5lbGVtZW50WyAwIF0sIFsgZXZlbnQgXS5jb25jYXQoIGRhdGEgKSApID09PSBmYWxzZSB8fFxuXHRcdFx0ZXZlbnQuaXNEZWZhdWx0UHJldmVudGVkKCkgKTtcblx0fVxufTtcblxuJC5lYWNoKCB7IHNob3c6IFwiZmFkZUluXCIsIGhpZGU6IFwiZmFkZU91dFwiIH0sIGZ1bmN0aW9uKCBtZXRob2QsIGRlZmF1bHRFZmZlY3QgKSB7XG5cdCQuV2lkZ2V0LnByb3RvdHlwZVsgXCJfXCIgKyBtZXRob2QgXSA9IGZ1bmN0aW9uKCBlbGVtZW50LCBvcHRpb25zLCBjYWxsYmFjayApIHtcblx0XHRpZiAoIHR5cGVvZiBvcHRpb25zID09PSBcInN0cmluZ1wiICkge1xuXHRcdFx0b3B0aW9ucyA9IHsgZWZmZWN0OiBvcHRpb25zIH07XG5cdFx0fVxuXG5cdFx0dmFyIGhhc09wdGlvbnM7XG5cdFx0dmFyIGVmZmVjdE5hbWUgPSAhb3B0aW9ucyA/XG5cdFx0XHRtZXRob2QgOlxuXHRcdFx0b3B0aW9ucyA9PT0gdHJ1ZSB8fCB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJudW1iZXJcIiA/XG5cdFx0XHRcdGRlZmF1bHRFZmZlY3QgOlxuXHRcdFx0XHRvcHRpb25zLmVmZmVjdCB8fCBkZWZhdWx0RWZmZWN0O1xuXG5cdFx0b3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG5cdFx0aWYgKCB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJudW1iZXJcIiApIHtcblx0XHRcdG9wdGlvbnMgPSB7IGR1cmF0aW9uOiBvcHRpb25zIH07XG5cdFx0fSBlbHNlIGlmICggb3B0aW9ucyA9PT0gdHJ1ZSApIHtcblx0XHRcdG9wdGlvbnMgPSB7fTtcblx0XHR9XG5cblx0XHRoYXNPcHRpb25zID0gISQuaXNFbXB0eU9iamVjdCggb3B0aW9ucyApO1xuXHRcdG9wdGlvbnMuY29tcGxldGUgPSBjYWxsYmFjaztcblxuXHRcdGlmICggb3B0aW9ucy5kZWxheSApIHtcblx0XHRcdGVsZW1lbnQuZGVsYXkoIG9wdGlvbnMuZGVsYXkgKTtcblx0XHR9XG5cblx0XHRpZiAoIGhhc09wdGlvbnMgJiYgJC5lZmZlY3RzICYmICQuZWZmZWN0cy5lZmZlY3RbIGVmZmVjdE5hbWUgXSApIHtcblx0XHRcdGVsZW1lbnRbIG1ldGhvZCBdKCBvcHRpb25zICk7XG5cdFx0fSBlbHNlIGlmICggZWZmZWN0TmFtZSAhPT0gbWV0aG9kICYmIGVsZW1lbnRbIGVmZmVjdE5hbWUgXSApIHtcblx0XHRcdGVsZW1lbnRbIGVmZmVjdE5hbWUgXSggb3B0aW9ucy5kdXJhdGlvbiwgb3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrICk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGVsZW1lbnQucXVldWUoIGZ1bmN0aW9uKCBuZXh0ICkge1xuXHRcdFx0XHQkKCB0aGlzIClbIG1ldGhvZCBdKCk7XG5cdFx0XHRcdGlmICggY2FsbGJhY2sgKSB7XG5cdFx0XHRcdFx0Y2FsbGJhY2suY2FsbCggZWxlbWVudFsgMCBdICk7XG5cdFx0XHRcdH1cblx0XHRcdFx0bmV4dCgpO1xuXHRcdFx0fSApO1xuXHRcdH1cblx0fTtcbn0gKTtcblxucmV0dXJuICQud2lkZ2V0O1xuXG59ICk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBUYWJzIDEuMTMuMFxuICogaHR0cDovL2pxdWVyeXVpLmNvbVxuICpcbiAqIENvcHlyaWdodCBqUXVlcnkgRm91bmRhdGlvbiBhbmQgb3RoZXIgY29udHJpYnV0b3JzXG4gKiBSZWxlYXNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG4gKiBodHRwOi8vanF1ZXJ5Lm9yZy9saWNlbnNlXG4gKi9cblxuLy8+PmxhYmVsOiBUYWJzXG4vLz4+Z3JvdXA6IFdpZGdldHNcbi8vPj5kZXNjcmlwdGlvbjogVHJhbnNmb3JtcyBhIHNldCBvZiBjb250YWluZXIgZWxlbWVudHMgaW50byBhIHRhYiBzdHJ1Y3R1cmUuXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20vdGFicy9cbi8vPj5kZW1vczogaHR0cDovL2pxdWVyeXVpLmNvbS90YWJzL1xuLy8+PmNzcy5zdHJ1Y3R1cmU6IC4uLy4uL3RoZW1lcy9iYXNlL2NvcmUuY3NzXG4vLz4+Y3NzLnN0cnVjdHVyZTogLi4vLi4vdGhlbWVzL2Jhc2UvdGFicy5jc3Ncbi8vPj5jc3MudGhlbWU6IC4uLy4uL3RoZW1lcy9iYXNlL3RoZW1lLmNzc1xuXG4oIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggW1xuXHRcdFx0XCJqcXVlcnlcIixcblx0XHRcdFwiLi4va2V5Y29kZVwiLFxuXHRcdFx0XCIuLi9zYWZlLWFjdGl2ZS1lbGVtZW50XCIsXG5cdFx0XHRcIi4uL3VuaXF1ZS1pZFwiLFxuXHRcdFx0XCIuLi92ZXJzaW9uXCIsXG5cdFx0XHRcIi4uL3dpZGdldFwiXG5cdFx0XSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxuJC53aWRnZXQoIFwidWkudGFic1wiLCB7XG5cdHZlcnNpb246IFwiMS4xMy4wXCIsXG5cdGRlbGF5OiAzMDAsXG5cdG9wdGlvbnM6IHtcblx0XHRhY3RpdmU6IG51bGwsXG5cdFx0Y2xhc3Nlczoge1xuXHRcdFx0XCJ1aS10YWJzXCI6IFwidWktY29ybmVyLWFsbFwiLFxuXHRcdFx0XCJ1aS10YWJzLW5hdlwiOiBcInVpLWNvcm5lci1hbGxcIixcblx0XHRcdFwidWktdGFicy1wYW5lbFwiOiBcInVpLWNvcm5lci1ib3R0b21cIixcblx0XHRcdFwidWktdGFicy10YWJcIjogXCJ1aS1jb3JuZXItdG9wXCJcblx0XHR9LFxuXHRcdGNvbGxhcHNpYmxlOiBmYWxzZSxcblx0XHRldmVudDogXCJjbGlja1wiLFxuXHRcdGhlaWdodFN0eWxlOiBcImNvbnRlbnRcIixcblx0XHRoaWRlOiBudWxsLFxuXHRcdHNob3c6IG51bGwsXG5cblx0XHQvLyBDYWxsYmFja3Ncblx0XHRhY3RpdmF0ZTogbnVsbCxcblx0XHRiZWZvcmVBY3RpdmF0ZTogbnVsbCxcblx0XHRiZWZvcmVMb2FkOiBudWxsLFxuXHRcdGxvYWQ6IG51bGxcblx0fSxcblxuXHRfaXNMb2NhbDogKCBmdW5jdGlvbigpIHtcblx0XHR2YXIgcmhhc2ggPSAvIy4qJC87XG5cblx0XHRyZXR1cm4gZnVuY3Rpb24oIGFuY2hvciApIHtcblx0XHRcdHZhciBhbmNob3JVcmwsIGxvY2F0aW9uVXJsO1xuXG5cdFx0XHRhbmNob3JVcmwgPSBhbmNob3IuaHJlZi5yZXBsYWNlKCByaGFzaCwgXCJcIiApO1xuXHRcdFx0bG9jYXRpb25VcmwgPSBsb2NhdGlvbi5ocmVmLnJlcGxhY2UoIHJoYXNoLCBcIlwiICk7XG5cblx0XHRcdC8vIERlY29kaW5nIG1heSB0aHJvdyBhbiBlcnJvciBpZiB0aGUgVVJMIGlzbid0IFVURi04ICgjOTUxOClcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGFuY2hvclVybCA9IGRlY29kZVVSSUNvbXBvbmVudCggYW5jaG9yVXJsICk7XG5cdFx0XHR9IGNhdGNoICggZXJyb3IgKSB7fVxuXHRcdFx0dHJ5IHtcblx0XHRcdFx0bG9jYXRpb25VcmwgPSBkZWNvZGVVUklDb21wb25lbnQoIGxvY2F0aW9uVXJsICk7XG5cdFx0XHR9IGNhdGNoICggZXJyb3IgKSB7fVxuXG5cdFx0XHRyZXR1cm4gYW5jaG9yLmhhc2gubGVuZ3RoID4gMSAmJiBhbmNob3JVcmwgPT09IGxvY2F0aW9uVXJsO1xuXHRcdH07XG5cdH0gKSgpLFxuXG5cdF9jcmVhdGU6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdG9wdGlvbnMgPSB0aGlzLm9wdGlvbnM7XG5cblx0XHR0aGlzLnJ1bm5pbmcgPSBmYWxzZTtcblxuXHRcdHRoaXMuX2FkZENsYXNzKCBcInVpLXRhYnNcIiwgXCJ1aS13aWRnZXQgdWktd2lkZ2V0LWNvbnRlbnRcIiApO1xuXHRcdHRoaXMuX3RvZ2dsZUNsYXNzKCBcInVpLXRhYnMtY29sbGFwc2libGVcIiwgbnVsbCwgb3B0aW9ucy5jb2xsYXBzaWJsZSApO1xuXG5cdFx0dGhpcy5fcHJvY2Vzc1RhYnMoKTtcblx0XHRvcHRpb25zLmFjdGl2ZSA9IHRoaXMuX2luaXRpYWxBY3RpdmUoKTtcblxuXHRcdC8vIFRha2UgZGlzYWJsaW5nIHRhYnMgdmlhIGNsYXNzIGF0dHJpYnV0ZSBmcm9tIEhUTUxcblx0XHQvLyBpbnRvIGFjY291bnQgYW5kIHVwZGF0ZSBvcHRpb24gcHJvcGVybHkuXG5cdFx0aWYgKCBBcnJheS5pc0FycmF5KCBvcHRpb25zLmRpc2FibGVkICkgKSB7XG5cdFx0XHRvcHRpb25zLmRpc2FibGVkID0gJC51bmlxdWVTb3J0KCBvcHRpb25zLmRpc2FibGVkLmNvbmNhdChcblx0XHRcdFx0JC5tYXAoIHRoaXMudGFicy5maWx0ZXIoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSwgZnVuY3Rpb24oIGxpICkge1xuXHRcdFx0XHRcdHJldHVybiB0aGF0LnRhYnMuaW5kZXgoIGxpICk7XG5cdFx0XHRcdH0gKVxuXHRcdFx0KSApLnNvcnQoKTtcblx0XHR9XG5cblx0XHQvLyBDaGVjayBmb3IgbGVuZ3RoIGF2b2lkcyBlcnJvciB3aGVuIGluaXRpYWxpemluZyBlbXB0eSBsaXN0XG5cdFx0aWYgKCB0aGlzLm9wdGlvbnMuYWN0aXZlICE9PSBmYWxzZSAmJiB0aGlzLmFuY2hvcnMubGVuZ3RoICkge1xuXHRcdFx0dGhpcy5hY3RpdmUgPSB0aGlzLl9maW5kQWN0aXZlKCBvcHRpb25zLmFjdGl2ZSApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR0aGlzLmFjdGl2ZSA9ICQoKTtcblx0XHR9XG5cblx0XHR0aGlzLl9yZWZyZXNoKCk7XG5cblx0XHRpZiAoIHRoaXMuYWN0aXZlLmxlbmd0aCApIHtcblx0XHRcdHRoaXMubG9hZCggb3B0aW9ucy5hY3RpdmUgKTtcblx0XHR9XG5cdH0sXG5cblx0X2luaXRpYWxBY3RpdmU6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciBhY3RpdmUgPSB0aGlzLm9wdGlvbnMuYWN0aXZlLFxuXHRcdFx0Y29sbGFwc2libGUgPSB0aGlzLm9wdGlvbnMuY29sbGFwc2libGUsXG5cdFx0XHRsb2NhdGlvbkhhc2ggPSBsb2NhdGlvbi5oYXNoLnN1YnN0cmluZyggMSApO1xuXG5cdFx0aWYgKCBhY3RpdmUgPT09IG51bGwgKSB7XG5cblx0XHRcdC8vIGNoZWNrIHRoZSBmcmFnbWVudCBpZGVudGlmaWVyIGluIHRoZSBVUkxcblx0XHRcdGlmICggbG9jYXRpb25IYXNoICkge1xuXHRcdFx0XHR0aGlzLnRhYnMuZWFjaCggZnVuY3Rpb24oIGksIHRhYiApIHtcblx0XHRcdFx0XHRpZiAoICQoIHRhYiApLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICkgPT09IGxvY2F0aW9uSGFzaCApIHtcblx0XHRcdFx0XHRcdGFjdGl2ZSA9IGk7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9ICk7XG5cdFx0XHR9XG5cblx0XHRcdC8vIENoZWNrIGZvciBhIHRhYiBtYXJrZWQgYWN0aXZlIHZpYSBhIGNsYXNzXG5cdFx0XHRpZiAoIGFjdGl2ZSA9PT0gbnVsbCApIHtcblx0XHRcdFx0YWN0aXZlID0gdGhpcy50YWJzLmluZGV4KCB0aGlzLnRhYnMuZmlsdGVyKCBcIi51aS10YWJzLWFjdGl2ZVwiICkgKTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gTm8gYWN0aXZlIHRhYiwgc2V0IHRvIGZhbHNlXG5cdFx0XHRpZiAoIGFjdGl2ZSA9PT0gbnVsbCB8fCBhY3RpdmUgPT09IC0xICkge1xuXHRcdFx0XHRhY3RpdmUgPSB0aGlzLnRhYnMubGVuZ3RoID8gMCA6IGZhbHNlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdC8vIEhhbmRsZSBudW1iZXJzOiBuZWdhdGl2ZSwgb3V0IG9mIHJhbmdlXG5cdFx0aWYgKCBhY3RpdmUgIT09IGZhbHNlICkge1xuXHRcdFx0YWN0aXZlID0gdGhpcy50YWJzLmluZGV4KCB0aGlzLnRhYnMuZXEoIGFjdGl2ZSApICk7XG5cdFx0XHRpZiAoIGFjdGl2ZSA9PT0gLTEgKSB7XG5cdFx0XHRcdGFjdGl2ZSA9IGNvbGxhcHNpYmxlID8gZmFsc2UgOiAwO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdC8vIERvbid0IGFsbG93IGNvbGxhcHNpYmxlOiBmYWxzZSBhbmQgYWN0aXZlOiBmYWxzZVxuXHRcdGlmICggIWNvbGxhcHNpYmxlICYmIGFjdGl2ZSA9PT0gZmFsc2UgJiYgdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdGFjdGl2ZSA9IDA7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGFjdGl2ZTtcblx0fSxcblxuXHRfZ2V0Q3JlYXRlRXZlbnREYXRhOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4ge1xuXHRcdFx0dGFiOiB0aGlzLmFjdGl2ZSxcblx0XHRcdHBhbmVsOiAhdGhpcy5hY3RpdmUubGVuZ3RoID8gJCgpIDogdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRoaXMuYWN0aXZlIClcblx0XHR9O1xuXHR9LFxuXG5cdF90YWJLZXlkb3duOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIGZvY3VzZWRUYWIgPSAkKCAkLnVpLnNhZmVBY3RpdmVFbGVtZW50KCB0aGlzLmRvY3VtZW50WyAwIF0gKSApLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0c2VsZWN0ZWRJbmRleCA9IHRoaXMudGFicy5pbmRleCggZm9jdXNlZFRhYiApLFxuXHRcdFx0Z29pbmdGb3J3YXJkID0gdHJ1ZTtcblxuXHRcdGlmICggdGhpcy5faGFuZGxlUGFnZU5hdiggZXZlbnQgKSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRzd2l0Y2ggKCBldmVudC5rZXlDb2RlICkge1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLlJJR0hUOlxuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkRPV046XG5cdFx0XHRzZWxlY3RlZEluZGV4Kys7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlICQudWkua2V5Q29kZS5VUDpcblx0XHRjYXNlICQudWkua2V5Q29kZS5MRUZUOlxuXHRcdFx0Z29pbmdGb3J3YXJkID0gZmFsc2U7XG5cdFx0XHRzZWxlY3RlZEluZGV4LS07XG5cdFx0XHRicmVhaztcblx0XHRjYXNlICQudWkua2V5Q29kZS5FTkQ6XG5cdFx0XHRzZWxlY3RlZEluZGV4ID0gdGhpcy5hbmNob3JzLmxlbmd0aCAtIDE7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlICQudWkua2V5Q29kZS5IT01FOlxuXHRcdFx0c2VsZWN0ZWRJbmRleCA9IDA7XG5cdFx0XHRicmVhaztcblx0XHRjYXNlICQudWkua2V5Q29kZS5TUEFDRTpcblxuXHRcdFx0Ly8gQWN0aXZhdGUgb25seSwgbm8gY29sbGFwc2luZ1xuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdGNsZWFyVGltZW91dCggdGhpcy5hY3RpdmF0aW5nICk7XG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggc2VsZWN0ZWRJbmRleCApO1xuXHRcdFx0cmV0dXJuO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkVOVEVSOlxuXG5cdFx0XHQvLyBUb2dnbGUgKGNhbmNlbCBkZWxheWVkIGFjdGl2YXRpb24sIGFsbG93IGNvbGxhcHNpbmcpXG5cdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0Y2xlYXJUaW1lb3V0KCB0aGlzLmFjdGl2YXRpbmcgKTtcblxuXHRcdFx0Ly8gRGV0ZXJtaW5lIGlmIHdlIHNob3VsZCBjb2xsYXBzZSBvciBhY3RpdmF0ZVxuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHNlbGVjdGVkSW5kZXggPT09IHRoaXMub3B0aW9ucy5hY3RpdmUgPyBmYWxzZSA6IHNlbGVjdGVkSW5kZXggKTtcblx0XHRcdHJldHVybjtcblx0XHRkZWZhdWx0OlxuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIEZvY3VzIHRoZSBhcHByb3ByaWF0ZSB0YWIsIGJhc2VkIG9uIHdoaWNoIGtleSB3YXMgcHJlc3NlZFxuXHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0Y2xlYXJUaW1lb3V0KCB0aGlzLmFjdGl2YXRpbmcgKTtcblx0XHRzZWxlY3RlZEluZGV4ID0gdGhpcy5fZm9jdXNOZXh0VGFiKCBzZWxlY3RlZEluZGV4LCBnb2luZ0ZvcndhcmQgKTtcblxuXHRcdC8vIE5hdmlnYXRpbmcgd2l0aCBjb250cm9sL2NvbW1hbmQga2V5IHdpbGwgcHJldmVudCBhdXRvbWF0aWMgYWN0aXZhdGlvblxuXHRcdGlmICggIWV2ZW50LmN0cmxLZXkgJiYgIWV2ZW50Lm1ldGFLZXkgKSB7XG5cblx0XHRcdC8vIFVwZGF0ZSBhcmlhLXNlbGVjdGVkIGltbWVkaWF0ZWx5IHNvIHRoYXQgQVQgdGhpbmsgdGhlIHRhYiBpcyBhbHJlYWR5IHNlbGVjdGVkLlxuXHRcdFx0Ly8gT3RoZXJ3aXNlIEFUIG1heSBjb25mdXNlIHRoZSB1c2VyIGJ5IHN0YXRpbmcgdGhhdCB0aGV5IG5lZWQgdG8gYWN0aXZhdGUgdGhlIHRhYixcblx0XHRcdC8vIGJ1dCB0aGUgdGFiIHdpbGwgYWxyZWFkeSBiZSBhY3RpdmF0ZWQgYnkgdGhlIHRpbWUgdGhlIGFubm91bmNlbWVudCBmaW5pc2hlcy5cblx0XHRcdGZvY3VzZWRUYWIuYXR0ciggXCJhcmlhLXNlbGVjdGVkXCIsIFwiZmFsc2VcIiApO1xuXHRcdFx0dGhpcy50YWJzLmVxKCBzZWxlY3RlZEluZGV4ICkuYXR0ciggXCJhcmlhLXNlbGVjdGVkXCIsIFwidHJ1ZVwiICk7XG5cblx0XHRcdHRoaXMuYWN0aXZhdGluZyA9IHRoaXMuX2RlbGF5KCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dGhpcy5vcHRpb24oIFwiYWN0aXZlXCIsIHNlbGVjdGVkSW5kZXggKTtcblx0XHRcdH0sIHRoaXMuZGVsYXkgKTtcblx0XHR9XG5cdH0sXG5cblx0X3BhbmVsS2V5ZG93bjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdGlmICggdGhpcy5faGFuZGxlUGFnZU5hdiggZXZlbnQgKSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBDdHJsK3VwIG1vdmVzIGZvY3VzIHRvIHRoZSBjdXJyZW50IHRhYlxuXHRcdGlmICggZXZlbnQuY3RybEtleSAmJiBldmVudC5rZXlDb2RlID09PSAkLnVpLmtleUNvZGUuVVAgKSB7XG5cdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0dGhpcy5hY3RpdmUudHJpZ2dlciggXCJmb2N1c1wiICk7XG5cdFx0fVxuXHR9LFxuXG5cdC8vIEFsdCtwYWdlIHVwL2Rvd24gbW92ZXMgZm9jdXMgdG8gdGhlIHByZXZpb3VzL25leHQgdGFiIChhbmQgYWN0aXZhdGVzKVxuXHRfaGFuZGxlUGFnZU5hdjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdGlmICggZXZlbnQuYWx0S2V5ICYmIGV2ZW50LmtleUNvZGUgPT09ICQudWkua2V5Q29kZS5QQUdFX1VQICkge1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHRoaXMuX2ZvY3VzTmV4dFRhYiggdGhpcy5vcHRpb25zLmFjdGl2ZSAtIDEsIGZhbHNlICkgKTtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0XHRpZiAoIGV2ZW50LmFsdEtleSAmJiBldmVudC5rZXlDb2RlID09PSAkLnVpLmtleUNvZGUuUEFHRV9ET1dOICkge1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHRoaXMuX2ZvY3VzTmV4dFRhYiggdGhpcy5vcHRpb25zLmFjdGl2ZSArIDEsIHRydWUgKSApO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHR9LFxuXG5cdF9maW5kTmV4dFRhYjogZnVuY3Rpb24oIGluZGV4LCBnb2luZ0ZvcndhcmQgKSB7XG5cdFx0dmFyIGxhc3RUYWJJbmRleCA9IHRoaXMudGFicy5sZW5ndGggLSAxO1xuXG5cdFx0ZnVuY3Rpb24gY29uc3RyYWluKCkge1xuXHRcdFx0aWYgKCBpbmRleCA+IGxhc3RUYWJJbmRleCApIHtcblx0XHRcdFx0aW5kZXggPSAwO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBpbmRleCA8IDAgKSB7XG5cdFx0XHRcdGluZGV4ID0gbGFzdFRhYkluZGV4O1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGluZGV4O1xuXHRcdH1cblxuXHRcdHdoaWxlICggJC5pbkFycmF5KCBjb25zdHJhaW4oKSwgdGhpcy5vcHRpb25zLmRpc2FibGVkICkgIT09IC0xICkge1xuXHRcdFx0aW5kZXggPSBnb2luZ0ZvcndhcmQgPyBpbmRleCArIDEgOiBpbmRleCAtIDE7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGluZGV4O1xuXHR9LFxuXG5cdF9mb2N1c05leHRUYWI6IGZ1bmN0aW9uKCBpbmRleCwgZ29pbmdGb3J3YXJkICkge1xuXHRcdGluZGV4ID0gdGhpcy5fZmluZE5leHRUYWIoIGluZGV4LCBnb2luZ0ZvcndhcmQgKTtcblx0XHR0aGlzLnRhYnMuZXEoIGluZGV4ICkudHJpZ2dlciggXCJmb2N1c1wiICk7XG5cdFx0cmV0dXJuIGluZGV4O1xuXHR9LFxuXG5cdF9zZXRPcHRpb246IGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdGlmICgga2V5ID09PSBcImFjdGl2ZVwiICkge1xuXG5cdFx0XHQvLyBfYWN0aXZhdGUoKSB3aWxsIGhhbmRsZSBpbnZhbGlkIHZhbHVlcyBhbmQgdXBkYXRlIHRoaXMub3B0aW9uc1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHZhbHVlICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0dGhpcy5fc3VwZXIoIGtleSwgdmFsdWUgKTtcblxuXHRcdGlmICgga2V5ID09PSBcImNvbGxhcHNpYmxlXCIgKSB7XG5cdFx0XHR0aGlzLl90b2dnbGVDbGFzcyggXCJ1aS10YWJzLWNvbGxhcHNpYmxlXCIsIG51bGwsIHZhbHVlICk7XG5cblx0XHRcdC8vIFNldHRpbmcgY29sbGFwc2libGU6IGZhbHNlIHdoaWxlIGNvbGxhcHNlZDsgb3BlbiBmaXJzdCBwYW5lbFxuXHRcdFx0aWYgKCAhdmFsdWUgJiYgdGhpcy5vcHRpb25zLmFjdGl2ZSA9PT0gZmFsc2UgKSB7XG5cdFx0XHRcdHRoaXMuX2FjdGl2YXRlKCAwICk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0aWYgKCBrZXkgPT09IFwiZXZlbnRcIiApIHtcblx0XHRcdHRoaXMuX3NldHVwRXZlbnRzKCB2YWx1ZSApO1xuXHRcdH1cblxuXHRcdGlmICgga2V5ID09PSBcImhlaWdodFN0eWxlXCIgKSB7XG5cdFx0XHR0aGlzLl9zZXR1cEhlaWdodFN0eWxlKCB2YWx1ZSApO1xuXHRcdH1cblx0fSxcblxuXHRfc2FuaXRpemVTZWxlY3RvcjogZnVuY3Rpb24oIGhhc2ggKSB7XG5cdFx0cmV0dXJuIGhhc2ggPyBoYXNoLnJlcGxhY2UoIC9bIVwiJCUmJygpKissLlxcLzo7PD0+P0BcXFtcXF1cXF5ge3x9fl0vZywgXCJcXFxcJCZcIiApIDogXCJcIjtcblx0fSxcblxuXHRyZWZyZXNoOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgb3B0aW9ucyA9IHRoaXMub3B0aW9ucyxcblx0XHRcdGxpcyA9IHRoaXMudGFibGlzdC5jaGlsZHJlbiggXCI6aGFzKGFbaHJlZl0pXCIgKTtcblxuXHRcdC8vIEdldCBkaXNhYmxlZCB0YWJzIGZyb20gY2xhc3MgYXR0cmlidXRlIGZyb20gSFRNTFxuXHRcdC8vIHRoaXMgd2lsbCBnZXQgY29udmVydGVkIHRvIGEgYm9vbGVhbiBpZiBuZWVkZWQgaW4gX3JlZnJlc2goKVxuXHRcdG9wdGlvbnMuZGlzYWJsZWQgPSAkLm1hcCggbGlzLmZpbHRlciggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApLCBmdW5jdGlvbiggdGFiICkge1xuXHRcdFx0cmV0dXJuIGxpcy5pbmRleCggdGFiICk7XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5fcHJvY2Vzc1RhYnMoKTtcblxuXHRcdC8vIFdhcyBjb2xsYXBzZWQgb3Igbm8gdGFic1xuXHRcdGlmICggb3B0aW9ucy5hY3RpdmUgPT09IGZhbHNlIHx8ICF0aGlzLmFuY2hvcnMubGVuZ3RoICkge1xuXHRcdFx0b3B0aW9ucy5hY3RpdmUgPSBmYWxzZTtcblx0XHRcdHRoaXMuYWN0aXZlID0gJCgpO1xuXG5cdFx0Ly8gd2FzIGFjdGl2ZSwgYnV0IGFjdGl2ZSB0YWIgaXMgZ29uZVxuXHRcdH0gZWxzZSBpZiAoIHRoaXMuYWN0aXZlLmxlbmd0aCAmJiAhJC5jb250YWlucyggdGhpcy50YWJsaXN0WyAwIF0sIHRoaXMuYWN0aXZlWyAwIF0gKSApIHtcblxuXHRcdFx0Ly8gYWxsIHJlbWFpbmluZyB0YWJzIGFyZSBkaXNhYmxlZFxuXHRcdFx0aWYgKCB0aGlzLnRhYnMubGVuZ3RoID09PSBvcHRpb25zLmRpc2FibGVkLmxlbmd0aCApIHtcblx0XHRcdFx0b3B0aW9ucy5hY3RpdmUgPSBmYWxzZTtcblx0XHRcdFx0dGhpcy5hY3RpdmUgPSAkKCk7XG5cblx0XHRcdC8vIGFjdGl2YXRlIHByZXZpb3VzIHRhYlxuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dGhpcy5fYWN0aXZhdGUoIHRoaXMuX2ZpbmROZXh0VGFiKCBNYXRoLm1heCggMCwgb3B0aW9ucy5hY3RpdmUgLSAxICksIGZhbHNlICkgKTtcblx0XHRcdH1cblxuXHRcdC8vIHdhcyBhY3RpdmUsIGFjdGl2ZSB0YWIgc3RpbGwgZXhpc3RzXG5cdFx0fSBlbHNlIHtcblxuXHRcdFx0Ly8gbWFrZSBzdXJlIGFjdGl2ZSBpbmRleCBpcyBjb3JyZWN0XG5cdFx0XHRvcHRpb25zLmFjdGl2ZSA9IHRoaXMudGFicy5pbmRleCggdGhpcy5hY3RpdmUgKTtcblx0XHR9XG5cblx0XHR0aGlzLl9yZWZyZXNoKCk7XG5cdH0sXG5cblx0X3JlZnJlc2g6IGZ1bmN0aW9uKCkge1xuXHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKTtcblx0XHR0aGlzLl9zZXR1cEV2ZW50cyggdGhpcy5vcHRpb25zLmV2ZW50ICk7XG5cdFx0dGhpcy5fc2V0dXBIZWlnaHRTdHlsZSggdGhpcy5vcHRpb25zLmhlaWdodFN0eWxlICk7XG5cblx0XHR0aGlzLnRhYnMubm90KCB0aGlzLmFjdGl2ZSApLmF0dHIoIHtcblx0XHRcdFwiYXJpYS1zZWxlY3RlZFwiOiBcImZhbHNlXCIsXG5cdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJmYWxzZVwiLFxuXHRcdFx0dGFiSW5kZXg6IC0xXG5cdFx0fSApO1xuXHRcdHRoaXMucGFuZWxzLm5vdCggdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRoaXMuYWN0aXZlICkgKVxuXHRcdFx0LmhpZGUoKVxuXHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0XCJhcmlhLWhpZGRlblwiOiBcInRydWVcIlxuXHRcdFx0fSApO1xuXG5cdFx0Ly8gTWFrZSBzdXJlIG9uZSB0YWIgaXMgaW4gdGhlIHRhYiBvcmRlclxuXHRcdGlmICggIXRoaXMuYWN0aXZlLmxlbmd0aCApIHtcblx0XHRcdHRoaXMudGFicy5lcSggMCApLmF0dHIoIFwidGFiSW5kZXhcIiwgMCApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR0aGlzLmFjdGl2ZVxuXHRcdFx0XHQuYXR0cigge1xuXHRcdFx0XHRcdFwiYXJpYS1zZWxlY3RlZFwiOiBcInRydWVcIixcblx0XHRcdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHRcdFx0dGFiSW5kZXg6IDBcblx0XHRcdFx0fSApO1xuXHRcdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMuYWN0aXZlLCBcInVpLXRhYnMtYWN0aXZlXCIsIFwidWktc3RhdGUtYWN0aXZlXCIgKTtcblx0XHRcdHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0aGlzLmFjdGl2ZSApXG5cdFx0XHRcdC5zaG93KClcblx0XHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0XHRcImFyaWEtaGlkZGVuXCI6IFwiZmFsc2VcIlxuXHRcdFx0XHR9ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9wcm9jZXNzVGFiczogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzLFxuXHRcdFx0cHJldlRhYnMgPSB0aGlzLnRhYnMsXG5cdFx0XHRwcmV2QW5jaG9ycyA9IHRoaXMuYW5jaG9ycyxcblx0XHRcdHByZXZQYW5lbHMgPSB0aGlzLnBhbmVscztcblxuXHRcdHRoaXMudGFibGlzdCA9IHRoaXMuX2dldExpc3QoKS5hdHRyKCBcInJvbGVcIiwgXCJ0YWJsaXN0XCIgKTtcblx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy50YWJsaXN0LCBcInVpLXRhYnMtbmF2XCIsXG5cdFx0XHRcInVpLWhlbHBlci1yZXNldCB1aS1oZWxwZXItY2xlYXJmaXggdWktd2lkZ2V0LWhlYWRlclwiICk7XG5cblx0XHQvLyBQcmV2ZW50IHVzZXJzIGZyb20gZm9jdXNpbmcgZGlzYWJsZWQgdGFicyB2aWEgY2xpY2tcblx0XHR0aGlzLnRhYmxpc3Rcblx0XHRcdC5vbiggXCJtb3VzZWRvd25cIiArIHRoaXMuZXZlbnROYW1lc3BhY2UsIFwiPiBsaVwiLCBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdGlmICggJCggdGhpcyApLmlzKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICkgKSB7XG5cdFx0XHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApXG5cblx0XHRcdC8vIFN1cHBvcnQ6IElFIDw5XG5cdFx0XHQvLyBQcmV2ZW50aW5nIHRoZSBkZWZhdWx0IGFjdGlvbiBpbiBtb3VzZWRvd24gZG9lc24ndCBwcmV2ZW50IElFXG5cdFx0XHQvLyBmcm9tIGZvY3VzaW5nIHRoZSBlbGVtZW50LCBzbyBpZiB0aGUgYW5jaG9yIGdldHMgZm9jdXNlZCwgYmx1ci5cblx0XHRcdC8vIFdlIGRvbid0IGhhdmUgdG8gd29ycnkgYWJvdXQgZm9jdXNpbmcgdGhlIHByZXZpb3VzbHkgZm9jdXNlZFxuXHRcdFx0Ly8gZWxlbWVudCBzaW5jZSBjbGlja2luZyBvbiBhIG5vbi1mb2N1c2FibGUgZWxlbWVudCBzaG91bGQgZm9jdXNcblx0XHRcdC8vIHRoZSBib2R5IGFueXdheS5cblx0XHRcdC5vbiggXCJmb2N1c1wiICsgdGhpcy5ldmVudE5hbWVzcGFjZSwgXCIudWktdGFicy1hbmNob3JcIiwgZnVuY3Rpb24oKSB7XG5cdFx0XHRcdGlmICggJCggdGhpcyApLmNsb3Nlc3QoIFwibGlcIiApLmlzKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICkgKSB7XG5cdFx0XHRcdFx0dGhpcy5ibHVyKCk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblxuXHRcdHRoaXMudGFicyA9IHRoaXMudGFibGlzdC5maW5kKCBcIj4gbGk6aGFzKGFbaHJlZl0pXCIgKVxuXHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0cm9sZTogXCJ0YWJcIixcblx0XHRcdFx0dGFiSW5kZXg6IC0xXG5cdFx0XHR9ICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMudGFicywgXCJ1aS10YWJzLXRhYlwiLCBcInVpLXN0YXRlLWRlZmF1bHRcIiApO1xuXG5cdFx0dGhpcy5hbmNob3JzID0gdGhpcy50YWJzLm1hcCggZnVuY3Rpb24oKSB7XG5cdFx0XHRyZXR1cm4gJCggXCJhXCIsIHRoaXMgKVsgMCBdO1xuXHRcdH0gKVxuXHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0dGFiSW5kZXg6IC0xXG5cdFx0XHR9ICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMuYW5jaG9ycywgXCJ1aS10YWJzLWFuY2hvclwiICk7XG5cblx0XHR0aGlzLnBhbmVscyA9ICQoKTtcblxuXHRcdHRoaXMuYW5jaG9ycy5lYWNoKCBmdW5jdGlvbiggaSwgYW5jaG9yICkge1xuXHRcdFx0dmFyIHNlbGVjdG9yLCBwYW5lbCwgcGFuZWxJZCxcblx0XHRcdFx0YW5jaG9ySWQgPSAkKCBhbmNob3IgKS51bmlxdWVJZCgpLmF0dHIoIFwiaWRcIiApLFxuXHRcdFx0XHR0YWIgPSAkKCBhbmNob3IgKS5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdFx0b3JpZ2luYWxBcmlhQ29udHJvbHMgPSB0YWIuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKTtcblxuXHRcdFx0Ly8gSW5saW5lIHRhYlxuXHRcdFx0aWYgKCB0aGF0Ll9pc0xvY2FsKCBhbmNob3IgKSApIHtcblx0XHRcdFx0c2VsZWN0b3IgPSBhbmNob3IuaGFzaDtcblx0XHRcdFx0cGFuZWxJZCA9IHNlbGVjdG9yLnN1YnN0cmluZyggMSApO1xuXHRcdFx0XHRwYW5lbCA9IHRoYXQuZWxlbWVudC5maW5kKCB0aGF0Ll9zYW5pdGl6ZVNlbGVjdG9yKCBzZWxlY3RvciApICk7XG5cblx0XHRcdC8vIHJlbW90ZSB0YWJcblx0XHRcdH0gZWxzZSB7XG5cblx0XHRcdFx0Ly8gSWYgdGhlIHRhYiBkb2Vzbid0IGFscmVhZHkgaGF2ZSBhcmlhLWNvbnRyb2xzLFxuXHRcdFx0XHQvLyBnZW5lcmF0ZSBhbiBpZCBieSB1c2luZyBhIHRocm93LWF3YXkgZWxlbWVudFxuXHRcdFx0XHRwYW5lbElkID0gdGFiLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICkgfHwgJCgge30gKS51bmlxdWVJZCgpWyAwIF0uaWQ7XG5cdFx0XHRcdHNlbGVjdG9yID0gXCIjXCIgKyBwYW5lbElkO1xuXHRcdFx0XHRwYW5lbCA9IHRoYXQuZWxlbWVudC5maW5kKCBzZWxlY3RvciApO1xuXHRcdFx0XHRpZiAoICFwYW5lbC5sZW5ndGggKSB7XG5cdFx0XHRcdFx0cGFuZWwgPSB0aGF0Ll9jcmVhdGVQYW5lbCggcGFuZWxJZCApO1xuXHRcdFx0XHRcdHBhbmVsLmluc2VydEFmdGVyKCB0aGF0LnBhbmVsc1sgaSAtIDEgXSB8fCB0aGF0LnRhYmxpc3QgKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRwYW5lbC5hdHRyKCBcImFyaWEtbGl2ZVwiLCBcInBvbGl0ZVwiICk7XG5cdFx0XHR9XG5cblx0XHRcdGlmICggcGFuZWwubGVuZ3RoICkge1xuXHRcdFx0XHR0aGF0LnBhbmVscyA9IHRoYXQucGFuZWxzLmFkZCggcGFuZWwgKTtcblx0XHRcdH1cblx0XHRcdGlmICggb3JpZ2luYWxBcmlhQ29udHJvbHMgKSB7XG5cdFx0XHRcdHRhYi5kYXRhKCBcInVpLXRhYnMtYXJpYS1jb250cm9sc1wiLCBvcmlnaW5hbEFyaWFDb250cm9scyApO1xuXHRcdFx0fVxuXHRcdFx0dGFiLmF0dHIoIHtcblx0XHRcdFx0XCJhcmlhLWNvbnRyb2xzXCI6IHBhbmVsSWQsXG5cdFx0XHRcdFwiYXJpYS1sYWJlbGxlZGJ5XCI6IGFuY2hvcklkXG5cdFx0XHR9ICk7XG5cdFx0XHRwYW5lbC5hdHRyKCBcImFyaWEtbGFiZWxsZWRieVwiLCBhbmNob3JJZCApO1xuXHRcdH0gKTtcblxuXHRcdHRoaXMucGFuZWxzLmF0dHIoIFwicm9sZVwiLCBcInRhYnBhbmVsXCIgKTtcblx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy5wYW5lbHMsIFwidWktdGFicy1wYW5lbFwiLCBcInVpLXdpZGdldC1jb250ZW50XCIgKTtcblxuXHRcdC8vIEF2b2lkIG1lbW9yeSBsZWFrcyAoIzEwMDU2KVxuXHRcdGlmICggcHJldlRhYnMgKSB7XG5cdFx0XHR0aGlzLl9vZmYoIHByZXZUYWJzLm5vdCggdGhpcy50YWJzICkgKTtcblx0XHRcdHRoaXMuX29mZiggcHJldkFuY2hvcnMubm90KCB0aGlzLmFuY2hvcnMgKSApO1xuXHRcdFx0dGhpcy5fb2ZmKCBwcmV2UGFuZWxzLm5vdCggdGhpcy5wYW5lbHMgKSApO1xuXHRcdH1cblx0fSxcblxuXHQvLyBBbGxvdyBvdmVycmlkaW5nIGhvdyB0byBmaW5kIHRoZSBsaXN0IGZvciByYXJlIHVzYWdlIHNjZW5hcmlvcyAoIzc3MTUpXG5cdF9nZXRMaXN0OiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy50YWJsaXN0IHx8IHRoaXMuZWxlbWVudC5maW5kKCBcIm9sLCB1bFwiICkuZXEoIDAgKTtcblx0fSxcblxuXHRfY3JlYXRlUGFuZWw6IGZ1bmN0aW9uKCBpZCApIHtcblx0XHRyZXR1cm4gJCggXCI8ZGl2PlwiIClcblx0XHRcdC5hdHRyKCBcImlkXCIsIGlkIClcblx0XHRcdC5kYXRhKCBcInVpLXRhYnMtZGVzdHJveVwiLCB0cnVlICk7XG5cdH0sXG5cblx0X3NldE9wdGlvbkRpc2FibGVkOiBmdW5jdGlvbiggZGlzYWJsZWQgKSB7XG5cdFx0dmFyIGN1cnJlbnRJdGVtLCBsaSwgaTtcblxuXHRcdGlmICggQXJyYXkuaXNBcnJheSggZGlzYWJsZWQgKSApIHtcblx0XHRcdGlmICggIWRpc2FibGVkLmxlbmd0aCApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSBmYWxzZTtcblx0XHRcdH0gZWxzZSBpZiAoIGRpc2FibGVkLmxlbmd0aCA9PT0gdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSB0cnVlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdC8vIERpc2FibGUgdGFic1xuXHRcdGZvciAoIGkgPSAwOyAoIGxpID0gdGhpcy50YWJzWyBpIF0gKTsgaSsrICkge1xuXHRcdFx0Y3VycmVudEl0ZW0gPSAkKCBsaSApO1xuXHRcdFx0aWYgKCBkaXNhYmxlZCA9PT0gdHJ1ZSB8fCAkLmluQXJyYXkoIGksIGRpc2FibGVkICkgIT09IC0xICkge1xuXHRcdFx0XHRjdXJyZW50SXRlbS5hdHRyKCBcImFyaWEtZGlzYWJsZWRcIiwgXCJ0cnVlXCIgKTtcblx0XHRcdFx0dGhpcy5fYWRkQ2xhc3MoIGN1cnJlbnRJdGVtLCBudWxsLCBcInVpLXN0YXRlLWRpc2FibGVkXCIgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGN1cnJlbnRJdGVtLnJlbW92ZUF0dHIoIFwiYXJpYS1kaXNhYmxlZFwiICk7XG5cdFx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCBjdXJyZW50SXRlbSwgbnVsbCwgXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0dGhpcy5vcHRpb25zLmRpc2FibGVkID0gZGlzYWJsZWQ7XG5cblx0XHR0aGlzLl90b2dnbGVDbGFzcyggdGhpcy53aWRnZXQoKSwgdGhpcy53aWRnZXRGdWxsTmFtZSArIFwiLWRpc2FibGVkXCIsIG51bGwsXG5cdFx0XHRkaXNhYmxlZCA9PT0gdHJ1ZSApO1xuXHR9LFxuXG5cdF9zZXR1cEV2ZW50czogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciBldmVudHMgPSB7fTtcblx0XHRpZiAoIGV2ZW50ICkge1xuXHRcdFx0JC5lYWNoKCBldmVudC5zcGxpdCggXCIgXCIgKSwgZnVuY3Rpb24oIGluZGV4LCBldmVudE5hbWUgKSB7XG5cdFx0XHRcdGV2ZW50c1sgZXZlbnROYW1lIF0gPSBcIl9ldmVudEhhbmRsZXJcIjtcblx0XHRcdH0gKTtcblx0XHR9XG5cblx0XHR0aGlzLl9vZmYoIHRoaXMuYW5jaG9ycy5hZGQoIHRoaXMudGFicyApLmFkZCggdGhpcy5wYW5lbHMgKSApO1xuXG5cdFx0Ly8gQWx3YXlzIHByZXZlbnQgdGhlIGRlZmF1bHQgYWN0aW9uLCBldmVuIHdoZW4gZGlzYWJsZWRcblx0XHR0aGlzLl9vbiggdHJ1ZSwgdGhpcy5hbmNob3JzLCB7XG5cdFx0XHRjbGljazogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0XHR0aGlzLl9vbiggdGhpcy5hbmNob3JzLCBldmVudHMgKTtcblx0XHR0aGlzLl9vbiggdGhpcy50YWJzLCB7IGtleWRvd246IFwiX3RhYktleWRvd25cIiB9ICk7XG5cdFx0dGhpcy5fb24oIHRoaXMucGFuZWxzLCB7IGtleWRvd246IFwiX3BhbmVsS2V5ZG93blwiIH0gKTtcblxuXHRcdHRoaXMuX2ZvY3VzYWJsZSggdGhpcy50YWJzICk7XG5cdFx0dGhpcy5faG92ZXJhYmxlKCB0aGlzLnRhYnMgKTtcblx0fSxcblxuXHRfc2V0dXBIZWlnaHRTdHlsZTogZnVuY3Rpb24oIGhlaWdodFN0eWxlICkge1xuXHRcdHZhciBtYXhIZWlnaHQsXG5cdFx0XHRwYXJlbnQgPSB0aGlzLmVsZW1lbnQucGFyZW50KCk7XG5cblx0XHRpZiAoIGhlaWdodFN0eWxlID09PSBcImZpbGxcIiApIHtcblx0XHRcdG1heEhlaWdodCA9IHBhcmVudC5oZWlnaHQoKTtcblx0XHRcdG1heEhlaWdodCAtPSB0aGlzLmVsZW1lbnQub3V0ZXJIZWlnaHQoKSAtIHRoaXMuZWxlbWVudC5oZWlnaHQoKTtcblxuXHRcdFx0dGhpcy5lbGVtZW50LnNpYmxpbmdzKCBcIjp2aXNpYmxlXCIgKS5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dmFyIGVsZW0gPSAkKCB0aGlzICksXG5cdFx0XHRcdFx0cG9zaXRpb24gPSBlbGVtLmNzcyggXCJwb3NpdGlvblwiICk7XG5cblx0XHRcdFx0aWYgKCBwb3NpdGlvbiA9PT0gXCJhYnNvbHV0ZVwiIHx8IHBvc2l0aW9uID09PSBcImZpeGVkXCIgKSB7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdG1heEhlaWdodCAtPSBlbGVtLm91dGVySGVpZ2h0KCB0cnVlICk7XG5cdFx0XHR9ICk7XG5cblx0XHRcdHRoaXMuZWxlbWVudC5jaGlsZHJlbigpLm5vdCggdGhpcy5wYW5lbHMgKS5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0bWF4SGVpZ2h0IC09ICQoIHRoaXMgKS5vdXRlckhlaWdodCggdHJ1ZSApO1xuXHRcdFx0fSApO1xuXG5cdFx0XHR0aGlzLnBhbmVscy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0JCggdGhpcyApLmhlaWdodCggTWF0aC5tYXgoIDAsIG1heEhlaWdodCAtXG5cdFx0XHRcdFx0JCggdGhpcyApLmlubmVySGVpZ2h0KCkgKyAkKCB0aGlzICkuaGVpZ2h0KCkgKSApO1xuXHRcdFx0fSApXG5cdFx0XHRcdC5jc3MoIFwib3ZlcmZsb3dcIiwgXCJhdXRvXCIgKTtcblx0XHR9IGVsc2UgaWYgKCBoZWlnaHRTdHlsZSA9PT0gXCJhdXRvXCIgKSB7XG5cdFx0XHRtYXhIZWlnaHQgPSAwO1xuXHRcdFx0dGhpcy5wYW5lbHMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdG1heEhlaWdodCA9IE1hdGgubWF4KCBtYXhIZWlnaHQsICQoIHRoaXMgKS5oZWlnaHQoIFwiXCIgKS5oZWlnaHQoKSApO1xuXHRcdFx0fSApLmhlaWdodCggbWF4SGVpZ2h0ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9ldmVudEhhbmRsZXI6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgb3B0aW9ucyA9IHRoaXMub3B0aW9ucyxcblx0XHRcdGFjdGl2ZSA9IHRoaXMuYWN0aXZlLFxuXHRcdFx0YW5jaG9yID0gJCggZXZlbnQuY3VycmVudFRhcmdldCApLFxuXHRcdFx0dGFiID0gYW5jaG9yLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0Y2xpY2tlZElzQWN0aXZlID0gdGFiWyAwIF0gPT09IGFjdGl2ZVsgMCBdLFxuXHRcdFx0Y29sbGFwc2luZyA9IGNsaWNrZWRJc0FjdGl2ZSAmJiBvcHRpb25zLmNvbGxhcHNpYmxlLFxuXHRcdFx0dG9TaG93ID0gY29sbGFwc2luZyA/ICQoKSA6IHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0YWIgKSxcblx0XHRcdHRvSGlkZSA9ICFhY3RpdmUubGVuZ3RoID8gJCgpIDogdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIGFjdGl2ZSApLFxuXHRcdFx0ZXZlbnREYXRhID0ge1xuXHRcdFx0XHRvbGRUYWI6IGFjdGl2ZSxcblx0XHRcdFx0b2xkUGFuZWw6IHRvSGlkZSxcblx0XHRcdFx0bmV3VGFiOiBjb2xsYXBzaW5nID8gJCgpIDogdGFiLFxuXHRcdFx0XHRuZXdQYW5lbDogdG9TaG93XG5cdFx0XHR9O1xuXG5cdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuXHRcdGlmICggdGFiLmhhc0NsYXNzKCBcInVpLXN0YXRlLWRpc2FibGVkXCIgKSB8fFxuXG5cdFx0XHRcdC8vIHRhYiBpcyBhbHJlYWR5IGxvYWRpbmdcblx0XHRcdFx0dGFiLmhhc0NsYXNzKCBcInVpLXRhYnMtbG9hZGluZ1wiICkgfHxcblxuXHRcdFx0XHQvLyBjYW4ndCBzd2l0Y2ggZHVybmluZyBhbiBhbmltYXRpb25cblx0XHRcdFx0dGhpcy5ydW5uaW5nIHx8XG5cblx0XHRcdFx0Ly8gY2xpY2sgb24gYWN0aXZlIGhlYWRlciwgYnV0IG5vdCBjb2xsYXBzaWJsZVxuXHRcdFx0XHQoIGNsaWNrZWRJc0FjdGl2ZSAmJiAhb3B0aW9ucy5jb2xsYXBzaWJsZSApIHx8XG5cblx0XHRcdFx0Ly8gYWxsb3cgY2FuY2VsaW5nIGFjdGl2YXRpb25cblx0XHRcdFx0KCB0aGlzLl90cmlnZ2VyKCBcImJlZm9yZUFjdGl2YXRlXCIsIGV2ZW50LCBldmVudERhdGEgKSA9PT0gZmFsc2UgKSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRvcHRpb25zLmFjdGl2ZSA9IGNvbGxhcHNpbmcgPyBmYWxzZSA6IHRoaXMudGFicy5pbmRleCggdGFiICk7XG5cblx0XHR0aGlzLmFjdGl2ZSA9IGNsaWNrZWRJc0FjdGl2ZSA/ICQoKSA6IHRhYjtcblx0XHRpZiAoIHRoaXMueGhyICkge1xuXHRcdFx0dGhpcy54aHIuYWJvcnQoKTtcblx0XHR9XG5cblx0XHRpZiAoICF0b0hpZGUubGVuZ3RoICYmICF0b1Nob3cubGVuZ3RoICkge1xuXHRcdFx0JC5lcnJvciggXCJqUXVlcnkgVUkgVGFiczogTWlzbWF0Y2hpbmcgZnJhZ21lbnQgaWRlbnRpZmllci5cIiApO1xuXHRcdH1cblxuXHRcdGlmICggdG9TaG93Lmxlbmd0aCApIHtcblx0XHRcdHRoaXMubG9hZCggdGhpcy50YWJzLmluZGV4KCB0YWIgKSwgZXZlbnQgKTtcblx0XHR9XG5cdFx0dGhpcy5fdG9nZ2xlKCBldmVudCwgZXZlbnREYXRhICk7XG5cdH0sXG5cblx0Ly8gSGFuZGxlcyBzaG93L2hpZGUgZm9yIHNlbGVjdGluZyB0YWJzXG5cdF90b2dnbGU6IGZ1bmN0aW9uKCBldmVudCwgZXZlbnREYXRhICkge1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdHRvU2hvdyA9IGV2ZW50RGF0YS5uZXdQYW5lbCxcblx0XHRcdHRvSGlkZSA9IGV2ZW50RGF0YS5vbGRQYW5lbDtcblxuXHRcdHRoaXMucnVubmluZyA9IHRydWU7XG5cblx0XHRmdW5jdGlvbiBjb21wbGV0ZSgpIHtcblx0XHRcdHRoYXQucnVubmluZyA9IGZhbHNlO1xuXHRcdFx0dGhhdC5fdHJpZ2dlciggXCJhY3RpdmF0ZVwiLCBldmVudCwgZXZlbnREYXRhICk7XG5cdFx0fVxuXG5cdFx0ZnVuY3Rpb24gc2hvdygpIHtcblx0XHRcdHRoYXQuX2FkZENsYXNzKCBldmVudERhdGEubmV3VGFiLmNsb3Nlc3QoIFwibGlcIiApLCBcInVpLXRhYnMtYWN0aXZlXCIsIFwidWktc3RhdGUtYWN0aXZlXCIgKTtcblxuXHRcdFx0aWYgKCB0b1Nob3cubGVuZ3RoICYmIHRoYXQub3B0aW9ucy5zaG93ICkge1xuXHRcdFx0XHR0aGF0Ll9zaG93KCB0b1Nob3csIHRoYXQub3B0aW9ucy5zaG93LCBjb21wbGV0ZSApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dG9TaG93LnNob3coKTtcblx0XHRcdFx0Y29tcGxldGUoKTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBTdGFydCBvdXQgYnkgaGlkaW5nLCB0aGVuIHNob3dpbmcsIHRoZW4gY29tcGxldGluZ1xuXHRcdGlmICggdG9IaWRlLmxlbmd0aCAmJiB0aGlzLm9wdGlvbnMuaGlkZSApIHtcblx0XHRcdHRoaXMuX2hpZGUoIHRvSGlkZSwgdGhpcy5vcHRpb25zLmhpZGUsIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR0aGF0Ll9yZW1vdmVDbGFzcyggZXZlbnREYXRhLm9sZFRhYi5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdFx0XHRcInVpLXRhYnMtYWN0aXZlXCIsIFwidWktc3RhdGUtYWN0aXZlXCIgKTtcblx0XHRcdFx0c2hvdygpO1xuXHRcdFx0fSApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggZXZlbnREYXRhLm9sZFRhYi5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdFx0XCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cdFx0XHR0b0hpZGUuaGlkZSgpO1xuXHRcdFx0c2hvdygpO1xuXHRcdH1cblxuXHRcdHRvSGlkZS5hdHRyKCBcImFyaWEtaGlkZGVuXCIsIFwidHJ1ZVwiICk7XG5cdFx0ZXZlbnREYXRhLm9sZFRhYi5hdHRyKCB7XG5cdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJmYWxzZVwiLFxuXHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwiZmFsc2VcIlxuXHRcdH0gKTtcblxuXHRcdC8vIElmIHdlJ3JlIHN3aXRjaGluZyB0YWJzLCByZW1vdmUgdGhlIG9sZCB0YWIgZnJvbSB0aGUgdGFiIG9yZGVyLlxuXHRcdC8vIElmIHdlJ3JlIG9wZW5pbmcgZnJvbSBjb2xsYXBzZWQgc3RhdGUsIHJlbW92ZSB0aGUgcHJldmlvdXMgdGFiIGZyb20gdGhlIHRhYiBvcmRlci5cblx0XHQvLyBJZiB3ZSdyZSBjb2xsYXBzaW5nLCB0aGVuIGtlZXAgdGhlIGNvbGxhcHNpbmcgdGFiIGluIHRoZSB0YWIgb3JkZXIuXG5cdFx0aWYgKCB0b1Nob3cubGVuZ3RoICYmIHRvSGlkZS5sZW5ndGggKSB7XG5cdFx0XHRldmVudERhdGEub2xkVGFiLmF0dHIoIFwidGFiSW5kZXhcIiwgLTEgKTtcblx0XHR9IGVsc2UgaWYgKCB0b1Nob3cubGVuZ3RoICkge1xuXHRcdFx0dGhpcy50YWJzLmZpbHRlciggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHJldHVybiAkKCB0aGlzICkuYXR0ciggXCJ0YWJJbmRleFwiICkgPT09IDA7XG5cdFx0XHR9IClcblx0XHRcdFx0LmF0dHIoIFwidGFiSW5kZXhcIiwgLTEgKTtcblx0XHR9XG5cblx0XHR0b1Nob3cuYXR0ciggXCJhcmlhLWhpZGRlblwiLCBcImZhbHNlXCIgKTtcblx0XHRldmVudERhdGEubmV3VGFiLmF0dHIoIHtcblx0XHRcdFwiYXJpYS1zZWxlY3RlZFwiOiBcInRydWVcIixcblx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcInRydWVcIixcblx0XHRcdHRhYkluZGV4OiAwXG5cdFx0fSApO1xuXHR9LFxuXG5cdF9hY3RpdmF0ZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHZhciBhbmNob3IsXG5cdFx0XHRhY3RpdmUgPSB0aGlzLl9maW5kQWN0aXZlKCBpbmRleCApO1xuXG5cdFx0Ly8gVHJ5aW5nIHRvIGFjdGl2YXRlIHRoZSBhbHJlYWR5IGFjdGl2ZSBwYW5lbFxuXHRcdGlmICggYWN0aXZlWyAwIF0gPT09IHRoaXMuYWN0aXZlWyAwIF0gKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gVHJ5aW5nIHRvIGNvbGxhcHNlLCBzaW11bGF0ZSBhIGNsaWNrIG9uIHRoZSBjdXJyZW50IGFjdGl2ZSBoZWFkZXJcblx0XHRpZiAoICFhY3RpdmUubGVuZ3RoICkge1xuXHRcdFx0YWN0aXZlID0gdGhpcy5hY3RpdmU7XG5cdFx0fVxuXG5cdFx0YW5jaG9yID0gYWN0aXZlLmZpbmQoIFwiLnVpLXRhYnMtYW5jaG9yXCIgKVsgMCBdO1xuXHRcdHRoaXMuX2V2ZW50SGFuZGxlcigge1xuXHRcdFx0dGFyZ2V0OiBhbmNob3IsXG5cdFx0XHRjdXJyZW50VGFyZ2V0OiBhbmNob3IsXG5cdFx0XHRwcmV2ZW50RGVmYXVsdDogJC5ub29wXG5cdFx0fSApO1xuXHR9LFxuXG5cdF9maW5kQWN0aXZlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0cmV0dXJuIGluZGV4ID09PSBmYWxzZSA/ICQoKSA6IHRoaXMudGFicy5lcSggaW5kZXggKTtcblx0fSxcblxuXHRfZ2V0SW5kZXg6IGZ1bmN0aW9uKCBpbmRleCApIHtcblxuXHRcdC8vIG1ldGEtZnVuY3Rpb24gdG8gZ2l2ZSB1c2VycyBvcHRpb24gdG8gcHJvdmlkZSBhIGhyZWYgc3RyaW5nIGluc3RlYWQgb2YgYSBudW1lcmljYWwgaW5kZXguXG5cdFx0aWYgKCB0eXBlb2YgaW5kZXggPT09IFwic3RyaW5nXCIgKSB7XG5cdFx0XHRpbmRleCA9IHRoaXMuYW5jaG9ycy5pbmRleCggdGhpcy5hbmNob3JzLmZpbHRlciggXCJbaHJlZiQ9J1wiICtcblx0XHRcdFx0JC5lc2NhcGVTZWxlY3RvciggaW5kZXggKSArIFwiJ11cIiApICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGluZGV4O1xuXHR9LFxuXG5cdF9kZXN0cm95OiBmdW5jdGlvbigpIHtcblx0XHRpZiAoIHRoaXMueGhyICkge1xuXHRcdFx0dGhpcy54aHIuYWJvcnQoKTtcblx0XHR9XG5cblx0XHR0aGlzLnRhYmxpc3Rcblx0XHRcdC5yZW1vdmVBdHRyKCBcInJvbGVcIiApXG5cdFx0XHQub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlICk7XG5cblx0XHR0aGlzLmFuY2hvcnNcblx0XHRcdC5yZW1vdmVBdHRyKCBcInJvbGUgdGFiSW5kZXhcIiApXG5cdFx0XHQucmVtb3ZlVW5pcXVlSWQoKTtcblxuXHRcdHRoaXMudGFicy5hZGQoIHRoaXMucGFuZWxzICkuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRpZiAoICQuZGF0YSggdGhpcywgXCJ1aS10YWJzLWRlc3Ryb3lcIiApICkge1xuXHRcdFx0XHQkKCB0aGlzICkucmVtb3ZlKCk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHQkKCB0aGlzICkucmVtb3ZlQXR0ciggXCJyb2xlIHRhYkluZGV4IFwiICtcblx0XHRcdFx0XHRcImFyaWEtbGl2ZSBhcmlhLWJ1c3kgYXJpYS1zZWxlY3RlZCBhcmlhLWxhYmVsbGVkYnkgYXJpYS1oaWRkZW4gYXJpYS1leHBhbmRlZFwiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXG5cdFx0dGhpcy50YWJzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0dmFyIGxpID0gJCggdGhpcyApLFxuXHRcdFx0XHRwcmV2ID0gbGkuZGF0YSggXCJ1aS10YWJzLWFyaWEtY29udHJvbHNcIiApO1xuXHRcdFx0aWYgKCBwcmV2ICkge1xuXHRcdFx0XHRsaVxuXHRcdFx0XHRcdC5hdHRyKCBcImFyaWEtY29udHJvbHNcIiwgcHJldiApXG5cdFx0XHRcdFx0LnJlbW92ZURhdGEoIFwidWktdGFicy1hcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGxpLnJlbW92ZUF0dHIoIFwiYXJpYS1jb250cm9sc1wiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5wYW5lbHMuc2hvdygpO1xuXG5cdFx0aWYgKCB0aGlzLm9wdGlvbnMuaGVpZ2h0U3R5bGUgIT09IFwiY29udGVudFwiICkge1xuXHRcdFx0dGhpcy5wYW5lbHMuY3NzKCBcImhlaWdodFwiLCBcIlwiICk7XG5cdFx0fVxuXHR9LFxuXG5cdGVuYWJsZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHZhciBkaXNhYmxlZCA9IHRoaXMub3B0aW9ucy5kaXNhYmxlZDtcblx0XHRpZiAoIGRpc2FibGVkID09PSBmYWxzZSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRpZiAoIGluZGV4ID09PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRkaXNhYmxlZCA9IGZhbHNlO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbmRleCA9IHRoaXMuX2dldEluZGV4KCBpbmRleCApO1xuXHRcdFx0aWYgKCBBcnJheS5pc0FycmF5KCBkaXNhYmxlZCApICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9ICQubWFwKCBkaXNhYmxlZCwgZnVuY3Rpb24oIG51bSApIHtcblx0XHRcdFx0XHRyZXR1cm4gbnVtICE9PSBpbmRleCA/IG51bSA6IG51bGw7XG5cdFx0XHRcdH0gKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGRpc2FibGVkID0gJC5tYXAoIHRoaXMudGFicywgZnVuY3Rpb24oIGxpLCBudW0gKSB7XG5cdFx0XHRcdFx0cmV0dXJuIG51bSAhPT0gaW5kZXggPyBudW0gOiBudWxsO1xuXHRcdFx0XHR9ICk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCBkaXNhYmxlZCApO1xuXHR9LFxuXG5cdGRpc2FibGU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHR2YXIgZGlzYWJsZWQgPSB0aGlzLm9wdGlvbnMuZGlzYWJsZWQ7XG5cdFx0aWYgKCBkaXNhYmxlZCA9PT0gdHJ1ZSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHRpZiAoIGluZGV4ID09PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRkaXNhYmxlZCA9IHRydWU7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGluZGV4ID0gdGhpcy5fZ2V0SW5kZXgoIGluZGV4ICk7XG5cdFx0XHRpZiAoICQuaW5BcnJheSggaW5kZXgsIGRpc2FibGVkICkgIT09IC0xICkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIGRpc2FibGVkICkgKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gJC5tZXJnZSggWyBpbmRleCBdLCBkaXNhYmxlZCApLnNvcnQoKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGRpc2FibGVkID0gWyBpbmRleCBdO1xuXHRcdFx0fVxuXHRcdH1cblx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggZGlzYWJsZWQgKTtcblx0fSxcblxuXHRsb2FkOiBmdW5jdGlvbiggaW5kZXgsIGV2ZW50ICkge1xuXHRcdGluZGV4ID0gdGhpcy5fZ2V0SW5kZXgoIGluZGV4ICk7XG5cdFx0dmFyIHRoYXQgPSB0aGlzLFxuXHRcdFx0dGFiID0gdGhpcy50YWJzLmVxKCBpbmRleCApLFxuXHRcdFx0YW5jaG9yID0gdGFiLmZpbmQoIFwiLnVpLXRhYnMtYW5jaG9yXCIgKSxcblx0XHRcdHBhbmVsID0gdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRhYiApLFxuXHRcdFx0ZXZlbnREYXRhID0ge1xuXHRcdFx0XHR0YWI6IHRhYixcblx0XHRcdFx0cGFuZWw6IHBhbmVsXG5cdFx0XHR9LFxuXHRcdFx0Y29tcGxldGUgPSBmdW5jdGlvbigganFYSFIsIHN0YXR1cyApIHtcblx0XHRcdFx0aWYgKCBzdGF0dXMgPT09IFwiYWJvcnRcIiApIHtcblx0XHRcdFx0XHR0aGF0LnBhbmVscy5zdG9wKCBmYWxzZSwgdHJ1ZSApO1xuXHRcdFx0XHR9XG5cblx0XHRcdFx0dGhhdC5fcmVtb3ZlQ2xhc3MoIHRhYiwgXCJ1aS10YWJzLWxvYWRpbmdcIiApO1xuXHRcdFx0XHRwYW5lbC5yZW1vdmVBdHRyKCBcImFyaWEtYnVzeVwiICk7XG5cblx0XHRcdFx0aWYgKCBqcVhIUiA9PT0gdGhhdC54aHIgKSB7XG5cdFx0XHRcdFx0ZGVsZXRlIHRoYXQueGhyO1xuXHRcdFx0XHR9XG5cdFx0XHR9O1xuXG5cdFx0Ly8gTm90IHJlbW90ZVxuXHRcdGlmICggdGhpcy5faXNMb2NhbCggYW5jaG9yWyAwIF0gKSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHR0aGlzLnhociA9ICQuYWpheCggdGhpcy5fYWpheFNldHRpbmdzKCBhbmNob3IsIGV2ZW50LCBldmVudERhdGEgKSApO1xuXG5cdFx0Ly8gU3VwcG9ydDogalF1ZXJ5IDwxLjhcblx0XHQvLyBqUXVlcnkgPDEuOCByZXR1cm5zIGZhbHNlIGlmIHRoZSByZXF1ZXN0IGlzIGNhbmNlbGVkIGluIGJlZm9yZVNlbmQsXG5cdFx0Ly8gYnV0IGFzIG9mIDEuOCwgJC5hamF4KCkgYWx3YXlzIHJldHVybnMgYSBqcVhIUiBvYmplY3QuXG5cdFx0aWYgKCB0aGlzLnhociAmJiB0aGlzLnhoci5zdGF0dXNUZXh0ICE9PSBcImNhbmNlbGVkXCIgKSB7XG5cdFx0XHR0aGlzLl9hZGRDbGFzcyggdGFiLCBcInVpLXRhYnMtbG9hZGluZ1wiICk7XG5cdFx0XHRwYW5lbC5hdHRyKCBcImFyaWEtYnVzeVwiLCBcInRydWVcIiApO1xuXG5cdFx0XHR0aGlzLnhoclxuXHRcdFx0XHQuZG9uZSggZnVuY3Rpb24oIHJlc3BvbnNlLCBzdGF0dXMsIGpxWEhSICkge1xuXG5cdFx0XHRcdFx0Ly8gc3VwcG9ydDogalF1ZXJ5IDwxLjhcblx0XHRcdFx0XHQvLyBodHRwOi8vYnVncy5qcXVlcnkuY29tL3RpY2tldC8xMTc3OFxuXHRcdFx0XHRcdHNldFRpbWVvdXQoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRcdFx0cGFuZWwuaHRtbCggcmVzcG9uc2UgKTtcblx0XHRcdFx0XHRcdHRoYXQuX3RyaWdnZXIoIFwibG9hZFwiLCBldmVudCwgZXZlbnREYXRhICk7XG5cblx0XHRcdFx0XHRcdGNvbXBsZXRlKCBqcVhIUiwgc3RhdHVzICk7XG5cdFx0XHRcdFx0fSwgMSApO1xuXHRcdFx0XHR9IClcblx0XHRcdFx0LmZhaWwoIGZ1bmN0aW9uKCBqcVhIUiwgc3RhdHVzICkge1xuXG5cdFx0XHRcdFx0Ly8gc3VwcG9ydDogalF1ZXJ5IDwxLjhcblx0XHRcdFx0XHQvLyBodHRwOi8vYnVncy5qcXVlcnkuY29tL3RpY2tldC8xMTc3OFxuXHRcdFx0XHRcdHNldFRpbWVvdXQoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRcdFx0Y29tcGxldGUoIGpxWEhSLCBzdGF0dXMgKTtcblx0XHRcdFx0XHR9LCAxICk7XG5cdFx0XHRcdH0gKTtcblx0XHR9XG5cdH0sXG5cblx0X2FqYXhTZXR0aW5nczogZnVuY3Rpb24oIGFuY2hvciwgZXZlbnQsIGV2ZW50RGF0YSApIHtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cdFx0cmV0dXJuIHtcblxuXHRcdFx0Ly8gU3VwcG9ydDogSUUgPDExIG9ubHlcblx0XHRcdC8vIFN0cmlwIGFueSBoYXNoIHRoYXQgZXhpc3RzIHRvIHByZXZlbnQgZXJyb3JzIHdpdGggdGhlIEFqYXggcmVxdWVzdFxuXHRcdFx0dXJsOiBhbmNob3IuYXR0ciggXCJocmVmXCIgKS5yZXBsYWNlKCAvIy4qJC8sIFwiXCIgKSxcblx0XHRcdGJlZm9yZVNlbmQ6IGZ1bmN0aW9uKCBqcVhIUiwgc2V0dGluZ3MgKSB7XG5cdFx0XHRcdHJldHVybiB0aGF0Ll90cmlnZ2VyKCBcImJlZm9yZUxvYWRcIiwgZXZlbnQsXG5cdFx0XHRcdFx0JC5leHRlbmQoIHsganFYSFI6IGpxWEhSLCBhamF4U2V0dGluZ3M6IHNldHRpbmdzIH0sIGV2ZW50RGF0YSApICk7XG5cdFx0XHR9XG5cdFx0fTtcblx0fSxcblxuXHRfZ2V0UGFuZWxGb3JUYWI6IGZ1bmN0aW9uKCB0YWIgKSB7XG5cdFx0dmFyIGlkID0gJCggdGFiICkuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRyZXR1cm4gdGhpcy5lbGVtZW50LmZpbmQoIHRoaXMuX3Nhbml0aXplU2VsZWN0b3IoIFwiI1wiICsgaWQgKSApO1xuXHR9XG59ICk7XG5cbi8vIERFUFJFQ0FURURcbi8vIFRPRE86IFN3aXRjaCByZXR1cm4gYmFjayB0byB3aWRnZXQgZGVjbGFyYXRpb24gYXQgdG9wIG9mIGZpbGUgd2hlbiB0aGlzIGlzIHJlbW92ZWRcbmlmICggJC51aUJhY2tDb21wYXQgIT09IGZhbHNlICkge1xuXG5cdC8vIEJhY2tjb21wYXQgZm9yIHVpLXRhYiBjbGFzcyAobm93IHVpLXRhYnMtdGFiKVxuXHQkLndpZGdldCggXCJ1aS50YWJzXCIsICQudWkudGFicywge1xuXHRcdF9wcm9jZXNzVGFiczogZnVuY3Rpb24oKSB7XG5cdFx0XHR0aGlzLl9zdXBlckFwcGx5KCBhcmd1bWVudHMgKTtcblx0XHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnRhYnMsIFwidWktdGFiXCIgKTtcblx0XHR9XG5cdH0gKTtcbn1cblxucmV0dXJuICQudWkudGFicztcblxufSApO1xuIiwiLyohIG5wbS5pbS9vYmplY3QtZml0LWltYWdlcyAzLjIuNCAqL1xuJ3VzZSBzdHJpY3QnO1xuXG52YXIgT0ZJID0gJ2JmcmVkLWl0Om9iamVjdC1maXQtaW1hZ2VzJztcbnZhciBwcm9wUmVnZXggPSAvKG9iamVjdC1maXR8b2JqZWN0LXBvc2l0aW9uKVxccyo6XFxzKihbLS5cXHdcXHMlXSspL2c7XG52YXIgdGVzdEltZyA9IHR5cGVvZiBJbWFnZSA9PT0gJ3VuZGVmaW5lZCcgPyB7c3R5bGU6IHsnb2JqZWN0LXBvc2l0aW9uJzogMX19IDogbmV3IEltYWdlKCk7XG52YXIgc3VwcG9ydHNPYmplY3RGaXQgPSAnb2JqZWN0LWZpdCcgaW4gdGVzdEltZy5zdHlsZTtcbnZhciBzdXBwb3J0c09iamVjdFBvc2l0aW9uID0gJ29iamVjdC1wb3NpdGlvbicgaW4gdGVzdEltZy5zdHlsZTtcbnZhciBzdXBwb3J0c09GSSA9ICdiYWNrZ3JvdW5kLXNpemUnIGluIHRlc3RJbWcuc3R5bGU7XG52YXIgc3VwcG9ydHNDdXJyZW50U3JjID0gdHlwZW9mIHRlc3RJbWcuY3VycmVudFNyYyA9PT0gJ3N0cmluZyc7XG52YXIgbmF0aXZlR2V0QXR0cmlidXRlID0gdGVzdEltZy5nZXRBdHRyaWJ1dGU7XG52YXIgbmF0aXZlU2V0QXR0cmlidXRlID0gdGVzdEltZy5zZXRBdHRyaWJ1dGU7XG52YXIgYXV0b01vZGVFbmFibGVkID0gZmFsc2U7XG5cbmZ1bmN0aW9uIGNyZWF0ZVBsYWNlaG9sZGVyKHcsIGgpIHtcblx0cmV0dXJuIChcImRhdGE6aW1hZ2Uvc3ZnK3htbCwlM0NzdmcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyB3aWR0aD0nXCIgKyB3ICsgXCInIGhlaWdodD0nXCIgKyBoICsgXCInJTNFJTNDL3N2ZyUzRVwiKTtcbn1cblxuZnVuY3Rpb24gcG9seWZpbGxDdXJyZW50U3JjKGVsKSB7XG5cdGlmIChlbC5zcmNzZXQgJiYgIXN1cHBvcnRzQ3VycmVudFNyYyAmJiB3aW5kb3cucGljdHVyZWZpbGwpIHtcblx0XHR2YXIgcGYgPSB3aW5kb3cucGljdHVyZWZpbGwuXztcblx0XHQvLyBwYXJzZSBzcmNzZXQgd2l0aCBwaWN0dXJlZmlsbCB3aGVyZSBjdXJyZW50U3JjIGlzbid0IGF2YWlsYWJsZVxuXHRcdGlmICghZWxbcGYubnNdIHx8ICFlbFtwZi5uc10uZXZhbGVkKSB7XG5cdFx0XHQvLyBmb3JjZSBzeW5jaHJvbm91cyBzcmNzZXQgcGFyc2luZ1xuXHRcdFx0cGYuZmlsbEltZyhlbCwge3Jlc2VsZWN0OiB0cnVlfSk7XG5cdFx0fVxuXG5cdFx0aWYgKCFlbFtwZi5uc10uY3VyU3JjKSB7XG5cdFx0XHQvLyBmb3JjZSBwaWN0dXJlZmlsbCB0byBwYXJzZSBzcmNzZXRcblx0XHRcdGVsW3BmLm5zXS5zdXBwb3J0ZWQgPSBmYWxzZTtcblx0XHRcdHBmLmZpbGxJbWcoZWwsIHtyZXNlbGVjdDogdHJ1ZX0pO1xuXHRcdH1cblxuXHRcdC8vIHJldHJpZXZlIHBhcnNlZCBjdXJyZW50U3JjLCBpZiBhbnlcblx0XHRlbC5jdXJyZW50U3JjID0gZWxbcGYubnNdLmN1clNyYyB8fCBlbC5zcmM7XG5cdH1cbn1cblxuZnVuY3Rpb24gZ2V0U3R5bGUoZWwpIHtcblx0dmFyIHN0eWxlID0gZ2V0Q29tcHV0ZWRTdHlsZShlbCkuZm9udEZhbWlseTtcblx0dmFyIHBhcnNlZDtcblx0dmFyIHByb3BzID0ge307XG5cdHdoaWxlICgocGFyc2VkID0gcHJvcFJlZ2V4LmV4ZWMoc3R5bGUpKSAhPT0gbnVsbCkge1xuXHRcdHByb3BzW3BhcnNlZFsxXV0gPSBwYXJzZWRbMl07XG5cdH1cblx0cmV0dXJuIHByb3BzO1xufVxuXG5mdW5jdGlvbiBzZXRQbGFjZWhvbGRlcihpbWcsIHdpZHRoLCBoZWlnaHQpIHtcblx0Ly8gRGVmYXVsdDogZmlsbCB3aWR0aCwgbm8gaGVpZ2h0XG5cdHZhciBwbGFjZWhvbGRlciA9IGNyZWF0ZVBsYWNlaG9sZGVyKHdpZHRoIHx8IDEsIGhlaWdodCB8fCAwKTtcblxuXHQvLyBPbmx5IHNldCBwbGFjZWhvbGRlciBpZiBpdCdzIGRpZmZlcmVudFxuXHRpZiAobmF0aXZlR2V0QXR0cmlidXRlLmNhbGwoaW1nLCAnc3JjJykgIT09IHBsYWNlaG9sZGVyKSB7XG5cdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoaW1nLCAnc3JjJywgcGxhY2Vob2xkZXIpO1xuXHR9XG59XG5cbmZ1bmN0aW9uIG9uSW1hZ2VSZWFkeShpbWcsIGNhbGxiYWNrKSB7XG5cdC8vIG5hdHVyYWxXaWR0aCBpcyBvbmx5IGF2YWlsYWJsZSB3aGVuIHRoZSBpbWFnZSBoZWFkZXJzIGFyZSBsb2FkZWQsXG5cdC8vIHRoaXMgbG9vcCB3aWxsIHBvbGwgaXQgZXZlcnkgMTAwbXMuXG5cdGlmIChpbWcubmF0dXJhbFdpZHRoKSB7XG5cdFx0Y2FsbGJhY2soaW1nKTtcblx0fSBlbHNlIHtcblx0XHRzZXRUaW1lb3V0KG9uSW1hZ2VSZWFkeSwgMTAwLCBpbWcsIGNhbGxiYWNrKTtcblx0fVxufVxuXG5mdW5jdGlvbiBmaXhPbmUoZWwpIHtcblx0dmFyIHN0eWxlID0gZ2V0U3R5bGUoZWwpO1xuXHR2YXIgb2ZpID0gZWxbT0ZJXTtcblx0c3R5bGVbJ29iamVjdC1maXQnXSA9IHN0eWxlWydvYmplY3QtZml0J10gfHwgJ2ZpbGwnOyAvLyBkZWZhdWx0IHZhbHVlXG5cblx0Ly8gQXZvaWQgcnVubmluZyB3aGVyZSB1bm5lY2Vzc2FyeSwgdW5sZXNzIE9GSSBoYWQgYWxyZWFkeSBkb25lIGl0cyBkZWVkXG5cdGlmICghb2ZpLmltZykge1xuXHRcdC8vIGZpbGwgaXMgdGhlIGRlZmF1bHQgYmVoYXZpb3Igc28gbm8gYWN0aW9uIGlzIG5lY2Vzc2FyeVxuXHRcdGlmIChzdHlsZVsnb2JqZWN0LWZpdCddID09PSAnZmlsbCcpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBXaGVyZSBvYmplY3QtZml0IGlzIHN1cHBvcnRlZCBhbmQgb2JqZWN0LXBvc2l0aW9uIGlzbid0IChTYWZhcmkgPCAxMClcblx0XHRpZiAoXG5cdFx0XHQhb2ZpLnNraXBUZXN0ICYmIC8vIHVubGVzcyB1c2VyIHdhbnRzIHRvIGFwcGx5IHJlZ2FyZGxlc3Mgb2YgYnJvd3NlciBzdXBwb3J0XG5cdFx0XHRzdXBwb3J0c09iamVjdEZpdCAmJiAvLyBpZiBicm93c2VyIGFscmVhZHkgc3VwcG9ydHMgb2JqZWN0LWZpdFxuXHRcdFx0IXN0eWxlWydvYmplY3QtcG9zaXRpb24nXSAvLyB1bmxlc3Mgb2JqZWN0LXBvc2l0aW9uIGlzIHVzZWRcblx0XHQpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdH1cblxuXHQvLyBrZWVwIGEgY2xvbmUgaW4gbWVtb3J5IHdoaWxlIHJlc2V0dGluZyB0aGUgb3JpZ2luYWwgdG8gYSBibGFua1xuXHRpZiAoIW9maS5pbWcpIHtcblx0XHRvZmkuaW1nID0gbmV3IEltYWdlKGVsLndpZHRoLCBlbC5oZWlnaHQpO1xuXHRcdG9maS5pbWcuc3Jjc2V0ID0gbmF0aXZlR2V0QXR0cmlidXRlLmNhbGwoZWwsIFwiZGF0YS1vZmktc3Jjc2V0XCIpIHx8IGVsLnNyY3NldDtcblx0XHRvZmkuaW1nLnNyYyA9IG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY1wiKSB8fCBlbC5zcmM7XG5cblx0XHQvLyBwcmVzZXJ2ZSBmb3IgYW55IGZ1dHVyZSBjbG9uZU5vZGUgY2FsbHNcblx0XHQvLyBodHRwczovL2dpdGh1Yi5jb20vYmZyZWQtaXQvb2JqZWN0LWZpdC1pbWFnZXMvaXNzdWVzLzUzXG5cdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZWwsIFwiZGF0YS1vZmktc3JjXCIsIGVsLnNyYyk7XG5cdFx0aWYgKGVsLnNyY3NldCkge1xuXHRcdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZWwsIFwiZGF0YS1vZmktc3Jjc2V0XCIsIGVsLnNyY3NldCk7XG5cdFx0fVxuXG5cdFx0c2V0UGxhY2Vob2xkZXIoZWwsIGVsLm5hdHVyYWxXaWR0aCB8fCBlbC53aWR0aCwgZWwubmF0dXJhbEhlaWdodCB8fCBlbC5oZWlnaHQpO1xuXG5cdFx0Ly8gcmVtb3ZlIHNyY3NldCBiZWNhdXNlIGl0IG92ZXJyaWRlcyBzcmNcblx0XHRpZiAoZWwuc3Jjc2V0KSB7XG5cdFx0XHRlbC5zcmNzZXQgPSAnJztcblx0XHR9XG5cdFx0dHJ5IHtcblx0XHRcdGtlZXBTcmNVc2FibGUoZWwpO1xuXHRcdH0gY2F0Y2ggKGVycikge1xuXHRcdFx0aWYgKHdpbmRvdy5jb25zb2xlKSB7XG5cdFx0XHRcdGNvbnNvbGUud2FybignaHR0cHM6Ly9iaXQubHkvb2ZpLW9sZC1icm93c2VyJyk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cblx0cG9seWZpbGxDdXJyZW50U3JjKG9maS5pbWcpO1xuXG5cdGVsLnN0eWxlLmJhY2tncm91bmRJbWFnZSA9IFwidXJsKFxcXCJcIiArICgob2ZpLmltZy5jdXJyZW50U3JjIHx8IG9maS5pbWcuc3JjKS5yZXBsYWNlKC9cIi9nLCAnXFxcXFwiJykpICsgXCJcXFwiKVwiO1xuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kUG9zaXRpb24gPSBzdHlsZVsnb2JqZWN0LXBvc2l0aW9uJ10gfHwgJ2NlbnRlcic7XG5cdGVsLnN0eWxlLmJhY2tncm91bmRSZXBlYXQgPSAnbm8tcmVwZWF0Jztcblx0ZWwuc3R5bGUuYmFja2dyb3VuZE9yaWdpbiA9ICdjb250ZW50LWJveCc7XG5cblx0aWYgKC9zY2FsZS1kb3duLy50ZXN0KHN0eWxlWydvYmplY3QtZml0J10pKSB7XG5cdFx0b25JbWFnZVJlYWR5KG9maS5pbWcsIGZ1bmN0aW9uICgpIHtcblx0XHRcdGlmIChvZmkuaW1nLm5hdHVyYWxXaWR0aCA+IGVsLndpZHRoIHx8IG9maS5pbWcubmF0dXJhbEhlaWdodCA+IGVsLmhlaWdodCkge1xuXHRcdFx0XHRlbC5zdHlsZS5iYWNrZ3JvdW5kU2l6ZSA9ICdjb250YWluJztcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGVsLnN0eWxlLmJhY2tncm91bmRTaXplID0gJ2F1dG8nO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHR9IGVsc2Uge1xuXHRcdGVsLnN0eWxlLmJhY2tncm91bmRTaXplID0gc3R5bGVbJ29iamVjdC1maXQnXS5yZXBsYWNlKCdub25lJywgJ2F1dG8nKS5yZXBsYWNlKCdmaWxsJywgJzEwMCUgMTAwJScpO1xuXHR9XG5cblx0b25JbWFnZVJlYWR5KG9maS5pbWcsIGZ1bmN0aW9uIChpbWcpIHtcblx0XHRzZXRQbGFjZWhvbGRlcihlbCwgaW1nLm5hdHVyYWxXaWR0aCwgaW1nLm5hdHVyYWxIZWlnaHQpO1xuXHR9KTtcbn1cblxuZnVuY3Rpb24ga2VlcFNyY1VzYWJsZShlbCkge1xuXHR2YXIgZGVzY3JpcHRvcnMgPSB7XG5cdFx0Z2V0OiBmdW5jdGlvbiBnZXQocHJvcCkge1xuXHRcdFx0cmV0dXJuIGVsW09GSV0uaW1nW3Byb3AgPyBwcm9wIDogJ3NyYyddO1xuXHRcdH0sXG5cdFx0c2V0OiBmdW5jdGlvbiBzZXQodmFsdWUsIHByb3ApIHtcblx0XHRcdGVsW09GSV0uaW1nW3Byb3AgPyBwcm9wIDogJ3NyYyddID0gdmFsdWU7XG5cdFx0XHRuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChlbCwgKFwiZGF0YS1vZmktXCIgKyBwcm9wKSwgdmFsdWUpOyAvLyBwcmVzZXJ2ZSBmb3IgYW55IGZ1dHVyZSBjbG9uZU5vZGVcblx0XHRcdGZpeE9uZShlbCk7XG5cdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0fVxuXHR9O1xuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZWwsICdzcmMnLCBkZXNjcmlwdG9ycyk7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShlbCwgJ2N1cnJlbnRTcmMnLCB7XG5cdFx0Z2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBkZXNjcmlwdG9ycy5nZXQoJ2N1cnJlbnRTcmMnKTsgfVxuXHR9KTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGVsLCAnc3Jjc2V0Jywge1xuXHRcdGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZGVzY3JpcHRvcnMuZ2V0KCdzcmNzZXQnKTsgfSxcblx0XHRzZXQ6IGZ1bmN0aW9uIChzcykgeyByZXR1cm4gZGVzY3JpcHRvcnMuc2V0KHNzLCAnc3Jjc2V0Jyk7IH1cblx0fSk7XG59XG5cbmZ1bmN0aW9uIGhpamFja0F0dHJpYnV0ZXMoKSB7XG5cdGZ1bmN0aW9uIGdldE9maUltYWdlTWF5YmUoZWwsIG5hbWUpIHtcblx0XHRyZXR1cm4gZWxbT0ZJXSAmJiBlbFtPRkldLmltZyAmJiAobmFtZSA9PT0gJ3NyYycgfHwgbmFtZSA9PT0gJ3NyY3NldCcpID8gZWxbT0ZJXS5pbWcgOiBlbDtcblx0fVxuXHRpZiAoIXN1cHBvcnRzT2JqZWN0UG9zaXRpb24pIHtcblx0XHRIVE1MSW1hZ2VFbGVtZW50LnByb3RvdHlwZS5nZXRBdHRyaWJ1dGUgPSBmdW5jdGlvbiAobmFtZSkge1xuXHRcdFx0cmV0dXJuIG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGdldE9maUltYWdlTWF5YmUodGhpcywgbmFtZSksIG5hbWUpO1xuXHRcdH07XG5cblx0XHRIVE1MSW1hZ2VFbGVtZW50LnByb3RvdHlwZS5zZXRBdHRyaWJ1dGUgPSBmdW5jdGlvbiAobmFtZSwgdmFsdWUpIHtcblx0XHRcdHJldHVybiBuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChnZXRPZmlJbWFnZU1heWJlKHRoaXMsIG5hbWUpLCBuYW1lLCBTdHJpbmcodmFsdWUpKTtcblx0XHR9O1xuXHR9XG59XG5cbmZ1bmN0aW9uIGZpeChpbWdzLCBvcHRzKSB7XG5cdHZhciBzdGFydEF1dG9Nb2RlID0gIWF1dG9Nb2RlRW5hYmxlZCAmJiAhaW1ncztcblx0b3B0cyA9IG9wdHMgfHwge307XG5cdGltZ3MgPSBpbWdzIHx8ICdpbWcnO1xuXG5cdGlmICgoc3VwcG9ydHNPYmplY3RQb3NpdGlvbiAmJiAhb3B0cy5za2lwVGVzdCkgfHwgIXN1cHBvcnRzT0ZJKSB7XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9XG5cblx0Ly8gdXNlIGltZ3MgYXMgYSBzZWxlY3RvciBvciBqdXN0IHNlbGVjdCBhbGwgaW1hZ2VzXG5cdGlmIChpbWdzID09PSAnaW1nJykge1xuXHRcdGltZ3MgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZSgnaW1nJyk7XG5cdH0gZWxzZSBpZiAodHlwZW9mIGltZ3MgPT09ICdzdHJpbmcnKSB7XG5cdFx0aW1ncyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoaW1ncyk7XG5cdH0gZWxzZSBpZiAoISgnbGVuZ3RoJyBpbiBpbWdzKSkge1xuXHRcdGltZ3MgPSBbaW1nc107XG5cdH1cblxuXHQvLyBhcHBseSBmaXggdG8gYWxsXG5cdGZvciAodmFyIGkgPSAwOyBpIDwgaW1ncy5sZW5ndGg7IGkrKykge1xuXHRcdGltZ3NbaV1bT0ZJXSA9IGltZ3NbaV1bT0ZJXSB8fCB7XG5cdFx0XHRza2lwVGVzdDogb3B0cy5za2lwVGVzdFxuXHRcdH07XG5cdFx0Zml4T25lKGltZ3NbaV0pO1xuXHR9XG5cblx0aWYgKHN0YXJ0QXV0b01vZGUpIHtcblx0XHRkb2N1bWVudC5ib2R5LmFkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCBmdW5jdGlvbiAoZSkge1xuXHRcdFx0aWYgKGUudGFyZ2V0LnRhZ05hbWUgPT09ICdJTUcnKSB7XG5cdFx0XHRcdGZpeChlLnRhcmdldCwge1xuXHRcdFx0XHRcdHNraXBUZXN0OiBvcHRzLnNraXBUZXN0XG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdH0sIHRydWUpO1xuXHRcdGF1dG9Nb2RlRW5hYmxlZCA9IHRydWU7XG5cdFx0aW1ncyA9ICdpbWcnOyAvLyByZXNldCB0byBhIGdlbmVyaWMgc2VsZWN0b3IgZm9yIHdhdGNoTVFcblx0fVxuXG5cdC8vIGlmIHJlcXVlc3RlZCwgd2F0Y2ggbWVkaWEgcXVlcmllcyBmb3Igb2JqZWN0LWZpdCBjaGFuZ2Vcblx0aWYgKG9wdHMud2F0Y2hNUSkge1xuXHRcdHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBmaXguYmluZChudWxsLCBpbWdzLCB7XG5cdFx0XHRza2lwVGVzdDogb3B0cy5za2lwVGVzdFxuXHRcdH0pKTtcblx0fVxufVxuXG5maXguc3VwcG9ydHNPYmplY3RGaXQgPSBzdXBwb3J0c09iamVjdEZpdDtcbmZpeC5zdXBwb3J0c09iamVjdFBvc2l0aW9uID0gc3VwcG9ydHNPYmplY3RQb3NpdGlvbjtcblxuaGlqYWNrQXR0cmlidXRlcygpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZpeDtcbiIsImV4cG9ydCBjb25zdCBjaGVja0JlaGF2aW9yID0gKGJlaGF2aW9yPzogc3RyaW5nKTogYmVoYXZpb3IgaXMgdW5kZWZpbmVkIHwgU2Nyb2xsQmVoYXZpb3IgPT4ge1xuICAgIHJldHVybiBiZWhhdmlvciA9PT0gdW5kZWZpbmVkIHx8IGJlaGF2aW9yID09PSBcImF1dG9cIiB8fCBiZWhhdmlvciA9PT0gXCJpbnN0YW50XCIgfHwgYmVoYXZpb3IgPT09IFwic21vb3RoXCI7XG59O1xuXG5leHBvcnQgZnVuY3Rpb24gZWxlbWVudFNjcm9sbFhZKHRoaXM6IEVsZW1lbnQsIHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zY3JvbGxMZWZ0ID0geDtcbiAgICB0aGlzLnNjcm9sbFRvcCA9IHk7XG59XG5cbmV4cG9ydCBjb25zdCBmYWlsZWRFeGVjdXRlID0gKG1ldGhvZDogc3RyaW5nLCBvYmplY3Q6IHN0cmluZywgcmVhc29uID0gXCJjYW5ub3QgY29udmVydCB0byBkaWN0aW9uYXJ5LlwiKTogc3RyaW5nID0+XG4gICAgYEZhaWxlZCB0byBleGVjdXRlICcke21ldGhvZH0nIG9uICcke29iamVjdH0nOiAke3JlYXNvbn1gO1xuXG5leHBvcnQgY29uc3QgZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUgPSAobWV0aG9kOiBzdHJpbmcsIG9iamVjdDogc3RyaW5nLCB2YWx1ZTogc3RyaW5nKTogc3RyaW5nID0+XG4gICAgZmFpbGVkRXhlY3V0ZShtZXRob2QsIG9iamVjdCwgYFRoZSBwcm92aWRlZCB2YWx1ZSAnJHt2YWx1ZX0nIGlzIG5vdCBhIHZhbGlkIGVudW0gdmFsdWUgb2YgdHlwZSBTY3JvbGxCZWhhdmlvci5gKTtcblxuaW50ZXJmYWNlIEJhY2t1cE1ldGhvZCB7XG4gICAgPEsgZXh0ZW5kcyBrZXlvZiBFbGVtZW50Pihwcm90bzogRWxlbWVudCwgbWV0aG9kOiBLKTogRWxlbWVudFtLXSB8IHVuZGVmaW5lZDtcbiAgICA8SyBleHRlbmRzIGtleW9mIEVsZW1lbnQ+KHByb3RvOiBFbGVtZW50LCBtZXRob2Q6IEssIGZhbGxiYWNrOiB1bmtub3duKTogRWxlbWVudFtLXTtcbiAgICA8SyBleHRlbmRzIGtleW9mIFdpbmRvdz4ocHJvdG86IFdpbmRvdywgbWV0aG9kOiBLKTogV2luZG93W0tdIHwgdW5kZWZpbmVkO1xuICAgIDxLIGV4dGVuZHMga2V5b2YgV2luZG93Pihwcm90bzogV2luZG93LCBtZXRob2Q6IEssIGZhbGxiYWNrOiB1bmtub3duKTogV2luZG93W0tdO1xufVxuXG4vKiBlc2xpbnQtZGlzYWJsZSAqL1xuZXhwb3J0IGNvbnN0IGJhY2t1cE1ldGhvZDogQmFja3VwTWV0aG9kID0gKHByb3RvOiBhbnksIG1ldGhvZDogc3RyaW5nLCBmYWxsYmFjaz86IHVua25vd24pID0+IHtcbiAgICBjb25zdCBiYWNrdXAgPSBgX19TRUFNTEVTUy5CQUNLVVAkJHttZXRob2R9YDtcblxuICAgIGlmICghcHJvdG9bYmFja3VwXSAmJiBwcm90b1ttZXRob2RdICYmICFwcm90b1ttZXRob2RdPy5fX2lzUG9seWZpbGwpIHtcbiAgICAgICAgcHJvdG9bYmFja3VwXSA9IHByb3RvW21ldGhvZF07XG4gICAgfVxuXG4gICAgcmV0dXJuIHByb3RvW2JhY2t1cF0gfHwgZmFsbGJhY2s7XG59O1xuLyogZXNsaW50LWVuYWJsZSAqL1xuXG5leHBvcnQgY29uc3QgaXNPYmplY3QgPSAodmFsdWU6IHVua25vd24pOiBib29sZWFuID0+IHtcbiAgICBjb25zdCB0eXBlID0gdHlwZW9mIHZhbHVlO1xuICAgIHJldHVybiB2YWx1ZSAhPT0gbnVsbCAmJiAodHlwZSA9PT0gXCJvYmplY3RcIiB8fCB0eXBlID09PSBcImZ1bmN0aW9uXCIpO1xufTtcblxuZXhwb3J0IGNvbnN0IGlzU2Nyb2xsQmVoYXZpb3JTdXBwb3J0ZWQgPSAoKTogYm9vbGVhbiA9PiBcInNjcm9sbEJlaGF2aW9yXCIgaW4gd2luZG93LmRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZTtcblxuZXhwb3J0IGNvbnN0IG1hcmtQb2x5ZmlsbCA9IChtZXRob2Q6ICgpID0+IHZvaWQpOiB2b2lkID0+IHtcbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkobWV0aG9kLCBcIl9faXNQb2x5ZmlsbFwiLCB7IHZhbHVlOiB0cnVlIH0pO1xufTtcblxudHlwZSBQcm90b3R5cGUgPSB0eXBlb2YgSFRNTEVsZW1lbnQucHJvdG90eXBlIHwgdHlwZW9mIFNWR0VsZW1lbnQucHJvdG90eXBlIHwgdHlwZW9mIEVsZW1lbnQucHJvdG90eXBlO1xuXG5leHBvcnQgY29uc3QgbW9kaWZ5UHJvdG90eXBlcyA9IDxUIGV4dGVuZHMgXCJzY3JvbGxcIiB8IFwic2Nyb2xsVG9cIiB8IFwic2Nyb2xsQnlcIiB8IFwic2Nyb2xsSW50b1ZpZXdcIj4oXG4gICAgcHJvcDogVCxcbiAgICBmdW5jOiBQcm90b3R5cGVbVF0sXG4pOiB2b2lkID0+IHtcbiAgICBtYXJrUG9seWZpbGwoZnVuYyk7XG4gICAgW0hUTUxFbGVtZW50LnByb3RvdHlwZSwgU1ZHRWxlbWVudC5wcm90b3R5cGUsIEVsZW1lbnQucHJvdG90eXBlXS5mb3JFYWNoKChwcm90b3R5cGUpID0+IHtcbiAgICAgICAgYmFja3VwTWV0aG9kKHByb3RvdHlwZSwgcHJvcCk7XG4gICAgICAgIHByb3RvdHlwZVtwcm9wXSA9IGZ1bmM7XG4gICAgfSk7XG59O1xuXG4vKipcbiAqIC0gT24gQ2hyb21lIGFuZCBGaXJlZm94LCBkb2N1bWVudC5zY3JvbGxpbmdFbGVtZW50IHdpbGwgcmV0dXJuIHRoZSA8aHRtbD4gZWxlbWVudC5cbiAqIC0gU2FmYXJpLCBkb2N1bWVudC5zY3JvbGxpbmdFbGVtZW50IHdpbGwgcmV0dXJuIHRoZSA8Ym9keT4gZWxlbWVudC5cbiAqIC0gT24gRWRnZSwgZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCB3aWxsIHJldHVybiB0aGUgPGJvZHk+IGVsZW1lbnQuXG4gKiAtIElFMTEgZG9lcyBub3Qgc3VwcG9ydCBkb2N1bWVudC5zY3JvbGxpbmdFbGVtZW50LCBidXQgeW91IGNhbiBhc3N1bWUgaXRzIDxodG1sPi5cbiAqL1xuZXhwb3J0IGNvbnN0IHNjcm9sbGluZ0VsZW1lbnQgPSAoZWxlbWVudDogRWxlbWVudCk6IEVsZW1lbnQgPT5cbiAgICBlbGVtZW50Lm93bmVyRG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCB8fCBlbGVtZW50Lm93bmVyRG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50O1xuIiwiZXhwb3J0IGludGVyZmFjZSBJU2Nyb2xsQ29uZmlnIHtcbiAgICByZWFkb25seSBkdXJhdGlvbj86IG51bWJlcjtcbiAgICByZWFkb25seSB0aW1pbmdGdW5jPzogKGs6IG51bWJlcikgPT4gbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElDb250ZXh0IGV4dGVuZHMgSVNjcm9sbENvbmZpZyB7XG4gICAgcmVhZG9ubHkgdGltZVN0YW1wOiBudW1iZXI7XG4gICAgcmVhZG9ubHkgc3RhcnRYOiBudW1iZXI7XG4gICAgcmVhZG9ubHkgc3RhcnRZOiBudW1iZXI7XG4gICAgcmVhZG9ubHkgdGFyZ2V0WDogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHRhcmdldFk6IG51bWJlcjtcbiAgICByZWFkb25seSBtZXRob2Q6ICh4OiBudW1iZXIsIHk6IG51bWJlcikgPT4gdm9pZDtcbiAgICByZWFkb25seSBjYWxsYmFjazogKCkgPT4gdm9pZDtcbiAgICByYWZJZDogbnVtYmVyO1xufVxuXG5jb25zdCBlYXNlID0gKGs6IG51bWJlcikgPT4ge1xuICAgIHJldHVybiAwLjUgKiAoMSAtIE1hdGguY29zKE1hdGguUEkgKiBrKSk7XG59O1xuXG5leHBvcnQgY29uc3Qgbm93ID0gKCk6IG51bWJlciA9PiB3aW5kb3cucGVyZm9ybWFuY2U/Lm5vdz8uKCkgPz8gd2luZG93LkRhdGUubm93KCk7XG5cbmNvbnN0IERVUkFUSU9OID0gNTAwO1xuXG5leHBvcnQgY29uc3Qgc3RlcCA9IChjb250ZXh0OiBJQ29udGV4dCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IGN1cnJlbnRUaW1lID0gbm93KCk7XG5cbiAgICBjb25zdCBlbGFwc2VkID0gKGN1cnJlbnRUaW1lIC0gY29udGV4dC50aW1lU3RhbXApIC8gKGNvbnRleHQuZHVyYXRpb24gfHwgRFVSQVRJT04pO1xuICAgIGlmIChlbGFwc2VkID4gMSkge1xuICAgICAgICBjb250ZXh0Lm1ldGhvZChjb250ZXh0LnRhcmdldFgsIGNvbnRleHQudGFyZ2V0WSk7XG4gICAgICAgIGNvbnRleHQuY2FsbGJhY2soKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCB2YWx1ZSA9IChjb250ZXh0LnRpbWluZ0Z1bmMgfHwgZWFzZSkoZWxhcHNlZCk7XG5cbiAgICBjb25zdCBjdXJyZW50WCA9IGNvbnRleHQuc3RhcnRYICsgKGNvbnRleHQudGFyZ2V0WCAtIGNvbnRleHQuc3RhcnRYKSAqIHZhbHVlO1xuICAgIGNvbnN0IGN1cnJlbnRZID0gY29udGV4dC5zdGFydFkgKyAoY29udGV4dC50YXJnZXRZIC0gY29udGV4dC5zdGFydFkpICogdmFsdWU7XG5cbiAgICBjb250ZXh0Lm1ldGhvZChjdXJyZW50WCwgY3VycmVudFkpO1xuXG4gICAgY29udGV4dC5yYWZJZCA9IHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICBzdGVwKGNvbnRleHQpO1xuICAgIH0pO1xufTtcbiIsImltcG9ydCB7XG4gICAgYmFja3VwTWV0aG9kLFxuICAgIGNoZWNrQmVoYXZpb3IsXG4gICAgZWxlbWVudFNjcm9sbFhZLFxuICAgIGZhaWxlZEV4ZWN1dGUsXG4gICAgZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUsXG4gICAgaXNPYmplY3QsXG4gICAgc2Nyb2xsaW5nRWxlbWVudCxcbn0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElDb250ZXh0LCBJU2Nyb2xsQ29uZmlnIH0gZnJvbSBcIi4vc2Nyb2xsLXN0ZXBcIjtcbmltcG9ydCB7IG5vdywgc3RlcCB9IGZyb20gXCIuL3Njcm9sbC1zdGVwLmpzXCI7XG5cbi8vIGh0dHBzOi8vZHJhZnRzLmNzc3dnLm9yZy9jc3NvbS12aWV3LyNub3JtYWxpemUtbm9uLWZpbml0ZS12YWx1ZXNcbmNvbnN0IG5vbkZpbml0ZSA9ICh2YWx1ZTogdW5rbm93bik6IG51bWJlciA9PiB7XG4gICAgaWYgKCFpc0Zpbml0ZSh2YWx1ZSBhcyBudW1iZXIpKSB7XG4gICAgICAgIHJldHVybiAwO1xuICAgIH1cbiAgICByZXR1cm4gTnVtYmVyKHZhbHVlKTtcbn07XG5cbmNvbnN0IGlzQ29ubmVjdGVkID0gKG5vZGU6IE5vZGUpID0+IHtcbiAgICByZXR1cm4gKFxuICAgICAgICBub2RlLmlzQ29ubmVjdGVkID8/XG4gICAgICAgICghbm9kZS5vd25lckRvY3VtZW50IHx8XG4gICAgICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tYml0d2lzZVxuICAgICAgICAgICAgIShub2RlLm93bmVyRG9jdW1lbnQuY29tcGFyZURvY3VtZW50UG9zaXRpb24obm9kZSkgJiAvKiogRE9DVU1FTlRfUE9TSVRJT05fRElTQ09OTkVDVEVEICovIDEpKVxuICAgICk7XG59O1xuXG5jb25zdCBzY3JvbGxXaXRoT3B0aW9ucyA9IChlbGVtZW50OiBFbGVtZW50LCBvcHRpb25zOiBSZWFkb25seTxTY3JvbGxUb09wdGlvbnM+LCBjb25maWc/OiBJU2Nyb2xsQ29uZmlnKTogdm9pZCA9PiB7XG4gICAgaWYgKCFpc0Nvbm5lY3RlZChlbGVtZW50KSkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhcnRYID0gZWxlbWVudC5zY3JvbGxMZWZ0O1xuICAgIGNvbnN0IHN0YXJ0WSA9IGVsZW1lbnQuc2Nyb2xsVG9wO1xuXG4gICAgY29uc3QgdGFyZ2V0WCA9IG5vbkZpbml0ZShvcHRpb25zLmxlZnQgPz8gc3RhcnRYKTtcbiAgICBjb25zdCB0YXJnZXRZID0gbm9uRmluaXRlKG9wdGlvbnMudG9wID8/IHN0YXJ0WSk7XG5cbiAgICBpZiAodGFyZ2V0WCA9PT0gc3RhcnRYICYmIHRhcmdldFkgPT09IHN0YXJ0WSkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgZmFsbGJhY2sgPSBiYWNrdXBNZXRob2QoSFRNTEVsZW1lbnQucHJvdG90eXBlLCBcInNjcm9sbFwiLCBlbGVtZW50U2Nyb2xsWFkpO1xuICAgIGNvbnN0IG1ldGhvZCA9IGJhY2t1cE1ldGhvZChPYmplY3QuZ2V0UHJvdG90eXBlT2YoZWxlbWVudCkgYXMgRWxlbWVudCwgXCJzY3JvbGxcIiwgZmFsbGJhY2spLmJpbmQoZWxlbWVudCk7XG5cbiAgICBpZiAob3B0aW9ucy5iZWhhdmlvciAhPT0gXCJzbW9vdGhcIikge1xuICAgICAgICBtZXRob2QodGFyZ2V0WCwgdGFyZ2V0WSk7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCByZW1vdmVFdmVudExpc3RlbmVyID0gKCkgPT4ge1xuICAgICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcihcIndoZWVsXCIsIGNhbmNlbFNjcm9sbCk7XG4gICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKFwidG91Y2htb3ZlXCIsIGNhbmNlbFNjcm9sbCk7XG4gICAgfTtcblxuICAgIGNvbnN0IGNvbnRleHQ6IElDb250ZXh0ID0ge1xuICAgICAgICAuLi5jb25maWcsXG4gICAgICAgIHRpbWVTdGFtcDogbm93KCksXG4gICAgICAgIHN0YXJ0WCxcbiAgICAgICAgc3RhcnRZLFxuICAgICAgICB0YXJnZXRYLFxuICAgICAgICB0YXJnZXRZLFxuICAgICAgICByYWZJZDogMCxcbiAgICAgICAgbWV0aG9kLFxuICAgICAgICBjYWxsYmFjazogcmVtb3ZlRXZlbnRMaXN0ZW5lcixcbiAgICB9O1xuXG4gICAgY29uc3QgY2FuY2VsU2Nyb2xsID0gKCkgPT4ge1xuICAgICAgICB3aW5kb3cuY2FuY2VsQW5pbWF0aW9uRnJhbWUoY29udGV4dC5yYWZJZCk7XG4gICAgICAgIHJlbW92ZUV2ZW50TGlzdGVuZXIoKTtcbiAgICB9O1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJ3aGVlbFwiLCBjYW5jZWxTY3JvbGwsIHtcbiAgICAgICAgcGFzc2l2ZTogdHJ1ZSxcbiAgICAgICAgb25jZTogdHJ1ZSxcbiAgICB9KTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcInRvdWNobW92ZVwiLCBjYW5jZWxTY3JvbGwsIHtcbiAgICAgICAgcGFzc2l2ZTogdHJ1ZSxcbiAgICAgICAgb25jZTogdHJ1ZSxcbiAgICB9KTtcblxuICAgIHN0ZXAoY29udGV4dCk7XG59O1xuXG5jb25zdCBpc1dpbmRvdyA9IChvYmo6IHVua25vd24pOiBvYmogaXMgV2luZG93ID0+IChvYmogYXMgV2luZG93KS53aW5kb3cgPT09IG9iajtcblxuaW50ZXJmYWNlIFNjcm9sbE1ldGhvZDxUIGV4dGVuZHMgRWxlbWVudCB8IHR5cGVvZiB3aW5kb3c+IHtcbiAgICAodGFyZ2V0OiBULCBzY3JvbGxPcHRpb25zPzogU2Nyb2xsVG9PcHRpb25zLCBjb25maWc/OiBJU2Nyb2xsQ29uZmlnKTogdm9pZDtcbn1cblxuY29uc3QgY3JlYXRlU2Nyb2xsID1cbiAgICA8VCBleHRlbmRzIEVsZW1lbnQgfCB0eXBlb2Ygd2luZG93PihzY3JvbGxOYW1lOiBcInNjcm9sbFwiIHwgXCJzY3JvbGxUb1wiIHwgXCJzY3JvbGxCeVwiKTogU2Nyb2xsTWV0aG9kPFQ+ID0+XG4gICAgKHRhcmdldCwgc2Nyb2xsT3B0aW9ucywgY29uZmlnKTogdm9pZCA9PiB7XG4gICAgICAgIGNvbnN0IFtlbGVtZW50LCBzY3JvbGxUeXBlXTogW0VsZW1lbnQsIFwiV2luZG93XCIgfCBcIkVsZW1lbnRcIl0gPSBpc1dpbmRvdyh0YXJnZXQpXG4gICAgICAgICAgICA/IFtzY3JvbGxpbmdFbGVtZW50KHRhcmdldC5kb2N1bWVudC5kb2N1bWVudEVsZW1lbnQpLCBcIldpbmRvd1wiXVxuICAgICAgICAgICAgOiBbdGFyZ2V0LCBcIkVsZW1lbnRcIl07XG5cbiAgICAgICAgY29uc3Qgb3B0aW9ucyA9IHNjcm9sbE9wdGlvbnMgPz8ge307XG5cbiAgICAgICAgaWYgKCFpc09iamVjdChvcHRpb25zKSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihmYWlsZWRFeGVjdXRlKHNjcm9sbE5hbWUsIHNjcm9sbFR5cGUpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghY2hlY2tCZWhhdmlvcihvcHRpb25zLmJlaGF2aW9yKSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihmYWlsZWRFeGVjdXRlSW52YWxpZEVudW1WYWx1ZShzY3JvbGxOYW1lLCBzY3JvbGxUeXBlLCBvcHRpb25zLmJlaGF2aW9yKSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc2Nyb2xsTmFtZSA9PT0gXCJzY3JvbGxCeVwiKSB7XG4gICAgICAgICAgICBvcHRpb25zLmxlZnQgPSBub25GaW5pdGUob3B0aW9ucy5sZWZ0KSArIGVsZW1lbnQuc2Nyb2xsTGVmdDtcbiAgICAgICAgICAgIG9wdGlvbnMudG9wID0gbm9uRmluaXRlKG9wdGlvbnMudG9wKSArIGVsZW1lbnQuc2Nyb2xsVG9wO1xuICAgICAgICB9XG5cbiAgICAgICAgc2Nyb2xsV2l0aE9wdGlvbnMoZWxlbWVudCwgb3B0aW9ucywgY29uZmlnKTtcbiAgICB9O1xuXG5leHBvcnQgY29uc3Qgc2Nyb2xsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVNjcm9sbChcInNjcm9sbFwiKTtcbmV4cG9ydCBjb25zdCBzY3JvbGxUbyA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVTY3JvbGwoXCJzY3JvbGxUb1wiKTtcbmV4cG9ydCBjb25zdCBzY3JvbGxCeSA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVTY3JvbGwoXCJzY3JvbGxCeVwiKTtcblxuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGwgPSBzY3JvbGwgYXMgU2Nyb2xsTWV0aG9kPEVsZW1lbnQ+O1xuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGxUbyA9IHNjcm9sbFRvIGFzIFNjcm9sbE1ldGhvZDxFbGVtZW50PjtcbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsQnkgPSBzY3JvbGxCeSBhcyBTY3JvbGxNZXRob2Q8RWxlbWVudD47XG5cbmV4cG9ydCBjb25zdCB3aW5kb3dTY3JvbGwgPSBzY3JvbGwgYXMgU2Nyb2xsTWV0aG9kPHR5cGVvZiB3aW5kb3c+O1xuZXhwb3J0IGNvbnN0IHdpbmRvd1Njcm9sbFRvID0gc2Nyb2xsVG8gYXMgU2Nyb2xsTWV0aG9kPHR5cGVvZiB3aW5kb3c+O1xuZXhwb3J0IGNvbnN0IHdpbmRvd1Njcm9sbEJ5ID0gc2Nyb2xsQnkgYXMgU2Nyb2xsTWV0aG9kPHR5cGVvZiB3aW5kb3c+O1xuIiwiLyogZXNsaW50LWRpc2FibGUgbm8tYml0d2lzZSAqL1xuaW1wb3J0IHsgY2hlY2tCZWhhdmlvciwgZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUsIHNjcm9sbGluZ0VsZW1lbnQgfSBmcm9tIFwiLi9jb21tb24uanNcIjtcbmltcG9ydCB0eXBlIHsgSVNjcm9sbENvbmZpZyB9IGZyb20gXCIuL3Njcm9sbC1zdGVwXCI7XG5pbXBvcnQgeyBlbGVtZW50U2Nyb2xsIH0gZnJvbSBcIi4vc2Nyb2xsLmpzXCI7XG5cbmNvbnN0IGVudW0gU2Nyb2xsQWxpZ25tZW50IHtcbiAgICBUb0VkZ2VJZk5lZWRlZCxcbiAgICBDZW50ZXJBbHdheXMsXG4gICAgTGVmdE9yVG9wLFxuICAgIFJpZ2h0T3JCb3R0b20sXG59XG5cbmNvbnN0IGVudW0gV3JpdGluZ01vZGUge1xuICAgIEhvcml6b250YWxUYixcbiAgICBWZXJ0aWNhbFJsLFxuICAgIFZlcnRpY2FsTHIsXG4gICAgU2lkZXdheXNSbCxcbiAgICBTaWRld2F5c0xyLFxufVxuXG4vLyBodHRwczovL2RyYWZ0cy5jc3N3Zy5vcmcvY3NzLXdyaXRpbmctbW9kZXMtNC8jYmxvY2stZmxvd1xuY29uc3Qgbm9ybWFsaXplV3JpdGluZ01vZGUgPSAod3JpdGluZ01vZGU6IHN0cmluZyk6IFdyaXRpbmdNb2RlID0+IHtcbiAgICBzd2l0Y2ggKHdyaXRpbmdNb2RlKSB7XG4gICAgICAgIGNhc2UgXCJob3Jpem9udGFsLXRiXCI6XG4gICAgICAgIGNhc2UgXCJsclwiOlxuICAgICAgICBjYXNlIFwibHItdGJcIjpcbiAgICAgICAgY2FzZSBcInJsXCI6XG4gICAgICAgIGNhc2UgXCJybC10YlwiOlxuICAgICAgICAgICAgcmV0dXJuIFdyaXRpbmdNb2RlLkhvcml6b250YWxUYjtcblxuICAgICAgICBjYXNlIFwidmVydGljYWwtcmxcIjpcbiAgICAgICAgY2FzZSBcInRiXCI6XG4gICAgICAgIGNhc2UgXCJ0Yi1ybFwiOlxuICAgICAgICAgICAgcmV0dXJuIFdyaXRpbmdNb2RlLlZlcnRpY2FsUmw7XG5cbiAgICAgICAgY2FzZSBcInZlcnRpY2FsLWxyXCI6XG4gICAgICAgIGNhc2UgXCJ0Yi1sclwiOlxuICAgICAgICAgICAgcmV0dXJuIFdyaXRpbmdNb2RlLlZlcnRpY2FsTHI7XG5cbiAgICAgICAgY2FzZSBcInNpZGV3YXlzLXJsXCI6XG4gICAgICAgICAgICByZXR1cm4gV3JpdGluZ01vZGUuU2lkZXdheXNSbDtcblxuICAgICAgICBjYXNlIFwic2lkZXdheXMtbHJcIjpcbiAgICAgICAgICAgIHJldHVybiBXcml0aW5nTW9kZS5TaWRld2F5c0xyO1xuICAgIH1cblxuICAgIHJldHVybiBXcml0aW5nTW9kZS5Ib3Jpem9udGFsVGI7XG59O1xuXG50eXBlIFR1cGxlMjxUPiA9IFtULCBUXTtcblxuY29uc3QgY2FsY1BoeXNpY2FsQXhpcyA9IDxUPih3cml0aW5nTW9kZTogV3JpdGluZ01vZGUsIGlzTFRSOiBib29sZWFuLCBoUG9zOiBULCB2UG9zOiBUKTogW251bWJlciwgVCwgVF0gPT4ge1xuICAgIC8qKiAgMGJ7dmVydGljYWx9e2hvcml6b250YWx9ICAwOiBub3JtYWwsIDE6IHJldmVyc2UgKi9cbiAgICBsZXQgbGF5b3V0ID0gMGIwMDtcblxuICAgIGNvbnN0IGVudW0gT1Age1xuICAgICAgICBSZXZlcnNlSG9yaXpvbnRhbCA9IDBiMDEsXG4gICAgICAgIFJldmVyc2VWZXJ0aWNhbCA9IDBiMTAsXG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogV3JpdGluZ01vZGUuVmVydGljYWxMcjog4oaT4oaSXG4gICAgICogfCAxIHwgNCB8ICAgfFxuICAgICAqIHwgMiB8IDUgfCAgIHxcbiAgICAgKiB8IDMgfCAgIHwgICB8XG4gICAgICpcbiAgICAgKiBSVEw6IOKGkeKGklxuICAgICAqIHwgMyB8ICAgfCAgIHxcbiAgICAgKiB8IDIgfCA1IHwgICB8XG4gICAgICogfCAxIHwgNCB8ICAgfFxuICAgICAqL1xuICAgIGlmICghaXNMVFIpIHtcbiAgICAgICAgbGF5b3V0IF49IE9QLlJldmVyc2VWZXJ0aWNhbDtcbiAgICB9XG5cbiAgICBzd2l0Y2ggKHdyaXRpbmdNb2RlKSB7XG4gICAgICAgIC8qKlxuICAgICAgICAgKiDihpPihpJcbiAgICAgICAgICogfCAxIHwgMiB8IDMgfFxuICAgICAgICAgKiB8IDQgfCA1IHwgICB8XG4gICAgICAgICAqIHwgICB8ICAgfCAgIHxcbiAgICAgICAgICpcbiAgICAgICAgICogUlRMOiDihpPihpBcbiAgICAgICAgICogfCAzIHwgMiB8IDEgfFxuICAgICAgICAgKiB8ICAgfCA1IHwgNCB8XG4gICAgICAgICAqIHwgICB8ICAgfCAgIHxcbiAgICAgICAgICovXG4gICAgICAgIGNhc2UgV3JpdGluZ01vZGUuSG9yaXpvbnRhbFRiOlxuICAgICAgICAgICAgLy8gc3dhcCBob3Jpem9udGFsIGFuZCB2ZXJ0aWNhbFxuICAgICAgICAgICAgbGF5b3V0ID0gKGxheW91dCA+PiAxKSB8ICgobGF5b3V0ICYgMSkgPDwgMSk7XG4gICAgICAgICAgICBbaFBvcywgdlBvc10gPSBbdlBvcywgaFBvc107XG4gICAgICAgICAgICBicmVhaztcblxuICAgICAgICAvKipcbiAgICAgICAgICog4oaT4oaQXG4gICAgICAgICAqIHwgICB8IDQgfCAxIHxcbiAgICAgICAgICogfCAgIHwgNSB8IDIgfFxuICAgICAgICAgKiB8ICAgfCAgIHwgMyB8XG4gICAgICAgICAqXG4gICAgICAgICAqIFJUTDog4oaR4oaQXG4gICAgICAgICAqIHwgICB8ICAgfCAzIHxcbiAgICAgICAgICogfCAgIHwgNSB8IDIgfFxuICAgICAgICAgKiB8ICAgfCA0IHwgMSB8XG4gICAgICAgICAqL1xuICAgICAgICBjYXNlIFdyaXRpbmdNb2RlLlZlcnRpY2FsUmw6XG4gICAgICAgIGNhc2UgV3JpdGluZ01vZGUuU2lkZXdheXNSbDpcbiAgICAgICAgICAgIC8vICByZXZlcnNlIGhvcml6b250YWxcbiAgICAgICAgICAgIGxheW91dCBePSBPUC5SZXZlcnNlSG9yaXpvbnRhbDtcbiAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgIC8qKlxuICAgICAgICAgKiDihpHihpJcbiAgICAgICAgICogfCAzIHwgICB8ICAgfFxuICAgICAgICAgKiB8IDIgfCA1IHwgICB8XG4gICAgICAgICAqIHwgMSB8IDQgfCAgIHxcbiAgICAgICAgICpcbiAgICAgICAgICogUlRMOiDihpPihpJcbiAgICAgICAgICogfCAxIHwgNCB8ICAgfFxuICAgICAgICAgKiB8IDIgfCA1IHwgICB8XG4gICAgICAgICAqIHwgMyB8ICAgfCAgIHxcbiAgICAgICAgICovXG4gICAgICAgIGNhc2UgV3JpdGluZ01vZGUuU2lkZXdheXNMcjpcbiAgICAgICAgICAgIC8vIHJldmVyc2UgdmVydGljYWxcbiAgICAgICAgICAgIGxheW91dCBePSBPUC5SZXZlcnNlVmVydGljYWw7XG4gICAgICAgICAgICBicmVhaztcbiAgICB9XG5cbiAgICByZXR1cm4gW2xheW91dCwgaFBvcywgdlBvc107XG59O1xuXG5jb25zdCBpc1hSZXZlcnNlZCA9IChjb21wdXRlZFN0eWxlOiBSZWFkb25seTxDU1NTdHlsZURlY2xhcmF0aW9uPik6IGJvb2xlYW4gPT4ge1xuICAgIGNvbnN0IGxheW91dCA9IGNhbGNQaHlzaWNhbEF4aXMoXG4gICAgICAgIG5vcm1hbGl6ZVdyaXRpbmdNb2RlKGNvbXB1dGVkU3R5bGUud3JpdGluZ01vZGUpLFxuICAgICAgICBjb21wdXRlZFN0eWxlLmRpcmVjdGlvbiAhPT0gXCJydGxcIixcbiAgICAgICAgdW5kZWZpbmVkLFxuICAgICAgICB1bmRlZmluZWQsXG4gICAgKVswXTtcbiAgICByZXR1cm4gKGxheW91dCAmIDEpID09PSAxO1xufTtcblxuLy8gaHR0cHM6Ly9zb3VyY2UuY2hyb21pdW0ub3JnL2Nocm9taXVtL2Nocm9taXVtL3NyYy8rL21haW46dGhpcmRfcGFydHkvYmxpbmsvcmVuZGVyZXIvY29yZS9kb20vZWxlbWVudC5jYztsPTEwOTctMTE4OTtkcmM9NmE3NTMzZDRhMWU5ZjIzNzIyMjNhOWQ5MTJhOWU1M2E2ZmEzNWFlMFxuY29uc3QgdG9QaHlzaWNhbEFsaWdubWVudCA9IChcbiAgICBvcHRpb25zOiBSZWFkb25seTxTY3JvbGxJbnRvVmlld09wdGlvbnM+LFxuICAgIHdyaXRpbmdNb2RlOiBXcml0aW5nTW9kZSxcbiAgICBpc0xUUjogYm9vbGVhbixcbik6IFR1cGxlMjxTY3JvbGxBbGlnbm1lbnQ+ID0+IHtcbiAgICBjb25zdCBbbGF5b3V0LCBoUG9zLCB2UG9zXSA9IGNhbGNQaHlzaWNhbEF4aXMoXG4gICAgICAgIHdyaXRpbmdNb2RlLFxuICAgICAgICBpc0xUUixcbiAgICAgICAgb3B0aW9ucy5ibG9jayB8fCBcInN0YXJ0XCIsXG4gICAgICAgIG9wdGlvbnMuaW5saW5lIHx8IFwibmVhcmVzdFwiLFxuICAgICk7XG5cbiAgICByZXR1cm4gW2hQb3MsIHZQb3NdLm1hcCgodmFsdWUsIGluZGV4KSA9PiB7XG4gICAgICAgIHN3aXRjaCAodmFsdWUpIHtcbiAgICAgICAgICAgIGNhc2UgXCJjZW50ZXJcIjpcbiAgICAgICAgICAgICAgICByZXR1cm4gU2Nyb2xsQWxpZ25tZW50LkNlbnRlckFsd2F5cztcbiAgICAgICAgICAgIGNhc2UgXCJuZWFyZXN0XCI6XG4gICAgICAgICAgICAgICAgcmV0dXJuIFNjcm9sbEFsaWdubWVudC5Ub0VkZ2VJZk5lZWRlZDtcblxuICAgICAgICAgICAgZGVmYXVsdDoge1xuICAgICAgICAgICAgICAgIGNvbnN0IHJldmVyc2UgPSAobGF5b3V0ID4+IGluZGV4KSAmIDE7XG4gICAgICAgICAgICAgICAgcmV0dXJuICh2YWx1ZSA9PT0gXCJzdGFydFwiKSA9PT0gIXJldmVyc2UgPyBTY3JvbGxBbGlnbm1lbnQuTGVmdE9yVG9wIDogU2Nyb2xsQWxpZ25tZW50LlJpZ2h0T3JCb3R0b207XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9KSBhcyBUdXBsZTI8U2Nyb2xsQWxpZ25tZW50Pjtcbn07XG5cbi8vIGNvZGUgZnJvbSBzdGlwc2FuL2NvbXB1dGUtc2Nyb2xsLWludG8tdmlld1xuLy8gaHR0cHM6Ly9naXRodWIuY29tL3N0aXBzYW4vY29tcHV0ZS1zY3JvbGwtaW50by12aWV3L2Jsb2IvNTM5NmM2Yjc4YWY1ZDBiYmNlMTFhN2M0ZTkzY2MzMTQ2NTQ2ZmNkMy9zcmMvaW5kZXgudHNcbi8qKlxuICogRmluZCBvdXQgd2hpY2ggZWRnZSB0byBhbGlnbiBhZ2FpbnN0IHdoZW4gbG9naWNhbCBzY3JvbGwgcG9zaXRpb24gaXMgXCJuZWFyZXN0XCJcbiAqIEludGVyZXN0aW5nIGZhY3Q6IFwibmVhcmVzdFwiIHdvcmtzIHNpbWlsYXJpbHkgdG8gXCJpZi1uZWVkZWRcIiwgaWYgdGhlIGVsZW1lbnQgaXMgZnVsbHkgdmlzaWJsZSBpdCB3aWxsIG5vdCBzY3JvbGwgaXRcbiAqXG4gKiBMZWdlbmRzOlxuICog4pSM4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSQIOKUjyDilIEg4pSBIOKUgSDilJNcbiAqIOKUgiB0YXJnZXQg4pSCICAgZnJhbWVcbiAqIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmCDilJcg4pSBIOKUgSDilIEg4pSbXG4gKi9cbmNvbnN0IG1hcE5lYXJlc3QgPSAoXG4gICAgYWxpZ246IFNjcm9sbEFsaWdubWVudCxcbiAgICBzY3JvbGxpbmdFZGdlU3RhcnQ6IG51bWJlcixcbiAgICBzY3JvbGxpbmdFZGdlRW5kOiBudW1iZXIsXG4gICAgc2Nyb2xsaW5nU2l6ZTogbnVtYmVyLFxuICAgIGVsZW1lbnRFZGdlU3RhcnQ6IG51bWJlcixcbiAgICBlbGVtZW50RWRnZUVuZDogbnVtYmVyLFxuICAgIGVsZW1lbnRTaXplOiBudW1iZXIsXG4pOiBFeGNsdWRlPFNjcm9sbEFsaWdubWVudCwgU2Nyb2xsQWxpZ25tZW50LlRvRWRnZUlmTmVlZGVkPiB8IG51bGwgPT4ge1xuICAgIGlmIChhbGlnbiAhPT0gU2Nyb2xsQWxpZ25tZW50LlRvRWRnZUlmTmVlZGVkKSB7XG4gICAgICAgIHJldHVybiBhbGlnbjtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQSBhbmQgZWxlbWVudCBlZGdlIEIgYXJlIGJvdGggb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQSBhbmQgc2Nyb2xsaW5nIGJveCBlZGdlIEJcbiAgICAgKlxuICAgICAqICAgICAgICAgIOKUjOKUgOKUgOKUkFxuICAgICAqICAgICAgICDilI/ilIHilILilIHilIHilILilIHilJNcbiAgICAgKiAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICDilIMg4pSCICDilIIg4pSDICAgICAgICBkbyBub3RoaW5nXG4gICAgICogICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAg4pSX4pSB4pSC4pSB4pSB4pSC4pSB4pSbXG4gICAgICogICAgICAgICAg4pSU4pSA4pSA4pSYXG4gICAgICpcbiAgICAgKiAgSWYgZWxlbWVudCBlZGdlIEMgYW5kIGVsZW1lbnQgZWRnZSBEIGFyZSBib3RoIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEMgYW5kIHNjcm9sbGluZyBib3ggZWRnZSBEXG4gICAgICpcbiAgICAgKiAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUk1xuICAgICAqICAg4pSM4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSQXG4gICAgICogICDilILilIMgICAgICAgICDilIPilIIgICAgICAgIGRvIG5vdGhpbmdcbiAgICAgKiAgIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmFxuICAgICAqICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbXG4gICAgICovXG4gICAgaWYgKFxuICAgICAgICAoZWxlbWVudEVkZ2VTdGFydCA8IHNjcm9sbGluZ0VkZ2VTdGFydCAmJiBlbGVtZW50RWRnZUVuZCA+IHNjcm9sbGluZ0VkZ2VFbmQpIHx8XG4gICAgICAgIChlbGVtZW50RWRnZVN0YXJ0ID4gc2Nyb2xsaW5nRWRnZVN0YXJ0ICYmIGVsZW1lbnRFZGdlRW5kIDwgc2Nyb2xsaW5nRWRnZUVuZClcbiAgICApIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEEgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQSBhbmQgZWxlbWVudCBoZWlnaHQgaXMgbGVzcyB0aGFuIHNjcm9sbGluZyBib3ggaGVpZ2h0XG4gICAgICpcbiAgICAgKiAgICAgICAgICDilIzilIDilIDilJBcbiAgICAgKiAgICAgICAg4pSP4pSB4pSC4pSB4pSB4pSC4pSB4pSTICAgICAgICAg4pSP4pSB4pSM4pSB4pSB4pSQ4pSB4pSTXG4gICAgICogICAgICAgICAg4pSU4pSA4pSA4pSYICAgICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogIGZyb20gIOKUgyAgICAgIOKUgyAgICAgdG8gIOKUgyDilJTilIDilIDilJgg4pSDXG4gICAgICpcbiAgICAgKiAgICAgICAg4pSX4pSBIOKUgeKUgSDilIHilJsgICAgICAgICDilJfilIEg4pSB4pSBIOKUgeKUm1xuICAgICAqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEIgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQiBhbmQgZWxlbWVudCBoZWlnaHQgaXMgZ3JlYXRlciB0aGFuIHNjcm9sbGluZyBib3ggaGVpZ2h0XG4gICAgICpcbiAgICAgKiAgICAgICAg4pSP4pSBIOKUgeKUgSDilIHilJMgICAgICAgICDilI/ilIHilIzilIHilIHilJDilIHilJNcbiAgICAgKiAgICAgICAgICAgICAgICAgICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogIGZyb20gIOKUgyDilIzilIDilIDilJAg4pSDICAgICB0byAg4pSDIOKUgiAg4pSCIOKUg1xuICAgICAqICAgICAgICAgIOKUgiAg4pSCICAgICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgIOKUl+KUgeKUguKUgeKUgeKUguKUgeKUmyAgICAgICAgIOKUl+KUgeKUguKUgeKUgeKUguKUgeKUm1xuICAgICAqICAgICAgICAgIOKUgiAg4pSCICAgICAgICAgICAgIOKUlOKUgOKUgOKUmFxuICAgICAqICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgICAg4pSU4pSA4pSA4pSYXG4gICAgICpcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQyBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBDIGFuZCBlbGVtZW50IHdpZHRoIGlzIGxlc3MgdGhhbiBzY3JvbGxpbmcgYm94IHdpZHRoXG4gICAgICpcbiAgICAgKiAgICAgICBmcm9tICAgICAgICAgICAgICAgICB0b1xuICAgICAqICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTICAgICAgICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJNcbiAgICAgKiAg4pSM4pSA4pSA4pSA4pSQICAgICAgICAgICAgICAgICDilIzilIDilIDilIDilJBcbiAgICAgKiAg4pSCIOKUgyDilIIgICAgICAg4pSDICAgICAgICAg4pSDICAg4pSCICAgICDilINcbiAgICAgKiAg4pSU4pSA4pSA4pSA4pSYICAgICAgICAgICAgICAgICDilJTilIDilIDilIDilJhcbiAgICAgKiAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUmyAgICAgICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbXG4gICAgICpcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgRCBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBEIGFuZCBlbGVtZW50IHdpZHRoIGlzIGdyZWF0ZXIgdGhhbiBzY3JvbGxpbmcgYm94IHdpZHRoXG4gICAgICpcbiAgICAgKiAgICAgICBmcm9tICAgICAgICAgICAgICAgICB0b1xuICAgICAqICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTICAgICAgICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJNcbiAgICAgKiAgICAgICAg4pSM4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSQICAg4pSM4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSQXG4gICAgICogICAg4pSDICAg4pSCICAgICDilIMgICAgIOKUgiAgIOKUgyAgICAgICAgIOKUgyDilIJcbiAgICAgKiAgICAgICAg4pSU4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSYICAg4pSU4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSYXG4gICAgICogICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJsgICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUm1xuICAgICAqL1xuICAgIGlmIChcbiAgICAgICAgKGVsZW1lbnRFZGdlU3RhcnQgPD0gc2Nyb2xsaW5nRWRnZVN0YXJ0ICYmIGVsZW1lbnRTaXplIDw9IHNjcm9sbGluZ1NpemUpIHx8XG4gICAgICAgIChlbGVtZW50RWRnZUVuZCA+PSBzY3JvbGxpbmdFZGdlRW5kICYmIGVsZW1lbnRTaXplID49IHNjcm9sbGluZ1NpemUpXG4gICAgKSB7XG4gICAgICAgIHJldHVybiBTY3JvbGxBbGlnbm1lbnQuTGVmdE9yVG9wO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBCIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEIgYW5kIGVsZW1lbnQgaGVpZ2h0IGlzIGxlc3MgdGhhbiBzY3JvbGxpbmcgYm94IGhlaWdodFxuICAgICAqXG4gICAgICogICAgICAgIOKUj+KUgSDilIHilIEg4pSB4pSTICAgICAgICAg4pSP4pSBIOKUgeKUgSDilIHilJNcbiAgICAgKlxuICAgICAqICBmcm9tICDilIMgICAgICDilIMgICAgIHRvICDilIMg4pSM4pSA4pSA4pSQIOKUg1xuICAgICAqICAgICAgICAgIOKUjOKUgOKUgOKUkCAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICDilJfilIHilILilIHilIHilILilIHilJsgICAgICAgICDilJfilIHilJTilIHilIHilJjilIHilJtcbiAgICAgKiAgICAgICAgICDilJTilIDilIDilJhcbiAgICAgKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBBIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEEgYW5kIGVsZW1lbnQgaGVpZ2h0IGlzIGdyZWF0ZXIgdGhhbiBzY3JvbGxpbmcgYm94IGhlaWdodFxuICAgICAqXG4gICAgICogICAgICAgICAg4pSM4pSA4pSA4pSQXG4gICAgICogICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAgICDilIIgIOKUgiAgICAgICAgICAgICDilIzilIDilIDilJBcbiAgICAgKiAgICAgICAg4pSP4pSB4pSC4pSB4pSB4pSC4pSB4pSTICAgICAgICAg4pSP4pSB4pSC4pSB4pSB4pSC4pSB4pSTXG4gICAgICogICAgICAgICAg4pSCICDilIIgICAgICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgZnJvbSAg4pSDIOKUlOKUgOKUgOKUmCDilIMgICAgIHRvICDilIMg4pSCICDilIIg4pSDXG4gICAgICogICAgICAgICAgICAgICAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICDilJfilIEg4pSB4pSBIOKUgeKUmyAgICAgICAgIOKUl+KUgeKUlOKUgeKUgeKUmOKUgeKUm1xuICAgICAqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEMgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQyBhbmQgZWxlbWVudCB3aWR0aCBpcyBncmVhdGVyIHRoYW4gc2Nyb2xsaW5nIGJveCB3aWR0aFxuICAgICAqXG4gICAgICogICAgICAgICAgIGZyb20gICAgICAgICAgICAgICAgIHRvXG4gICAgICogICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTICAgICAgICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJNcbiAgICAgKiAg4pSM4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSQICAgICAgICAgICDilIzilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJBcbiAgICAgKiAg4pSCICAgICDilIMgICAgIOKUgiAgIOKUgyAgICAgICDilIIg4pSDICAgICAgICAg4pSDXG4gICAgICogIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmCAgICAgICAgICAg4pSU4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSYXG4gICAgICogICAgICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbICAgICAgICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJtcbiAgICAgKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBEIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEQgYW5kIGVsZW1lbnQgd2lkdGggaXMgbGVzcyB0aGFuIHNjcm9sbGluZyBib3ggd2lkdGhcbiAgICAgKlxuICAgICAqICAgICAgICAgICBmcm9tICAgICAgICAgICAgICAgICB0b1xuICAgICAqICAgICAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUkyAgICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTXG4gICAgICogICAgICAgICAgICAgICAg4pSM4pSA4pSA4pSA4pSQICAgICAgICAgICAgIOKUjOKUgOKUgOKUgOKUkFxuICAgICAqICAgICAgICDilIMgICAgICAg4pSCIOKUgyDilIIgICAgICAg4pSDICAgICDilIIgICDilINcbiAgICAgKiAgICAgICAgICAgICAgICDilJTilIDilIDilIDilJggICAgICAgICAgICAg4pSU4pSA4pSA4pSA4pSYXG4gICAgICogICAgICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbICAgICAgICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJtcbiAgICAgKlxuICAgICAqL1xuICAgIGlmIChcbiAgICAgICAgKGVsZW1lbnRFZGdlRW5kID4gc2Nyb2xsaW5nRWRnZUVuZCAmJiBlbGVtZW50U2l6ZSA8IHNjcm9sbGluZ1NpemUpIHx8XG4gICAgICAgIChlbGVtZW50RWRnZVN0YXJ0IDwgc2Nyb2xsaW5nRWRnZVN0YXJ0ICYmIGVsZW1lbnRTaXplID4gc2Nyb2xsaW5nU2l6ZSlcbiAgICApIHtcbiAgICAgICAgcmV0dXJuIFNjcm9sbEFsaWdubWVudC5SaWdodE9yQm90dG9tO1xuICAgIH1cblxuICAgIHJldHVybiBudWxsO1xufTtcblxuY29uc3QgY2FuT3ZlcmZsb3cgPSAob3ZlcmZsb3c6IHN0cmluZyB8IG51bGwpOiBib29sZWFuID0+IHtcbiAgICByZXR1cm4gb3ZlcmZsb3cgIT09IFwidmlzaWJsZVwiICYmIG92ZXJmbG93ICE9PSBcImNsaXBcIjtcbn07XG5cbmNvbnN0IGdldEZyYW1lRWxlbWVudCA9IChlbGVtZW50OiBFbGVtZW50KTogRWxlbWVudCB8IG51bGwgPT4ge1xuICAgIHRyeSB7XG4gICAgICAgIHJldHVybiBlbGVtZW50Lm93bmVyRG9jdW1lbnQuZGVmYXVsdFZpZXc/LmZyYW1lRWxlbWVudCB8fCBudWxsO1xuICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG59O1xuXG5jb25zdCBpc1Njcm9sbGFibGUgPSAoZWxlbWVudDogRWxlbWVudCwgY29tcHV0ZWRTdHlsZTogUmVhZG9ubHk8Q1NTU3R5bGVEZWNsYXJhdGlvbj4pOiBib29sZWFuID0+IHtcbiAgICBpZiAoZWxlbWVudC5jbGllbnRIZWlnaHQgPCBlbGVtZW50LnNjcm9sbEhlaWdodCB8fCBlbGVtZW50LmNsaWVudFdpZHRoIDwgZWxlbWVudC5zY3JvbGxXaWR0aCkge1xuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgY2FuT3ZlcmZsb3coY29tcHV0ZWRTdHlsZS5vdmVyZmxvd1kpIHx8XG4gICAgICAgICAgICBjYW5PdmVyZmxvdyhjb21wdXRlZFN0eWxlLm92ZXJmbG93WCkgfHxcbiAgICAgICAgICAgIGVsZW1lbnQgPT09IHNjcm9sbGluZ0VsZW1lbnQoZWxlbWVudClcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICByZXR1cm4gZmFsc2U7XG59O1xuXG5jb25zdCBwYXJlbnRFbGVtZW50ID0gKGVsZW1lbnQ6IEVsZW1lbnQpOiBFbGVtZW50IHwgbnVsbCA9PiB7XG4gICAgY29uc3QgcE5vZGUgPSBlbGVtZW50LnBhcmVudE5vZGU7XG4gICAgY29uc3QgcEVsZW1lbnQgPSBlbGVtZW50LnBhcmVudEVsZW1lbnQ7XG5cbiAgICBpZiAocEVsZW1lbnQgPT09IG51bGwgJiYgcE5vZGUgIT09IG51bGwpIHtcbiAgICAgICAgaWYgKHBOb2RlLm5vZGVUeXBlID09PSAvKiogTm9kZS5ET0NVTUVOVF9GUkFHTUVOVF9OT0RFICovIDExKSB7XG4gICAgICAgICAgICByZXR1cm4gKHBOb2RlIGFzIFNoYWRvd1Jvb3QpLmhvc3Q7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHBOb2RlLm5vZGVUeXBlID09PSAvKiogTm9kZS5ET0NVTUVOVF9OT0RFICovIDkpIHtcbiAgICAgICAgICAgIHJldHVybiBnZXRGcmFtZUVsZW1lbnQoZWxlbWVudCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gcEVsZW1lbnQ7XG59O1xuXG5jb25zdCBjbGFtcCA9ICh2YWx1ZTogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIgPT4ge1xuICAgIGlmICh2YWx1ZSA8IG1pbikge1xuICAgICAgICByZXR1cm4gbWluO1xuICAgIH1cblxuICAgIGlmICh2YWx1ZSA+IG1heCkge1xuICAgICAgICByZXR1cm4gbWF4O1xuICAgIH1cblxuICAgIHJldHVybiB2YWx1ZTtcbn07XG5cbmNvbnN0IGdldFN1cHBvcnRlZFNjcm9sbE1hcmdpblByb3BlcnR5ID0gKFxuICAgIG93bmVyRG9jdW1lbnQ6IERvY3VtZW50LFxuKTogXCJzY3JvbGwtbWFyZ2luXCIgfCBcInNjcm9sbC1zbmFwLW1hcmdpblwiIHwgdW5kZWZpbmVkID0+IHtcbiAgICAvLyBXZWJraXQgdXNlcyBcInNjcm9sbC1zbmFwLW1hcmdpblwiIGh0dHBzOi8vYnVncy53ZWJraXQub3JnL3Nob3dfYnVnLmNnaT9pZD0xODkyNjUuXG4gICAgcmV0dXJuIChbXCJzY3JvbGwtbWFyZ2luXCIsIFwic2Nyb2xsLXNuYXAtbWFyZ2luXCJdIGFzIGNvbnN0KS5maWx0ZXIoXG4gICAgICAgIChwcm9wZXJ0eSkgPT4gcHJvcGVydHkgaW4gb3duZXJEb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGUsXG4gICAgKVswXTtcbn07XG5cbmNvbnN0IGdldEVsZW1lbnRTY3JvbGxTbmFwQXJlYSA9IChcbiAgICBlbGVtZW50OiBFbGVtZW50LFxuICAgIGVsZW1lbnRSZWN0OiBSZWFkb25seTxET01SZWN0PixcbiAgICBjb21wdXRlZFN0eWxlOiBSZWFkb25seTxDU1NTdHlsZURlY2xhcmF0aW9uPixcbik6IFt0b3A6IG51bWJlciwgcmlnaHQ6IG51bWJlciwgYm90dG9tOiBudW1iZXIsIGxlZnQ6IG51bWJlcl0gPT4ge1xuICAgIGNvbnN0IHsgdG9wLCByaWdodCwgYm90dG9tLCBsZWZ0IH0gPSBlbGVtZW50UmVjdDtcbiAgICBjb25zdCBzY3JvbGxQcm9wZXJ0eSA9IGdldFN1cHBvcnRlZFNjcm9sbE1hcmdpblByb3BlcnR5KGVsZW1lbnQub3duZXJEb2N1bWVudCk7XG4gICAgaWYgKCFzY3JvbGxQcm9wZXJ0eSkge1xuICAgICAgICByZXR1cm4gW3RvcCwgcmlnaHQsIGJvdHRvbSwgbGVmdF07XG4gICAgfVxuXG4gICAgY29uc3Qgc2Nyb2xsTWFyZ2luVmFsdWUgPSAoZWRnZTogXCJ0b3BcIiB8IFwicmlnaHRcIiB8IFwiYm90dG9tXCIgfCBcImxlZnRcIik6IG51bWJlciA9PiB7XG4gICAgICAgIGNvbnN0IHZhbHVlID0gY29tcHV0ZWRTdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKGAke3Njcm9sbFByb3BlcnR5fS0ke2VkZ2V9YCk7XG4gICAgICAgIHJldHVybiBwYXJzZUludCh2YWx1ZSwgMTApIHx8IDA7XG4gICAgfTtcblxuICAgIHJldHVybiBbXG4gICAgICAgIHRvcCAtIHNjcm9sbE1hcmdpblZhbHVlKFwidG9wXCIpLFxuICAgICAgICByaWdodCArIHNjcm9sbE1hcmdpblZhbHVlKFwicmlnaHRcIiksXG4gICAgICAgIGJvdHRvbSArIHNjcm9sbE1hcmdpblZhbHVlKFwiYm90dG9tXCIpLFxuICAgICAgICBsZWZ0IC0gc2Nyb2xsTWFyZ2luVmFsdWUoXCJsZWZ0XCIpLFxuICAgIF07XG59O1xuXG5jb25zdCBjYWxjQWxpZ25FZGdlID0gKGFsaWduOiBTY3JvbGxBbGlnbm1lbnQsIHN0YXJ0OiBudW1iZXIsIGVuZDogbnVtYmVyKTogbnVtYmVyID0+IHtcbiAgICBzd2l0Y2ggKGFsaWduKSB7XG4gICAgICAgIGNhc2UgU2Nyb2xsQWxpZ25tZW50LkNlbnRlckFsd2F5czpcbiAgICAgICAgICAgIHJldHVybiAoc3RhcnQgKyBlbmQpIC8gMjtcblxuICAgICAgICBjYXNlIFNjcm9sbEFsaWdubWVudC5SaWdodE9yQm90dG9tOlxuICAgICAgICAgICAgcmV0dXJuIGVuZDtcblxuICAgICAgICBjYXNlIFNjcm9sbEFsaWdubWVudC5MZWZ0T3JUb3A6XG4gICAgICAgIGNhc2UgU2Nyb2xsQWxpZ25tZW50LlRvRWRnZUlmTmVlZGVkOlxuICAgICAgICAgICAgcmV0dXJuIHN0YXJ0O1xuICAgIH1cbn07XG5cbmNvbnN0IGdldEZyYW1lVmlld3BvcnQgPSAoZnJhbWU6IEVsZW1lbnQsIGZyYW1lUmVjdDogUmVhZG9ubHk8RE9NUmVjdD4pID0+IHtcbiAgICBjb25zdCB2aXN1YWxWaWV3cG9ydCA9IGZyYW1lLm93bmVyRG9jdW1lbnQuZGVmYXVsdFZpZXc/LnZpc3VhbFZpZXdwb3J0O1xuICAgIGNvbnN0IFt4LCB5LCB3aWR0aCwgaGVpZ2h0XSA9XG4gICAgICAgIGZyYW1lID09PSBzY3JvbGxpbmdFbGVtZW50KGZyYW1lKVxuICAgICAgICAgICAgPyBbMCwgMCwgdmlzdWFsVmlld3BvcnQ/LndpZHRoID8/IGZyYW1lLmNsaWVudFdpZHRoLCB2aXN1YWxWaWV3cG9ydD8uaGVpZ2h0ID8/IGZyYW1lLmNsaWVudEhlaWdodF1cbiAgICAgICAgICAgIDogW2ZyYW1lUmVjdC5sZWZ0LCBmcmFtZVJlY3QudG9wLCBmcmFtZS5jbGllbnRXaWR0aCwgZnJhbWUuY2xpZW50SGVpZ2h0XTtcblxuICAgIGNvbnN0IGxlZnQgPSB4ICsgZnJhbWUuY2xpZW50TGVmdDtcbiAgICBjb25zdCB0b3AgPSB5ICsgZnJhbWUuY2xpZW50VG9wO1xuICAgIGNvbnN0IHJpZ2h0ID0gbGVmdCArIHdpZHRoO1xuICAgIGNvbnN0IGJvdHRvbSA9IHRvcCArIGhlaWdodDtcblxuICAgIHJldHVybiBbdG9wLCByaWdodCwgYm90dG9tLCBsZWZ0XSBhcyBjb25zdDtcbn07XG5cbmNvbnN0IGNvbXB1dGVTY3JvbGxJbnRvVmlldyA9IChlbGVtZW50OiBFbGVtZW50LCBvcHRpb25zOiBTY3JvbGxJbnRvVmlld09wdGlvbnMpOiBbRWxlbWVudCwgU2Nyb2xsVG9PcHRpb25zXVtdID0+IHtcbiAgICAvLyBDb2xsZWN0IGFsbCB0aGUgc2Nyb2xsaW5nIGJveGVzLCBhcyBkZWZpbmVkIGluIHRoZSBzcGVjOiBodHRwczovL2RyYWZ0cy5jc3N3Zy5vcmcvY3Nzb20tdmlldy8jc2Nyb2xsaW5nLWJveFxuICAgIGNvbnN0IGFjdGlvbnM6IFtFbGVtZW50LCBTY3JvbGxUb09wdGlvbnNdW10gPSBbXTtcblxuICAgIGxldCBvd25lckRvY3VtZW50ID0gZWxlbWVudC5vd25lckRvY3VtZW50O1xuICAgIGxldCBvd25lcldpbmRvdyA9IG93bmVyRG9jdW1lbnQuZGVmYXVsdFZpZXc7XG5cbiAgICBpZiAoIW93bmVyV2luZG93KSB7XG4gICAgICAgIHJldHVybiBhY3Rpb25zO1xuICAgIH1cblxuICAgIGNvbnN0IGNvbXB1dGVkU3R5bGUgPSB3aW5kb3cuZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KTtcbiAgICBjb25zdCBpc0xUUiA9IGNvbXB1dGVkU3R5bGUuZGlyZWN0aW9uICE9PSBcInJ0bFwiO1xuXG4gICAgY29uc3Qgd3JpdGluZ01vZGUgPSBub3JtYWxpemVXcml0aW5nTW9kZShcbiAgICAgICAgY29tcHV0ZWRTdHlsZS53cml0aW5nTW9kZSB8fFxuICAgICAgICAgICAgY29tcHV0ZWRTdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwiLXdlYmtpdC13cml0aW5nLW1vZGVcIikgfHxcbiAgICAgICAgICAgIGNvbXB1dGVkU3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShcIi1tcy13cml0aW5nLW1vZGVcIiksXG4gICAgKTtcblxuICAgIGNvbnN0IFthbGlnbkgsIGFsaWduVl0gPSB0b1BoeXNpY2FsQWxpZ25tZW50KG9wdGlvbnMsIHdyaXRpbmdNb2RlLCBpc0xUUik7XG5cbiAgICBsZXQgW3RvcCwgcmlnaHQsIGJvdHRvbSwgbGVmdF0gPSBnZXRFbGVtZW50U2Nyb2xsU25hcEFyZWEoZWxlbWVudCwgZWxlbWVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKSwgY29tcHV0ZWRTdHlsZSk7XG5cbiAgICBmb3IgKGxldCBmcmFtZSA9IHBhcmVudEVsZW1lbnQoZWxlbWVudCk7IGZyYW1lICE9PSBudWxsOyBmcmFtZSA9IHBhcmVudEVsZW1lbnQoZnJhbWUpKSB7XG4gICAgICAgIGlmIChvd25lckRvY3VtZW50ICE9PSBmcmFtZS5vd25lckRvY3VtZW50KSB7XG4gICAgICAgICAgICBvd25lckRvY3VtZW50ID0gZnJhbWUub3duZXJEb2N1bWVudDtcbiAgICAgICAgICAgIG93bmVyV2luZG93ID0gb3duZXJEb2N1bWVudC5kZWZhdWx0VmlldztcbiAgICAgICAgICAgIGlmICghb3duZXJXaW5kb3cpIHtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgeyBsZWZ0OiBkWCwgdG9wOiBkWSB9ID0gZnJhbWUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgICAgICB0b3AgKz0gZFk7XG4gICAgICAgICAgICByaWdodCArPSBkWDtcbiAgICAgICAgICAgIGJvdHRvbSArPSBkWTtcbiAgICAgICAgICAgIGxlZnQgKz0gZFg7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmcmFtZVN0eWxlID0gb3duZXJXaW5kb3cuZ2V0Q29tcHV0ZWRTdHlsZShmcmFtZSk7XG5cbiAgICAgICAgaWYgKGZyYW1lU3R5bGUucG9zaXRpb24gPT09IFwiZml4ZWRcIikge1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWlzU2Nyb2xsYWJsZShmcmFtZSwgZnJhbWVTdHlsZSkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZnJhbWVSZWN0ID0gZnJhbWUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG5cbiAgICAgICAgY29uc3QgW2ZyYW1lVG9wLCBmcmFtZVJpZ2h0LCBmcmFtZUJvdHRvbSwgZnJhbWVMZWZ0XSA9IGdldEZyYW1lVmlld3BvcnQoZnJhbWUsIGZyYW1lUmVjdCk7XG5cbiAgICAgICAgY29uc3QgZUFsaWduSCA9IG1hcE5lYXJlc3QoYWxpZ25ILCBmcmFtZUxlZnQsIGZyYW1lUmlnaHQsIGZyYW1lLmNsaWVudFdpZHRoLCBsZWZ0LCByaWdodCwgcmlnaHQgLSBsZWZ0KTtcbiAgICAgICAgY29uc3QgZUFsaWduViA9IG1hcE5lYXJlc3QoYWxpZ25WLCBmcmFtZVRvcCwgZnJhbWVCb3R0b20sIGZyYW1lLmNsaWVudEhlaWdodCwgdG9wLCBib3R0b20sIGJvdHRvbSAtIHRvcCk7XG5cbiAgICAgICAgY29uc3QgZGlmZlggPVxuICAgICAgICAgICAgZUFsaWduSCA9PT0gbnVsbCA/IDAgOiBjYWxjQWxpZ25FZGdlKGVBbGlnbkgsIGxlZnQsIHJpZ2h0KSAtIGNhbGNBbGlnbkVkZ2UoZUFsaWduSCwgZnJhbWVMZWZ0LCBmcmFtZVJpZ2h0KTtcbiAgICAgICAgY29uc3QgZGlmZlkgPVxuICAgICAgICAgICAgZUFsaWduViA9PT0gbnVsbCA/IDAgOiBjYWxjQWxpZ25FZGdlKGVBbGlnblYsIHRvcCwgYm90dG9tKSAtIGNhbGNBbGlnbkVkZ2UoZUFsaWduViwgZnJhbWVUb3AsIGZyYW1lQm90dG9tKTtcblxuICAgICAgICBjb25zdCBtb3ZlWCA9IGlzWFJldmVyc2VkKGZyYW1lU3R5bGUpXG4gICAgICAgICAgICA/IGNsYW1wKGRpZmZYLCAtZnJhbWUuc2Nyb2xsV2lkdGggKyBmcmFtZS5jbGllbnRXaWR0aCAtIGZyYW1lLnNjcm9sbExlZnQsIC1mcmFtZS5zY3JvbGxMZWZ0KVxuICAgICAgICAgICAgOiBjbGFtcChkaWZmWCwgLWZyYW1lLnNjcm9sbExlZnQsIGZyYW1lLnNjcm9sbFdpZHRoIC0gZnJhbWUuY2xpZW50V2lkdGggLSBmcmFtZS5zY3JvbGxMZWZ0KTtcbiAgICAgICAgY29uc3QgbW92ZVkgPSBjbGFtcChkaWZmWSwgLWZyYW1lLnNjcm9sbFRvcCwgZnJhbWUuc2Nyb2xsSGVpZ2h0IC0gZnJhbWUuY2xpZW50SGVpZ2h0IC0gZnJhbWUuc2Nyb2xsVG9wKTtcblxuICAgICAgICBhY3Rpb25zLnB1c2goW1xuICAgICAgICAgICAgZnJhbWUsXG4gICAgICAgICAgICB7IGxlZnQ6IGZyYW1lLnNjcm9sbExlZnQgKyBtb3ZlWCwgdG9wOiBmcmFtZS5zY3JvbGxUb3AgKyBtb3ZlWSwgYmVoYXZpb3I6IG9wdGlvbnMuYmVoYXZpb3IgfSxcbiAgICAgICAgXSk7XG5cbiAgICAgICAgdG9wID0gTWF0aC5tYXgodG9wIC0gbW92ZVksIGZyYW1lVG9wKTtcbiAgICAgICAgcmlnaHQgPSBNYXRoLm1pbihyaWdodCAtIG1vdmVYLCBmcmFtZVJpZ2h0KTtcbiAgICAgICAgYm90dG9tID0gTWF0aC5taW4oYm90dG9tIC0gbW92ZVksIGZyYW1lQm90dG9tKTtcbiAgICAgICAgbGVmdCA9IE1hdGgubWF4KGxlZnQgLSBtb3ZlWCwgZnJhbWVMZWZ0KTtcbiAgICB9XG5cbiAgICByZXR1cm4gYWN0aW9ucztcbn07XG5cbmV4cG9ydCBjb25zdCBzY3JvbGxJbnRvVmlldyA9IChcbiAgICBlbGVtZW50OiBFbGVtZW50LFxuICAgIHNjcm9sbEludG9WaWV3T3B0aW9ucz86IFNjcm9sbEludG9WaWV3T3B0aW9ucyxcbiAgICBjb25maWc/OiBJU2Nyb2xsQ29uZmlnLFxuKTogdm9pZCA9PiB7XG4gICAgY29uc3Qgb3B0aW9ucyA9IHNjcm9sbEludG9WaWV3T3B0aW9ucyB8fCB7fTtcblxuICAgIGlmICghY2hlY2tCZWhhdmlvcihvcHRpb25zLmJlaGF2aW9yKSkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGZhaWxlZEV4ZWN1dGVJbnZhbGlkRW51bVZhbHVlKFwic2Nyb2xsSW50b1ZpZXdcIiwgXCJFbGVtZW50XCIsIG9wdGlvbnMuYmVoYXZpb3IpKTtcbiAgICB9XG5cbiAgICBjb25zdCBhY3Rpb25zID0gY29tcHV0ZVNjcm9sbEludG9WaWV3KGVsZW1lbnQsIG9wdGlvbnMpO1xuXG4gICAgYWN0aW9ucy5mb3JFYWNoKChbZnJhbWUsIHNjcm9sbFRvT3B0aW9uc10pID0+IHtcbiAgICAgICAgZWxlbWVudFNjcm9sbChmcmFtZSwgc2Nyb2xsVG9PcHRpb25zLCBjb25maWcpO1xuICAgIH0pO1xufTtcblxuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGxJbnRvVmlldyA9IHNjcm9sbEludG9WaWV3O1xuIiwiaW1wb3J0IHsgYmFja3VwTWV0aG9kLCBpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkLCBtYXJrUG9seWZpbGwsIG1vZGlmeVByb3RvdHlwZXMgfSBmcm9tIFwiLi9jb21tb24uanNcIjtcbmltcG9ydCB0eXBlIHsgSVNjcm9sbENvbmZpZyB9IGZyb20gXCIuL3Njcm9sbC1zdGVwXCI7XG5pbXBvcnQgeyBzY3JvbGwsIHNjcm9sbEJ5LCBzY3JvbGxUbyB9IGZyb20gXCIuL3Njcm9sbC5qc1wiO1xuXG50eXBlIFNjcm9sbE5hbWUgPSBcInNjcm9sbFwiIHwgXCJzY3JvbGxUb1wiIHwgXCJzY3JvbGxCeVwiO1xuXG50eXBlIFBhdGNoID0gPFQgZXh0ZW5kcyBTY3JvbGxOYW1lPihwcm9wOiBULCBmdW5jOiAoRWxlbWVudCB8IHR5cGVvZiB3aW5kb3cpW1RdKSA9PiB2b2lkO1xuXG5jb25zdCBjcmVhdGVQb2x5ZmlsbCA9XG4gICAgKHNjcm9sbE5hbWU6IFNjcm9sbE5hbWUsIHBhdGNoOiBQYXRjaCkgPT5cbiAgICAoY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQgPT4ge1xuICAgICAgICBpZiAoaXNTY3JvbGxCZWhhdmlvclN1cHBvcnRlZCgpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBzY3JvbGxNZXRob2QgPSB7XG4gICAgICAgICAgICBzY3JvbGwsXG4gICAgICAgICAgICBzY3JvbGxUbyxcbiAgICAgICAgICAgIHNjcm9sbEJ5LFxuICAgICAgICB9W3Njcm9sbE5hbWVdO1xuXG4gICAgICAgIHBhdGNoKHNjcm9sbE5hbWUsIGZ1bmN0aW9uICh0aGlzOiBFbGVtZW50IHwgdHlwZW9mIHdpbmRvdyk6IHZvaWQge1xuICAgICAgICAgICAgY29uc3QgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgICAgICAgIGlmIChhcmd1bWVudHMubGVuZ3RoID09PSAxKSB7XG4gICAgICAgICAgICAgICAgc2Nyb2xsTWV0aG9kKHRoaXMsIGFyZ3NbMF0gYXMgU2Nyb2xsVG9PcHRpb25zLCBjb25maWcpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgbGVmdCA9IGFyZ3NbMF0gYXMgbnVtYmVyO1xuICAgICAgICAgICAgY29uc3QgdG9wID0gYXJnc1sxXSBhcyBudW1iZXI7XG4gICAgICAgICAgICBzY3JvbGxNZXRob2QodGhpcywgeyBsZWZ0LCB0b3AgfSk7XG4gICAgICAgIH0pO1xuICAgIH07XG5cbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsUG9seWZpbGwgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlUG9seWZpbGwoXCJzY3JvbGxcIiwgbW9kaWZ5UHJvdG90eXBlcyk7XG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbFRvUG9seWZpbGwgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlUG9seWZpbGwoXCJzY3JvbGxUb1wiLCBtb2RpZnlQcm90b3R5cGVzKTtcbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsQnlQb2x5ZmlsbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVQb2x5ZmlsbChcInNjcm9sbEJ5XCIsIG1vZGlmeVByb3RvdHlwZXMpO1xuXG5leHBvcnQgY29uc3QgbW9kaWZ5V2luZG93ID0gPFQgZXh0ZW5kcyBcInNjcm9sbFwiIHwgXCJzY3JvbGxUb1wiIHwgXCJzY3JvbGxCeVwiPihwcm9wOiBULCBmdW5jOiB0eXBlb2Ygd2luZG93W1RdKTogdm9pZCA9PiB7XG4gICAgbWFya1BvbHlmaWxsKGZ1bmMpO1xuICAgIGJhY2t1cE1ldGhvZCh3aW5kb3csIHByb3ApO1xuICAgIHdpbmRvd1twcm9wXSA9IGZ1bmM7XG59O1xuXG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsUG9seWZpbGwgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlUG9seWZpbGwoXCJzY3JvbGxcIiwgbW9kaWZ5V2luZG93KTtcbmV4cG9ydCBjb25zdCB3aW5kb3dTY3JvbGxUb1BvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsVG9cIiwgbW9kaWZ5V2luZG93KTtcbmV4cG9ydCBjb25zdCB3aW5kb3dTY3JvbGxCeVBvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsQnlcIiwgbW9kaWZ5V2luZG93KTtcbiIsImltcG9ydCB7IGJhY2t1cE1ldGhvZCwgaXNPYmplY3QsIGlzU2Nyb2xsQmVoYXZpb3JTdXBwb3J0ZWQsIG1vZGlmeVByb3RvdHlwZXMgfSBmcm9tIFwiLi9jb21tb24uanNcIjtcbmltcG9ydCB0eXBlIHsgSVNjcm9sbENvbmZpZyB9IGZyb20gXCIuL3Njcm9sbC1zdGVwXCI7XG5pbXBvcnQgeyBlbGVtZW50U2Nyb2xsSW50b1ZpZXcgfSBmcm9tIFwiLi9zY3JvbGxJbnRvVmlldy5qc1wiO1xuXG5mdW5jdGlvbiBlbGVtZW50U2Nyb2xsSW50b1ZpZXdCb29sZWFuKHRoaXM6IEVsZW1lbnQsIGFsaWduVG9Ub3A/OiB1bmtub3duKSB7XG4gICAgZWxlbWVudFNjcm9sbEludG9WaWV3KHRoaXMsIHtcbiAgICAgICAgYmxvY2s6IGFsaWduVG9Ub3AgPz8gdHJ1ZSA/IFwic3RhcnRcIiA6IFwiZW5kXCIsXG4gICAgICAgIGlubGluZTogXCJuZWFyZXN0XCIsXG4gICAgfSk7XG59XG5cbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsSW50b1ZpZXdQb2x5ZmlsbCA9IChjb25maWc/OiBJU2Nyb2xsQ29uZmlnKTogdm9pZCA9PiB7XG4gICAgaWYgKGlzU2Nyb2xsQmVoYXZpb3JTdXBwb3J0ZWQoKSkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgb3JpZ2luYWxGdW5jID0gYmFja3VwTWV0aG9kKHdpbmRvdy5IVE1MRWxlbWVudC5wcm90b3R5cGUsIFwic2Nyb2xsSW50b1ZpZXdcIiwgZWxlbWVudFNjcm9sbEludG9WaWV3Qm9vbGVhbik7XG5cbiAgICBtb2RpZnlQcm90b3R5cGVzKFwic2Nyb2xsSW50b1ZpZXdcIiwgZnVuY3Rpb24gc2Nyb2xsSW50b1ZpZXcodGhpczogRWxlbWVudCk6IHZvaWQge1xuICAgICAgICBjb25zdCBhcmdzID0gYXJndW1lbnRzO1xuICAgICAgICBjb25zdCBvcHRpb25zID0gYXJnc1swXSBhcyB1bmtub3duO1xuXG4gICAgICAgIGlmIChhcmdzLmxlbmd0aCA9PT0gMSAmJiBpc09iamVjdChvcHRpb25zKSkge1xuICAgICAgICAgICAgZWxlbWVudFNjcm9sbEludG9WaWV3KHRoaXMsIG9wdGlvbnMgYXMgU2Nyb2xsSW50b1ZpZXdPcHRpb25zLCBjb25maWcpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgb3JpZ2luYWxGdW5jLmFwcGx5KHRoaXMsIGFyZ3MgYXMgbmV2ZXIpO1xuICAgIH0pO1xufTtcbiIsImltcG9ydCB7IGlzU2Nyb2xsQmVoYXZpb3JTdXBwb3J0ZWQgfSBmcm9tIFwiLi9jb21tb24uanNcIjtcbmltcG9ydCB0eXBlIHsgSVNjcm9sbENvbmZpZyB9IGZyb20gXCIuL3Njcm9sbC1zdGVwLmpzXCI7XG5pbXBvcnQge1xuICAgIGVsZW1lbnRTY3JvbGxCeVBvbHlmaWxsLFxuICAgIGVsZW1lbnRTY3JvbGxQb2x5ZmlsbCxcbiAgICBlbGVtZW50U2Nyb2xsVG9Qb2x5ZmlsbCxcbiAgICB3aW5kb3dTY3JvbGxCeVBvbHlmaWxsLFxuICAgIHdpbmRvd1Njcm9sbFBvbHlmaWxsLFxuICAgIHdpbmRvd1Njcm9sbFRvUG9seWZpbGwsXG59IGZyb20gXCIuL3Njcm9sbC5wb2x5ZmlsbC5qc1wiO1xuaW1wb3J0IHsgZWxlbWVudFNjcm9sbEludG9WaWV3UG9seWZpbGwgfSBmcm9tIFwiLi9zY3JvbGxJbnRvVmlldy5wb2x5ZmlsbC5qc1wiO1xuXG5leHBvcnQgKiBmcm9tIFwiLi9zY3JvbGwucG9seWZpbGwuanNcIjtcbmV4cG9ydCAqIGZyb20gXCIuL3Njcm9sbEludG9WaWV3LnBvbHlmaWxsLmpzXCI7XG5cbmV4cG9ydCBjb25zdCBwb2x5ZmlsbCA9IChjb25maWc/OiBJU2Nyb2xsQ29uZmlnKTogdm9pZCA9PiB7XG4gICAgaWYgKGlzU2Nyb2xsQmVoYXZpb3JTdXBwb3J0ZWQoKSkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgZWxlbWVudFNjcm9sbFBvbHlmaWxsKGNvbmZpZyk7XG4gICAgZWxlbWVudFNjcm9sbFRvUG9seWZpbGwoY29uZmlnKTtcbiAgICBlbGVtZW50U2Nyb2xsQnlQb2x5ZmlsbChjb25maWcpO1xuICAgIGVsZW1lbnRTY3JvbGxJbnRvVmlld1BvbHlmaWxsKGNvbmZpZyk7XG5cbiAgICB3aW5kb3dTY3JvbGxQb2x5ZmlsbChjb25maWcpO1xuICAgIHdpbmRvd1Njcm9sbFRvUG9seWZpbGwoY29uZmlnKTtcbiAgICB3aW5kb3dTY3JvbGxCeVBvbHlmaWxsKGNvbmZpZyk7XG59O1xuIiwiLypcbiAgICAgXyBfICAgICAgXyAgICAgICBfXG4gX19ffCAoXykgX19ffCB8IF9fICAoXylfX19cbi8gX198IHwgfC8gX198IHwvIC8gIHwgLyBfX3xcblxcX18gXFwgfCB8IChfX3wgICA8IF8gfCBcXF9fIFxcXG58X19fL198X3xcXF9fX3xffFxcXyhfKS8gfF9fXy9cbiAgICAgICAgICAgICAgICAgICB8X18vXG5cbiBWZXJzaW9uOiAxLjguMVxuICBBdXRob3I6IEtlbiBXaGVlbGVyXG4gV2Vic2l0ZTogaHR0cDovL2tlbndoZWVsZXIuZ2l0aHViLmlvXG4gICAgRG9jczogaHR0cDovL2tlbndoZWVsZXIuZ2l0aHViLmlvL3NsaWNrXG4gICAgUmVwbzogaHR0cDovL2dpdGh1Yi5jb20va2Vud2hlZWxlci9zbGlja1xuICBJc3N1ZXM6IGh0dHA6Ly9naXRodWIuY29tL2tlbndoZWVsZXIvc2xpY2svaXNzdWVzXG5cbiAqL1xuLyogZ2xvYmFsIHdpbmRvdywgZG9jdW1lbnQsIGRlZmluZSwgalF1ZXJ5LCBzZXRJbnRlcnZhbCwgY2xlYXJJbnRlcnZhbCAqL1xuOyhmdW5jdGlvbihmYWN0b3J5KSB7XG4gICAgJ3VzZSBzdHJpY3QnO1xuICAgIGlmICh0eXBlb2YgZGVmaW5lID09PSAnZnVuY3Rpb24nICYmIGRlZmluZS5hbWQpIHtcbiAgICAgICAgZGVmaW5lKFsnanF1ZXJ5J10sIGZhY3RvcnkpO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIGV4cG9ydHMgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIG1vZHVsZS5leHBvcnRzID0gZmFjdG9yeShyZXF1aXJlKCdqcXVlcnknKSk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgZmFjdG9yeShqUXVlcnkpO1xuICAgIH1cblxufShmdW5jdGlvbigkKSB7XG4gICAgJ3VzZSBzdHJpY3QnO1xuICAgIHZhciBTbGljayA9IHdpbmRvdy5TbGljayB8fCB7fTtcblxuICAgIFNsaWNrID0gKGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBpbnN0YW5jZVVpZCA9IDA7XG5cbiAgICAgICAgZnVuY3Rpb24gU2xpY2soZWxlbWVudCwgc2V0dGluZ3MpIHtcblxuICAgICAgICAgICAgdmFyIF8gPSB0aGlzLCBkYXRhU2V0dGluZ3M7XG5cbiAgICAgICAgICAgIF8uZGVmYXVsdHMgPSB7XG4gICAgICAgICAgICAgICAgYWNjZXNzaWJpbGl0eTogdHJ1ZSxcbiAgICAgICAgICAgICAgICBhZGFwdGl2ZUhlaWdodDogZmFsc2UsXG4gICAgICAgICAgICAgICAgYXBwZW5kQXJyb3dzOiAkKGVsZW1lbnQpLFxuICAgICAgICAgICAgICAgIGFwcGVuZERvdHM6ICQoZWxlbWVudCksXG4gICAgICAgICAgICAgICAgYXJyb3dzOiB0cnVlLFxuICAgICAgICAgICAgICAgIGFzTmF2Rm9yOiBudWxsLFxuICAgICAgICAgICAgICAgIHByZXZBcnJvdzogJzxidXR0b24gY2xhc3M9XCJzbGljay1wcmV2XCIgYXJpYS1sYWJlbD1cIlByZXZpb3VzXCIgdHlwZT1cImJ1dHRvblwiPlByZXZpb3VzPC9idXR0b24+JyxcbiAgICAgICAgICAgICAgICBuZXh0QXJyb3c6ICc8YnV0dG9uIGNsYXNzPVwic2xpY2stbmV4dFwiIGFyaWEtbGFiZWw9XCJOZXh0XCIgdHlwZT1cImJ1dHRvblwiPk5leHQ8L2J1dHRvbj4nLFxuICAgICAgICAgICAgICAgIGF1dG9wbGF5OiBmYWxzZSxcbiAgICAgICAgICAgICAgICBhdXRvcGxheVNwZWVkOiAzMDAwLFxuICAgICAgICAgICAgICAgIGNlbnRlck1vZGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGNlbnRlclBhZGRpbmc6ICc1MHB4JyxcbiAgICAgICAgICAgICAgICBjc3NFYXNlOiAnZWFzZScsXG4gICAgICAgICAgICAgICAgY3VzdG9tUGFnaW5nOiBmdW5jdGlvbihzbGlkZXIsIGkpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuICQoJzxidXR0b24gdHlwZT1cImJ1dHRvblwiIC8+JykudGV4dChpICsgMSk7XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBkb3RzOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBkb3RzQ2xhc3M6ICdzbGljay1kb3RzJyxcbiAgICAgICAgICAgICAgICBkcmFnZ2FibGU6IHRydWUsXG4gICAgICAgICAgICAgICAgZWFzaW5nOiAnbGluZWFyJyxcbiAgICAgICAgICAgICAgICBlZGdlRnJpY3Rpb246IDAuMzUsXG4gICAgICAgICAgICAgICAgZmFkZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgZm9jdXNPblNlbGVjdDogZmFsc2UsXG4gICAgICAgICAgICAgICAgZm9jdXNPbkNoYW5nZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgaW5maW5pdGU6IHRydWUsXG4gICAgICAgICAgICAgICAgaW5pdGlhbFNsaWRlOiAwLFxuICAgICAgICAgICAgICAgIGxhenlMb2FkOiAnb25kZW1hbmQnLFxuICAgICAgICAgICAgICAgIG1vYmlsZUZpcnN0OiBmYWxzZSxcbiAgICAgICAgICAgICAgICBwYXVzZU9uSG92ZXI6IHRydWUsXG4gICAgICAgICAgICAgICAgcGF1c2VPbkZvY3VzOiB0cnVlLFxuICAgICAgICAgICAgICAgIHBhdXNlT25Eb3RzSG92ZXI6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHJlc3BvbmRUbzogJ3dpbmRvdycsXG4gICAgICAgICAgICAgICAgcmVzcG9uc2l2ZTogbnVsbCxcbiAgICAgICAgICAgICAgICByb3dzOiAxLFxuICAgICAgICAgICAgICAgIHJ0bDogZmFsc2UsXG4gICAgICAgICAgICAgICAgc2xpZGU6ICcnLFxuICAgICAgICAgICAgICAgIHNsaWRlc1BlclJvdzogMSxcbiAgICAgICAgICAgICAgICBzbGlkZXNUb1Nob3c6IDEsXG4gICAgICAgICAgICAgICAgc2xpZGVzVG9TY3JvbGw6IDEsXG4gICAgICAgICAgICAgICAgc3BlZWQ6IDUwMCxcbiAgICAgICAgICAgICAgICBzd2lwZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICBzd2lwZVRvU2xpZGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHRvdWNoTW92ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB0b3VjaFRocmVzaG9sZDogNSxcbiAgICAgICAgICAgICAgICB1c2VDU1M6IHRydWUsXG4gICAgICAgICAgICAgICAgdXNlVHJhbnNmb3JtOiB0cnVlLFxuICAgICAgICAgICAgICAgIHZhcmlhYmxlV2lkdGg6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHZlcnRpY2FsOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbFN3aXBpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHdhaXRGb3JBbmltYXRlOiB0cnVlLFxuICAgICAgICAgICAgICAgIHpJbmRleDogMTAwMFxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgXy5pbml0aWFscyA9IHtcbiAgICAgICAgICAgICAgICBhbmltYXRpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGRyYWdnaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBhdXRvUGxheVRpbWVyOiBudWxsLFxuICAgICAgICAgICAgICAgIGN1cnJlbnREaXJlY3Rpb246IDAsXG4gICAgICAgICAgICAgICAgY3VycmVudExlZnQ6IG51bGwsXG4gICAgICAgICAgICAgICAgY3VycmVudFNsaWRlOiAwLFxuICAgICAgICAgICAgICAgIGRpcmVjdGlvbjogMSxcbiAgICAgICAgICAgICAgICAkZG90czogbnVsbCxcbiAgICAgICAgICAgICAgICBsaXN0V2lkdGg6IG51bGwsXG4gICAgICAgICAgICAgICAgbGlzdEhlaWdodDogbnVsbCxcbiAgICAgICAgICAgICAgICBsb2FkSW5kZXg6IDAsXG4gICAgICAgICAgICAgICAgJG5leHRBcnJvdzogbnVsbCxcbiAgICAgICAgICAgICAgICAkcHJldkFycm93OiBudWxsLFxuICAgICAgICAgICAgICAgIHNjcm9sbGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgc2xpZGVDb3VudDogbnVsbCxcbiAgICAgICAgICAgICAgICBzbGlkZVdpZHRoOiBudWxsLFxuICAgICAgICAgICAgICAgICRzbGlkZVRyYWNrOiBudWxsLFxuICAgICAgICAgICAgICAgICRzbGlkZXM6IG51bGwsXG4gICAgICAgICAgICAgICAgc2xpZGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgc2xpZGVPZmZzZXQ6IDAsXG4gICAgICAgICAgICAgICAgc3dpcGVMZWZ0OiBudWxsLFxuICAgICAgICAgICAgICAgIHN3aXBpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgICRsaXN0OiBudWxsLFxuICAgICAgICAgICAgICAgIHRvdWNoT2JqZWN0OiB7fSxcbiAgICAgICAgICAgICAgICB0cmFuc2Zvcm1zRW5hYmxlZDogZmFsc2UsXG4gICAgICAgICAgICAgICAgdW5zbGlja2VkOiBmYWxzZVxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgJC5leHRlbmQoXywgXy5pbml0aWFscyk7XG5cbiAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9IG51bGw7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gbnVsbDtcbiAgICAgICAgICAgIF8uYW5pbVByb3AgPSBudWxsO1xuICAgICAgICAgICAgXy5icmVha3BvaW50cyA9IFtdO1xuICAgICAgICAgICAgXy5icmVha3BvaW50U2V0dGluZ3MgPSBbXTtcbiAgICAgICAgICAgIF8uY3NzVHJhbnNpdGlvbnMgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uZm9jdXNzZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uaGlkZGVuID0gJ2hpZGRlbic7XG4gICAgICAgICAgICBfLnBhdXNlZCA9IHRydWU7XG4gICAgICAgICAgICBfLnBvc2l0aW9uUHJvcCA9IG51bGw7XG4gICAgICAgICAgICBfLnJlc3BvbmRUbyA9IG51bGw7XG4gICAgICAgICAgICBfLnJvd0NvdW50ID0gMTtcbiAgICAgICAgICAgIF8uc2hvdWxkQ2xpY2sgPSB0cnVlO1xuICAgICAgICAgICAgXy4kc2xpZGVyID0gJChlbGVtZW50KTtcbiAgICAgICAgICAgIF8uJHNsaWRlc0NhY2hlID0gbnVsbDtcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9IG51bGw7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gbnVsbDtcbiAgICAgICAgICAgIF8udmlzaWJpbGl0eUNoYW5nZSA9ICd2aXNpYmlsaXR5Y2hhbmdlJztcbiAgICAgICAgICAgIF8ud2luZG93V2lkdGggPSAwO1xuICAgICAgICAgICAgXy53aW5kb3dUaW1lciA9IG51bGw7XG5cbiAgICAgICAgICAgIGRhdGFTZXR0aW5ncyA9ICQoZWxlbWVudCkuZGF0YSgnc2xpY2snKSB8fCB7fTtcblxuICAgICAgICAgICAgXy5vcHRpb25zID0gJC5leHRlbmQoe30sIF8uZGVmYXVsdHMsIHNldHRpbmdzLCBkYXRhU2V0dGluZ3MpO1xuXG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG5cbiAgICAgICAgICAgIF8ub3JpZ2luYWxTZXR0aW5ncyA9IF8ub3B0aW9ucztcblxuICAgICAgICAgICAgaWYgKHR5cGVvZiBkb2N1bWVudC5tb3pIaWRkZW4gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgXy5oaWRkZW4gPSAnbW96SGlkZGVuJztcbiAgICAgICAgICAgICAgICBfLnZpc2liaWxpdHlDaGFuZ2UgPSAnbW96dmlzaWJpbGl0eWNoYW5nZSc7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHR5cGVvZiBkb2N1bWVudC53ZWJraXRIaWRkZW4gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgXy5oaWRkZW4gPSAnd2Via2l0SGlkZGVuJztcbiAgICAgICAgICAgICAgICBfLnZpc2liaWxpdHlDaGFuZ2UgPSAnd2Via2l0dmlzaWJpbGl0eWNoYW5nZSc7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uYXV0b1BsYXkgPSAkLnByb3h5KF8uYXV0b1BsYXksIF8pO1xuICAgICAgICAgICAgXy5hdXRvUGxheUNsZWFyID0gJC5wcm94eShfLmF1dG9QbGF5Q2xlYXIsIF8pO1xuICAgICAgICAgICAgXy5hdXRvUGxheUl0ZXJhdG9yID0gJC5wcm94eShfLmF1dG9QbGF5SXRlcmF0b3IsIF8pO1xuICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSA9ICQucHJveHkoXy5jaGFuZ2VTbGlkZSwgXyk7XG4gICAgICAgICAgICBfLmNsaWNrSGFuZGxlciA9ICQucHJveHkoXy5jbGlja0hhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5zZWxlY3RIYW5kbGVyID0gJC5wcm94eShfLnNlbGVjdEhhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5zZXRQb3NpdGlvbiA9ICQucHJveHkoXy5zZXRQb3NpdGlvbiwgXyk7XG4gICAgICAgICAgICBfLnN3aXBlSGFuZGxlciA9ICQucHJveHkoXy5zd2lwZUhhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5kcmFnSGFuZGxlciA9ICQucHJveHkoXy5kcmFnSGFuZGxlciwgXyk7XG4gICAgICAgICAgICBfLmtleUhhbmRsZXIgPSAkLnByb3h5KF8ua2V5SGFuZGxlciwgXyk7XG5cbiAgICAgICAgICAgIF8uaW5zdGFuY2VVaWQgPSBpbnN0YW5jZVVpZCsrO1xuXG4gICAgICAgICAgICAvLyBBIHNpbXBsZSB3YXkgdG8gY2hlY2sgZm9yIEhUTUwgc3RyaW5nc1xuICAgICAgICAgICAgLy8gU3RyaWN0IEhUTUwgcmVjb2duaXRpb24gKG11c3Qgc3RhcnQgd2l0aCA8KVxuICAgICAgICAgICAgLy8gRXh0cmFjdGVkIGZyb20galF1ZXJ5IHYxLjExIHNvdXJjZVxuICAgICAgICAgICAgXy5odG1sRXhwciA9IC9eKD86XFxzKig8W1xcd1xcV10rPilbXj5dKikkLztcblxuXG4gICAgICAgICAgICBfLnJlZ2lzdGVyQnJlYWtwb2ludHMoKTtcbiAgICAgICAgICAgIF8uaW5pdCh0cnVlKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIFNsaWNrO1xuXG4gICAgfSgpKTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hY3RpdmF0ZUFEQSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stYWN0aXZlJykuYXR0cih7XG4gICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAnZmFsc2UnXG4gICAgICAgIH0pLmZpbmQoJ2EsIGlucHV0LCBidXR0b24sIHNlbGVjdCcpLmF0dHIoe1xuICAgICAgICAgICAgJ3RhYmluZGV4JzogJzAnXG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hZGRTbGlkZSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0FkZCA9IGZ1bmN0aW9uKG1hcmt1cCwgaW5kZXgsIGFkZEJlZm9yZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAodHlwZW9mKGluZGV4KSA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgICAgICBhZGRCZWZvcmUgPSBpbmRleDtcbiAgICAgICAgICAgIGluZGV4ID0gbnVsbDtcbiAgICAgICAgfSBlbHNlIGlmIChpbmRleCA8IDAgfHwgKGluZGV4ID49IF8uc2xpZGVDb3VudCkpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgaWYgKHR5cGVvZihpbmRleCkgPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgICBpZiAoaW5kZXggPT09IDAgJiYgXy4kc2xpZGVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoYWRkQmVmb3JlKSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLmluc2VydEJlZm9yZShfLiRzbGlkZXMuZXEoaW5kZXgpKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLmluc2VydEFmdGVyKF8uJHNsaWRlcy5lcShpbmRleCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKGFkZEJlZm9yZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5wcmVwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlcyA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5hcHBlbmQoXy4kc2xpZGVzKTtcblxuICAgICAgICBfLiRzbGlkZXMuZWFjaChmdW5jdGlvbihpbmRleCwgZWxlbWVudCkge1xuICAgICAgICAgICAgJChlbGVtZW50KS5hdHRyKCdkYXRhLXNsaWNrLWluZGV4JywgaW5kZXgpO1xuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IF8uJHNsaWRlcztcblxuICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hbmltYXRlSGVpZ2h0ID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDEgJiYgXy5vcHRpb25zLmFkYXB0aXZlSGVpZ2h0ID09PSB0cnVlICYmIF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHZhciB0YXJnZXRIZWlnaHQgPSBfLiRzbGlkZXMuZXEoXy5jdXJyZW50U2xpZGUpLm91dGVySGVpZ2h0KHRydWUpO1xuICAgICAgICAgICAgXy4kbGlzdC5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICBoZWlnaHQ6IHRhcmdldEhlaWdodFxuICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkKTtcbiAgICAgICAgfVxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYW5pbWF0ZVNsaWRlID0gZnVuY3Rpb24odGFyZ2V0TGVmdCwgY2FsbGJhY2spIHtcblxuICAgICAgICB2YXIgYW5pbVByb3BzID0ge30sXG4gICAgICAgICAgICBfID0gdGhpcztcblxuICAgICAgICBfLmFuaW1hdGVIZWlnaHQoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gLXRhcmdldExlZnQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKF8udHJhbnNmb3Jtc0VuYWJsZWQgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IHRhcmdldExlZnRcbiAgICAgICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICAgICAgdG9wOiB0YXJnZXRMZWZ0XG4gICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50TGVmdCA9IC0oXy5jdXJyZW50TGVmdCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICQoe1xuICAgICAgICAgICAgICAgICAgICBhbmltU3RhcnQ6IF8uY3VycmVudExlZnRcbiAgICAgICAgICAgICAgICB9KS5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVN0YXJ0OiB0YXJnZXRMZWZ0XG4gICAgICAgICAgICAgICAgfSwge1xuICAgICAgICAgICAgICAgICAgICBkdXJhdGlvbjogXy5vcHRpb25zLnNwZWVkLFxuICAgICAgICAgICAgICAgICAgICBlYXNpbmc6IF8ub3B0aW9ucy5lYXNpbmcsXG4gICAgICAgICAgICAgICAgICAgIHN0ZXA6IGZ1bmN0aW9uKG5vdykge1xuICAgICAgICAgICAgICAgICAgICAgICAgbm93ID0gTWF0aC5jZWlsKG5vdyk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUoJyArXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vdyArICdweCwgMHB4KSc7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoYW5pbVByb3BzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYW5pbVByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZSgwcHgsJyArXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vdyArICdweCknO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKGFuaW1Qcm9wcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrLmNhbGwoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgXy5hcHBseVRyYW5zaXRpb24oKTtcbiAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gTWF0aC5jZWlsKHRhcmdldExlZnQpO1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZTNkKCcgKyB0YXJnZXRMZWZ0ICsgJ3B4LCAwcHgsIDBweCknO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUzZCgwcHgsJyArIHRhcmdldExlZnQgKyAncHgsIDBweCknO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhhbmltUHJvcHMpO1xuXG4gICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIF8uZGlzYWJsZVRyYW5zaXRpb24oKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2suY2FsbCgpO1xuICAgICAgICAgICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0TmF2VGFyZ2V0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYXNOYXZGb3IgPSBfLm9wdGlvbnMuYXNOYXZGb3I7XG5cbiAgICAgICAgaWYgKCBhc05hdkZvciAmJiBhc05hdkZvciAhPT0gbnVsbCApIHtcbiAgICAgICAgICAgIGFzTmF2Rm9yID0gJChhc05hdkZvcikubm90KF8uJHNsaWRlcik7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gYXNOYXZGb3I7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFzTmF2Rm9yID0gZnVuY3Rpb24oaW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBhc05hdkZvciA9IF8uZ2V0TmF2VGFyZ2V0KCk7XG5cbiAgICAgICAgaWYgKCBhc05hdkZvciAhPT0gbnVsbCAmJiB0eXBlb2YgYXNOYXZGb3IgPT09ICdvYmplY3QnICkge1xuICAgICAgICAgICAgYXNOYXZGb3IuZWFjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICB2YXIgdGFyZ2V0ID0gJCh0aGlzKS5zbGljaygnZ2V0U2xpY2snKTtcbiAgICAgICAgICAgICAgICBpZighdGFyZ2V0LnVuc2xpY2tlZCkge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXQuc2xpZGVIYW5kbGVyKGluZGV4LCB0cnVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hcHBseVRyYW5zaXRpb24gPSBmdW5jdGlvbihzbGlkZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRyYW5zaXRpb24gPSB7fTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB0cmFuc2l0aW9uW18udHJhbnNpdGlvblR5cGVdID0gXy50cmFuc2Zvcm1UeXBlICsgJyAnICsgXy5vcHRpb25zLnNwZWVkICsgJ21zICcgKyBfLm9wdGlvbnMuY3NzRWFzZTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRyYW5zaXRpb25bXy50cmFuc2l0aW9uVHlwZV0gPSAnb3BhY2l0eSAnICsgXy5vcHRpb25zLnNwZWVkICsgJ21zICcgKyBfLm9wdGlvbnMuY3NzRWFzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlKS5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXV0b1BsYXkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hdXRvUGxheUNsZWFyKCk7XG5cbiAgICAgICAgaWYgKCBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuICAgICAgICAgICAgXy5hdXRvUGxheVRpbWVyID0gc2V0SW50ZXJ2YWwoIF8uYXV0b1BsYXlJdGVyYXRvciwgXy5vcHRpb25zLmF1dG9wbGF5U3BlZWQgKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hdXRvUGxheUNsZWFyID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLmF1dG9QbGF5VGltZXIpIHtcbiAgICAgICAgICAgIGNsZWFySW50ZXJ2YWwoXy5hdXRvUGxheVRpbWVyKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hdXRvUGxheUl0ZXJhdG9yID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgc2xpZGVUbyA9IF8uY3VycmVudFNsaWRlICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuXG4gICAgICAgIGlmICggIV8ucGF1c2VkICYmICFfLmludGVycnVwdGVkICYmICFfLmZvY3Vzc2VkICkge1xuXG4gICAgICAgICAgICBpZiAoIF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UgKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoIF8uZGlyZWN0aW9uID09PSAxICYmICggXy5jdXJyZW50U2xpZGUgKyAxICkgPT09ICggXy5zbGlkZUNvdW50IC0gMSApKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uZGlyZWN0aW9uID0gMDtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBlbHNlIGlmICggXy5kaXJlY3Rpb24gPT09IDAgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgc2xpZGVUbyA9IF8uY3VycmVudFNsaWRlIC0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmICggXy5jdXJyZW50U2xpZGUgLSAxID09PSAwICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5kaXJlY3Rpb24gPSAxO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoIHNsaWRlVG8gKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmJ1aWxkQXJyb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICkge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cgPSAkKF8ub3B0aW9ucy5wcmV2QXJyb3cpLmFkZENsYXNzKCdzbGljay1hcnJvdycpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93ID0gJChfLm9wdGlvbnMubmV4dEFycm93KS5hZGRDbGFzcygnc2xpY2stYXJyb3cnKTtcblxuICAgICAgICAgICAgaWYoIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWhpZGRlbicpLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIHRhYmluZGV4Jyk7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZUNsYXNzKCdzbGljay1oaWRkZW4nKS5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiB0YWJpbmRleCcpO1xuXG4gICAgICAgICAgICAgICAgaWYgKF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMucHJldkFycm93KSkge1xuICAgICAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucHJlcGVuZFRvKF8ub3B0aW9ucy5hcHBlbmRBcnJvd3MpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLm5leHRBcnJvdykpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LmFwcGVuZFRvKF8ub3B0aW9ucy5hcHBlbmRBcnJvd3MpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgIT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kcHJldkFycm93XG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ3RydWUnKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cuYWRkKCBfLiRuZXh0QXJyb3cgKVxuXG4gICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2staGlkZGVuJylcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2FyaWEtZGlzYWJsZWQnOiAndHJ1ZScsXG4gICAgICAgICAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZERvdHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBpLCBkb3Q7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVyLmFkZENsYXNzKCdzbGljay1kb3R0ZWQnKTtcblxuICAgICAgICAgICAgZG90ID0gJCgnPHVsIC8+JykuYWRkQ2xhc3MoXy5vcHRpb25zLmRvdHNDbGFzcyk7XG5cbiAgICAgICAgICAgIGZvciAoaSA9IDA7IGkgPD0gXy5nZXREb3RDb3VudCgpOyBpICs9IDEpIHtcbiAgICAgICAgICAgICAgICBkb3QuYXBwZW5kKCQoJzxsaSAvPicpLmFwcGVuZChfLm9wdGlvbnMuY3VzdG9tUGFnaW5nLmNhbGwodGhpcywgXywgaSkpKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy4kZG90cyA9IGRvdC5hcHBlbmRUbyhfLm9wdGlvbnMuYXBwZW5kRG90cyk7XG5cbiAgICAgICAgICAgIF8uJGRvdHMuZmluZCgnbGknKS5maXJzdCgpLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmJ1aWxkT3V0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlcyA9XG4gICAgICAgICAgICBfLiRzbGlkZXJcbiAgICAgICAgICAgICAgICAuY2hpbGRyZW4oIF8ub3B0aW9ucy5zbGlkZSArICc6bm90KC5zbGljay1jbG9uZWQpJylcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgXy5zbGlkZUNvdW50ID0gXy4kc2xpZGVzLmxlbmd0aDtcblxuICAgICAgICBfLiRzbGlkZXMuZWFjaChmdW5jdGlvbihpbmRleCwgZWxlbWVudCkge1xuICAgICAgICAgICAgJChlbGVtZW50KVxuICAgICAgICAgICAgICAgIC5hdHRyKCdkYXRhLXNsaWNrLWluZGV4JywgaW5kZXgpXG4gICAgICAgICAgICAgICAgLmRhdGEoJ29yaWdpbmFsU3R5bGluZycsICQoZWxlbWVudCkuYXR0cignc3R5bGUnKSB8fCAnJyk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stc2xpZGVyJyk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjayA9IChfLnNsaWRlQ291bnQgPT09IDApID9cbiAgICAgICAgICAgICQoJzxkaXYgY2xhc3M9XCJzbGljay10cmFja1wiLz4nKS5hcHBlbmRUbyhfLiRzbGlkZXIpIDpcbiAgICAgICAgICAgIF8uJHNsaWRlcy53cmFwQWxsKCc8ZGl2IGNsYXNzPVwic2xpY2stdHJhY2tcIi8+JykucGFyZW50KCk7XG5cbiAgICAgICAgXy4kbGlzdCA9IF8uJHNsaWRlVHJhY2sud3JhcChcbiAgICAgICAgICAgICc8ZGl2IGNsYXNzPVwic2xpY2stbGlzdFwiLz4nKS5wYXJlbnQoKTtcbiAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoJ29wYWNpdHknLCAwKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgfHwgXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsID0gMTtcbiAgICAgICAgfVxuXG4gICAgICAgICQoJ2ltZ1tkYXRhLWxhenldJywgXy4kc2xpZGVyKS5ub3QoJ1tzcmNdJykuYWRkQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcblxuICAgICAgICBfLnNldHVwSW5maW5pdGUoKTtcblxuICAgICAgICBfLmJ1aWxkQXJyb3dzKCk7XG5cbiAgICAgICAgXy5idWlsZERvdHMoKTtcblxuICAgICAgICBfLnVwZGF0ZURvdHMoKTtcblxuXG4gICAgICAgIF8uc2V0U2xpZGVDbGFzc2VzKHR5cGVvZiBfLmN1cnJlbnRTbGlkZSA9PT0gJ251bWJlcicgPyBfLmN1cnJlbnRTbGlkZSA6IDApO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZHJhZ2dhYmxlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRsaXN0LmFkZENsYXNzKCdkcmFnZ2FibGUnKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZFJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGEsIGIsIGMsIG5ld1NsaWRlcywgbnVtT2ZTbGlkZXMsIG9yaWdpbmFsU2xpZGVzLHNsaWRlc1BlclNlY3Rpb247XG5cbiAgICAgICAgbmV3U2xpZGVzID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuICAgICAgICBvcmlnaW5hbFNsaWRlcyA9IF8uJHNsaWRlci5jaGlsZHJlbigpO1xuXG4gICAgICAgIGlmKF8ub3B0aW9ucy5yb3dzID4gMCkge1xuXG4gICAgICAgICAgICBzbGlkZXNQZXJTZWN0aW9uID0gXy5vcHRpb25zLnNsaWRlc1BlclJvdyAqIF8ub3B0aW9ucy5yb3dzO1xuICAgICAgICAgICAgbnVtT2ZTbGlkZXMgPSBNYXRoLmNlaWwoXG4gICAgICAgICAgICAgICAgb3JpZ2luYWxTbGlkZXMubGVuZ3RoIC8gc2xpZGVzUGVyU2VjdGlvblxuICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgZm9yKGEgPSAwOyBhIDwgbnVtT2ZTbGlkZXM7IGErKyl7XG4gICAgICAgICAgICAgICAgdmFyIHNsaWRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgICAgICAgICAgZm9yKGIgPSAwOyBiIDwgXy5vcHRpb25zLnJvd3M7IGIrKykge1xuICAgICAgICAgICAgICAgICAgICB2YXIgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICAgICAgICAgICAgICAgIGZvcihjID0gMDsgYyA8IF8ub3B0aW9ucy5zbGlkZXNQZXJSb3c7IGMrKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHRhcmdldCA9IChhICogc2xpZGVzUGVyU2VjdGlvbiArICgoYiAqIF8ub3B0aW9ucy5zbGlkZXNQZXJSb3cpICsgYykpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG9yaWdpbmFsU2xpZGVzLmdldCh0YXJnZXQpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcm93LmFwcGVuZENoaWxkKG9yaWdpbmFsU2xpZGVzLmdldCh0YXJnZXQpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBzbGlkZS5hcHBlbmRDaGlsZChyb3cpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBuZXdTbGlkZXMuYXBwZW5kQ2hpbGQoc2xpZGUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLiRzbGlkZXIuZW1wdHkoKS5hcHBlbmQobmV3U2xpZGVzKTtcbiAgICAgICAgICAgIF8uJHNsaWRlci5jaGlsZHJlbigpLmNoaWxkcmVuKCkuY2hpbGRyZW4oKVxuICAgICAgICAgICAgICAgIC5jc3Moe1xuICAgICAgICAgICAgICAgICAgICAnd2lkdGgnOigxMDAgLyBfLm9wdGlvbnMuc2xpZGVzUGVyUm93KSArICclJyxcbiAgICAgICAgICAgICAgICAgICAgJ2Rpc3BsYXknOiAnaW5saW5lLWJsb2NrJ1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2hlY2tSZXNwb25zaXZlID0gZnVuY3Rpb24oaW5pdGlhbCwgZm9yY2VVcGRhdGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBicmVha3BvaW50LCB0YXJnZXRCcmVha3BvaW50LCByZXNwb25kVG9XaWR0aCwgdHJpZ2dlckJyZWFrcG9pbnQgPSBmYWxzZTtcbiAgICAgICAgdmFyIHNsaWRlcldpZHRoID0gXy4kc2xpZGVyLndpZHRoKCk7XG4gICAgICAgIHZhciB3aW5kb3dXaWR0aCA9IHdpbmRvdy5pbm5lcldpZHRoIHx8ICQod2luZG93KS53aWR0aCgpO1xuXG4gICAgICAgIGlmIChfLnJlc3BvbmRUbyA9PT0gJ3dpbmRvdycpIHtcbiAgICAgICAgICAgIHJlc3BvbmRUb1dpZHRoID0gd2luZG93V2lkdGg7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5yZXNwb25kVG8gPT09ICdzbGlkZXInKSB7XG4gICAgICAgICAgICByZXNwb25kVG9XaWR0aCA9IHNsaWRlcldpZHRoO1xuICAgICAgICB9IGVsc2UgaWYgKF8ucmVzcG9uZFRvID09PSAnbWluJykge1xuICAgICAgICAgICAgcmVzcG9uZFRvV2lkdGggPSBNYXRoLm1pbih3aW5kb3dXaWR0aCwgc2xpZGVyV2lkdGgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMucmVzcG9uc2l2ZSAmJlxuICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUubGVuZ3RoICYmXG4gICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZSAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50ID0gbnVsbDtcblxuICAgICAgICAgICAgZm9yIChicmVha3BvaW50IGluIF8uYnJlYWtwb2ludHMpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5icmVha3BvaW50cy5oYXNPd25Qcm9wZXJ0eShicmVha3BvaW50KSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoXy5vcmlnaW5hbFNldHRpbmdzLm1vYmlsZUZpcnN0ID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3BvbmRUb1dpZHRoIDwgXy5icmVha3BvaW50c1ticmVha3BvaW50XSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnQgPSBfLmJyZWFrcG9pbnRzW2JyZWFrcG9pbnRdO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3BvbmRUb1dpZHRoID4gXy5icmVha3BvaW50c1ticmVha3BvaW50XSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnQgPSBfLmJyZWFrcG9pbnRzW2JyZWFrcG9pbnRdO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodGFyZ2V0QnJlYWtwb2ludCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIGlmIChfLmFjdGl2ZUJyZWFrcG9pbnQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRhcmdldEJyZWFrcG9pbnQgIT09IF8uYWN0aXZlQnJlYWtwb2ludCB8fCBmb3JjZVVwZGF0ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5hY3RpdmVCcmVha3BvaW50ID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKF8uYnJlYWtwb2ludFNldHRpbmdzW3RhcmdldEJyZWFrcG9pbnRdID09PSAndW5zbGljaycpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLnVuc2xpY2sodGFyZ2V0QnJlYWtwb2ludCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucyA9ICQuZXh0ZW5kKHt9LCBfLm9yaWdpbmFsU2V0dGluZ3MsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludF0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbml0aWFsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5yZWZyZXNoKGluaXRpYWwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgdHJpZ2dlckJyZWFrcG9pbnQgPSB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hY3RpdmVCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF8uYnJlYWtwb2ludFNldHRpbmdzW3RhcmdldEJyZWFrcG9pbnRdID09PSAndW5zbGljaycpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8udW5zbGljayh0YXJnZXRCcmVha3BvaW50KTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucyA9ICQuZXh0ZW5kKHt9LCBfLm9yaWdpbmFsU2V0dGluZ3MsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50U2V0dGluZ3NbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnRdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbml0aWFsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgXy5yZWZyZXNoKGluaXRpYWwpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHRyaWdnZXJCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGlmIChfLmFjdGl2ZUJyZWFrcG9pbnQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hY3RpdmVCcmVha3BvaW50ID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zID0gXy5vcmlnaW5hbFNldHRpbmdzO1xuICAgICAgICAgICAgICAgICAgICBpZiAoaW5pdGlhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIF8ucmVmcmVzaChpbml0aWFsKTtcbiAgICAgICAgICAgICAgICAgICAgdHJpZ2dlckJyZWFrcG9pbnQgPSB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gb25seSB0cmlnZ2VyIGJyZWFrcG9pbnRzIGR1cmluZyBhbiBhY3R1YWwgYnJlYWsuIG5vdCBvbiBpbml0aWFsaXplLlxuICAgICAgICAgICAgaWYoICFpbml0aWFsICYmIHRyaWdnZXJCcmVha3BvaW50ICE9PSBmYWxzZSApIHtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYnJlYWtwb2ludCcsIFtfLCB0cmlnZ2VyQnJlYWtwb2ludF0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNoYW5nZVNsaWRlID0gZnVuY3Rpb24oZXZlbnQsIGRvbnRBbmltYXRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCksXG4gICAgICAgICAgICBpbmRleE9mZnNldCwgc2xpZGVPZmZzZXQsIHVuZXZlbk9mZnNldDtcblxuICAgICAgICAvLyBJZiB0YXJnZXQgaXMgYSBsaW5rLCBwcmV2ZW50IGRlZmF1bHQgYWN0aW9uLlxuICAgICAgICBpZigkdGFyZ2V0LmlzKCdhJykpIHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBJZiB0YXJnZXQgaXMgbm90IHRoZSA8bGk+IGVsZW1lbnQgKGllOiBhIGNoaWxkKSwgZmluZCB0aGUgPGxpPi5cbiAgICAgICAgaWYoISR0YXJnZXQuaXMoJ2xpJykpIHtcbiAgICAgICAgICAgICR0YXJnZXQgPSAkdGFyZ2V0LmNsb3Nlc3QoJ2xpJyk7XG4gICAgICAgIH1cblxuICAgICAgICB1bmV2ZW5PZmZzZXQgPSAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKTtcbiAgICAgICAgaW5kZXhPZmZzZXQgPSB1bmV2ZW5PZmZzZXQgPyAwIDogKF8uc2xpZGVDb3VudCAtIF8uY3VycmVudFNsaWRlKSAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICBzd2l0Y2ggKGV2ZW50LmRhdGEubWVzc2FnZSkge1xuXG4gICAgICAgICAgICBjYXNlICdwcmV2aW91cyc6XG4gICAgICAgICAgICAgICAgc2xpZGVPZmZzZXQgPSBpbmRleE9mZnNldCA9PT0gMCA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSBpbmRleE9mZnNldDtcbiAgICAgICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihfLmN1cnJlbnRTbGlkZSAtIHNsaWRlT2Zmc2V0LCBmYWxzZSwgZG9udEFuaW1hdGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnbmV4dCc6XG4gICAgICAgICAgICAgICAgc2xpZGVPZmZzZXQgPSBpbmRleE9mZnNldCA9PT0gMCA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IGluZGV4T2Zmc2V0O1xuICAgICAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKF8uY3VycmVudFNsaWRlICsgc2xpZGVPZmZzZXQsIGZhbHNlLCBkb250QW5pbWF0ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlICdpbmRleCc6XG4gICAgICAgICAgICAgICAgdmFyIGluZGV4ID0gZXZlbnQuZGF0YS5pbmRleCA9PT0gMCA/IDAgOlxuICAgICAgICAgICAgICAgICAgICBldmVudC5kYXRhLmluZGV4IHx8ICR0YXJnZXQuaW5kZXgoKSAqIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKF8uY2hlY2tOYXZpZ2FibGUoaW5kZXgpLCBmYWxzZSwgZG9udEFuaW1hdGUpO1xuICAgICAgICAgICAgICAgICR0YXJnZXQuY2hpbGRyZW4oKS50cmlnZ2VyKCdmb2N1cycpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jaGVja05hdmlnYWJsZSA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgbmF2aWdhYmxlcywgcHJldk5hdmlnYWJsZTtcblxuICAgICAgICBuYXZpZ2FibGVzID0gXy5nZXROYXZpZ2FibGVJbmRleGVzKCk7XG4gICAgICAgIHByZXZOYXZpZ2FibGUgPSAwO1xuICAgICAgICBpZiAoaW5kZXggPiBuYXZpZ2FibGVzW25hdmlnYWJsZXMubGVuZ3RoIC0gMV0pIHtcbiAgICAgICAgICAgIGluZGV4ID0gbmF2aWdhYmxlc1tuYXZpZ2FibGVzLmxlbmd0aCAtIDFdO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZm9yICh2YXIgbiBpbiBuYXZpZ2FibGVzKSB7XG4gICAgICAgICAgICAgICAgaWYgKGluZGV4IDwgbmF2aWdhYmxlc1tuXSkge1xuICAgICAgICAgICAgICAgICAgICBpbmRleCA9IHByZXZOYXZpZ2FibGU7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBwcmV2TmF2aWdhYmxlID0gbmF2aWdhYmxlc1tuXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBpbmRleDtcbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNsZWFuVXBFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzICYmIF8uJGRvdHMgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgJCgnbGknLCBfLiRkb3RzKVxuICAgICAgICAgICAgICAgIC5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jaGFuZ2VTbGlkZSlcbiAgICAgICAgICAgICAgICAub2ZmKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpXG4gICAgICAgICAgICAgICAgLm9mZignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGRvdHMub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlci5vZmYoJ2ZvY3VzLnNsaWNrIGJsdXIuc2xpY2snKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cgJiYgXy4kcHJldkFycm93Lm9mZignY2xpY2suc2xpY2snLCBfLmNoYW5nZVNsaWRlKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdyAmJiBfLiRuZXh0QXJyb3cub2ZmKCdjbGljay5zbGljaycsIF8uY2hhbmdlU2xpZGUpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cgJiYgXy4kcHJldkFycm93Lm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93ICYmIF8uJG5leHRBcnJvdy5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNoc3RhcnQuc2xpY2sgbW91c2Vkb3duLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2htb3ZlLnNsaWNrIG1vdXNlbW92ZS5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNoZW5kLnNsaWNrIG1vdXNldXAuc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaGNhbmNlbC5zbGljayBtb3VzZWxlYXZlLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuXG4gICAgICAgIF8uJGxpc3Qub2ZmKCdjbGljay5zbGljaycsIF8uY2xpY2tIYW5kbGVyKTtcblxuICAgICAgICAkKGRvY3VtZW50KS5vZmYoXy52aXNpYmlsaXR5Q2hhbmdlLCBfLnZpc2liaWxpdHkpO1xuXG4gICAgICAgIF8uY2xlYW5VcFNsaWRlRXZlbnRzKCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRsaXN0Lm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25TZWxlY3QgPT09IHRydWUpIHtcbiAgICAgICAgICAgICQoXy4kc2xpZGVUcmFjaykuY2hpbGRyZW4oKS5vZmYoJ2NsaWNrLnNsaWNrJywgXy5zZWxlY3RIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgICQod2luZG93KS5vZmYoJ29yaWVudGF0aW9uY2hhbmdlLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLm9yaWVudGF0aW9uQ2hhbmdlKTtcblxuICAgICAgICAkKHdpbmRvdykub2ZmKCdyZXNpemUuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8ucmVzaXplKTtcblxuICAgICAgICAkKCdbZHJhZ2dhYmxlIT10cnVlXScsIF8uJHNsaWRlVHJhY2spLm9mZignZHJhZ3N0YXJ0JywgXy5wcmV2ZW50RGVmYXVsdCk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9mZignbG9hZC5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5zZXRQb3NpdGlvbik7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNsZWFuVXBTbGlkZUV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRsaXN0Lm9mZignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGVhblVwUm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgb3JpZ2luYWxTbGlkZXM7XG5cbiAgICAgICAgaWYoXy5vcHRpb25zLnJvd3MgPiAwKSB7XG4gICAgICAgICAgICBvcmlnaW5hbFNsaWRlcyA9IF8uJHNsaWRlcy5jaGlsZHJlbigpLmNoaWxkcmVuKCk7XG4gICAgICAgICAgICBvcmlnaW5hbFNsaWRlcy5yZW1vdmVBdHRyKCdzdHlsZScpO1xuICAgICAgICAgICAgXy4kc2xpZGVyLmVtcHR5KCkuYXBwZW5kKG9yaWdpbmFsU2xpZGVzKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGlja0hhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5zaG91bGRDbGljayA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmRlc3Ryb3kgPSBmdW5jdGlvbihyZWZyZXNoKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXlDbGVhcigpO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcblxuICAgICAgICBfLmNsZWFuVXBFdmVudHMoKTtcblxuICAgICAgICAkKCcuc2xpY2stY2xvbmVkJywgXy4kc2xpZGVyKS5kZXRhY2goKTtcblxuICAgICAgICBpZiAoXy4kZG90cykge1xuICAgICAgICAgICAgXy4kZG90cy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy4kcHJldkFycm93ICYmIF8uJHByZXZBcnJvdy5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvd1xuICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQgc2xpY2stYXJyb3cgc2xpY2staGlkZGVuJylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gYXJpYS1kaXNhYmxlZCB0YWJpbmRleCcpXG4gICAgICAgICAgICAgICAgLmNzcygnZGlzcGxheScsJycpO1xuXG4gICAgICAgICAgICBpZiAoIF8uaHRtbEV4cHIudGVzdCggXy5vcHRpb25zLnByZXZBcnJvdyApKSB7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLiRuZXh0QXJyb3cgJiYgXy4kbmV4dEFycm93Lmxlbmd0aCApIHtcblxuICAgICAgICAgICAgXy4kbmV4dEFycm93XG4gICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCBzbGljay1hcnJvdyBzbGljay1oaWRkZW4nKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiBhcmlhLWRpc2FibGVkIHRhYmluZGV4JylcbiAgICAgICAgICAgICAgICAuY3NzKCdkaXNwbGF5JywnJyk7XG5cbiAgICAgICAgICAgIGlmICggXy5odG1sRXhwci50ZXN0KCBfLm9wdGlvbnMubmV4dEFycm93ICkpIHtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuXG4gICAgICAgIGlmIChfLiRzbGlkZXMpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1zbGlkZSBzbGljay1hY3RpdmUgc2xpY2stY2VudGVyIHNsaWNrLXZpc2libGUgc2xpY2stY3VycmVudCcpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuJylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignZGF0YS1zbGljay1pbmRleCcpXG4gICAgICAgICAgICAgICAgLmVhY2goZnVuY3Rpb24oKXtcbiAgICAgICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKCdzdHlsZScsICQodGhpcykuZGF0YSgnb3JpZ2luYWxTdHlsaW5nJykpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJGxpc3QuZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci5hcHBlbmQoXy4kc2xpZGVzKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uY2xlYW5VcFJvd3MoKTtcblxuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLXNsaWRlcicpO1xuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLWluaXRpYWxpemVkJyk7XG4gICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2stZG90dGVkJyk7XG5cbiAgICAgICAgXy51bnNsaWNrZWQgPSB0cnVlO1xuXG4gICAgICAgIGlmKCFyZWZyZXNoKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignZGVzdHJveScsIFtfXSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZGlzYWJsZVRyYW5zaXRpb24gPSBmdW5jdGlvbihzbGlkZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRyYW5zaXRpb24gPSB7fTtcblxuICAgICAgICB0cmFuc2l0aW9uW18udHJhbnNpdGlvblR5cGVdID0gJyc7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGUpLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5mYWRlU2xpZGUgPSBmdW5jdGlvbihzbGlkZUluZGV4LCBjYWxsYmFjaykge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5jc3NUcmFuc2l0aW9ucyA9PT0gZmFsc2UpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmNzcyh7XG4gICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDFcbiAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZywgY2FsbGJhY2spO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIF8uYXBwbHlUcmFuc2l0aW9uKHNsaWRlSW5kZXgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuY3NzKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAxLFxuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleFxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5kaXNhYmxlVHJhbnNpdGlvbihzbGlkZUluZGV4KTtcblxuICAgICAgICAgICAgICAgICAgICBjYWxsYmFjay5jYWxsKCk7XG4gICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmZhZGVTbGlkZU91dCA9IGZ1bmN0aW9uKHNsaWRlSW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDJcbiAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZyk7XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgXy5hcHBseVRyYW5zaXRpb24oc2xpZGVJbmRleCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5jc3Moe1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDAsXG4gICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMlxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5maWx0ZXJTbGlkZXMgPSBTbGljay5wcm90b3R5cGUuc2xpY2tGaWx0ZXIgPSBmdW5jdGlvbihmaWx0ZXIpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKGZpbHRlciAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IF8uJHNsaWRlcztcblxuICAgICAgICAgICAgXy51bmxvYWQoKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZS5maWx0ZXIoZmlsdGVyKS5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcblxuICAgICAgICAgICAgXy5yZWluaXQoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmZvY3VzSGFuZGxlciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZXJcbiAgICAgICAgICAgIC5vZmYoJ2ZvY3VzLnNsaWNrIGJsdXIuc2xpY2snKVxuICAgICAgICAgICAgLm9uKCdmb2N1cy5zbGljayBibHVyLnNsaWNrJywgJyonLCBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgICAgICBldmVudC5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIHZhciAkc2YgPSAkKHRoaXMpO1xuXG4gICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgaWYoIF8ub3B0aW9ucy5wYXVzZU9uRm9jdXMgKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uZm9jdXNzZWQgPSAkc2YuaXMoJzpmb2N1cycpO1xuICAgICAgICAgICAgICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9LCAwKTtcblxuICAgICAgICB9KTtcbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldEN1cnJlbnQgPSBTbGljay5wcm90b3R5cGUuc2xpY2tDdXJyZW50U2xpZGUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgIHJldHVybiBfLmN1cnJlbnRTbGlkZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0RG90Q291bnQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgdmFyIGJyZWFrUG9pbnQgPSAwO1xuICAgICAgICB2YXIgY291bnRlciA9IDA7XG4gICAgICAgIHZhciBwYWdlclF0eSA9IDA7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICsrcGFnZXJRdHk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHdoaWxlIChicmVha1BvaW50IDwgXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgICAgICsrcGFnZXJRdHk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBjb3VudGVyICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICAgICAgICAgICAgICBjb3VudGVyICs9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHBhZ2VyUXR5ID0gXy5zbGlkZUNvdW50O1xuICAgICAgICB9IGVsc2UgaWYoIV8ub3B0aW9ucy5hc05hdkZvcikge1xuICAgICAgICAgICAgcGFnZXJRdHkgPSAxICsgTWF0aC5jZWlsKChfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAvIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCk7XG4gICAgICAgIH1lbHNlIHtcbiAgICAgICAgICAgIHdoaWxlIChicmVha1BvaW50IDwgXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgKytwYWdlclF0eTtcbiAgICAgICAgICAgICAgICBicmVha1BvaW50ID0gY291bnRlciArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgICAgICAgICBjb3VudGVyICs9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBwYWdlclF0eSAtIDE7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldExlZnQgPSBmdW5jdGlvbihzbGlkZUluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdGFyZ2V0TGVmdCxcbiAgICAgICAgICAgIHZlcnRpY2FsSGVpZ2h0LFxuICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAwLFxuICAgICAgICAgICAgdGFyZ2V0U2xpZGUsXG4gICAgICAgICAgICBjb2VmO1xuXG4gICAgICAgIF8uc2xpZGVPZmZzZXQgPSAwO1xuICAgICAgICB2ZXJ0aWNhbEhlaWdodCA9IF8uJHNsaWRlcy5maXJzdCgpLm91dGVySGVpZ2h0KHRydWUpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9IChfLnNsaWRlV2lkdGggKiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAqIC0xO1xuICAgICAgICAgICAgICAgIGNvZWYgPSAtMVxuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PT0gMikge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29lZiA9IC0xLjU7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PT0gMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29lZiA9IC0yXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAodmVydGljYWxIZWlnaHQgKiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAqIGNvZWY7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPiBfLnNsaWRlQ291bnQgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBpZiAoc2xpZGVJbmRleCA+IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9ICgoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIChzbGlkZUluZGV4IC0gXy5zbGlkZUNvdW50KSkgKiBfLnNsaWRlV2lkdGgpICogLTE7XG4gICAgICAgICAgICAgICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9ICgoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIChzbGlkZUluZGV4IC0gXy5zbGlkZUNvdW50KSkgKiB2ZXJ0aWNhbEhlaWdodCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkgKiBfLnNsaWRlV2lkdGgpICogLTE7XG4gICAgICAgICAgICAgICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9ICgoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSAqIHZlcnRpY2FsSGVpZ2h0KSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID4gXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9ICgoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIC0gXy5zbGlkZUNvdW50KSAqIF8uc2xpZGVXaWR0aDtcbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9ICgoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIC0gXy5zbGlkZUNvdW50KSAqIHZlcnRpY2FsSGVpZ2h0O1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gMDtcbiAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gMDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9ICgoXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSkgLyAyKSAtICgoXy5zbGlkZVdpZHRoICogXy5zbGlkZUNvdW50KSAvIDIpO1xuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlICYmIF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCArPSBfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKSAtIF8uc2xpZGVXaWR0aDtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9IDA7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ICs9IF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHRhcmdldExlZnQgPSAoKHNsaWRlSW5kZXggKiBfLnNsaWRlV2lkdGgpICogLTEpICsgXy5zbGlkZU9mZnNldDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRhcmdldExlZnQgPSAoKHNsaWRlSW5kZXggKiB2ZXJ0aWNhbEhlaWdodCkgKiAtMSkgKyB2ZXJ0aWNhbE9mZnNldDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgfHwgXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIGlmICh0YXJnZXRTbGlkZVswXSkge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKF8uJHNsaWRlVHJhY2sud2lkdGgoKSAtIHRhcmdldFNsaWRlWzBdLm9mZnNldExlZnQgLSB0YXJnZXRTbGlkZS53aWR0aCgpKSAqIC0xO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAgMDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSB0YXJnZXRTbGlkZVswXSA/IHRhcmdldFNsaWRlWzBdLm9mZnNldExlZnQgKiAtMSA6IDA7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyB8fCBfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5lcShzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIDEpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmICh0YXJnZXRTbGlkZVswXSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IChfLiRzbGlkZVRyYWNrLndpZHRoKCkgLSB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0IC0gdGFyZ2V0U2xpZGUud2lkdGgoKSkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAgMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSB0YXJnZXRTbGlkZVswXSA/IHRhcmdldFNsaWRlWzBdLm9mZnNldExlZnQgKiAtMSA6IDA7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCArPSAoXy4kbGlzdC53aWR0aCgpIC0gdGFyZ2V0U2xpZGUub3V0ZXJXaWR0aCgpKSAvIDI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gdGFyZ2V0TGVmdDtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0T3B0aW9uID0gU2xpY2sucHJvdG90eXBlLnNsaWNrR2V0T3B0aW9uID0gZnVuY3Rpb24ob3B0aW9uKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIHJldHVybiBfLm9wdGlvbnNbb3B0aW9uXTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0TmF2aWdhYmxlSW5kZXhlcyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGJyZWFrUG9pbnQgPSAwLFxuICAgICAgICAgICAgY291bnRlciA9IDAsXG4gICAgICAgICAgICBpbmRleGVzID0gW10sXG4gICAgICAgICAgICBtYXg7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIG1heCA9IF8uc2xpZGVDb3VudDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgKiAtMTtcbiAgICAgICAgICAgIGNvdW50ZXIgPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgKiAtMTtcbiAgICAgICAgICAgIG1heCA9IF8uc2xpZGVDb3VudCAqIDI7XG4gICAgICAgIH1cblxuICAgICAgICB3aGlsZSAoYnJlYWtQb2ludCA8IG1heCkge1xuICAgICAgICAgICAgaW5kZXhlcy5wdXNoKGJyZWFrUG9pbnQpO1xuICAgICAgICAgICAgYnJlYWtQb2ludCA9IGNvdW50ZXIgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgICAgICBjb3VudGVyICs9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBpbmRleGVzO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRTbGljayA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHJldHVybiB0aGlzO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRTbGlkZUNvdW50ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgc2xpZGVzVHJhdmVyc2VkLCBzd2lwZWRTbGlkZSwgY2VudGVyT2Zmc2V0O1xuXG4gICAgICAgIGNlbnRlck9mZnNldCA9IF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlID8gXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMikgOiAwO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1zbGlkZScpLmVhY2goZnVuY3Rpb24oaW5kZXgsIHNsaWRlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHNsaWRlLm9mZnNldExlZnQgLSBjZW50ZXJPZmZzZXQgKyAoJChzbGlkZSkub3V0ZXJXaWR0aCgpIC8gMikgPiAoXy5zd2lwZUxlZnQgKiAtMSkpIHtcbiAgICAgICAgICAgICAgICAgICAgc3dpcGVkU2xpZGUgPSBzbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBzbGlkZXNUcmF2ZXJzZWQgPSBNYXRoLmFicygkKHN3aXBlZFNsaWRlKS5hdHRyKCdkYXRhLXNsaWNrLWluZGV4JykgLSBfLmN1cnJlbnRTbGlkZSkgfHwgMTtcblxuICAgICAgICAgICAgcmV0dXJuIHNsaWRlc1RyYXZlcnNlZDtcblxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nb1RvID0gU2xpY2sucHJvdG90eXBlLnNsaWNrR29UbyA9IGZ1bmN0aW9uKHNsaWRlLCBkb250QW5pbWF0ZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAnaW5kZXgnLFxuICAgICAgICAgICAgICAgIGluZGV4OiBwYXJzZUludChzbGlkZSlcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSwgZG9udEFuaW1hdGUpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0ID0gZnVuY3Rpb24oY3JlYXRpb24pIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCEkKF8uJHNsaWRlcikuaGFzQ2xhc3MoJ3NsaWNrLWluaXRpYWxpemVkJykpIHtcblxuICAgICAgICAgICAgJChfLiRzbGlkZXIpLmFkZENsYXNzKCdzbGljay1pbml0aWFsaXplZCcpO1xuXG4gICAgICAgICAgICBfLmJ1aWxkUm93cygpO1xuICAgICAgICAgICAgXy5idWlsZE91dCgpO1xuICAgICAgICAgICAgXy5zZXRQcm9wcygpO1xuICAgICAgICAgICAgXy5zdGFydExvYWQoKTtcbiAgICAgICAgICAgIF8ubG9hZFNsaWRlcigpO1xuICAgICAgICAgICAgXy5pbml0aWFsaXplRXZlbnRzKCk7XG4gICAgICAgICAgICBfLnVwZGF0ZUFycm93cygpO1xuICAgICAgICAgICAgXy51cGRhdGVEb3RzKCk7XG4gICAgICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZSh0cnVlKTtcbiAgICAgICAgICAgIF8uZm9jdXNIYW5kbGVyKCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjcmVhdGlvbikge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2luaXQnLCBbX10pO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLmluaXRBREEoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmF1dG9wbGF5ICkge1xuXG4gICAgICAgICAgICBfLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdEFEQSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICAgICAgbnVtRG90R3JvdXBzID0gTWF0aC5jZWlsKF8uc2xpZGVDb3VudCAvIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpLFxuICAgICAgICAgICAgICAgIHRhYkNvbnRyb2xJbmRleGVzID0gXy5nZXROYXZpZ2FibGVJbmRleGVzKCkuZmlsdGVyKGZ1bmN0aW9uKHZhbCkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gKHZhbCA+PSAwKSAmJiAodmFsIDwgXy5zbGlkZUNvdW50KTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXMuYWRkKF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWNsb25lZCcpKS5hdHRyKHtcbiAgICAgICAgICAgICdhcmlhLWhpZGRlbic6ICd0cnVlJyxcbiAgICAgICAgICAgICd0YWJpbmRleCc6ICctMSdcbiAgICAgICAgfSkuZmluZCgnYSwgaW5wdXQsIGJ1dHRvbiwgc2VsZWN0JykuYXR0cih7XG4gICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGlmIChfLiRkb3RzICE9PSBudWxsKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMubm90KF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWNsb25lZCcpKS5lYWNoKGZ1bmN0aW9uKGkpIHtcbiAgICAgICAgICAgICAgICB2YXIgc2xpZGVDb250cm9sSW5kZXggPSB0YWJDb250cm9sSW5kZXhlcy5pbmRleE9mKGkpO1xuXG4gICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgJ3JvbGUnOiAndGFicGFuZWwnLFxuICAgICAgICAgICAgICAgICAgICAnaWQnOiAnc2xpY2stc2xpZGUnICsgXy5pbnN0YW5jZVVpZCArIGksXG4gICAgICAgICAgICAgICAgICAgICd0YWJpbmRleCc6IC0xXG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICAgICBpZiAoc2xpZGVDb250cm9sSW5kZXggIT09IC0xKSB7XG4gICAgICAgICAgICAgICAgICAgdmFyIGFyaWFCdXR0b25Db250cm9sID0gJ3NsaWNrLXNsaWRlLWNvbnRyb2wnICsgXy5pbnN0YW5jZVVpZCArIHNsaWRlQ29udHJvbEluZGV4XG4gICAgICAgICAgICAgICAgICAgaWYgKCQoJyMnICsgYXJpYUJ1dHRvbkNvbnRyb2wpLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAnYXJpYS1kZXNjcmliZWRieSc6IGFyaWFCdXR0b25Db250cm9sXG4gICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIF8uJGRvdHMuYXR0cigncm9sZScsICd0YWJsaXN0JykuZmluZCgnbGknKS5lYWNoKGZ1bmN0aW9uKGkpIHtcbiAgICAgICAgICAgICAgICB2YXIgbWFwcGVkU2xpZGVJbmRleCA9IHRhYkNvbnRyb2xJbmRleGVzW2ldO1xuXG4gICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgJ3JvbGUnOiAncHJlc2VudGF0aW9uJ1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgJCh0aGlzKS5maW5kKCdidXR0b24nKS5maXJzdCgpLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAncm9sZSc6ICd0YWInLFxuICAgICAgICAgICAgICAgICAgICAnaWQnOiAnc2xpY2stc2xpZGUtY29udHJvbCcgKyBfLmluc3RhbmNlVWlkICsgaSxcbiAgICAgICAgICAgICAgICAgICAgJ2FyaWEtY29udHJvbHMnOiAnc2xpY2stc2xpZGUnICsgXy5pbnN0YW5jZVVpZCArIG1hcHBlZFNsaWRlSW5kZXgsXG4gICAgICAgICAgICAgICAgICAgICdhcmlhLWxhYmVsJzogKGkgKyAxKSArICcgb2YgJyArIG51bURvdEdyb3VwcyxcbiAgICAgICAgICAgICAgICAgICAgJ2FyaWEtc2VsZWN0ZWQnOiBudWxsLFxuICAgICAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH0pLmVxKF8uY3VycmVudFNsaWRlKS5maW5kKCdidXR0b24nKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAnYXJpYS1zZWxlY3RlZCc6ICd0cnVlJyxcbiAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAnMCdcbiAgICAgICAgICAgIH0pLmVuZCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgZm9yICh2YXIgaT1fLmN1cnJlbnRTbGlkZSwgbWF4PWkrXy5vcHRpb25zLnNsaWRlc1RvU2hvdzsgaSA8IG1heDsgaSsrKSB7XG4gICAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uQ2hhbmdlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoaSkuYXR0cih7J3RhYmluZGV4JzogJzAnfSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShpKS5yZW1vdmVBdHRyKCd0YWJpbmRleCcpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uYWN0aXZhdGVBREEoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdEFycm93RXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uJHByZXZBcnJvd1xuICAgICAgICAgICAgICAgLm9mZignY2xpY2suc2xpY2snKVxuICAgICAgICAgICAgICAgLm9uKCdjbGljay5zbGljaycsIHtcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogJ3ByZXZpb3VzJ1xuICAgICAgICAgICAgICAgfSwgXy5jaGFuZ2VTbGlkZSk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3dcbiAgICAgICAgICAgICAgIC5vZmYoJ2NsaWNrLnNsaWNrJylcbiAgICAgICAgICAgICAgIC5vbignY2xpY2suc2xpY2snLCB7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICduZXh0J1xuICAgICAgICAgICAgICAgfSwgXy5jaGFuZ2VTbGlkZSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93Lm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0RG90RXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAkKCdsaScsIF8uJGRvdHMpLm9uKCdjbGljay5zbGljaycsIHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAnaW5kZXgnXG4gICAgICAgICAgICB9LCBfLmNoYW5nZVNsaWRlKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kZG90cy5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5vcHRpb25zLnBhdXNlT25Eb3RzSG92ZXIgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICAkKCdsaScsIF8uJGRvdHMpXG4gICAgICAgICAgICAgICAgLm9uKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpXG4gICAgICAgICAgICAgICAgLm9uKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRTbGlkZUV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5wYXVzZU9uSG92ZXIgKSB7XG5cbiAgICAgICAgICAgIF8uJGxpc3Qub24oJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSk7XG4gICAgICAgICAgICBfLiRsaXN0Lm9uKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRpYWxpemVFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5pbml0QXJyb3dFdmVudHMoKTtcblxuICAgICAgICBfLmluaXREb3RFdmVudHMoKTtcbiAgICAgICAgXy5pbml0U2xpZGVFdmVudHMoKTtcblxuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaHN0YXJ0LnNsaWNrIG1vdXNlZG93bi5zbGljaycsIHtcbiAgICAgICAgICAgIGFjdGlvbjogJ3N0YXJ0J1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNobW92ZS5zbGljayBtb3VzZW1vdmUuc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdtb3ZlJ1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNoZW5kLnNsaWNrIG1vdXNldXAuc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdlbmQnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2hjYW5jZWwuc2xpY2sgbW91c2VsZWF2ZS5zbGljaycsIHtcbiAgICAgICAgICAgIGFjdGlvbjogJ2VuZCdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuXG4gICAgICAgIF8uJGxpc3Qub24oJ2NsaWNrLnNsaWNrJywgXy5jbGlja0hhbmRsZXIpO1xuXG4gICAgICAgICQoZG9jdW1lbnQpLm9uKF8udmlzaWJpbGl0eUNoYW5nZSwgJC5wcm94eShfLnZpc2liaWxpdHksIF8pKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJGxpc3Qub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uU2VsZWN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAkKF8uJHNsaWRlVHJhY2spLmNoaWxkcmVuKCkub24oJ2NsaWNrLnNsaWNrJywgXy5zZWxlY3RIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgICQod2luZG93KS5vbignb3JpZW50YXRpb25jaGFuZ2Uuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsICQucHJveHkoXy5vcmllbnRhdGlvbkNoYW5nZSwgXykpO1xuXG4gICAgICAgICQod2luZG93KS5vbigncmVzaXplLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCAkLnByb3h5KF8ucmVzaXplLCBfKSk7XG5cbiAgICAgICAgJCgnW2RyYWdnYWJsZSE9dHJ1ZV0nLCBfLiRzbGlkZVRyYWNrKS5vbignZHJhZ3N0YXJ0JywgXy5wcmV2ZW50RGVmYXVsdCk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uKCdsb2FkLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLnNldFBvc2l0aW9uKTtcbiAgICAgICAgJChfLnNldFBvc2l0aW9uKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdFVJID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93LnNob3coKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5zaG93KCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJGRvdHMuc2hvdygpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUua2V5SGFuZGxlciA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICAgLy9Eb250IHNsaWRlIGlmIHRoZSBjdXJzb3IgaXMgaW5zaWRlIHRoZSBmb3JtIGZpZWxkcyBhbmQgYXJyb3cga2V5cyBhcmUgcHJlc3NlZFxuICAgICAgICBpZighZXZlbnQudGFyZ2V0LnRhZ05hbWUubWF0Y2goJ1RFWFRBUkVBfElOUFVUfFNFTEVDVCcpKSB7XG4gICAgICAgICAgICBpZiAoZXZlbnQua2V5Q29kZSA9PT0gMzcgJiYgXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSA/ICduZXh0JyA6ICAncHJldmlvdXMnXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5Q29kZSA9PT0gMzkgJiYgXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSA/ICdwcmV2aW91cycgOiAnbmV4dCdcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmxhenlMb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgbG9hZFJhbmdlLCBjbG9uZVJhbmdlLCByYW5nZVN0YXJ0LCByYW5nZUVuZDtcblxuICAgICAgICBmdW5jdGlvbiBsb2FkSW1hZ2VzKGltYWdlc1Njb3BlKSB7XG5cbiAgICAgICAgICAgICQoJ2ltZ1tkYXRhLWxhenldJywgaW1hZ2VzU2NvcGUpLmVhY2goZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICB2YXIgaW1hZ2UgPSAkKHRoaXMpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVNvdXJjZSA9ICQodGhpcykuYXR0cignZGF0YS1sYXp5JyksXG4gICAgICAgICAgICAgICAgICAgIGltYWdlU3JjU2V0ID0gJCh0aGlzKS5hdHRyKCdkYXRhLXNyY3NldCcpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVNpemVzICA9ICQodGhpcykuYXR0cignZGF0YS1zaXplcycpIHx8IF8uJHNsaWRlci5hdHRyKCdkYXRhLXNpemVzJyksXG4gICAgICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG5cbiAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFuaW1hdGUoeyBvcGFjaXR5OiAwIH0sIDEwMCwgZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTcmNTZXQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzcmNzZXQnLCBpbWFnZVNyY1NldCApO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbWFnZVNpemVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzaXplcycsIGltYWdlU2l6ZXMgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzcmMnLCBpbWFnZVNvdXJjZSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmFuaW1hdGUoeyBvcGFjaXR5OiAxIH0sIDIwMCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdkYXRhLWxhenkgZGF0YS1zcmNzZXQgZGF0YS1zaXplcycpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1sb2FkaW5nJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZGVkJywgW18sIGltYWdlLCBpbWFnZVNvdXJjZV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25lcnJvciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0ciggJ2RhdGEtbGF6eScgKVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCAnc2xpY2stbG9hZGluZycgKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCAnc2xpY2stbGF6eWxvYWQtZXJyb3InICk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2xhenlMb2FkRXJyb3InLCBbIF8sIGltYWdlLCBpbWFnZVNvdXJjZSBdKTtcblxuICAgICAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZC5zcmMgPSBpbWFnZVNvdXJjZTtcblxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIHJhbmdlU3RhcnQgPSBfLmN1cnJlbnRTbGlkZSArIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMiArIDEpO1xuICAgICAgICAgICAgICAgIHJhbmdlRW5kID0gcmFuZ2VTdGFydCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyAyO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByYW5nZVN0YXJ0ID0gTWF0aC5tYXgoMCwgXy5jdXJyZW50U2xpZGUgLSAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIgKyAxKSk7XG4gICAgICAgICAgICAgICAgcmFuZ2VFbmQgPSAyICsgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyICsgMSkgKyBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJhbmdlU3RhcnQgPSBfLm9wdGlvbnMuaW5maW5pdGUgPyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgXy5jdXJyZW50U2xpZGUgOiBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgICAgIHJhbmdlRW5kID0gTWF0aC5jZWlsKHJhbmdlU3RhcnQgKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIGlmIChyYW5nZVN0YXJ0ID4gMCkgcmFuZ2VTdGFydC0tO1xuICAgICAgICAgICAgICAgIGlmIChyYW5nZUVuZCA8PSBfLnNsaWRlQ291bnQpIHJhbmdlRW5kKys7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsb2FkUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLXNsaWRlJykuc2xpY2UocmFuZ2VTdGFydCwgcmFuZ2VFbmQpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMubGF6eUxvYWQgPT09ICdhbnRpY2lwYXRlZCcpIHtcbiAgICAgICAgICAgIHZhciBwcmV2U2xpZGUgPSByYW5nZVN0YXJ0IC0gMSxcbiAgICAgICAgICAgICAgICBuZXh0U2xpZGUgPSByYW5nZUVuZCxcbiAgICAgICAgICAgICAgICAkc2xpZGVzID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1zbGlkZScpO1xuXG4gICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgaWYgKHByZXZTbGlkZSA8IDApIHByZXZTbGlkZSA9IF8uc2xpZGVDb3VudCAtIDE7XG4gICAgICAgICAgICAgICAgbG9hZFJhbmdlID0gbG9hZFJhbmdlLmFkZCgkc2xpZGVzLmVxKHByZXZTbGlkZSkpO1xuICAgICAgICAgICAgICAgIGxvYWRSYW5nZSA9IGxvYWRSYW5nZS5hZGQoJHNsaWRlcy5lcShuZXh0U2xpZGUpKTtcbiAgICAgICAgICAgICAgICBwcmV2U2xpZGUtLTtcbiAgICAgICAgICAgICAgICBuZXh0U2xpZGUrKztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGxvYWRJbWFnZXMobG9hZFJhbmdlKTtcblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIGNsb25lUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLXNsaWRlJyk7XG4gICAgICAgICAgICBsb2FkSW1hZ2VzKGNsb25lUmFuZ2UpO1xuICAgICAgICB9IGVsc2VcbiAgICAgICAgaWYgKF8uY3VycmVudFNsaWRlID49IF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIGNsb25lUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLWNsb25lZCcpLnNsaWNlKDAsIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgbG9hZEltYWdlcyhjbG9uZVJhbmdlKTtcbiAgICAgICAgfSBlbHNlIGlmIChfLmN1cnJlbnRTbGlkZSA9PT0gMCkge1xuICAgICAgICAgICAgY2xvbmVSYW5nZSA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stY2xvbmVkJykuc2xpY2UoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAqIC0xKTtcbiAgICAgICAgICAgIGxvYWRJbWFnZXMoY2xvbmVSYW5nZSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUubG9hZFNsaWRlciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5jc3Moe1xuICAgICAgICAgICAgb3BhY2l0eTogMVxuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcblxuICAgICAgICBfLmluaXRVSSgpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMubGF6eUxvYWQgPT09ICdwcm9ncmVzc2l2ZScpIHtcbiAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCgpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLm5leHQgPSBTbGljay5wcm90b3R5cGUuc2xpY2tOZXh0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICduZXh0J1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUub3JpZW50YXRpb25DaGFuZ2UgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUoKTtcbiAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wYXVzZSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1BhdXNlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXlDbGVhcigpO1xuICAgICAgICBfLnBhdXNlZCA9IHRydWU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnBsYXkgPSBTbGljay5wcm90b3R5cGUuc2xpY2tQbGF5ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXkoKTtcbiAgICAgICAgXy5vcHRpb25zLmF1dG9wbGF5ID0gdHJ1ZTtcbiAgICAgICAgXy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgXy5mb2N1c3NlZCA9IGZhbHNlO1xuICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnBvc3RTbGlkZSA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmKCAhXy51bnNsaWNrZWQgKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdhZnRlckNoYW5nZScsIFtfLCBpbmRleF0pO1xuXG4gICAgICAgICAgICBfLmFuaW1hdGluZyA9IGZhbHNlO1xuXG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgIF8uc2V0UG9zaXRpb24oKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBudWxsO1xuXG4gICAgICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcbiAgICAgICAgICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uaW5pdEFEQSgpO1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uQ2hhbmdlKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciAkY3VycmVudFNsaWRlID0gJChfLiRzbGlkZXMuZ2V0KF8uY3VycmVudFNsaWRlKSk7XG4gICAgICAgICAgICAgICAgICAgICRjdXJyZW50U2xpZGUuYXR0cigndGFiaW5kZXgnLCAwKS5mb2N1cygpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnByZXYgPSBTbGljay5wcm90b3R5cGUuc2xpY2tQcmV2ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdwcmV2aW91cydcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnByZXZlbnREZWZhdWx0ID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wcm9ncmVzc2l2ZUxhenlMb2FkID0gZnVuY3Rpb24oIHRyeUNvdW50ICkge1xuXG4gICAgICAgIHRyeUNvdW50ID0gdHJ5Q291bnQgfHwgMTtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICAkaW1nc1RvTG9hZCA9ICQoICdpbWdbZGF0YS1sYXp5XScsIF8uJHNsaWRlciApLFxuICAgICAgICAgICAgaW1hZ2UsXG4gICAgICAgICAgICBpbWFnZVNvdXJjZSxcbiAgICAgICAgICAgIGltYWdlU3JjU2V0LFxuICAgICAgICAgICAgaW1hZ2VTaXplcyxcbiAgICAgICAgICAgIGltYWdlVG9Mb2FkO1xuXG4gICAgICAgIGlmICggJGltZ3NUb0xvYWQubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBpbWFnZSA9ICRpbWdzVG9Mb2FkLmZpcnN0KCk7XG4gICAgICAgICAgICBpbWFnZVNvdXJjZSA9IGltYWdlLmF0dHIoJ2RhdGEtbGF6eScpO1xuICAgICAgICAgICAgaW1hZ2VTcmNTZXQgPSBpbWFnZS5hdHRyKCdkYXRhLXNyY3NldCcpO1xuICAgICAgICAgICAgaW1hZ2VTaXplcyAgPSBpbWFnZS5hdHRyKCdkYXRhLXNpemVzJykgfHwgXy4kc2xpZGVyLmF0dHIoJ2RhdGEtc2l6ZXMnKTtcbiAgICAgICAgICAgIGltYWdlVG9Mb2FkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XG5cbiAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9ubG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgaWYgKGltYWdlU3JjU2V0KSB7XG4gICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc3Jjc2V0JywgaW1hZ2VTcmNTZXQgKTtcblxuICAgICAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTaXplcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc2l6ZXMnLCBpbWFnZVNpemVzICk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAuYXR0ciggJ3NyYycsIGltYWdlU291cmNlIClcbiAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2RhdGEtbGF6eSBkYXRhLXNyY3NldCBkYXRhLXNpemVzJylcbiAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICAgICAgICAgICAgICBpZiAoIF8ub3B0aW9ucy5hZGFwdGl2ZUhlaWdodCA9PT0gdHJ1ZSApIHtcbiAgICAgICAgICAgICAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZGVkJywgWyBfLCBpbWFnZSwgaW1hZ2VTb3VyY2UgXSk7XG4gICAgICAgICAgICAgICAgXy5wcm9ncmVzc2l2ZUxhenlMb2FkKCk7XG5cbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9uZXJyb3IgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIGlmICggdHJ5Q291bnQgPCAzICkge1xuXG4gICAgICAgICAgICAgICAgICAgIC8qKlxuICAgICAgICAgICAgICAgICAgICAgKiB0cnkgdG8gbG9hZCB0aGUgaW1hZ2UgMyB0aW1lcyxcbiAgICAgICAgICAgICAgICAgICAgICogbGVhdmUgYSBzbGlnaHQgZGVsYXkgc28gd2UgZG9uJ3QgZ2V0XG4gICAgICAgICAgICAgICAgICAgICAqIHNlcnZlcnMgYmxvY2tpbmcgdGhlIHJlcXVlc3QuXG4gICAgICAgICAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCggdHJ5Q291bnQgKyAxICk7XG4gICAgICAgICAgICAgICAgICAgIH0sIDUwMCApO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoICdkYXRhLWxhenknIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcyggJ3NsaWNrLWxvYWRpbmcnIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcyggJ3NsaWNrLWxhenlsb2FkLWVycm9yJyApO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZEVycm9yJywgWyBfLCBpbWFnZSwgaW1hZ2VTb3VyY2UgXSk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5wcm9ncmVzc2l2ZUxhenlMb2FkKCk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIGltYWdlVG9Mb2FkLnNyYyA9IGltYWdlU291cmNlO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdhbGxJbWFnZXNMb2FkZWQnLCBbIF8gXSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZWZyZXNoID0gZnVuY3Rpb24oIGluaXRpYWxpemluZyApIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGN1cnJlbnRTbGlkZSwgbGFzdFZpc2libGVJbmRleDtcblxuICAgICAgICBsYXN0VmlzaWJsZUluZGV4ID0gXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcblxuICAgICAgICAvLyBpbiBub24taW5maW5pdGUgc2xpZGVycywgd2UgZG9uJ3Qgd2FudCB0byBnbyBwYXN0IHRoZVxuICAgICAgICAvLyBsYXN0IHZpc2libGUgaW5kZXguXG4gICAgICAgIGlmKCAhXy5vcHRpb25zLmluZmluaXRlICYmICggXy5jdXJyZW50U2xpZGUgPiBsYXN0VmlzaWJsZUluZGV4ICkpIHtcbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gbGFzdFZpc2libGVJbmRleDtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGlmIGxlc3Mgc2xpZGVzIHRoYW4gdG8gc2hvdywgZ28gdG8gc3RhcnQuXG4gICAgICAgIGlmICggXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IDA7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGN1cnJlbnRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuXG4gICAgICAgIF8uZGVzdHJveSh0cnVlKTtcblxuICAgICAgICAkLmV4dGVuZChfLCBfLmluaXRpYWxzLCB7IGN1cnJlbnRTbGlkZTogY3VycmVudFNsaWRlIH0pO1xuXG4gICAgICAgIF8uaW5pdCgpO1xuXG4gICAgICAgIGlmKCAhaW5pdGlhbGl6aW5nICkge1xuXG4gICAgICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdpbmRleCcsXG4gICAgICAgICAgICAgICAgICAgIGluZGV4OiBjdXJyZW50U2xpZGVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LCBmYWxzZSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZWdpc3RlckJyZWFrcG9pbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBicmVha3BvaW50LCBjdXJyZW50QnJlYWtwb2ludCwgbCxcbiAgICAgICAgICAgIHJlc3BvbnNpdmVTZXR0aW5ncyA9IF8ub3B0aW9ucy5yZXNwb25zaXZlIHx8IG51bGw7XG5cbiAgICAgICAgaWYgKCAkLnR5cGUocmVzcG9uc2l2ZVNldHRpbmdzKSA9PT0gJ2FycmF5JyAmJiByZXNwb25zaXZlU2V0dGluZ3MubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBfLnJlc3BvbmRUbyA9IF8ub3B0aW9ucy5yZXNwb25kVG8gfHwgJ3dpbmRvdyc7XG5cbiAgICAgICAgICAgIGZvciAoIGJyZWFrcG9pbnQgaW4gcmVzcG9uc2l2ZVNldHRpbmdzICkge1xuXG4gICAgICAgICAgICAgICAgbCA9IF8uYnJlYWtwb2ludHMubGVuZ3RoLTE7XG5cbiAgICAgICAgICAgICAgICBpZiAocmVzcG9uc2l2ZVNldHRpbmdzLmhhc093blByb3BlcnR5KGJyZWFrcG9pbnQpKSB7XG4gICAgICAgICAgICAgICAgICAgIGN1cnJlbnRCcmVha3BvaW50ID0gcmVzcG9uc2l2ZVNldHRpbmdzW2JyZWFrcG9pbnRdLmJyZWFrcG9pbnQ7XG5cbiAgICAgICAgICAgICAgICAgICAgLy8gbG9vcCB0aHJvdWdoIHRoZSBicmVha3BvaW50cyBhbmQgY3V0IG91dCBhbnkgZXhpc3RpbmdcbiAgICAgICAgICAgICAgICAgICAgLy8gb25lcyB3aXRoIHRoZSBzYW1lIGJyZWFrcG9pbnQgbnVtYmVyLCB3ZSBkb24ndCB3YW50IGR1cGVzLlxuICAgICAgICAgICAgICAgICAgICB3aGlsZSggbCA+PSAwICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYoIF8uYnJlYWtwb2ludHNbbF0gJiYgXy5icmVha3BvaW50c1tsXSA9PT0gY3VycmVudEJyZWFrcG9pbnQgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50cy5zcGxpY2UobCwxKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGwtLTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludHMucHVzaChjdXJyZW50QnJlYWtwb2ludCk7XG4gICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzW2N1cnJlbnRCcmVha3BvaW50XSA9IHJlc3BvbnNpdmVTZXR0aW5nc1ticmVha3BvaW50XS5zZXR0aW5ncztcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLmJyZWFrcG9pbnRzLnNvcnQoZnVuY3Rpb24oYSwgYikge1xuICAgICAgICAgICAgICAgIHJldHVybiAoIF8ub3B0aW9ucy5tb2JpbGVGaXJzdCApID8gYS1iIDogYi1hO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZWluaXQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVzID1cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2tcbiAgICAgICAgICAgICAgICAuY2hpbGRyZW4oXy5vcHRpb25zLnNsaWRlKVxuICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stc2xpZGUnKTtcblxuICAgICAgICBfLnNsaWRlQ291bnQgPSBfLiRzbGlkZXMubGVuZ3RoO1xuXG4gICAgICAgIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgJiYgXy5jdXJyZW50U2xpZGUgIT09IDApIHtcbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5jdXJyZW50U2xpZGUgLSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gMDtcbiAgICAgICAgfVxuXG4gICAgICAgIF8ucmVnaXN0ZXJCcmVha3BvaW50cygpO1xuXG4gICAgICAgIF8uc2V0UHJvcHMoKTtcbiAgICAgICAgXy5zZXR1cEluZmluaXRlKCk7XG4gICAgICAgIF8uYnVpbGRBcnJvd3MoKTtcbiAgICAgICAgXy51cGRhdGVBcnJvd3MoKTtcbiAgICAgICAgXy5pbml0QXJyb3dFdmVudHMoKTtcbiAgICAgICAgXy5idWlsZERvdHMoKTtcbiAgICAgICAgXy51cGRhdGVEb3RzKCk7XG4gICAgICAgIF8uaW5pdERvdEV2ZW50cygpO1xuICAgICAgICBfLmNsZWFuVXBTbGlkZUV2ZW50cygpO1xuICAgICAgICBfLmluaXRTbGlkZUV2ZW50cygpO1xuXG4gICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKGZhbHNlLCB0cnVlKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25TZWxlY3QgPT09IHRydWUpIHtcbiAgICAgICAgICAgICQoXy4kc2xpZGVUcmFjaykuY2hpbGRyZW4oKS5vbignY2xpY2suc2xpY2snLCBfLnNlbGVjdEhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5zZXRTbGlkZUNsYXNzZXModHlwZW9mIF8uY3VycmVudFNsaWRlID09PSAnbnVtYmVyJyA/IF8uY3VycmVudFNsaWRlIDogMCk7XG5cbiAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuICAgICAgICBfLmZvY3VzSGFuZGxlcigpO1xuXG4gICAgICAgIF8ucGF1c2VkID0gIV8ub3B0aW9ucy5hdXRvcGxheTtcbiAgICAgICAgXy5hdXRvUGxheSgpO1xuXG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdyZUluaXQnLCBbX10pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZXNpemUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCQod2luZG93KS53aWR0aCgpICE9PSBfLndpbmRvd1dpZHRoKSB7XG4gICAgICAgICAgICBjbGVhclRpbWVvdXQoXy53aW5kb3dEZWxheSk7XG4gICAgICAgICAgICBfLndpbmRvd0RlbGF5ID0gd2luZG93LnNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgXy53aW5kb3dXaWR0aCA9ICQod2luZG93KS53aWR0aCgpO1xuICAgICAgICAgICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKCk7XG4gICAgICAgICAgICAgICAgaWYoICFfLnVuc2xpY2tlZCApIHsgXy5zZXRQb3NpdGlvbigpOyB9XG4gICAgICAgICAgICB9LCA1MCk7XG4gICAgICAgIH1cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlbW92ZVNsaWRlID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUmVtb3ZlID0gZnVuY3Rpb24oaW5kZXgsIHJlbW92ZUJlZm9yZSwgcmVtb3ZlQWxsKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICh0eXBlb2YoaW5kZXgpID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICAgIHJlbW92ZUJlZm9yZSA9IGluZGV4O1xuICAgICAgICAgICAgaW5kZXggPSByZW1vdmVCZWZvcmUgPT09IHRydWUgPyAwIDogXy5zbGlkZUNvdW50IC0gMTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGluZGV4ID0gcmVtb3ZlQmVmb3JlID09PSB0cnVlID8gLS1pbmRleCA6IGluZGV4O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8IDEgfHwgaW5kZXggPCAwIHx8IGluZGV4ID4gXy5zbGlkZUNvdW50IC0gMSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy51bmxvYWQoKTtcblxuICAgICAgICBpZiAocmVtb3ZlQWxsID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCkucmVtb3ZlKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZXEoaW5kZXgpLnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVzID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmFwcGVuZChfLiRzbGlkZXMpO1xuXG4gICAgICAgIF8uJHNsaWRlc0NhY2hlID0gXy4kc2xpZGVzO1xuXG4gICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldENTUyA9IGZ1bmN0aW9uKHBvc2l0aW9uKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgcG9zaXRpb25Qcm9wcyA9IHt9LFxuICAgICAgICAgICAgeCwgeTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcG9zaXRpb24gPSAtcG9zaXRpb247XG4gICAgICAgIH1cbiAgICAgICAgeCA9IF8ucG9zaXRpb25Qcm9wID09ICdsZWZ0JyA/IE1hdGguY2VpbChwb3NpdGlvbikgKyAncHgnIDogJzBweCc7XG4gICAgICAgIHkgPSBfLnBvc2l0aW9uUHJvcCA9PSAndG9wJyA/IE1hdGguY2VpbChwb3NpdGlvbikgKyAncHgnIDogJzBweCc7XG5cbiAgICAgICAgcG9zaXRpb25Qcm9wc1tfLnBvc2l0aW9uUHJvcF0gPSBwb3NpdGlvbjtcblxuICAgICAgICBpZiAoXy50cmFuc2Zvcm1zRW5hYmxlZCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHBvc2l0aW9uUHJvcHMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcG9zaXRpb25Qcm9wcyA9IHt9O1xuICAgICAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgcG9zaXRpb25Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUoJyArIHggKyAnLCAnICsgeSArICcpJztcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhwb3NpdGlvblByb3BzKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcG9zaXRpb25Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUzZCgnICsgeCArICcsICcgKyB5ICsgJywgMHB4KSc7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MocG9zaXRpb25Qcm9wcyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0RGltZW5zaW9ucyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kbGlzdC5jc3Moe1xuICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAoJzBweCAnICsgXy5vcHRpb25zLmNlbnRlclBhZGRpbmcpXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRsaXN0LmhlaWdodChfLiRzbGlkZXMuZmlyc3QoKS5vdXRlckhlaWdodCh0cnVlKSAqIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kbGlzdC5jc3Moe1xuICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAoXy5vcHRpb25zLmNlbnRlclBhZGRpbmcgKyAnIDBweCcpXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLmxpc3RXaWR0aCA9IF8uJGxpc3Qud2lkdGgoKTtcbiAgICAgICAgXy5saXN0SGVpZ2h0ID0gXy4kbGlzdC5oZWlnaHQoKTtcblxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlICYmIF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5zbGlkZVdpZHRoID0gTWF0aC5jZWlsKF8ubGlzdFdpZHRoIC8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLndpZHRoKE1hdGguY2VpbCgoXy5zbGlkZVdpZHRoICogXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykubGVuZ3RoKSkpO1xuXG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2sud2lkdGgoNTAwMCAqIF8uc2xpZGVDb3VudCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLnNsaWRlV2lkdGggPSBNYXRoLmNlaWwoXy5saXN0V2lkdGgpO1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5oZWlnaHQoTWF0aC5jZWlsKChfLiRzbGlkZXMuZmlyc3QoKS5vdXRlckhlaWdodCh0cnVlKSAqIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmxlbmd0aCkpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHZhciBvZmZzZXQgPSBfLiRzbGlkZXMuZmlyc3QoKS5vdXRlcldpZHRoKHRydWUpIC0gXy4kc2xpZGVzLmZpcnN0KCkud2lkdGgoKTtcbiAgICAgICAgaWYgKF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSBmYWxzZSkgXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykud2lkdGgoXy5zbGlkZVdpZHRoIC0gb2Zmc2V0KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0RmFkZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRhcmdldExlZnQ7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVhY2goZnVuY3Rpb24oaW5kZXgsIGVsZW1lbnQpIHtcbiAgICAgICAgICAgIHRhcmdldExlZnQgPSAoXy5zbGlkZVdpZHRoICogaW5kZXgpICogLTE7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICQoZWxlbWVudCkuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246ICdyZWxhdGl2ZScsXG4gICAgICAgICAgICAgICAgICAgIHJpZ2h0OiB0YXJnZXRMZWZ0LFxuICAgICAgICAgICAgICAgICAgICB0b3A6IDAsXG4gICAgICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDIsXG4gICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IDBcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJChlbGVtZW50KS5jc3Moe1xuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogJ3JlbGF0aXZlJyxcbiAgICAgICAgICAgICAgICAgICAgbGVmdDogdGFyZ2V0TGVmdCxcbiAgICAgICAgICAgICAgICAgICAgdG9wOiAwLFxuICAgICAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyLFxuICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiAwXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlcy5lcShfLmN1cnJlbnRTbGlkZSkuY3NzKHtcbiAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDEsXG4gICAgICAgICAgICBvcGFjaXR5OiAxXG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRIZWlnaHQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDEgJiYgXy5vcHRpb25zLmFkYXB0aXZlSGVpZ2h0ID09PSB0cnVlICYmIF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHZhciB0YXJnZXRIZWlnaHQgPSBfLiRzbGlkZXMuZXEoXy5jdXJyZW50U2xpZGUpLm91dGVySGVpZ2h0KHRydWUpO1xuICAgICAgICAgICAgXy4kbGlzdC5jc3MoJ2hlaWdodCcsIHRhcmdldEhlaWdodCk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0T3B0aW9uID1cbiAgICBTbGljay5wcm90b3R5cGUuc2xpY2tTZXRPcHRpb24gPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAvKipcbiAgICAgICAgICogYWNjZXB0cyBhcmd1bWVudHMgaW4gZm9ybWF0IG9mOlxuICAgICAgICAgKlxuICAgICAgICAgKiAgLSBmb3IgY2hhbmdpbmcgYSBzaW5nbGUgb3B0aW9uJ3MgdmFsdWU6XG4gICAgICAgICAqICAgICAuc2xpY2soXCJzZXRPcHRpb25cIiwgb3B0aW9uLCB2YWx1ZSwgcmVmcmVzaCApXG4gICAgICAgICAqXG4gICAgICAgICAqICAtIGZvciBjaGFuZ2luZyBhIHNldCBvZiByZXNwb25zaXZlIG9wdGlvbnM6XG4gICAgICAgICAqICAgICAuc2xpY2soXCJzZXRPcHRpb25cIiwgJ3Jlc3BvbnNpdmUnLCBbe30sIC4uLl0sIHJlZnJlc2ggKVxuICAgICAgICAgKlxuICAgICAgICAgKiAgLSBmb3IgdXBkYXRpbmcgbXVsdGlwbGUgdmFsdWVzIGF0IG9uY2UgKG5vdCByZXNwb25zaXZlKVxuICAgICAgICAgKiAgICAgLnNsaWNrKFwic2V0T3B0aW9uXCIsIHsgJ29wdGlvbic6IHZhbHVlLCAuLi4gfSwgcmVmcmVzaCApXG4gICAgICAgICAqL1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgbCwgaXRlbSwgb3B0aW9uLCB2YWx1ZSwgcmVmcmVzaCA9IGZhbHNlLCB0eXBlO1xuXG4gICAgICAgIGlmKCAkLnR5cGUoIGFyZ3VtZW50c1swXSApID09PSAnb2JqZWN0JyApIHtcblxuICAgICAgICAgICAgb3B0aW9uID0gIGFyZ3VtZW50c1swXTtcbiAgICAgICAgICAgIHJlZnJlc2ggPSBhcmd1bWVudHNbMV07XG4gICAgICAgICAgICB0eXBlID0gJ211bHRpcGxlJztcblxuICAgICAgICB9IGVsc2UgaWYgKCAkLnR5cGUoIGFyZ3VtZW50c1swXSApID09PSAnc3RyaW5nJyApIHtcblxuICAgICAgICAgICAgb3B0aW9uID0gIGFyZ3VtZW50c1swXTtcbiAgICAgICAgICAgIHZhbHVlID0gYXJndW1lbnRzWzFdO1xuICAgICAgICAgICAgcmVmcmVzaCA9IGFyZ3VtZW50c1syXTtcblxuICAgICAgICAgICAgaWYgKCBhcmd1bWVudHNbMF0gPT09ICdyZXNwb25zaXZlJyAmJiAkLnR5cGUoIGFyZ3VtZW50c1sxXSApID09PSAnYXJyYXknICkge1xuXG4gICAgICAgICAgICAgICAgdHlwZSA9ICdyZXNwb25zaXZlJztcblxuICAgICAgICAgICAgfSBlbHNlIGlmICggdHlwZW9mIGFyZ3VtZW50c1sxXSAhPT0gJ3VuZGVmaW5lZCcgKSB7XG5cbiAgICAgICAgICAgICAgICB0eXBlID0gJ3NpbmdsZSc7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCB0eXBlID09PSAnc2luZ2xlJyApIHtcblxuICAgICAgICAgICAgXy5vcHRpb25zW29wdGlvbl0gPSB2YWx1ZTtcblxuXG4gICAgICAgIH0gZWxzZSBpZiAoIHR5cGUgPT09ICdtdWx0aXBsZScgKSB7XG5cbiAgICAgICAgICAgICQuZWFjaCggb3B0aW9uICwgZnVuY3Rpb24oIG9wdCwgdmFsICkge1xuXG4gICAgICAgICAgICAgICAgXy5vcHRpb25zW29wdF0gPSB2YWw7XG5cbiAgICAgICAgICAgIH0pO1xuXG5cbiAgICAgICAgfSBlbHNlIGlmICggdHlwZSA9PT0gJ3Jlc3BvbnNpdmUnICkge1xuXG4gICAgICAgICAgICBmb3IgKCBpdGVtIGluIHZhbHVlICkge1xuXG4gICAgICAgICAgICAgICAgaWYoICQudHlwZSggXy5vcHRpb25zLnJlc3BvbnNpdmUgKSAhPT0gJ2FycmF5JyApIHtcblxuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZSA9IFsgdmFsdWVbaXRlbV0gXTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgbCA9IF8ub3B0aW9ucy5yZXNwb25zaXZlLmxlbmd0aC0xO1xuXG4gICAgICAgICAgICAgICAgICAgIC8vIGxvb3AgdGhyb3VnaCB0aGUgcmVzcG9uc2l2ZSBvYmplY3QgYW5kIHNwbGljZSBvdXQgZHVwbGljYXRlcy5cbiAgICAgICAgICAgICAgICAgICAgd2hpbGUoIGwgPj0gMCApIHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgaWYoIF8ub3B0aW9ucy5yZXNwb25zaXZlW2xdLmJyZWFrcG9pbnQgPT09IHZhbHVlW2l0ZW1dLmJyZWFrcG9pbnQgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZS5zcGxpY2UobCwxKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICBsLS07XG5cbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlLnB1c2goIHZhbHVlW2l0ZW1dICk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCByZWZyZXNoICkge1xuXG4gICAgICAgICAgICBfLnVubG9hZCgpO1xuICAgICAgICAgICAgXy5yZWluaXQoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldFBvc2l0aW9uID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uc2V0RGltZW5zaW9ucygpO1xuXG4gICAgICAgIF8uc2V0SGVpZ2h0KCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5zZXRDU1MoXy5nZXRMZWZ0KF8uY3VycmVudFNsaWRlKSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLnNldEZhZGUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdzZXRQb3NpdGlvbicsIFtfXSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldFByb3BzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYm9keVN0eWxlID0gZG9jdW1lbnQuYm9keS5zdHlsZTtcblxuICAgICAgICBfLnBvc2l0aW9uUHJvcCA9IF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gdHJ1ZSA/ICd0b3AnIDogJ2xlZnQnO1xuXG4gICAgICAgIGlmIChfLnBvc2l0aW9uUHJvcCA9PT0gJ3RvcCcpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stdmVydGljYWwnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2stdmVydGljYWwnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChib2R5U3R5bGUuV2Via2l0VHJhbnNpdGlvbiAhPT0gdW5kZWZpbmVkIHx8XG4gICAgICAgICAgICBib2R5U3R5bGUuTW96VHJhbnNpdGlvbiAhPT0gdW5kZWZpbmVkIHx8XG4gICAgICAgICAgICBib2R5U3R5bGUubXNUcmFuc2l0aW9uICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudXNlQ1NTID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5jc3NUcmFuc2l0aW9ucyA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5mYWRlICkge1xuICAgICAgICAgICAgaWYgKCB0eXBlb2YgXy5vcHRpb25zLnpJbmRleCA9PT0gJ251bWJlcicgKSB7XG4gICAgICAgICAgICAgICAgaWYoIF8ub3B0aW9ucy56SW5kZXggPCAzICkge1xuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMuekluZGV4ID0gMztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIF8ub3B0aW9ucy56SW5kZXggPSBfLmRlZmF1bHRzLnpJbmRleDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChib2R5U3R5bGUuT1RyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ09UcmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJy1vLXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ09UcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUucGVyc3BlY3RpdmVQcm9wZXJ0eSA9PT0gdW5kZWZpbmVkICYmIGJvZHlTdHlsZS53ZWJraXRQZXJzcGVjdGl2ZSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5Nb3pUcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICdNb3pUcmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJy1tb3otdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnTW96VHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLnBlcnNwZWN0aXZlUHJvcGVydHkgPT09IHVuZGVmaW5lZCAmJiBib2R5U3R5bGUuTW96UGVyc3BlY3RpdmUgPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUud2Via2l0VHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnd2Via2l0VHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctd2Via2l0LXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ3dlYmtpdFRyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5wZXJzcGVjdGl2ZVByb3BlcnR5ID09PSB1bmRlZmluZWQgJiYgYm9keVN0eWxlLndlYmtpdFBlcnNwZWN0aXZlID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLm1zVHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnbXNUcmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJy1tcy10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICdtc1RyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5tc1RyYW5zZm9ybSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS50cmFuc2Zvcm0gIT09IHVuZGVmaW5lZCAmJiBfLmFuaW1UeXBlICE9PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICd0cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJ3RyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ3RyYW5zaXRpb24nO1xuICAgICAgICB9XG4gICAgICAgIF8udHJhbnNmb3Jtc0VuYWJsZWQgPSBfLm9wdGlvbnMudXNlVHJhbnNmb3JtICYmIChfLmFuaW1UeXBlICE9PSBudWxsICYmIF8uYW5pbVR5cGUgIT09IGZhbHNlKTtcbiAgICB9O1xuXG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0U2xpZGVDbGFzc2VzID0gZnVuY3Rpb24oaW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBjZW50ZXJPZmZzZXQsIGFsbFNsaWRlcywgaW5kZXhPZmZzZXQsIHJlbWFpbmRlcjtcblxuICAgICAgICBhbGxTbGlkZXMgPSBfLiRzbGlkZXJcbiAgICAgICAgICAgIC5maW5kKCcuc2xpY2stc2xpZGUnKVxuICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1hY3RpdmUgc2xpY2stY2VudGVyIHNsaWNrLWN1cnJlbnQnKVxuICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ3RydWUnKTtcblxuICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgIC5lcShpbmRleClcbiAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stY3VycmVudCcpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICB2YXIgZXZlbkNvZWYgPSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICUgMiA9PT0gMCA/IDEgOiAwO1xuXG4gICAgICAgICAgICBjZW50ZXJPZmZzZXQgPSBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICAgICAgaWYgKGluZGV4ID49IGNlbnRlck9mZnNldCAmJiBpbmRleCA8PSAoXy5zbGlkZUNvdW50IC0gMSkgLSBjZW50ZXJPZmZzZXQpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXggLSBjZW50ZXJPZmZzZXQgKyBldmVuQ29lZiwgaW5kZXggKyBjZW50ZXJPZmZzZXQgKyAxKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGluZGV4T2Zmc2V0ID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIGluZGV4O1xuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleE9mZnNldCAtIGNlbnRlck9mZnNldCArIDEgKyBldmVuQ29lZiwgaW5kZXhPZmZzZXQgKyBjZW50ZXJPZmZzZXQgKyAyKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoaW5kZXggPT09IDApIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5lcShhbGxTbGlkZXMubGVuZ3RoIC0gMSAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWNlbnRlcicpO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChpbmRleCA9PT0gXy5zbGlkZUNvdW50IC0gMSkge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLmVxKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWNlbnRlcicpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgIC5lcShpbmRleClcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWNlbnRlcicpO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIGlmIChpbmRleCA+PSAwICYmIGluZGV4IDw9IChfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSkge1xuXG4gICAgICAgICAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleCwgaW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKGFsbFNsaWRlcy5sZW5ndGggPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICByZW1haW5kZXIgPSBfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICAgICAgICAgIGluZGV4T2Zmc2V0ID0gXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlID8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIGluZGV4IDogaW5kZXg7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgJiYgKF8uc2xpZGVDb3VudCAtIGluZGV4KSA8IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleE9mZnNldCAtIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gcmVtYWluZGVyKSwgaW5kZXhPZmZzZXQgKyByZW1haW5kZXIpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXhPZmZzZXQsIGluZGV4T2Zmc2V0ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMubGF6eUxvYWQgPT09ICdvbmRlbWFuZCcgfHwgXy5vcHRpb25zLmxhenlMb2FkID09PSAnYW50aWNpcGF0ZWQnKSB7XG4gICAgICAgICAgICBfLmxhenlMb2FkKCk7XG4gICAgICAgIH1cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldHVwSW5maW5pdGUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBpLCBzbGlkZUluZGV4LCBpbmZpbml0ZUNvdW50O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5vcHRpb25zLmNlbnRlck1vZGUgPSBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUgJiYgXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgIHNsaWRlSW5kZXggPSBudWxsO1xuXG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGluZmluaXRlQ291bnQgPSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgMTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZUNvdW50ID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBmb3IgKGkgPSBfLnNsaWRlQ291bnQ7IGkgPiAoXy5zbGlkZUNvdW50IC1cbiAgICAgICAgICAgICAgICAgICAgICAgIGluZmluaXRlQ291bnQpOyBpIC09IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgc2xpZGVJbmRleCA9IGkgLSAxO1xuICAgICAgICAgICAgICAgICAgICAkKF8uJHNsaWRlc1tzbGlkZUluZGV4XSkuY2xvbmUodHJ1ZSkuYXR0cignaWQnLCAnJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdkYXRhLXNsaWNrLWluZGV4Jywgc2xpZGVJbmRleCAtIF8uc2xpZGVDb3VudClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5wcmVwZW5kVG8oXy4kc2xpZGVUcmFjaykuYWRkQ2xhc3MoJ3NsaWNrLWNsb25lZCcpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBmb3IgKGkgPSAwOyBpIDwgaW5maW5pdGVDb3VudCAgKyBfLnNsaWRlQ291bnQ7IGkgKz0gMSkge1xuICAgICAgICAgICAgICAgICAgICBzbGlkZUluZGV4ID0gaTtcbiAgICAgICAgICAgICAgICAgICAgJChfLiRzbGlkZXNbc2xpZGVJbmRleF0pLmNsb25lKHRydWUpLmF0dHIoJ2lkJywgJycpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1zbGljay1pbmRleCcsIHNsaWRlSW5kZXggKyBfLnNsaWRlQ291bnQpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXBwZW5kVG8oXy4kc2xpZGVUcmFjaykuYWRkQ2xhc3MoJ3NsaWNrLWNsb25lZCcpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1jbG9uZWQnKS5maW5kKCdbaWRdJykuZWFjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgJCh0aGlzKS5hdHRyKCdpZCcsICcnKTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW50ZXJydXB0ID0gZnVuY3Rpb24oIHRvZ2dsZSApIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYoICF0b2dnbGUgKSB7XG4gICAgICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgIH1cbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IHRvZ2dsZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2VsZWN0SGFuZGxlciA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIHZhciB0YXJnZXRFbGVtZW50ID1cbiAgICAgICAgICAgICQoZXZlbnQudGFyZ2V0KS5pcygnLnNsaWNrLXNsaWRlJykgP1xuICAgICAgICAgICAgICAgICQoZXZlbnQudGFyZ2V0KSA6XG4gICAgICAgICAgICAgICAgJChldmVudC50YXJnZXQpLnBhcmVudHMoJy5zbGljay1zbGlkZScpO1xuXG4gICAgICAgIHZhciBpbmRleCA9IHBhcnNlSW50KHRhcmdldEVsZW1lbnQuYXR0cignZGF0YS1zbGljay1pbmRleCcpKTtcblxuICAgICAgICBpZiAoIWluZGV4KSBpbmRleCA9IDA7XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKGluZGV4LCBmYWxzZSwgdHJ1ZSk7XG4gICAgICAgICAgICByZXR1cm47XG5cbiAgICAgICAgfVxuXG4gICAgICAgIF8uc2xpZGVIYW5kbGVyKGluZGV4KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2xpZGVIYW5kbGVyID0gZnVuY3Rpb24oaW5kZXgsIHN5bmMsIGRvbnRBbmltYXRlKSB7XG5cbiAgICAgICAgdmFyIHRhcmdldFNsaWRlLCBhbmltU2xpZGUsIG9sZFNsaWRlLCBzbGlkZUxlZnQsIHRhcmdldExlZnQgPSBudWxsLFxuICAgICAgICAgICAgXyA9IHRoaXMsIG5hdlRhcmdldDtcblxuICAgICAgICBzeW5jID0gc3luYyB8fCBmYWxzZTtcblxuICAgICAgICBpZiAoXy5hbmltYXRpbmcgPT09IHRydWUgJiYgXy5vcHRpb25zLndhaXRGb3JBbmltYXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUgJiYgXy5jdXJyZW50U2xpZGUgPT09IGluZGV4KSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc3luYyA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uYXNOYXZGb3IoaW5kZXgpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGFyZ2V0U2xpZGUgPSBpbmRleDtcbiAgICAgICAgdGFyZ2V0TGVmdCA9IF8uZ2V0TGVmdCh0YXJnZXRTbGlkZSk7XG4gICAgICAgIHNsaWRlTGVmdCA9IF8uZ2V0TGVmdChfLmN1cnJlbnRTbGlkZSk7XG5cbiAgICAgICAgXy5jdXJyZW50TGVmdCA9IF8uc3dpcGVMZWZ0ID09PSBudWxsID8gc2xpZGVMZWZ0IDogXy5zd2lwZUxlZnQ7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IGZhbHNlICYmIChpbmRleCA8IDAgfHwgaW5kZXggPiBfLmdldERvdENvdW50KCkgKiBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLmFuaW1hdGVTbGlkZShzbGlkZUxlZnQsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgJiYgKGluZGV4IDwgMCB8fCBpbmRleCA+IChfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpKSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hbmltYXRlU2xpZGUoc2xpZGVMZWZ0LCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmF1dG9wbGF5ICkge1xuICAgICAgICAgICAgY2xlYXJJbnRlcnZhbChfLmF1dG9QbGF5VGltZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRhcmdldFNsaWRlIDwgMCkge1xuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCkge1xuICAgICAgICAgICAgICAgIGFuaW1TbGlkZSA9IF8uc2xpZGVDb3VudCAtIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSBfLnNsaWRlQ291bnQgKyB0YXJnZXRTbGlkZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmICh0YXJnZXRTbGlkZSA+PSBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSAwO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSB0YXJnZXRTbGlkZSAtIF8uc2xpZGVDb3VudDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGFuaW1TbGlkZSA9IHRhcmdldFNsaWRlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5hbmltYXRpbmcgPSB0cnVlO1xuXG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdiZWZvcmVDaGFuZ2UnLCBbXywgXy5jdXJyZW50U2xpZGUsIGFuaW1TbGlkZV0pO1xuXG4gICAgICAgIG9sZFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG4gICAgICAgIF8uY3VycmVudFNsaWRlID0gYW5pbVNsaWRlO1xuXG4gICAgICAgIF8uc2V0U2xpZGVDbGFzc2VzKF8uY3VycmVudFNsaWRlKTtcblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hc05hdkZvciApIHtcblxuICAgICAgICAgICAgbmF2VGFyZ2V0ID0gXy5nZXROYXZUYXJnZXQoKTtcbiAgICAgICAgICAgIG5hdlRhcmdldCA9IG5hdlRhcmdldC5zbGljaygnZ2V0U2xpY2snKTtcblxuICAgICAgICAgICAgaWYgKCBuYXZUYXJnZXQuc2xpZGVDb3VudCA8PSBuYXZUYXJnZXQub3B0aW9ucy5zbGlkZXNUb1Nob3cgKSB7XG4gICAgICAgICAgICAgICAgbmF2VGFyZ2V0LnNldFNsaWRlQ2xhc3NlcyhfLmN1cnJlbnRTbGlkZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIF8udXBkYXRlRG90cygpO1xuICAgICAgICBfLnVwZGF0ZUFycm93cygpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlKSB7XG5cbiAgICAgICAgICAgICAgICBfLmZhZGVTbGlkZU91dChvbGRTbGlkZSk7XG5cbiAgICAgICAgICAgICAgICBfLmZhZGVTbGlkZShhbmltU2xpZGUsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKGFuaW1TbGlkZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBfLmFuaW1hdGVIZWlnaHQoKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLmFuaW1hdGVTbGlkZSh0YXJnZXRMZWZ0LCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN0YXJ0TG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5oaWRlKCk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cuaGlkZSgpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRkb3RzLmhpZGUoKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVyLmFkZENsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlRGlyZWN0aW9uID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIHhEaXN0LCB5RGlzdCwgciwgc3dpcGVBbmdsZSwgXyA9IHRoaXM7XG5cbiAgICAgICAgeERpc3QgPSBfLnRvdWNoT2JqZWN0LnN0YXJ0WCAtIF8udG91Y2hPYmplY3QuY3VyWDtcbiAgICAgICAgeURpc3QgPSBfLnRvdWNoT2JqZWN0LnN0YXJ0WSAtIF8udG91Y2hPYmplY3QuY3VyWTtcbiAgICAgICAgciA9IE1hdGguYXRhbjIoeURpc3QsIHhEaXN0KTtcblxuICAgICAgICBzd2lwZUFuZ2xlID0gTWF0aC5yb3VuZChyICogMTgwIC8gTWF0aC5QSSk7XG4gICAgICAgIGlmIChzd2lwZUFuZ2xlIDwgMCkge1xuICAgICAgICAgICAgc3dpcGVBbmdsZSA9IDM2MCAtIE1hdGguYWJzKHN3aXBlQW5nbGUpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKChzd2lwZUFuZ2xlIDw9IDQ1KSAmJiAoc3dpcGVBbmdsZSA+PSAwKSkge1xuICAgICAgICAgICAgcmV0dXJuIChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/ICdsZWZ0JyA6ICdyaWdodCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmICgoc3dpcGVBbmdsZSA8PSAzNjApICYmIChzd2lwZUFuZ2xlID49IDMxNSkpIHtcbiAgICAgICAgICAgIHJldHVybiAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAnbGVmdCcgOiAncmlnaHQnKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPj0gMTM1KSAmJiAoc3dpcGVBbmdsZSA8PSAyMjUpKSB7XG4gICAgICAgICAgICByZXR1cm4gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gJ3JpZ2h0JyA6ICdsZWZ0Jyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmICgoc3dpcGVBbmdsZSA+PSAzNSkgJiYgKHN3aXBlQW5nbGUgPD0gMTM1KSkge1xuICAgICAgICAgICAgICAgIHJldHVybiAnZG93bic7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiAndXAnO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuICd2ZXJ0aWNhbCc7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlRW5kID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBzbGlkZUNvdW50LFxuICAgICAgICAgICAgZGlyZWN0aW9uO1xuXG4gICAgICAgIF8uZHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgICAgXy5zd2lwaW5nID0gZmFsc2U7XG5cbiAgICAgICAgaWYgKF8uc2Nyb2xsaW5nKSB7XG4gICAgICAgICAgICBfLnNjcm9sbGluZyA9IGZhbHNlO1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuICAgICAgICBfLnNob3VsZENsaWNrID0gKCBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID4gMTAgKSA/IGZhbHNlIDogdHJ1ZTtcblxuICAgICAgICBpZiAoIF8udG91Y2hPYmplY3QuY3VyWCA9PT0gdW5kZWZpbmVkICkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LmVkZ2VIaXQgPT09IHRydWUgKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignZWRnZScsIFtfLCBfLnN3aXBlRGlyZWN0aW9uKCkgXSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPj0gXy50b3VjaE9iamVjdC5taW5Td2lwZSApIHtcblxuICAgICAgICAgICAgZGlyZWN0aW9uID0gXy5zd2lwZURpcmVjdGlvbigpO1xuXG4gICAgICAgICAgICBzd2l0Y2ggKCBkaXJlY3Rpb24gKSB7XG5cbiAgICAgICAgICAgICAgICBjYXNlICdsZWZ0JzpcbiAgICAgICAgICAgICAgICBjYXNlICdkb3duJzpcblxuICAgICAgICAgICAgICAgICAgICBzbGlkZUNvdW50ID1cbiAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY2hlY2tOYXZpZ2FibGUoIF8uY3VycmVudFNsaWRlICsgXy5nZXRTbGlkZUNvdW50KCkgKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgKyBfLmdldFNsaWRlQ291bnQoKTtcblxuICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnREaXJlY3Rpb24gPSAwO1xuXG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICAgICAgY2FzZSAncmlnaHQnOlxuICAgICAgICAgICAgICAgIGNhc2UgJ3VwJzpcblxuICAgICAgICAgICAgICAgICAgICBzbGlkZUNvdW50ID1cbiAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY2hlY2tOYXZpZ2FibGUoIF8uY3VycmVudFNsaWRlIC0gXy5nZXRTbGlkZUNvdW50KCkgKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgLSBfLmdldFNsaWRlQ291bnQoKTtcblxuICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnREaXJlY3Rpb24gPSAxO1xuXG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICAgICAgZGVmYXVsdDpcblxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmKCBkaXJlY3Rpb24gIT0gJ3ZlcnRpY2FsJyApIHtcblxuICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKCBzbGlkZUNvdW50ICk7XG4gICAgICAgICAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdzd2lwZScsIFtfLCBkaXJlY3Rpb24gXSk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBpZiAoIF8udG91Y2hPYmplY3Quc3RhcnRYICE9PSBfLnRvdWNoT2JqZWN0LmN1clggKSB7XG5cbiAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlciggXy5jdXJyZW50U2xpZGUgKTtcbiAgICAgICAgICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlSGFuZGxlciA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICgoXy5vcHRpb25zLnN3aXBlID09PSBmYWxzZSkgfHwgKCdvbnRvdWNoZW5kJyBpbiBkb2N1bWVudCAmJiBfLm9wdGlvbnMuc3dpcGUgPT09IGZhbHNlKSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5kcmFnZ2FibGUgPT09IGZhbHNlICYmIGV2ZW50LnR5cGUuaW5kZXhPZignbW91c2UnKSAhPT0gLTEpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udG91Y2hPYmplY3QuZmluZ2VyQ291bnQgPSBldmVudC5vcmlnaW5hbEV2ZW50ICYmIGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlcyAhPT0gdW5kZWZpbmVkID9cbiAgICAgICAgICAgIGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlcy5sZW5ndGggOiAxO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3QubWluU3dpcGUgPSBfLmxpc3RXaWR0aCAvIF8ub3B0aW9uc1xuICAgICAgICAgICAgLnRvdWNoVGhyZXNob2xkO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnRvdWNoT2JqZWN0Lm1pblN3aXBlID0gXy5saXN0SGVpZ2h0IC8gXy5vcHRpb25zXG4gICAgICAgICAgICAgICAgLnRvdWNoVGhyZXNob2xkO1xuICAgICAgICB9XG5cbiAgICAgICAgc3dpdGNoIChldmVudC5kYXRhLmFjdGlvbikge1xuXG4gICAgICAgICAgICBjYXNlICdzdGFydCc6XG4gICAgICAgICAgICAgICAgXy5zd2lwZVN0YXJ0KGV2ZW50KTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnbW92ZSc6XG4gICAgICAgICAgICAgICAgXy5zd2lwZU1vdmUoZXZlbnQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlICdlbmQnOlxuICAgICAgICAgICAgICAgIF8uc3dpcGVFbmQoZXZlbnQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVNb3ZlID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBlZGdlV2FzSGl0ID0gZmFsc2UsXG4gICAgICAgICAgICBjdXJMZWZ0LCBzd2lwZURpcmVjdGlvbiwgc3dpcGVMZW5ndGgsIHBvc2l0aW9uT2Zmc2V0LCB0b3VjaGVzLCB2ZXJ0aWNhbFN3aXBlTGVuZ3RoO1xuXG4gICAgICAgIHRvdWNoZXMgPSBldmVudC5vcmlnaW5hbEV2ZW50ICE9PSB1bmRlZmluZWQgPyBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMgOiBudWxsO1xuXG4gICAgICAgIGlmICghXy5kcmFnZ2luZyB8fCBfLnNjcm9sbGluZyB8fCB0b3VjaGVzICYmIHRvdWNoZXMubGVuZ3RoICE9PSAxKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBjdXJMZWZ0ID0gXy5nZXRMZWZ0KF8uY3VycmVudFNsaWRlKTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0LmN1clggPSB0b3VjaGVzICE9PSB1bmRlZmluZWQgPyB0b3VjaGVzWzBdLnBhZ2VYIDogZXZlbnQuY2xpZW50WDtcbiAgICAgICAgXy50b3VjaE9iamVjdC5jdXJZID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlc1swXS5wYWdlWSA6IGV2ZW50LmNsaWVudFk7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA9IE1hdGgucm91bmQoTWF0aC5zcXJ0KFxuICAgICAgICAgICAgTWF0aC5wb3coXy50b3VjaE9iamVjdC5jdXJYIC0gXy50b3VjaE9iamVjdC5zdGFydFgsIDIpKSk7XG5cbiAgICAgICAgdmVydGljYWxTd2lwZUxlbmd0aCA9IE1hdGgucm91bmQoTWF0aC5zcXJ0KFxuICAgICAgICAgICAgTWF0aC5wb3coXy50b3VjaE9iamVjdC5jdXJZIC0gXy50b3VjaE9iamVjdC5zdGFydFksIDIpKSk7XG5cbiAgICAgICAgaWYgKCFfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nICYmICFfLnN3aXBpbmcgJiYgdmVydGljYWxTd2lwZUxlbmd0aCA+IDQpIHtcbiAgICAgICAgICAgIF8uc2Nyb2xsaW5nID0gdHJ1ZTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID0gdmVydGljYWxTd2lwZUxlbmd0aDtcbiAgICAgICAgfVxuXG4gICAgICAgIHN3aXBlRGlyZWN0aW9uID0gXy5zd2lwZURpcmVjdGlvbigpO1xuXG4gICAgICAgIGlmIChldmVudC5vcmlnaW5hbEV2ZW50ICE9PSB1bmRlZmluZWQgJiYgXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA+IDQpIHtcbiAgICAgICAgICAgIF8uc3dpcGluZyA9IHRydWU7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgcG9zaXRpb25PZmZzZXQgPSAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAxIDogLTEpICogKF8udG91Y2hPYmplY3QuY3VyWCA+IF8udG91Y2hPYmplY3Quc3RhcnRYID8gMSA6IC0xKTtcbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHBvc2l0aW9uT2Zmc2V0ID0gXy50b3VjaE9iamVjdC5jdXJZID4gXy50b3VjaE9iamVjdC5zdGFydFkgPyAxIDogLTE7XG4gICAgICAgIH1cblxuXG4gICAgICAgIHN3aXBlTGVuZ3RoID0gXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aDtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0LmVkZ2VIaXQgPSBmYWxzZTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgaWYgKChfLmN1cnJlbnRTbGlkZSA9PT0gMCAmJiBzd2lwZURpcmVjdGlvbiA9PT0gJ3JpZ2h0JykgfHwgKF8uY3VycmVudFNsaWRlID49IF8uZ2V0RG90Q291bnQoKSAmJiBzd2lwZURpcmVjdGlvbiA9PT0gJ2xlZnQnKSkge1xuICAgICAgICAgICAgICAgIHN3aXBlTGVuZ3RoID0gXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCAqIF8ub3B0aW9ucy5lZGdlRnJpY3Rpb247XG4gICAgICAgICAgICAgICAgXy50b3VjaE9iamVjdC5lZGdlSGl0ID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IGN1ckxlZnQgKyBzd2lwZUxlbmd0aCAqIHBvc2l0aW9uT2Zmc2V0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBjdXJMZWZ0ICsgKHN3aXBlTGVuZ3RoICogKF8uJGxpc3QuaGVpZ2h0KCkgLyBfLmxpc3RXaWR0aCkpICogcG9zaXRpb25PZmZzZXQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gY3VyTGVmdCArIHN3aXBlTGVuZ3RoICogcG9zaXRpb25PZmZzZXQ7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUgfHwgXy5vcHRpb25zLnRvdWNoTW92ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLmFuaW1hdGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBudWxsO1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5zZXRDU1MoXy5zd2lwZUxlZnQpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZVN0YXJ0ID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0b3VjaGVzO1xuXG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSB0cnVlO1xuXG4gICAgICAgIGlmIChfLnRvdWNoT2JqZWN0LmZpbmdlckNvdW50ICE9PSAxIHx8IF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZXZlbnQub3JpZ2luYWxFdmVudCAhPT0gdW5kZWZpbmVkICYmIGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlcyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICB0b3VjaGVzID0gZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzWzBdO1xuICAgICAgICB9XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5zdGFydFggPSBfLnRvdWNoT2JqZWN0LmN1clggPSB0b3VjaGVzICE9PSB1bmRlZmluZWQgPyB0b3VjaGVzLnBhZ2VYIDogZXZlbnQuY2xpZW50WDtcbiAgICAgICAgXy50b3VjaE9iamVjdC5zdGFydFkgPSBfLnRvdWNoT2JqZWN0LmN1clkgPSB0b3VjaGVzICE9PSB1bmRlZmluZWQgPyB0b3VjaGVzLnBhZ2VZIDogZXZlbnQuY2xpZW50WTtcblxuICAgICAgICBfLmRyYWdnaW5nID0gdHJ1ZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudW5maWx0ZXJTbGlkZXMgPSBTbGljay5wcm90b3R5cGUuc2xpY2tVbmZpbHRlciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy4kc2xpZGVzQ2FjaGUgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgXy51bmxvYWQoKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZS5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcblxuICAgICAgICAgICAgXy5yZWluaXQoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVubG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICAkKCcuc2xpY2stY2xvbmVkJywgXy4kc2xpZGVyKS5yZW1vdmUoKTtcblxuICAgICAgICBpZiAoXy4kZG90cykge1xuICAgICAgICAgICAgXy4kZG90cy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLiRwcmV2QXJyb3cgJiYgXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5wcmV2QXJyb3cpKSB7XG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy4kbmV4dEFycm93ICYmIF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMubmV4dEFycm93KSkge1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLXNsaWRlIHNsaWNrLWFjdGl2ZSBzbGljay12aXNpYmxlIHNsaWNrLWN1cnJlbnQnKVxuICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ3RydWUnKVxuICAgICAgICAgICAgLmNzcygnd2lkdGgnLCAnJyk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVuc2xpY2sgPSBmdW5jdGlvbihmcm9tQnJlYWtwb2ludCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ3Vuc2xpY2snLCBbXywgZnJvbUJyZWFrcG9pbnRdKTtcbiAgICAgICAgXy5kZXN0cm95KCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVwZGF0ZUFycm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGNlbnRlck9mZnNldDtcblxuICAgICAgICBjZW50ZXJPZmZzZXQgPSBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKTtcblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiZcbiAgICAgICAgICAgIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgJiZcbiAgICAgICAgICAgICFfLm9wdGlvbnMuaW5maW5pdGUgKSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuXG4gICAgICAgICAgICBpZiAoXy5jdXJyZW50U2xpZGUgPT09IDApIHtcblxuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5hZGRDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ3RydWUnKTtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKF8uY3VycmVudFNsaWRlID49IF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgLSAxICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudXBkYXRlRG90cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy4kZG90cyAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICBfLiRkb3RzXG4gICAgICAgICAgICAgICAgLmZpbmQoJ2xpJylcbiAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuZW5kKCk7XG5cbiAgICAgICAgICAgIF8uJGRvdHNcbiAgICAgICAgICAgICAgICAuZmluZCgnbGknKVxuICAgICAgICAgICAgICAgIC5lcShNYXRoLmZsb29yKF8uY3VycmVudFNsaWRlIC8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSlcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudmlzaWJpbGl0eSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcblxuICAgICAgICAgICAgaWYgKCBkb2N1bWVudFtfLmhpZGRlbl0gKSB7XG5cbiAgICAgICAgICAgICAgICBfLmludGVycnVwdGVkID0gdHJ1ZTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICAkLmZuLnNsaWNrID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIG9wdCA9IGFyZ3VtZW50c1swXSxcbiAgICAgICAgICAgIGFyZ3MgPSBBcnJheS5wcm90b3R5cGUuc2xpY2UuY2FsbChhcmd1bWVudHMsIDEpLFxuICAgICAgICAgICAgbCA9IF8ubGVuZ3RoLFxuICAgICAgICAgICAgaSxcbiAgICAgICAgICAgIHJldDtcbiAgICAgICAgZm9yIChpID0gMDsgaSA8IGw7IGkrKykge1xuICAgICAgICAgICAgaWYgKHR5cGVvZiBvcHQgPT0gJ29iamVjdCcgfHwgdHlwZW9mIG9wdCA9PSAndW5kZWZpbmVkJylcbiAgICAgICAgICAgICAgICBfW2ldLnNsaWNrID0gbmV3IFNsaWNrKF9baV0sIG9wdCk7XG4gICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgcmV0ID0gX1tpXS5zbGlja1tvcHRdLmFwcGx5KF9baV0uc2xpY2ssIGFyZ3MpO1xuICAgICAgICAgICAgaWYgKHR5cGVvZiByZXQgIT0gJ3VuZGVmaW5lZCcpIHJldHVybiByZXQ7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIF87XG4gICAgfTtcblxufSkpO1xuIiwiaW1wb3J0ICQgZnJvbSBcImpxdWVyeVwiO1xuaW1wb3J0IFwianF1ZXJ5LXVpL3VpL3dpZGdldHMvdGFic1wiO1xuaW1wb3J0IFwic2xpY2stY2Fyb3VzZWxcIjtcbmltcG9ydCBvYmplY3RGaXRJbWFnZXMgZnJvbSBcIm9iamVjdC1maXQtaW1hZ2VzXCI7XG4vLyBpbXBvcnQgeyBwb2x5ZmlsbCB9IGZyb20gXCJzZWFtbGVzcy1zY3JvbGwtcG9seWZpbGxcIjtcbmltcG9ydCB7IGVsZW1lbnRTY3JvbGxJbnRvVmlldyB9IGZyb20gXCJzZWFtbGVzcy1zY3JvbGwtcG9seWZpbGxcIjtcblxuLy8gJChkb2N1bWVudCkub24oXCJjbGlja1wiLCAnYVtocmVmXj1cIiNcIl0nLCBmdW5jdGlvbiAoZXZlbnQpIHtcbi8vICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuLy8gICAkKFwiaHRtbCwgYm9keVwiKS5hbmltYXRlKFxuLy8gICAgIHtcbi8vICAgICAgIHNjcm9sbFRvcDogJCgkLmF0dHIodGhpcywgXCJocmVmXCIpKS5vZmZzZXQoKS50b3AsXG4vLyAgICAgfSxcbi8vICAgICA1MDBcbi8vICAgKTtcbi8vIH0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoZnVuY3Rpb24gKCkge1xuICAgIG9iamVjdEZpdEltYWdlcygpO1xuICB9KTtcblxuICAkKFwiLmhhbWJ1cmdlclwiKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJCh0aGlzKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gICAgJChcIiNtb2JpbGUtbWVudVwiKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gIH0pO1xuXG4gICQoXCIjc2VhcmNoLWljb24tbW9iaWxlXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICAkKFwiI3NlYXJjaGJhci1tb2JpbGVcIikudG9nZ2xlQ2xhc3MoXCJvcGVuXCIpO1xuICB9KTtcbiAgJChcIi5jcm9zcy1pbWdcIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoXCIubWluaS1wb3B1cFwiKS50b2dnbGVDbGFzcyhcImNsb3NlXCIpO1xuICAgIENvb2tpZXMuc2V0KCdtaW5pX2Jhbm5lcicsIFwidHJ1ZVwiKTtcbiAgfSk7XG5cbiAgLy8gcG9seWZpbGwoKTtcbiAgZWxlbWVudFNjcm9sbEludG9WaWV3KGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjdG9wXCIpLCB7IGJlaGF2aW9yOiBcInNtb290aFwiLCBibG9jazogXCJjZW50ZXJcIiwgaW5saW5lOiBcImNlbnRlclwiIH0pO1xuXG4gICQoJy5zaXplX21vZGFsX2J0bicpLmNsaWNrKGZ1bmN0aW9uKCl7XG4gICAgJCgnLm1vZGFsJykuYWRkQ2xhc3MoJ2JnLWFjdGl2ZScpO1xuICB9KVxuICAkKCcuc2l6ZV9tb2RhbF9jbG9zZScpLmNsaWNrKGZ1bmN0aW9uKCl7XG4gICAgJCgnLm1vZGFsJykucmVtb3ZlQ2xhc3MoJ2JnLWFjdGl2ZScpO1xuICB9KVxuICBcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gIC8vc2xpZGVyIFxuICAkKCcuc2xpY2stZm9yJykuc2xpY2soe1xuICAgIHNsaWRlc1RvU2hvdzogMSxcbiAgICBzbGlkZXNUb1Njcm9sbDogMSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICAgIGZhZGU6IHRydWUsXG4gICAgYXNOYXZGb3I6ICcuc2xpY2stbmF2J1xuICB9KTtcbiAgJCgnLnNsaWNrLW5hdicpLnNsaWNrKHtcbiAgICBzbGlkZXNUb1Nob3c6IDQsXG4gICAgc2xpZGVzVG9TY3JvbGw6IDEsXG4gICAgYXNOYXZGb3I6ICcuc2xpY2stZm9yJyxcbiAgICBkb3RzOiBmYWxzZSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICAgIGZvY3VzT25TZWxlY3Q6IHRydWVcbiAgfSk7XG59KTtcblxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24gKCkge1xuICAkKCcubGFuZGluZy1zbGlkZXInKS5zbGljayh7XG4gICAgZG90czogdHJ1ZSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoJy5zZWFyY2gtYnRuJykuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoJy5hd3Mtc2VhcmNoLWZvcm0nKS50b2dnbGVDbGFzcygnYWN0aXZlJyk7XG4gICAgJCh0aGlzKS50b2dnbGVDbGFzcygnb3BlbicpO1xuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoJyNzaG93LW1vdG8gLmJ1dHRvbicpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICBpZiAoJCgnLm1vdG9yY3ljbGVzJykuaGFzQ2xhc3MoJ29wZW4nKSkge1xuICAgICAgJCgnLm1vdG9yY3ljbGVzJykucmVtb3ZlQ2xhc3MoJ29wZW4nKTtcbiAgICAgICQoJyNzaG93LW1vdG8gLmJ1dHRvbicpLnRleHQoJ1Nob3cgYWxsJyk7XG4gICAgfWVsc2V7XG4gICAgICAkKCcubW90b3JjeWNsZXMnKS5hZGRDbGFzcygnb3BlbicpO1xuICAgICAgJCgnI3Nob3ctbW90byAuYnV0dG9uJykudGV4dCgnSGlkZSBzb21lJyk7XG4gICAgfVxuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoJy5hcmNoaXZlIC5zaWRlYmFyX21lbnUgPiBsaSBiJykuY2xpY2soZnVuY3Rpb24gKGUpIHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgJCgnLnNpZGViYXJfc3VibWVudScpLnRvZ2dsZUNsYXNzKCdvcGVuJyk7XG5cbiAgfSk7XG59KTtcblxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24gKCkge1xuICBjb25zdCBtYXggPSAkKFwiLmlucHV0LXRleHQucXR5XCIpLmF0dHIoXCJtYXhcIik7XG4gICQoXCIuaW5wdXQtdGV4dC5xdHlcIikub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24gKCkge1xuICAgIHZhciB2YWwgPSAkKFwiLmlucHV0LXRleHQucXR5XCIpLnZhbCgpO1xuICAgIC8vY29uc29sZS5sb2cobWF4LCB2YWwpO1xuICAgIGlmICh2YWwgPj0gbWF4KSB7XG4gICAgICBjb25zb2xlLmxvZygnbGVzcyBvciBldmVuJyk7XG4gICAgICAkKFwiLmNoZWNrb3V0LWJ1dHRvblwiKS5yZW1vdmVDbGFzcyhcImRpc2FibGVkXCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zb2xlLmxvZygnbW9yZScpO1xuICAgICAgJChcIi5jaGVja291dC1idXR0b25cIikuYWRkQ2xhc3MoXCJkaXNhYmxlZFwiKTtcbiAgICB9XG4gIH0pO1xufSk7XG5cblxuJChcIiNicmFuZHNcIikuY2hhbmdlKGZ1bmN0aW9uICgpIHtcbiAgdmFyIGJyYW5kcyA9ICQoXCIjYnJhbmRzXCIpLnZhbCgpO1xuICB2YXIgdHlwZXMgPSAkKFwiI3R5cGVzIHNlbGVjdFwiKS52YWwoKTtcbiAgdmFyIHllYXJzID0gJChcIiN5ZWFycyBzZWxlY3RcIikudmFsKCk7XG4gIC8vY29uc29sZS50YWJsZShzdWJqZWN0cywgdHlwZXMpO1xuXG4gIHZhciBkYXRhID0ge1xuICAgIGFjdGlvbjogXCJmaWx0ZXJfcGFydHNfYnJhbmRzXCIsXG4gICAgYnJhbmRzOiBicmFuZHMsXG4gICAgdHlwZXM6IHR5cGVzLFxuICAgIHllYXJzLCB5ZWFyc1xuICB9O1xuICAkLmFqYXgoe1xuICAgIHVybDogYWpheF9vYmplY3QuYWpheF91cmwsXG4gICAgZGF0YVR5cGUgOiBcImpzb25cIixcbiAgICBkYXRhOiBkYXRhLFxuICAgIHR5cGU6IFwiUE9TVFwiLFxuICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChkYXRhKSB7XG4gICAgICAvL2NvbnNvbGUudGFibGUoZGF0YS50eXBlcyk7XG4gICAgICB2YXIgdHlwZXMgPSAnPHNlbGVjdCBuYW1lPVwidHlwZXNcIiBpZD1cInR5cGVzXCI+PG9wdGlvbiB2YWx1ZT1cIlwiPkFsbCBUeXBlczwvb3B0aW9uPic7XG4gICAgICBmb3IgKGxldCB0eXBlIGluIGRhdGEudHlwZXMpIHtcbiAgICAgICAgdHlwZXMgKz0gYDxvcHRpb24gdmFsdWU9XCIke3R5cGV9XCI+JHtkYXRhLnR5cGVzW3R5cGVdfTwvb3B0aW9uPmA7XG4gICAgICB9XG4gICAgICB0eXBlcyArPSAnPC9zZWxlY3Q+JztcbiAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuZmlsdGVyLXR5cGVzXCIpLmlubmVySFRNTCA9IHR5cGVzO1xuICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5maWx0ZXIteWVhcnNcIikuaW5uZXJIVE1MID0gXCJcIjtcbiAgICAgIH1cbiAgfSk7XG59KTtcblxuJChcIiN0eXBlc1wiKS5jaGFuZ2UoZnVuY3Rpb24gKCkge1xuICB2YXIgYnJhbmRzID0gJChcIiNicmFuZHNcIikudmFsKCk7XG4gIHZhciB0eXBlcyA9ICQoXCIjdHlwZXMgc2VsZWN0XCIpLnZhbCgpO1xuICB2YXIgeWVhcnMgPSAkKFwiI3llYXJzIHNlbGVjdFwiKS52YWwoKTtcbiAgLy9jb25zb2xlLnRhYmxlKHN1YmplY3RzLCB0eXBlcyk7XG5cbiAgdmFyIGRhdGEgPSB7XG4gICAgYWN0aW9uOiBcImZpbHRlcl9wYXJ0c190eXBlc1wiLFxuICAgIGJyYW5kczogYnJhbmRzLFxuICAgIHR5cGVzOiB0eXBlcyxcbiAgICB5ZWFycywgeWVhcnNcbiAgfTtcbiAgJC5hamF4KHtcbiAgICB1cmw6IGFqYXhfb2JqZWN0LmFqYXhfdXJsLFxuICAgIGRhdGE6IGRhdGEsXG4gICAgZGF0YVR5cGUgOiBcImpzb25cIixcbiAgICB0eXBlOiBcIlBPU1RcIixcbiAgICBzdWNjZXNzOiBmdW5jdGlvbiAoZGF0YSkge1xuICAgICAgLy9jb25zb2xlLnRhYmxlKGRhdGEueWVhcnMpO1xuICAgICAgdmFyIHllYXJzID0gJzxzZWxlY3QgbmFtZT1cInllYXJzXCIgaWQ9XCJ5ZWFyc1wiPjxvcHRpb24gdmFsdWU9XCJcIj5BbGwgWWVhcnM8L29wdGlvbj4nO1xuICAgICAgZm9yIChsZXQgeWVhciBpbiBkYXRhLnllYXJzKSB7XG4gICAgICAgIHllYXJzICs9IGA8b3B0aW9uIHZhbHVlPVwiJHt5ZWFyfVwiPiR7ZGF0YS55ZWFyc1t5ZWFyXX08L29wdGlvbj5gO1xuICAgICAgfVxuICAgICAgeWVhcnMgKz0gJzwvc2VsZWN0Pic7XG4gICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmZpbHRlci15ZWFyc1wiKS5pbm5lckhUTUwgPSB5ZWFycztcbiAgICB9LFxuICB9KTtcbn0pO1xuXG4kKFwiI3llYXJzXCIpLmNoYW5nZShmdW5jdGlvbiAoKSB7XG4gIHZhciBicmFuZHMgPSAkKFwiI2JyYW5kc1wiKS52YWwoKTtcbiAgdmFyIHR5cGVzID0gJChcIiN0eXBlcyBzZWxlY3RcIikudmFsKCk7XG4gIHZhciB5ZWFycyA9ICQoXCIjeWVhcnMgc2VsZWN0XCIpLnZhbCgpO1xuICAkKCcucGFydHMtZmluZGVyLWNvbnRlbnQnKS5hZGRDbGFzcygnbG9hZGluZy1iYWNrZ3JvdW5kJyk7XG5cbiAgdmFyIGRhdGEgPSB7XG4gICAgYWN0aW9uOiBcImZpbHRlcl9wYXJ0c195ZWFyc1wiLFxuICAgIGJyYW5kczogYnJhbmRzLFxuICAgIHR5cGVzOiB0eXBlcyxcbiAgICB5ZWFycywgeWVhcnNcbiAgfTtcbiAgJC5hamF4KHtcbiAgICB1cmw6IGFqYXhfb2JqZWN0LmFqYXhfdXJsLFxuICAgIGRhdGE6IGRhdGEsXG4gICAgdHlwZTogXCJQT1NUXCIsXG4gICAgc3VjY2VzczogZnVuY3Rpb24gKGRhdGEpIHtcbiAgICAgIGlmIChkYXRhKSB7XG4gICAgICAgIHdpbmRvdy5sb2NhdGlvbi5ocmVmID0gZGF0YTtcbiAgICAgIH1cbiAgICAgICAgaWYgKGRhdGEuaW5kZXhPZihcImh0dHBzOi8vXCIpID49IDApIHtcbiAgICAgICAgICB3aW5kb3cubG9jYXRpb24uaHJlZiA9IGRhdGE7XHRcbiAgICAgICAgfSBlbHNlIHsgICAgXG4gICAgICAgICAgICAgIGFsZXJ0KGRhdGEpO1x0XG4gICAgICAgIH1cblxuICAgIH0sXG4gIH0pO1xufSk7IiwibW9kdWxlLmV4cG9ydHMgPSBqUXVlcnk7Il0sInNvdXJjZVJvb3QiOiIifQ==