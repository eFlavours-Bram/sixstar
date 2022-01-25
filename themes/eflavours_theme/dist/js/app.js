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

module.exports = __webpack_require__(/*! /Users/nicolasvanhuynegem/Local Sites/sixstarracing/app/public/wp-content/themes/eflavours_theme/src/js/app.js */"./src/js/app.js");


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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS9rZXljb2RlLmpzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9qcXVlcnktdWkvdWkvc2FmZS1hY3RpdmUtZWxlbWVudC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3VuaXF1ZS1pZC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3ZlcnNpb24uanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXQuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXRzL3RhYnMuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL29iamVjdC1maXQtaW1hZ2VzL2Rpc3Qvb2ZpLmNvbW1vbi1qcy5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvc2xpY2stY2Fyb3VzZWwvc2xpY2svc2xpY2suanMiLCJ3ZWJwYWNrOi8vLy4vc3JjL2pzL2FwcC5qcyIsIndlYnBhY2s6Ly8vZXh0ZXJuYWwgXCJqUXVlcnlcIiJdLCJuYW1lcyI6WyJmYWN0b3J5IiwiZGVmaW5lIiwiJCIsInVpIiwia2V5Q29kZSIsIkJBQ0tTUEFDRSIsIkNPTU1BIiwiREVMRVRFIiwiRE9XTiIsIkVORCIsIkVOVEVSIiwiRVNDQVBFIiwiSE9NRSIsIkxFRlQiLCJQQUdFX0RPV04iLCJQQUdFX1VQIiwiUEVSSU9EIiwiUklHSFQiLCJTUEFDRSIsIlRBQiIsIlVQIiwic2FmZUFjdGl2ZUVsZW1lbnQiLCJkb2N1bWVudCIsImFjdGl2ZUVsZW1lbnQiLCJlcnJvciIsImJvZHkiLCJub2RlTmFtZSIsImZuIiwiZXh0ZW5kIiwidW5pcXVlSWQiLCJ1dWlkIiwiZWFjaCIsImlkIiwicmVtb3ZlVW5pcXVlSWQiLCJ0ZXN0IiwicmVtb3ZlQXR0ciIsInZlcnNpb24iLCJ3aWRnZXRVdWlkIiwid2lkZ2V0SGFzT3duUHJvcGVydHkiLCJBcnJheSIsInByb3RvdHlwZSIsImhhc093blByb3BlcnR5Iiwid2lkZ2V0U2xpY2UiLCJzbGljZSIsImNsZWFuRGF0YSIsIm9yaWciLCJlbGVtcyIsImV2ZW50cyIsImVsZW0iLCJpIiwiX2RhdGEiLCJyZW1vdmUiLCJ0cmlnZ2VySGFuZGxlciIsIndpZGdldCIsIm5hbWUiLCJiYXNlIiwiZXhpc3RpbmdDb25zdHJ1Y3RvciIsImNvbnN0cnVjdG9yIiwiYmFzZVByb3RvdHlwZSIsInByb3hpZWRQcm90b3R5cGUiLCJuYW1lc3BhY2UiLCJzcGxpdCIsImZ1bGxOYW1lIiwiV2lkZ2V0IiwiaXNBcnJheSIsImFwcGx5IiwiY29uY2F0IiwiZXhwciIsInBzZXVkb3MiLCJ0b0xvd2VyQ2FzZSIsImRhdGEiLCJvcHRpb25zIiwiZWxlbWVudCIsIl9jcmVhdGVXaWRnZXQiLCJhcmd1bWVudHMiLCJsZW5ndGgiLCJfcHJvdG8iLCJfY2hpbGRDb25zdHJ1Y3RvcnMiLCJwcm9wIiwidmFsdWUiLCJfc3VwZXIiLCJfc3VwZXJBcHBseSIsImFyZ3MiLCJfX3N1cGVyIiwiX19zdXBlckFwcGx5IiwicmV0dXJuVmFsdWUiLCJ3aWRnZXRFdmVudFByZWZpeCIsIndpZGdldE5hbWUiLCJ3aWRnZXRGdWxsTmFtZSIsImNoaWxkIiwiY2hpbGRQcm90b3R5cGUiLCJwdXNoIiwiYnJpZGdlIiwidGFyZ2V0IiwiaW5wdXQiLCJjYWxsIiwiaW5wdXRJbmRleCIsImlucHV0TGVuZ3RoIiwia2V5IiwidW5kZWZpbmVkIiwiaXNQbGFpbk9iamVjdCIsIm9iamVjdCIsImlzTWV0aG9kQ2FsbCIsIm1ldGhvZFZhbHVlIiwiaW5zdGFuY2UiLCJjaGFyQXQiLCJqcXVlcnkiLCJwdXNoU3RhY2siLCJnZXQiLCJvcHRpb24iLCJfaW5pdCIsImRlZmF1bHRFbGVtZW50IiwiY2xhc3NlcyIsImRpc2FibGVkIiwiY3JlYXRlIiwiZXZlbnROYW1lc3BhY2UiLCJiaW5kaW5ncyIsImhvdmVyYWJsZSIsImZvY3VzYWJsZSIsImNsYXNzZXNFbGVtZW50TG9va3VwIiwiX29uIiwiZXZlbnQiLCJkZXN0cm95Iiwic3R5bGUiLCJvd25lckRvY3VtZW50Iiwid2luZG93IiwiZGVmYXVsdFZpZXciLCJwYXJlbnRXaW5kb3ciLCJfZ2V0Q3JlYXRlT3B0aW9ucyIsIl9jcmVhdGUiLCJfc2V0T3B0aW9uRGlzYWJsZWQiLCJfdHJpZ2dlciIsIl9nZXRDcmVhdGVFdmVudERhdGEiLCJub29wIiwidGhhdCIsIl9kZXN0cm95IiwiX3JlbW92ZUNsYXNzIiwib2ZmIiwicmVtb3ZlRGF0YSIsInBhcnRzIiwiY3VyT3B0aW9uIiwic2hpZnQiLCJwb3AiLCJfc2V0T3B0aW9ucyIsIl9zZXRPcHRpb24iLCJfc2V0T3B0aW9uQ2xhc3NlcyIsImNsYXNzS2V5IiwiZWxlbWVudHMiLCJjdXJyZW50RWxlbWVudHMiLCJhZGRDbGFzcyIsIl9jbGFzc2VzIiwia2V5cyIsImFkZCIsIl90b2dnbGVDbGFzcyIsImVuYWJsZSIsImRpc2FibGUiLCJmdWxsIiwiYmluZFJlbW92ZUV2ZW50IiwiXyIsImlzVHJhY2tlZCIsIm1hcCIsInNvbWUiLCJpcyIsInByb2Nlc3NDbGFzc1N0cmluZyIsImNoZWNrT3B0aW9uIiwiY3VycmVudCIsInVuaXF1ZVNvcnQiLCJub3QiLCJtYXRjaCIsImV4dHJhIiwiam9pbiIsIl91bnRyYWNrQ2xhc3Nlc0VsZW1lbnQiLCJpbkFycmF5IiwiX29mZiIsIl9hZGRDbGFzcyIsInRvZ2dsZUNsYXNzIiwic3VwcHJlc3NEaXNhYmxlZENoZWNrIiwiaGFuZGxlcnMiLCJkZWxlZ2F0ZUVsZW1lbnQiLCJoYW5kbGVyIiwiaGFuZGxlclByb3h5IiwiaGFzQ2xhc3MiLCJndWlkIiwiZXZlbnROYW1lIiwic2VsZWN0b3IiLCJvbiIsIl9kZWxheSIsImRlbGF5Iiwic2V0VGltZW91dCIsIl9ob3ZlcmFibGUiLCJtb3VzZWVudGVyIiwiY3VycmVudFRhcmdldCIsIm1vdXNlbGVhdmUiLCJfZm9jdXNhYmxlIiwiZm9jdXNpbiIsImZvY3Vzb3V0IiwidHlwZSIsImNhbGxiYWNrIiwiRXZlbnQiLCJvcmlnaW5hbEV2ZW50IiwidHJpZ2dlciIsImlzRGVmYXVsdFByZXZlbnRlZCIsInNob3ciLCJoaWRlIiwibWV0aG9kIiwiZGVmYXVsdEVmZmVjdCIsImVmZmVjdCIsImhhc09wdGlvbnMiLCJlZmZlY3ROYW1lIiwiZHVyYXRpb24iLCJpc0VtcHR5T2JqZWN0IiwiY29tcGxldGUiLCJlZmZlY3RzIiwiZWFzaW5nIiwicXVldWUiLCJuZXh0IiwiYWN0aXZlIiwiY29sbGFwc2libGUiLCJoZWlnaHRTdHlsZSIsImFjdGl2YXRlIiwiYmVmb3JlQWN0aXZhdGUiLCJiZWZvcmVMb2FkIiwibG9hZCIsIl9pc0xvY2FsIiwicmhhc2giLCJhbmNob3IiLCJhbmNob3JVcmwiLCJsb2NhdGlvblVybCIsImhyZWYiLCJyZXBsYWNlIiwibG9jYXRpb24iLCJkZWNvZGVVUklDb21wb25lbnQiLCJoYXNoIiwicnVubmluZyIsIl9wcm9jZXNzVGFicyIsIl9pbml0aWFsQWN0aXZlIiwidGFicyIsImZpbHRlciIsImxpIiwiaW5kZXgiLCJzb3J0IiwiYW5jaG9ycyIsIl9maW5kQWN0aXZlIiwiX3JlZnJlc2giLCJsb2NhdGlvbkhhc2giLCJzdWJzdHJpbmciLCJ0YWIiLCJhdHRyIiwiZXEiLCJwYW5lbCIsIl9nZXRQYW5lbEZvclRhYiIsIl90YWJLZXlkb3duIiwiZm9jdXNlZFRhYiIsImNsb3Nlc3QiLCJzZWxlY3RlZEluZGV4IiwiZ29pbmdGb3J3YXJkIiwiX2hhbmRsZVBhZ2VOYXYiLCJwcmV2ZW50RGVmYXVsdCIsImNsZWFyVGltZW91dCIsImFjdGl2YXRpbmciLCJfYWN0aXZhdGUiLCJfZm9jdXNOZXh0VGFiIiwiY3RybEtleSIsIm1ldGFLZXkiLCJfcGFuZWxLZXlkb3duIiwiYWx0S2V5IiwiX2ZpbmROZXh0VGFiIiwibGFzdFRhYkluZGV4IiwiY29uc3RyYWluIiwiX3NldHVwRXZlbnRzIiwiX3NldHVwSGVpZ2h0U3R5bGUiLCJfc2FuaXRpemVTZWxlY3RvciIsInJlZnJlc2giLCJsaXMiLCJ0YWJsaXN0IiwiY2hpbGRyZW4iLCJjb250YWlucyIsIk1hdGgiLCJtYXgiLCJ0YWJJbmRleCIsInBhbmVscyIsInByZXZUYWJzIiwicHJldkFuY2hvcnMiLCJwcmV2UGFuZWxzIiwiX2dldExpc3QiLCJibHVyIiwiZmluZCIsInJvbGUiLCJwYW5lbElkIiwiYW5jaG9ySWQiLCJvcmlnaW5hbEFyaWFDb250cm9scyIsIl9jcmVhdGVQYW5lbCIsImluc2VydEFmdGVyIiwiY3VycmVudEl0ZW0iLCJjbGljayIsImtleWRvd24iLCJtYXhIZWlnaHQiLCJwYXJlbnQiLCJoZWlnaHQiLCJvdXRlckhlaWdodCIsInNpYmxpbmdzIiwicG9zaXRpb24iLCJjc3MiLCJpbm5lckhlaWdodCIsIl9ldmVudEhhbmRsZXIiLCJjbGlja2VkSXNBY3RpdmUiLCJjb2xsYXBzaW5nIiwidG9TaG93IiwidG9IaWRlIiwiZXZlbnREYXRhIiwib2xkVGFiIiwib2xkUGFuZWwiLCJuZXdUYWIiLCJuZXdQYW5lbCIsInhociIsImFib3J0IiwiX3RvZ2dsZSIsIl9zaG93IiwiX2hpZGUiLCJfZ2V0SW5kZXgiLCJlc2NhcGVTZWxlY3RvciIsInByZXYiLCJudW0iLCJtZXJnZSIsImpxWEhSIiwic3RhdHVzIiwic3RvcCIsImFqYXgiLCJfYWpheFNldHRpbmdzIiwic3RhdHVzVGV4dCIsImRvbmUiLCJyZXNwb25zZSIsImh0bWwiLCJmYWlsIiwidXJsIiwiYmVmb3JlU2VuZCIsInNldHRpbmdzIiwiYWpheFNldHRpbmdzIiwidWlCYWNrQ29tcGF0IiwiT0ZJIiwicHJvcFJlZ2V4IiwidGVzdEltZyIsIkltYWdlIiwic3VwcG9ydHNPYmplY3RGaXQiLCJzdXBwb3J0c09iamVjdFBvc2l0aW9uIiwic3VwcG9ydHNPRkkiLCJzdXBwb3J0c0N1cnJlbnRTcmMiLCJjdXJyZW50U3JjIiwibmF0aXZlR2V0QXR0cmlidXRlIiwiZ2V0QXR0cmlidXRlIiwibmF0aXZlU2V0QXR0cmlidXRlIiwic2V0QXR0cmlidXRlIiwiYXV0b01vZGVFbmFibGVkIiwiY3JlYXRlUGxhY2Vob2xkZXIiLCJ3IiwiaCIsInBvbHlmaWxsQ3VycmVudFNyYyIsImVsIiwic3Jjc2V0IiwicGljdHVyZWZpbGwiLCJwZiIsIm5zIiwiZXZhbGVkIiwiZmlsbEltZyIsInJlc2VsZWN0IiwiY3VyU3JjIiwic3VwcG9ydGVkIiwic3JjIiwiZ2V0U3R5bGUiLCJnZXRDb21wdXRlZFN0eWxlIiwiZm9udEZhbWlseSIsInBhcnNlZCIsInByb3BzIiwiZXhlYyIsInNldFBsYWNlaG9sZGVyIiwiaW1nIiwid2lkdGgiLCJwbGFjZWhvbGRlciIsIm9uSW1hZ2VSZWFkeSIsIm5hdHVyYWxXaWR0aCIsImZpeE9uZSIsIm9maSIsInNraXBUZXN0IiwibmF0dXJhbEhlaWdodCIsImtlZXBTcmNVc2FibGUiLCJlcnIiLCJjb25zb2xlIiwid2FybiIsImJhY2tncm91bmRJbWFnZSIsImJhY2tncm91bmRQb3NpdGlvbiIsImJhY2tncm91bmRSZXBlYXQiLCJiYWNrZ3JvdW5kT3JpZ2luIiwiYmFja2dyb3VuZFNpemUiLCJkZXNjcmlwdG9ycyIsInNldCIsIk9iamVjdCIsImRlZmluZVByb3BlcnR5Iiwic3MiLCJoaWphY2tBdHRyaWJ1dGVzIiwiZ2V0T2ZpSW1hZ2VNYXliZSIsIkhUTUxJbWFnZUVsZW1lbnQiLCJTdHJpbmciLCJmaXgiLCJpbWdzIiwib3B0cyIsInN0YXJ0QXV0b01vZGUiLCJnZXRFbGVtZW50c0J5VGFnTmFtZSIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJhZGRFdmVudExpc3RlbmVyIiwiZSIsInRhZ05hbWUiLCJ3YXRjaE1RIiwiYmluZCIsIm1vZHVsZSIsImV4cG9ydHMiLCJTbGljayIsImluc3RhbmNlVWlkIiwiZGF0YVNldHRpbmdzIiwiZGVmYXVsdHMiLCJhY2Nlc3NpYmlsaXR5IiwiYWRhcHRpdmVIZWlnaHQiLCJhcHBlbmRBcnJvd3MiLCJhcHBlbmREb3RzIiwiYXJyb3dzIiwiYXNOYXZGb3IiLCJwcmV2QXJyb3ciLCJuZXh0QXJyb3ciLCJhdXRvcGxheSIsImF1dG9wbGF5U3BlZWQiLCJjZW50ZXJNb2RlIiwiY2VudGVyUGFkZGluZyIsImNzc0Vhc2UiLCJjdXN0b21QYWdpbmciLCJzbGlkZXIiLCJ0ZXh0IiwiZG90cyIsImRvdHNDbGFzcyIsImRyYWdnYWJsZSIsImVkZ2VGcmljdGlvbiIsImZhZGUiLCJmb2N1c09uU2VsZWN0IiwiZm9jdXNPbkNoYW5nZSIsImluZmluaXRlIiwiaW5pdGlhbFNsaWRlIiwibGF6eUxvYWQiLCJtb2JpbGVGaXJzdCIsInBhdXNlT25Ib3ZlciIsInBhdXNlT25Gb2N1cyIsInBhdXNlT25Eb3RzSG92ZXIiLCJyZXNwb25kVG8iLCJyZXNwb25zaXZlIiwicm93cyIsInJ0bCIsInNsaWRlIiwic2xpZGVzUGVyUm93Iiwic2xpZGVzVG9TaG93Iiwic2xpZGVzVG9TY3JvbGwiLCJzcGVlZCIsInN3aXBlIiwic3dpcGVUb1NsaWRlIiwidG91Y2hNb3ZlIiwidG91Y2hUaHJlc2hvbGQiLCJ1c2VDU1MiLCJ1c2VUcmFuc2Zvcm0iLCJ2YXJpYWJsZVdpZHRoIiwidmVydGljYWwiLCJ2ZXJ0aWNhbFN3aXBpbmciLCJ3YWl0Rm9yQW5pbWF0ZSIsInpJbmRleCIsImluaXRpYWxzIiwiYW5pbWF0aW5nIiwiZHJhZ2dpbmciLCJhdXRvUGxheVRpbWVyIiwiY3VycmVudERpcmVjdGlvbiIsImN1cnJlbnRMZWZ0IiwiY3VycmVudFNsaWRlIiwiZGlyZWN0aW9uIiwiJGRvdHMiLCJsaXN0V2lkdGgiLCJsaXN0SGVpZ2h0IiwibG9hZEluZGV4IiwiJG5leHRBcnJvdyIsIiRwcmV2QXJyb3ciLCJzY3JvbGxpbmciLCJzbGlkZUNvdW50Iiwic2xpZGVXaWR0aCIsIiRzbGlkZVRyYWNrIiwiJHNsaWRlcyIsInNsaWRpbmciLCJzbGlkZU9mZnNldCIsInN3aXBlTGVmdCIsInN3aXBpbmciLCIkbGlzdCIsInRvdWNoT2JqZWN0IiwidHJhbnNmb3Jtc0VuYWJsZWQiLCJ1bnNsaWNrZWQiLCJhY3RpdmVCcmVha3BvaW50IiwiYW5pbVR5cGUiLCJhbmltUHJvcCIsImJyZWFrcG9pbnRzIiwiYnJlYWtwb2ludFNldHRpbmdzIiwiY3NzVHJhbnNpdGlvbnMiLCJmb2N1c3NlZCIsImludGVycnVwdGVkIiwiaGlkZGVuIiwicGF1c2VkIiwicG9zaXRpb25Qcm9wIiwicm93Q291bnQiLCJzaG91bGRDbGljayIsIiRzbGlkZXIiLCIkc2xpZGVzQ2FjaGUiLCJ0cmFuc2Zvcm1UeXBlIiwidHJhbnNpdGlvblR5cGUiLCJ2aXNpYmlsaXR5Q2hhbmdlIiwid2luZG93V2lkdGgiLCJ3aW5kb3dUaW1lciIsIm9yaWdpbmFsU2V0dGluZ3MiLCJtb3pIaWRkZW4iLCJ3ZWJraXRIaWRkZW4iLCJhdXRvUGxheSIsInByb3h5IiwiYXV0b1BsYXlDbGVhciIsImF1dG9QbGF5SXRlcmF0b3IiLCJjaGFuZ2VTbGlkZSIsImNsaWNrSGFuZGxlciIsInNlbGVjdEhhbmRsZXIiLCJzZXRQb3NpdGlvbiIsInN3aXBlSGFuZGxlciIsImRyYWdIYW5kbGVyIiwia2V5SGFuZGxlciIsImh0bWxFeHByIiwicmVnaXN0ZXJCcmVha3BvaW50cyIsImluaXQiLCJhY3RpdmF0ZUFEQSIsImFkZFNsaWRlIiwic2xpY2tBZGQiLCJtYXJrdXAiLCJhZGRCZWZvcmUiLCJ1bmxvYWQiLCJhcHBlbmRUbyIsImluc2VydEJlZm9yZSIsInByZXBlbmRUbyIsImRldGFjaCIsImFwcGVuZCIsInJlaW5pdCIsImFuaW1hdGVIZWlnaHQiLCJ0YXJnZXRIZWlnaHQiLCJhbmltYXRlIiwiYW5pbWF0ZVNsaWRlIiwidGFyZ2V0TGVmdCIsImFuaW1Qcm9wcyIsImxlZnQiLCJ0b3AiLCJhbmltU3RhcnQiLCJzdGVwIiwibm93IiwiY2VpbCIsImFwcGx5VHJhbnNpdGlvbiIsImRpc2FibGVUcmFuc2l0aW9uIiwiZ2V0TmF2VGFyZ2V0Iiwic2xpY2siLCJzbGlkZUhhbmRsZXIiLCJ0cmFuc2l0aW9uIiwic2V0SW50ZXJ2YWwiLCJjbGVhckludGVydmFsIiwic2xpZGVUbyIsImJ1aWxkQXJyb3dzIiwicmVtb3ZlQ2xhc3MiLCJidWlsZERvdHMiLCJkb3QiLCJnZXREb3RDb3VudCIsImZpcnN0IiwiYnVpbGRPdXQiLCJ3cmFwQWxsIiwid3JhcCIsInNldHVwSW5maW5pdGUiLCJ1cGRhdGVEb3RzIiwic2V0U2xpZGVDbGFzc2VzIiwiYnVpbGRSb3dzIiwiYSIsImIiLCJjIiwibmV3U2xpZGVzIiwibnVtT2ZTbGlkZXMiLCJvcmlnaW5hbFNsaWRlcyIsInNsaWRlc1BlclNlY3Rpb24iLCJjcmVhdGVEb2N1bWVudEZyYWdtZW50IiwiY3JlYXRlRWxlbWVudCIsInJvdyIsImFwcGVuZENoaWxkIiwiZW1wdHkiLCJjaGVja1Jlc3BvbnNpdmUiLCJpbml0aWFsIiwiZm9yY2VVcGRhdGUiLCJicmVha3BvaW50IiwidGFyZ2V0QnJlYWtwb2ludCIsInJlc3BvbmRUb1dpZHRoIiwidHJpZ2dlckJyZWFrcG9pbnQiLCJzbGlkZXJXaWR0aCIsImlubmVyV2lkdGgiLCJtaW4iLCJ1bnNsaWNrIiwiZG9udEFuaW1hdGUiLCIkdGFyZ2V0IiwiaW5kZXhPZmZzZXQiLCJ1bmV2ZW5PZmZzZXQiLCJtZXNzYWdlIiwiY2hlY2tOYXZpZ2FibGUiLCJuYXZpZ2FibGVzIiwicHJldk5hdmlnYWJsZSIsImdldE5hdmlnYWJsZUluZGV4ZXMiLCJuIiwiY2xlYW5VcEV2ZW50cyIsImludGVycnVwdCIsInZpc2liaWxpdHkiLCJjbGVhblVwU2xpZGVFdmVudHMiLCJvcmllbnRhdGlvbkNoYW5nZSIsInJlc2l6ZSIsImNsZWFuVXBSb3dzIiwic3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uIiwic3RvcFByb3BhZ2F0aW9uIiwiZmFkZVNsaWRlIiwic2xpZGVJbmRleCIsIm9wYWNpdHkiLCJmYWRlU2xpZGVPdXQiLCJmaWx0ZXJTbGlkZXMiLCJzbGlja0ZpbHRlciIsImZvY3VzSGFuZGxlciIsIiRzZiIsImdldEN1cnJlbnQiLCJzbGlja0N1cnJlbnRTbGlkZSIsImJyZWFrUG9pbnQiLCJjb3VudGVyIiwicGFnZXJRdHkiLCJnZXRMZWZ0IiwidmVydGljYWxIZWlnaHQiLCJ2ZXJ0aWNhbE9mZnNldCIsInRhcmdldFNsaWRlIiwiY29lZiIsImZsb29yIiwib2Zmc2V0TGVmdCIsIm91dGVyV2lkdGgiLCJnZXRPcHRpb24iLCJzbGlja0dldE9wdGlvbiIsImluZGV4ZXMiLCJnZXRTbGljayIsImdldFNsaWRlQ291bnQiLCJzbGlkZXNUcmF2ZXJzZWQiLCJzd2lwZWRTbGlkZSIsImNlbnRlck9mZnNldCIsImFicyIsImdvVG8iLCJzbGlja0dvVG8iLCJwYXJzZUludCIsImNyZWF0aW9uIiwic2V0UHJvcHMiLCJzdGFydExvYWQiLCJsb2FkU2xpZGVyIiwiaW5pdGlhbGl6ZUV2ZW50cyIsInVwZGF0ZUFycm93cyIsImluaXRBREEiLCJudW1Eb3RHcm91cHMiLCJ0YWJDb250cm9sSW5kZXhlcyIsInZhbCIsInNsaWRlQ29udHJvbEluZGV4IiwiaW5kZXhPZiIsImFyaWFCdXR0b25Db250cm9sIiwibWFwcGVkU2xpZGVJbmRleCIsImVuZCIsImluaXRBcnJvd0V2ZW50cyIsImluaXREb3RFdmVudHMiLCJpbml0U2xpZGVFdmVudHMiLCJhY3Rpb24iLCJpbml0VUkiLCJsb2FkUmFuZ2UiLCJjbG9uZVJhbmdlIiwicmFuZ2VTdGFydCIsInJhbmdlRW5kIiwibG9hZEltYWdlcyIsImltYWdlc1Njb3BlIiwiaW1hZ2UiLCJpbWFnZVNvdXJjZSIsImltYWdlU3JjU2V0IiwiaW1hZ2VTaXplcyIsImltYWdlVG9Mb2FkIiwib25sb2FkIiwib25lcnJvciIsInByZXZTbGlkZSIsIm5leHRTbGlkZSIsInByb2dyZXNzaXZlTGF6eUxvYWQiLCJzbGlja05leHQiLCJwYXVzZSIsInNsaWNrUGF1c2UiLCJwbGF5Iiwic2xpY2tQbGF5IiwicG9zdFNsaWRlIiwiJGN1cnJlbnRTbGlkZSIsImZvY3VzIiwic2xpY2tQcmV2IiwidHJ5Q291bnQiLCIkaW1nc1RvTG9hZCIsImluaXRpYWxpemluZyIsImxhc3RWaXNpYmxlSW5kZXgiLCJjdXJyZW50QnJlYWtwb2ludCIsImwiLCJyZXNwb25zaXZlU2V0dGluZ3MiLCJzcGxpY2UiLCJ3aW5kb3dEZWxheSIsInJlbW92ZVNsaWRlIiwic2xpY2tSZW1vdmUiLCJyZW1vdmVCZWZvcmUiLCJyZW1vdmVBbGwiLCJzZXRDU1MiLCJwb3NpdGlvblByb3BzIiwieCIsInkiLCJzZXREaW1lbnNpb25zIiwicGFkZGluZyIsIm9mZnNldCIsInNldEZhZGUiLCJyaWdodCIsInNldEhlaWdodCIsInNldE9wdGlvbiIsInNsaWNrU2V0T3B0aW9uIiwiaXRlbSIsIm9wdCIsImJvZHlTdHlsZSIsIldlYmtpdFRyYW5zaXRpb24iLCJNb3pUcmFuc2l0aW9uIiwibXNUcmFuc2l0aW9uIiwiT1RyYW5zZm9ybSIsInBlcnNwZWN0aXZlUHJvcGVydHkiLCJ3ZWJraXRQZXJzcGVjdGl2ZSIsIk1velRyYW5zZm9ybSIsIk1velBlcnNwZWN0aXZlIiwid2Via2l0VHJhbnNmb3JtIiwibXNUcmFuc2Zvcm0iLCJ0cmFuc2Zvcm0iLCJhbGxTbGlkZXMiLCJyZW1haW5kZXIiLCJldmVuQ29lZiIsImluZmluaXRlQ291bnQiLCJjbG9uZSIsInRvZ2dsZSIsInRhcmdldEVsZW1lbnQiLCJwYXJlbnRzIiwic3luYyIsImFuaW1TbGlkZSIsIm9sZFNsaWRlIiwic2xpZGVMZWZ0IiwibmF2VGFyZ2V0Iiwic3dpcGVEaXJlY3Rpb24iLCJ4RGlzdCIsInlEaXN0IiwiciIsInN3aXBlQW5nbGUiLCJzdGFydFgiLCJjdXJYIiwic3RhcnRZIiwiY3VyWSIsImF0YW4yIiwicm91bmQiLCJQSSIsInN3aXBlRW5kIiwic3dpcGVMZW5ndGgiLCJlZGdlSGl0IiwibWluU3dpcGUiLCJmaW5nZXJDb3VudCIsInRvdWNoZXMiLCJzd2lwZVN0YXJ0Iiwic3dpcGVNb3ZlIiwiZWRnZVdhc0hpdCIsImN1ckxlZnQiLCJwb3NpdGlvbk9mZnNldCIsInZlcnRpY2FsU3dpcGVMZW5ndGgiLCJwYWdlWCIsImNsaWVudFgiLCJwYWdlWSIsImNsaWVudFkiLCJzcXJ0IiwicG93IiwidW5maWx0ZXJTbGlkZXMiLCJzbGlja1VuZmlsdGVyIiwiZnJvbUJyZWFrcG9pbnQiLCJyZXQiLCJzY3JvbGxUb3AiLCJyZWFkeSIsIm9iamVjdEZpdEltYWdlcyIsIkNvb2tpZXMiXSwibWFwcGluZ3MiOiI7UUFBQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTs7O1FBR0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBLDBDQUEwQyxnQ0FBZ0M7UUFDMUU7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQSx3REFBd0Qsa0JBQWtCO1FBQzFFO1FBQ0EsaURBQWlELGNBQWM7UUFDL0Q7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBLHlDQUF5QyxpQ0FBaUM7UUFDMUUsZ0hBQWdILG1CQUFtQixFQUFFO1FBQ3JJO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0EsMkJBQTJCLDBCQUEwQixFQUFFO1FBQ3ZELGlDQUFpQyxlQUFlO1FBQ2hEO1FBQ0E7UUFDQTs7UUFFQTtRQUNBLHNEQUFzRCwrREFBK0Q7O1FBRXJIO1FBQ0E7OztRQUdBO1FBQ0E7Ozs7Ozs7Ozs7OztBQ2xGQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFFQSxDQUFFLFVBQVVBLE9BQVYsRUFBb0I7QUFDckI7O0FBRUEsTUFBSyxJQUFMLEVBQWtEO0FBRWpEO0FBQ0FDLHFDQUFRLENBQUUsMkNBQUYsRUFBWSw4RUFBWixDQUFGLG9DQUE2QkQsT0FBN0I7QUFBQTtBQUFBO0FBQUEsb0dBQU47QUFDQSxHQUpELE1BSU8sRUFJTjtBQUNELENBWkQsRUFZSyxVQUFVRSxDQUFWLEVBQWM7QUFDbkI7O0FBRUEsU0FBT0EsQ0FBQyxDQUFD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RCxDQUFzQjZLLFdBQXRCLENBQWtDLFFBQWxDO0FBQ0QsR0FGRDtBQUdELENBSkQsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUMxQ0Esd0IiLCJmaWxlIjoiYXBwLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgS2V5Y29kZSAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogS2V5Y29kZVxuLy8+Pmdyb3VwOiBDb3JlXG4vLz4+ZGVzY3JpcHRpb246IFByb3ZpZGUga2V5Y29kZXMgYXMga2V5bmFtZXNcbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS9qUXVlcnkudWkua2V5Q29kZS9cblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG5yZXR1cm4gJC51aS5rZXlDb2RlID0ge1xuXHRCQUNLU1BBQ0U6IDgsXG5cdENPTU1BOiAxODgsXG5cdERFTEVURTogNDYsXG5cdERPV046IDQwLFxuXHRFTkQ6IDM1LFxuXHRFTlRFUjogMTMsXG5cdEVTQ0FQRTogMjcsXG5cdEhPTUU6IDM2LFxuXHRMRUZUOiAzNyxcblx0UEFHRV9ET1dOOiAzNCxcblx0UEFHRV9VUDogMzMsXG5cdFBFUklPRDogMTkwLFxuXHRSSUdIVDogMzksXG5cdFNQQUNFOiAzMixcblx0VEFCOiA5LFxuXHRVUDogMzhcbn07XG5cbn0gKTtcbiIsIiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxucmV0dXJuICQudWkuc2FmZUFjdGl2ZUVsZW1lbnQgPSBmdW5jdGlvbiggZG9jdW1lbnQgKSB7XG5cdHZhciBhY3RpdmVFbGVtZW50O1xuXG5cdC8vIFN1cHBvcnQ6IElFIDkgb25seVxuXHQvLyBJRTkgdGhyb3dzIGFuIFwiVW5zcGVjaWZpZWQgZXJyb3JcIiBhY2Nlc3NpbmcgZG9jdW1lbnQuYWN0aXZlRWxlbWVudCBmcm9tIGFuIDxpZnJhbWU+XG5cdHRyeSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ7XG5cdH0gY2F0Y2ggKCBlcnJvciApIHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYm9keTtcblx0fVxuXG5cdC8vIFN1cHBvcnQ6IElFIDkgLSAxMSBvbmx5XG5cdC8vIElFIG1heSByZXR1cm4gbnVsbCBpbnN0ZWFkIG9mIGFuIGVsZW1lbnRcblx0Ly8gSW50ZXJlc3RpbmdseSwgdGhpcyBvbmx5IHNlZW1zIHRvIG9jY3VyIHdoZW4gTk9UIGluIGFuIGlmcmFtZVxuXHRpZiAoICFhY3RpdmVFbGVtZW50ICkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5ib2R5O1xuXHR9XG5cblx0Ly8gU3VwcG9ydDogSUUgMTEgb25seVxuXHQvLyBJRTExIHJldHVybnMgYSBzZWVtaW5nbHkgZW1wdHkgb2JqZWN0IGluIHNvbWUgY2FzZXMgd2hlbiBhY2Nlc3Npbmdcblx0Ly8gZG9jdW1lbnQuYWN0aXZlRWxlbWVudCBmcm9tIGFuIDxpZnJhbWU+XG5cdGlmICggIWFjdGl2ZUVsZW1lbnQubm9kZU5hbWUgKSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmJvZHk7XG5cdH1cblxuXHRyZXR1cm4gYWN0aXZlRWxlbWVudDtcbn07XG5cbn0gKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIFVuaXF1ZSBJRCAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogdW5pcXVlSWRcbi8vPj5ncm91cDogQ29yZVxuLy8+PmRlc2NyaXB0aW9uOiBGdW5jdGlvbnMgdG8gZ2VuZXJhdGUgYW5kIHJlbW92ZSB1bmlxdWVJZCdzXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20vdW5pcXVlSWQvXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxucmV0dXJuICQuZm4uZXh0ZW5kKCB7XG5cdHVuaXF1ZUlkOiAoIGZ1bmN0aW9uKCkge1xuXHRcdHZhciB1dWlkID0gMDtcblxuXHRcdHJldHVybiBmdW5jdGlvbigpIHtcblx0XHRcdHJldHVybiB0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRpZiAoICF0aGlzLmlkICkge1xuXHRcdFx0XHRcdHRoaXMuaWQgPSBcInVpLWlkLVwiICsgKCArK3V1aWQgKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdH07XG5cdH0gKSgpLFxuXG5cdHJlbW92ZVVuaXF1ZUlkOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdGlmICggL151aS1pZC1cXGQrJC8udGVzdCggdGhpcy5pZCApICkge1xuXHRcdFx0XHQkKCB0aGlzICkucmVtb3ZlQXR0ciggXCJpZFwiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9XG59ICk7XG5cbn0gKTtcbiIsIiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxuJC51aSA9ICQudWkgfHwge307XG5cbnJldHVybiAkLnVpLnZlcnNpb24gPSBcIjEuMTMuMFwiO1xuXG59ICk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBXaWRnZXQgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IFdpZGdldFxuLy8+Pmdyb3VwOiBDb3JlXG4vLz4+ZGVzY3JpcHRpb246IFByb3ZpZGVzIGEgZmFjdG9yeSBmb3IgY3JlYXRpbmcgc3RhdGVmdWwgd2lkZ2V0cyB3aXRoIGEgY29tbW9uIEFQSS5cbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS9qUXVlcnkud2lkZ2V0L1xuLy8+PmRlbW9zOiBodHRwOi8vanF1ZXJ5dWkuY29tL3dpZGdldC9cblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG52YXIgd2lkZ2V0VXVpZCA9IDA7XG52YXIgd2lkZ2V0SGFzT3duUHJvcGVydHkgPSBBcnJheS5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgd2lkZ2V0U2xpY2UgPSBBcnJheS5wcm90b3R5cGUuc2xpY2U7XG5cbiQuY2xlYW5EYXRhID0gKCBmdW5jdGlvbiggb3JpZyApIHtcblx0cmV0dXJuIGZ1bmN0aW9uKCBlbGVtcyApIHtcblx0XHR2YXIgZXZlbnRzLCBlbGVtLCBpO1xuXHRcdGZvciAoIGkgPSAwOyAoIGVsZW0gPSBlbGVtc1sgaSBdICkgIT0gbnVsbDsgaSsrICkge1xuXG5cdFx0XHQvLyBPbmx5IHRyaWdnZXIgcmVtb3ZlIHdoZW4gbmVjZXNzYXJ5IHRvIHNhdmUgdGltZVxuXHRcdFx0ZXZlbnRzID0gJC5fZGF0YSggZWxlbSwgXCJldmVudHNcIiApO1xuXHRcdFx0aWYgKCBldmVudHMgJiYgZXZlbnRzLnJlbW92ZSApIHtcblx0XHRcdFx0JCggZWxlbSApLnRyaWdnZXJIYW5kbGVyKCBcInJlbW92ZVwiICk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdG9yaWcoIGVsZW1zICk7XG5cdH07XG59ICkoICQuY2xlYW5EYXRhICk7XG5cbiQud2lkZ2V0ID0gZnVuY3Rpb24oIG5hbWUsIGJhc2UsIHByb3RvdHlwZSApIHtcblx0dmFyIGV4aXN0aW5nQ29uc3RydWN0b3IsIGNvbnN0cnVjdG9yLCBiYXNlUHJvdG90eXBlO1xuXG5cdC8vIFByb3hpZWRQcm90b3R5cGUgYWxsb3dzIHRoZSBwcm92aWRlZCBwcm90b3R5cGUgdG8gcmVtYWluIHVubW9kaWZpZWRcblx0Ly8gc28gdGhhdCBpdCBjYW4gYmUgdXNlZCBhcyBhIG1peGluIGZvciBtdWx0aXBsZSB3aWRnZXRzICgjODg3Nilcblx0dmFyIHByb3hpZWRQcm90b3R5cGUgPSB7fTtcblxuXHR2YXIgbmFtZXNwYWNlID0gbmFtZS5zcGxpdCggXCIuXCIgKVsgMCBdO1xuXHRuYW1lID0gbmFtZS5zcGxpdCggXCIuXCIgKVsgMSBdO1xuXHR2YXIgZnVsbE5hbWUgPSBuYW1lc3BhY2UgKyBcIi1cIiArIG5hbWU7XG5cblx0aWYgKCAhcHJvdG90eXBlICkge1xuXHRcdHByb3RvdHlwZSA9IGJhc2U7XG5cdFx0YmFzZSA9ICQuV2lkZ2V0O1xuXHR9XG5cblx0aWYgKCBBcnJheS5pc0FycmF5KCBwcm90b3R5cGUgKSApIHtcblx0XHRwcm90b3R5cGUgPSAkLmV4dGVuZC5hcHBseSggbnVsbCwgWyB7fSBdLmNvbmNhdCggcHJvdG90eXBlICkgKTtcblx0fVxuXG5cdC8vIENyZWF0ZSBzZWxlY3RvciBmb3IgcGx1Z2luXG5cdCQuZXhwci5wc2V1ZG9zWyBmdWxsTmFtZS50b0xvd2VyQ2FzZSgpIF0gPSBmdW5jdGlvbiggZWxlbSApIHtcblx0XHRyZXR1cm4gISEkLmRhdGEoIGVsZW0sIGZ1bGxOYW1lICk7XG5cdH07XG5cblx0JFsgbmFtZXNwYWNlIF0gPSAkWyBuYW1lc3BhY2UgXSB8fCB7fTtcblx0ZXhpc3RpbmdDb25zdHJ1Y3RvciA9ICRbIG5hbWVzcGFjZSBdWyBuYW1lIF07XG5cdGNvbnN0cnVjdG9yID0gJFsgbmFtZXNwYWNlIF1bIG5hbWUgXSA9IGZ1bmN0aW9uKCBvcHRpb25zLCBlbGVtZW50ICkge1xuXG5cdFx0Ly8gQWxsb3cgaW5zdGFudGlhdGlvbiB3aXRob3V0IFwibmV3XCIga2V5d29yZFxuXHRcdGlmICggIXRoaXMuX2NyZWF0ZVdpZGdldCApIHtcblx0XHRcdHJldHVybiBuZXcgY29uc3RydWN0b3IoIG9wdGlvbnMsIGVsZW1lbnQgKTtcblx0XHR9XG5cblx0XHQvLyBBbGxvdyBpbnN0YW50aWF0aW9uIHdpdGhvdXQgaW5pdGlhbGl6aW5nIGZvciBzaW1wbGUgaW5oZXJpdGFuY2Vcblx0XHQvLyBtdXN0IHVzZSBcIm5ld1wiIGtleXdvcmQgKHRoZSBjb2RlIGFib3ZlIGFsd2F5cyBwYXNzZXMgYXJncylcblx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLl9jcmVhdGVXaWRnZXQoIG9wdGlvbnMsIGVsZW1lbnQgKTtcblx0XHR9XG5cdH07XG5cblx0Ly8gRXh0ZW5kIHdpdGggdGhlIGV4aXN0aW5nIGNvbnN0cnVjdG9yIHRvIGNhcnJ5IG92ZXIgYW55IHN0YXRpYyBwcm9wZXJ0aWVzXG5cdCQuZXh0ZW5kKCBjb25zdHJ1Y3RvciwgZXhpc3RpbmdDb25zdHJ1Y3Rvciwge1xuXHRcdHZlcnNpb246IHByb3RvdHlwZS52ZXJzaW9uLFxuXG5cdFx0Ly8gQ29weSB0aGUgb2JqZWN0IHVzZWQgdG8gY3JlYXRlIHRoZSBwcm90b3R5cGUgaW4gY2FzZSB3ZSBuZWVkIHRvXG5cdFx0Ly8gcmVkZWZpbmUgdGhlIHdpZGdldCBsYXRlclxuXHRcdF9wcm90bzogJC5leHRlbmQoIHt9LCBwcm90b3R5cGUgKSxcblxuXHRcdC8vIFRyYWNrIHdpZGdldHMgdGhhdCBpbmhlcml0IGZyb20gdGhpcyB3aWRnZXQgaW4gY2FzZSB0aGlzIHdpZGdldCBpc1xuXHRcdC8vIHJlZGVmaW5lZCBhZnRlciBhIHdpZGdldCBpbmhlcml0cyBmcm9tIGl0XG5cdFx0X2NoaWxkQ29uc3RydWN0b3JzOiBbXVxuXHR9ICk7XG5cblx0YmFzZVByb3RvdHlwZSA9IG5ldyBiYXNlKCk7XG5cblx0Ly8gV2UgbmVlZCB0byBtYWtlIHRoZSBvcHRpb25zIGhhc2ggYSBwcm9wZXJ0eSBkaXJlY3RseSBvbiB0aGUgbmV3IGluc3RhbmNlXG5cdC8vIG90aGVyd2lzZSB3ZSdsbCBtb2RpZnkgdGhlIG9wdGlvbnMgaGFzaCBvbiB0aGUgcHJvdG90eXBlIHRoYXQgd2UncmVcblx0Ly8gaW5oZXJpdGluZyBmcm9tXG5cdGJhc2VQcm90b3R5cGUub3B0aW9ucyA9ICQud2lkZ2V0LmV4dGVuZCgge30sIGJhc2VQcm90b3R5cGUub3B0aW9ucyApO1xuXHQkLmVhY2goIHByb3RvdHlwZSwgZnVuY3Rpb24oIHByb3AsIHZhbHVlICkge1xuXHRcdGlmICggdHlwZW9mIHZhbHVlICE9PSBcImZ1bmN0aW9uXCIgKSB7XG5cdFx0XHRwcm94aWVkUHJvdG90eXBlWyBwcm9wIF0gPSB2YWx1ZTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0cHJveGllZFByb3RvdHlwZVsgcHJvcCBdID0gKCBmdW5jdGlvbigpIHtcblx0XHRcdGZ1bmN0aW9uIF9zdXBlcigpIHtcblx0XHRcdFx0cmV0dXJuIGJhc2UucHJvdG90eXBlWyBwcm9wIF0uYXBwbHkoIHRoaXMsIGFyZ3VtZW50cyApO1xuXHRcdFx0fVxuXG5cdFx0XHRmdW5jdGlvbiBfc3VwZXJBcHBseSggYXJncyApIHtcblx0XHRcdFx0cmV0dXJuIGJhc2UucHJvdG90eXBlWyBwcm9wIF0uYXBwbHkoIHRoaXMsIGFyZ3MgKTtcblx0XHRcdH1cblxuXHRcdFx0cmV0dXJuIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR2YXIgX19zdXBlciA9IHRoaXMuX3N1cGVyO1xuXHRcdFx0XHR2YXIgX19zdXBlckFwcGx5ID0gdGhpcy5fc3VwZXJBcHBseTtcblx0XHRcdFx0dmFyIHJldHVyblZhbHVlO1xuXG5cdFx0XHRcdHRoaXMuX3N1cGVyID0gX3N1cGVyO1xuXHRcdFx0XHR0aGlzLl9zdXBlckFwcGx5ID0gX3N1cGVyQXBwbHk7XG5cblx0XHRcdFx0cmV0dXJuVmFsdWUgPSB2YWx1ZS5hcHBseSggdGhpcywgYXJndW1lbnRzICk7XG5cblx0XHRcdFx0dGhpcy5fc3VwZXIgPSBfX3N1cGVyO1xuXHRcdFx0XHR0aGlzLl9zdXBlckFwcGx5ID0gX19zdXBlckFwcGx5O1xuXG5cdFx0XHRcdHJldHVybiByZXR1cm5WYWx1ZTtcblx0XHRcdH07XG5cdFx0fSApKCk7XG5cdH0gKTtcblx0Y29uc3RydWN0b3IucHJvdG90eXBlID0gJC53aWRnZXQuZXh0ZW5kKCBiYXNlUHJvdG90eXBlLCB7XG5cblx0XHQvLyBUT0RPOiByZW1vdmUgc3VwcG9ydCBmb3Igd2lkZ2V0RXZlbnRQcmVmaXhcblx0XHQvLyBhbHdheXMgdXNlIHRoZSBuYW1lICsgYSBjb2xvbiBhcyB0aGUgcHJlZml4LCBlLmcuLCBkcmFnZ2FibGU6c3RhcnRcblx0XHQvLyBkb24ndCBwcmVmaXggZm9yIHdpZGdldHMgdGhhdCBhcmVuJ3QgRE9NLWJhc2VkXG5cdFx0d2lkZ2V0RXZlbnRQcmVmaXg6IGV4aXN0aW5nQ29uc3RydWN0b3IgPyAoIGJhc2VQcm90b3R5cGUud2lkZ2V0RXZlbnRQcmVmaXggfHwgbmFtZSApIDogbmFtZVxuXHR9LCBwcm94aWVkUHJvdG90eXBlLCB7XG5cdFx0Y29uc3RydWN0b3I6IGNvbnN0cnVjdG9yLFxuXHRcdG5hbWVzcGFjZTogbmFtZXNwYWNlLFxuXHRcdHdpZGdldE5hbWU6IG5hbWUsXG5cdFx0d2lkZ2V0RnVsbE5hbWU6IGZ1bGxOYW1lXG5cdH0gKTtcblxuXHQvLyBJZiB0aGlzIHdpZGdldCBpcyBiZWluZyByZWRlZmluZWQgdGhlbiB3ZSBuZWVkIHRvIGZpbmQgYWxsIHdpZGdldHMgdGhhdFxuXHQvLyBhcmUgaW5oZXJpdGluZyBmcm9tIGl0IGFuZCByZWRlZmluZSBhbGwgb2YgdGhlbSBzbyB0aGF0IHRoZXkgaW5oZXJpdCBmcm9tXG5cdC8vIHRoZSBuZXcgdmVyc2lvbiBvZiB0aGlzIHdpZGdldC4gV2UncmUgZXNzZW50aWFsbHkgdHJ5aW5nIHRvIHJlcGxhY2Ugb25lXG5cdC8vIGxldmVsIGluIHRoZSBwcm90b3R5cGUgY2hhaW4uXG5cdGlmICggZXhpc3RpbmdDb25zdHJ1Y3RvciApIHtcblx0XHQkLmVhY2goIGV4aXN0aW5nQ29uc3RydWN0b3IuX2NoaWxkQ29uc3RydWN0b3JzLCBmdW5jdGlvbiggaSwgY2hpbGQgKSB7XG5cdFx0XHR2YXIgY2hpbGRQcm90b3R5cGUgPSBjaGlsZC5wcm90b3R5cGU7XG5cblx0XHRcdC8vIFJlZGVmaW5lIHRoZSBjaGlsZCB3aWRnZXQgdXNpbmcgdGhlIHNhbWUgcHJvdG90eXBlIHRoYXQgd2FzXG5cdFx0XHQvLyBvcmlnaW5hbGx5IHVzZWQsIGJ1dCBpbmhlcml0IGZyb20gdGhlIG5ldyB2ZXJzaW9uIG9mIHRoZSBiYXNlXG5cdFx0XHQkLndpZGdldCggY2hpbGRQcm90b3R5cGUubmFtZXNwYWNlICsgXCIuXCIgKyBjaGlsZFByb3RvdHlwZS53aWRnZXROYW1lLCBjb25zdHJ1Y3Rvcixcblx0XHRcdFx0Y2hpbGQuX3Byb3RvICk7XG5cdFx0fSApO1xuXG5cdFx0Ly8gUmVtb3ZlIHRoZSBsaXN0IG9mIGV4aXN0aW5nIGNoaWxkIGNvbnN0cnVjdG9ycyBmcm9tIHRoZSBvbGQgY29uc3RydWN0b3Jcblx0XHQvLyBzbyB0aGUgb2xkIGNoaWxkIGNvbnN0cnVjdG9ycyBjYW4gYmUgZ2FyYmFnZSBjb2xsZWN0ZWRcblx0XHRkZWxldGUgZXhpc3RpbmdDb25zdHJ1Y3Rvci5fY2hpbGRDb25zdHJ1Y3RvcnM7XG5cdH0gZWxzZSB7XG5cdFx0YmFzZS5fY2hpbGRDb25zdHJ1Y3RvcnMucHVzaCggY29uc3RydWN0b3IgKTtcblx0fVxuXG5cdCQud2lkZ2V0LmJyaWRnZSggbmFtZSwgY29uc3RydWN0b3IgKTtcblxuXHRyZXR1cm4gY29uc3RydWN0b3I7XG59O1xuXG4kLndpZGdldC5leHRlbmQgPSBmdW5jdGlvbiggdGFyZ2V0ICkge1xuXHR2YXIgaW5wdXQgPSB3aWRnZXRTbGljZS5jYWxsKCBhcmd1bWVudHMsIDEgKTtcblx0dmFyIGlucHV0SW5kZXggPSAwO1xuXHR2YXIgaW5wdXRMZW5ndGggPSBpbnB1dC5sZW5ndGg7XG5cdHZhciBrZXk7XG5cdHZhciB2YWx1ZTtcblxuXHRmb3IgKCA7IGlucHV0SW5kZXggPCBpbnB1dExlbmd0aDsgaW5wdXRJbmRleCsrICkge1xuXHRcdGZvciAoIGtleSBpbiBpbnB1dFsgaW5wdXRJbmRleCBdICkge1xuXHRcdFx0dmFsdWUgPSBpbnB1dFsgaW5wdXRJbmRleCBdWyBrZXkgXTtcblx0XHRcdGlmICggd2lkZ2V0SGFzT3duUHJvcGVydHkuY2FsbCggaW5wdXRbIGlucHV0SW5kZXggXSwga2V5ICkgJiYgdmFsdWUgIT09IHVuZGVmaW5lZCApIHtcblxuXHRcdFx0XHQvLyBDbG9uZSBvYmplY3RzXG5cdFx0XHRcdGlmICggJC5pc1BsYWluT2JqZWN0KCB2YWx1ZSApICkge1xuXHRcdFx0XHRcdHRhcmdldFsga2V5IF0gPSAkLmlzUGxhaW5PYmplY3QoIHRhcmdldFsga2V5IF0gKSA/XG5cdFx0XHRcdFx0XHQkLndpZGdldC5leHRlbmQoIHt9LCB0YXJnZXRbIGtleSBdLCB2YWx1ZSApIDpcblxuXHRcdFx0XHRcdFx0Ly8gRG9uJ3QgZXh0ZW5kIHN0cmluZ3MsIGFycmF5cywgZXRjLiB3aXRoIG9iamVjdHNcblx0XHRcdFx0XHRcdCQud2lkZ2V0LmV4dGVuZCgge30sIHZhbHVlICk7XG5cblx0XHRcdFx0Ly8gQ29weSBldmVyeXRoaW5nIGVsc2UgYnkgcmVmZXJlbmNlXG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0dGFyZ2V0WyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiB0YXJnZXQ7XG59O1xuXG4kLndpZGdldC5icmlkZ2UgPSBmdW5jdGlvbiggbmFtZSwgb2JqZWN0ICkge1xuXHR2YXIgZnVsbE5hbWUgPSBvYmplY3QucHJvdG90eXBlLndpZGdldEZ1bGxOYW1lIHx8IG5hbWU7XG5cdCQuZm5bIG5hbWUgXSA9IGZ1bmN0aW9uKCBvcHRpb25zICkge1xuXHRcdHZhciBpc01ldGhvZENhbGwgPSB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJzdHJpbmdcIjtcblx0XHR2YXIgYXJncyA9IHdpZGdldFNsaWNlLmNhbGwoIGFyZ3VtZW50cywgMSApO1xuXHRcdHZhciByZXR1cm5WYWx1ZSA9IHRoaXM7XG5cblx0XHRpZiAoIGlzTWV0aG9kQ2FsbCApIHtcblxuXHRcdFx0Ly8gSWYgdGhpcyBpcyBhbiBlbXB0eSBjb2xsZWN0aW9uLCB3ZSBuZWVkIHRvIGhhdmUgdGhlIGluc3RhbmNlIG1ldGhvZFxuXHRcdFx0Ly8gcmV0dXJuIHVuZGVmaW5lZCBpbnN0ZWFkIG9mIHRoZSBqUXVlcnkgaW5zdGFuY2Vcblx0XHRcdGlmICggIXRoaXMubGVuZ3RoICYmIG9wdGlvbnMgPT09IFwiaW5zdGFuY2VcIiApIHtcblx0XHRcdFx0cmV0dXJuVmFsdWUgPSB1bmRlZmluZWQ7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRcdHZhciBtZXRob2RWYWx1ZTtcblx0XHRcdFx0XHR2YXIgaW5zdGFuY2UgPSAkLmRhdGEoIHRoaXMsIGZ1bGxOYW1lICk7XG5cblx0XHRcdFx0XHRpZiAoIG9wdGlvbnMgPT09IFwiaW5zdGFuY2VcIiApIHtcblx0XHRcdFx0XHRcdHJldHVyblZhbHVlID0gaW5zdGFuY2U7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0aWYgKCAhaW5zdGFuY2UgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJC5lcnJvciggXCJjYW5ub3QgY2FsbCBtZXRob2RzIG9uIFwiICsgbmFtZSArXG5cdFx0XHRcdFx0XHRcdFwiIHByaW9yIHRvIGluaXRpYWxpemF0aW9uOyBcIiArXG5cdFx0XHRcdFx0XHRcdFwiYXR0ZW1wdGVkIHRvIGNhbGwgbWV0aG9kICdcIiArIG9wdGlvbnMgKyBcIidcIiApO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdGlmICggdHlwZW9mIGluc3RhbmNlWyBvcHRpb25zIF0gIT09IFwiZnVuY3Rpb25cIiB8fFxuXHRcdFx0XHRcdFx0b3B0aW9ucy5jaGFyQXQoIDAgKSA9PT0gXCJfXCIgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJC5lcnJvciggXCJubyBzdWNoIG1ldGhvZCAnXCIgKyBvcHRpb25zICsgXCInIGZvciBcIiArIG5hbWUgK1xuXHRcdFx0XHRcdFx0XHRcIiB3aWRnZXQgaW5zdGFuY2VcIiApO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdG1ldGhvZFZhbHVlID0gaW5zdGFuY2VbIG9wdGlvbnMgXS5hcHBseSggaW5zdGFuY2UsIGFyZ3MgKTtcblxuXHRcdFx0XHRcdGlmICggbWV0aG9kVmFsdWUgIT09IGluc3RhbmNlICYmIG1ldGhvZFZhbHVlICE9PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm5WYWx1ZSA9IG1ldGhvZFZhbHVlICYmIG1ldGhvZFZhbHVlLmpxdWVyeSA/XG5cdFx0XHRcdFx0XHRcdHJldHVyblZhbHVlLnB1c2hTdGFjayggbWV0aG9kVmFsdWUuZ2V0KCkgKSA6XG5cdFx0XHRcdFx0XHRcdG1ldGhvZFZhbHVlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXHRcdH0gZWxzZSB7XG5cblx0XHRcdC8vIEFsbG93IG11bHRpcGxlIGhhc2hlcyB0byBiZSBwYXNzZWQgb24gaW5pdFxuXHRcdFx0aWYgKCBhcmdzLmxlbmd0aCApIHtcblx0XHRcdFx0b3B0aW9ucyA9ICQud2lkZ2V0LmV4dGVuZC5hcHBseSggbnVsbCwgWyBvcHRpb25zIF0uY29uY2F0KCBhcmdzICkgKTtcblx0XHRcdH1cblxuXHRcdFx0dGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dmFyIGluc3RhbmNlID0gJC5kYXRhKCB0aGlzLCBmdWxsTmFtZSApO1xuXHRcdFx0XHRpZiAoIGluc3RhbmNlICkge1xuXHRcdFx0XHRcdGluc3RhbmNlLm9wdGlvbiggb3B0aW9ucyB8fCB7fSApO1xuXHRcdFx0XHRcdGlmICggaW5zdGFuY2UuX2luaXQgKSB7XG5cdFx0XHRcdFx0XHRpbnN0YW5jZS5faW5pdCgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHQkLmRhdGEoIHRoaXMsIGZ1bGxOYW1lLCBuZXcgb2JqZWN0KCBvcHRpb25zLCB0aGlzICkgKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdH1cblxuXHRcdHJldHVybiByZXR1cm5WYWx1ZTtcblx0fTtcbn07XG5cbiQuV2lkZ2V0ID0gZnVuY3Rpb24oIC8qIG9wdGlvbnMsIGVsZW1lbnQgKi8gKSB7fTtcbiQuV2lkZ2V0Ll9jaGlsZENvbnN0cnVjdG9ycyA9IFtdO1xuXG4kLldpZGdldC5wcm90b3R5cGUgPSB7XG5cdHdpZGdldE5hbWU6IFwid2lkZ2V0XCIsXG5cdHdpZGdldEV2ZW50UHJlZml4OiBcIlwiLFxuXHRkZWZhdWx0RWxlbWVudDogXCI8ZGl2PlwiLFxuXG5cdG9wdGlvbnM6IHtcblx0XHRjbGFzc2VzOiB7fSxcblx0XHRkaXNhYmxlZDogZmFsc2UsXG5cblx0XHQvLyBDYWxsYmFja3Ncblx0XHRjcmVhdGU6IG51bGxcblx0fSxcblxuXHRfY3JlYXRlV2lkZ2V0OiBmdW5jdGlvbiggb3B0aW9ucywgZWxlbWVudCApIHtcblx0XHRlbGVtZW50ID0gJCggZWxlbWVudCB8fCB0aGlzLmRlZmF1bHRFbGVtZW50IHx8IHRoaXMgKVsgMCBdO1xuXHRcdHRoaXMuZWxlbWVudCA9ICQoIGVsZW1lbnQgKTtcblx0XHR0aGlzLnV1aWQgPSB3aWRnZXRVdWlkKys7XG5cdFx0dGhpcy5ldmVudE5hbWVzcGFjZSA9IFwiLlwiICsgdGhpcy53aWRnZXROYW1lICsgdGhpcy51dWlkO1xuXG5cdFx0dGhpcy5iaW5kaW5ncyA9ICQoKTtcblx0XHR0aGlzLmhvdmVyYWJsZSA9ICQoKTtcblx0XHR0aGlzLmZvY3VzYWJsZSA9ICQoKTtcblx0XHR0aGlzLmNsYXNzZXNFbGVtZW50TG9va3VwID0ge307XG5cblx0XHRpZiAoIGVsZW1lbnQgIT09IHRoaXMgKSB7XG5cdFx0XHQkLmRhdGEoIGVsZW1lbnQsIHRoaXMud2lkZ2V0RnVsbE5hbWUsIHRoaXMgKTtcblx0XHRcdHRoaXMuX29uKCB0cnVlLCB0aGlzLmVsZW1lbnQsIHtcblx0XHRcdFx0cmVtb3ZlOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdFx0aWYgKCBldmVudC50YXJnZXQgPT09IGVsZW1lbnQgKSB7XG5cdFx0XHRcdFx0XHR0aGlzLmRlc3Ryb3koKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHRcdHRoaXMuZG9jdW1lbnQgPSAkKCBlbGVtZW50LnN0eWxlID9cblxuXHRcdFx0XHQvLyBFbGVtZW50IHdpdGhpbiB0aGUgZG9jdW1lbnRcblx0XHRcdFx0ZWxlbWVudC5vd25lckRvY3VtZW50IDpcblxuXHRcdFx0XHQvLyBFbGVtZW50IGlzIHdpbmRvdyBvciBkb2N1bWVudFxuXHRcdFx0XHRlbGVtZW50LmRvY3VtZW50IHx8IGVsZW1lbnQgKTtcblx0XHRcdHRoaXMud2luZG93ID0gJCggdGhpcy5kb2N1bWVudFsgMCBdLmRlZmF1bHRWaWV3IHx8IHRoaXMuZG9jdW1lbnRbIDAgXS5wYXJlbnRXaW5kb3cgKTtcblx0XHR9XG5cblx0XHR0aGlzLm9wdGlvbnMgPSAkLndpZGdldC5leHRlbmQoIHt9LFxuXHRcdFx0dGhpcy5vcHRpb25zLFxuXHRcdFx0dGhpcy5fZ2V0Q3JlYXRlT3B0aW9ucygpLFxuXHRcdFx0b3B0aW9ucyApO1xuXG5cdFx0dGhpcy5fY3JlYXRlKCk7XG5cblx0XHRpZiAoIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKTtcblx0XHR9XG5cblx0XHR0aGlzLl90cmlnZ2VyKCBcImNyZWF0ZVwiLCBudWxsLCB0aGlzLl9nZXRDcmVhdGVFdmVudERhdGEoKSApO1xuXHRcdHRoaXMuX2luaXQoKTtcblx0fSxcblxuXHRfZ2V0Q3JlYXRlT3B0aW9uczogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHt9O1xuXHR9LFxuXG5cdF9nZXRDcmVhdGVFdmVudERhdGE6ICQubm9vcCxcblxuXHRfY3JlYXRlOiAkLm5vb3AsXG5cblx0X2luaXQ6ICQubm9vcCxcblxuXHRkZXN0cm95OiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cblx0XHR0aGlzLl9kZXN0cm95KCk7XG5cdFx0JC5lYWNoKCB0aGlzLmNsYXNzZXNFbGVtZW50TG9va3VwLCBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRcdHRoYXQuX3JlbW92ZUNsYXNzKCB2YWx1ZSwga2V5ICk7XG5cdFx0fSApO1xuXG5cdFx0Ly8gV2UgY2FuIHByb2JhYmx5IHJlbW92ZSB0aGUgdW5iaW5kIGNhbGxzIGluIDIuMFxuXHRcdC8vIGFsbCBldmVudCBiaW5kaW5ncyBzaG91bGQgZ28gdGhyb3VnaCB0aGlzLl9vbigpXG5cdFx0dGhpcy5lbGVtZW50XG5cdFx0XHQub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlIClcblx0XHRcdC5yZW1vdmVEYXRhKCB0aGlzLndpZGdldEZ1bGxOYW1lICk7XG5cdFx0dGhpcy53aWRnZXQoKVxuXHRcdFx0Lm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApXG5cdFx0XHQucmVtb3ZlQXR0ciggXCJhcmlhLWRpc2FibGVkXCIgKTtcblxuXHRcdC8vIENsZWFuIHVwIGV2ZW50cyBhbmQgc3RhdGVzXG5cdFx0dGhpcy5iaW5kaW5ncy5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKTtcblx0fSxcblxuXHRfZGVzdHJveTogJC5ub29wLFxuXG5cdHdpZGdldDogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuZWxlbWVudDtcblx0fSxcblxuXHRvcHRpb246IGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdHZhciBvcHRpb25zID0ga2V5O1xuXHRcdHZhciBwYXJ0cztcblx0XHR2YXIgY3VyT3B0aW9uO1xuXHRcdHZhciBpO1xuXG5cdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoID09PSAwICkge1xuXG5cdFx0XHQvLyBEb24ndCByZXR1cm4gYSByZWZlcmVuY2UgdG8gdGhlIGludGVybmFsIGhhc2hcblx0XHRcdHJldHVybiAkLndpZGdldC5leHRlbmQoIHt9LCB0aGlzLm9wdGlvbnMgKTtcblx0XHR9XG5cblx0XHRpZiAoIHR5cGVvZiBrZXkgPT09IFwic3RyaW5nXCIgKSB7XG5cblx0XHRcdC8vIEhhbmRsZSBuZXN0ZWQga2V5cywgZS5nLiwgXCJmb28uYmFyXCIgPT4geyBmb286IHsgYmFyOiBfX18gfSB9XG5cdFx0XHRvcHRpb25zID0ge307XG5cdFx0XHRwYXJ0cyA9IGtleS5zcGxpdCggXCIuXCIgKTtcblx0XHRcdGtleSA9IHBhcnRzLnNoaWZ0KCk7XG5cdFx0XHRpZiAoIHBhcnRzLmxlbmd0aCApIHtcblx0XHRcdFx0Y3VyT3B0aW9uID0gb3B0aW9uc1sga2V5IF0gPSAkLndpZGdldC5leHRlbmQoIHt9LCB0aGlzLm9wdGlvbnNbIGtleSBdICk7XG5cdFx0XHRcdGZvciAoIGkgPSAwOyBpIDwgcGFydHMubGVuZ3RoIC0gMTsgaSsrICkge1xuXHRcdFx0XHRcdGN1ck9wdGlvblsgcGFydHNbIGkgXSBdID0gY3VyT3B0aW9uWyBwYXJ0c1sgaSBdIF0gfHwge307XG5cdFx0XHRcdFx0Y3VyT3B0aW9uID0gY3VyT3B0aW9uWyBwYXJ0c1sgaSBdIF07XG5cdFx0XHRcdH1cblx0XHRcdFx0a2V5ID0gcGFydHMucG9wKCk7XG5cdFx0XHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCA9PT0gMSApIHtcblx0XHRcdFx0XHRyZXR1cm4gY3VyT3B0aW9uWyBrZXkgXSA9PT0gdW5kZWZpbmVkID8gbnVsbCA6IGN1ck9wdGlvblsga2V5IF07XG5cdFx0XHRcdH1cblx0XHRcdFx0Y3VyT3B0aW9uWyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoID09PSAxICkge1xuXHRcdFx0XHRcdHJldHVybiB0aGlzLm9wdGlvbnNbIGtleSBdID09PSB1bmRlZmluZWQgPyBudWxsIDogdGhpcy5vcHRpb25zWyBrZXkgXTtcblx0XHRcdFx0fVxuXHRcdFx0XHRvcHRpb25zWyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMuX3NldE9wdGlvbnMoIG9wdGlvbnMgKTtcblxuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9zZXRPcHRpb25zOiBmdW5jdGlvbiggb3B0aW9ucyApIHtcblx0XHR2YXIga2V5O1xuXG5cdFx0Zm9yICgga2V5IGluIG9wdGlvbnMgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb24oIGtleSwgb3B0aW9uc1sga2V5IF0gKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfc2V0T3B0aW9uOiBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRpZiAoIGtleSA9PT0gXCJjbGFzc2VzXCIgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb25DbGFzc2VzKCB2YWx1ZSApO1xuXHRcdH1cblxuXHRcdHRoaXMub3B0aW9uc1sga2V5IF0gPSB2YWx1ZTtcblxuXHRcdGlmICgga2V5ID09PSBcImRpc2FibGVkXCIgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggdmFsdWUgKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfc2V0T3B0aW9uQ2xhc3NlczogZnVuY3Rpb24oIHZhbHVlICkge1xuXHRcdHZhciBjbGFzc0tleSwgZWxlbWVudHMsIGN1cnJlbnRFbGVtZW50cztcblxuXHRcdGZvciAoIGNsYXNzS2V5IGluIHZhbHVlICkge1xuXHRcdFx0Y3VycmVudEVsZW1lbnRzID0gdGhpcy5jbGFzc2VzRWxlbWVudExvb2t1cFsgY2xhc3NLZXkgXTtcblx0XHRcdGlmICggdmFsdWVbIGNsYXNzS2V5IF0gPT09IHRoaXMub3B0aW9ucy5jbGFzc2VzWyBjbGFzc0tleSBdIHx8XG5cdFx0XHRcdFx0IWN1cnJlbnRFbGVtZW50cyB8fFxuXHRcdFx0XHRcdCFjdXJyZW50RWxlbWVudHMubGVuZ3RoICkge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gV2UgYXJlIGRvaW5nIHRoaXMgdG8gY3JlYXRlIGEgbmV3IGpRdWVyeSBvYmplY3QgYmVjYXVzZSB0aGUgX3JlbW92ZUNsYXNzKCkgY2FsbFxuXHRcdFx0Ly8gb24gdGhlIG5leHQgbGluZSBpcyBnb2luZyB0byBkZXN0cm95IHRoZSByZWZlcmVuY2UgdG8gdGhlIGN1cnJlbnQgZWxlbWVudHMgYmVpbmdcblx0XHRcdC8vIHRyYWNrZWQuIFdlIG5lZWQgdG8gc2F2ZSBhIGNvcHkgb2YgdGhpcyBjb2xsZWN0aW9uIHNvIHRoYXQgd2UgY2FuIGFkZCB0aGUgbmV3IGNsYXNzZXNcblx0XHRcdC8vIGJlbG93LlxuXHRcdFx0ZWxlbWVudHMgPSAkKCBjdXJyZW50RWxlbWVudHMuZ2V0KCkgKTtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCBjdXJyZW50RWxlbWVudHMsIGNsYXNzS2V5ICk7XG5cblx0XHRcdC8vIFdlIGRvbid0IHVzZSBfYWRkQ2xhc3MoKSBoZXJlLCBiZWNhdXNlIHRoYXQgdXNlcyB0aGlzLm9wdGlvbnMuY2xhc3Nlc1xuXHRcdFx0Ly8gZm9yIGdlbmVyYXRpbmcgdGhlIHN0cmluZyBvZiBjbGFzc2VzLiBXZSB3YW50IHRvIHVzZSB0aGUgdmFsdWUgcGFzc2VkIGluIGZyb21cblx0XHRcdC8vIF9zZXRPcHRpb24oKSwgdGhpcyBpcyB0aGUgbmV3IHZhbHVlIG9mIHRoZSBjbGFzc2VzIG9wdGlvbiB3aGljaCB3YXMgcGFzc2VkIHRvXG5cdFx0XHQvLyBfc2V0T3B0aW9uKCkuIFdlIHBhc3MgdGhpcyB2YWx1ZSBkaXJlY3RseSB0byBfY2xhc3NlcygpLlxuXHRcdFx0ZWxlbWVudHMuYWRkQ2xhc3MoIHRoaXMuX2NsYXNzZXMoIHtcblx0XHRcdFx0ZWxlbWVudDogZWxlbWVudHMsXG5cdFx0XHRcdGtleXM6IGNsYXNzS2V5LFxuXHRcdFx0XHRjbGFzc2VzOiB2YWx1ZSxcblx0XHRcdFx0YWRkOiB0cnVlXG5cdFx0XHR9ICkgKTtcblx0XHR9XG5cdH0sXG5cblx0X3NldE9wdGlvbkRpc2FibGVkOiBmdW5jdGlvbiggdmFsdWUgKSB7XG5cdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIHRoaXMud2lkZ2V0KCksIHRoaXMud2lkZ2V0RnVsbE5hbWUgKyBcIi1kaXNhYmxlZFwiLCBudWxsLCAhIXZhbHVlICk7XG5cblx0XHQvLyBJZiB0aGUgd2lkZ2V0IGlzIGJlY29taW5nIGRpc2FibGVkLCB0aGVuIG5vdGhpbmcgaXMgaW50ZXJhY3RpdmVcblx0XHRpZiAoIHZhbHVlICkge1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIHRoaXMuaG92ZXJhYmxlLCBudWxsLCBcInVpLXN0YXRlLWhvdmVyXCIgKTtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCB0aGlzLmZvY3VzYWJsZSwgbnVsbCwgXCJ1aS1zdGF0ZS1mb2N1c1wiICk7XG5cdFx0fVxuXHR9LFxuXG5cdGVuYWJsZTogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3NldE9wdGlvbnMoIHsgZGlzYWJsZWQ6IGZhbHNlIH0gKTtcblx0fSxcblxuXHRkaXNhYmxlOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2V0T3B0aW9ucyggeyBkaXNhYmxlZDogdHJ1ZSB9ICk7XG5cdH0sXG5cblx0X2NsYXNzZXM6IGZ1bmN0aW9uKCBvcHRpb25zICkge1xuXHRcdHZhciBmdWxsID0gW107XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXG5cdFx0b3B0aW9ucyA9ICQuZXh0ZW5kKCB7XG5cdFx0XHRlbGVtZW50OiB0aGlzLmVsZW1lbnQsXG5cdFx0XHRjbGFzc2VzOiB0aGlzLm9wdGlvbnMuY2xhc3NlcyB8fCB7fVxuXHRcdH0sIG9wdGlvbnMgKTtcblxuXHRcdGZ1bmN0aW9uIGJpbmRSZW1vdmVFdmVudCgpIHtcblx0XHRcdG9wdGlvbnMuZWxlbWVudC5lYWNoKCBmdW5jdGlvbiggXywgZWxlbWVudCApIHtcblx0XHRcdFx0dmFyIGlzVHJhY2tlZCA9ICQubWFwKCB0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwLCBmdW5jdGlvbiggZWxlbWVudHMgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGVsZW1lbnRzO1xuXHRcdFx0XHR9IClcblx0XHRcdFx0XHQuc29tZSggZnVuY3Rpb24oIGVsZW1lbnRzICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuIGVsZW1lbnRzLmlzKCBlbGVtZW50ICk7XG5cdFx0XHRcdFx0fSApO1xuXG5cdFx0XHRcdGlmICggIWlzVHJhY2tlZCApIHtcblx0XHRcdFx0XHR0aGF0Ll9vbiggJCggZWxlbWVudCApLCB7XG5cdFx0XHRcdFx0XHRyZW1vdmU6IFwiX3VudHJhY2tDbGFzc2VzRWxlbWVudFwiXG5cdFx0XHRcdFx0fSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0fVxuXG5cdFx0ZnVuY3Rpb24gcHJvY2Vzc0NsYXNzU3RyaW5nKCBjbGFzc2VzLCBjaGVja09wdGlvbiApIHtcblx0XHRcdHZhciBjdXJyZW50LCBpO1xuXHRcdFx0Zm9yICggaSA9IDA7IGkgPCBjbGFzc2VzLmxlbmd0aDsgaSsrICkge1xuXHRcdFx0XHRjdXJyZW50ID0gdGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cFsgY2xhc3Nlc1sgaSBdIF0gfHwgJCgpO1xuXHRcdFx0XHRpZiAoIG9wdGlvbnMuYWRkICkge1xuXHRcdFx0XHRcdGJpbmRSZW1vdmVFdmVudCgpO1xuXHRcdFx0XHRcdGN1cnJlbnQgPSAkKCAkLnVuaXF1ZVNvcnQoIGN1cnJlbnQuZ2V0KCkuY29uY2F0KCBvcHRpb25zLmVsZW1lbnQuZ2V0KCkgKSApICk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0Y3VycmVudCA9ICQoIGN1cnJlbnQubm90KCBvcHRpb25zLmVsZW1lbnQgKS5nZXQoKSApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGNsYXNzZXNbIGkgXSBdID0gY3VycmVudDtcblx0XHRcdFx0ZnVsbC5wdXNoKCBjbGFzc2VzWyBpIF0gKTtcblx0XHRcdFx0aWYgKCBjaGVja09wdGlvbiAmJiBvcHRpb25zLmNsYXNzZXNbIGNsYXNzZXNbIGkgXSBdICkge1xuXHRcdFx0XHRcdGZ1bGwucHVzaCggb3B0aW9ucy5jbGFzc2VzWyBjbGFzc2VzWyBpIF0gXSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0aWYgKCBvcHRpb25zLmtleXMgKSB7XG5cdFx0XHRwcm9jZXNzQ2xhc3NTdHJpbmcoIG9wdGlvbnMua2V5cy5tYXRjaCggL1xcUysvZyApIHx8IFtdLCB0cnVlICk7XG5cdFx0fVxuXHRcdGlmICggb3B0aW9ucy5leHRyYSApIHtcblx0XHRcdHByb2Nlc3NDbGFzc1N0cmluZyggb3B0aW9ucy5leHRyYS5tYXRjaCggL1xcUysvZyApIHx8IFtdICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGZ1bGwuam9pbiggXCIgXCIgKTtcblx0fSxcblxuXHRfdW50cmFja0NsYXNzZXNFbGVtZW50OiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXHRcdCQuZWFjaCggdGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cCwgZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0XHRpZiAoICQuaW5BcnJheSggZXZlbnQudGFyZ2V0LCB2YWx1ZSApICE9PSAtMSApIHtcblx0XHRcdFx0dGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cFsga2V5IF0gPSAkKCB2YWx1ZS5ub3QoIGV2ZW50LnRhcmdldCApLmdldCgpICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5fb2ZmKCAkKCBldmVudC50YXJnZXQgKSApO1xuXHR9LFxuXG5cdF9yZW1vdmVDbGFzczogZnVuY3Rpb24oIGVsZW1lbnQsIGtleXMsIGV4dHJhICkge1xuXHRcdHJldHVybiB0aGlzLl90b2dnbGVDbGFzcyggZWxlbWVudCwga2V5cywgZXh0cmEsIGZhbHNlICk7XG5cdH0sXG5cblx0X2FkZENsYXNzOiBmdW5jdGlvbiggZWxlbWVudCwga2V5cywgZXh0cmEgKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3RvZ2dsZUNsYXNzKCBlbGVtZW50LCBrZXlzLCBleHRyYSwgdHJ1ZSApO1xuXHR9LFxuXG5cdF90b2dnbGVDbGFzczogZnVuY3Rpb24oIGVsZW1lbnQsIGtleXMsIGV4dHJhLCBhZGQgKSB7XG5cdFx0YWRkID0gKCB0eXBlb2YgYWRkID09PSBcImJvb2xlYW5cIiApID8gYWRkIDogZXh0cmE7XG5cdFx0dmFyIHNoaWZ0ID0gKCB0eXBlb2YgZWxlbWVudCA9PT0gXCJzdHJpbmdcIiB8fCBlbGVtZW50ID09PSBudWxsICksXG5cdFx0XHRvcHRpb25zID0ge1xuXHRcdFx0XHRleHRyYTogc2hpZnQgPyBrZXlzIDogZXh0cmEsXG5cdFx0XHRcdGtleXM6IHNoaWZ0ID8gZWxlbWVudCA6IGtleXMsXG5cdFx0XHRcdGVsZW1lbnQ6IHNoaWZ0ID8gdGhpcy5lbGVtZW50IDogZWxlbWVudCxcblx0XHRcdFx0YWRkOiBhZGRcblx0XHRcdH07XG5cdFx0b3B0aW9ucy5lbGVtZW50LnRvZ2dsZUNsYXNzKCB0aGlzLl9jbGFzc2VzKCBvcHRpb25zICksIGFkZCApO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9vbjogZnVuY3Rpb24oIHN1cHByZXNzRGlzYWJsZWRDaGVjaywgZWxlbWVudCwgaGFuZGxlcnMgKSB7XG5cdFx0dmFyIGRlbGVnYXRlRWxlbWVudDtcblx0XHR2YXIgaW5zdGFuY2UgPSB0aGlzO1xuXG5cdFx0Ly8gTm8gc3VwcHJlc3NEaXNhYmxlZENoZWNrIGZsYWcsIHNodWZmbGUgYXJndW1lbnRzXG5cdFx0aWYgKCB0eXBlb2Ygc3VwcHJlc3NEaXNhYmxlZENoZWNrICE9PSBcImJvb2xlYW5cIiApIHtcblx0XHRcdGhhbmRsZXJzID0gZWxlbWVudDtcblx0XHRcdGVsZW1lbnQgPSBzdXBwcmVzc0Rpc2FibGVkQ2hlY2s7XG5cdFx0XHRzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgPSBmYWxzZTtcblx0XHR9XG5cblx0XHQvLyBObyBlbGVtZW50IGFyZ3VtZW50LCBzaHVmZmxlIGFuZCB1c2UgdGhpcy5lbGVtZW50XG5cdFx0aWYgKCAhaGFuZGxlcnMgKSB7XG5cdFx0XHRoYW5kbGVycyA9IGVsZW1lbnQ7XG5cdFx0XHRlbGVtZW50ID0gdGhpcy5lbGVtZW50O1xuXHRcdFx0ZGVsZWdhdGVFbGVtZW50ID0gdGhpcy53aWRnZXQoKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0ZWxlbWVudCA9IGRlbGVnYXRlRWxlbWVudCA9ICQoIGVsZW1lbnQgKTtcblx0XHRcdHRoaXMuYmluZGluZ3MgPSB0aGlzLmJpbmRpbmdzLmFkZCggZWxlbWVudCApO1xuXHRcdH1cblxuXHRcdCQuZWFjaCggaGFuZGxlcnMsIGZ1bmN0aW9uKCBldmVudCwgaGFuZGxlciApIHtcblx0XHRcdGZ1bmN0aW9uIGhhbmRsZXJQcm94eSgpIHtcblxuXHRcdFx0XHQvLyBBbGxvdyB3aWRnZXRzIHRvIGN1c3RvbWl6ZSB0aGUgZGlzYWJsZWQgaGFuZGxpbmdcblx0XHRcdFx0Ly8gLSBkaXNhYmxlZCBhcyBhbiBhcnJheSBpbnN0ZWFkIG9mIGJvb2xlYW5cblx0XHRcdFx0Ly8gLSBkaXNhYmxlZCBjbGFzcyBhcyBtZXRob2QgZm9yIGRpc2FibGluZyBpbmRpdmlkdWFsIHBhcnRzXG5cdFx0XHRcdGlmICggIXN1cHByZXNzRGlzYWJsZWRDaGVjayAmJlxuXHRcdFx0XHRcdFx0KCBpbnN0YW5jZS5vcHRpb25zLmRpc2FibGVkID09PSB0cnVlIHx8XG5cdFx0XHRcdFx0XHQkKCB0aGlzICkuaGFzQ2xhc3MoIFwidWktc3RhdGUtZGlzYWJsZWRcIiApICkgKSB7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiAoIHR5cGVvZiBoYW5kbGVyID09PSBcInN0cmluZ1wiID8gaW5zdGFuY2VbIGhhbmRsZXIgXSA6IGhhbmRsZXIgKVxuXHRcdFx0XHRcdC5hcHBseSggaW5zdGFuY2UsIGFyZ3VtZW50cyApO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBDb3B5IHRoZSBndWlkIHNvIGRpcmVjdCB1bmJpbmRpbmcgd29ya3Ncblx0XHRcdGlmICggdHlwZW9mIGhhbmRsZXIgIT09IFwic3RyaW5nXCIgKSB7XG5cdFx0XHRcdGhhbmRsZXJQcm94eS5ndWlkID0gaGFuZGxlci5ndWlkID1cblx0XHRcdFx0XHRoYW5kbGVyLmd1aWQgfHwgaGFuZGxlclByb3h5Lmd1aWQgfHwgJC5ndWlkKys7XG5cdFx0XHR9XG5cblx0XHRcdHZhciBtYXRjaCA9IGV2ZW50Lm1hdGNoKCAvXihbXFx3Oi1dKilcXHMqKC4qKSQvICk7XG5cdFx0XHR2YXIgZXZlbnROYW1lID0gbWF0Y2hbIDEgXSArIGluc3RhbmNlLmV2ZW50TmFtZXNwYWNlO1xuXHRcdFx0dmFyIHNlbGVjdG9yID0gbWF0Y2hbIDIgXTtcblxuXHRcdFx0aWYgKCBzZWxlY3RvciApIHtcblx0XHRcdFx0ZGVsZWdhdGVFbGVtZW50Lm9uKCBldmVudE5hbWUsIHNlbGVjdG9yLCBoYW5kbGVyUHJveHkgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGVsZW1lbnQub24oIGV2ZW50TmFtZSwgaGFuZGxlclByb3h5ICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9LFxuXG5cdF9vZmY6IGZ1bmN0aW9uKCBlbGVtZW50LCBldmVudE5hbWUgKSB7XG5cdFx0ZXZlbnROYW1lID0gKCBldmVudE5hbWUgfHwgXCJcIiApLnNwbGl0KCBcIiBcIiApLmpvaW4oIHRoaXMuZXZlbnROYW1lc3BhY2UgKyBcIiBcIiApICtcblx0XHRcdHRoaXMuZXZlbnROYW1lc3BhY2U7XG5cdFx0ZWxlbWVudC5vZmYoIGV2ZW50TmFtZSApO1xuXG5cdFx0Ly8gQ2xlYXIgdGhlIHN0YWNrIHRvIGF2b2lkIG1lbW9yeSBsZWFrcyAoIzEwMDU2KVxuXHRcdHRoaXMuYmluZGluZ3MgPSAkKCB0aGlzLmJpbmRpbmdzLm5vdCggZWxlbWVudCApLmdldCgpICk7XG5cdFx0dGhpcy5mb2N1c2FibGUgPSAkKCB0aGlzLmZvY3VzYWJsZS5ub3QoIGVsZW1lbnQgKS5nZXQoKSApO1xuXHRcdHRoaXMuaG92ZXJhYmxlID0gJCggdGhpcy5ob3ZlcmFibGUubm90KCBlbGVtZW50ICkuZ2V0KCkgKTtcblx0fSxcblxuXHRfZGVsYXk6IGZ1bmN0aW9uKCBoYW5kbGVyLCBkZWxheSApIHtcblx0XHRmdW5jdGlvbiBoYW5kbGVyUHJveHkoKSB7XG5cdFx0XHRyZXR1cm4gKCB0eXBlb2YgaGFuZGxlciA9PT0gXCJzdHJpbmdcIiA/IGluc3RhbmNlWyBoYW5kbGVyIF0gOiBoYW5kbGVyIClcblx0XHRcdFx0LmFwcGx5KCBpbnN0YW5jZSwgYXJndW1lbnRzICk7XG5cdFx0fVxuXHRcdHZhciBpbnN0YW5jZSA9IHRoaXM7XG5cdFx0cmV0dXJuIHNldFRpbWVvdXQoIGhhbmRsZXJQcm94eSwgZGVsYXkgfHwgMCApO1xuXHR9LFxuXG5cdF9ob3ZlcmFibGU6IGZ1bmN0aW9uKCBlbGVtZW50ICkge1xuXHRcdHRoaXMuaG92ZXJhYmxlID0gdGhpcy5ob3ZlcmFibGUuYWRkKCBlbGVtZW50ICk7XG5cdFx0dGhpcy5fb24oIGVsZW1lbnQsIHtcblx0XHRcdG1vdXNlZW50ZXI6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fYWRkQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1ob3ZlclwiICk7XG5cdFx0XHR9LFxuXHRcdFx0bW91c2VsZWF2ZTogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWhvdmVyXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH0sXG5cblx0X2ZvY3VzYWJsZTogZnVuY3Rpb24oIGVsZW1lbnQgKSB7XG5cdFx0dGhpcy5mb2N1c2FibGUgPSB0aGlzLmZvY3VzYWJsZS5hZGQoIGVsZW1lbnQgKTtcblx0XHR0aGlzLl9vbiggZWxlbWVudCwge1xuXHRcdFx0Zm9jdXNpbjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9hZGRDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWZvY3VzXCIgKTtcblx0XHRcdH0sXG5cdFx0XHRmb2N1c291dDogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWZvY3VzXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH0sXG5cblx0X3RyaWdnZXI6IGZ1bmN0aW9uKCB0eXBlLCBldmVudCwgZGF0YSApIHtcblx0XHR2YXIgcHJvcCwgb3JpZztcblx0XHR2YXIgY2FsbGJhY2sgPSB0aGlzLm9wdGlvbnNbIHR5cGUgXTtcblxuXHRcdGRhdGEgPSBkYXRhIHx8IHt9O1xuXHRcdGV2ZW50ID0gJC5FdmVudCggZXZlbnQgKTtcblx0XHRldmVudC50eXBlID0gKCB0eXBlID09PSB0aGlzLndpZGdldEV2ZW50UHJlZml4ID9cblx0XHRcdHR5cGUgOlxuXHRcdFx0dGhpcy53aWRnZXRFdmVudFByZWZpeCArIHR5cGUgKS50b0xvd2VyQ2FzZSgpO1xuXG5cdFx0Ly8gVGhlIG9yaWdpbmFsIGV2ZW50IG1heSBjb21lIGZyb20gYW55IGVsZW1lbnRcblx0XHQvLyBzbyB3ZSBuZWVkIHRvIHJlc2V0IHRoZSB0YXJnZXQgb24gdGhlIG5ldyBldmVudFxuXHRcdGV2ZW50LnRhcmdldCA9IHRoaXMuZWxlbWVudFsgMCBdO1xuXG5cdFx0Ly8gQ29weSBvcmlnaW5hbCBldmVudCBwcm9wZXJ0aWVzIG92ZXIgdG8gdGhlIG5ldyBldmVudFxuXHRcdG9yaWcgPSBldmVudC5vcmlnaW5hbEV2ZW50O1xuXHRcdGlmICggb3JpZyApIHtcblx0XHRcdGZvciAoIHByb3AgaW4gb3JpZyApIHtcblx0XHRcdFx0aWYgKCAhKCBwcm9wIGluIGV2ZW50ICkgKSB7XG5cdFx0XHRcdFx0ZXZlbnRbIHByb3AgXSA9IG9yaWdbIHByb3AgXTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMuZWxlbWVudC50cmlnZ2VyKCBldmVudCwgZGF0YSApO1xuXHRcdHJldHVybiAhKCB0eXBlb2YgY2FsbGJhY2sgPT09IFwiZnVuY3Rpb25cIiAmJlxuXHRcdFx0Y2FsbGJhY2suYXBwbHkoIHRoaXMuZWxlbWVudFsgMCBdLCBbIGV2ZW50IF0uY29uY2F0KCBkYXRhICkgKSA9PT0gZmFsc2UgfHxcblx0XHRcdGV2ZW50LmlzRGVmYXVsdFByZXZlbnRlZCgpICk7XG5cdH1cbn07XG5cbiQuZWFjaCggeyBzaG93OiBcImZhZGVJblwiLCBoaWRlOiBcImZhZGVPdXRcIiB9LCBmdW5jdGlvbiggbWV0aG9kLCBkZWZhdWx0RWZmZWN0ICkge1xuXHQkLldpZGdldC5wcm90b3R5cGVbIFwiX1wiICsgbWV0aG9kIF0gPSBmdW5jdGlvbiggZWxlbWVudCwgb3B0aW9ucywgY2FsbGJhY2sgKSB7XG5cdFx0aWYgKCB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJzdHJpbmdcIiApIHtcblx0XHRcdG9wdGlvbnMgPSB7IGVmZmVjdDogb3B0aW9ucyB9O1xuXHRcdH1cblxuXHRcdHZhciBoYXNPcHRpb25zO1xuXHRcdHZhciBlZmZlY3ROYW1lID0gIW9wdGlvbnMgP1xuXHRcdFx0bWV0aG9kIDpcblx0XHRcdG9wdGlvbnMgPT09IHRydWUgfHwgdHlwZW9mIG9wdGlvbnMgPT09IFwibnVtYmVyXCIgP1xuXHRcdFx0XHRkZWZhdWx0RWZmZWN0IDpcblx0XHRcdFx0b3B0aW9ucy5lZmZlY3QgfHwgZGVmYXVsdEVmZmVjdDtcblxuXHRcdG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuXHRcdGlmICggdHlwZW9mIG9wdGlvbnMgPT09IFwibnVtYmVyXCIgKSB7XG5cdFx0XHRvcHRpb25zID0geyBkdXJhdGlvbjogb3B0aW9ucyB9O1xuXHRcdH0gZWxzZSBpZiAoIG9wdGlvbnMgPT09IHRydWUgKSB7XG5cdFx0XHRvcHRpb25zID0ge307XG5cdFx0fVxuXG5cdFx0aGFzT3B0aW9ucyA9ICEkLmlzRW1wdHlPYmplY3QoIG9wdGlvbnMgKTtcblx0XHRvcHRpb25zLmNvbXBsZXRlID0gY2FsbGJhY2s7XG5cblx0XHRpZiAoIG9wdGlvbnMuZGVsYXkgKSB7XG5cdFx0XHRlbGVtZW50LmRlbGF5KCBvcHRpb25zLmRlbGF5ICk7XG5cdFx0fVxuXG5cdFx0aWYgKCBoYXNPcHRpb25zICYmICQuZWZmZWN0cyAmJiAkLmVmZmVjdHMuZWZmZWN0WyBlZmZlY3ROYW1lIF0gKSB7XG5cdFx0XHRlbGVtZW50WyBtZXRob2QgXSggb3B0aW9ucyApO1xuXHRcdH0gZWxzZSBpZiAoIGVmZmVjdE5hbWUgIT09IG1ldGhvZCAmJiBlbGVtZW50WyBlZmZlY3ROYW1lIF0gKSB7XG5cdFx0XHRlbGVtZW50WyBlZmZlY3ROYW1lIF0oIG9wdGlvbnMuZHVyYXRpb24sIG9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRlbGVtZW50LnF1ZXVlKCBmdW5jdGlvbiggbmV4dCApIHtcblx0XHRcdFx0JCggdGhpcyApWyBtZXRob2QgXSgpO1xuXHRcdFx0XHRpZiAoIGNhbGxiYWNrICkge1xuXHRcdFx0XHRcdGNhbGxiYWNrLmNhbGwoIGVsZW1lbnRbIDAgXSApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdG5leHQoKTtcblx0XHRcdH0gKTtcblx0XHR9XG5cdH07XG59ICk7XG5cbnJldHVybiAkLndpZGdldDtcblxufSApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgVGFicyAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogVGFic1xuLy8+Pmdyb3VwOiBXaWRnZXRzXG4vLz4+ZGVzY3JpcHRpb246IFRyYW5zZm9ybXMgYSBzZXQgb2YgY29udGFpbmVyIGVsZW1lbnRzIGludG8gYSB0YWIgc3RydWN0dXJlLlxuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL3RhYnMvXG4vLz4+ZGVtb3M6IGh0dHA6Ly9qcXVlcnl1aS5jb20vdGFicy9cbi8vPj5jc3Muc3RydWN0dXJlOiAuLi8uLi90aGVtZXMvYmFzZS9jb3JlLmNzc1xuLy8+PmNzcy5zdHJ1Y3R1cmU6IC4uLy4uL3RoZW1lcy9iYXNlL3RhYnMuY3NzXG4vLz4+Y3NzLnRoZW1lOiAuLi8uLi90aGVtZXMvYmFzZS90aGVtZS5jc3NcblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFtcblx0XHRcdFwianF1ZXJ5XCIsXG5cdFx0XHRcIi4uL2tleWNvZGVcIixcblx0XHRcdFwiLi4vc2FmZS1hY3RpdmUtZWxlbWVudFwiLFxuXHRcdFx0XCIuLi91bmlxdWUtaWRcIixcblx0XHRcdFwiLi4vdmVyc2lvblwiLFxuXHRcdFx0XCIuLi93aWRnZXRcIlxuXHRcdF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbiQud2lkZ2V0KCBcInVpLnRhYnNcIiwge1xuXHR2ZXJzaW9uOiBcIjEuMTMuMFwiLFxuXHRkZWxheTogMzAwLFxuXHRvcHRpb25zOiB7XG5cdFx0YWN0aXZlOiBudWxsLFxuXHRcdGNsYXNzZXM6IHtcblx0XHRcdFwidWktdGFic1wiOiBcInVpLWNvcm5lci1hbGxcIixcblx0XHRcdFwidWktdGFicy1uYXZcIjogXCJ1aS1jb3JuZXItYWxsXCIsXG5cdFx0XHRcInVpLXRhYnMtcGFuZWxcIjogXCJ1aS1jb3JuZXItYm90dG9tXCIsXG5cdFx0XHRcInVpLXRhYnMtdGFiXCI6IFwidWktY29ybmVyLXRvcFwiXG5cdFx0fSxcblx0XHRjb2xsYXBzaWJsZTogZmFsc2UsXG5cdFx0ZXZlbnQ6IFwiY2xpY2tcIixcblx0XHRoZWlnaHRTdHlsZTogXCJjb250ZW50XCIsXG5cdFx0aGlkZTogbnVsbCxcblx0XHRzaG93OiBudWxsLFxuXG5cdFx0Ly8gQ2FsbGJhY2tzXG5cdFx0YWN0aXZhdGU6IG51bGwsXG5cdFx0YmVmb3JlQWN0aXZhdGU6IG51bGwsXG5cdFx0YmVmb3JlTG9hZDogbnVsbCxcblx0XHRsb2FkOiBudWxsXG5cdH0sXG5cblx0X2lzTG9jYWw6ICggZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHJoYXNoID0gLyMuKiQvO1xuXG5cdFx0cmV0dXJuIGZ1bmN0aW9uKCBhbmNob3IgKSB7XG5cdFx0XHR2YXIgYW5jaG9yVXJsLCBsb2NhdGlvblVybDtcblxuXHRcdFx0YW5jaG9yVXJsID0gYW5jaG9yLmhyZWYucmVwbGFjZSggcmhhc2gsIFwiXCIgKTtcblx0XHRcdGxvY2F0aW9uVXJsID0gbG9jYXRpb24uaHJlZi5yZXBsYWNlKCByaGFzaCwgXCJcIiApO1xuXG5cdFx0XHQvLyBEZWNvZGluZyBtYXkgdGhyb3cgYW4gZXJyb3IgaWYgdGhlIFVSTCBpc24ndCBVVEYtOCAoIzk1MTgpXG5cdFx0XHR0cnkge1xuXHRcdFx0XHRhbmNob3JVcmwgPSBkZWNvZGVVUklDb21wb25lbnQoIGFuY2hvclVybCApO1xuXHRcdFx0fSBjYXRjaCAoIGVycm9yICkge31cblx0XHRcdHRyeSB7XG5cdFx0XHRcdGxvY2F0aW9uVXJsID0gZGVjb2RlVVJJQ29tcG9uZW50KCBsb2NhdGlvblVybCApO1xuXHRcdFx0fSBjYXRjaCAoIGVycm9yICkge31cblxuXHRcdFx0cmV0dXJuIGFuY2hvci5oYXNoLmxlbmd0aCA+IDEgJiYgYW5jaG9yVXJsID09PSBsb2NhdGlvblVybDtcblx0XHR9O1xuXHR9ICkoKSxcblxuXHRfY3JlYXRlOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHRvcHRpb25zID0gdGhpcy5vcHRpb25zO1xuXG5cdFx0dGhpcy5ydW5uaW5nID0gZmFsc2U7XG5cblx0XHR0aGlzLl9hZGRDbGFzcyggXCJ1aS10YWJzXCIsIFwidWktd2lkZ2V0IHVpLXdpZGdldC1jb250ZW50XCIgKTtcblx0XHR0aGlzLl90b2dnbGVDbGFzcyggXCJ1aS10YWJzLWNvbGxhcHNpYmxlXCIsIG51bGwsIG9wdGlvbnMuY29sbGFwc2libGUgKTtcblxuXHRcdHRoaXMuX3Byb2Nlc3NUYWJzKCk7XG5cdFx0b3B0aW9ucy5hY3RpdmUgPSB0aGlzLl9pbml0aWFsQWN0aXZlKCk7XG5cblx0XHQvLyBUYWtlIGRpc2FibGluZyB0YWJzIHZpYSBjbGFzcyBhdHRyaWJ1dGUgZnJvbSBIVE1MXG5cdFx0Ly8gaW50byBhY2NvdW50IGFuZCB1cGRhdGUgb3B0aW9uIHByb3Blcmx5LlxuXHRcdGlmICggQXJyYXkuaXNBcnJheSggb3B0aW9ucy5kaXNhYmxlZCApICkge1xuXHRcdFx0b3B0aW9ucy5kaXNhYmxlZCA9ICQudW5pcXVlU29ydCggb3B0aW9ucy5kaXNhYmxlZC5jb25jYXQoXG5cdFx0XHRcdCQubWFwKCB0aGlzLnRhYnMuZmlsdGVyKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICksIGZ1bmN0aW9uKCBsaSApIHtcblx0XHRcdFx0XHRyZXR1cm4gdGhhdC50YWJzLmluZGV4KCBsaSApO1xuXHRcdFx0XHR9IClcblx0XHRcdCkgKS5zb3J0KCk7XG5cdFx0fVxuXG5cdFx0Ly8gQ2hlY2sgZm9yIGxlbmd0aCBhdm9pZHMgZXJyb3Igd2hlbiBpbml0aWFsaXppbmcgZW1wdHkgbGlzdFxuXHRcdGlmICggdGhpcy5vcHRpb25zLmFjdGl2ZSAhPT0gZmFsc2UgJiYgdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdHRoaXMuYWN0aXZlID0gdGhpcy5fZmluZEFjdGl2ZSggb3B0aW9ucy5hY3RpdmUgKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5hY3RpdmUgPSAkKCk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fcmVmcmVzaCgpO1xuXG5cdFx0aWYgKCB0aGlzLmFjdGl2ZS5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLmxvYWQoIG9wdGlvbnMuYWN0aXZlICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9pbml0aWFsQWN0aXZlOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgYWN0aXZlID0gdGhpcy5vcHRpb25zLmFjdGl2ZSxcblx0XHRcdGNvbGxhcHNpYmxlID0gdGhpcy5vcHRpb25zLmNvbGxhcHNpYmxlLFxuXHRcdFx0bG9jYXRpb25IYXNoID0gbG9jYXRpb24uaGFzaC5zdWJzdHJpbmcoIDEgKTtcblxuXHRcdGlmICggYWN0aXZlID09PSBudWxsICkge1xuXG5cdFx0XHQvLyBjaGVjayB0aGUgZnJhZ21lbnQgaWRlbnRpZmllciBpbiB0aGUgVVJMXG5cdFx0XHRpZiAoIGxvY2F0aW9uSGFzaCApIHtcblx0XHRcdFx0dGhpcy50YWJzLmVhY2goIGZ1bmN0aW9uKCBpLCB0YWIgKSB7XG5cdFx0XHRcdFx0aWYgKCAkKCB0YWIgKS5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApID09PSBsb2NhdGlvbkhhc2ggKSB7XG5cdFx0XHRcdFx0XHRhY3RpdmUgPSBpO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBDaGVjayBmb3IgYSB0YWIgbWFya2VkIGFjdGl2ZSB2aWEgYSBjbGFzc1xuXHRcdFx0aWYgKCBhY3RpdmUgPT09IG51bGwgKSB7XG5cdFx0XHRcdGFjdGl2ZSA9IHRoaXMudGFicy5pbmRleCggdGhpcy50YWJzLmZpbHRlciggXCIudWktdGFicy1hY3RpdmVcIiApICk7XG5cdFx0XHR9XG5cblx0XHRcdC8vIE5vIGFjdGl2ZSB0YWIsIHNldCB0byBmYWxzZVxuXHRcdFx0aWYgKCBhY3RpdmUgPT09IG51bGwgfHwgYWN0aXZlID09PSAtMSApIHtcblx0XHRcdFx0YWN0aXZlID0gdGhpcy50YWJzLmxlbmd0aCA/IDAgOiBmYWxzZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBIYW5kbGUgbnVtYmVyczogbmVnYXRpdmUsIG91dCBvZiByYW5nZVxuXHRcdGlmICggYWN0aXZlICE9PSBmYWxzZSApIHtcblx0XHRcdGFjdGl2ZSA9IHRoaXMudGFicy5pbmRleCggdGhpcy50YWJzLmVxKCBhY3RpdmUgKSApO1xuXHRcdFx0aWYgKCBhY3RpdmUgPT09IC0xICkge1xuXHRcdFx0XHRhY3RpdmUgPSBjb2xsYXBzaWJsZSA/IGZhbHNlIDogMDtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBEb24ndCBhbGxvdyBjb2xsYXBzaWJsZTogZmFsc2UgYW5kIGFjdGl2ZTogZmFsc2Vcblx0XHRpZiAoICFjb2xsYXBzaWJsZSAmJiBhY3RpdmUgPT09IGZhbHNlICYmIHRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHRhY3RpdmUgPSAwO1xuXHRcdH1cblxuXHRcdHJldHVybiBhY3RpdmU7XG5cdH0sXG5cblx0X2dldENyZWF0ZUV2ZW50RGF0YTogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHRhYjogdGhpcy5hY3RpdmUsXG5cdFx0XHRwYW5lbDogIXRoaXMuYWN0aXZlLmxlbmd0aCA/ICQoKSA6IHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0aGlzLmFjdGl2ZSApXG5cdFx0fTtcblx0fSxcblxuXHRfdGFiS2V5ZG93bjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciBmb2N1c2VkVGFiID0gJCggJC51aS5zYWZlQWN0aXZlRWxlbWVudCggdGhpcy5kb2N1bWVudFsgMCBdICkgKS5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdHNlbGVjdGVkSW5kZXggPSB0aGlzLnRhYnMuaW5kZXgoIGZvY3VzZWRUYWIgKSxcblx0XHRcdGdvaW5nRm9yd2FyZCA9IHRydWU7XG5cblx0XHRpZiAoIHRoaXMuX2hhbmRsZVBhZ2VOYXYoIGV2ZW50ICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0c3dpdGNoICggZXZlbnQua2V5Q29kZSApIHtcblx0XHRjYXNlICQudWkua2V5Q29kZS5SSUdIVDpcblx0XHRjYXNlICQudWkua2V5Q29kZS5ET1dOOlxuXHRcdFx0c2VsZWN0ZWRJbmRleCsrO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuVVA6XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuTEVGVDpcblx0XHRcdGdvaW5nRm9yd2FyZCA9IGZhbHNlO1xuXHRcdFx0c2VsZWN0ZWRJbmRleC0tO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuRU5EOlxuXHRcdFx0c2VsZWN0ZWRJbmRleCA9IHRoaXMuYW5jaG9ycy5sZW5ndGggLSAxO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuSE9NRTpcblx0XHRcdHNlbGVjdGVkSW5kZXggPSAwO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuU1BBQ0U6XG5cblx0XHRcdC8vIEFjdGl2YXRlIG9ubHksIG5vIGNvbGxhcHNpbmdcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRjbGVhclRpbWVvdXQoIHRoaXMuYWN0aXZhdGluZyApO1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHNlbGVjdGVkSW5kZXggKTtcblx0XHRcdHJldHVybjtcblx0XHRjYXNlICQudWkua2V5Q29kZS5FTlRFUjpcblxuXHRcdFx0Ly8gVG9nZ2xlIChjYW5jZWwgZGVsYXllZCBhY3RpdmF0aW9uLCBhbGxvdyBjb2xsYXBzaW5nKVxuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdGNsZWFyVGltZW91dCggdGhpcy5hY3RpdmF0aW5nICk7XG5cblx0XHRcdC8vIERldGVybWluZSBpZiB3ZSBzaG91bGQgY29sbGFwc2Ugb3IgYWN0aXZhdGVcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCBzZWxlY3RlZEluZGV4ID09PSB0aGlzLm9wdGlvbnMuYWN0aXZlID8gZmFsc2UgOiBzZWxlY3RlZEluZGV4ICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0ZGVmYXVsdDpcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBGb2N1cyB0aGUgYXBwcm9wcmlhdGUgdGFiLCBiYXNlZCBvbiB3aGljaCBrZXkgd2FzIHByZXNzZWRcblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdGNsZWFyVGltZW91dCggdGhpcy5hY3RpdmF0aW5nICk7XG5cdFx0c2VsZWN0ZWRJbmRleCA9IHRoaXMuX2ZvY3VzTmV4dFRhYiggc2VsZWN0ZWRJbmRleCwgZ29pbmdGb3J3YXJkICk7XG5cblx0XHQvLyBOYXZpZ2F0aW5nIHdpdGggY29udHJvbC9jb21tYW5kIGtleSB3aWxsIHByZXZlbnQgYXV0b21hdGljIGFjdGl2YXRpb25cblx0XHRpZiAoICFldmVudC5jdHJsS2V5ICYmICFldmVudC5tZXRhS2V5ICkge1xuXG5cdFx0XHQvLyBVcGRhdGUgYXJpYS1zZWxlY3RlZCBpbW1lZGlhdGVseSBzbyB0aGF0IEFUIHRoaW5rIHRoZSB0YWIgaXMgYWxyZWFkeSBzZWxlY3RlZC5cblx0XHRcdC8vIE90aGVyd2lzZSBBVCBtYXkgY29uZnVzZSB0aGUgdXNlciBieSBzdGF0aW5nIHRoYXQgdGhleSBuZWVkIHRvIGFjdGl2YXRlIHRoZSB0YWIsXG5cdFx0XHQvLyBidXQgdGhlIHRhYiB3aWxsIGFscmVhZHkgYmUgYWN0aXZhdGVkIGJ5IHRoZSB0aW1lIHRoZSBhbm5vdW5jZW1lbnQgZmluaXNoZXMuXG5cdFx0XHRmb2N1c2VkVGFiLmF0dHIoIFwiYXJpYS1zZWxlY3RlZFwiLCBcImZhbHNlXCIgKTtcblx0XHRcdHRoaXMudGFicy5lcSggc2VsZWN0ZWRJbmRleCApLmF0dHIoIFwiYXJpYS1zZWxlY3RlZFwiLCBcInRydWVcIiApO1xuXG5cdFx0XHR0aGlzLmFjdGl2YXRpbmcgPSB0aGlzLl9kZWxheSggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHRoaXMub3B0aW9uKCBcImFjdGl2ZVwiLCBzZWxlY3RlZEluZGV4ICk7XG5cdFx0XHR9LCB0aGlzLmRlbGF5ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9wYW5lbEtleWRvd246IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRpZiAoIHRoaXMuX2hhbmRsZVBhZ2VOYXYoIGV2ZW50ICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gQ3RybCt1cCBtb3ZlcyBmb2N1cyB0byB0aGUgY3VycmVudCB0YWJcblx0XHRpZiAoIGV2ZW50LmN0cmxLZXkgJiYgZXZlbnQua2V5Q29kZSA9PT0gJC51aS5rZXlDb2RlLlVQICkge1xuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdHRoaXMuYWN0aXZlLnRyaWdnZXIoIFwiZm9jdXNcIiApO1xuXHRcdH1cblx0fSxcblxuXHQvLyBBbHQrcGFnZSB1cC9kb3duIG1vdmVzIGZvY3VzIHRvIHRoZSBwcmV2aW91cy9uZXh0IHRhYiAoYW5kIGFjdGl2YXRlcylcblx0X2hhbmRsZVBhZ2VOYXY6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRpZiAoIGV2ZW50LmFsdEtleSAmJiBldmVudC5rZXlDb2RlID09PSAkLnVpLmtleUNvZGUuUEFHRV9VUCApIHtcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9mb2N1c05leHRUYWIoIHRoaXMub3B0aW9ucy5hY3RpdmUgLSAxLCBmYWxzZSApICk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0aWYgKCBldmVudC5hbHRLZXkgJiYgZXZlbnQua2V5Q29kZSA9PT0gJC51aS5rZXlDb2RlLlBBR0VfRE9XTiApIHtcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9mb2N1c05leHRUYWIoIHRoaXMub3B0aW9ucy5hY3RpdmUgKyAxLCB0cnVlICkgKTtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0fSxcblxuXHRfZmluZE5leHRUYWI6IGZ1bmN0aW9uKCBpbmRleCwgZ29pbmdGb3J3YXJkICkge1xuXHRcdHZhciBsYXN0VGFiSW5kZXggPSB0aGlzLnRhYnMubGVuZ3RoIC0gMTtcblxuXHRcdGZ1bmN0aW9uIGNvbnN0cmFpbigpIHtcblx0XHRcdGlmICggaW5kZXggPiBsYXN0VGFiSW5kZXggKSB7XG5cdFx0XHRcdGluZGV4ID0gMDtcblx0XHRcdH1cblx0XHRcdGlmICggaW5kZXggPCAwICkge1xuXHRcdFx0XHRpbmRleCA9IGxhc3RUYWJJbmRleDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBpbmRleDtcblx0XHR9XG5cblx0XHR3aGlsZSAoICQuaW5BcnJheSggY29uc3RyYWluKCksIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdGluZGV4ID0gZ29pbmdGb3J3YXJkID8gaW5kZXggKyAxIDogaW5kZXggLSAxO1xuXHRcdH1cblxuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfZm9jdXNOZXh0VGFiOiBmdW5jdGlvbiggaW5kZXgsIGdvaW5nRm9yd2FyZCApIHtcblx0XHRpbmRleCA9IHRoaXMuX2ZpbmROZXh0VGFiKCBpbmRleCwgZ29pbmdGb3J3YXJkICk7XG5cdFx0dGhpcy50YWJzLmVxKCBpbmRleCApLnRyaWdnZXIoIFwiZm9jdXNcIiApO1xuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfc2V0T3B0aW9uOiBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRpZiAoIGtleSA9PT0gXCJhY3RpdmVcIiApIHtcblxuXHRcdFx0Ly8gX2FjdGl2YXRlKCkgd2lsbCBoYW5kbGUgaW52YWxpZCB2YWx1ZXMgYW5kIHVwZGF0ZSB0aGlzLm9wdGlvbnNcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB2YWx1ZSApO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdHRoaXMuX3N1cGVyKCBrZXksIHZhbHVlICk7XG5cblx0XHRpZiAoIGtleSA9PT0gXCJjb2xsYXBzaWJsZVwiICkge1xuXHRcdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIFwidWktdGFicy1jb2xsYXBzaWJsZVwiLCBudWxsLCB2YWx1ZSApO1xuXG5cdFx0XHQvLyBTZXR0aW5nIGNvbGxhcHNpYmxlOiBmYWxzZSB3aGlsZSBjb2xsYXBzZWQ7IG9wZW4gZmlyc3QgcGFuZWxcblx0XHRcdGlmICggIXZhbHVlICYmIHRoaXMub3B0aW9ucy5hY3RpdmUgPT09IGZhbHNlICkge1xuXHRcdFx0XHR0aGlzLl9hY3RpdmF0ZSggMCApO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGlmICgga2V5ID09PSBcImV2ZW50XCIgKSB7XG5cdFx0XHR0aGlzLl9zZXR1cEV2ZW50cyggdmFsdWUgKTtcblx0XHR9XG5cblx0XHRpZiAoIGtleSA9PT0gXCJoZWlnaHRTdHlsZVwiICkge1xuXHRcdFx0dGhpcy5fc2V0dXBIZWlnaHRTdHlsZSggdmFsdWUgKTtcblx0XHR9XG5cdH0sXG5cblx0X3Nhbml0aXplU2VsZWN0b3I6IGZ1bmN0aW9uKCBoYXNoICkge1xuXHRcdHJldHVybiBoYXNoID8gaGFzaC5yZXBsYWNlKCAvWyFcIiQlJicoKSorLC5cXC86Ozw9Pj9AXFxbXFxdXFxeYHt8fX5dL2csIFwiXFxcXCQmXCIgKSA6IFwiXCI7XG5cdH0sXG5cblx0cmVmcmVzaDogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIG9wdGlvbnMgPSB0aGlzLm9wdGlvbnMsXG5cdFx0XHRsaXMgPSB0aGlzLnRhYmxpc3QuY2hpbGRyZW4oIFwiOmhhcyhhW2hyZWZdKVwiICk7XG5cblx0XHQvLyBHZXQgZGlzYWJsZWQgdGFicyBmcm9tIGNsYXNzIGF0dHJpYnV0ZSBmcm9tIEhUTUxcblx0XHQvLyB0aGlzIHdpbGwgZ2V0IGNvbnZlcnRlZCB0byBhIGJvb2xlYW4gaWYgbmVlZGVkIGluIF9yZWZyZXNoKClcblx0XHRvcHRpb25zLmRpc2FibGVkID0gJC5tYXAoIGxpcy5maWx0ZXIoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSwgZnVuY3Rpb24oIHRhYiApIHtcblx0XHRcdHJldHVybiBsaXMuaW5kZXgoIHRhYiApO1xuXHRcdH0gKTtcblxuXHRcdHRoaXMuX3Byb2Nlc3NUYWJzKCk7XG5cblx0XHQvLyBXYXMgY29sbGFwc2VkIG9yIG5vIHRhYnNcblx0XHRpZiAoIG9wdGlvbnMuYWN0aXZlID09PSBmYWxzZSB8fCAhdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdG9wdGlvbnMuYWN0aXZlID0gZmFsc2U7XG5cdFx0XHR0aGlzLmFjdGl2ZSA9ICQoKTtcblxuXHRcdC8vIHdhcyBhY3RpdmUsIGJ1dCBhY3RpdmUgdGFiIGlzIGdvbmVcblx0XHR9IGVsc2UgaWYgKCB0aGlzLmFjdGl2ZS5sZW5ndGggJiYgISQuY29udGFpbnMoIHRoaXMudGFibGlzdFsgMCBdLCB0aGlzLmFjdGl2ZVsgMCBdICkgKSB7XG5cblx0XHRcdC8vIGFsbCByZW1haW5pbmcgdGFicyBhcmUgZGlzYWJsZWRcblx0XHRcdGlmICggdGhpcy50YWJzLmxlbmd0aCA9PT0gb3B0aW9ucy5kaXNhYmxlZC5sZW5ndGggKSB7XG5cdFx0XHRcdG9wdGlvbnMuYWN0aXZlID0gZmFsc2U7XG5cdFx0XHRcdHRoaXMuYWN0aXZlID0gJCgpO1xuXG5cdFx0XHQvLyBhY3RpdmF0ZSBwcmV2aW91cyB0YWJcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9maW5kTmV4dFRhYiggTWF0aC5tYXgoIDAsIG9wdGlvbnMuYWN0aXZlIC0gMSApLCBmYWxzZSApICk7XG5cdFx0XHR9XG5cblx0XHQvLyB3YXMgYWN0aXZlLCBhY3RpdmUgdGFiIHN0aWxsIGV4aXN0c1xuXHRcdH0gZWxzZSB7XG5cblx0XHRcdC8vIG1ha2Ugc3VyZSBhY3RpdmUgaW5kZXggaXMgY29ycmVjdFxuXHRcdFx0b3B0aW9ucy5hY3RpdmUgPSB0aGlzLnRhYnMuaW5kZXgoIHRoaXMuYWN0aXZlICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fcmVmcmVzaCgpO1xuXHR9LFxuXG5cdF9yZWZyZXNoOiBmdW5jdGlvbigpIHtcblx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggdGhpcy5vcHRpb25zLmRpc2FibGVkICk7XG5cdFx0dGhpcy5fc2V0dXBFdmVudHMoIHRoaXMub3B0aW9ucy5ldmVudCApO1xuXHRcdHRoaXMuX3NldHVwSGVpZ2h0U3R5bGUoIHRoaXMub3B0aW9ucy5oZWlnaHRTdHlsZSApO1xuXG5cdFx0dGhpcy50YWJzLm5vdCggdGhpcy5hY3RpdmUgKS5hdHRyKCB7XG5cdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJmYWxzZVwiLFxuXHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwiZmFsc2VcIixcblx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdH0gKTtcblx0XHR0aGlzLnBhbmVscy5ub3QoIHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0aGlzLmFjdGl2ZSApIClcblx0XHRcdC5oaWRlKClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdFwiYXJpYS1oaWRkZW5cIjogXCJ0cnVlXCJcblx0XHRcdH0gKTtcblxuXHRcdC8vIE1ha2Ugc3VyZSBvbmUgdGFiIGlzIGluIHRoZSB0YWIgb3JkZXJcblx0XHRpZiAoICF0aGlzLmFjdGl2ZS5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLnRhYnMuZXEoIDAgKS5hdHRyKCBcInRhYkluZGV4XCIsIDAgKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5hY3RpdmVcblx0XHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0XHRcdHRhYkluZGV4OiAwXG5cdFx0XHRcdH0gKTtcblx0XHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLmFjdGl2ZSwgXCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cdFx0XHR0aGlzLl9nZXRQYW5lbEZvclRhYiggdGhpcy5hY3RpdmUgKVxuXHRcdFx0XHQuc2hvdygpXG5cdFx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdFx0XCJhcmlhLWhpZGRlblwiOiBcImZhbHNlXCJcblx0XHRcdFx0fSApO1xuXHRcdH1cblx0fSxcblxuXHRfcHJvY2Vzc1RhYnM6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdHByZXZUYWJzID0gdGhpcy50YWJzLFxuXHRcdFx0cHJldkFuY2hvcnMgPSB0aGlzLmFuY2hvcnMsXG5cdFx0XHRwcmV2UGFuZWxzID0gdGhpcy5wYW5lbHM7XG5cblx0XHR0aGlzLnRhYmxpc3QgPSB0aGlzLl9nZXRMaXN0KCkuYXR0ciggXCJyb2xlXCIsIFwidGFibGlzdFwiICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMudGFibGlzdCwgXCJ1aS10YWJzLW5hdlwiLFxuXHRcdFx0XCJ1aS1oZWxwZXItcmVzZXQgdWktaGVscGVyLWNsZWFyZml4IHVpLXdpZGdldC1oZWFkZXJcIiApO1xuXG5cdFx0Ly8gUHJldmVudCB1c2VycyBmcm9tIGZvY3VzaW5nIGRpc2FibGVkIHRhYnMgdmlhIGNsaWNrXG5cdFx0dGhpcy50YWJsaXN0XG5cdFx0XHQub24oIFwibW91c2Vkb3duXCIgKyB0aGlzLmV2ZW50TmFtZXNwYWNlLCBcIj4gbGlcIiwgZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHRpZiAoICQoIHRoaXMgKS5pcyggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApICkge1xuXHRcdFx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKVxuXG5cdFx0XHQvLyBTdXBwb3J0OiBJRSA8OVxuXHRcdFx0Ly8gUHJldmVudGluZyB0aGUgZGVmYXVsdCBhY3Rpb24gaW4gbW91c2Vkb3duIGRvZXNuJ3QgcHJldmVudCBJRVxuXHRcdFx0Ly8gZnJvbSBmb2N1c2luZyB0aGUgZWxlbWVudCwgc28gaWYgdGhlIGFuY2hvciBnZXRzIGZvY3VzZWQsIGJsdXIuXG5cdFx0XHQvLyBXZSBkb24ndCBoYXZlIHRvIHdvcnJ5IGFib3V0IGZvY3VzaW5nIHRoZSBwcmV2aW91c2x5IGZvY3VzZWRcblx0XHRcdC8vIGVsZW1lbnQgc2luY2UgY2xpY2tpbmcgb24gYSBub24tZm9jdXNhYmxlIGVsZW1lbnQgc2hvdWxkIGZvY3VzXG5cdFx0XHQvLyB0aGUgYm9keSBhbnl3YXkuXG5cdFx0XHQub24oIFwiZm9jdXNcIiArIHRoaXMuZXZlbnROYW1lc3BhY2UsIFwiLnVpLXRhYnMtYW5jaG9yXCIsIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRpZiAoICQoIHRoaXMgKS5jbG9zZXN0KCBcImxpXCIgKS5pcyggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApICkge1xuXHRcdFx0XHRcdHRoaXMuYmx1cigpO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cblx0XHR0aGlzLnRhYnMgPSB0aGlzLnRhYmxpc3QuZmluZCggXCI+IGxpOmhhcyhhW2hyZWZdKVwiIClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdHJvbGU6IFwidGFiXCIsXG5cdFx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdFx0fSApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnRhYnMsIFwidWktdGFicy10YWJcIiwgXCJ1aS1zdGF0ZS1kZWZhdWx0XCIgKTtcblxuXHRcdHRoaXMuYW5jaG9ycyA9IHRoaXMudGFicy5tYXAoIGZ1bmN0aW9uKCkge1xuXHRcdFx0cmV0dXJuICQoIFwiYVwiLCB0aGlzIClbIDAgXTtcblx0XHR9IClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdFx0fSApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLmFuY2hvcnMsIFwidWktdGFicy1hbmNob3JcIiApO1xuXG5cdFx0dGhpcy5wYW5lbHMgPSAkKCk7XG5cblx0XHR0aGlzLmFuY2hvcnMuZWFjaCggZnVuY3Rpb24oIGksIGFuY2hvciApIHtcblx0XHRcdHZhciBzZWxlY3RvciwgcGFuZWwsIHBhbmVsSWQsXG5cdFx0XHRcdGFuY2hvcklkID0gJCggYW5jaG9yICkudW5pcXVlSWQoKS5hdHRyKCBcImlkXCIgKSxcblx0XHRcdFx0dGFiID0gJCggYW5jaG9yICkuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdG9yaWdpbmFsQXJpYUNvbnRyb2xzID0gdGFiLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICk7XG5cblx0XHRcdC8vIElubGluZSB0YWJcblx0XHRcdGlmICggdGhhdC5faXNMb2NhbCggYW5jaG9yICkgKSB7XG5cdFx0XHRcdHNlbGVjdG9yID0gYW5jaG9yLmhhc2g7XG5cdFx0XHRcdHBhbmVsSWQgPSBzZWxlY3Rvci5zdWJzdHJpbmcoIDEgKTtcblx0XHRcdFx0cGFuZWwgPSB0aGF0LmVsZW1lbnQuZmluZCggdGhhdC5fc2FuaXRpemVTZWxlY3Rvciggc2VsZWN0b3IgKSApO1xuXG5cdFx0XHQvLyByZW1vdGUgdGFiXG5cdFx0XHR9IGVsc2Uge1xuXG5cdFx0XHRcdC8vIElmIHRoZSB0YWIgZG9lc24ndCBhbHJlYWR5IGhhdmUgYXJpYS1jb250cm9scyxcblx0XHRcdFx0Ly8gZ2VuZXJhdGUgYW4gaWQgYnkgdXNpbmcgYSB0aHJvdy1hd2F5IGVsZW1lbnRcblx0XHRcdFx0cGFuZWxJZCA9IHRhYi5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApIHx8ICQoIHt9ICkudW5pcXVlSWQoKVsgMCBdLmlkO1xuXHRcdFx0XHRzZWxlY3RvciA9IFwiI1wiICsgcGFuZWxJZDtcblx0XHRcdFx0cGFuZWwgPSB0aGF0LmVsZW1lbnQuZmluZCggc2VsZWN0b3IgKTtcblx0XHRcdFx0aWYgKCAhcGFuZWwubGVuZ3RoICkge1xuXHRcdFx0XHRcdHBhbmVsID0gdGhhdC5fY3JlYXRlUGFuZWwoIHBhbmVsSWQgKTtcblx0XHRcdFx0XHRwYW5lbC5pbnNlcnRBZnRlciggdGhhdC5wYW5lbHNbIGkgLSAxIF0gfHwgdGhhdC50YWJsaXN0ICk7XG5cdFx0XHRcdH1cblx0XHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWxpdmVcIiwgXCJwb2xpdGVcIiApO1xuXHRcdFx0fVxuXG5cdFx0XHRpZiAoIHBhbmVsLmxlbmd0aCApIHtcblx0XHRcdFx0dGhhdC5wYW5lbHMgPSB0aGF0LnBhbmVscy5hZGQoIHBhbmVsICk7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIG9yaWdpbmFsQXJpYUNvbnRyb2xzICkge1xuXHRcdFx0XHR0YWIuZGF0YSggXCJ1aS10YWJzLWFyaWEtY29udHJvbHNcIiwgb3JpZ2luYWxBcmlhQ29udHJvbHMgKTtcblx0XHRcdH1cblx0XHRcdHRhYi5hdHRyKCB7XG5cdFx0XHRcdFwiYXJpYS1jb250cm9sc1wiOiBwYW5lbElkLFxuXHRcdFx0XHRcImFyaWEtbGFiZWxsZWRieVwiOiBhbmNob3JJZFxuXHRcdFx0fSApO1xuXHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWxhYmVsbGVkYnlcIiwgYW5jaG9ySWQgKTtcblx0XHR9ICk7XG5cblx0XHR0aGlzLnBhbmVscy5hdHRyKCBcInJvbGVcIiwgXCJ0YWJwYW5lbFwiICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMucGFuZWxzLCBcInVpLXRhYnMtcGFuZWxcIiwgXCJ1aS13aWRnZXQtY29udGVudFwiICk7XG5cblx0XHQvLyBBdm9pZCBtZW1vcnkgbGVha3MgKCMxMDA1Nilcblx0XHRpZiAoIHByZXZUYWJzICkge1xuXHRcdFx0dGhpcy5fb2ZmKCBwcmV2VGFicy5ub3QoIHRoaXMudGFicyApICk7XG5cdFx0XHR0aGlzLl9vZmYoIHByZXZBbmNob3JzLm5vdCggdGhpcy5hbmNob3JzICkgKTtcblx0XHRcdHRoaXMuX29mZiggcHJldlBhbmVscy5ub3QoIHRoaXMucGFuZWxzICkgKTtcblx0XHR9XG5cdH0sXG5cblx0Ly8gQWxsb3cgb3ZlcnJpZGluZyBob3cgdG8gZmluZCB0aGUgbGlzdCBmb3IgcmFyZSB1c2FnZSBzY2VuYXJpb3MgKCM3NzE1KVxuXHRfZ2V0TGlzdDogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMudGFibGlzdCB8fCB0aGlzLmVsZW1lbnQuZmluZCggXCJvbCwgdWxcIiApLmVxKCAwICk7XG5cdH0sXG5cblx0X2NyZWF0ZVBhbmVsOiBmdW5jdGlvbiggaWQgKSB7XG5cdFx0cmV0dXJuICQoIFwiPGRpdj5cIiApXG5cdFx0XHQuYXR0ciggXCJpZFwiLCBpZCApXG5cdFx0XHQuZGF0YSggXCJ1aS10YWJzLWRlc3Ryb3lcIiwgdHJ1ZSApO1xuXHR9LFxuXG5cdF9zZXRPcHRpb25EaXNhYmxlZDogZnVuY3Rpb24oIGRpc2FibGVkICkge1xuXHRcdHZhciBjdXJyZW50SXRlbSwgbGksIGk7XG5cblx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIGRpc2FibGVkICkgKSB7XG5cdFx0XHRpZiAoICFkaXNhYmxlZC5sZW5ndGggKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gZmFsc2U7XG5cdFx0XHR9IGVsc2UgaWYgKCBkaXNhYmxlZC5sZW5ndGggPT09IHRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gdHJ1ZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBEaXNhYmxlIHRhYnNcblx0XHRmb3IgKCBpID0gMDsgKCBsaSA9IHRoaXMudGFic1sgaSBdICk7IGkrKyApIHtcblx0XHRcdGN1cnJlbnRJdGVtID0gJCggbGkgKTtcblx0XHRcdGlmICggZGlzYWJsZWQgPT09IHRydWUgfHwgJC5pbkFycmF5KCBpLCBkaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdFx0Y3VycmVudEl0ZW0uYXR0ciggXCJhcmlhLWRpc2FibGVkXCIsIFwidHJ1ZVwiICk7XG5cdFx0XHRcdHRoaXMuX2FkZENsYXNzKCBjdXJyZW50SXRlbSwgbnVsbCwgXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRjdXJyZW50SXRlbS5yZW1vdmVBdHRyKCBcImFyaWEtZGlzYWJsZWRcIiApO1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggY3VycmVudEl0ZW0sIG51bGwsIFwidWktc3RhdGUtZGlzYWJsZWRcIiApO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMub3B0aW9ucy5kaXNhYmxlZCA9IGRpc2FibGVkO1xuXG5cdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIHRoaXMud2lkZ2V0KCksIHRoaXMud2lkZ2V0RnVsbE5hbWUgKyBcIi1kaXNhYmxlZFwiLCBudWxsLFxuXHRcdFx0ZGlzYWJsZWQgPT09IHRydWUgKTtcblx0fSxcblxuXHRfc2V0dXBFdmVudHM6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgZXZlbnRzID0ge307XG5cdFx0aWYgKCBldmVudCApIHtcblx0XHRcdCQuZWFjaCggZXZlbnQuc3BsaXQoIFwiIFwiICksIGZ1bmN0aW9uKCBpbmRleCwgZXZlbnROYW1lICkge1xuXHRcdFx0XHRldmVudHNbIGV2ZW50TmFtZSBdID0gXCJfZXZlbnRIYW5kbGVyXCI7XG5cdFx0XHR9ICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fb2ZmKCB0aGlzLmFuY2hvcnMuYWRkKCB0aGlzLnRhYnMgKS5hZGQoIHRoaXMucGFuZWxzICkgKTtcblxuXHRcdC8vIEFsd2F5cyBwcmV2ZW50IHRoZSBkZWZhdWx0IGFjdGlvbiwgZXZlbiB3aGVuIGRpc2FibGVkXG5cdFx0dGhpcy5fb24oIHRydWUsIHRoaXMuYW5jaG9ycywge1xuXHRcdFx0Y2xpY2s6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdFx0dGhpcy5fb24oIHRoaXMuYW5jaG9ycywgZXZlbnRzICk7XG5cdFx0dGhpcy5fb24oIHRoaXMudGFicywgeyBrZXlkb3duOiBcIl90YWJLZXlkb3duXCIgfSApO1xuXHRcdHRoaXMuX29uKCB0aGlzLnBhbmVscywgeyBrZXlkb3duOiBcIl9wYW5lbEtleWRvd25cIiB9ICk7XG5cblx0XHR0aGlzLl9mb2N1c2FibGUoIHRoaXMudGFicyApO1xuXHRcdHRoaXMuX2hvdmVyYWJsZSggdGhpcy50YWJzICk7XG5cdH0sXG5cblx0X3NldHVwSGVpZ2h0U3R5bGU6IGZ1bmN0aW9uKCBoZWlnaHRTdHlsZSApIHtcblx0XHR2YXIgbWF4SGVpZ2h0LFxuXHRcdFx0cGFyZW50ID0gdGhpcy5lbGVtZW50LnBhcmVudCgpO1xuXG5cdFx0aWYgKCBoZWlnaHRTdHlsZSA9PT0gXCJmaWxsXCIgKSB7XG5cdFx0XHRtYXhIZWlnaHQgPSBwYXJlbnQuaGVpZ2h0KCk7XG5cdFx0XHRtYXhIZWlnaHQgLT0gdGhpcy5lbGVtZW50Lm91dGVySGVpZ2h0KCkgLSB0aGlzLmVsZW1lbnQuaGVpZ2h0KCk7XG5cblx0XHRcdHRoaXMuZWxlbWVudC5zaWJsaW5ncyggXCI6dmlzaWJsZVwiICkuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHZhciBlbGVtID0gJCggdGhpcyApLFxuXHRcdFx0XHRcdHBvc2l0aW9uID0gZWxlbS5jc3MoIFwicG9zaXRpb25cIiApO1xuXG5cdFx0XHRcdGlmICggcG9zaXRpb24gPT09IFwiYWJzb2x1dGVcIiB8fCBwb3NpdGlvbiA9PT0gXCJmaXhlZFwiICkge1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRtYXhIZWlnaHQgLT0gZWxlbS5vdXRlckhlaWdodCggdHJ1ZSApO1xuXHRcdFx0fSApO1xuXG5cdFx0XHR0aGlzLmVsZW1lbnQuY2hpbGRyZW4oKS5ub3QoIHRoaXMucGFuZWxzICkuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdG1heEhlaWdodCAtPSAkKCB0aGlzICkub3V0ZXJIZWlnaHQoIHRydWUgKTtcblx0XHRcdH0gKTtcblxuXHRcdFx0dGhpcy5wYW5lbHMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5oZWlnaHQoIE1hdGgubWF4KCAwLCBtYXhIZWlnaHQgLVxuXHRcdFx0XHRcdCQoIHRoaXMgKS5pbm5lckhlaWdodCgpICsgJCggdGhpcyApLmhlaWdodCgpICkgKTtcblx0XHRcdH0gKVxuXHRcdFx0XHQuY3NzKCBcIm92ZXJmbG93XCIsIFwiYXV0b1wiICk7XG5cdFx0fSBlbHNlIGlmICggaGVpZ2h0U3R5bGUgPT09IFwiYXV0b1wiICkge1xuXHRcdFx0bWF4SGVpZ2h0ID0gMDtcblx0XHRcdHRoaXMucGFuZWxzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRtYXhIZWlnaHQgPSBNYXRoLm1heCggbWF4SGVpZ2h0LCAkKCB0aGlzICkuaGVpZ2h0KCBcIlwiICkuaGVpZ2h0KCkgKTtcblx0XHRcdH0gKS5oZWlnaHQoIG1heEhlaWdodCApO1xuXHRcdH1cblx0fSxcblxuXHRfZXZlbnRIYW5kbGVyOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIG9wdGlvbnMgPSB0aGlzLm9wdGlvbnMsXG5cdFx0XHRhY3RpdmUgPSB0aGlzLmFjdGl2ZSxcblx0XHRcdGFuY2hvciA9ICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSxcblx0XHRcdHRhYiA9IGFuY2hvci5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdGNsaWNrZWRJc0FjdGl2ZSA9IHRhYlsgMCBdID09PSBhY3RpdmVbIDAgXSxcblx0XHRcdGNvbGxhcHNpbmcgPSBjbGlja2VkSXNBY3RpdmUgJiYgb3B0aW9ucy5jb2xsYXBzaWJsZSxcblx0XHRcdHRvU2hvdyA9IGNvbGxhcHNpbmcgPyAkKCkgOiB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGFiICksXG5cdFx0XHR0b0hpZGUgPSAhYWN0aXZlLmxlbmd0aCA/ICQoKSA6IHRoaXMuX2dldFBhbmVsRm9yVGFiKCBhY3RpdmUgKSxcblx0XHRcdGV2ZW50RGF0YSA9IHtcblx0XHRcdFx0b2xkVGFiOiBhY3RpdmUsXG5cdFx0XHRcdG9sZFBhbmVsOiB0b0hpZGUsXG5cdFx0XHRcdG5ld1RhYjogY29sbGFwc2luZyA/ICQoKSA6IHRhYixcblx0XHRcdFx0bmV3UGFuZWw6IHRvU2hvd1xuXHRcdFx0fTtcblxuXHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cblx0XHRpZiAoIHRhYi5oYXNDbGFzcyggXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICkgfHxcblxuXHRcdFx0XHQvLyB0YWIgaXMgYWxyZWFkeSBsb2FkaW5nXG5cdFx0XHRcdHRhYi5oYXNDbGFzcyggXCJ1aS10YWJzLWxvYWRpbmdcIiApIHx8XG5cblx0XHRcdFx0Ly8gY2FuJ3Qgc3dpdGNoIGR1cm5pbmcgYW4gYW5pbWF0aW9uXG5cdFx0XHRcdHRoaXMucnVubmluZyB8fFxuXG5cdFx0XHRcdC8vIGNsaWNrIG9uIGFjdGl2ZSBoZWFkZXIsIGJ1dCBub3QgY29sbGFwc2libGVcblx0XHRcdFx0KCBjbGlja2VkSXNBY3RpdmUgJiYgIW9wdGlvbnMuY29sbGFwc2libGUgKSB8fFxuXG5cdFx0XHRcdC8vIGFsbG93IGNhbmNlbGluZyBhY3RpdmF0aW9uXG5cdFx0XHRcdCggdGhpcy5fdHJpZ2dlciggXCJiZWZvcmVBY3RpdmF0ZVwiLCBldmVudCwgZXZlbnREYXRhICkgPT09IGZhbHNlICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0b3B0aW9ucy5hY3RpdmUgPSBjb2xsYXBzaW5nID8gZmFsc2UgOiB0aGlzLnRhYnMuaW5kZXgoIHRhYiApO1xuXG5cdFx0dGhpcy5hY3RpdmUgPSBjbGlja2VkSXNBY3RpdmUgPyAkKCkgOiB0YWI7XG5cdFx0aWYgKCB0aGlzLnhociApIHtcblx0XHRcdHRoaXMueGhyLmFib3J0KCk7XG5cdFx0fVxuXG5cdFx0aWYgKCAhdG9IaWRlLmxlbmd0aCAmJiAhdG9TaG93Lmxlbmd0aCApIHtcblx0XHRcdCQuZXJyb3IoIFwialF1ZXJ5IFVJIFRhYnM6IE1pc21hdGNoaW5nIGZyYWdtZW50IGlkZW50aWZpZXIuXCIgKTtcblx0XHR9XG5cblx0XHRpZiAoIHRvU2hvdy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLmxvYWQoIHRoaXMudGFicy5pbmRleCggdGFiICksIGV2ZW50ICk7XG5cdFx0fVxuXHRcdHRoaXMuX3RvZ2dsZSggZXZlbnQsIGV2ZW50RGF0YSApO1xuXHR9LFxuXG5cdC8vIEhhbmRsZXMgc2hvdy9oaWRlIGZvciBzZWxlY3RpbmcgdGFic1xuXHRfdG9nZ2xlOiBmdW5jdGlvbiggZXZlbnQsIGV2ZW50RGF0YSApIHtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHR0b1Nob3cgPSBldmVudERhdGEubmV3UGFuZWwsXG5cdFx0XHR0b0hpZGUgPSBldmVudERhdGEub2xkUGFuZWw7XG5cblx0XHR0aGlzLnJ1bm5pbmcgPSB0cnVlO1xuXG5cdFx0ZnVuY3Rpb24gY29tcGxldGUoKSB7XG5cdFx0XHR0aGF0LnJ1bm5pbmcgPSBmYWxzZTtcblx0XHRcdHRoYXQuX3RyaWdnZXIoIFwiYWN0aXZhdGVcIiwgZXZlbnQsIGV2ZW50RGF0YSApO1xuXHRcdH1cblxuXHRcdGZ1bmN0aW9uIHNob3coKSB7XG5cdFx0XHR0aGF0Ll9hZGRDbGFzcyggZXZlbnREYXRhLm5ld1RhYi5jbG9zZXN0KCBcImxpXCIgKSwgXCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cblx0XHRcdGlmICggdG9TaG93Lmxlbmd0aCAmJiB0aGF0Lm9wdGlvbnMuc2hvdyApIHtcblx0XHRcdFx0dGhhdC5fc2hvdyggdG9TaG93LCB0aGF0Lm9wdGlvbnMuc2hvdywgY29tcGxldGUgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRvU2hvdy5zaG93KCk7XG5cdFx0XHRcdGNvbXBsZXRlKCk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gU3RhcnQgb3V0IGJ5IGhpZGluZywgdGhlbiBzaG93aW5nLCB0aGVuIGNvbXBsZXRpbmdcblx0XHRpZiAoIHRvSGlkZS5sZW5ndGggJiYgdGhpcy5vcHRpb25zLmhpZGUgKSB7XG5cdFx0XHR0aGlzLl9oaWRlKCB0b0hpZGUsIHRoaXMub3B0aW9ucy5oaWRlLCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dGhhdC5fcmVtb3ZlQ2xhc3MoIGV2ZW50RGF0YS5vbGRUYWIuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdFx0XCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cdFx0XHRcdHNob3coKTtcblx0XHRcdH0gKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIGV2ZW50RGF0YS5vbGRUYWIuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXHRcdFx0dG9IaWRlLmhpZGUoKTtcblx0XHRcdHNob3coKTtcblx0XHR9XG5cblx0XHR0b0hpZGUuYXR0ciggXCJhcmlhLWhpZGRlblwiLCBcInRydWVcIiApO1xuXHRcdGV2ZW50RGF0YS5vbGRUYWIuYXR0cigge1xuXHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwiZmFsc2VcIixcblx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcImZhbHNlXCJcblx0XHR9ICk7XG5cblx0XHQvLyBJZiB3ZSdyZSBzd2l0Y2hpbmcgdGFicywgcmVtb3ZlIHRoZSBvbGQgdGFiIGZyb20gdGhlIHRhYiBvcmRlci5cblx0XHQvLyBJZiB3ZSdyZSBvcGVuaW5nIGZyb20gY29sbGFwc2VkIHN0YXRlLCByZW1vdmUgdGhlIHByZXZpb3VzIHRhYiBmcm9tIHRoZSB0YWIgb3JkZXIuXG5cdFx0Ly8gSWYgd2UncmUgY29sbGFwc2luZywgdGhlbiBrZWVwIHRoZSBjb2xsYXBzaW5nIHRhYiBpbiB0aGUgdGFiIG9yZGVyLlxuXHRcdGlmICggdG9TaG93Lmxlbmd0aCAmJiB0b0hpZGUubGVuZ3RoICkge1xuXHRcdFx0ZXZlbnREYXRhLm9sZFRhYi5hdHRyKCBcInRhYkluZGV4XCIsIC0xICk7XG5cdFx0fSBlbHNlIGlmICggdG9TaG93Lmxlbmd0aCApIHtcblx0XHRcdHRoaXMudGFicy5maWx0ZXIoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRyZXR1cm4gJCggdGhpcyApLmF0dHIoIFwidGFiSW5kZXhcIiApID09PSAwO1xuXHRcdFx0fSApXG5cdFx0XHRcdC5hdHRyKCBcInRhYkluZGV4XCIsIC0xICk7XG5cdFx0fVxuXG5cdFx0dG9TaG93LmF0dHIoIFwiYXJpYS1oaWRkZW5cIiwgXCJmYWxzZVwiICk7XG5cdFx0ZXZlbnREYXRhLm5ld1RhYi5hdHRyKCB7XG5cdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHR0YWJJbmRleDogMFxuXHRcdH0gKTtcblx0fSxcblxuXHRfYWN0aXZhdGU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHR2YXIgYW5jaG9yLFxuXHRcdFx0YWN0aXZlID0gdGhpcy5fZmluZEFjdGl2ZSggaW5kZXggKTtcblxuXHRcdC8vIFRyeWluZyB0byBhY3RpdmF0ZSB0aGUgYWxyZWFkeSBhY3RpdmUgcGFuZWxcblx0XHRpZiAoIGFjdGl2ZVsgMCBdID09PSB0aGlzLmFjdGl2ZVsgMCBdICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIFRyeWluZyB0byBjb2xsYXBzZSwgc2ltdWxhdGUgYSBjbGljayBvbiB0aGUgY3VycmVudCBhY3RpdmUgaGVhZGVyXG5cdFx0aWYgKCAhYWN0aXZlLmxlbmd0aCApIHtcblx0XHRcdGFjdGl2ZSA9IHRoaXMuYWN0aXZlO1xuXHRcdH1cblxuXHRcdGFuY2hvciA9IGFjdGl2ZS5maW5kKCBcIi51aS10YWJzLWFuY2hvclwiIClbIDAgXTtcblx0XHR0aGlzLl9ldmVudEhhbmRsZXIoIHtcblx0XHRcdHRhcmdldDogYW5jaG9yLFxuXHRcdFx0Y3VycmVudFRhcmdldDogYW5jaG9yLFxuXHRcdFx0cHJldmVudERlZmF1bHQ6ICQubm9vcFxuXHRcdH0gKTtcblx0fSxcblxuXHRfZmluZEFjdGl2ZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHJldHVybiBpbmRleCA9PT0gZmFsc2UgPyAkKCkgOiB0aGlzLnRhYnMuZXEoIGluZGV4ICk7XG5cdH0sXG5cblx0X2dldEluZGV4OiBmdW5jdGlvbiggaW5kZXggKSB7XG5cblx0XHQvLyBtZXRhLWZ1bmN0aW9uIHRvIGdpdmUgdXNlcnMgb3B0aW9uIHRvIHByb3ZpZGUgYSBocmVmIHN0cmluZyBpbnN0ZWFkIG9mIGEgbnVtZXJpY2FsIGluZGV4LlxuXHRcdGlmICggdHlwZW9mIGluZGV4ID09PSBcInN0cmluZ1wiICkge1xuXHRcdFx0aW5kZXggPSB0aGlzLmFuY2hvcnMuaW5kZXgoIHRoaXMuYW5jaG9ycy5maWx0ZXIoIFwiW2hyZWYkPSdcIiArXG5cdFx0XHRcdCQuZXNjYXBlU2VsZWN0b3IoIGluZGV4ICkgKyBcIiddXCIgKSApO1xuXHRcdH1cblxuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfZGVzdHJveTogZnVuY3Rpb24oKSB7XG5cdFx0aWYgKCB0aGlzLnhociApIHtcblx0XHRcdHRoaXMueGhyLmFib3J0KCk7XG5cdFx0fVxuXG5cdFx0dGhpcy50YWJsaXN0XG5cdFx0XHQucmVtb3ZlQXR0ciggXCJyb2xlXCIgKVxuXHRcdFx0Lm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApO1xuXG5cdFx0dGhpcy5hbmNob3JzXG5cdFx0XHQucmVtb3ZlQXR0ciggXCJyb2xlIHRhYkluZGV4XCIgKVxuXHRcdFx0LnJlbW92ZVVuaXF1ZUlkKCk7XG5cblx0XHR0aGlzLnRhYnMuYWRkKCB0aGlzLnBhbmVscyApLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0aWYgKCAkLmRhdGEoIHRoaXMsIFwidWktdGFicy1kZXN0cm95XCIgKSApIHtcblx0XHRcdFx0JCggdGhpcyApLnJlbW92ZSgpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0JCggdGhpcyApLnJlbW92ZUF0dHIoIFwicm9sZSB0YWJJbmRleCBcIiArXG5cdFx0XHRcdFx0XCJhcmlhLWxpdmUgYXJpYS1idXN5IGFyaWEtc2VsZWN0ZWQgYXJpYS1sYWJlbGxlZGJ5IGFyaWEtaGlkZGVuIGFyaWEtZXhwYW5kZWRcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblxuXHRcdHRoaXMudGFicy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdHZhciBsaSA9ICQoIHRoaXMgKSxcblx0XHRcdFx0cHJldiA9IGxpLmRhdGEoIFwidWktdGFicy1hcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRcdGlmICggcHJldiApIHtcblx0XHRcdFx0bGlcblx0XHRcdFx0XHQuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIsIHByZXYgKVxuXHRcdFx0XHRcdC5yZW1vdmVEYXRhKCBcInVpLXRhYnMtYXJpYS1jb250cm9sc1wiICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRsaS5yZW1vdmVBdHRyKCBcImFyaWEtY29udHJvbHNcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblxuXHRcdHRoaXMucGFuZWxzLnNob3coKTtcblxuXHRcdGlmICggdGhpcy5vcHRpb25zLmhlaWdodFN0eWxlICE9PSBcImNvbnRlbnRcIiApIHtcblx0XHRcdHRoaXMucGFuZWxzLmNzcyggXCJoZWlnaHRcIiwgXCJcIiApO1xuXHRcdH1cblx0fSxcblxuXHRlbmFibGU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHR2YXIgZGlzYWJsZWQgPSB0aGlzLm9wdGlvbnMuZGlzYWJsZWQ7XG5cdFx0aWYgKCBkaXNhYmxlZCA9PT0gZmFsc2UgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0aWYgKCBpbmRleCA9PT0gdW5kZWZpbmVkICkge1xuXHRcdFx0ZGlzYWJsZWQgPSBmYWxzZTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0aW5kZXggPSB0aGlzLl9nZXRJbmRleCggaW5kZXggKTtcblx0XHRcdGlmICggQXJyYXkuaXNBcnJheSggZGlzYWJsZWQgKSApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSAkLm1hcCggZGlzYWJsZWQsIGZ1bmN0aW9uKCBudW0gKSB7XG5cdFx0XHRcdFx0cmV0dXJuIG51bSAhPT0gaW5kZXggPyBudW0gOiBudWxsO1xuXHRcdFx0XHR9ICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRkaXNhYmxlZCA9ICQubWFwKCB0aGlzLnRhYnMsIGZ1bmN0aW9uKCBsaSwgbnVtICkge1xuXHRcdFx0XHRcdHJldHVybiBudW0gIT09IGluZGV4ID8gbnVtIDogbnVsbDtcblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXHRcdH1cblx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggZGlzYWJsZWQgKTtcblx0fSxcblxuXHRkaXNhYmxlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0dmFyIGRpc2FibGVkID0gdGhpcy5vcHRpb25zLmRpc2FibGVkO1xuXHRcdGlmICggZGlzYWJsZWQgPT09IHRydWUgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0aWYgKCBpbmRleCA9PT0gdW5kZWZpbmVkICkge1xuXHRcdFx0ZGlzYWJsZWQgPSB0cnVlO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbmRleCA9IHRoaXMuX2dldEluZGV4KCBpbmRleCApO1xuXHRcdFx0aWYgKCAkLmluQXJyYXkoIGluZGV4LCBkaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBBcnJheS5pc0FycmF5KCBkaXNhYmxlZCApICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9ICQubWVyZ2UoIFsgaW5kZXggXSwgZGlzYWJsZWQgKS5zb3J0KCk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRkaXNhYmxlZCA9IFsgaW5kZXggXTtcblx0XHRcdH1cblx0XHR9XG5cdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIGRpc2FibGVkICk7XG5cdH0sXG5cblx0bG9hZDogZnVuY3Rpb24oIGluZGV4LCBldmVudCApIHtcblx0XHRpbmRleCA9IHRoaXMuX2dldEluZGV4KCBpbmRleCApO1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdHRhYiA9IHRoaXMudGFicy5lcSggaW5kZXggKSxcblx0XHRcdGFuY2hvciA9IHRhYi5maW5kKCBcIi51aS10YWJzLWFuY2hvclwiICksXG5cdFx0XHRwYW5lbCA9IHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0YWIgKSxcblx0XHRcdGV2ZW50RGF0YSA9IHtcblx0XHRcdFx0dGFiOiB0YWIsXG5cdFx0XHRcdHBhbmVsOiBwYW5lbFxuXHRcdFx0fSxcblx0XHRcdGNvbXBsZXRlID0gZnVuY3Rpb24oIGpxWEhSLCBzdGF0dXMgKSB7XG5cdFx0XHRcdGlmICggc3RhdHVzID09PSBcImFib3J0XCIgKSB7XG5cdFx0XHRcdFx0dGhhdC5wYW5lbHMuc3RvcCggZmFsc2UsIHRydWUgKTtcblx0XHRcdFx0fVxuXG5cdFx0XHRcdHRoYXQuX3JlbW92ZUNsYXNzKCB0YWIsIFwidWktdGFicy1sb2FkaW5nXCIgKTtcblx0XHRcdFx0cGFuZWwucmVtb3ZlQXR0ciggXCJhcmlhLWJ1c3lcIiApO1xuXG5cdFx0XHRcdGlmICgganFYSFIgPT09IHRoYXQueGhyICkge1xuXHRcdFx0XHRcdGRlbGV0ZSB0aGF0Lnhocjtcblx0XHRcdFx0fVxuXHRcdFx0fTtcblxuXHRcdC8vIE5vdCByZW1vdGVcblx0XHRpZiAoIHRoaXMuX2lzTG9jYWwoIGFuY2hvclsgMCBdICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0dGhpcy54aHIgPSAkLmFqYXgoIHRoaXMuX2FqYXhTZXR0aW5ncyggYW5jaG9yLCBldmVudCwgZXZlbnREYXRhICkgKTtcblxuXHRcdC8vIFN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0Ly8galF1ZXJ5IDwxLjggcmV0dXJucyBmYWxzZSBpZiB0aGUgcmVxdWVzdCBpcyBjYW5jZWxlZCBpbiBiZWZvcmVTZW5kLFxuXHRcdC8vIGJ1dCBhcyBvZiAxLjgsICQuYWpheCgpIGFsd2F5cyByZXR1cm5zIGEganFYSFIgb2JqZWN0LlxuXHRcdGlmICggdGhpcy54aHIgJiYgdGhpcy54aHIuc3RhdHVzVGV4dCAhPT0gXCJjYW5jZWxlZFwiICkge1xuXHRcdFx0dGhpcy5fYWRkQ2xhc3MoIHRhYiwgXCJ1aS10YWJzLWxvYWRpbmdcIiApO1xuXHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWJ1c3lcIiwgXCJ0cnVlXCIgKTtcblxuXHRcdFx0dGhpcy54aHJcblx0XHRcdFx0LmRvbmUoIGZ1bmN0aW9uKCByZXNwb25zZSwgc3RhdHVzLCBqcVhIUiApIHtcblxuXHRcdFx0XHRcdC8vIHN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0XHRcdFx0Ly8gaHR0cDovL2J1Z3MuanF1ZXJ5LmNvbS90aWNrZXQvMTE3Nzhcblx0XHRcdFx0XHRzZXRUaW1lb3V0KCBmdW5jdGlvbigpIHtcblx0XHRcdFx0XHRcdHBhbmVsLmh0bWwoIHJlc3BvbnNlICk7XG5cdFx0XHRcdFx0XHR0aGF0Ll90cmlnZ2VyKCBcImxvYWRcIiwgZXZlbnQsIGV2ZW50RGF0YSApO1xuXG5cdFx0XHRcdFx0XHRjb21wbGV0ZSgganFYSFIsIHN0YXR1cyApO1xuXHRcdFx0XHRcdH0sIDEgKTtcblx0XHRcdFx0fSApXG5cdFx0XHRcdC5mYWlsKCBmdW5jdGlvbigganFYSFIsIHN0YXR1cyApIHtcblxuXHRcdFx0XHRcdC8vIHN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0XHRcdFx0Ly8gaHR0cDovL2J1Z3MuanF1ZXJ5LmNvbS90aWNrZXQvMTE3Nzhcblx0XHRcdFx0XHRzZXRUaW1lb3V0KCBmdW5jdGlvbigpIHtcblx0XHRcdFx0XHRcdGNvbXBsZXRlKCBqcVhIUiwgc3RhdHVzICk7XG5cdFx0XHRcdFx0fSwgMSApO1xuXHRcdFx0XHR9ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9hamF4U2V0dGluZ3M6IGZ1bmN0aW9uKCBhbmNob3IsIGV2ZW50LCBldmVudERhdGEgKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXHRcdHJldHVybiB7XG5cblx0XHRcdC8vIFN1cHBvcnQ6IElFIDwxMSBvbmx5XG5cdFx0XHQvLyBTdHJpcCBhbnkgaGFzaCB0aGF0IGV4aXN0cyB0byBwcmV2ZW50IGVycm9ycyB3aXRoIHRoZSBBamF4IHJlcXVlc3Rcblx0XHRcdHVybDogYW5jaG9yLmF0dHIoIFwiaHJlZlwiICkucmVwbGFjZSggLyMuKiQvLCBcIlwiICksXG5cdFx0XHRiZWZvcmVTZW5kOiBmdW5jdGlvbigganFYSFIsIHNldHRpbmdzICkge1xuXHRcdFx0XHRyZXR1cm4gdGhhdC5fdHJpZ2dlciggXCJiZWZvcmVMb2FkXCIsIGV2ZW50LFxuXHRcdFx0XHRcdCQuZXh0ZW5kKCB7IGpxWEhSOiBqcVhIUiwgYWpheFNldHRpbmdzOiBzZXR0aW5ncyB9LCBldmVudERhdGEgKSApO1xuXHRcdFx0fVxuXHRcdH07XG5cdH0sXG5cblx0X2dldFBhbmVsRm9yVGFiOiBmdW5jdGlvbiggdGFiICkge1xuXHRcdHZhciBpZCA9ICQoIHRhYiApLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICk7XG5cdFx0cmV0dXJuIHRoaXMuZWxlbWVudC5maW5kKCB0aGlzLl9zYW5pdGl6ZVNlbGVjdG9yKCBcIiNcIiArIGlkICkgKTtcblx0fVxufSApO1xuXG4vLyBERVBSRUNBVEVEXG4vLyBUT0RPOiBTd2l0Y2ggcmV0dXJuIGJhY2sgdG8gd2lkZ2V0IGRlY2xhcmF0aW9uIGF0IHRvcCBvZiBmaWxlIHdoZW4gdGhpcyBpcyByZW1vdmVkXG5pZiAoICQudWlCYWNrQ29tcGF0ICE9PSBmYWxzZSApIHtcblxuXHQvLyBCYWNrY29tcGF0IGZvciB1aS10YWIgY2xhc3MgKG5vdyB1aS10YWJzLXRhYilcblx0JC53aWRnZXQoIFwidWkudGFic1wiLCAkLnVpLnRhYnMsIHtcblx0XHRfcHJvY2Vzc1RhYnM6IGZ1bmN0aW9uKCkge1xuXHRcdFx0dGhpcy5fc3VwZXJBcHBseSggYXJndW1lbnRzICk7XG5cdFx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy50YWJzLCBcInVpLXRhYlwiICk7XG5cdFx0fVxuXHR9ICk7XG59XG5cbnJldHVybiAkLnVpLnRhYnM7XG5cbn0gKTtcbiIsIi8qISBucG0uaW0vb2JqZWN0LWZpdC1pbWFnZXMgMy4yLjQgKi9cbid1c2Ugc3RyaWN0JztcblxudmFyIE9GSSA9ICdiZnJlZC1pdDpvYmplY3QtZml0LWltYWdlcyc7XG52YXIgcHJvcFJlZ2V4ID0gLyhvYmplY3QtZml0fG9iamVjdC1wb3NpdGlvbilcXHMqOlxccyooWy0uXFx3XFxzJV0rKS9nO1xudmFyIHRlc3RJbWcgPSB0eXBlb2YgSW1hZ2UgPT09ICd1bmRlZmluZWQnID8ge3N0eWxlOiB7J29iamVjdC1wb3NpdGlvbic6IDF9fSA6IG5ldyBJbWFnZSgpO1xudmFyIHN1cHBvcnRzT2JqZWN0Rml0ID0gJ29iamVjdC1maXQnIGluIHRlc3RJbWcuc3R5bGU7XG52YXIgc3VwcG9ydHNPYmplY3RQb3NpdGlvbiA9ICdvYmplY3QtcG9zaXRpb24nIGluIHRlc3RJbWcuc3R5bGU7XG52YXIgc3VwcG9ydHNPRkkgPSAnYmFja2dyb3VuZC1zaXplJyBpbiB0ZXN0SW1nLnN0eWxlO1xudmFyIHN1cHBvcnRzQ3VycmVudFNyYyA9IHR5cGVvZiB0ZXN0SW1nLmN1cnJlbnRTcmMgPT09ICdzdHJpbmcnO1xudmFyIG5hdGl2ZUdldEF0dHJpYnV0ZSA9IHRlc3RJbWcuZ2V0QXR0cmlidXRlO1xudmFyIG5hdGl2ZVNldEF0dHJpYnV0ZSA9IHRlc3RJbWcuc2V0QXR0cmlidXRlO1xudmFyIGF1dG9Nb2RlRW5hYmxlZCA9IGZhbHNlO1xuXG5mdW5jdGlvbiBjcmVhdGVQbGFjZWhvbGRlcih3LCBoKSB7XG5cdHJldHVybiAoXCJkYXRhOmltYWdlL3N2Zyt4bWwsJTNDc3ZnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zycgd2lkdGg9J1wiICsgdyArIFwiJyBoZWlnaHQ9J1wiICsgaCArIFwiJyUzRSUzQy9zdmclM0VcIik7XG59XG5cbmZ1bmN0aW9uIHBvbHlmaWxsQ3VycmVudFNyYyhlbCkge1xuXHRpZiAoZWwuc3Jjc2V0ICYmICFzdXBwb3J0c0N1cnJlbnRTcmMgJiYgd2luZG93LnBpY3R1cmVmaWxsKSB7XG5cdFx0dmFyIHBmID0gd2luZG93LnBpY3R1cmVmaWxsLl87XG5cdFx0Ly8gcGFyc2Ugc3Jjc2V0IHdpdGggcGljdHVyZWZpbGwgd2hlcmUgY3VycmVudFNyYyBpc24ndCBhdmFpbGFibGVcblx0XHRpZiAoIWVsW3BmLm5zXSB8fCAhZWxbcGYubnNdLmV2YWxlZCkge1xuXHRcdFx0Ly8gZm9yY2Ugc3luY2hyb25vdXMgc3Jjc2V0IHBhcnNpbmdcblx0XHRcdHBmLmZpbGxJbWcoZWwsIHtyZXNlbGVjdDogdHJ1ZX0pO1xuXHRcdH1cblxuXHRcdGlmICghZWxbcGYubnNdLmN1clNyYykge1xuXHRcdFx0Ly8gZm9yY2UgcGljdHVyZWZpbGwgdG8gcGFyc2Ugc3Jjc2V0XG5cdFx0XHRlbFtwZi5uc10uc3VwcG9ydGVkID0gZmFsc2U7XG5cdFx0XHRwZi5maWxsSW1nKGVsLCB7cmVzZWxlY3Q6IHRydWV9KTtcblx0XHR9XG5cblx0XHQvLyByZXRyaWV2ZSBwYXJzZWQgY3VycmVudFNyYywgaWYgYW55XG5cdFx0ZWwuY3VycmVudFNyYyA9IGVsW3BmLm5zXS5jdXJTcmMgfHwgZWwuc3JjO1xuXHR9XG59XG5cbmZ1bmN0aW9uIGdldFN0eWxlKGVsKSB7XG5cdHZhciBzdHlsZSA9IGdldENvbXB1dGVkU3R5bGUoZWwpLmZvbnRGYW1pbHk7XG5cdHZhciBwYXJzZWQ7XG5cdHZhciBwcm9wcyA9IHt9O1xuXHR3aGlsZSAoKHBhcnNlZCA9IHByb3BSZWdleC5leGVjKHN0eWxlKSkgIT09IG51bGwpIHtcblx0XHRwcm9wc1twYXJzZWRbMV1dID0gcGFyc2VkWzJdO1xuXHR9XG5cdHJldHVybiBwcm9wcztcbn1cblxuZnVuY3Rpb24gc2V0UGxhY2Vob2xkZXIoaW1nLCB3aWR0aCwgaGVpZ2h0KSB7XG5cdC8vIERlZmF1bHQ6IGZpbGwgd2lkdGgsIG5vIGhlaWdodFxuXHR2YXIgcGxhY2Vob2xkZXIgPSBjcmVhdGVQbGFjZWhvbGRlcih3aWR0aCB8fCAxLCBoZWlnaHQgfHwgMCk7XG5cblx0Ly8gT25seSBzZXQgcGxhY2Vob2xkZXIgaWYgaXQncyBkaWZmZXJlbnRcblx0aWYgKG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGltZywgJ3NyYycpICE9PSBwbGFjZWhvbGRlcikge1xuXHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGltZywgJ3NyYycsIHBsYWNlaG9sZGVyKTtcblx0fVxufVxuXG5mdW5jdGlvbiBvbkltYWdlUmVhZHkoaW1nLCBjYWxsYmFjaykge1xuXHQvLyBuYXR1cmFsV2lkdGggaXMgb25seSBhdmFpbGFibGUgd2hlbiB0aGUgaW1hZ2UgaGVhZGVycyBhcmUgbG9hZGVkLFxuXHQvLyB0aGlzIGxvb3Agd2lsbCBwb2xsIGl0IGV2ZXJ5IDEwMG1zLlxuXHRpZiAoaW1nLm5hdHVyYWxXaWR0aCkge1xuXHRcdGNhbGxiYWNrKGltZyk7XG5cdH0gZWxzZSB7XG5cdFx0c2V0VGltZW91dChvbkltYWdlUmVhZHksIDEwMCwgaW1nLCBjYWxsYmFjayk7XG5cdH1cbn1cblxuZnVuY3Rpb24gZml4T25lKGVsKSB7XG5cdHZhciBzdHlsZSA9IGdldFN0eWxlKGVsKTtcblx0dmFyIG9maSA9IGVsW09GSV07XG5cdHN0eWxlWydvYmplY3QtZml0J10gPSBzdHlsZVsnb2JqZWN0LWZpdCddIHx8ICdmaWxsJzsgLy8gZGVmYXVsdCB2YWx1ZVxuXG5cdC8vIEF2b2lkIHJ1bm5pbmcgd2hlcmUgdW5uZWNlc3NhcnksIHVubGVzcyBPRkkgaGFkIGFscmVhZHkgZG9uZSBpdHMgZGVlZFxuXHRpZiAoIW9maS5pbWcpIHtcblx0XHQvLyBmaWxsIGlzIHRoZSBkZWZhdWx0IGJlaGF2aW9yIHNvIG5vIGFjdGlvbiBpcyBuZWNlc3Nhcnlcblx0XHRpZiAoc3R5bGVbJ29iamVjdC1maXQnXSA9PT0gJ2ZpbGwnKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gV2hlcmUgb2JqZWN0LWZpdCBpcyBzdXBwb3J0ZWQgYW5kIG9iamVjdC1wb3NpdGlvbiBpc24ndCAoU2FmYXJpIDwgMTApXG5cdFx0aWYgKFxuXHRcdFx0IW9maS5za2lwVGVzdCAmJiAvLyB1bmxlc3MgdXNlciB3YW50cyB0byBhcHBseSByZWdhcmRsZXNzIG9mIGJyb3dzZXIgc3VwcG9ydFxuXHRcdFx0c3VwcG9ydHNPYmplY3RGaXQgJiYgLy8gaWYgYnJvd3NlciBhbHJlYWR5IHN1cHBvcnRzIG9iamVjdC1maXRcblx0XHRcdCFzdHlsZVsnb2JqZWN0LXBvc2l0aW9uJ10gLy8gdW5sZXNzIG9iamVjdC1wb3NpdGlvbiBpcyB1c2VkXG5cdFx0KSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9XG5cblx0Ly8ga2VlcCBhIGNsb25lIGluIG1lbW9yeSB3aGlsZSByZXNldHRpbmcgdGhlIG9yaWdpbmFsIHRvIGEgYmxhbmtcblx0aWYgKCFvZmkuaW1nKSB7XG5cdFx0b2ZpLmltZyA9IG5ldyBJbWFnZShlbC53aWR0aCwgZWwuaGVpZ2h0KTtcblx0XHRvZmkuaW1nLnNyY3NldCA9IG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY3NldFwiKSB8fCBlbC5zcmNzZXQ7XG5cdFx0b2ZpLmltZy5zcmMgPSBuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNcIikgfHwgZWwuc3JjO1xuXG5cdFx0Ly8gcHJlc2VydmUgZm9yIGFueSBmdXR1cmUgY2xvbmVOb2RlIGNhbGxzXG5cdFx0Ly8gaHR0cHM6Ly9naXRodWIuY29tL2JmcmVkLWl0L29iamVjdC1maXQtaW1hZ2VzL2lzc3Vlcy81M1xuXHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY1wiLCBlbC5zcmMpO1xuXHRcdGlmIChlbC5zcmNzZXQpIHtcblx0XHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY3NldFwiLCBlbC5zcmNzZXQpO1xuXHRcdH1cblxuXHRcdHNldFBsYWNlaG9sZGVyKGVsLCBlbC5uYXR1cmFsV2lkdGggfHwgZWwud2lkdGgsIGVsLm5hdHVyYWxIZWlnaHQgfHwgZWwuaGVpZ2h0KTtcblxuXHRcdC8vIHJlbW92ZSBzcmNzZXQgYmVjYXVzZSBpdCBvdmVycmlkZXMgc3JjXG5cdFx0aWYgKGVsLnNyY3NldCkge1xuXHRcdFx0ZWwuc3Jjc2V0ID0gJyc7XG5cdFx0fVxuXHRcdHRyeSB7XG5cdFx0XHRrZWVwU3JjVXNhYmxlKGVsKTtcblx0XHR9IGNhdGNoIChlcnIpIHtcblx0XHRcdGlmICh3aW5kb3cuY29uc29sZSkge1xuXHRcdFx0XHRjb25zb2xlLndhcm4oJ2h0dHBzOi8vYml0Lmx5L29maS1vbGQtYnJvd3NlcicpO1xuXHRcdFx0fVxuXHRcdH1cblx0fVxuXG5cdHBvbHlmaWxsQ3VycmVudFNyYyhvZmkuaW1nKTtcblxuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSBcInVybChcXFwiXCIgKyAoKG9maS5pbWcuY3VycmVudFNyYyB8fCBvZmkuaW1nLnNyYykucmVwbGFjZSgvXCIvZywgJ1xcXFxcIicpKSArIFwiXFxcIilcIjtcblx0ZWwuc3R5bGUuYmFja2dyb3VuZFBvc2l0aW9uID0gc3R5bGVbJ29iamVjdC1wb3NpdGlvbiddIHx8ICdjZW50ZXInO1xuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kUmVwZWF0ID0gJ25vLXJlcGVhdCc7XG5cdGVsLnN0eWxlLmJhY2tncm91bmRPcmlnaW4gPSAnY29udGVudC1ib3gnO1xuXG5cdGlmICgvc2NhbGUtZG93bi8udGVzdChzdHlsZVsnb2JqZWN0LWZpdCddKSkge1xuXHRcdG9uSW1hZ2VSZWFkeShvZmkuaW1nLCBmdW5jdGlvbiAoKSB7XG5cdFx0XHRpZiAob2ZpLmltZy5uYXR1cmFsV2lkdGggPiBlbC53aWR0aCB8fCBvZmkuaW1nLm5hdHVyYWxIZWlnaHQgPiBlbC5oZWlnaHQpIHtcblx0XHRcdFx0ZWwuc3R5bGUuYmFja2dyb3VuZFNpemUgPSAnY29udGFpbic7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRlbC5zdHlsZS5iYWNrZ3JvdW5kU2l6ZSA9ICdhdXRvJztcblx0XHRcdH1cblx0XHR9KTtcblx0fSBlbHNlIHtcblx0XHRlbC5zdHlsZS5iYWNrZ3JvdW5kU2l6ZSA9IHN0eWxlWydvYmplY3QtZml0J10ucmVwbGFjZSgnbm9uZScsICdhdXRvJykucmVwbGFjZSgnZmlsbCcsICcxMDAlIDEwMCUnKTtcblx0fVxuXG5cdG9uSW1hZ2VSZWFkeShvZmkuaW1nLCBmdW5jdGlvbiAoaW1nKSB7XG5cdFx0c2V0UGxhY2Vob2xkZXIoZWwsIGltZy5uYXR1cmFsV2lkdGgsIGltZy5uYXR1cmFsSGVpZ2h0KTtcblx0fSk7XG59XG5cbmZ1bmN0aW9uIGtlZXBTcmNVc2FibGUoZWwpIHtcblx0dmFyIGRlc2NyaXB0b3JzID0ge1xuXHRcdGdldDogZnVuY3Rpb24gZ2V0KHByb3ApIHtcblx0XHRcdHJldHVybiBlbFtPRkldLmltZ1twcm9wID8gcHJvcCA6ICdzcmMnXTtcblx0XHR9LFxuXHRcdHNldDogZnVuY3Rpb24gc2V0KHZhbHVlLCBwcm9wKSB7XG5cdFx0XHRlbFtPRkldLmltZ1twcm9wID8gcHJvcCA6ICdzcmMnXSA9IHZhbHVlO1xuXHRcdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZWwsIChcImRhdGEtb2ZpLVwiICsgcHJvcCksIHZhbHVlKTsgLy8gcHJlc2VydmUgZm9yIGFueSBmdXR1cmUgY2xvbmVOb2RlXG5cdFx0XHRmaXhPbmUoZWwpO1xuXHRcdFx0cmV0dXJuIHZhbHVlO1xuXHRcdH1cblx0fTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGVsLCAnc3JjJywgZGVzY3JpcHRvcnMpO1xuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZWwsICdjdXJyZW50U3JjJywge1xuXHRcdGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZGVzY3JpcHRvcnMuZ2V0KCdjdXJyZW50U3JjJyk7IH1cblx0fSk7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShlbCwgJ3NyY3NldCcsIHtcblx0XHRnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGRlc2NyaXB0b3JzLmdldCgnc3Jjc2V0Jyk7IH0sXG5cdFx0c2V0OiBmdW5jdGlvbiAoc3MpIHsgcmV0dXJuIGRlc2NyaXB0b3JzLnNldChzcywgJ3NyY3NldCcpOyB9XG5cdH0pO1xufVxuXG5mdW5jdGlvbiBoaWphY2tBdHRyaWJ1dGVzKCkge1xuXHRmdW5jdGlvbiBnZXRPZmlJbWFnZU1heWJlKGVsLCBuYW1lKSB7XG5cdFx0cmV0dXJuIGVsW09GSV0gJiYgZWxbT0ZJXS5pbWcgJiYgKG5hbWUgPT09ICdzcmMnIHx8IG5hbWUgPT09ICdzcmNzZXQnKSA/IGVsW09GSV0uaW1nIDogZWw7XG5cdH1cblx0aWYgKCFzdXBwb3J0c09iamVjdFBvc2l0aW9uKSB7XG5cdFx0SFRNTEltYWdlRWxlbWVudC5wcm90b3R5cGUuZ2V0QXR0cmlidXRlID0gZnVuY3Rpb24gKG5hbWUpIHtcblx0XHRcdHJldHVybiBuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChnZXRPZmlJbWFnZU1heWJlKHRoaXMsIG5hbWUpLCBuYW1lKTtcblx0XHR9O1xuXG5cdFx0SFRNTEltYWdlRWxlbWVudC5wcm90b3R5cGUuc2V0QXR0cmlidXRlID0gZnVuY3Rpb24gKG5hbWUsIHZhbHVlKSB7XG5cdFx0XHRyZXR1cm4gbmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZ2V0T2ZpSW1hZ2VNYXliZSh0aGlzLCBuYW1lKSwgbmFtZSwgU3RyaW5nKHZhbHVlKSk7XG5cdFx0fTtcblx0fVxufVxuXG5mdW5jdGlvbiBmaXgoaW1ncywgb3B0cykge1xuXHR2YXIgc3RhcnRBdXRvTW9kZSA9ICFhdXRvTW9kZUVuYWJsZWQgJiYgIWltZ3M7XG5cdG9wdHMgPSBvcHRzIHx8IHt9O1xuXHRpbWdzID0gaW1ncyB8fCAnaW1nJztcblxuXHRpZiAoKHN1cHBvcnRzT2JqZWN0UG9zaXRpb24gJiYgIW9wdHMuc2tpcFRlc3QpIHx8ICFzdXBwb3J0c09GSSkge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxuXG5cdC8vIHVzZSBpbWdzIGFzIGEgc2VsZWN0b3Igb3IganVzdCBzZWxlY3QgYWxsIGltYWdlc1xuXHRpZiAoaW1ncyA9PT0gJ2ltZycpIHtcblx0XHRpbWdzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoJ2ltZycpO1xuXHR9IGVsc2UgaWYgKHR5cGVvZiBpbWdzID09PSAnc3RyaW5nJykge1xuXHRcdGltZ3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKGltZ3MpO1xuXHR9IGVsc2UgaWYgKCEoJ2xlbmd0aCcgaW4gaW1ncykpIHtcblx0XHRpbWdzID0gW2ltZ3NdO1xuXHR9XG5cblx0Ly8gYXBwbHkgZml4IHRvIGFsbFxuXHRmb3IgKHZhciBpID0gMDsgaSA8IGltZ3MubGVuZ3RoOyBpKyspIHtcblx0XHRpbWdzW2ldW09GSV0gPSBpbWdzW2ldW09GSV0gfHwge1xuXHRcdFx0c2tpcFRlc3Q6IG9wdHMuc2tpcFRlc3Rcblx0XHR9O1xuXHRcdGZpeE9uZShpbWdzW2ldKTtcblx0fVxuXG5cdGlmIChzdGFydEF1dG9Nb2RlKSB7XG5cdFx0ZG9jdW1lbnQuYm9keS5hZGRFdmVudExpc3RlbmVyKCdsb2FkJywgZnVuY3Rpb24gKGUpIHtcblx0XHRcdGlmIChlLnRhcmdldC50YWdOYW1lID09PSAnSU1HJykge1xuXHRcdFx0XHRmaXgoZS50YXJnZXQsIHtcblx0XHRcdFx0XHRza2lwVGVzdDogb3B0cy5za2lwVGVzdFxuXHRcdFx0XHR9KTtcblx0XHRcdH1cblx0XHR9LCB0cnVlKTtcblx0XHRhdXRvTW9kZUVuYWJsZWQgPSB0cnVlO1xuXHRcdGltZ3MgPSAnaW1nJzsgLy8gcmVzZXQgdG8gYSBnZW5lcmljIHNlbGVjdG9yIGZvciB3YXRjaE1RXG5cdH1cblxuXHQvLyBpZiByZXF1ZXN0ZWQsIHdhdGNoIG1lZGlhIHF1ZXJpZXMgZm9yIG9iamVjdC1maXQgY2hhbmdlXG5cdGlmIChvcHRzLndhdGNoTVEpIHtcblx0XHR3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgZml4LmJpbmQobnVsbCwgaW1ncywge1xuXHRcdFx0c2tpcFRlc3Q6IG9wdHMuc2tpcFRlc3Rcblx0XHR9KSk7XG5cdH1cbn1cblxuZml4LnN1cHBvcnRzT2JqZWN0Rml0ID0gc3VwcG9ydHNPYmplY3RGaXQ7XG5maXguc3VwcG9ydHNPYmplY3RQb3NpdGlvbiA9IHN1cHBvcnRzT2JqZWN0UG9zaXRpb247XG5cbmhpamFja0F0dHJpYnV0ZXMoKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmaXg7XG4iLCIvKlxuICAgICBfIF8gICAgICBfICAgICAgIF9cbiBfX198IChfKSBfX198IHwgX18gIChfKV9fX1xuLyBfX3wgfCB8LyBfX3wgfC8gLyAgfCAvIF9ffFxuXFxfXyBcXCB8IHwgKF9ffCAgIDwgXyB8IFxcX18gXFxcbnxfX18vX3xffFxcX19ffF98XFxfKF8pLyB8X19fL1xuICAgICAgICAgICAgICAgICAgIHxfXy9cblxuIFZlcnNpb246IDEuOC4xXG4gIEF1dGhvcjogS2VuIFdoZWVsZXJcbiBXZWJzaXRlOiBodHRwOi8va2Vud2hlZWxlci5naXRodWIuaW9cbiAgICBEb2NzOiBodHRwOi8va2Vud2hlZWxlci5naXRodWIuaW8vc2xpY2tcbiAgICBSZXBvOiBodHRwOi8vZ2l0aHViLmNvbS9rZW53aGVlbGVyL3NsaWNrXG4gIElzc3VlczogaHR0cDovL2dpdGh1Yi5jb20va2Vud2hlZWxlci9zbGljay9pc3N1ZXNcblxuICovXG4vKiBnbG9iYWwgd2luZG93LCBkb2N1bWVudCwgZGVmaW5lLCBqUXVlcnksIHNldEludGVydmFsLCBjbGVhckludGVydmFsICovXG47KGZ1bmN0aW9uKGZhY3RvcnkpIHtcbiAgICAndXNlIHN0cmljdCc7XG4gICAgaWYgKHR5cGVvZiBkZWZpbmUgPT09ICdmdW5jdGlvbicgJiYgZGVmaW5lLmFtZCkge1xuICAgICAgICBkZWZpbmUoWydqcXVlcnknXSwgZmFjdG9yeSk7XG4gICAgfSBlbHNlIGlmICh0eXBlb2YgZXhwb3J0cyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgbW9kdWxlLmV4cG9ydHMgPSBmYWN0b3J5KHJlcXVpcmUoJ2pxdWVyeScpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgICBmYWN0b3J5KGpRdWVyeSk7XG4gICAgfVxuXG59KGZ1bmN0aW9uKCQpIHtcbiAgICAndXNlIHN0cmljdCc7XG4gICAgdmFyIFNsaWNrID0gd2luZG93LlNsaWNrIHx8IHt9O1xuXG4gICAgU2xpY2sgPSAoZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIGluc3RhbmNlVWlkID0gMDtcblxuICAgICAgICBmdW5jdGlvbiBTbGljayhlbGVtZW50LCBzZXR0aW5ncykge1xuXG4gICAgICAgICAgICB2YXIgXyA9IHRoaXMsIGRhdGFTZXR0aW5ncztcblxuICAgICAgICAgICAgXy5kZWZhdWx0cyA9IHtcbiAgICAgICAgICAgICAgICBhY2Nlc3NpYmlsaXR5OiB0cnVlLFxuICAgICAgICAgICAgICAgIGFkYXB0aXZlSGVpZ2h0OiBmYWxzZSxcbiAgICAgICAgICAgICAgICBhcHBlbmRBcnJvd3M6ICQoZWxlbWVudCksXG4gICAgICAgICAgICAgICAgYXBwZW5kRG90czogJChlbGVtZW50KSxcbiAgICAgICAgICAgICAgICBhcnJvd3M6IHRydWUsXG4gICAgICAgICAgICAgICAgYXNOYXZGb3I6IG51bGwsXG4gICAgICAgICAgICAgICAgcHJldkFycm93OiAnPGJ1dHRvbiBjbGFzcz1cInNsaWNrLXByZXZcIiBhcmlhLWxhYmVsPVwiUHJldmlvdXNcIiB0eXBlPVwiYnV0dG9uXCI+UHJldmlvdXM8L2J1dHRvbj4nLFxuICAgICAgICAgICAgICAgIG5leHRBcnJvdzogJzxidXR0b24gY2xhc3M9XCJzbGljay1uZXh0XCIgYXJpYS1sYWJlbD1cIk5leHRcIiB0eXBlPVwiYnV0dG9uXCI+TmV4dDwvYnV0dG9uPicsXG4gICAgICAgICAgICAgICAgYXV0b3BsYXk6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGF1dG9wbGF5U3BlZWQ6IDMwMDAsXG4gICAgICAgICAgICAgICAgY2VudGVyTW9kZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgY2VudGVyUGFkZGluZzogJzUwcHgnLFxuICAgICAgICAgICAgICAgIGNzc0Vhc2U6ICdlYXNlJyxcbiAgICAgICAgICAgICAgICBjdXN0b21QYWdpbmc6IGZ1bmN0aW9uKHNsaWRlciwgaSkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gJCgnPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgLz4nKS50ZXh0KGkgKyAxKTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGRvdHM6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGRvdHNDbGFzczogJ3NsaWNrLWRvdHMnLFxuICAgICAgICAgICAgICAgIGRyYWdnYWJsZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICBlYXNpbmc6ICdsaW5lYXInLFxuICAgICAgICAgICAgICAgIGVkZ2VGcmljdGlvbjogMC4zNSxcbiAgICAgICAgICAgICAgICBmYWRlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBmb2N1c09uU2VsZWN0OiBmYWxzZSxcbiAgICAgICAgICAgICAgICBmb2N1c09uQ2hhbmdlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBpbmZpbml0ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICBpbml0aWFsU2xpZGU6IDAsXG4gICAgICAgICAgICAgICAgbGF6eUxvYWQ6ICdvbmRlbWFuZCcsXG4gICAgICAgICAgICAgICAgbW9iaWxlRmlyc3Q6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHBhdXNlT25Ib3ZlcjogdHJ1ZSxcbiAgICAgICAgICAgICAgICBwYXVzZU9uRm9jdXM6IHRydWUsXG4gICAgICAgICAgICAgICAgcGF1c2VPbkRvdHNIb3ZlcjogZmFsc2UsXG4gICAgICAgICAgICAgICAgcmVzcG9uZFRvOiAnd2luZG93JyxcbiAgICAgICAgICAgICAgICByZXNwb25zaXZlOiBudWxsLFxuICAgICAgICAgICAgICAgIHJvd3M6IDEsXG4gICAgICAgICAgICAgICAgcnRsOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBzbGlkZTogJycsXG4gICAgICAgICAgICAgICAgc2xpZGVzUGVyUm93OiAxLFxuICAgICAgICAgICAgICAgIHNsaWRlc1RvU2hvdzogMSxcbiAgICAgICAgICAgICAgICBzbGlkZXNUb1Njcm9sbDogMSxcbiAgICAgICAgICAgICAgICBzcGVlZDogNTAwLFxuICAgICAgICAgICAgICAgIHN3aXBlOiB0cnVlLFxuICAgICAgICAgICAgICAgIHN3aXBlVG9TbGlkZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgdG91Y2hNb3ZlOiB0cnVlLFxuICAgICAgICAgICAgICAgIHRvdWNoVGhyZXNob2xkOiA1LFxuICAgICAgICAgICAgICAgIHVzZUNTUzogdHJ1ZSxcbiAgICAgICAgICAgICAgICB1c2VUcmFuc2Zvcm06IHRydWUsXG4gICAgICAgICAgICAgICAgdmFyaWFibGVXaWR0aDogZmFsc2UsXG4gICAgICAgICAgICAgICAgdmVydGljYWw6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHZlcnRpY2FsU3dpcGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgd2FpdEZvckFuaW1hdGU6IHRydWUsXG4gICAgICAgICAgICAgICAgekluZGV4OiAxMDAwXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBfLmluaXRpYWxzID0ge1xuICAgICAgICAgICAgICAgIGFuaW1hdGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgZHJhZ2dpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGF1dG9QbGF5VGltZXI6IG51bGwsXG4gICAgICAgICAgICAgICAgY3VycmVudERpcmVjdGlvbjogMCxcbiAgICAgICAgICAgICAgICBjdXJyZW50TGVmdDogbnVsbCxcbiAgICAgICAgICAgICAgICBjdXJyZW50U2xpZGU6IDAsXG4gICAgICAgICAgICAgICAgZGlyZWN0aW9uOiAxLFxuICAgICAgICAgICAgICAgICRkb3RzOiBudWxsLFxuICAgICAgICAgICAgICAgIGxpc3RXaWR0aDogbnVsbCxcbiAgICAgICAgICAgICAgICBsaXN0SGVpZ2h0OiBudWxsLFxuICAgICAgICAgICAgICAgIGxvYWRJbmRleDogMCxcbiAgICAgICAgICAgICAgICAkbmV4dEFycm93OiBudWxsLFxuICAgICAgICAgICAgICAgICRwcmV2QXJyb3c6IG51bGwsXG4gICAgICAgICAgICAgICAgc2Nyb2xsaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBzbGlkZUNvdW50OiBudWxsLFxuICAgICAgICAgICAgICAgIHNsaWRlV2lkdGg6IG51bGwsXG4gICAgICAgICAgICAgICAgJHNsaWRlVHJhY2s6IG51bGwsXG4gICAgICAgICAgICAgICAgJHNsaWRlczogbnVsbCxcbiAgICAgICAgICAgICAgICBzbGlkaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBzbGlkZU9mZnNldDogMCxcbiAgICAgICAgICAgICAgICBzd2lwZUxlZnQ6IG51bGwsXG4gICAgICAgICAgICAgICAgc3dpcGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgJGxpc3Q6IG51bGwsXG4gICAgICAgICAgICAgICAgdG91Y2hPYmplY3Q6IHt9LFxuICAgICAgICAgICAgICAgIHRyYW5zZm9ybXNFbmFibGVkOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB1bnNsaWNrZWQ6IGZhbHNlXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAkLmV4dGVuZChfLCBfLmluaXRpYWxzKTtcblxuICAgICAgICAgICAgXy5hY3RpdmVCcmVha3BvaW50ID0gbnVsbDtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSBudWxsO1xuICAgICAgICAgICAgXy5hbmltUHJvcCA9IG51bGw7XG4gICAgICAgICAgICBfLmJyZWFrcG9pbnRzID0gW107XG4gICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5ncyA9IFtdO1xuICAgICAgICAgICAgXy5jc3NUcmFuc2l0aW9ucyA9IGZhbHNlO1xuICAgICAgICAgICAgXy5mb2N1c3NlZCA9IGZhbHNlO1xuICAgICAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuICAgICAgICAgICAgXy5oaWRkZW4gPSAnaGlkZGVuJztcbiAgICAgICAgICAgIF8ucGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgICAgIF8ucG9zaXRpb25Qcm9wID0gbnVsbDtcbiAgICAgICAgICAgIF8ucmVzcG9uZFRvID0gbnVsbDtcbiAgICAgICAgICAgIF8ucm93Q291bnQgPSAxO1xuICAgICAgICAgICAgXy5zaG91bGRDbGljayA9IHRydWU7XG4gICAgICAgICAgICBfLiRzbGlkZXIgPSAkKGVsZW1lbnQpO1xuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBudWxsO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gbnVsbDtcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSBudWxsO1xuICAgICAgICAgICAgXy52aXNpYmlsaXR5Q2hhbmdlID0gJ3Zpc2liaWxpdHljaGFuZ2UnO1xuICAgICAgICAgICAgXy53aW5kb3dXaWR0aCA9IDA7XG4gICAgICAgICAgICBfLndpbmRvd1RpbWVyID0gbnVsbDtcblxuICAgICAgICAgICAgZGF0YVNldHRpbmdzID0gJChlbGVtZW50KS5kYXRhKCdzbGljaycpIHx8IHt9O1xuXG4gICAgICAgICAgICBfLm9wdGlvbnMgPSAkLmV4dGVuZCh7fSwgXy5kZWZhdWx0cywgc2V0dGluZ3MsIGRhdGFTZXR0aW5ncyk7XG5cbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcblxuICAgICAgICAgICAgXy5vcmlnaW5hbFNldHRpbmdzID0gXy5vcHRpb25zO1xuXG4gICAgICAgICAgICBpZiAodHlwZW9mIGRvY3VtZW50Lm1vekhpZGRlbiAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICBfLmhpZGRlbiA9ICdtb3pIaWRkZW4nO1xuICAgICAgICAgICAgICAgIF8udmlzaWJpbGl0eUNoYW5nZSA9ICdtb3p2aXNpYmlsaXR5Y2hhbmdlJztcbiAgICAgICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIGRvY3VtZW50LndlYmtpdEhpZGRlbiAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICBfLmhpZGRlbiA9ICd3ZWJraXRIaWRkZW4nO1xuICAgICAgICAgICAgICAgIF8udmlzaWJpbGl0eUNoYW5nZSA9ICd3ZWJraXR2aXNpYmlsaXR5Y2hhbmdlJztcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5hdXRvUGxheSA9ICQucHJveHkoXy5hdXRvUGxheSwgXyk7XG4gICAgICAgICAgICBfLmF1dG9QbGF5Q2xlYXIgPSAkLnByb3h5KF8uYXV0b1BsYXlDbGVhciwgXyk7XG4gICAgICAgICAgICBfLmF1dG9QbGF5SXRlcmF0b3IgPSAkLnByb3h5KF8uYXV0b1BsYXlJdGVyYXRvciwgXyk7XG4gICAgICAgICAgICBfLmNoYW5nZVNsaWRlID0gJC5wcm94eShfLmNoYW5nZVNsaWRlLCBfKTtcbiAgICAgICAgICAgIF8uY2xpY2tIYW5kbGVyID0gJC5wcm94eShfLmNsaWNrSGFuZGxlciwgXyk7XG4gICAgICAgICAgICBfLnNlbGVjdEhhbmRsZXIgPSAkLnByb3h5KF8uc2VsZWN0SGFuZGxlciwgXyk7XG4gICAgICAgICAgICBfLnNldFBvc2l0aW9uID0gJC5wcm94eShfLnNldFBvc2l0aW9uLCBfKTtcbiAgICAgICAgICAgIF8uc3dpcGVIYW5kbGVyID0gJC5wcm94eShfLnN3aXBlSGFuZGxlciwgXyk7XG4gICAgICAgICAgICBfLmRyYWdIYW5kbGVyID0gJC5wcm94eShfLmRyYWdIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8ua2V5SGFuZGxlciA9ICQucHJveHkoXy5rZXlIYW5kbGVyLCBfKTtcblxuICAgICAgICAgICAgXy5pbnN0YW5jZVVpZCA9IGluc3RhbmNlVWlkKys7XG5cbiAgICAgICAgICAgIC8vIEEgc2ltcGxlIHdheSB0byBjaGVjayBmb3IgSFRNTCBzdHJpbmdzXG4gICAgICAgICAgICAvLyBTdHJpY3QgSFRNTCByZWNvZ25pdGlvbiAobXVzdCBzdGFydCB3aXRoIDwpXG4gICAgICAgICAgICAvLyBFeHRyYWN0ZWQgZnJvbSBqUXVlcnkgdjEuMTEgc291cmNlXG4gICAgICAgICAgICBfLmh0bWxFeHByID0gL14oPzpcXHMqKDxbXFx3XFxXXSs+KVtePl0qKSQvO1xuXG5cbiAgICAgICAgICAgIF8ucmVnaXN0ZXJCcmVha3BvaW50cygpO1xuICAgICAgICAgICAgXy5pbml0KHRydWUpO1xuXG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gU2xpY2s7XG5cbiAgICB9KCkpO1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFjdGl2YXRlQURBID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1hY3RpdmUnKS5hdHRyKHtcbiAgICAgICAgICAgICdhcmlhLWhpZGRlbic6ICdmYWxzZSdcbiAgICAgICAgfSkuZmluZCgnYSwgaW5wdXQsIGJ1dHRvbiwgc2VsZWN0JykuYXR0cih7XG4gICAgICAgICAgICAndGFiaW5kZXgnOiAnMCdcbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFkZFNsaWRlID0gU2xpY2sucHJvdG90eXBlLnNsaWNrQWRkID0gZnVuY3Rpb24obWFya3VwLCBpbmRleCwgYWRkQmVmb3JlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICh0eXBlb2YoaW5kZXgpID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICAgIGFkZEJlZm9yZSA9IGluZGV4O1xuICAgICAgICAgICAgaW5kZXggPSBudWxsO1xuICAgICAgICB9IGVsc2UgaWYgKGluZGV4IDwgMCB8fCAoaW5kZXggPj0gXy5zbGlkZUNvdW50KSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy51bmxvYWQoKTtcblxuICAgICAgICBpZiAodHlwZW9mKGluZGV4KSA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgICAgIGlmIChpbmRleCA9PT0gMCAmJiBfLiRzbGlkZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChhZGRCZWZvcmUpIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuaW5zZXJ0QmVmb3JlKF8uJHNsaWRlcy5lcShpbmRleCkpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuaW5zZXJ0QWZ0ZXIoXy4kc2xpZGVzLmVxKGluZGV4KSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpZiAoYWRkQmVmb3JlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLnByZXBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVzID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmFwcGVuZChfLiRzbGlkZXMpO1xuXG4gICAgICAgIF8uJHNsaWRlcy5lYWNoKGZ1bmN0aW9uKGluZGV4LCBlbGVtZW50KSB7XG4gICAgICAgICAgICAkKGVsZW1lbnQpLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBpbmRleCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlc0NhY2hlID0gXy4kc2xpZGVzO1xuXG4gICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFuaW1hdGVIZWlnaHQgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PT0gMSAmJiBfLm9wdGlvbnMuYWRhcHRpdmVIZWlnaHQgPT09IHRydWUgJiYgXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdmFyIHRhcmdldEhlaWdodCA9IF8uJHNsaWRlcy5lcShfLmN1cnJlbnRTbGlkZSkub3V0ZXJIZWlnaHQodHJ1ZSk7XG4gICAgICAgICAgICBfLiRsaXN0LmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgIGhlaWdodDogdGFyZ2V0SGVpZ2h0XG4gICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQpO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hbmltYXRlU2xpZGUgPSBmdW5jdGlvbih0YXJnZXRMZWZ0LCBjYWxsYmFjaykge1xuXG4gICAgICAgIHZhciBhbmltUHJvcHMgPSB7fSxcbiAgICAgICAgICAgIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYW5pbWF0ZUhlaWdodCgpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlICYmIF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHRhcmdldExlZnQgPSAtdGFyZ2V0TGVmdDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoXy50cmFuc2Zvcm1zRW5hYmxlZCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICAgICAgbGVmdDogdGFyZ2V0TGVmdFxuICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZywgY2FsbGJhY2spO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICB0b3A6IHRhcmdldExlZnRcbiAgICAgICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBpZiAoXy5jc3NUcmFuc2l0aW9ucyA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRMZWZ0ID0gLShfLmN1cnJlbnRMZWZ0KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgJCh7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1TdGFydDogXy5jdXJyZW50TGVmdFxuICAgICAgICAgICAgICAgIH0pLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICBhbmltU3RhcnQ6IHRhcmdldExlZnRcbiAgICAgICAgICAgICAgICB9LCB7XG4gICAgICAgICAgICAgICAgICAgIGR1cmF0aW9uOiBfLm9wdGlvbnMuc3BlZWQsXG4gICAgICAgICAgICAgICAgICAgIGVhc2luZzogXy5vcHRpb25zLmVhc2luZyxcbiAgICAgICAgICAgICAgICAgICAgc3RlcDogZnVuY3Rpb24obm93KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBub3cgPSBNYXRoLmNlaWwobm93KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYW5pbVByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZSgnICtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbm93ICsgJ3B4LCAwcHgpJztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhhbmltUHJvcHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlKDBweCwnICtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbm93ICsgJ3B4KSc7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoYW5pbVByb3BzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGU6IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2suY2FsbCgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICBfLmFwcGx5VHJhbnNpdGlvbigpO1xuICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSBNYXRoLmNlaWwodGFyZ2V0TGVmdCk7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlM2QoJyArIHRhcmdldExlZnQgKyAncHgsIDBweCwgMHB4KSc7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZTNkKDBweCwnICsgdGFyZ2V0TGVmdCArICdweCwgMHB4KSc7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKGFuaW1Qcm9wcyk7XG5cbiAgICAgICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgXy5kaXNhYmxlVHJhbnNpdGlvbigpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBjYWxsYmFjay5jYWxsKCk7XG4gICAgICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXROYXZUYXJnZXQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBhc05hdkZvciA9IF8ub3B0aW9ucy5hc05hdkZvcjtcblxuICAgICAgICBpZiAoIGFzTmF2Rm9yICYmIGFzTmF2Rm9yICE9PSBudWxsICkge1xuICAgICAgICAgICAgYXNOYXZGb3IgPSAkKGFzTmF2Rm9yKS5ub3QoXy4kc2xpZGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBhc05hdkZvcjtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXNOYXZGb3IgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGFzTmF2Rm9yID0gXy5nZXROYXZUYXJnZXQoKTtcblxuICAgICAgICBpZiAoIGFzTmF2Rm9yICE9PSBudWxsICYmIHR5cGVvZiBhc05hdkZvciA9PT0gJ29iamVjdCcgKSB7XG4gICAgICAgICAgICBhc05hdkZvci5lYWNoKGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIHZhciB0YXJnZXQgPSAkKHRoaXMpLnNsaWNrKCdnZXRTbGljaycpO1xuICAgICAgICAgICAgICAgIGlmKCF0YXJnZXQudW5zbGlja2VkKSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldC5zbGlkZUhhbmRsZXIoaW5kZXgsIHRydWUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFwcGx5VHJhbnNpdGlvbiA9IGZ1bmN0aW9uKHNsaWRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdHJhbnNpdGlvbiA9IHt9O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHRyYW5zaXRpb25bXy50cmFuc2l0aW9uVHlwZV0gPSBfLnRyYW5zZm9ybVR5cGUgKyAnICcgKyBfLm9wdGlvbnMuc3BlZWQgKyAnbXMgJyArIF8ub3B0aW9ucy5jc3NFYXNlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdHJhbnNpdGlvbltfLnRyYW5zaXRpb25UeXBlXSA9ICdvcGFjaXR5ICcgKyBfLm9wdGlvbnMuc3BlZWQgKyAnbXMgJyArIF8ub3B0aW9ucy5jc3NFYXNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGUpLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hdXRvUGxheSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5Q2xlYXIoKTtcblxuICAgICAgICBpZiAoIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKSB7XG4gICAgICAgICAgICBfLmF1dG9QbGF5VGltZXIgPSBzZXRJbnRlcnZhbCggXy5hdXRvUGxheUl0ZXJhdG9yLCBfLm9wdGlvbnMuYXV0b3BsYXlTcGVlZCApO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmF1dG9QbGF5Q2xlYXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uYXV0b1BsYXlUaW1lcikge1xuICAgICAgICAgICAgY2xlYXJJbnRlcnZhbChfLmF1dG9QbGF5VGltZXIpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmF1dG9QbGF5SXRlcmF0b3IgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBzbGlkZVRvID0gXy5jdXJyZW50U2xpZGUgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgaWYgKCAhXy5wYXVzZWQgJiYgIV8uaW50ZXJydXB0ZWQgJiYgIV8uZm9jdXNzZWQgKSB7XG5cbiAgICAgICAgICAgIGlmICggXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSApIHtcblxuICAgICAgICAgICAgICAgIGlmICggXy5kaXJlY3Rpb24gPT09IDEgJiYgKCBfLmN1cnJlbnRTbGlkZSArIDEgKSA9PT0gKCBfLnNsaWRlQ291bnQgLSAxICkpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5kaXJlY3Rpb24gPSAwO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGVsc2UgaWYgKCBfLmRpcmVjdGlvbiA9PT0gMCApIHtcblxuICAgICAgICAgICAgICAgICAgICBzbGlkZVRvID0gXy5jdXJyZW50U2xpZGUgLSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKCBfLmN1cnJlbnRTbGlkZSAtIDEgPT09IDAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLmRpcmVjdGlvbiA9IDE7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLnNsaWRlSGFuZGxlciggc2xpZGVUbyApO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGRBcnJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgKSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdyA9ICQoXy5vcHRpb25zLnByZXZBcnJvdykuYWRkQ2xhc3MoJ3NsaWNrLWFycm93Jyk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cgPSAkKF8ub3B0aW9ucy5uZXh0QXJyb3cpLmFkZENsYXNzKCdzbGljay1hcnJvdycpO1xuXG4gICAgICAgICAgICBpZiggXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcblxuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2staGlkZGVuJykucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gdGFiaW5kZXgnKTtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWhpZGRlbicpLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIHRhYmluZGV4Jyk7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5wcmV2QXJyb3cpKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5wcmVwZW5kVG8oXy5vcHRpb25zLmFwcGVuZEFycm93cyk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMubmV4dEFycm93KSkge1xuICAgICAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cuYXBwZW5kVG8oXy5vcHRpb25zLmFwcGVuZEFycm93cyk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSAhPT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3dcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stZGlzYWJsZWQnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5hZGQoIF8uJG5leHRBcnJvdyApXG5cbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1oaWRkZW4nKVxuICAgICAgICAgICAgICAgICAgICAuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICAgICAnYXJpYS1kaXNhYmxlZCc6ICd0cnVlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0YWJpbmRleCc6ICctMSdcbiAgICAgICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmJ1aWxkRG90cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGksIGRvdDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLWRvdHRlZCcpO1xuXG4gICAgICAgICAgICBkb3QgPSAkKCc8dWwgLz4nKS5hZGRDbGFzcyhfLm9wdGlvbnMuZG90c0NsYXNzKTtcblxuICAgICAgICAgICAgZm9yIChpID0gMDsgaSA8PSBfLmdldERvdENvdW50KCk7IGkgKz0gMSkge1xuICAgICAgICAgICAgICAgIGRvdC5hcHBlbmQoJCgnPGxpIC8+JykuYXBwZW5kKF8ub3B0aW9ucy5jdXN0b21QYWdpbmcuY2FsbCh0aGlzLCBfLCBpKSkpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLiRkb3RzID0gZG90LmFwcGVuZFRvKF8ub3B0aW9ucy5hcHBlbmREb3RzKTtcblxuICAgICAgICAgICAgXy4kZG90cy5maW5kKCdsaScpLmZpcnN0KCkuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGRPdXQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVzID1cbiAgICAgICAgICAgIF8uJHNsaWRlclxuICAgICAgICAgICAgICAgIC5jaGlsZHJlbiggXy5vcHRpb25zLnNsaWRlICsgJzpub3QoLnNsaWNrLWNsb25lZCknKVxuICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stc2xpZGUnKTtcblxuICAgICAgICBfLnNsaWRlQ291bnQgPSBfLiRzbGlkZXMubGVuZ3RoO1xuXG4gICAgICAgIF8uJHNsaWRlcy5lYWNoKGZ1bmN0aW9uKGluZGV4LCBlbGVtZW50KSB7XG4gICAgICAgICAgICAkKGVsZW1lbnQpXG4gICAgICAgICAgICAgICAgLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBpbmRleClcbiAgICAgICAgICAgICAgICAuZGF0YSgnb3JpZ2luYWxTdHlsaW5nJywgJChlbGVtZW50KS5hdHRyKCdzdHlsZScpIHx8ICcnKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVyLmFkZENsYXNzKCdzbGljay1zbGlkZXInKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrID0gKF8uc2xpZGVDb3VudCA9PT0gMCkgP1xuICAgICAgICAgICAgJCgnPGRpdiBjbGFzcz1cInNsaWNrLXRyYWNrXCIvPicpLmFwcGVuZFRvKF8uJHNsaWRlcikgOlxuICAgICAgICAgICAgXy4kc2xpZGVzLndyYXBBbGwoJzxkaXYgY2xhc3M9XCJzbGljay10cmFja1wiLz4nKS5wYXJlbnQoKTtcblxuICAgICAgICBfLiRsaXN0ID0gXy4kc2xpZGVUcmFjay53cmFwKFxuICAgICAgICAgICAgJzxkaXYgY2xhc3M9XCJzbGljay1saXN0XCIvPicpLnBhcmVudCgpO1xuICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcygnb3BhY2l0eScsIDApO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSB8fCBfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPSAxO1xuICAgICAgICB9XG5cbiAgICAgICAgJCgnaW1nW2RhdGEtbGF6eV0nLCBfLiRzbGlkZXIpLm5vdCgnW3NyY10nKS5hZGRDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgICAgIF8uc2V0dXBJbmZpbml0ZSgpO1xuXG4gICAgICAgIF8uYnVpbGRBcnJvd3MoKTtcblxuICAgICAgICBfLmJ1aWxkRG90cygpO1xuXG4gICAgICAgIF8udXBkYXRlRG90cygpO1xuXG5cbiAgICAgICAgXy5zZXRTbGlkZUNsYXNzZXModHlwZW9mIF8uY3VycmVudFNsaWRlID09PSAnbnVtYmVyJyA/IF8uY3VycmVudFNsaWRlIDogMCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kcmFnZ2FibGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJGxpc3QuYWRkQ2xhc3MoJ2RyYWdnYWJsZScpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmJ1aWxkUm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgYSwgYiwgYywgbmV3U2xpZGVzLCBudW1PZlNsaWRlcywgb3JpZ2luYWxTbGlkZXMsc2xpZGVzUGVyU2VjdGlvbjtcblxuICAgICAgICBuZXdTbGlkZXMgPSBkb2N1bWVudC5jcmVhdGVEb2N1bWVudEZyYWdtZW50KCk7XG4gICAgICAgIG9yaWdpbmFsU2xpZGVzID0gXy4kc2xpZGVyLmNoaWxkcmVuKCk7XG5cbiAgICAgICAgaWYoXy5vcHRpb25zLnJvd3MgPiAwKSB7XG5cbiAgICAgICAgICAgIHNsaWRlc1BlclNlY3Rpb24gPSBfLm9wdGlvbnMuc2xpZGVzUGVyUm93ICogXy5vcHRpb25zLnJvd3M7XG4gICAgICAgICAgICBudW1PZlNsaWRlcyA9IE1hdGguY2VpbChcbiAgICAgICAgICAgICAgICBvcmlnaW5hbFNsaWRlcy5sZW5ndGggLyBzbGlkZXNQZXJTZWN0aW9uXG4gICAgICAgICAgICApO1xuXG4gICAgICAgICAgICBmb3IoYSA9IDA7IGEgPCBudW1PZlNsaWRlczsgYSsrKXtcbiAgICAgICAgICAgICAgICB2YXIgc2xpZGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgICAgICAgICBmb3IoYiA9IDA7IGIgPCBfLm9wdGlvbnMucm93czsgYisrKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciByb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgICAgICAgICAgICAgZm9yKGMgPSAwOyBjIDwgXy5vcHRpb25zLnNsaWRlc1BlclJvdzsgYysrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB2YXIgdGFyZ2V0ID0gKGEgKiBzbGlkZXNQZXJTZWN0aW9uICsgKChiICogXy5vcHRpb25zLnNsaWRlc1BlclJvdykgKyBjKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAob3JpZ2luYWxTbGlkZXMuZ2V0KHRhcmdldCkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByb3cuYXBwZW5kQ2hpbGQob3JpZ2luYWxTbGlkZXMuZ2V0KHRhcmdldCkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHNsaWRlLmFwcGVuZENoaWxkKHJvdyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIG5ld1NsaWRlcy5hcHBlbmRDaGlsZChzbGlkZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci5lbXB0eSgpLmFwcGVuZChuZXdTbGlkZXMpO1xuICAgICAgICAgICAgXy4kc2xpZGVyLmNoaWxkcmVuKCkuY2hpbGRyZW4oKS5jaGlsZHJlbigpXG4gICAgICAgICAgICAgICAgLmNzcyh7XG4gICAgICAgICAgICAgICAgICAgICd3aWR0aCc6KDEwMCAvIF8ub3B0aW9ucy5zbGlkZXNQZXJSb3cpICsgJyUnLFxuICAgICAgICAgICAgICAgICAgICAnZGlzcGxheSc6ICdpbmxpbmUtYmxvY2snXG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jaGVja1Jlc3BvbnNpdmUgPSBmdW5jdGlvbihpbml0aWFsLCBmb3JjZVVwZGF0ZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGJyZWFrcG9pbnQsIHRhcmdldEJyZWFrcG9pbnQsIHJlc3BvbmRUb1dpZHRoLCB0cmlnZ2VyQnJlYWtwb2ludCA9IGZhbHNlO1xuICAgICAgICB2YXIgc2xpZGVyV2lkdGggPSBfLiRzbGlkZXIud2lkdGgoKTtcbiAgICAgICAgdmFyIHdpbmRvd1dpZHRoID0gd2luZG93LmlubmVyV2lkdGggfHwgJCh3aW5kb3cpLndpZHRoKCk7XG5cbiAgICAgICAgaWYgKF8ucmVzcG9uZFRvID09PSAnd2luZG93Jykge1xuICAgICAgICAgICAgcmVzcG9uZFRvV2lkdGggPSB3aW5kb3dXaWR0aDtcbiAgICAgICAgfSBlbHNlIGlmIChfLnJlc3BvbmRUbyA9PT0gJ3NsaWRlcicpIHtcbiAgICAgICAgICAgIHJlc3BvbmRUb1dpZHRoID0gc2xpZGVyV2lkdGg7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5yZXNwb25kVG8gPT09ICdtaW4nKSB7XG4gICAgICAgICAgICByZXNwb25kVG9XaWR0aCA9IE1hdGgubWluKHdpbmRvd1dpZHRoLCBzbGlkZXJXaWR0aCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5yZXNwb25zaXZlICYmXG4gICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZS5sZW5ndGggJiZcbiAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnQgPSBudWxsO1xuXG4gICAgICAgICAgICBmb3IgKGJyZWFrcG9pbnQgaW4gXy5icmVha3BvaW50cykge1xuICAgICAgICAgICAgICAgIGlmIChfLmJyZWFrcG9pbnRzLmhhc093blByb3BlcnR5KGJyZWFrcG9pbnQpKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChfLm9yaWdpbmFsU2V0dGluZ3MubW9iaWxlRmlyc3QgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVzcG9uZFRvV2lkdGggPCBfLmJyZWFrcG9pbnRzW2JyZWFrcG9pbnRdKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludCA9IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF07XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVzcG9uZFRvV2lkdGggPiBfLmJyZWFrcG9pbnRzW2JyZWFrcG9pbnRdKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludCA9IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF07XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0YXJnZXRCcmVha3BvaW50ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uYWN0aXZlQnJlYWtwb2ludCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICBpZiAodGFyZ2V0QnJlYWtwb2ludCAhPT0gXy5hY3RpdmVCcmVha3BvaW50IHx8IGZvcmNlVXBkYXRlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoXy5icmVha3BvaW50U2V0dGluZ3NbdGFyZ2V0QnJlYWtwb2ludF0gPT09ICd1bnNsaWNrJykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8udW5zbGljayh0YXJnZXRCcmVha3BvaW50KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zID0gJC5leHRlbmQoe30sIF8ub3JpZ2luYWxTZXR0aW5ncyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50U2V0dGluZ3NbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50XSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGluaXRpYWwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLnJlZnJlc2goaW5pdGlhbCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICB0cmlnZ2VyQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPSB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgICAgICBpZiAoXy5icmVha3BvaW50U2V0dGluZ3NbdGFyZ2V0QnJlYWtwb2ludF0gPT09ICd1bnNsaWNrJykge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy51bnNsaWNrKHRhcmdldEJyZWFrcG9pbnQpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zID0gJC5leHRlbmQoe30sIF8ub3JpZ2luYWxTZXR0aW5ncyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5nc1tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludF0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGluaXRpYWwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnJlZnJlc2goaW5pdGlhbCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgdHJpZ2dlckJyZWFrcG9pbnQgPSB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uYWN0aXZlQnJlYWtwb2ludCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMgPSBfLm9yaWdpbmFsU2V0dGluZ3M7XG4gICAgICAgICAgICAgICAgICAgIGlmIChpbml0aWFsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgXy5yZWZyZXNoKGluaXRpYWwpO1xuICAgICAgICAgICAgICAgICAgICB0cmlnZ2VyQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBvbmx5IHRyaWdnZXIgYnJlYWtwb2ludHMgZHVyaW5nIGFuIGFjdHVhbCBicmVhay4gbm90IG9uIGluaXRpYWxpemUuXG4gICAgICAgICAgICBpZiggIWluaXRpYWwgJiYgdHJpZ2dlckJyZWFrcG9pbnQgIT09IGZhbHNlICkge1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdicmVha3BvaW50JywgW18sIHRyaWdnZXJCcmVha3BvaW50XSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2hhbmdlU2xpZGUgPSBmdW5jdGlvbihldmVudCwgZG9udEFuaW1hdGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICAkdGFyZ2V0ID0gJChldmVudC5jdXJyZW50VGFyZ2V0KSxcbiAgICAgICAgICAgIGluZGV4T2Zmc2V0LCBzbGlkZU9mZnNldCwgdW5ldmVuT2Zmc2V0O1xuXG4gICAgICAgIC8vIElmIHRhcmdldCBpcyBhIGxpbmssIHByZXZlbnQgZGVmYXVsdCBhY3Rpb24uXG4gICAgICAgIGlmKCR0YXJnZXQuaXMoJ2EnKSkge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIElmIHRhcmdldCBpcyBub3QgdGhlIDxsaT4gZWxlbWVudCAoaWU6IGEgY2hpbGQpLCBmaW5kIHRoZSA8bGk+LlxuICAgICAgICBpZighJHRhcmdldC5pcygnbGknKSkge1xuICAgICAgICAgICAgJHRhcmdldCA9ICR0YXJnZXQuY2xvc2VzdCgnbGknKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHVuZXZlbk9mZnNldCA9IChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApO1xuICAgICAgICBpbmRleE9mZnNldCA9IHVuZXZlbk9mZnNldCA/IDAgOiAoXy5zbGlkZUNvdW50IC0gXy5jdXJyZW50U2xpZGUpICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuXG4gICAgICAgIHN3aXRjaCAoZXZlbnQuZGF0YS5tZXNzYWdlKSB7XG5cbiAgICAgICAgICAgIGNhc2UgJ3ByZXZpb3VzJzpcbiAgICAgICAgICAgICAgICBzbGlkZU9mZnNldCA9IGluZGV4T2Zmc2V0ID09PSAwID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIGluZGV4T2Zmc2V0O1xuICAgICAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKF8uY3VycmVudFNsaWRlIC0gc2xpZGVPZmZzZXQsIGZhbHNlLCBkb250QW5pbWF0ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlICduZXh0JzpcbiAgICAgICAgICAgICAgICBzbGlkZU9mZnNldCA9IGluZGV4T2Zmc2V0ID09PSAwID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogaW5kZXhPZmZzZXQ7XG4gICAgICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoXy5jdXJyZW50U2xpZGUgKyBzbGlkZU9mZnNldCwgZmFsc2UsIGRvbnRBbmltYXRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ2luZGV4JzpcbiAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSBldmVudC5kYXRhLmluZGV4ID09PSAwID8gMCA6XG4gICAgICAgICAgICAgICAgICAgIGV2ZW50LmRhdGEuaW5kZXggfHwgJHRhcmdldC5pbmRleCgpICogXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuXG4gICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoXy5jaGVja05hdmlnYWJsZShpbmRleCksIGZhbHNlLCBkb250QW5pbWF0ZSk7XG4gICAgICAgICAgICAgICAgJHRhcmdldC5jaGlsZHJlbigpLnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNoZWNrTmF2aWdhYmxlID0gZnVuY3Rpb24oaW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBuYXZpZ2FibGVzLCBwcmV2TmF2aWdhYmxlO1xuXG4gICAgICAgIG5hdmlnYWJsZXMgPSBfLmdldE5hdmlnYWJsZUluZGV4ZXMoKTtcbiAgICAgICAgcHJldk5hdmlnYWJsZSA9IDA7XG4gICAgICAgIGlmIChpbmRleCA+IG5hdmlnYWJsZXNbbmF2aWdhYmxlcy5sZW5ndGggLSAxXSkge1xuICAgICAgICAgICAgaW5kZXggPSBuYXZpZ2FibGVzW25hdmlnYWJsZXMubGVuZ3RoIC0gMV07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBmb3IgKHZhciBuIGluIG5hdmlnYWJsZXMpIHtcbiAgICAgICAgICAgICAgICBpZiAoaW5kZXggPCBuYXZpZ2FibGVzW25dKSB7XG4gICAgICAgICAgICAgICAgICAgIGluZGV4ID0gcHJldk5hdmlnYWJsZTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHByZXZOYXZpZ2FibGUgPSBuYXZpZ2FibGVzW25dO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGluZGV4O1xuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xlYW5VcEV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgJiYgXy4kZG90cyAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICAkKCdsaScsIF8uJGRvdHMpXG4gICAgICAgICAgICAgICAgLm9mZignY2xpY2suc2xpY2snLCBfLmNoYW5nZVNsaWRlKVxuICAgICAgICAgICAgICAgIC5vZmYoJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSlcbiAgICAgICAgICAgICAgICAub2ZmKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kZG90cy5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVyLm9mZignZm9jdXMuc2xpY2sgYmx1ci5zbGljaycpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uJHByZXZBcnJvdyAmJiBfLiRwcmV2QXJyb3cub2ZmKCdjbGljay5zbGljaycsIF8uY2hhbmdlU2xpZGUpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93ICYmIF8uJG5leHRBcnJvdy5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jaGFuZ2VTbGlkZSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdyAmJiBfLiRwcmV2QXJyb3cub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cgJiYgXy4kbmV4dEFycm93Lm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2hzdGFydC5zbGljayBtb3VzZWRvd24uc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaG1vdmUuc2xpY2sgbW91c2Vtb3ZlLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2hlbmQuc2xpY2sgbW91c2V1cC5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNoY2FuY2VsLnNsaWNrIG1vdXNlbGVhdmUuc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG5cbiAgICAgICAgXy4kbGlzdC5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jbGlja0hhbmRsZXIpO1xuXG4gICAgICAgICQoZG9jdW1lbnQpLm9mZihfLnZpc2liaWxpdHlDaGFuZ2UsIF8udmlzaWJpbGl0eSk7XG5cbiAgICAgICAgXy5jbGVhblVwU2xpZGVFdmVudHMoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJGxpc3Qub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPblNlbGVjdCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgJChfLiRzbGlkZVRyYWNrKS5jaGlsZHJlbigpLm9mZignY2xpY2suc2xpY2snLCBfLnNlbGVjdEhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgJCh3aW5kb3cpLm9mZignb3JpZW50YXRpb25jaGFuZ2Uuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8ub3JpZW50YXRpb25DaGFuZ2UpO1xuXG4gICAgICAgICQod2luZG93KS5vZmYoJ3Jlc2l6ZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5yZXNpemUpO1xuXG4gICAgICAgICQoJ1tkcmFnZ2FibGUhPXRydWVdJywgXy4kc2xpZGVUcmFjaykub2ZmKCdkcmFnc3RhcnQnLCBfLnByZXZlbnREZWZhdWx0KTtcblxuICAgICAgICAkKHdpbmRvdykub2ZmKCdsb2FkLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLnNldFBvc2l0aW9uKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xlYW5VcFNsaWRlRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJGxpc3Qub2ZmKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpO1xuICAgICAgICBfLiRsaXN0Lm9mZignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNsZWFuVXBSb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBvcmlnaW5hbFNsaWRlcztcblxuICAgICAgICBpZihfLm9wdGlvbnMucm93cyA+IDApIHtcbiAgICAgICAgICAgIG9yaWdpbmFsU2xpZGVzID0gXy4kc2xpZGVzLmNoaWxkcmVuKCkuY2hpbGRyZW4oKTtcbiAgICAgICAgICAgIG9yaWdpbmFsU2xpZGVzLnJlbW92ZUF0dHIoJ3N0eWxlJyk7XG4gICAgICAgICAgICBfLiRzbGlkZXIuZW1wdHkoKS5hcHBlbmQob3JpZ2luYWxTbGlkZXMpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNsaWNrSGFuZGxlciA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLnNob3VsZENsaWNrID09PSBmYWxzZSkge1xuICAgICAgICAgICAgZXZlbnQuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZGVzdHJveSA9IGZ1bmN0aW9uKHJlZnJlc2gpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hdXRvUGxheUNsZWFyKCk7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuXG4gICAgICAgIF8uY2xlYW5VcEV2ZW50cygpO1xuXG4gICAgICAgICQoJy5zbGljay1jbG9uZWQnLCBfLiRzbGlkZXIpLmRldGFjaCgpO1xuXG4gICAgICAgIGlmIChfLiRkb3RzKSB7XG4gICAgICAgICAgICBfLiRkb3RzLnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLiRwcmV2QXJyb3cgJiYgXy4kcHJldkFycm93Lmxlbmd0aCApIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93XG4gICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCBzbGljay1hcnJvdyBzbGljay1oaWRkZW4nKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiBhcmlhLWRpc2FibGVkIHRhYmluZGV4JylcbiAgICAgICAgICAgICAgICAuY3NzKCdkaXNwbGF5JywnJyk7XG5cbiAgICAgICAgICAgIGlmICggXy5odG1sRXhwci50ZXN0KCBfLm9wdGlvbnMucHJldkFycm93ICkpIHtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8uJG5leHRBcnJvdyAmJiBfLiRuZXh0QXJyb3cubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBfLiRuZXh0QXJyb3dcbiAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkIHNsaWNrLWFycm93IHNsaWNrLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIGFyaWEtZGlzYWJsZWQgdGFiaW5kZXgnKVxuICAgICAgICAgICAgICAgIC5jc3MoJ2Rpc3BsYXknLCcnKTtcblxuICAgICAgICAgICAgaWYgKCBfLmh0bWxFeHByLnRlc3QoIF8ub3B0aW9ucy5uZXh0QXJyb3cgKSkge1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG5cbiAgICAgICAgaWYgKF8uJHNsaWRlcykge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLXNsaWRlIHNsaWNrLWFjdGl2ZSBzbGljay1jZW50ZXIgc2xpY2stdmlzaWJsZSBzbGljay1jdXJyZW50JylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4nKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdkYXRhLXNsaWNrLWluZGV4JylcbiAgICAgICAgICAgICAgICAuZWFjaChmdW5jdGlvbigpe1xuICAgICAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoJ3N0eWxlJywgJCh0aGlzKS5kYXRhKCdvcmlnaW5hbFN0eWxpbmcnKSk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kbGlzdC5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVyLmFwcGVuZChfLiRzbGlkZXMpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5jbGVhblVwUm93cygpO1xuXG4gICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2stc2xpZGVyJyk7XG4gICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2staW5pdGlhbGl6ZWQnKTtcbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1kb3R0ZWQnKTtcblxuICAgICAgICBfLnVuc2xpY2tlZCA9IHRydWU7XG5cbiAgICAgICAgaWYoIXJlZnJlc2gpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdkZXN0cm95JywgW19dKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5kaXNhYmxlVHJhbnNpdGlvbiA9IGZ1bmN0aW9uKHNsaWRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdHJhbnNpdGlvbiA9IHt9O1xuXG4gICAgICAgIHRyYW5zaXRpb25bXy50cmFuc2l0aW9uVHlwZV0gPSAnJztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZSkuY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmZhZGVTbGlkZSA9IGZ1bmN0aW9uKHNsaWRlSW5kZXgsIGNhbGxiYWNrKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuY3NzKHtcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXhcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMVxuICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayk7XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgXy5hcHBseVRyYW5zaXRpb24oc2xpZGVJbmRleCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5jc3Moe1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDEsXG4gICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICBfLmRpc2FibGVUcmFuc2l0aW9uKHNsaWRlSW5kZXgpO1xuXG4gICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrLmNhbGwoKTtcbiAgICAgICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZmFkZVNsaWRlT3V0ID0gZnVuY3Rpb24oc2xpZGVJbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5jc3NUcmFuc2l0aW9ucyA9PT0gZmFsc2UpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDAsXG4gICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMlxuICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nKTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBfLmFwcGx5VHJhbnNpdGlvbihzbGlkZUluZGV4KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmNzcyh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMCxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyXG4gICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmZpbHRlclNsaWRlcyA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0ZpbHRlciA9IGZ1bmN0aW9uKGZpbHRlcikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoZmlsdGVyICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc0NhY2hlID0gXy4kc2xpZGVzO1xuXG4gICAgICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc0NhY2hlLmZpbHRlcihmaWx0ZXIpLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuXG4gICAgICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZm9jdXNIYW5kbGVyID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlclxuICAgICAgICAgICAgLm9mZignZm9jdXMuc2xpY2sgYmx1ci5zbGljaycpXG4gICAgICAgICAgICAub24oJ2ZvY3VzLnNsaWNrIGJsdXIuc2xpY2snLCAnKicsIGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgICAgIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgdmFyICRzZiA9ICQodGhpcyk7XG5cbiAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICBpZiggXy5vcHRpb25zLnBhdXNlT25Gb2N1cyApIHtcbiAgICAgICAgICAgICAgICAgICAgXy5mb2N1c3NlZCA9ICRzZi5pcygnOmZvY3VzJyk7XG4gICAgICAgICAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH0sIDApO1xuXG4gICAgICAgIH0pO1xuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0Q3VycmVudCA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0N1cnJlbnRTbGlkZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgcmV0dXJuIF8uY3VycmVudFNsaWRlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXREb3RDb3VudCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICB2YXIgYnJlYWtQb2ludCA9IDA7XG4gICAgICAgIHZhciBjb3VudGVyID0gMDtcbiAgICAgICAgdmFyIHBhZ2VyUXR5ID0gMDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgKytwYWdlclF0eTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgd2hpbGUgKGJyZWFrUG9pbnQgPCBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICAgICAgKytwYWdlclF0eTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWtQb2ludCA9IGNvdW50ZXIgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgICAgICAgICAgICAgIGNvdW50ZXIgKz0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcGFnZXJRdHkgPSBfLnNsaWRlQ291bnQ7XG4gICAgICAgIH0gZWxzZSBpZighXy5vcHRpb25zLmFzTmF2Rm9yKSB7XG4gICAgICAgICAgICBwYWdlclF0eSA9IDEgKyBNYXRoLmNlaWwoKF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIC8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKTtcbiAgICAgICAgfWVsc2Uge1xuICAgICAgICAgICAgd2hpbGUgKGJyZWFrUG9pbnQgPCBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICArK3BhZ2VyUXR5O1xuICAgICAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBjb3VudGVyICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICAgICAgICAgIGNvdW50ZXIgKz0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHBhZ2VyUXR5IC0gMTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0TGVmdCA9IGZ1bmN0aW9uKHNsaWRlSW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0YXJnZXRMZWZ0LFxuICAgICAgICAgICAgdmVydGljYWxIZWlnaHQsXG4gICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9IDAsXG4gICAgICAgICAgICB0YXJnZXRTbGlkZSxcbiAgICAgICAgICAgIGNvZWY7XG5cbiAgICAgICAgXy5zbGlkZU9mZnNldCA9IDA7XG4gICAgICAgIHZlcnRpY2FsSGVpZ2h0ID0gXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJIZWlnaHQodHJ1ZSk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKF8uc2xpZGVXaWR0aCAqIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpICogLTE7XG4gICAgICAgICAgICAgICAgY29lZiA9IC0xXG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSB0cnVlICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb2VmID0gLTEuNTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAxKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb2VmID0gLTJcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9ICh2ZXJ0aWNhbEhlaWdodCAqIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpICogY29lZjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApIHtcbiAgICAgICAgICAgICAgICBpZiAoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA+IF8uc2xpZGVDb3VudCAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChzbGlkZUluZGV4ID4gXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gKHNsaWRlSW5kZXggLSBfLnNsaWRlQ291bnQpKSAqIF8uc2xpZGVXaWR0aCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gKHNsaWRlSW5kZXggLSBfLnNsaWRlQ291bnQpKSAqIHZlcnRpY2FsSGVpZ2h0KSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9ICgoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSAqIF8uc2xpZGVXaWR0aCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpICogdmVydGljYWxIZWlnaHQpICogLTE7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpZiAoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPiBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgLSBfLnNsaWRlQ291bnQpICogXy5zbGlkZVdpZHRoO1xuICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgLSBfLnNsaWRlQ291bnQpICogdmVydGljYWxIZWlnaHQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAwO1xuICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAwO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpKSAvIDIpIC0gKChfLnNsaWRlV2lkdGggKiBfLnNsaWRlQ291bnQpIC8gMik7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgJiYgXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ICs9IF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpIC0gXy5zbGlkZVdpZHRoO1xuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gMDtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgKz0gXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9ICgoc2xpZGVJbmRleCAqIF8uc2xpZGVXaWR0aCkgKiAtMSkgKyBfLnNsaWRlT2Zmc2V0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9ICgoc2xpZGVJbmRleCAqIHZlcnRpY2FsSGVpZ2h0KSAqIC0xKSArIHZlcnRpY2FsT2Zmc2V0O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSB0cnVlKSB7XG5cbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyB8fCBfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5lcShzbGlkZUluZGV4KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5lcShzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHRhcmdldFNsaWRlWzBdKSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAoXy4kc2xpZGVUcmFjay53aWR0aCgpIC0gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAtIHRhcmdldFNsaWRlLndpZHRoKCkpICogLTE7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9ICAwO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IHRhcmdldFNsaWRlWzBdID8gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAqIC0xIDogMDtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93IHx8IF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5lcShzbGlkZUluZGV4KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgMSk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRhcmdldFNsaWRlWzBdKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKF8uJHNsaWRlVHJhY2sud2lkdGgoKSAtIHRhcmdldFNsaWRlWzBdLm9mZnNldExlZnQgLSB0YXJnZXRTbGlkZS53aWR0aCgpKSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9ICAwO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IHRhcmdldFNsaWRlWzBdID8gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAqIC0xIDogMDtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ICs9IChfLiRsaXN0LndpZHRoKCkgLSB0YXJnZXRTbGlkZS5vdXRlcldpZHRoKCkpIC8gMjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB0YXJnZXRMZWZ0O1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRPcHRpb24gPSBTbGljay5wcm90b3R5cGUuc2xpY2tHZXRPcHRpb24gPSBmdW5jdGlvbihvcHRpb24pIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgcmV0dXJuIF8ub3B0aW9uc1tvcHRpb25dO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXROYXZpZ2FibGVJbmRleGVzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYnJlYWtQb2ludCA9IDAsXG4gICAgICAgICAgICBjb3VudGVyID0gMCxcbiAgICAgICAgICAgIGluZGV4ZXMgPSBbXSxcbiAgICAgICAgICAgIG1heDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgbWF4ID0gXy5zbGlkZUNvdW50O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYnJlYWtQb2ludCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAqIC0xO1xuICAgICAgICAgICAgY291bnRlciA9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAqIC0xO1xuICAgICAgICAgICAgbWF4ID0gXy5zbGlkZUNvdW50ICogMjtcbiAgICAgICAgfVxuXG4gICAgICAgIHdoaWxlIChicmVha1BvaW50IDwgbWF4KSB7XG4gICAgICAgICAgICBpbmRleGVzLnB1c2goYnJlYWtQb2ludCk7XG4gICAgICAgICAgICBicmVha1BvaW50ID0gY291bnRlciArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgICAgIGNvdW50ZXIgKz0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGluZGV4ZXM7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldFNsaWNrID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgcmV0dXJuIHRoaXM7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldFNsaWRlQ291bnQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBzbGlkZXNUcmF2ZXJzZWQsIHN3aXBlZFNsaWRlLCBjZW50ZXJPZmZzZXQ7XG5cbiAgICAgICAgY2VudGVyT2Zmc2V0ID0gXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgPyBfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKSA6IDA7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLXNsaWRlJykuZWFjaChmdW5jdGlvbihpbmRleCwgc2xpZGUpIHtcbiAgICAgICAgICAgICAgICBpZiAoc2xpZGUub2Zmc2V0TGVmdCAtIGNlbnRlck9mZnNldCArICgkKHNsaWRlKS5vdXRlcldpZHRoKCkgLyAyKSA+IChfLnN3aXBlTGVmdCAqIC0xKSkge1xuICAgICAgICAgICAgICAgICAgICBzd2lwZWRTbGlkZSA9IHNsaWRlO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIHNsaWRlc1RyYXZlcnNlZCA9IE1hdGguYWJzKCQoc3dpcGVkU2xpZGUpLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnKSAtIF8uY3VycmVudFNsaWRlKSB8fCAxO1xuXG4gICAgICAgICAgICByZXR1cm4gc2xpZGVzVHJhdmVyc2VkO1xuXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXR1cm4gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdvVG8gPSBTbGljay5wcm90b3R5cGUuc2xpY2tHb1RvID0gZnVuY3Rpb24oc2xpZGUsIGRvbnRBbmltYXRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdpbmRleCcsXG4gICAgICAgICAgICAgICAgaW5kZXg6IHBhcnNlSW50KHNsaWRlKVxuICAgICAgICAgICAgfVxuICAgICAgICB9LCBkb250QW5pbWF0ZSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXQgPSBmdW5jdGlvbihjcmVhdGlvbikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoISQoXy4kc2xpZGVyKS5oYXNDbGFzcygnc2xpY2staW5pdGlhbGl6ZWQnKSkge1xuXG4gICAgICAgICAgICAkKF8uJHNsaWRlcikuYWRkQ2xhc3MoJ3NsaWNrLWluaXRpYWxpemVkJyk7XG5cbiAgICAgICAgICAgIF8uYnVpbGRSb3dzKCk7XG4gICAgICAgICAgICBfLmJ1aWxkT3V0KCk7XG4gICAgICAgICAgICBfLnNldFByb3BzKCk7XG4gICAgICAgICAgICBfLnN0YXJ0TG9hZCgpO1xuICAgICAgICAgICAgXy5sb2FkU2xpZGVyKCk7XG4gICAgICAgICAgICBfLmluaXRpYWxpemVFdmVudHMoKTtcbiAgICAgICAgICAgIF8udXBkYXRlQXJyb3dzKCk7XG4gICAgICAgICAgICBfLnVwZGF0ZURvdHMoKTtcbiAgICAgICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKHRydWUpO1xuICAgICAgICAgICAgXy5mb2N1c0hhbmRsZXIoKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGNyZWF0aW9uKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignaW5pdCcsIFtfXSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uaW5pdEFEQSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG5cbiAgICAgICAgICAgIF8ucGF1c2VkID0gZmFsc2U7XG4gICAgICAgICAgICBfLmF1dG9QbGF5KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0QURBID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgICAgICBudW1Eb3RHcm91cHMgPSBNYXRoLmNlaWwoXy5zbGlkZUNvdW50IC8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyksXG4gICAgICAgICAgICAgICAgdGFiQ29udHJvbEluZGV4ZXMgPSBfLmdldE5hdmlnYWJsZUluZGV4ZXMoKS5maWx0ZXIoZnVuY3Rpb24odmFsKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiAodmFsID49IDApICYmICh2YWwgPCBfLnNsaWRlQ291bnQpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlcy5hZGQoXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stY2xvbmVkJykpLmF0dHIoe1xuICAgICAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ3RydWUnLFxuICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICB9KS5maW5kKCdhLCBpbnB1dCwgYnV0dG9uLCBzZWxlY3QnKS5hdHRyKHtcbiAgICAgICAgICAgICd0YWJpbmRleCc6ICctMSdcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMgIT09IG51bGwpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5ub3QoXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stY2xvbmVkJykpLmVhY2goZnVuY3Rpb24oaSkge1xuICAgICAgICAgICAgICAgIHZhciBzbGlkZUNvbnRyb2xJbmRleCA9IHRhYkNvbnRyb2xJbmRleGVzLmluZGV4T2YoaSk7XG5cbiAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAncm9sZSc6ICd0YWJwYW5lbCcsXG4gICAgICAgICAgICAgICAgICAgICdpZCc6ICdzbGljay1zbGlkZScgKyBfLmluc3RhbmNlVWlkICsgaSxcbiAgICAgICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogLTFcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgIGlmIChzbGlkZUNvbnRyb2xJbmRleCAhPT0gLTEpIHtcbiAgICAgICAgICAgICAgICAgICB2YXIgYXJpYUJ1dHRvbkNvbnRyb2wgPSAnc2xpY2stc2xpZGUtY29udHJvbCcgKyBfLmluc3RhbmNlVWlkICsgc2xpZGVDb250cm9sSW5kZXhcbiAgICAgICAgICAgICAgICAgICBpZiAoJCgnIycgKyBhcmlhQnV0dG9uQ29udHJvbCkubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAgICAgICdhcmlhLWRlc2NyaWJlZGJ5JzogYXJpYUJ1dHRvbkNvbnRyb2xcbiAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgXy4kZG90cy5hdHRyKCdyb2xlJywgJ3RhYmxpc3QnKS5maW5kKCdsaScpLmVhY2goZnVuY3Rpb24oaSkge1xuICAgICAgICAgICAgICAgIHZhciBtYXBwZWRTbGlkZUluZGV4ID0gdGFiQ29udHJvbEluZGV4ZXNbaV07XG5cbiAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAncm9sZSc6ICdwcmVzZW50YXRpb24nXG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICAgICAkKHRoaXMpLmZpbmQoJ2J1dHRvbicpLmZpcnN0KCkuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICdyb2xlJzogJ3RhYicsXG4gICAgICAgICAgICAgICAgICAgICdpZCc6ICdzbGljay1zbGlkZS1jb250cm9sJyArIF8uaW5zdGFuY2VVaWQgKyBpLFxuICAgICAgICAgICAgICAgICAgICAnYXJpYS1jb250cm9scyc6ICdzbGljay1zbGlkZScgKyBfLmluc3RhbmNlVWlkICsgbWFwcGVkU2xpZGVJbmRleCxcbiAgICAgICAgICAgICAgICAgICAgJ2FyaWEtbGFiZWwnOiAoaSArIDEpICsgJyBvZiAnICsgbnVtRG90R3JvdXBzLFxuICAgICAgICAgICAgICAgICAgICAnYXJpYS1zZWxlY3RlZCc6IG51bGwsXG4gICAgICAgICAgICAgICAgICAgICd0YWJpbmRleCc6ICctMSdcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfSkuZXEoXy5jdXJyZW50U2xpZGUpLmZpbmQoJ2J1dHRvbicpLmF0dHIoe1xuICAgICAgICAgICAgICAgICdhcmlhLXNlbGVjdGVkJzogJ3RydWUnLFxuICAgICAgICAgICAgICAgICd0YWJpbmRleCc6ICcwJ1xuICAgICAgICAgICAgfSkuZW5kKCk7XG4gICAgICAgIH1cblxuICAgICAgICBmb3IgKHZhciBpPV8uY3VycmVudFNsaWRlLCBtYXg9aStfLm9wdGlvbnMuc2xpZGVzVG9TaG93OyBpIDwgbWF4OyBpKyspIHtcbiAgICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25DaGFuZ2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShpKS5hdHRyKHsndGFiaW5kZXgnOiAnMCd9KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKGkpLnJlbW92ZUF0dHIoJ3RhYmluZGV4Jyk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy5hY3RpdmF0ZUFEQSgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0QXJyb3dFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy4kcHJldkFycm93XG4gICAgICAgICAgICAgICAub2ZmKCdjbGljay5zbGljaycpXG4gICAgICAgICAgICAgICAub24oJ2NsaWNrLnNsaWNrJywge1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiAncHJldmlvdXMnXG4gICAgICAgICAgICAgICB9LCBfLmNoYW5nZVNsaWRlKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvd1xuICAgICAgICAgICAgICAgLm9mZignY2xpY2suc2xpY2snKVxuICAgICAgICAgICAgICAgLm9uKCdjbGljay5zbGljaycsIHtcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogJ25leHQnXG4gICAgICAgICAgICAgICB9LCBfLmNoYW5nZVNsaWRlKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93Lm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXREb3RFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICQoJ2xpJywgXy4kZG90cykub24oJ2NsaWNrLnNsaWNrJywge1xuICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdpbmRleCdcbiAgICAgICAgICAgIH0sIF8uY2hhbmdlU2xpZGUpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRkb3RzLm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMucGF1c2VPbkRvdHNIb3ZlciA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICQoJ2xpJywgXy4kZG90cylcbiAgICAgICAgICAgICAgICAub24oJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSlcbiAgICAgICAgICAgICAgICAub24oJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdFNsaWRlRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICggXy5vcHRpb25zLnBhdXNlT25Ib3ZlciApIHtcblxuICAgICAgICAgICAgXy4kbGlzdC5vbignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKTtcbiAgICAgICAgICAgIF8uJGxpc3Qub24oJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdGlhbGl6ZUV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmluaXRBcnJvd0V2ZW50cygpO1xuXG4gICAgICAgIF8uaW5pdERvdEV2ZW50cygpO1xuICAgICAgICBfLmluaXRTbGlkZUV2ZW50cygpO1xuXG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNoc3RhcnQuc2xpY2sgbW91c2Vkb3duLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnc3RhcnQnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2htb3ZlLnNsaWNrIG1vdXNlbW92ZS5zbGljaycsIHtcbiAgICAgICAgICAgIGFjdGlvbjogJ21vdmUnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2hlbmQuc2xpY2sgbW91c2V1cC5zbGljaycsIHtcbiAgICAgICAgICAgIGFjdGlvbjogJ2VuZCdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaGNhbmNlbC5zbGljayBtb3VzZWxlYXZlLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnZW5kJ1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG5cbiAgICAgICAgXy4kbGlzdC5vbignY2xpY2suc2xpY2snLCBfLmNsaWNrSGFuZGxlcik7XG5cbiAgICAgICAgJChkb2N1bWVudCkub24oXy52aXNpYmlsaXR5Q2hhbmdlLCAkLnByb3h5KF8udmlzaWJpbGl0eSwgXykpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kbGlzdC5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25TZWxlY3QgPT09IHRydWUpIHtcbiAgICAgICAgICAgICQoXy4kc2xpZGVUcmFjaykuY2hpbGRyZW4oKS5vbignY2xpY2suc2xpY2snLCBfLnNlbGVjdEhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uKCdvcmllbnRhdGlvbmNoYW5nZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgJC5wcm94eShfLm9yaWVudGF0aW9uQ2hhbmdlLCBfKSk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uKCdyZXNpemUuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsICQucHJveHkoXy5yZXNpemUsIF8pKTtcblxuICAgICAgICAkKCdbZHJhZ2dhYmxlIT10cnVlXScsIF8uJHNsaWRlVHJhY2spLm9uKCdkcmFnc3RhcnQnLCBfLnByZXZlbnREZWZhdWx0KTtcblxuICAgICAgICAkKHdpbmRvdykub24oJ2xvYWQuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8uc2V0UG9zaXRpb24pO1xuICAgICAgICAkKF8uc2V0UG9zaXRpb24pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0VUkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cuc2hvdygpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LnNob3coKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kZG90cy5zaG93KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5rZXlIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgICAvL0RvbnQgc2xpZGUgaWYgdGhlIGN1cnNvciBpcyBpbnNpZGUgdGhlIGZvcm0gZmllbGRzIGFuZCBhcnJvdyBrZXlzIGFyZSBwcmVzc2VkXG4gICAgICAgIGlmKCFldmVudC50YXJnZXQudGFnTmFtZS5tYXRjaCgnVEVYVEFSRUF8SU5QVVR8U0VMRUNUJykpIHtcbiAgICAgICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSAzNyAmJiBfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiBfLm9wdGlvbnMucnRsID09PSB0cnVlID8gJ25leHQnIDogICdwcmV2aW91cydcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSAzOSAmJiBfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiBfLm9wdGlvbnMucnRsID09PSB0cnVlID8gJ3ByZXZpb3VzJyA6ICduZXh0J1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUubGF6eUxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBsb2FkUmFuZ2UsIGNsb25lUmFuZ2UsIHJhbmdlU3RhcnQsIHJhbmdlRW5kO1xuXG4gICAgICAgIGZ1bmN0aW9uIGxvYWRJbWFnZXMoaW1hZ2VzU2NvcGUpIHtcblxuICAgICAgICAgICAgJCgnaW1nW2RhdGEtbGF6eV0nLCBpbWFnZXNTY29wZSkuZWFjaChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIHZhciBpbWFnZSA9ICQodGhpcyksXG4gICAgICAgICAgICAgICAgICAgIGltYWdlU291cmNlID0gJCh0aGlzKS5hdHRyKCdkYXRhLWxhenknKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VTcmNTZXQgPSAkKHRoaXMpLmF0dHIoJ2RhdGEtc3Jjc2V0JyksXG4gICAgICAgICAgICAgICAgICAgIGltYWdlU2l6ZXMgID0gJCh0aGlzKS5hdHRyKCdkYXRhLXNpemVzJykgfHwgXy4kc2xpZGVyLmF0dHIoJ2RhdGEtc2l6ZXMnKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbWcnKTtcblxuICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9ubG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAuYW5pbWF0ZSh7IG9wYWNpdHk6IDAgfSwgMTAwLCBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbWFnZVNyY1NldCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NyY3NldCcsIGltYWdlU3JjU2V0ICk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGltYWdlU2l6ZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NpemVzJywgaW1hZ2VTaXplcyApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NyYycsIGltYWdlU291cmNlKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYW5pbWF0ZSh7IG9wYWNpdHk6IDEgfSwgMjAwLCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2RhdGEtbGF6eSBkYXRhLXNyY3NldCBkYXRhLXNpemVzJylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2xhenlMb2FkZWQnLCBbXywgaW1hZ2UsIGltYWdlU291cmNlXSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmVycm9yID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCAnZGF0YS1sYXp5JyApXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoICdzbGljay1sb2FkaW5nJyApXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoICdzbGljay1sYXp5bG9hZC1lcnJvcicgKTtcblxuICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRFcnJvcicsIFsgXywgaW1hZ2UsIGltYWdlU291cmNlIF0pO1xuXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkLnNyYyA9IGltYWdlU291cmNlO1xuXG4gICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgcmFuZ2VTdGFydCA9IF8uY3VycmVudFNsaWRlICsgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyICsgMSk7XG4gICAgICAgICAgICAgICAgcmFuZ2VFbmQgPSByYW5nZVN0YXJ0ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIDI7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHJhbmdlU3RhcnQgPSBNYXRoLm1heCgwLCBfLmN1cnJlbnRTbGlkZSAtIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMiArIDEpKTtcbiAgICAgICAgICAgICAgICByYW5nZUVuZCA9IDIgKyAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIgKyAxKSArIF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmFuZ2VTdGFydCA9IF8ub3B0aW9ucy5pbmZpbml0ZSA/IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyBfLmN1cnJlbnRTbGlkZSA6IF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgcmFuZ2VFbmQgPSBNYXRoLmNlaWwocmFuZ2VTdGFydCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHJhbmdlU3RhcnQgPiAwKSByYW5nZVN0YXJ0LS07XG4gICAgICAgICAgICAgICAgaWYgKHJhbmdlRW5kIDw9IF8uc2xpZGVDb3VudCkgcmFuZ2VFbmQrKztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGxvYWRSYW5nZSA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stc2xpZGUnKS5zbGljZShyYW5nZVN0YXJ0LCByYW5nZUVuZCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ2FudGljaXBhdGVkJykge1xuICAgICAgICAgICAgdmFyIHByZXZTbGlkZSA9IHJhbmdlU3RhcnQgLSAxLFxuICAgICAgICAgICAgICAgIG5leHRTbGlkZSA9IHJhbmdlRW5kLFxuICAgICAgICAgICAgICAgICRzbGlkZXMgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpZiAocHJldlNsaWRlIDwgMCkgcHJldlNsaWRlID0gXy5zbGlkZUNvdW50IC0gMTtcbiAgICAgICAgICAgICAgICBsb2FkUmFuZ2UgPSBsb2FkUmFuZ2UuYWRkKCRzbGlkZXMuZXEocHJldlNsaWRlKSk7XG4gICAgICAgICAgICAgICAgbG9hZFJhbmdlID0gbG9hZFJhbmdlLmFkZCgkc2xpZGVzLmVxKG5leHRTbGlkZSkpO1xuICAgICAgICAgICAgICAgIHByZXZTbGlkZS0tO1xuICAgICAgICAgICAgICAgIG5leHRTbGlkZSsrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgbG9hZEltYWdlcyhsb2FkUmFuZ2UpO1xuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgY2xvbmVSYW5nZSA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stc2xpZGUnKTtcbiAgICAgICAgICAgIGxvYWRJbWFnZXMoY2xvbmVSYW5nZSk7XG4gICAgICAgIH0gZWxzZVxuICAgICAgICBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgY2xvbmVSYW5nZSA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stY2xvbmVkJykuc2xpY2UoMCwgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBsb2FkSW1hZ2VzKGNsb25lUmFuZ2UpO1xuICAgICAgICB9IGVsc2UgaWYgKF8uY3VycmVudFNsaWRlID09PSAwKSB7XG4gICAgICAgICAgICBjbG9uZVJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1jbG9uZWQnKS5zbGljZShfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICogLTEpO1xuICAgICAgICAgICAgbG9hZEltYWdlcyhjbG9uZVJhbmdlKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5sb2FkU2xpZGVyID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uc2V0UG9zaXRpb24oKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyh7XG4gICAgICAgICAgICBvcGFjaXR5OiAxXG4gICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgICAgIF8uaW5pdFVJKCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ3Byb2dyZXNzaXZlJykge1xuICAgICAgICAgICAgXy5wcm9ncmVzc2l2ZUxhenlMb2FkKCk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUubmV4dCA9IFNsaWNrLnByb3RvdHlwZS5zbGlja05leHQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ25leHQnXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5vcmllbnRhdGlvbkNoYW5nZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZSgpO1xuICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnBhdXNlID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUGF1c2UgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hdXRvUGxheUNsZWFyKCk7XG4gICAgICAgIF8ucGF1c2VkID0gdHJ1ZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucGxheSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1BsYXkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICBfLm9wdGlvbnMuYXV0b3BsYXkgPSB0cnVlO1xuICAgICAgICBfLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgICBfLmZvY3Vzc2VkID0gZmFsc2U7XG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucG9zdFNsaWRlID0gZnVuY3Rpb24oaW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYoICFfLnVuc2xpY2tlZCApIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2FmdGVyQ2hhbmdlJywgW18sIGluZGV4XSk7XG5cbiAgICAgICAgICAgIF8uYW5pbWF0aW5nID0gZmFsc2U7XG5cbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IG51bGw7XG5cbiAgICAgICAgICAgIGlmICggXy5vcHRpb25zLmF1dG9wbGF5ICkge1xuICAgICAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5pbml0QURBKCk7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25DaGFuZ2UpIHtcbiAgICAgICAgICAgICAgICAgICAgdmFyICRjdXJyZW50U2xpZGUgPSAkKF8uJHNsaWRlcy5nZXQoXy5jdXJyZW50U2xpZGUpKTtcbiAgICAgICAgICAgICAgICAgICAgJGN1cnJlbnRTbGlkZS5hdHRyKCd0YWJpbmRleCcsIDApLmZvY3VzKCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucHJldiA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1ByZXYgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ3ByZXZpb3VzJ1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucHJldmVudERlZmF1bHQgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnByb2dyZXNzaXZlTGF6eUxvYWQgPSBmdW5jdGlvbiggdHJ5Q291bnQgKSB7XG5cbiAgICAgICAgdHJ5Q291bnQgPSB0cnlDb3VudCB8fCAxO1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgICRpbWdzVG9Mb2FkID0gJCggJ2ltZ1tkYXRhLWxhenldJywgXy4kc2xpZGVyICksXG4gICAgICAgICAgICBpbWFnZSxcbiAgICAgICAgICAgIGltYWdlU291cmNlLFxuICAgICAgICAgICAgaW1hZ2VTcmNTZXQsXG4gICAgICAgICAgICBpbWFnZVNpemVzLFxuICAgICAgICAgICAgaW1hZ2VUb0xvYWQ7XG5cbiAgICAgICAgaWYgKCAkaW1nc1RvTG9hZC5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIGltYWdlID0gJGltZ3NUb0xvYWQuZmlyc3QoKTtcbiAgICAgICAgICAgIGltYWdlU291cmNlID0gaW1hZ2UuYXR0cignZGF0YS1sYXp5Jyk7XG4gICAgICAgICAgICBpbWFnZVNyY1NldCA9IGltYWdlLmF0dHIoJ2RhdGEtc3Jjc2V0Jyk7XG4gICAgICAgICAgICBpbWFnZVNpemVzICA9IGltYWdlLmF0dHIoJ2RhdGEtc2l6ZXMnKSB8fCBfLiRzbGlkZXIuYXR0cignZGF0YS1zaXplcycpO1xuICAgICAgICAgICAgaW1hZ2VUb0xvYWQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbWcnKTtcblxuICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25sb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTcmNTZXQpIHtcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzcmNzZXQnLCBpbWFnZVNyY1NldCApO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmIChpbWFnZVNpemVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzaXplcycsIGltYWdlU2l6ZXMgKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKCAnc3JjJywgaW1hZ2VTb3VyY2UgKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignZGF0YS1sYXp5IGRhdGEtc3Jjc2V0IGRhdGEtc2l6ZXMnKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcblxuICAgICAgICAgICAgICAgIGlmICggXy5vcHRpb25zLmFkYXB0aXZlSGVpZ2h0ID09PSB0cnVlICkge1xuICAgICAgICAgICAgICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2xhenlMb2FkZWQnLCBbIF8sIGltYWdlLCBpbWFnZVNvdXJjZSBdKTtcbiAgICAgICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoKTtcblxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25lcnJvciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgaWYgKCB0cnlDb3VudCA8IDMgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgICAgICAgICAqIHRyeSB0byBsb2FkIHRoZSBpbWFnZSAzIHRpbWVzLFxuICAgICAgICAgICAgICAgICAgICAgKiBsZWF2ZSBhIHNsaWdodCBkZWxheSBzbyB3ZSBkb24ndCBnZXRcbiAgICAgICAgICAgICAgICAgICAgICogc2VydmVycyBibG9ja2luZyB0aGUgcmVxdWVzdC5cbiAgICAgICAgICAgICAgICAgICAgICovXG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5wcm9ncmVzc2l2ZUxhenlMb2FkKCB0cnlDb3VudCArIDEgKTtcbiAgICAgICAgICAgICAgICAgICAgfSwgNTAwICk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0ciggJ2RhdGEtbGF6eScgKVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCAnc2xpY2stbG9hZGluZycgKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCAnc2xpY2stbGF6eWxvYWQtZXJyb3InICk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2xhenlMb2FkRXJyb3InLCBbIF8sIGltYWdlLCBpbWFnZVNvdXJjZSBdKTtcblxuICAgICAgICAgICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgaW1hZ2VUb0xvYWQuc3JjID0gaW1hZ2VTb3VyY2U7XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2FsbEltYWdlc0xvYWRlZCcsIFsgXyBdKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlZnJlc2ggPSBmdW5jdGlvbiggaW5pdGlhbGl6aW5nICkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgY3VycmVudFNsaWRlLCBsYXN0VmlzaWJsZUluZGV4O1xuXG4gICAgICAgIGxhc3RWaXNpYmxlSW5kZXggPSBfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuXG4gICAgICAgIC8vIGluIG5vbi1pbmZpbml0ZSBzbGlkZXJzLCB3ZSBkb24ndCB3YW50IHRvIGdvIHBhc3QgdGhlXG4gICAgICAgIC8vIGxhc3QgdmlzaWJsZSBpbmRleC5cbiAgICAgICAgaWYoICFfLm9wdGlvbnMuaW5maW5pdGUgJiYgKCBfLmN1cnJlbnRTbGlkZSA+IGxhc3RWaXNpYmxlSW5kZXggKSkge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBsYXN0VmlzaWJsZUluZGV4O1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gaWYgbGVzcyBzbGlkZXMgdGhhbiB0byBzaG93LCBnbyB0byBzdGFydC5cbiAgICAgICAgaWYgKCBfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gMDtcblxuICAgICAgICB9XG5cbiAgICAgICAgY3VycmVudFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG5cbiAgICAgICAgXy5kZXN0cm95KHRydWUpO1xuXG4gICAgICAgICQuZXh0ZW5kKF8sIF8uaW5pdGlhbHMsIHsgY3VycmVudFNsaWRlOiBjdXJyZW50U2xpZGUgfSk7XG5cbiAgICAgICAgXy5pbml0KCk7XG5cbiAgICAgICAgaWYoICFpbml0aWFsaXppbmcgKSB7XG5cbiAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogJ2luZGV4JyxcbiAgICAgICAgICAgICAgICAgICAgaW5kZXg6IGN1cnJlbnRTbGlkZVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0sIGZhbHNlKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlZ2lzdGVyQnJlYWtwb2ludHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGJyZWFrcG9pbnQsIGN1cnJlbnRCcmVha3BvaW50LCBsLFxuICAgICAgICAgICAgcmVzcG9uc2l2ZVNldHRpbmdzID0gXy5vcHRpb25zLnJlc3BvbnNpdmUgfHwgbnVsbDtcblxuICAgICAgICBpZiAoICQudHlwZShyZXNwb25zaXZlU2V0dGluZ3MpID09PSAnYXJyYXknICYmIHJlc3BvbnNpdmVTZXR0aW5ncy5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIF8ucmVzcG9uZFRvID0gXy5vcHRpb25zLnJlc3BvbmRUbyB8fCAnd2luZG93JztcblxuICAgICAgICAgICAgZm9yICggYnJlYWtwb2ludCBpbiByZXNwb25zaXZlU2V0dGluZ3MgKSB7XG5cbiAgICAgICAgICAgICAgICBsID0gXy5icmVha3BvaW50cy5sZW5ndGgtMTtcblxuICAgICAgICAgICAgICAgIGlmIChyZXNwb25zaXZlU2V0dGluZ3MuaGFzT3duUHJvcGVydHkoYnJlYWtwb2ludCkpIHtcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudEJyZWFrcG9pbnQgPSByZXNwb25zaXZlU2V0dGluZ3NbYnJlYWtwb2ludF0uYnJlYWtwb2ludDtcblxuICAgICAgICAgICAgICAgICAgICAvLyBsb29wIHRocm91Z2ggdGhlIGJyZWFrcG9pbnRzIGFuZCBjdXQgb3V0IGFueSBleGlzdGluZ1xuICAgICAgICAgICAgICAgICAgICAvLyBvbmVzIHdpdGggdGhlIHNhbWUgYnJlYWtwb2ludCBudW1iZXIsIHdlIGRvbid0IHdhbnQgZHVwZXMuXG4gICAgICAgICAgICAgICAgICAgIHdoaWxlKCBsID49IDAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiggXy5icmVha3BvaW50c1tsXSAmJiBfLmJyZWFrcG9pbnRzW2xdID09PSBjdXJyZW50QnJlYWtwb2ludCApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRzLnNwbGljZShsLDEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgbC0tO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50cy5wdXNoKGN1cnJlbnRCcmVha3BvaW50KTtcbiAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50U2V0dGluZ3NbY3VycmVudEJyZWFrcG9pbnRdID0gcmVzcG9uc2l2ZVNldHRpbmdzW2JyZWFrcG9pbnRdLnNldHRpbmdzO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uYnJlYWtwb2ludHMuc29ydChmdW5jdGlvbihhLCBiKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuICggXy5vcHRpb25zLm1vYmlsZUZpcnN0ICkgPyBhLWIgOiBiLWE7XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlaW5pdCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZXMgPVxuICAgICAgICAgICAgXy4kc2xpZGVUcmFja1xuICAgICAgICAgICAgICAgIC5jaGlsZHJlbihfLm9wdGlvbnMuc2xpZGUpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1zbGlkZScpO1xuXG4gICAgICAgIF8uc2xpZGVDb3VudCA9IF8uJHNsaWRlcy5sZW5ndGg7XG5cbiAgICAgICAgaWYgKF8uY3VycmVudFNsaWRlID49IF8uc2xpZGVDb3VudCAmJiBfLmN1cnJlbnRTbGlkZSAhPT0gMCkge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLmN1cnJlbnRTbGlkZSAtIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSAwO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5yZWdpc3RlckJyZWFrcG9pbnRzKCk7XG5cbiAgICAgICAgXy5zZXRQcm9wcygpO1xuICAgICAgICBfLnNldHVwSW5maW5pdGUoKTtcbiAgICAgICAgXy5idWlsZEFycm93cygpO1xuICAgICAgICBfLnVwZGF0ZUFycm93cygpO1xuICAgICAgICBfLmluaXRBcnJvd0V2ZW50cygpO1xuICAgICAgICBfLmJ1aWxkRG90cygpO1xuICAgICAgICBfLnVwZGF0ZURvdHMoKTtcbiAgICAgICAgXy5pbml0RG90RXZlbnRzKCk7XG4gICAgICAgIF8uY2xlYW5VcFNsaWRlRXZlbnRzKCk7XG4gICAgICAgIF8uaW5pdFNsaWRlRXZlbnRzKCk7XG5cbiAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUoZmFsc2UsIHRydWUpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPblNlbGVjdCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgJChfLiRzbGlkZVRyYWNrKS5jaGlsZHJlbigpLm9uKCdjbGljay5zbGljaycsIF8uc2VsZWN0SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICBfLnNldFNsaWRlQ2xhc3Nlcyh0eXBlb2YgXy5jdXJyZW50U2xpZGUgPT09ICdudW1iZXInID8gXy5jdXJyZW50U2xpZGUgOiAwKTtcblxuICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG4gICAgICAgIF8uZm9jdXNIYW5kbGVyKCk7XG5cbiAgICAgICAgXy5wYXVzZWQgPSAhXy5vcHRpb25zLmF1dG9wbGF5O1xuICAgICAgICBfLmF1dG9QbGF5KCk7XG5cbiAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ3JlSW5pdCcsIFtfXSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlc2l6ZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoJCh3aW5kb3cpLndpZHRoKCkgIT09IF8ud2luZG93V2lkdGgpIHtcbiAgICAgICAgICAgIGNsZWFyVGltZW91dChfLndpbmRvd0RlbGF5KTtcbiAgICAgICAgICAgIF8ud2luZG93RGVsYXkgPSB3aW5kb3cuc2V0VGltZW91dChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICBfLndpbmRvd1dpZHRoID0gJCh3aW5kb3cpLndpZHRoKCk7XG4gICAgICAgICAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUoKTtcbiAgICAgICAgICAgICAgICBpZiggIV8udW5zbGlja2VkICkgeyBfLnNldFBvc2l0aW9uKCk7IH1cbiAgICAgICAgICAgIH0sIDUwKTtcbiAgICAgICAgfVxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVtb3ZlU2xpZGUgPSBTbGljay5wcm90b3R5cGUuc2xpY2tSZW1vdmUgPSBmdW5jdGlvbihpbmRleCwgcmVtb3ZlQmVmb3JlLCByZW1vdmVBbGwpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKHR5cGVvZihpbmRleCkgPT09ICdib29sZWFuJykge1xuICAgICAgICAgICAgcmVtb3ZlQmVmb3JlID0gaW5kZXg7XG4gICAgICAgICAgICBpbmRleCA9IHJlbW92ZUJlZm9yZSA9PT0gdHJ1ZSA/IDAgOiBfLnNsaWRlQ291bnQgLSAxO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaW5kZXggPSByZW1vdmVCZWZvcmUgPT09IHRydWUgPyAtLWluZGV4IDogaW5kZXg7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDwgMSB8fCBpbmRleCA8IDAgfHwgaW5kZXggPiBfLnNsaWRlQ291bnQgLSAxKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgIGlmIChyZW1vdmVBbGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oKS5yZW1vdmUoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5lcShpbmRleCkucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXMgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suYXBwZW5kKF8uJHNsaWRlcyk7XG5cbiAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBfLiRzbGlkZXM7XG5cbiAgICAgICAgXy5yZWluaXQoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0Q1NTID0gZnVuY3Rpb24ocG9zaXRpb24pIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBwb3NpdGlvblByb3BzID0ge30sXG4gICAgICAgICAgICB4LCB5O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICBwb3NpdGlvbiA9IC1wb3NpdGlvbjtcbiAgICAgICAgfVxuICAgICAgICB4ID0gXy5wb3NpdGlvblByb3AgPT0gJ2xlZnQnID8gTWF0aC5jZWlsKHBvc2l0aW9uKSArICdweCcgOiAnMHB4JztcbiAgICAgICAgeSA9IF8ucG9zaXRpb25Qcm9wID09ICd0b3AnID8gTWF0aC5jZWlsKHBvc2l0aW9uKSArICdweCcgOiAnMHB4JztcblxuICAgICAgICBwb3NpdGlvblByb3BzW18ucG9zaXRpb25Qcm9wXSA9IHBvc2l0aW9uO1xuXG4gICAgICAgIGlmIChfLnRyYW5zZm9ybXNFbmFibGVkID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MocG9zaXRpb25Qcm9wcyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwb3NpdGlvblByb3BzID0ge307XG4gICAgICAgICAgICBpZiAoXy5jc3NUcmFuc2l0aW9ucyA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICBwb3NpdGlvblByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZSgnICsgeCArICcsICcgKyB5ICsgJyknO1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHBvc2l0aW9uUHJvcHMpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBwb3NpdGlvblByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZTNkKCcgKyB4ICsgJywgJyArIHkgKyAnLCAwcHgpJztcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhwb3NpdGlvblByb3BzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXREaW1lbnNpb25zID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRsaXN0LmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6ICgnMHB4ICcgKyBfLm9wdGlvbnMuY2VudGVyUGFkZGluZylcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJGxpc3QuaGVpZ2h0KF8uJHNsaWRlcy5maXJzdCgpLm91dGVySGVpZ2h0KHRydWUpICogXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRsaXN0LmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IChfLm9wdGlvbnMuY2VudGVyUGFkZGluZyArICcgMHB4JylcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8ubGlzdFdpZHRoID0gXy4kbGlzdC53aWR0aCgpO1xuICAgICAgICBfLmxpc3RIZWlnaHQgPSBfLiRsaXN0LmhlaWdodCgpO1xuXG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UgJiYgXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLnNsaWRlV2lkdGggPSBNYXRoLmNlaWwoXy5saXN0V2lkdGggLyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2sud2lkdGgoTWF0aC5jZWlsKChfLnNsaWRlV2lkdGggKiBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5sZW5ndGgpKSk7XG5cbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay53aWR0aCg1MDAwICogXy5zbGlkZUNvdW50KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uc2xpZGVXaWR0aCA9IE1hdGguY2VpbChfLmxpc3RXaWR0aCk7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmhlaWdodChNYXRoLmNlaWwoKF8uJHNsaWRlcy5maXJzdCgpLm91dGVySGVpZ2h0KHRydWUpICogXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykubGVuZ3RoKSkpO1xuICAgICAgICB9XG5cbiAgICAgICAgdmFyIG9mZnNldCA9IF8uJHNsaWRlcy5maXJzdCgpLm91dGVyV2lkdGgodHJ1ZSkgLSBfLiRzbGlkZXMuZmlyc3QoKS53aWR0aCgpO1xuICAgICAgICBpZiAoXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IGZhbHNlKSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS53aWR0aChfLnNsaWRlV2lkdGggLSBvZmZzZXQpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRGYWRlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdGFyZ2V0TGVmdDtcblxuICAgICAgICBfLiRzbGlkZXMuZWFjaChmdW5jdGlvbihpbmRleCwgZWxlbWVudCkge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IChfLnNsaWRlV2lkdGggKiBpbmRleCkgKiAtMTtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgJChlbGVtZW50KS5jc3Moe1xuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogJ3JlbGF0aXZlJyxcbiAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IHRhcmdldExlZnQsXG4gICAgICAgICAgICAgICAgICAgIHRvcDogMCxcbiAgICAgICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMixcbiAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogMFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkKGVsZW1lbnQpLmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiAncmVsYXRpdmUnLFxuICAgICAgICAgICAgICAgICAgICBsZWZ0OiB0YXJnZXRMZWZ0LFxuICAgICAgICAgICAgICAgICAgICB0b3A6IDAsXG4gICAgICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDIsXG4gICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IDBcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVxKF8uY3VycmVudFNsaWRlKS5jc3Moe1xuICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMSxcbiAgICAgICAgICAgIG9wYWNpdHk6IDFcbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldEhlaWdodCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PT0gMSAmJiBfLm9wdGlvbnMuYWRhcHRpdmVIZWlnaHQgPT09IHRydWUgJiYgXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdmFyIHRhcmdldEhlaWdodCA9IF8uJHNsaWRlcy5lcShfLmN1cnJlbnRTbGlkZSkub3V0ZXJIZWlnaHQodHJ1ZSk7XG4gICAgICAgICAgICBfLiRsaXN0LmNzcygnaGVpZ2h0JywgdGFyZ2V0SGVpZ2h0KTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRPcHRpb24gPVxuICAgIFNsaWNrLnByb3RvdHlwZS5zbGlja1NldE9wdGlvbiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIC8qKlxuICAgICAgICAgKiBhY2NlcHRzIGFyZ3VtZW50cyBpbiBmb3JtYXQgb2Y6XG4gICAgICAgICAqXG4gICAgICAgICAqICAtIGZvciBjaGFuZ2luZyBhIHNpbmdsZSBvcHRpb24ncyB2YWx1ZTpcbiAgICAgICAgICogICAgIC5zbGljayhcInNldE9wdGlvblwiLCBvcHRpb24sIHZhbHVlLCByZWZyZXNoIClcbiAgICAgICAgICpcbiAgICAgICAgICogIC0gZm9yIGNoYW5naW5nIGEgc2V0IG9mIHJlc3BvbnNpdmUgb3B0aW9uczpcbiAgICAgICAgICogICAgIC5zbGljayhcInNldE9wdGlvblwiLCAncmVzcG9uc2l2ZScsIFt7fSwgLi4uXSwgcmVmcmVzaCApXG4gICAgICAgICAqXG4gICAgICAgICAqICAtIGZvciB1cGRhdGluZyBtdWx0aXBsZSB2YWx1ZXMgYXQgb25jZSAobm90IHJlc3BvbnNpdmUpXG4gICAgICAgICAqICAgICAuc2xpY2soXCJzZXRPcHRpb25cIiwgeyAnb3B0aW9uJzogdmFsdWUsIC4uLiB9LCByZWZyZXNoIClcbiAgICAgICAgICovXG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBsLCBpdGVtLCBvcHRpb24sIHZhbHVlLCByZWZyZXNoID0gZmFsc2UsIHR5cGU7XG5cbiAgICAgICAgaWYoICQudHlwZSggYXJndW1lbnRzWzBdICkgPT09ICdvYmplY3QnICkge1xuXG4gICAgICAgICAgICBvcHRpb24gPSAgYXJndW1lbnRzWzBdO1xuICAgICAgICAgICAgcmVmcmVzaCA9IGFyZ3VtZW50c1sxXTtcbiAgICAgICAgICAgIHR5cGUgPSAnbXVsdGlwbGUnO1xuXG4gICAgICAgIH0gZWxzZSBpZiAoICQudHlwZSggYXJndW1lbnRzWzBdICkgPT09ICdzdHJpbmcnICkge1xuXG4gICAgICAgICAgICBvcHRpb24gPSAgYXJndW1lbnRzWzBdO1xuICAgICAgICAgICAgdmFsdWUgPSBhcmd1bWVudHNbMV07XG4gICAgICAgICAgICByZWZyZXNoID0gYXJndW1lbnRzWzJdO1xuXG4gICAgICAgICAgICBpZiAoIGFyZ3VtZW50c1swXSA9PT0gJ3Jlc3BvbnNpdmUnICYmICQudHlwZSggYXJndW1lbnRzWzFdICkgPT09ICdhcnJheScgKSB7XG5cbiAgICAgICAgICAgICAgICB0eXBlID0gJ3Jlc3BvbnNpdmUnO1xuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKCB0eXBlb2YgYXJndW1lbnRzWzFdICE9PSAndW5kZWZpbmVkJyApIHtcblxuICAgICAgICAgICAgICAgIHR5cGUgPSAnc2luZ2xlJztcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIHR5cGUgPT09ICdzaW5nbGUnICkge1xuXG4gICAgICAgICAgICBfLm9wdGlvbnNbb3B0aW9uXSA9IHZhbHVlO1xuXG5cbiAgICAgICAgfSBlbHNlIGlmICggdHlwZSA9PT0gJ211bHRpcGxlJyApIHtcblxuICAgICAgICAgICAgJC5lYWNoKCBvcHRpb24gLCBmdW5jdGlvbiggb3B0LCB2YWwgKSB7XG5cbiAgICAgICAgICAgICAgICBfLm9wdGlvbnNbb3B0XSA9IHZhbDtcblxuICAgICAgICAgICAgfSk7XG5cblxuICAgICAgICB9IGVsc2UgaWYgKCB0eXBlID09PSAncmVzcG9uc2l2ZScgKSB7XG5cbiAgICAgICAgICAgIGZvciAoIGl0ZW0gaW4gdmFsdWUgKSB7XG5cbiAgICAgICAgICAgICAgICBpZiggJC50eXBlKCBfLm9wdGlvbnMucmVzcG9uc2l2ZSApICE9PSAnYXJyYXknICkge1xuXG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlID0gWyB2YWx1ZVtpdGVtXSBdO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBsID0gXy5vcHRpb25zLnJlc3BvbnNpdmUubGVuZ3RoLTE7XG5cbiAgICAgICAgICAgICAgICAgICAgLy8gbG9vcCB0aHJvdWdoIHRoZSByZXNwb25zaXZlIG9iamVjdCBhbmQgc3BsaWNlIG91dCBkdXBsaWNhdGVzLlxuICAgICAgICAgICAgICAgICAgICB3aGlsZSggbCA+PSAwICkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiggXy5vcHRpb25zLnJlc3BvbnNpdmVbbF0uYnJlYWtwb2ludCA9PT0gdmFsdWVbaXRlbV0uYnJlYWtwb2ludCApIHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlLnNwbGljZShsLDEpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGwtLTtcblxuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUucHVzaCggdmFsdWVbaXRlbV0gKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIHJlZnJlc2ggKSB7XG5cbiAgICAgICAgICAgIF8udW5sb2FkKCk7XG4gICAgICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0UG9zaXRpb24gPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5zZXREaW1lbnNpb25zKCk7XG5cbiAgICAgICAgXy5zZXRIZWlnaHQoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLnNldENTUyhfLmdldExlZnQoXy5jdXJyZW50U2xpZGUpKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uc2V0RmFkZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ3NldFBvc2l0aW9uJywgW19dKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0UHJvcHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBib2R5U3R5bGUgPSBkb2N1bWVudC5ib2R5LnN0eWxlO1xuXG4gICAgICAgIF8ucG9zaXRpb25Qcm9wID0gXy5vcHRpb25zLnZlcnRpY2FsID09PSB0cnVlID8gJ3RvcCcgOiAnbGVmdCc7XG5cbiAgICAgICAgaWYgKF8ucG9zaXRpb25Qcm9wID09PSAndG9wJykge1xuICAgICAgICAgICAgXy4kc2xpZGVyLmFkZENsYXNzKCdzbGljay12ZXJ0aWNhbCcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay12ZXJ0aWNhbCcpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5XZWJraXRUcmFuc2l0aW9uICE9PSB1bmRlZmluZWQgfHxcbiAgICAgICAgICAgIGJvZHlTdHlsZS5Nb3pUcmFuc2l0aW9uICE9PSB1bmRlZmluZWQgfHxcbiAgICAgICAgICAgIGJvZHlTdHlsZS5tc1RyYW5zaXRpb24gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy51c2VDU1MgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmNzc1RyYW5zaXRpb25zID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmZhZGUgKSB7XG4gICAgICAgICAgICBpZiAoIHR5cGVvZiBfLm9wdGlvbnMuekluZGV4ID09PSAnbnVtYmVyJyApIHtcbiAgICAgICAgICAgICAgICBpZiggXy5vcHRpb25zLnpJbmRleCA8IDMgKSB7XG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy56SW5kZXggPSAzO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgXy5vcHRpb25zLnpJbmRleCA9IF8uZGVmYXVsdHMuekluZGV4O1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5PVHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnT1RyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLW8tdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnT1RyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5wZXJzcGVjdGl2ZVByb3BlcnR5ID09PSB1bmRlZmluZWQgJiYgYm9keVN0eWxlLndlYmtpdFBlcnNwZWN0aXZlID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLk1velRyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ01velRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLW1vei10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICdNb3pUcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUucGVyc3BlY3RpdmVQcm9wZXJ0eSA9PT0gdW5kZWZpbmVkICYmIGJvZHlTdHlsZS5Nb3pQZXJzcGVjdGl2ZSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS53ZWJraXRUcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICd3ZWJraXRUcmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJy13ZWJraXQtdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnd2Via2l0VHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLnBlcnNwZWN0aXZlUHJvcGVydHkgPT09IHVuZGVmaW5lZCAmJiBib2R5U3R5bGUud2Via2l0UGVyc3BlY3RpdmUgPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUubXNUcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICdtc1RyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLW1zLXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ21zVHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLm1zVHJhbnNmb3JtID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLnRyYW5zZm9ybSAhPT0gdW5kZWZpbmVkICYmIF8uYW5pbVR5cGUgIT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ3RyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAndHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAndHJhbnNpdGlvbic7XG4gICAgICAgIH1cbiAgICAgICAgXy50cmFuc2Zvcm1zRW5hYmxlZCA9IF8ub3B0aW9ucy51c2VUcmFuc2Zvcm0gJiYgKF8uYW5pbVR5cGUgIT09IG51bGwgJiYgXy5hbmltVHlwZSAhPT0gZmFsc2UpO1xuICAgIH07XG5cblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRTbGlkZUNsYXNzZXMgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGNlbnRlck9mZnNldCwgYWxsU2xpZGVzLCBpbmRleE9mZnNldCwgcmVtYWluZGVyO1xuXG4gICAgICAgIGFsbFNsaWRlcyA9IF8uJHNsaWRlclxuICAgICAgICAgICAgLmZpbmQoJy5zbGljay1zbGlkZScpXG4gICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWFjdGl2ZSBzbGljay1jZW50ZXIgc2xpY2stY3VycmVudCcpXG4gICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAndHJ1ZScpO1xuXG4gICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgLmVxKGluZGV4KVxuICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jdXJyZW50Jyk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG5cbiAgICAgICAgICAgIHZhciBldmVuQ29lZiA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgJSAyID09PSAwID8gMSA6IDA7XG5cbiAgICAgICAgICAgIGNlbnRlck9mZnNldCA9IE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoaW5kZXggPj0gY2VudGVyT2Zmc2V0ICYmIGluZGV4IDw9IChfLnNsaWRlQ291bnQgLSAxKSAtIGNlbnRlck9mZnNldCkge1xuICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleCAtIGNlbnRlck9mZnNldCArIGV2ZW5Db2VmLCBpbmRleCArIGNlbnRlck9mZnNldCArIDEpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW5kZXhPZmZzZXQgPSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgaW5kZXg7XG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4T2Zmc2V0IC0gY2VudGVyT2Zmc2V0ICsgMSArIGV2ZW5Db2VmLCBpbmRleE9mZnNldCArIGNlbnRlck9mZnNldCArIDIpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChpbmRleCA9PT0gMCkge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLmVxKGFsbFNsaWRlcy5sZW5ndGggLSAxIC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stY2VudGVyJyk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKGluZGV4ID09PSBfLnNsaWRlQ291bnQgLSAxKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuZXEoXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stY2VudGVyJyk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAgICAgLmVxKGluZGV4KVxuICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stY2VudGVyJyk7XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgaWYgKGluZGV4ID49IDAgJiYgaW5kZXggPD0gKF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4LCBpbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoYWxsU2xpZGVzLmxlbmd0aCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIHJlbWFpbmRlciA9IF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICAgICAgaW5kZXhPZmZzZXQgPSBfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUgPyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgaW5kZXggOiBpbmRleDtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAmJiAoXy5zbGlkZUNvdW50IC0gaW5kZXgpIDwgXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4T2Zmc2V0IC0gKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSByZW1haW5kZXIpLCBpbmRleE9mZnNldCArIHJlbWFpbmRlcilcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleE9mZnNldCwgaW5kZXhPZmZzZXQgKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ29uZGVtYW5kJyB8fCBfLm9wdGlvbnMubGF6eUxvYWQgPT09ICdhbnRpY2lwYXRlZCcpIHtcbiAgICAgICAgICAgIF8ubGF6eUxvYWQoKTtcbiAgICAgICAgfVxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0dXBJbmZpbml0ZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGksIHNsaWRlSW5kZXgsIGluZmluaXRlQ291bnQ7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLm9wdGlvbnMuY2VudGVyTW9kZSA9IGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcblxuICAgICAgICAgICAgc2xpZGVJbmRleCA9IG51bGw7XG5cbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgaW5maW5pdGVDb3VudCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyAxO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGluZmluaXRlQ291bnQgPSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGZvciAoaSA9IF8uc2xpZGVDb3VudDsgaSA+IChfLnNsaWRlQ291bnQgLVxuICAgICAgICAgICAgICAgICAgICAgICAgaW5maW5pdGVDb3VudCk7IGkgLT0gMSkge1xuICAgICAgICAgICAgICAgICAgICBzbGlkZUluZGV4ID0gaSAtIDE7XG4gICAgICAgICAgICAgICAgICAgICQoXy4kc2xpZGVzW3NsaWRlSW5kZXhdKS5jbG9uZSh0cnVlKS5hdHRyKCdpZCcsICcnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBzbGlkZUluZGV4IC0gXy5zbGlkZUNvdW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnByZXBlbmRUbyhfLiRzbGlkZVRyYWNrKS5hZGRDbGFzcygnc2xpY2stY2xvbmVkJyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGZvciAoaSA9IDA7IGkgPCBpbmZpbml0ZUNvdW50ICArIF8uc2xpZGVDb3VudDsgaSArPSAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHNsaWRlSW5kZXggPSBpO1xuICAgICAgICAgICAgICAgICAgICAkKF8uJHNsaWRlc1tzbGlkZUluZGV4XSkuY2xvbmUodHJ1ZSkuYXR0cignaWQnLCAnJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdkYXRhLXNsaWNrLWluZGV4Jywgc2xpZGVJbmRleCArIF8uc2xpZGVDb3VudClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKS5hZGRDbGFzcygnc2xpY2stY2xvbmVkJyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWNsb25lZCcpLmZpbmQoJ1tpZF0nKS5lYWNoKGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoJ2lkJywgJycpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbnRlcnJ1cHQgPSBmdW5jdGlvbiggdG9nZ2xlICkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiggIXRvZ2dsZSApIHtcbiAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcbiAgICAgICAgfVxuICAgICAgICBfLmludGVycnVwdGVkID0gdG9nZ2xlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZWxlY3RIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgdmFyIHRhcmdldEVsZW1lbnQgPVxuICAgICAgICAgICAgJChldmVudC50YXJnZXQpLmlzKCcuc2xpY2stc2xpZGUnKSA/XG4gICAgICAgICAgICAgICAgJChldmVudC50YXJnZXQpIDpcbiAgICAgICAgICAgICAgICAkKGV2ZW50LnRhcmdldCkucGFyZW50cygnLnNsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgdmFyIGluZGV4ID0gcGFyc2VJbnQodGFyZ2V0RWxlbWVudC5hdHRyKCdkYXRhLXNsaWNrLWluZGV4JykpO1xuXG4gICAgICAgIGlmICghaW5kZXgpIGluZGV4ID0gMDtcblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoaW5kZXgsIGZhbHNlLCB0cnVlKTtcbiAgICAgICAgICAgIHJldHVybjtcblxuICAgICAgICB9XG5cbiAgICAgICAgXy5zbGlkZUhhbmRsZXIoaW5kZXgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zbGlkZUhhbmRsZXIgPSBmdW5jdGlvbihpbmRleCwgc3luYywgZG9udEFuaW1hdGUpIHtcblxuICAgICAgICB2YXIgdGFyZ2V0U2xpZGUsIGFuaW1TbGlkZSwgb2xkU2xpZGUsIHNsaWRlTGVmdCwgdGFyZ2V0TGVmdCA9IG51bGwsXG4gICAgICAgICAgICBfID0gdGhpcywgbmF2VGFyZ2V0O1xuXG4gICAgICAgIHN5bmMgPSBzeW5jIHx8IGZhbHNlO1xuXG4gICAgICAgIGlmIChfLmFuaW1hdGluZyA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMud2FpdEZvckFuaW1hdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSAmJiBfLmN1cnJlbnRTbGlkZSA9PT0gaW5kZXgpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzeW5jID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5hc05hdkZvcihpbmRleCk7XG4gICAgICAgIH1cblxuICAgICAgICB0YXJnZXRTbGlkZSA9IGluZGV4O1xuICAgICAgICB0YXJnZXRMZWZ0ID0gXy5nZXRMZWZ0KHRhcmdldFNsaWRlKTtcbiAgICAgICAgc2xpZGVMZWZ0ID0gXy5nZXRMZWZ0KF8uY3VycmVudFNsaWRlKTtcblxuICAgICAgICBfLmN1cnJlbnRMZWZ0ID0gXy5zd2lwZUxlZnQgPT09IG51bGwgPyBzbGlkZUxlZnQgOiBfLnN3aXBlTGVmdDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gZmFsc2UgJiYgKGluZGV4IDwgMCB8fCBpbmRleCA+IF8uZ2V0RG90Q291bnQoKSAqIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYW5pbWF0ZVNsaWRlKHNsaWRlTGVmdCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSAmJiAoaW5kZXggPCAwIHx8IGluZGV4ID4gKF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkpKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLmFuaW1hdGVTbGlkZShzbGlkZUxlZnQsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG4gICAgICAgICAgICBjbGVhckludGVydmFsKF8uYXV0b1BsYXlUaW1lcik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGFyZ2V0U2xpZGUgPCAwKSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gXy5zbGlkZUNvdW50IC0gKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGFuaW1TbGlkZSA9IF8uc2xpZGVDb3VudCArIHRhcmdldFNsaWRlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHRhcmdldFNsaWRlID49IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCkge1xuICAgICAgICAgICAgICAgIGFuaW1TbGlkZSA9IDA7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGFuaW1TbGlkZSA9IHRhcmdldFNsaWRlIC0gXy5zbGlkZUNvdW50O1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYW5pbVNsaWRlID0gdGFyZ2V0U2xpZGU7XG4gICAgICAgIH1cblxuICAgICAgICBfLmFuaW1hdGluZyA9IHRydWU7XG5cbiAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2JlZm9yZUNoYW5nZScsIFtfLCBfLmN1cnJlbnRTbGlkZSwgYW5pbVNsaWRlXSk7XG5cbiAgICAgICAgb2xkU2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBhbmltU2xpZGU7XG5cbiAgICAgICAgXy5zZXRTbGlkZUNsYXNzZXMoXy5jdXJyZW50U2xpZGUpO1xuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmFzTmF2Rm9yICkge1xuXG4gICAgICAgICAgICBuYXZUYXJnZXQgPSBfLmdldE5hdlRhcmdldCgpO1xuICAgICAgICAgICAgbmF2VGFyZ2V0ID0gbmF2VGFyZ2V0LnNsaWNrKCdnZXRTbGljaycpO1xuXG4gICAgICAgICAgICBpZiAoIG5hdlRhcmdldC5zbGlkZUNvdW50IDw9IG5hdlRhcmdldC5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcbiAgICAgICAgICAgICAgICBuYXZUYXJnZXQuc2V0U2xpZGVDbGFzc2VzKF8uY3VycmVudFNsaWRlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgXy51cGRhdGVEb3RzKCk7XG4gICAgICAgIF8udXBkYXRlQXJyb3dzKCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUpIHtcblxuICAgICAgICAgICAgICAgIF8uZmFkZVNsaWRlT3V0KG9sZFNsaWRlKTtcblxuICAgICAgICAgICAgICAgIF8uZmFkZVNsaWRlKGFuaW1TbGlkZSwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKGFuaW1TbGlkZSk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIF8uYW5pbWF0ZUhlaWdodCgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uYW5pbWF0ZVNsaWRlKHRhcmdldExlZnQsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKGFuaW1TbGlkZSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8ucG9zdFNsaWRlKGFuaW1TbGlkZSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3RhcnRMb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93LmhpZGUoKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5oaWRlKCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJGRvdHMuaGlkZSgpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVEaXJlY3Rpb24gPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgeERpc3QsIHlEaXN0LCByLCBzd2lwZUFuZ2xlLCBfID0gdGhpcztcblxuICAgICAgICB4RGlzdCA9IF8udG91Y2hPYmplY3Quc3RhcnRYIC0gXy50b3VjaE9iamVjdC5jdXJYO1xuICAgICAgICB5RGlzdCA9IF8udG91Y2hPYmplY3Quc3RhcnRZIC0gXy50b3VjaE9iamVjdC5jdXJZO1xuICAgICAgICByID0gTWF0aC5hdGFuMih5RGlzdCwgeERpc3QpO1xuXG4gICAgICAgIHN3aXBlQW5nbGUgPSBNYXRoLnJvdW5kKHIgKiAxODAgLyBNYXRoLlBJKTtcbiAgICAgICAgaWYgKHN3aXBlQW5nbGUgPCAwKSB7XG4gICAgICAgICAgICBzd2lwZUFuZ2xlID0gMzYwIC0gTWF0aC5hYnMoc3dpcGVBbmdsZSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPD0gNDUpICYmIChzd2lwZUFuZ2xlID49IDApKSB7XG4gICAgICAgICAgICByZXR1cm4gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gJ2xlZnQnIDogJ3JpZ2h0Jyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKChzd2lwZUFuZ2xlIDw9IDM2MCkgJiYgKHN3aXBlQW5nbGUgPj0gMzE1KSkge1xuICAgICAgICAgICAgcmV0dXJuIChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/ICdsZWZ0JyA6ICdyaWdodCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmICgoc3dpcGVBbmdsZSA+PSAxMzUpICYmIChzd2lwZUFuZ2xlIDw9IDIyNSkpIHtcbiAgICAgICAgICAgIHJldHVybiAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAncmlnaHQnIDogJ2xlZnQnKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKChzd2lwZUFuZ2xlID49IDM1KSAmJiAoc3dpcGVBbmdsZSA8PSAxMzUpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuICdkb3duJztcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuICd1cCc7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gJ3ZlcnRpY2FsJztcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVFbmQgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHNsaWRlQ291bnQsXG4gICAgICAgICAgICBkaXJlY3Rpb247XG5cbiAgICAgICAgXy5kcmFnZ2luZyA9IGZhbHNlO1xuICAgICAgICBfLnN3aXBpbmcgPSBmYWxzZTtcblxuICAgICAgICBpZiAoXy5zY3JvbGxpbmcpIHtcbiAgICAgICAgICAgIF8uc2Nyb2xsaW5nID0gZmFsc2U7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG4gICAgICAgIF8uc2hvdWxkQ2xpY2sgPSAoIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPiAxMCApID8gZmFsc2UgOiB0cnVlO1xuXG4gICAgICAgIGlmICggXy50b3VjaE9iamVjdC5jdXJYID09PSB1bmRlZmluZWQgKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8udG91Y2hPYmplY3QuZWRnZUhpdCA9PT0gdHJ1ZSApIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdlZGdlJywgW18sIF8uc3dpcGVEaXJlY3Rpb24oKSBdKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA+PSBfLnRvdWNoT2JqZWN0Lm1pblN3aXBlICkge1xuXG4gICAgICAgICAgICBkaXJlY3Rpb24gPSBfLnN3aXBlRGlyZWN0aW9uKCk7XG5cbiAgICAgICAgICAgIHN3aXRjaCAoIGRpcmVjdGlvbiApIHtcblxuICAgICAgICAgICAgICAgIGNhc2UgJ2xlZnQnOlxuICAgICAgICAgICAgICAgIGNhc2UgJ2Rvd24nOlxuXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlQ291bnQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jaGVja05hdmlnYWJsZSggXy5jdXJyZW50U2xpZGUgKyBfLmdldFNsaWRlQ291bnQoKSApIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSArIF8uZ2V0U2xpZGVDb3VudCgpO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uY3VycmVudERpcmVjdGlvbiA9IDA7XG5cbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgICAgICBjYXNlICdyaWdodCc6XG4gICAgICAgICAgICAgICAgY2FzZSAndXAnOlxuXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlQ291bnQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jaGVja05hdmlnYWJsZSggXy5jdXJyZW50U2xpZGUgLSBfLmdldFNsaWRlQ291bnQoKSApIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSAtIF8uZ2V0U2xpZGVDb3VudCgpO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uY3VycmVudERpcmVjdGlvbiA9IDE7XG5cbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgICAgICBkZWZhdWx0OlxuXG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYoIGRpcmVjdGlvbiAhPSAndmVydGljYWwnICkge1xuXG4gICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoIHNsaWRlQ291bnQgKTtcbiAgICAgICAgICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ3N3aXBlJywgW18sIGRpcmVjdGlvbiBdKTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIGlmICggXy50b3VjaE9iamVjdC5zdGFydFggIT09IF8udG91Y2hPYmplY3QuY3VyWCApIHtcblxuICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKCBfLmN1cnJlbnRTbGlkZSApO1xuICAgICAgICAgICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKChfLm9wdGlvbnMuc3dpcGUgPT09IGZhbHNlKSB8fCAoJ29udG91Y2hlbmQnIGluIGRvY3VtZW50ICYmIF8ub3B0aW9ucy5zd2lwZSA9PT0gZmFsc2UpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmRyYWdnYWJsZSA9PT0gZmFsc2UgJiYgZXZlbnQudHlwZS5pbmRleE9mKCdtb3VzZScpICE9PSAtMSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5maW5nZXJDb3VudCA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQgJiYgZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzICE9PSB1bmRlZmluZWQgP1xuICAgICAgICAgICAgZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzLmxlbmd0aCA6IDE7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5taW5Td2lwZSA9IF8ubGlzdFdpZHRoIC8gXy5vcHRpb25zXG4gICAgICAgICAgICAudG91Y2hUaHJlc2hvbGQ7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8udG91Y2hPYmplY3QubWluU3dpcGUgPSBfLmxpc3RIZWlnaHQgLyBfLm9wdGlvbnNcbiAgICAgICAgICAgICAgICAudG91Y2hUaHJlc2hvbGQ7XG4gICAgICAgIH1cblxuICAgICAgICBzd2l0Y2ggKGV2ZW50LmRhdGEuYWN0aW9uKSB7XG5cbiAgICAgICAgICAgIGNhc2UgJ3N0YXJ0JzpcbiAgICAgICAgICAgICAgICBfLnN3aXBlU3RhcnQoZXZlbnQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlICdtb3ZlJzpcbiAgICAgICAgICAgICAgICBfLnN3aXBlTW92ZShldmVudCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ2VuZCc6XG4gICAgICAgICAgICAgICAgXy5zd2lwZUVuZChldmVudCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZU1vdmUgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGVkZ2VXYXNIaXQgPSBmYWxzZSxcbiAgICAgICAgICAgIGN1ckxlZnQsIHN3aXBlRGlyZWN0aW9uLCBzd2lwZUxlbmd0aCwgcG9zaXRpb25PZmZzZXQsIHRvdWNoZXMsIHZlcnRpY2FsU3dpcGVMZW5ndGg7XG5cbiAgICAgICAgdG91Y2hlcyA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQgIT09IHVuZGVmaW5lZCA/IGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlcyA6IG51bGw7XG5cbiAgICAgICAgaWYgKCFfLmRyYWdnaW5nIHx8IF8uc2Nyb2xsaW5nIHx8IHRvdWNoZXMgJiYgdG91Y2hlcy5sZW5ndGggIT09IDEpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGN1ckxlZnQgPSBfLmdldExlZnQoXy5jdXJyZW50U2xpZGUpO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3QuY3VyWCA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXNbMF0ucGFnZVggOiBldmVudC5jbGllbnRYO1xuICAgICAgICBfLnRvdWNoT2JqZWN0LmN1clkgPSB0b3VjaGVzICE9PSB1bmRlZmluZWQgPyB0b3VjaGVzWzBdLnBhZ2VZIDogZXZlbnQuY2xpZW50WTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID0gTWF0aC5yb3VuZChNYXRoLnNxcnQoXG4gICAgICAgICAgICBNYXRoLnBvdyhfLnRvdWNoT2JqZWN0LmN1clggLSBfLnRvdWNoT2JqZWN0LnN0YXJ0WCwgMikpKTtcblxuICAgICAgICB2ZXJ0aWNhbFN3aXBlTGVuZ3RoID0gTWF0aC5yb3VuZChNYXRoLnNxcnQoXG4gICAgICAgICAgICBNYXRoLnBvdyhfLnRvdWNoT2JqZWN0LmN1clkgLSBfLnRvdWNoT2JqZWN0LnN0YXJ0WSwgMikpKTtcblxuICAgICAgICBpZiAoIV8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgJiYgIV8uc3dpcGluZyAmJiB2ZXJ0aWNhbFN3aXBlTGVuZ3RoID4gNCkge1xuICAgICAgICAgICAgXy5zY3JvbGxpbmcgPSB0cnVlO1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPSB2ZXJ0aWNhbFN3aXBlTGVuZ3RoO1xuICAgICAgICB9XG5cbiAgICAgICAgc3dpcGVEaXJlY3Rpb24gPSBfLnN3aXBlRGlyZWN0aW9uKCk7XG5cbiAgICAgICAgaWYgKGV2ZW50Lm9yaWdpbmFsRXZlbnQgIT09IHVuZGVmaW5lZCAmJiBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID4gNCkge1xuICAgICAgICAgICAgXy5zd2lwaW5nID0gdHJ1ZTtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH1cblxuICAgICAgICBwb3NpdGlvbk9mZnNldCA9IChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/IDEgOiAtMSkgKiAoXy50b3VjaE9iamVjdC5jdXJYID4gXy50b3VjaE9iamVjdC5zdGFydFggPyAxIDogLTEpO1xuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcG9zaXRpb25PZmZzZXQgPSBfLnRvdWNoT2JqZWN0LmN1clkgPiBfLnRvdWNoT2JqZWN0LnN0YXJ0WSA/IDEgOiAtMTtcbiAgICAgICAgfVxuXG5cbiAgICAgICAgc3dpcGVMZW5ndGggPSBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3QuZWRnZUhpdCA9IGZhbHNlO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBpZiAoKF8uY3VycmVudFNsaWRlID09PSAwICYmIHN3aXBlRGlyZWN0aW9uID09PSAncmlnaHQnKSB8fCAoXy5jdXJyZW50U2xpZGUgPj0gXy5nZXREb3RDb3VudCgpICYmIHN3aXBlRGlyZWN0aW9uID09PSAnbGVmdCcpKSB7XG4gICAgICAgICAgICAgICAgc3dpcGVMZW5ndGggPSBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoICogXy5vcHRpb25zLmVkZ2VGcmljdGlvbjtcbiAgICAgICAgICAgICAgICBfLnRvdWNoT2JqZWN0LmVkZ2VIaXQgPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gY3VyTGVmdCArIHN3aXBlTGVuZ3RoICogcG9zaXRpb25PZmZzZXQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IGN1ckxlZnQgKyAoc3dpcGVMZW5ndGggKiAoXy4kbGlzdC5oZWlnaHQoKSAvIF8ubGlzdFdpZHRoKSkgKiBwb3NpdGlvbk9mZnNldDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBjdXJMZWZ0ICsgc3dpcGVMZW5ndGggKiBwb3NpdGlvbk9mZnNldDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSB8fCBfLm9wdGlvbnMudG91Y2hNb3ZlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uYW5pbWF0aW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IG51bGw7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLnNldENTUyhfLnN3aXBlTGVmdCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlU3RhcnQgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRvdWNoZXM7XG5cbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IHRydWU7XG5cbiAgICAgICAgaWYgKF8udG91Y2hPYmplY3QuZmluZ2VyQ291bnQgIT09IDEgfHwgXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChldmVudC5vcmlnaW5hbEV2ZW50ICE9PSB1bmRlZmluZWQgJiYgZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHRvdWNoZXMgPSBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXNbMF07XG4gICAgICAgIH1cblxuICAgICAgICBfLnRvdWNoT2JqZWN0LnN0YXJ0WCA9IF8udG91Y2hPYmplY3QuY3VyWCA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXMucGFnZVggOiBldmVudC5jbGllbnRYO1xuICAgICAgICBfLnRvdWNoT2JqZWN0LnN0YXJ0WSA9IF8udG91Y2hPYmplY3QuY3VyWSA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXMucGFnZVkgOiBldmVudC5jbGllbnRZO1xuXG4gICAgICAgIF8uZHJhZ2dpbmcgPSB0cnVlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51bmZpbHRlclNsaWRlcyA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1VuZmlsdGVyID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLiRzbGlkZXNDYWNoZSAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc0NhY2hlLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuXG4gICAgICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudW5sb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgICQoJy5zbGljay1jbG9uZWQnLCBfLiRzbGlkZXIpLnJlbW92ZSgpO1xuXG4gICAgICAgIGlmIChfLiRkb3RzKSB7XG4gICAgICAgICAgICBfLiRkb3RzLnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uJHByZXZBcnJvdyAmJiBfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLnByZXZBcnJvdykpIHtcbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLiRuZXh0QXJyb3cgJiYgXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5uZXh0QXJyb3cpKSB7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stc2xpZGUgc2xpY2stYWN0aXZlIHNsaWNrLXZpc2libGUgc2xpY2stY3VycmVudCcpXG4gICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAndHJ1ZScpXG4gICAgICAgICAgICAuY3NzKCd3aWR0aCcsICcnKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudW5zbGljayA9IGZ1bmN0aW9uKGZyb21CcmVha3BvaW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcigndW5zbGljaycsIFtfLCBmcm9tQnJlYWtwb2ludF0pO1xuICAgICAgICBfLmRlc3Ryb3koKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudXBkYXRlQXJyb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgY2VudGVyT2Zmc2V0O1xuXG4gICAgICAgIGNlbnRlck9mZnNldCA9IE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpO1xuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJlxuICAgICAgICAgICAgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAmJlxuICAgICAgICAgICAgIV8ub3B0aW9ucy5pbmZpbml0ZSApIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIGlmIChfLmN1cnJlbnRTbGlkZSA9PT0gMCkge1xuXG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gZmFsc2UpIHtcblxuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5hZGRDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ3RydWUnKTtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKF8uY3VycmVudFNsaWRlID49IF8uc2xpZGVDb3VudCAtIDEgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcblxuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5hZGRDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ3RydWUnKTtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51cGRhdGVEb3RzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLiRkb3RzICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIF8uJGRvdHNcbiAgICAgICAgICAgICAgICAuZmluZCgnbGknKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5lbmQoKTtcblxuICAgICAgICAgICAgXy4kZG90c1xuICAgICAgICAgICAgICAgIC5maW5kKCdsaScpXG4gICAgICAgICAgICAgICAgLmVxKE1hdGguZmxvb3IoXy5jdXJyZW50U2xpZGUgLyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpKVxuICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJyk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS52aXNpYmlsaXR5ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmF1dG9wbGF5ICkge1xuXG4gICAgICAgICAgICBpZiAoIGRvY3VtZW50W18uaGlkZGVuXSApIHtcblxuICAgICAgICAgICAgICAgIF8uaW50ZXJydXB0ZWQgPSB0cnVlO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgICQuZm4uc2xpY2sgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgb3B0ID0gYXJndW1lbnRzWzBdLFxuICAgICAgICAgICAgYXJncyA9IEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGFyZ3VtZW50cywgMSksXG4gICAgICAgICAgICBsID0gXy5sZW5ndGgsXG4gICAgICAgICAgICBpLFxuICAgICAgICAgICAgcmV0O1xuICAgICAgICBmb3IgKGkgPSAwOyBpIDwgbDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAodHlwZW9mIG9wdCA9PSAnb2JqZWN0JyB8fCB0eXBlb2Ygb3B0ID09ICd1bmRlZmluZWQnKVxuICAgICAgICAgICAgICAgIF9baV0uc2xpY2sgPSBuZXcgU2xpY2soX1tpXSwgb3B0KTtcbiAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICByZXQgPSBfW2ldLnNsaWNrW29wdF0uYXBwbHkoX1tpXS5zbGljaywgYXJncyk7XG4gICAgICAgICAgICBpZiAodHlwZW9mIHJldCAhPSAndW5kZWZpbmVkJykgcmV0dXJuIHJldDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gXztcbiAgICB9O1xuXG59KSk7XG4iLCJpbXBvcnQgJCBmcm9tIFwianF1ZXJ5XCI7XG5pbXBvcnQgXCJqcXVlcnktdWkvdWkvd2lkZ2V0cy90YWJzXCI7XG5pbXBvcnQgXCJzbGljay1jYXJvdXNlbFwiO1xuaW1wb3J0IG9iamVjdEZpdEltYWdlcyBmcm9tIFwib2JqZWN0LWZpdC1pbWFnZXNcIjtcblxuJChkb2N1bWVudCkub24oXCJjbGlja1wiLCAnYVtocmVmXj1cIiNcIl0nLCBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAkKFwiaHRtbCwgYm9keVwiKS5hbmltYXRlKFxuICAgIHtcbiAgICAgIHNjcm9sbFRvcDogJCgkLmF0dHIodGhpcywgXCJocmVmXCIpKS5vZmZzZXQoKS50b3AsXG4gICAgfSxcbiAgICA1MDBcbiAgKTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoZnVuY3Rpb24gKCkge1xuICAgIG9iamVjdEZpdEltYWdlcygpO1xuICB9KTtcblxuICAkKFwiLmhhbWJ1cmdlclwiKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJCh0aGlzKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gICAgJChcIiNtb2JpbGUtbWVudVwiKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gIH0pO1xuXG4gICQoXCIjc2VhcmNoLWljb24tbW9iaWxlXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICAkKFwiI3NlYXJjaGJhci1tb2JpbGVcIikudG9nZ2xlQ2xhc3MoXCJvcGVuXCIpO1xuICB9KTtcbiAgJChcIi5jcm9zcy1pbWdcIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoXCIubWluaS1wb3B1cFwiKS50b2dnbGVDbGFzcyhcImNsb3NlXCIpO1xuICAgIENvb2tpZXMuc2V0KCdtaW5pX2Jhbm5lcicsIFwidHJ1ZVwiKTtcbiAgfSk7XG59KTtcblxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24gKCkge1xuICAkKCcubGFuZGluZy1zbGlkZXInKS5zbGljayh7XG4gICAgZG90czogdHJ1ZSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoJy5zZWFyY2gtYnRuJykuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoJy5hd3Mtc2VhcmNoLWZvcm0nKS50b2dnbGVDbGFzcygnYWN0aXZlJyk7XG4gIH0pO1xufSk7XG4iLCJtb2R1bGUuZXhwb3J0cyA9IGpRdWVyeTsiXSwic291cmNlUm9vdCI6IiJ9