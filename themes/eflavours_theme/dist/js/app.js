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
  var years = jquery__WEBPACK_IMPORTED_MODULE_0___default()("#years select").val(); //console.table(subjects, types);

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS9rZXljb2RlLmpzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9qcXVlcnktdWkvdWkvc2FmZS1hY3RpdmUtZWxlbWVudC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3VuaXF1ZS1pZC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3ZlcnNpb24uanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXQuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXRzL3RhYnMuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL29iamVjdC1maXQtaW1hZ2VzL2Rpc3Qvb2ZpLmNvbW1vbi1qcy5qcyIsIndlYnBhY2s6Ly8vLi4vc3JjL2NvbW1vbi50cyIsIndlYnBhY2s6Ly8vLi4vc3JjL3Njcm9sbC1zdGVwLnRzIiwid2VicGFjazovLy8uLi9zcmMvc2Nyb2xsLnRzIiwid2VicGFjazovLy8uLi9zcmMvc2Nyb2xsSW50b1ZpZXcudHMiLCJ3ZWJwYWNrOi8vLy4uL3NyYy9zY3JvbGwucG9seWZpbGwudHMiLCJ3ZWJwYWNrOi8vLy4uL3NyYy9zY3JvbGxJbnRvVmlldy5wb2x5ZmlsbC50cyIsIndlYnBhY2s6Ly8vLi4vc3JjL3BvbHlmaWxsLnRzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9zbGljay1jYXJvdXNlbC9zbGljay9zbGljay5qcyIsIndlYnBhY2s6Ly8vLi9zcmMvanMvYXBwLmpzIiwid2VicGFjazovLy9leHRlcm5hbCBcImpRdWVyeVwiIl0sIm5hbWVzIjpbImZhY3RvcnkiLCJkZWZpbmUiLCIkIiwidWkiLCJrZXlDb2RlIiwiQkFDS1NQQUNFIiwiQ09NTUEiLCJERUxFVEUiLCJET1dOIiwiRU5EIiwiRU5URVIiLCJFU0NBUEUiLCJIT01FIiwiTEVGVCIsIlBBR0VfRE9XTiIsIlBBR0VfVVAiLCJQRVJJT0QiLCJSSUdIVCIsIlNQQUNFIiwiVEFCIiwiVVAiLCJzYWZlQWN0aXZlRWxlbWVudCIsImRvY3VtZW50IiwiYWN0aXZlRWxlbWVudCIsImVycm9yIiwiYm9keSIsIm5vZGVOYW1lIiwiZm4iLCJleHRlbmQiLCJ1bmlxdWVJZCIsInV1aWQiLCJlYWNoIiwiaWQiLCJyZW1vdmVVbmlxdWVJZCIsInRlc3QiLCJyZW1vdmVBdHRyIiwidmVyc2lvbiIsIndpZGdldFV1aWQiLCJ3aWRnZXRIYXNPd25Qcm9wZXJ0eSIsIkFycmF5IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJ3aWRnZXRTbGljZSIsInNsaWNlIiwiY2xlYW5EYXRhIiwib3JpZyIsImVsZW1zIiwiZXZlbnRzIiwiZWxlbSIsImkiLCJfZGF0YSIsInJlbW92ZSIsInRyaWdnZXJIYW5kbGVyIiwid2lkZ2V0IiwibmFtZSIsImJhc2UiLCJleGlzdGluZ0NvbnN0cnVjdG9yIiwiY29uc3RydWN0b3IiLCJiYXNlUHJvdG90eXBlIiwicHJveGllZFByb3RvdHlwZSIsIm5hbWVzcGFjZSIsInNwbGl0IiwiZnVsbE5hbWUiLCJXaWRnZXQiLCJpc0FycmF5IiwiYXBwbHkiLCJjb25jYXQiLCJleHByIiwicHNldWRvcyIsInRvTG93ZXJDYXNlIiwiZGF0YSIsIm9wdGlvbnMiLCJlbGVtZW50IiwiX2NyZWF0ZVdpZGdldCIsImFyZ3VtZW50cyIsImxlbmd0aCIsIl9wcm90byIsIl9jaGlsZENvbnN0cnVjdG9ycyIsInByb3AiLCJ2YWx1ZSIsIl9zdXBlciIsIl9zdXBlckFwcGx5IiwiYXJncyIsIl9fc3VwZXIiLCJfX3N1cGVyQXBwbHkiLCJyZXR1cm5WYWx1ZSIsIndpZGdldEV2ZW50UHJlZml4Iiwid2lkZ2V0TmFtZSIsIndpZGdldEZ1bGxOYW1lIiwiY2hpbGQiLCJjaGlsZFByb3RvdHlwZSIsInB1c2giLCJicmlkZ2UiLCJ0YXJnZXQiLCJpbnB1dCIsImNhbGwiLCJpbnB1dEluZGV4IiwiaW5wdXRMZW5ndGgiLCJrZXkiLCJ1bmRlZmluZWQiLCJpc1BsYWluT2JqZWN0Iiwib2JqZWN0IiwiaXNNZXRob2RDYWxsIiwibWV0aG9kVmFsdWUiLCJpbnN0YW5jZSIsImNoYXJBdCIsImpxdWVyeSIsInB1c2hTdGFjayIsImdldCIsIm9wdGlvbiIsIl9pbml0IiwiZGVmYXVsdEVsZW1lbnQiLCJjbGFzc2VzIiwiZGlzYWJsZWQiLCJjcmVhdGUiLCJldmVudE5hbWVzcGFjZSIsImJpbmRpbmdzIiwiaG92ZXJhYmxlIiwiZm9jdXNhYmxlIiwiY2xhc3Nlc0VsZW1lbnRMb29rdXAiLCJfb24iLCJldmVudCIsImRlc3Ryb3kiLCJzdHlsZSIsIm93bmVyRG9jdW1lbnQiLCJ3aW5kb3ciLCJkZWZhdWx0VmlldyIsInBhcmVudFdpbmRvdyIsIl9nZXRDcmVhdGVPcHRpb25zIiwiX2NyZWF0ZSIsIl9zZXRPcHRpb25EaXNhYmxlZCIsIl90cmlnZ2VyIiwiX2dldENyZWF0ZUV2ZW50RGF0YSIsIm5vb3AiLCJ0aGF0IiwiX2Rlc3Ryb3kiLCJfcmVtb3ZlQ2xhc3MiLCJvZmYiLCJyZW1vdmVEYXRhIiwicGFydHMiLCJjdXJPcHRpb24iLCJzaGlmdCIsInBvcCIsIl9zZXRPcHRpb25zIiwiX3NldE9wdGlvbiIsIl9zZXRPcHRpb25DbGFzc2VzIiwiY2xhc3NLZXkiLCJlbGVtZW50cyIsImN1cnJlbnRFbGVtZW50cyIsImFkZENsYXNzIiwiX2NsYXNzZXMiLCJrZXlzIiwiYWRkIiwiX3RvZ2dsZUNsYXNzIiwiZW5hYmxlIiwiZGlzYWJsZSIsImZ1bGwiLCJiaW5kUmVtb3ZlRXZlbnQiLCJfIiwiaXNUcmFja2VkIiwibWFwIiwic29tZSIsImlzIiwicHJvY2Vzc0NsYXNzU3RyaW5nIiwiY2hlY2tPcHRpb24iLCJjdXJyZW50IiwidW5pcXVlU29ydCIsIm5vdCIsIm1hdGNoIiwiZXh0cmEiLCJqb2luIiwiX3VudHJhY2tDbGFzc2VzRWxlbWVudCIsImluQXJyYXkiLCJfb2ZmIiwiX2FkZENsYXNzIiwidG9nZ2xlQ2xhc3MiLCJzdXBwcmVzc0Rpc2FibGVkQ2hlY2siLCJoYW5kbGVycyIsImRlbGVnYXRlRWxlbWVudCIsImhhbmRsZXIiLCJoYW5kbGVyUHJveHkiLCJoYXNDbGFzcyIsImd1aWQiLCJldmVudE5hbWUiLCJzZWxlY3RvciIsIm9uIiwiX2RlbGF5IiwiZGVsYXkiLCJzZXRUaW1lb3V0IiwiX2hvdmVyYWJsZSIsIm1vdXNlZW50ZXIiLCJjdXJyZW50VGFyZ2V0IiwibW91c2VsZWF2ZSIsIl9mb2N1c2FibGUiLCJmb2N1c2luIiwiZm9jdXNvdXQiLCJ0eXBlIiwiY2FsbGJhY2siLCJFdmVudCIsIm9yaWdpbmFsRXZlbnQiLCJ0cmlnZ2VyIiwiaXNEZWZhdWx0UHJldmVudGVkIiwic2hvdyIsImhpZGUiLCJtZXRob2QiLCJkZWZhdWx0RWZmZWN0IiwiZWZmZWN0IiwiaGFzT3B0aW9ucyIsImVmZmVjdE5hbWUiLCJkdXJhdGlvbiIsImlzRW1wdHlPYmplY3QiLCJjb21wbGV0ZSIsImVmZmVjdHMiLCJlYXNpbmciLCJxdWV1ZSIsIm5leHQiLCJhY3RpdmUiLCJjb2xsYXBzaWJsZSIsImhlaWdodFN0eWxlIiwiYWN0aXZhdGUiLCJiZWZvcmVBY3RpdmF0ZSIsImJlZm9yZUxvYWQiLCJsb2FkIiwiX2lzTG9jYWwiLCJyaGFzaCIsImFuY2hvciIsImFuY2hvclVybCIsImxvY2F0aW9uVXJsIiwiaHJlZiIsInJlcGxhY2UiLCJsb2NhdGlvbiIsImRlY29kZVVSSUNvbXBvbmVudCIsImhhc2giLCJydW5uaW5nIiwiX3Byb2Nlc3NUYWJzIiwiX2luaXRpYWxBY3RpdmUiLCJ0YWJzIiwiZmlsdGVyIiwibGkiLCJpbmRleCIsInNvcnQiLCJhbmNob3JzIiwiX2ZpbmRBY3RpdmUiLCJfcmVmcmVzaCIsImxvY2F0aW9uSGFzaCIsInN1YnN0cmluZyIsInRhYiIsImF0dHIiLCJlcSIsInBhbmVsIiwiX2dldFBhbmVsRm9yVGFiIiwiX3RhYktleWRvd24iLCJmb2N1c2VkVGFiIiwiY2xvc2VzdCIsInNlbGVjdGVkSW5kZXgiLCJnb2luZ0ZvcndhcmQiLCJfaGFuZGxlUGFnZU5hdiIsInByZXZlbnREZWZhdWx0IiwiY2xlYXJUaW1lb3V0IiwiYWN0aXZhdGluZyIsIl9hY3RpdmF0ZSIsIl9mb2N1c05leHRUYWIiLCJjdHJsS2V5IiwibWV0YUtleSIsIl9wYW5lbEtleWRvd24iLCJhbHRLZXkiLCJfZmluZE5leHRUYWIiLCJsYXN0VGFiSW5kZXgiLCJjb25zdHJhaW4iLCJfc2V0dXBFdmVudHMiLCJfc2V0dXBIZWlnaHRTdHlsZSIsIl9zYW5pdGl6ZVNlbGVjdG9yIiwicmVmcmVzaCIsImxpcyIsInRhYmxpc3QiLCJjaGlsZHJlbiIsImNvbnRhaW5zIiwiTWF0aCIsIm1heCIsInRhYkluZGV4IiwicGFuZWxzIiwicHJldlRhYnMiLCJwcmV2QW5jaG9ycyIsInByZXZQYW5lbHMiLCJfZ2V0TGlzdCIsImJsdXIiLCJmaW5kIiwicm9sZSIsInBhbmVsSWQiLCJhbmNob3JJZCIsIm9yaWdpbmFsQXJpYUNvbnRyb2xzIiwiX2NyZWF0ZVBhbmVsIiwiaW5zZXJ0QWZ0ZXIiLCJjdXJyZW50SXRlbSIsImNsaWNrIiwia2V5ZG93biIsIm1heEhlaWdodCIsInBhcmVudCIsImhlaWdodCIsIm91dGVySGVpZ2h0Iiwic2libGluZ3MiLCJwb3NpdGlvbiIsImNzcyIsImlubmVySGVpZ2h0IiwiX2V2ZW50SGFuZGxlciIsImNsaWNrZWRJc0FjdGl2ZSIsImNvbGxhcHNpbmciLCJ0b1Nob3ciLCJ0b0hpZGUiLCJldmVudERhdGEiLCJvbGRUYWIiLCJvbGRQYW5lbCIsIm5ld1RhYiIsIm5ld1BhbmVsIiwieGhyIiwiYWJvcnQiLCJfdG9nZ2xlIiwiX3Nob3ciLCJfaGlkZSIsIl9nZXRJbmRleCIsImVzY2FwZVNlbGVjdG9yIiwicHJldiIsIm51bSIsIm1lcmdlIiwianFYSFIiLCJzdGF0dXMiLCJzdG9wIiwiYWpheCIsIl9hamF4U2V0dGluZ3MiLCJzdGF0dXNUZXh0IiwiZG9uZSIsInJlc3BvbnNlIiwiaHRtbCIsImZhaWwiLCJ1cmwiLCJiZWZvcmVTZW5kIiwic2V0dGluZ3MiLCJhamF4U2V0dGluZ3MiLCJ1aUJhY2tDb21wYXQiLCJPRkkiLCJwcm9wUmVnZXgiLCJ0ZXN0SW1nIiwiSW1hZ2UiLCJzdXBwb3J0c09iamVjdEZpdCIsInN1cHBvcnRzT2JqZWN0UG9zaXRpb24iLCJzdXBwb3J0c09GSSIsInN1cHBvcnRzQ3VycmVudFNyYyIsImN1cnJlbnRTcmMiLCJuYXRpdmVHZXRBdHRyaWJ1dGUiLCJnZXRBdHRyaWJ1dGUiLCJuYXRpdmVTZXRBdHRyaWJ1dGUiLCJzZXRBdHRyaWJ1dGUiLCJhdXRvTW9kZUVuYWJsZWQiLCJjcmVhdGVQbGFjZWhvbGRlciIsInciLCJoIiwicG9seWZpbGxDdXJyZW50U3JjIiwiZWwiLCJzcmNzZXQiLCJwaWN0dXJlZmlsbCIsInBmIiwibnMiLCJldmFsZWQiLCJmaWxsSW1nIiwicmVzZWxlY3QiLCJjdXJTcmMiLCJzdXBwb3J0ZWQiLCJzcmMiLCJnZXRTdHlsZSIsImdldENvbXB1dGVkU3R5bGUiLCJmb250RmFtaWx5IiwicGFyc2VkIiwicHJvcHMiLCJleGVjIiwic2V0UGxhY2Vob2xkZXIiLCJpbWciLCJ3aWR0aCIsInBsYWNlaG9sZGVyIiwib25JbWFnZVJlYWR5IiwibmF0dXJhbFdpZHRoIiwiZml4T25lIiwib2ZpIiwic2tpcFRlc3QiLCJuYXR1cmFsSGVpZ2h0Iiwia2VlcFNyY1VzYWJsZSIsImVyciIsImNvbnNvbGUiLCJ3YXJuIiwiYmFja2dyb3VuZEltYWdlIiwiYmFja2dyb3VuZFBvc2l0aW9uIiwiYmFja2dyb3VuZFJlcGVhdCIsImJhY2tncm91bmRPcmlnaW4iLCJiYWNrZ3JvdW5kU2l6ZSIsImRlc2NyaXB0b3JzIiwic2V0IiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJzcyIsImhpamFja0F0dHJpYnV0ZXMiLCJnZXRPZmlJbWFnZU1heWJlIiwiSFRNTEltYWdlRWxlbWVudCIsIlN0cmluZyIsImZpeCIsImltZ3MiLCJvcHRzIiwic3RhcnRBdXRvTW9kZSIsImdldEVsZW1lbnRzQnlUYWdOYW1lIiwicXVlcnlTZWxlY3RvckFsbCIsImFkZEV2ZW50TGlzdGVuZXIiLCJlIiwidGFnTmFtZSIsIndhdGNoTVEiLCJiaW5kIiwibW9kdWxlIiwiZXhwb3J0cyIsImNoZWNrQmVoYXZpb3IiLCJiZWhhdmlvciIsImVsZW1lbnRTY3JvbGxYWSIsIngiLCJ5IiwidGhpcyIsInNjcm9sbExlZnQiLCJzY3JvbGxUb3AiLCJmYWlsZWRFeGVjdXRlIiwicmVhc29uIiwiZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUiLCJiYWNrdXBNZXRob2QiLCJwcm90byIsImZhbGxiYWNrIiwiYmFja3VwIiwiX19pc1BvbHlmaWxsIiwiaXNPYmplY3QiLCJpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkIiwiZG9jdW1lbnRFbGVtZW50IiwibWFya1BvbHlmaWxsIiwibW9kaWZ5UHJvdG90eXBlcyIsImZ1bmMiLCJIVE1MRWxlbWVudCIsIlNWR0VsZW1lbnQiLCJFbGVtZW50IiwiZm9yRWFjaCIsInNjcm9sbGluZ0VsZW1lbnQiLCJlYXNlIiwiayIsImNvcyIsIlBJIiwibm93IiwicGVyZm9ybWFuY2UiLCJEYXRlIiwic3RlcCIsImNvbnRleHQiLCJlbGFwc2VkIiwidGltZVN0YW1wIiwidGFyZ2V0WCIsInRhcmdldFkiLCJ0aW1pbmdGdW5jIiwiY3VycmVudFgiLCJzdGFydFgiLCJjdXJyZW50WSIsInN0YXJ0WSIsInJhZklkIiwicmVxdWVzdEFuaW1hdGlvbkZyYW1lIiwibm9uRmluaXRlIiwiaXNGaW5pdGUiLCJOdW1iZXIiLCJjcmVhdGVTY3JvbGwiLCJzY3JvbGxOYW1lIiwic2Nyb2xsT3B0aW9ucyIsImNvbmZpZyIsIm9iaiIsInNjcm9sbFR5cGUiLCJUeXBlRXJyb3IiLCJsZWZ0IiwidG9wIiwibm9kZSIsImlzQ29ubmVjdGVkIiwiY29tcGFyZURvY3VtZW50UG9zaXRpb24iLCJnZXRQcm90b3R5cGVPZiIsInJlbW92ZUV2ZW50TGlzdGVuZXIiLCJjYW5jZWxTY3JvbGwiLCJjYW5jZWxBbmltYXRpb25GcmFtZSIsInBhc3NpdmUiLCJvbmNlIiwic2Nyb2xsV2l0aE9wdGlvbnMiLCJzY3JvbGwiLCJzY3JvbGxUbyIsInNjcm9sbEJ5IiwiZWxlbWVudFNjcm9sbCIsImVsZW1lbnRTY3JvbGxUbyIsImVsZW1lbnRTY3JvbGxCeSIsIndpbmRvd1Njcm9sbCIsIndpbmRvd1Njcm9sbFRvIiwid2luZG93U2Nyb2xsQnkiLCJub3JtYWxpemVXcml0aW5nTW9kZSIsIndyaXRpbmdNb2RlIiwiY2FsY1BoeXNpY2FsQXhpcyIsImlzTFRSIiwiaFBvcyIsInZQb3MiLCJsYXlvdXQiLCJfYSIsImlzWFJldmVyc2VkIiwiY29tcHV0ZWRTdHlsZSIsImRpcmVjdGlvbiIsIm1hcE5lYXJlc3QiLCJhbGlnbiIsInNjcm9sbGluZ0VkZ2VTdGFydCIsInNjcm9sbGluZ0VkZ2VFbmQiLCJzY3JvbGxpbmdTaXplIiwiZWxlbWVudEVkZ2VTdGFydCIsImVsZW1lbnRFZGdlRW5kIiwiZWxlbWVudFNpemUiLCJjYW5PdmVyZmxvdyIsIm92ZXJmbG93IiwiaXNTY3JvbGxhYmxlIiwiY2xpZW50SGVpZ2h0Iiwic2Nyb2xsSGVpZ2h0IiwiY2xpZW50V2lkdGgiLCJzY3JvbGxXaWR0aCIsIm92ZXJmbG93WSIsIm92ZXJmbG93WCIsInBhcmVudEVsZW1lbnQiLCJwTm9kZSIsInBhcmVudE5vZGUiLCJwRWxlbWVudCIsIm5vZGVUeXBlIiwiaG9zdCIsImZyYW1lRWxlbWVudCIsImdldEZyYW1lRWxlbWVudCIsImNsYW1wIiwibWluIiwiY2FsY0FsaWduRWRnZSIsInN0YXJ0IiwiZW5kIiwiZ2V0RnJhbWVWaWV3cG9ydCIsImZyYW1lIiwiZnJhbWVSZWN0IiwidmlzdWFsVmlld3BvcnQiLCJfZCIsImNsaWVudExlZnQiLCJjbGllbnRUb3AiLCJjb21wdXRlU2Nyb2xsSW50b1ZpZXciLCJhY3Rpb25zIiwib3duZXJXaW5kb3ciLCJibG9jayIsImlubGluZSIsInRvUGh5c2ljYWxBbGlnbm1lbnQiLCJnZXRQcm9wZXJ0eVZhbHVlIiwiYWxpZ25IIiwiYWxpZ25WIiwiX2IiLCJlbGVtZW50UmVjdCIsInJpZ2h0IiwiYm90dG9tIiwic2Nyb2xsUHJvcGVydHkiLCJwcm9wZXJ0eSIsInNjcm9sbE1hcmdpblZhbHVlIiwiZWRnZSIsInBhcnNlSW50IiwiZ2V0RWxlbWVudFNjcm9sbFNuYXBBcmVhIiwiZ2V0Qm91bmRpbmdDbGllbnRSZWN0IiwiZFgiLCJkWSIsImZyYW1lU3R5bGUiLCJmcmFtZVRvcCIsImZyYW1lUmlnaHQiLCJmcmFtZUJvdHRvbSIsImZyYW1lTGVmdCIsImVBbGlnbkgiLCJlQWxpZ25WIiwiZGlmZlgiLCJkaWZmWSIsIm1vdmVYIiwibW92ZVkiLCJzY3JvbGxJbnRvVmlldyIsInNjcm9sbEludG9WaWV3T3B0aW9ucyIsInNjcm9sbFRvT3B0aW9ucyIsImVsZW1lbnRTY3JvbGxJbnRvVmlldyIsImNyZWF0ZVBvbHlmaWxsIiwicGF0Y2giLCJzY3JvbGxNZXRob2QiLCJlbGVtZW50U2Nyb2xsUG9seWZpbGwiLCJlbGVtZW50U2Nyb2xsVG9Qb2x5ZmlsbCIsImVsZW1lbnRTY3JvbGxCeVBvbHlmaWxsIiwibW9kaWZ5V2luZG93Iiwid2luZG93U2Nyb2xsUG9seWZpbGwiLCJ3aW5kb3dTY3JvbGxUb1BvbHlmaWxsIiwid2luZG93U2Nyb2xsQnlQb2x5ZmlsbCIsImVsZW1lbnRTY3JvbGxJbnRvVmlld0Jvb2xlYW4iLCJhbGlnblRvVG9wIiwiZWxlbWVudFNjcm9sbEludG9WaWV3UG9seWZpbGwiLCJvcmlnaW5hbEZ1bmMiLCJTbGljayIsImluc3RhbmNlVWlkIiwiZGF0YVNldHRpbmdzIiwiZGVmYXVsdHMiLCJhY2Nlc3NpYmlsaXR5IiwiYWRhcHRpdmVIZWlnaHQiLCJhcHBlbmRBcnJvd3MiLCJhcHBlbmREb3RzIiwiYXJyb3dzIiwiYXNOYXZGb3IiLCJwcmV2QXJyb3ciLCJuZXh0QXJyb3ciLCJhdXRvcGxheSIsImF1dG9wbGF5U3BlZWQiLCJjZW50ZXJNb2RlIiwiY2VudGVyUGFkZGluZyIsImNzc0Vhc2UiLCJjdXN0b21QYWdpbmciLCJzbGlkZXIiLCJ0ZXh0IiwiZG90cyIsImRvdHNDbGFzcyIsImRyYWdnYWJsZSIsImVkZ2VGcmljdGlvbiIsImZhZGUiLCJmb2N1c09uU2VsZWN0IiwiZm9jdXNPbkNoYW5nZSIsImluZmluaXRlIiwiaW5pdGlhbFNsaWRlIiwibGF6eUxvYWQiLCJtb2JpbGVGaXJzdCIsInBhdXNlT25Ib3ZlciIsInBhdXNlT25Gb2N1cyIsInBhdXNlT25Eb3RzSG92ZXIiLCJyZXNwb25kVG8iLCJyZXNwb25zaXZlIiwicm93cyIsInJ0bCIsInNsaWRlIiwic2xpZGVzUGVyUm93Iiwic2xpZGVzVG9TaG93Iiwic2xpZGVzVG9TY3JvbGwiLCJzcGVlZCIsInN3aXBlIiwic3dpcGVUb1NsaWRlIiwidG91Y2hNb3ZlIiwidG91Y2hUaHJlc2hvbGQiLCJ1c2VDU1MiLCJ1c2VUcmFuc2Zvcm0iLCJ2YXJpYWJsZVdpZHRoIiwidmVydGljYWwiLCJ2ZXJ0aWNhbFN3aXBpbmciLCJ3YWl0Rm9yQW5pbWF0ZSIsInpJbmRleCIsImluaXRpYWxzIiwiYW5pbWF0aW5nIiwiZHJhZ2dpbmciLCJhdXRvUGxheVRpbWVyIiwiY3VycmVudERpcmVjdGlvbiIsImN1cnJlbnRMZWZ0IiwiY3VycmVudFNsaWRlIiwiJGRvdHMiLCJsaXN0V2lkdGgiLCJsaXN0SGVpZ2h0IiwibG9hZEluZGV4IiwiJG5leHRBcnJvdyIsIiRwcmV2QXJyb3ciLCJzY3JvbGxpbmciLCJzbGlkZUNvdW50Iiwic2xpZGVXaWR0aCIsIiRzbGlkZVRyYWNrIiwiJHNsaWRlcyIsInNsaWRpbmciLCJzbGlkZU9mZnNldCIsInN3aXBlTGVmdCIsInN3aXBpbmciLCIkbGlzdCIsInRvdWNoT2JqZWN0IiwidHJhbnNmb3Jtc0VuYWJsZWQiLCJ1bnNsaWNrZWQiLCJhY3RpdmVCcmVha3BvaW50IiwiYW5pbVR5cGUiLCJhbmltUHJvcCIsImJyZWFrcG9pbnRzIiwiYnJlYWtwb2ludFNldHRpbmdzIiwiY3NzVHJhbnNpdGlvbnMiLCJmb2N1c3NlZCIsImludGVycnVwdGVkIiwiaGlkZGVuIiwicGF1c2VkIiwicG9zaXRpb25Qcm9wIiwicm93Q291bnQiLCJzaG91bGRDbGljayIsIiRzbGlkZXIiLCIkc2xpZGVzQ2FjaGUiLCJ0cmFuc2Zvcm1UeXBlIiwidHJhbnNpdGlvblR5cGUiLCJ2aXNpYmlsaXR5Q2hhbmdlIiwid2luZG93V2lkdGgiLCJ3aW5kb3dUaW1lciIsIm9yaWdpbmFsU2V0dGluZ3MiLCJtb3pIaWRkZW4iLCJ3ZWJraXRIaWRkZW4iLCJhdXRvUGxheSIsInByb3h5IiwiYXV0b1BsYXlDbGVhciIsImF1dG9QbGF5SXRlcmF0b3IiLCJjaGFuZ2VTbGlkZSIsImNsaWNrSGFuZGxlciIsInNlbGVjdEhhbmRsZXIiLCJzZXRQb3NpdGlvbiIsInN3aXBlSGFuZGxlciIsImRyYWdIYW5kbGVyIiwia2V5SGFuZGxlciIsImh0bWxFeHByIiwicmVnaXN0ZXJCcmVha3BvaW50cyIsImluaXQiLCJhY3RpdmF0ZUFEQSIsImFkZFNsaWRlIiwic2xpY2tBZGQiLCJtYXJrdXAiLCJhZGRCZWZvcmUiLCJ1bmxvYWQiLCJhcHBlbmRUbyIsImluc2VydEJlZm9yZSIsInByZXBlbmRUbyIsImRldGFjaCIsImFwcGVuZCIsInJlaW5pdCIsImFuaW1hdGVIZWlnaHQiLCJ0YXJnZXRIZWlnaHQiLCJhbmltYXRlIiwiYW5pbWF0ZVNsaWRlIiwidGFyZ2V0TGVmdCIsImFuaW1Qcm9wcyIsImFuaW1TdGFydCIsImNlaWwiLCJhcHBseVRyYW5zaXRpb24iLCJkaXNhYmxlVHJhbnNpdGlvbiIsImdldE5hdlRhcmdldCIsInNsaWNrIiwic2xpZGVIYW5kbGVyIiwidHJhbnNpdGlvbiIsInNldEludGVydmFsIiwiY2xlYXJJbnRlcnZhbCIsInNsaWRlVG8iLCJidWlsZEFycm93cyIsInJlbW92ZUNsYXNzIiwiYnVpbGREb3RzIiwiZG90IiwiZ2V0RG90Q291bnQiLCJmaXJzdCIsImJ1aWxkT3V0Iiwid3JhcEFsbCIsIndyYXAiLCJzZXR1cEluZmluaXRlIiwidXBkYXRlRG90cyIsInNldFNsaWRlQ2xhc3NlcyIsImJ1aWxkUm93cyIsImEiLCJiIiwiYyIsIm5ld1NsaWRlcyIsIm51bU9mU2xpZGVzIiwib3JpZ2luYWxTbGlkZXMiLCJzbGlkZXNQZXJTZWN0aW9uIiwiY3JlYXRlRG9jdW1lbnRGcmFnbWVudCIsImNyZWF0ZUVsZW1lbnQiLCJyb3ciLCJhcHBlbmRDaGlsZCIsImVtcHR5IiwiY2hlY2tSZXNwb25zaXZlIiwiaW5pdGlhbCIsImZvcmNlVXBkYXRlIiwiYnJlYWtwb2ludCIsInRhcmdldEJyZWFrcG9pbnQiLCJyZXNwb25kVG9XaWR0aCIsInRyaWdnZXJCcmVha3BvaW50Iiwic2xpZGVyV2lkdGgiLCJpbm5lcldpZHRoIiwidW5zbGljayIsImRvbnRBbmltYXRlIiwiJHRhcmdldCIsImluZGV4T2Zmc2V0IiwidW5ldmVuT2Zmc2V0IiwibWVzc2FnZSIsImNoZWNrTmF2aWdhYmxlIiwibmF2aWdhYmxlcyIsInByZXZOYXZpZ2FibGUiLCJnZXROYXZpZ2FibGVJbmRleGVzIiwibiIsImNsZWFuVXBFdmVudHMiLCJpbnRlcnJ1cHQiLCJ2aXNpYmlsaXR5IiwiY2xlYW5VcFNsaWRlRXZlbnRzIiwib3JpZW50YXRpb25DaGFuZ2UiLCJyZXNpemUiLCJjbGVhblVwUm93cyIsInN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbiIsInN0b3BQcm9wYWdhdGlvbiIsImZhZGVTbGlkZSIsInNsaWRlSW5kZXgiLCJvcGFjaXR5IiwiZmFkZVNsaWRlT3V0IiwiZmlsdGVyU2xpZGVzIiwic2xpY2tGaWx0ZXIiLCJmb2N1c0hhbmRsZXIiLCIkc2YiLCJnZXRDdXJyZW50Iiwic2xpY2tDdXJyZW50U2xpZGUiLCJicmVha1BvaW50IiwiY291bnRlciIsInBhZ2VyUXR5IiwiZ2V0TGVmdCIsInZlcnRpY2FsSGVpZ2h0IiwidmVydGljYWxPZmZzZXQiLCJ0YXJnZXRTbGlkZSIsImNvZWYiLCJmbG9vciIsIm9mZnNldExlZnQiLCJvdXRlcldpZHRoIiwiZ2V0T3B0aW9uIiwic2xpY2tHZXRPcHRpb24iLCJpbmRleGVzIiwiZ2V0U2xpY2siLCJnZXRTbGlkZUNvdW50Iiwic2xpZGVzVHJhdmVyc2VkIiwic3dpcGVkU2xpZGUiLCJjZW50ZXJPZmZzZXQiLCJhYnMiLCJnb1RvIiwic2xpY2tHb1RvIiwiY3JlYXRpb24iLCJzZXRQcm9wcyIsInN0YXJ0TG9hZCIsImxvYWRTbGlkZXIiLCJpbml0aWFsaXplRXZlbnRzIiwidXBkYXRlQXJyb3dzIiwiaW5pdEFEQSIsIm51bURvdEdyb3VwcyIsInRhYkNvbnRyb2xJbmRleGVzIiwidmFsIiwic2xpZGVDb250cm9sSW5kZXgiLCJpbmRleE9mIiwiYXJpYUJ1dHRvbkNvbnRyb2wiLCJtYXBwZWRTbGlkZUluZGV4IiwiaW5pdEFycm93RXZlbnRzIiwiaW5pdERvdEV2ZW50cyIsImluaXRTbGlkZUV2ZW50cyIsImFjdGlvbiIsImluaXRVSSIsImxvYWRSYW5nZSIsImNsb25lUmFuZ2UiLCJyYW5nZVN0YXJ0IiwicmFuZ2VFbmQiLCJsb2FkSW1hZ2VzIiwiaW1hZ2VzU2NvcGUiLCJpbWFnZSIsImltYWdlU291cmNlIiwiaW1hZ2VTcmNTZXQiLCJpbWFnZVNpemVzIiwiaW1hZ2VUb0xvYWQiLCJvbmxvYWQiLCJvbmVycm9yIiwicHJldlNsaWRlIiwibmV4dFNsaWRlIiwicHJvZ3Jlc3NpdmVMYXp5TG9hZCIsInNsaWNrTmV4dCIsInBhdXNlIiwic2xpY2tQYXVzZSIsInBsYXkiLCJzbGlja1BsYXkiLCJwb3N0U2xpZGUiLCIkY3VycmVudFNsaWRlIiwiZm9jdXMiLCJzbGlja1ByZXYiLCJ0cnlDb3VudCIsIiRpbWdzVG9Mb2FkIiwiaW5pdGlhbGl6aW5nIiwibGFzdFZpc2libGVJbmRleCIsImN1cnJlbnRCcmVha3BvaW50IiwibCIsInJlc3BvbnNpdmVTZXR0aW5ncyIsInNwbGljZSIsIndpbmRvd0RlbGF5IiwicmVtb3ZlU2xpZGUiLCJzbGlja1JlbW92ZSIsInJlbW92ZUJlZm9yZSIsInJlbW92ZUFsbCIsInNldENTUyIsInBvc2l0aW9uUHJvcHMiLCJzZXREaW1lbnNpb25zIiwicGFkZGluZyIsIm9mZnNldCIsInNldEZhZGUiLCJzZXRIZWlnaHQiLCJzZXRPcHRpb24iLCJzbGlja1NldE9wdGlvbiIsIml0ZW0iLCJvcHQiLCJib2R5U3R5bGUiLCJXZWJraXRUcmFuc2l0aW9uIiwiTW96VHJhbnNpdGlvbiIsIm1zVHJhbnNpdGlvbiIsIk9UcmFuc2Zvcm0iLCJwZXJzcGVjdGl2ZVByb3BlcnR5Iiwid2Via2l0UGVyc3BlY3RpdmUiLCJNb3pUcmFuc2Zvcm0iLCJNb3pQZXJzcGVjdGl2ZSIsIndlYmtpdFRyYW5zZm9ybSIsIm1zVHJhbnNmb3JtIiwidHJhbnNmb3JtIiwiYWxsU2xpZGVzIiwicmVtYWluZGVyIiwiZXZlbkNvZWYiLCJpbmZpbml0ZUNvdW50IiwiY2xvbmUiLCJ0b2dnbGUiLCJ0YXJnZXRFbGVtZW50IiwicGFyZW50cyIsInN5bmMiLCJhbmltU2xpZGUiLCJvbGRTbGlkZSIsInNsaWRlTGVmdCIsIm5hdlRhcmdldCIsInN3aXBlRGlyZWN0aW9uIiwieERpc3QiLCJ5RGlzdCIsInIiLCJzd2lwZUFuZ2xlIiwiY3VyWCIsImN1clkiLCJhdGFuMiIsInJvdW5kIiwic3dpcGVFbmQiLCJzd2lwZUxlbmd0aCIsImVkZ2VIaXQiLCJtaW5Td2lwZSIsImZpbmdlckNvdW50IiwidG91Y2hlcyIsInN3aXBlU3RhcnQiLCJzd2lwZU1vdmUiLCJlZGdlV2FzSGl0IiwiY3VyTGVmdCIsInBvc2l0aW9uT2Zmc2V0IiwidmVydGljYWxTd2lwZUxlbmd0aCIsInBhZ2VYIiwiY2xpZW50WCIsInBhZ2VZIiwiY2xpZW50WSIsInNxcnQiLCJwb3ciLCJ1bmZpbHRlclNsaWRlcyIsInNsaWNrVW5maWx0ZXIiLCJmcm9tQnJlYWtwb2ludCIsInJldCIsInJlYWR5Iiwib2JqZWN0Rml0SW1hZ2VzIiwiQ29va2llcyIsInF1ZXJ5U2VsZWN0b3IiLCJsb2ciLCJjaGFuZ2UiLCJicmFuZHMiLCJ0eXBlcyIsInllYXJzIiwiYWpheF9vYmpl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RUFBRUEsS0FIRTtBQUlUQyxTQUpTO0FBSUZBO0FBSkUsR0FBWDtBQU1BMTdCLCtDQUFDLENBQUNxVSxJQUFGLENBQU87QUFDTE8sT0FBRyxFQUFFK21CLFdBQVcsQ0FBQ0MsUUFEWjtBQUVMeDNCLFFBQUksRUFBRUEsSUFGRDtBQUdMOEgsUUFBSSxFQUFFLE1BSEQ7QUFJTDR2QixXQUFPLEVBQUUsVUFBVTEzQixJQUFWLEVBQWdCO0FBQ3ZCLFVBQUlBLElBQUosRUFBVTtBQUNSdUQsY0FBTSxDQUFDeUcsUUFBUCxDQUFnQkYsSUFBaEIsR0FBdUI5SixJQUF2QjtBQUNEOztBQUNDLFVBQUlBLElBQUksQ0FBQzZ2QixPQUFMLENBQWEsVUFBYixLQUE0QixDQUFoQyxFQUFtQztBQUNqQ3RzQixjQUFNLENBQUN5RyxRQUFQLENBQWdCRixJQUFoQixHQUF1QjlKLElBQXZCO0FBQ0QsT0FGRCxNQUVPO0FBQ0Q2M0IsYUFBSyxDQUFDNzNCLElBQUQsQ0FBTDtBQUNMO0FBRUo7QUFkSSxHQUFQO0FBZ0JELENBNUJELEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDaExBLHdCIiwiZmlsZSI6ImFwcC5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSAwKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIEtleWNvZGUgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IEtleWNvZGVcbi8vPj5ncm91cDogQ29yZVxuLy8+PmRlc2NyaXB0aW9uOiBQcm92aWRlIGtleWNvZGVzIGFzIGtleW5hbWVzXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20valF1ZXJ5LnVpLmtleUNvZGUvXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxucmV0dXJuICQudWkua2V5Q29kZSA9IHtcblx0QkFDS1NQQUNFOiA4LFxuXHRDT01NQTogMTg4LFxuXHRERUxFVEU6IDQ2LFxuXHRET1dOOiA0MCxcblx0RU5EOiAzNSxcblx0RU5URVI6IDEzLFxuXHRFU0NBUEU6IDI3LFxuXHRIT01FOiAzNixcblx0TEVGVDogMzcsXG5cdFBBR0VfRE9XTjogMzQsXG5cdFBBR0VfVVA6IDMzLFxuXHRQRVJJT0Q6IDE5MCxcblx0UklHSFQ6IDM5LFxuXHRTUEFDRTogMzIsXG5cdFRBQjogOSxcblx0VVA6IDM4XG59O1xuXG59ICk7XG4iLCIoIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiLCBcIi4vdmVyc2lvblwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbnJldHVybiAkLnVpLnNhZmVBY3RpdmVFbGVtZW50ID0gZnVuY3Rpb24oIGRvY3VtZW50ICkge1xuXHR2YXIgYWN0aXZlRWxlbWVudDtcblxuXHQvLyBTdXBwb3J0OiBJRSA5IG9ubHlcblx0Ly8gSUU5IHRocm93cyBhbiBcIlVuc3BlY2lmaWVkIGVycm9yXCIgYWNjZXNzaW5nIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgZnJvbSBhbiA8aWZyYW1lPlxuXHR0cnkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5hY3RpdmVFbGVtZW50O1xuXHR9IGNhdGNoICggZXJyb3IgKSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmJvZHk7XG5cdH1cblxuXHQvLyBTdXBwb3J0OiBJRSA5IC0gMTEgb25seVxuXHQvLyBJRSBtYXkgcmV0dXJuIG51bGwgaW5zdGVhZCBvZiBhbiBlbGVtZW50XG5cdC8vIEludGVyZXN0aW5nbHksIHRoaXMgb25seSBzZWVtcyB0byBvY2N1ciB3aGVuIE5PVCBpbiBhbiBpZnJhbWVcblx0aWYgKCAhYWN0aXZlRWxlbWVudCApIHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYm9keTtcblx0fVxuXG5cdC8vIFN1cHBvcnQ6IElFIDExIG9ubHlcblx0Ly8gSUUxMSByZXR1cm5zIGEgc2VlbWluZ2x5IGVtcHR5IG9iamVjdCBpbiBzb21lIGNhc2VzIHdoZW4gYWNjZXNzaW5nXG5cdC8vIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgZnJvbSBhbiA8aWZyYW1lPlxuXHRpZiAoICFhY3RpdmVFbGVtZW50Lm5vZGVOYW1lICkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5ib2R5O1xuXHR9XG5cblx0cmV0dXJuIGFjdGl2ZUVsZW1lbnQ7XG59O1xuXG59ICk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBVbmlxdWUgSUQgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IHVuaXF1ZUlkXG4vLz4+Z3JvdXA6IENvcmVcbi8vPj5kZXNjcmlwdGlvbjogRnVuY3Rpb25zIHRvIGdlbmVyYXRlIGFuZCByZW1vdmUgdW5pcXVlSWQnc1xuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL3VuaXF1ZUlkL1xuXG4oIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiLCBcIi4vdmVyc2lvblwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbnJldHVybiAkLmZuLmV4dGVuZCgge1xuXHR1bmlxdWVJZDogKCBmdW5jdGlvbigpIHtcblx0XHR2YXIgdXVpZCA9IDA7XG5cblx0XHRyZXR1cm4gZnVuY3Rpb24oKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0aWYgKCAhdGhpcy5pZCApIHtcblx0XHRcdFx0XHR0aGlzLmlkID0gXCJ1aS1pZC1cIiArICggKyt1dWlkICk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHR9O1xuXHR9ICkoKSxcblxuXHRyZW1vdmVVbmlxdWVJZDogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRpZiAoIC9edWktaWQtXFxkKyQvLnRlc3QoIHRoaXMuaWQgKSApIHtcblx0XHRcdFx0JCggdGhpcyApLnJlbW92ZUF0dHIoIFwiaWRcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0fVxufSApO1xuXG59ICk7XG4iLCIoIGZ1bmN0aW9uKCBmYWN0b3J5ICkge1xuXHRcInVzZSBzdHJpY3RcIjtcblxuXHRpZiAoIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBkZWZpbmUuYW1kICkge1xuXG5cdFx0Ly8gQU1ELiBSZWdpc3RlciBhcyBhbiBhbm9ueW1vdXMgbW9kdWxlLlxuXHRcdGRlZmluZSggWyBcImpxdWVyeVwiIF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbiQudWkgPSAkLnVpIHx8IHt9O1xuXG5yZXR1cm4gJC51aS52ZXJzaW9uID0gXCIxLjEzLjBcIjtcblxufSApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgV2lkZ2V0IDEuMTMuMFxuICogaHR0cDovL2pxdWVyeXVpLmNvbVxuICpcbiAqIENvcHlyaWdodCBqUXVlcnkgRm91bmRhdGlvbiBhbmQgb3RoZXIgY29udHJpYnV0b3JzXG4gKiBSZWxlYXNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG4gKiBodHRwOi8vanF1ZXJ5Lm9yZy9saWNlbnNlXG4gKi9cblxuLy8+PmxhYmVsOiBXaWRnZXRcbi8vPj5ncm91cDogQ29yZVxuLy8+PmRlc2NyaXB0aW9uOiBQcm92aWRlcyBhIGZhY3RvcnkgZm9yIGNyZWF0aW5nIHN0YXRlZnVsIHdpZGdldHMgd2l0aCBhIGNvbW1vbiBBUEkuXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20valF1ZXJ5LndpZGdldC9cbi8vPj5kZW1vczogaHR0cDovL2pxdWVyeXVpLmNvbS93aWRnZXQvXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxudmFyIHdpZGdldFV1aWQgPSAwO1xudmFyIHdpZGdldEhhc093blByb3BlcnR5ID0gQXJyYXkucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIHdpZGdldFNsaWNlID0gQXJyYXkucHJvdG90eXBlLnNsaWNlO1xuXG4kLmNsZWFuRGF0YSA9ICggZnVuY3Rpb24oIG9yaWcgKSB7XG5cdHJldHVybiBmdW5jdGlvbiggZWxlbXMgKSB7XG5cdFx0dmFyIGV2ZW50cywgZWxlbSwgaTtcblx0XHRmb3IgKCBpID0gMDsgKCBlbGVtID0gZWxlbXNbIGkgXSApICE9IG51bGw7IGkrKyApIHtcblxuXHRcdFx0Ly8gT25seSB0cmlnZ2VyIHJlbW92ZSB3aGVuIG5lY2Vzc2FyeSB0byBzYXZlIHRpbWVcblx0XHRcdGV2ZW50cyA9ICQuX2RhdGEoIGVsZW0sIFwiZXZlbnRzXCIgKTtcblx0XHRcdGlmICggZXZlbnRzICYmIGV2ZW50cy5yZW1vdmUgKSB7XG5cdFx0XHRcdCQoIGVsZW0gKS50cmlnZ2VySGFuZGxlciggXCJyZW1vdmVcIiApO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRvcmlnKCBlbGVtcyApO1xuXHR9O1xufSApKCAkLmNsZWFuRGF0YSApO1xuXG4kLndpZGdldCA9IGZ1bmN0aW9uKCBuYW1lLCBiYXNlLCBwcm90b3R5cGUgKSB7XG5cdHZhciBleGlzdGluZ0NvbnN0cnVjdG9yLCBjb25zdHJ1Y3RvciwgYmFzZVByb3RvdHlwZTtcblxuXHQvLyBQcm94aWVkUHJvdG90eXBlIGFsbG93cyB0aGUgcHJvdmlkZWQgcHJvdG90eXBlIHRvIHJlbWFpbiB1bm1vZGlmaWVkXG5cdC8vIHNvIHRoYXQgaXQgY2FuIGJlIHVzZWQgYXMgYSBtaXhpbiBmb3IgbXVsdGlwbGUgd2lkZ2V0cyAoIzg4NzYpXG5cdHZhciBwcm94aWVkUHJvdG90eXBlID0ge307XG5cblx0dmFyIG5hbWVzcGFjZSA9IG5hbWUuc3BsaXQoIFwiLlwiIClbIDAgXTtcblx0bmFtZSA9IG5hbWUuc3BsaXQoIFwiLlwiIClbIDEgXTtcblx0dmFyIGZ1bGxOYW1lID0gbmFtZXNwYWNlICsgXCItXCIgKyBuYW1lO1xuXG5cdGlmICggIXByb3RvdHlwZSApIHtcblx0XHRwcm90b3R5cGUgPSBiYXNlO1xuXHRcdGJhc2UgPSAkLldpZGdldDtcblx0fVxuXG5cdGlmICggQXJyYXkuaXNBcnJheSggcHJvdG90eXBlICkgKSB7XG5cdFx0cHJvdG90eXBlID0gJC5leHRlbmQuYXBwbHkoIG51bGwsIFsge30gXS5jb25jYXQoIHByb3RvdHlwZSApICk7XG5cdH1cblxuXHQvLyBDcmVhdGUgc2VsZWN0b3IgZm9yIHBsdWdpblxuXHQkLmV4cHIucHNldWRvc1sgZnVsbE5hbWUudG9Mb3dlckNhc2UoKSBdID0gZnVuY3Rpb24oIGVsZW0gKSB7XG5cdFx0cmV0dXJuICEhJC5kYXRhKCBlbGVtLCBmdWxsTmFtZSApO1xuXHR9O1xuXG5cdCRbIG5hbWVzcGFjZSBdID0gJFsgbmFtZXNwYWNlIF0gfHwge307XG5cdGV4aXN0aW5nQ29uc3RydWN0b3IgPSAkWyBuYW1lc3BhY2UgXVsgbmFtZSBdO1xuXHRjb25zdHJ1Y3RvciA9ICRbIG5hbWVzcGFjZSBdWyBuYW1lIF0gPSBmdW5jdGlvbiggb3B0aW9ucywgZWxlbWVudCApIHtcblxuXHRcdC8vIEFsbG93IGluc3RhbnRpYXRpb24gd2l0aG91dCBcIm5ld1wiIGtleXdvcmRcblx0XHRpZiAoICF0aGlzLl9jcmVhdGVXaWRnZXQgKSB7XG5cdFx0XHRyZXR1cm4gbmV3IGNvbnN0cnVjdG9yKCBvcHRpb25zLCBlbGVtZW50ICk7XG5cdFx0fVxuXG5cdFx0Ly8gQWxsb3cgaW5zdGFudGlhdGlvbiB3aXRob3V0IGluaXRpYWxpemluZyBmb3Igc2ltcGxlIGluaGVyaXRhbmNlXG5cdFx0Ly8gbXVzdCB1c2UgXCJuZXdcIiBrZXl3b3JkICh0aGUgY29kZSBhYm92ZSBhbHdheXMgcGFzc2VzIGFyZ3MpXG5cdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoICkge1xuXHRcdFx0dGhpcy5fY3JlYXRlV2lkZ2V0KCBvcHRpb25zLCBlbGVtZW50ICk7XG5cdFx0fVxuXHR9O1xuXG5cdC8vIEV4dGVuZCB3aXRoIHRoZSBleGlzdGluZyBjb25zdHJ1Y3RvciB0byBjYXJyeSBvdmVyIGFueSBzdGF0aWMgcHJvcGVydGllc1xuXHQkLmV4dGVuZCggY29uc3RydWN0b3IsIGV4aXN0aW5nQ29uc3RydWN0b3IsIHtcblx0XHR2ZXJzaW9uOiBwcm90b3R5cGUudmVyc2lvbixcblxuXHRcdC8vIENvcHkgdGhlIG9iamVjdCB1c2VkIHRvIGNyZWF0ZSB0aGUgcHJvdG90eXBlIGluIGNhc2Ugd2UgbmVlZCB0b1xuXHRcdC8vIHJlZGVmaW5lIHRoZSB3aWRnZXQgbGF0ZXJcblx0XHRfcHJvdG86ICQuZXh0ZW5kKCB7fSwgcHJvdG90eXBlICksXG5cblx0XHQvLyBUcmFjayB3aWRnZXRzIHRoYXQgaW5oZXJpdCBmcm9tIHRoaXMgd2lkZ2V0IGluIGNhc2UgdGhpcyB3aWRnZXQgaXNcblx0XHQvLyByZWRlZmluZWQgYWZ0ZXIgYSB3aWRnZXQgaW5oZXJpdHMgZnJvbSBpdFxuXHRcdF9jaGlsZENvbnN0cnVjdG9yczogW11cblx0fSApO1xuXG5cdGJhc2VQcm90b3R5cGUgPSBuZXcgYmFzZSgpO1xuXG5cdC8vIFdlIG5lZWQgdG8gbWFrZSB0aGUgb3B0aW9ucyBoYXNoIGEgcHJvcGVydHkgZGlyZWN0bHkgb24gdGhlIG5ldyBpbnN0YW5jZVxuXHQvLyBvdGhlcndpc2Ugd2UnbGwgbW9kaWZ5IHRoZSBvcHRpb25zIGhhc2ggb24gdGhlIHByb3RvdHlwZSB0aGF0IHdlJ3JlXG5cdC8vIGluaGVyaXRpbmcgZnJvbVxuXHRiYXNlUHJvdG90eXBlLm9wdGlvbnMgPSAkLndpZGdldC5leHRlbmQoIHt9LCBiYXNlUHJvdG90eXBlLm9wdGlvbnMgKTtcblx0JC5lYWNoKCBwcm90b3R5cGUsIGZ1bmN0aW9uKCBwcm9wLCB2YWx1ZSApIHtcblx0XHRpZiAoIHR5cGVvZiB2YWx1ZSAhPT0gXCJmdW5jdGlvblwiICkge1xuXHRcdFx0cHJveGllZFByb3RvdHlwZVsgcHJvcCBdID0gdmFsdWU7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdHByb3hpZWRQcm90b3R5cGVbIHByb3AgXSA9ICggZnVuY3Rpb24oKSB7XG5cdFx0XHRmdW5jdGlvbiBfc3VwZXIoKSB7XG5cdFx0XHRcdHJldHVybiBiYXNlLnByb3RvdHlwZVsgcHJvcCBdLmFwcGx5KCB0aGlzLCBhcmd1bWVudHMgKTtcblx0XHRcdH1cblxuXHRcdFx0ZnVuY3Rpb24gX3N1cGVyQXBwbHkoIGFyZ3MgKSB7XG5cdFx0XHRcdHJldHVybiBiYXNlLnByb3RvdHlwZVsgcHJvcCBdLmFwcGx5KCB0aGlzLCBhcmdzICk7XG5cdFx0XHR9XG5cblx0XHRcdHJldHVybiBmdW5jdGlvbigpIHtcblx0XHRcdFx0dmFyIF9fc3VwZXIgPSB0aGlzLl9zdXBlcjtcblx0XHRcdFx0dmFyIF9fc3VwZXJBcHBseSA9IHRoaXMuX3N1cGVyQXBwbHk7XG5cdFx0XHRcdHZhciByZXR1cm5WYWx1ZTtcblxuXHRcdFx0XHR0aGlzLl9zdXBlciA9IF9zdXBlcjtcblx0XHRcdFx0dGhpcy5fc3VwZXJBcHBseSA9IF9zdXBlckFwcGx5O1xuXG5cdFx0XHRcdHJldHVyblZhbHVlID0gdmFsdWUuYXBwbHkoIHRoaXMsIGFyZ3VtZW50cyApO1xuXG5cdFx0XHRcdHRoaXMuX3N1cGVyID0gX19zdXBlcjtcblx0XHRcdFx0dGhpcy5fc3VwZXJBcHBseSA9IF9fc3VwZXJBcHBseTtcblxuXHRcdFx0XHRyZXR1cm4gcmV0dXJuVmFsdWU7XG5cdFx0XHR9O1xuXHRcdH0gKSgpO1xuXHR9ICk7XG5cdGNvbnN0cnVjdG9yLnByb3RvdHlwZSA9ICQud2lkZ2V0LmV4dGVuZCggYmFzZVByb3RvdHlwZSwge1xuXG5cdFx0Ly8gVE9ETzogcmVtb3ZlIHN1cHBvcnQgZm9yIHdpZGdldEV2ZW50UHJlZml4XG5cdFx0Ly8gYWx3YXlzIHVzZSB0aGUgbmFtZSArIGEgY29sb24gYXMgdGhlIHByZWZpeCwgZS5nLiwgZHJhZ2dhYmxlOnN0YXJ0XG5cdFx0Ly8gZG9uJ3QgcHJlZml4IGZvciB3aWRnZXRzIHRoYXQgYXJlbid0IERPTS1iYXNlZFxuXHRcdHdpZGdldEV2ZW50UHJlZml4OiBleGlzdGluZ0NvbnN0cnVjdG9yID8gKCBiYXNlUHJvdG90eXBlLndpZGdldEV2ZW50UHJlZml4IHx8IG5hbWUgKSA6IG5hbWVcblx0fSwgcHJveGllZFByb3RvdHlwZSwge1xuXHRcdGNvbnN0cnVjdG9yOiBjb25zdHJ1Y3Rvcixcblx0XHRuYW1lc3BhY2U6IG5hbWVzcGFjZSxcblx0XHR3aWRnZXROYW1lOiBuYW1lLFxuXHRcdHdpZGdldEZ1bGxOYW1lOiBmdWxsTmFtZVxuXHR9ICk7XG5cblx0Ly8gSWYgdGhpcyB3aWRnZXQgaXMgYmVpbmcgcmVkZWZpbmVkIHRoZW4gd2UgbmVlZCB0byBmaW5kIGFsbCB3aWRnZXRzIHRoYXRcblx0Ly8gYXJlIGluaGVyaXRpbmcgZnJvbSBpdCBhbmQgcmVkZWZpbmUgYWxsIG9mIHRoZW0gc28gdGhhdCB0aGV5IGluaGVyaXQgZnJvbVxuXHQvLyB0aGUgbmV3IHZlcnNpb24gb2YgdGhpcyB3aWRnZXQuIFdlJ3JlIGVzc2VudGlhbGx5IHRyeWluZyB0byByZXBsYWNlIG9uZVxuXHQvLyBsZXZlbCBpbiB0aGUgcHJvdG90eXBlIGNoYWluLlxuXHRpZiAoIGV4aXN0aW5nQ29uc3RydWN0b3IgKSB7XG5cdFx0JC5lYWNoKCBleGlzdGluZ0NvbnN0cnVjdG9yLl9jaGlsZENvbnN0cnVjdG9ycywgZnVuY3Rpb24oIGksIGNoaWxkICkge1xuXHRcdFx0dmFyIGNoaWxkUHJvdG90eXBlID0gY2hpbGQucHJvdG90eXBlO1xuXG5cdFx0XHQvLyBSZWRlZmluZSB0aGUgY2hpbGQgd2lkZ2V0IHVzaW5nIHRoZSBzYW1lIHByb3RvdHlwZSB0aGF0IHdhc1xuXHRcdFx0Ly8gb3JpZ2luYWxseSB1c2VkLCBidXQgaW5oZXJpdCBmcm9tIHRoZSBuZXcgdmVyc2lvbiBvZiB0aGUgYmFzZVxuXHRcdFx0JC53aWRnZXQoIGNoaWxkUHJvdG90eXBlLm5hbWVzcGFjZSArIFwiLlwiICsgY2hpbGRQcm90b3R5cGUud2lkZ2V0TmFtZSwgY29uc3RydWN0b3IsXG5cdFx0XHRcdGNoaWxkLl9wcm90byApO1xuXHRcdH0gKTtcblxuXHRcdC8vIFJlbW92ZSB0aGUgbGlzdCBvZiBleGlzdGluZyBjaGlsZCBjb25zdHJ1Y3RvcnMgZnJvbSB0aGUgb2xkIGNvbnN0cnVjdG9yXG5cdFx0Ly8gc28gdGhlIG9sZCBjaGlsZCBjb25zdHJ1Y3RvcnMgY2FuIGJlIGdhcmJhZ2UgY29sbGVjdGVkXG5cdFx0ZGVsZXRlIGV4aXN0aW5nQ29uc3RydWN0b3IuX2NoaWxkQ29uc3RydWN0b3JzO1xuXHR9IGVsc2Uge1xuXHRcdGJhc2UuX2NoaWxkQ29uc3RydWN0b3JzLnB1c2goIGNvbnN0cnVjdG9yICk7XG5cdH1cblxuXHQkLndpZGdldC5icmlkZ2UoIG5hbWUsIGNvbnN0cnVjdG9yICk7XG5cblx0cmV0dXJuIGNvbnN0cnVjdG9yO1xufTtcblxuJC53aWRnZXQuZXh0ZW5kID0gZnVuY3Rpb24oIHRhcmdldCApIHtcblx0dmFyIGlucHV0ID0gd2lkZ2V0U2xpY2UuY2FsbCggYXJndW1lbnRzLCAxICk7XG5cdHZhciBpbnB1dEluZGV4ID0gMDtcblx0dmFyIGlucHV0TGVuZ3RoID0gaW5wdXQubGVuZ3RoO1xuXHR2YXIga2V5O1xuXHR2YXIgdmFsdWU7XG5cblx0Zm9yICggOyBpbnB1dEluZGV4IDwgaW5wdXRMZW5ndGg7IGlucHV0SW5kZXgrKyApIHtcblx0XHRmb3IgKCBrZXkgaW4gaW5wdXRbIGlucHV0SW5kZXggXSApIHtcblx0XHRcdHZhbHVlID0gaW5wdXRbIGlucHV0SW5kZXggXVsga2V5IF07XG5cdFx0XHRpZiAoIHdpZGdldEhhc093blByb3BlcnR5LmNhbGwoIGlucHV0WyBpbnB1dEluZGV4IF0sIGtleSApICYmIHZhbHVlICE9PSB1bmRlZmluZWQgKSB7XG5cblx0XHRcdFx0Ly8gQ2xvbmUgb2JqZWN0c1xuXHRcdFx0XHRpZiAoICQuaXNQbGFpbk9iamVjdCggdmFsdWUgKSApIHtcblx0XHRcdFx0XHR0YXJnZXRbIGtleSBdID0gJC5pc1BsYWluT2JqZWN0KCB0YXJnZXRbIGtleSBdICkgP1xuXHRcdFx0XHRcdFx0JC53aWRnZXQuZXh0ZW5kKCB7fSwgdGFyZ2V0WyBrZXkgXSwgdmFsdWUgKSA6XG5cblx0XHRcdFx0XHRcdC8vIERvbid0IGV4dGVuZCBzdHJpbmdzLCBhcnJheXMsIGV0Yy4gd2l0aCBvYmplY3RzXG5cdFx0XHRcdFx0XHQkLndpZGdldC5leHRlbmQoIHt9LCB2YWx1ZSApO1xuXG5cdFx0XHRcdC8vIENvcHkgZXZlcnl0aGluZyBlbHNlIGJ5IHJlZmVyZW5jZVxuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdHRhcmdldFsga2V5IF0gPSB2YWx1ZTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblx0fVxuXHRyZXR1cm4gdGFyZ2V0O1xufTtcblxuJC53aWRnZXQuYnJpZGdlID0gZnVuY3Rpb24oIG5hbWUsIG9iamVjdCApIHtcblx0dmFyIGZ1bGxOYW1lID0gb2JqZWN0LnByb3RvdHlwZS53aWRnZXRGdWxsTmFtZSB8fCBuYW1lO1xuXHQkLmZuWyBuYW1lIF0gPSBmdW5jdGlvbiggb3B0aW9ucyApIHtcblx0XHR2YXIgaXNNZXRob2RDYWxsID0gdHlwZW9mIG9wdGlvbnMgPT09IFwic3RyaW5nXCI7XG5cdFx0dmFyIGFyZ3MgPSB3aWRnZXRTbGljZS5jYWxsKCBhcmd1bWVudHMsIDEgKTtcblx0XHR2YXIgcmV0dXJuVmFsdWUgPSB0aGlzO1xuXG5cdFx0aWYgKCBpc01ldGhvZENhbGwgKSB7XG5cblx0XHRcdC8vIElmIHRoaXMgaXMgYW4gZW1wdHkgY29sbGVjdGlvbiwgd2UgbmVlZCB0byBoYXZlIHRoZSBpbnN0YW5jZSBtZXRob2Rcblx0XHRcdC8vIHJldHVybiB1bmRlZmluZWQgaW5zdGVhZCBvZiB0aGUgalF1ZXJ5IGluc3RhbmNlXG5cdFx0XHRpZiAoICF0aGlzLmxlbmd0aCAmJiBvcHRpb25zID09PSBcImluc3RhbmNlXCIgKSB7XG5cdFx0XHRcdHJldHVyblZhbHVlID0gdW5kZWZpbmVkO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0dGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0XHR2YXIgbWV0aG9kVmFsdWU7XG5cdFx0XHRcdFx0dmFyIGluc3RhbmNlID0gJC5kYXRhKCB0aGlzLCBmdWxsTmFtZSApO1xuXG5cdFx0XHRcdFx0aWYgKCBvcHRpb25zID09PSBcImluc3RhbmNlXCIgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm5WYWx1ZSA9IGluc3RhbmNlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdGlmICggIWluc3RhbmNlICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICQuZXJyb3IoIFwiY2Fubm90IGNhbGwgbWV0aG9kcyBvbiBcIiArIG5hbWUgK1xuXHRcdFx0XHRcdFx0XHRcIiBwcmlvciB0byBpbml0aWFsaXphdGlvbjsgXCIgK1xuXHRcdFx0XHRcdFx0XHRcImF0dGVtcHRlZCB0byBjYWxsIG1ldGhvZCAnXCIgKyBvcHRpb25zICsgXCInXCIgKTtcblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRpZiAoIHR5cGVvZiBpbnN0YW5jZVsgb3B0aW9ucyBdICE9PSBcImZ1bmN0aW9uXCIgfHxcblx0XHRcdFx0XHRcdG9wdGlvbnMuY2hhckF0KCAwICkgPT09IFwiX1wiICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuICQuZXJyb3IoIFwibm8gc3VjaCBtZXRob2QgJ1wiICsgb3B0aW9ucyArIFwiJyBmb3IgXCIgKyBuYW1lICtcblx0XHRcdFx0XHRcdFx0XCIgd2lkZ2V0IGluc3RhbmNlXCIgKTtcblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRtZXRob2RWYWx1ZSA9IGluc3RhbmNlWyBvcHRpb25zIF0uYXBwbHkoIGluc3RhbmNlLCBhcmdzICk7XG5cblx0XHRcdFx0XHRpZiAoIG1ldGhvZFZhbHVlICE9PSBpbnN0YW5jZSAmJiBtZXRob2RWYWx1ZSAhPT0gdW5kZWZpbmVkICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuVmFsdWUgPSBtZXRob2RWYWx1ZSAmJiBtZXRob2RWYWx1ZS5qcXVlcnkgP1xuXHRcdFx0XHRcdFx0XHRyZXR1cm5WYWx1ZS5wdXNoU3RhY2soIG1ldGhvZFZhbHVlLmdldCgpICkgOlxuXHRcdFx0XHRcdFx0XHRtZXRob2RWYWx1ZTtcblx0XHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gKTtcblx0XHRcdH1cblx0XHR9IGVsc2Uge1xuXG5cdFx0XHQvLyBBbGxvdyBtdWx0aXBsZSBoYXNoZXMgdG8gYmUgcGFzc2VkIG9uIGluaXRcblx0XHRcdGlmICggYXJncy5sZW5ndGggKSB7XG5cdFx0XHRcdG9wdGlvbnMgPSAkLndpZGdldC5leHRlbmQuYXBwbHkoIG51bGwsIFsgb3B0aW9ucyBdLmNvbmNhdCggYXJncyApICk7XG5cdFx0XHR9XG5cblx0XHRcdHRoaXMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHZhciBpbnN0YW5jZSA9ICQuZGF0YSggdGhpcywgZnVsbE5hbWUgKTtcblx0XHRcdFx0aWYgKCBpbnN0YW5jZSApIHtcblx0XHRcdFx0XHRpbnN0YW5jZS5vcHRpb24oIG9wdGlvbnMgfHwge30gKTtcblx0XHRcdFx0XHRpZiAoIGluc3RhbmNlLl9pbml0ICkge1xuXHRcdFx0XHRcdFx0aW5zdGFuY2UuX2luaXQoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0JC5kYXRhKCB0aGlzLCBmdWxsTmFtZSwgbmV3IG9iamVjdCggb3B0aW9ucywgdGhpcyApICk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gcmV0dXJuVmFsdWU7XG5cdH07XG59O1xuXG4kLldpZGdldCA9IGZ1bmN0aW9uKCAvKiBvcHRpb25zLCBlbGVtZW50ICovICkge307XG4kLldpZGdldC5fY2hpbGRDb25zdHJ1Y3RvcnMgPSBbXTtcblxuJC5XaWRnZXQucHJvdG90eXBlID0ge1xuXHR3aWRnZXROYW1lOiBcIndpZGdldFwiLFxuXHR3aWRnZXRFdmVudFByZWZpeDogXCJcIixcblx0ZGVmYXVsdEVsZW1lbnQ6IFwiPGRpdj5cIixcblxuXHRvcHRpb25zOiB7XG5cdFx0Y2xhc3Nlczoge30sXG5cdFx0ZGlzYWJsZWQ6IGZhbHNlLFxuXG5cdFx0Ly8gQ2FsbGJhY2tzXG5cdFx0Y3JlYXRlOiBudWxsXG5cdH0sXG5cblx0X2NyZWF0ZVdpZGdldDogZnVuY3Rpb24oIG9wdGlvbnMsIGVsZW1lbnQgKSB7XG5cdFx0ZWxlbWVudCA9ICQoIGVsZW1lbnQgfHwgdGhpcy5kZWZhdWx0RWxlbWVudCB8fCB0aGlzIClbIDAgXTtcblx0XHR0aGlzLmVsZW1lbnQgPSAkKCBlbGVtZW50ICk7XG5cdFx0dGhpcy51dWlkID0gd2lkZ2V0VXVpZCsrO1xuXHRcdHRoaXMuZXZlbnROYW1lc3BhY2UgPSBcIi5cIiArIHRoaXMud2lkZ2V0TmFtZSArIHRoaXMudXVpZDtcblxuXHRcdHRoaXMuYmluZGluZ3MgPSAkKCk7XG5cdFx0dGhpcy5ob3ZlcmFibGUgPSAkKCk7XG5cdFx0dGhpcy5mb2N1c2FibGUgPSAkKCk7XG5cdFx0dGhpcy5jbGFzc2VzRWxlbWVudExvb2t1cCA9IHt9O1xuXG5cdFx0aWYgKCBlbGVtZW50ICE9PSB0aGlzICkge1xuXHRcdFx0JC5kYXRhKCBlbGVtZW50LCB0aGlzLndpZGdldEZ1bGxOYW1lLCB0aGlzICk7XG5cdFx0XHR0aGlzLl9vbiggdHJ1ZSwgdGhpcy5lbGVtZW50LCB7XG5cdFx0XHRcdHJlbW92ZTogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHRcdGlmICggZXZlbnQudGFyZ2V0ID09PSBlbGVtZW50ICkge1xuXHRcdFx0XHRcdFx0dGhpcy5kZXN0cm95KCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0XHR0aGlzLmRvY3VtZW50ID0gJCggZWxlbWVudC5zdHlsZSA/XG5cblx0XHRcdFx0Ly8gRWxlbWVudCB3aXRoaW4gdGhlIGRvY3VtZW50XG5cdFx0XHRcdGVsZW1lbnQub3duZXJEb2N1bWVudCA6XG5cblx0XHRcdFx0Ly8gRWxlbWVudCBpcyB3aW5kb3cgb3IgZG9jdW1lbnRcblx0XHRcdFx0ZWxlbWVudC5kb2N1bWVudCB8fCBlbGVtZW50ICk7XG5cdFx0XHR0aGlzLndpbmRvdyA9ICQoIHRoaXMuZG9jdW1lbnRbIDAgXS5kZWZhdWx0VmlldyB8fCB0aGlzLmRvY3VtZW50WyAwIF0ucGFyZW50V2luZG93ICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5vcHRpb25zID0gJC53aWRnZXQuZXh0ZW5kKCB7fSxcblx0XHRcdHRoaXMub3B0aW9ucyxcblx0XHRcdHRoaXMuX2dldENyZWF0ZU9wdGlvbnMoKSxcblx0XHRcdG9wdGlvbnMgKTtcblxuXHRcdHRoaXMuX2NyZWF0ZSgpO1xuXG5cdFx0aWYgKCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggdGhpcy5vcHRpb25zLmRpc2FibGVkICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fdHJpZ2dlciggXCJjcmVhdGVcIiwgbnVsbCwgdGhpcy5fZ2V0Q3JlYXRlRXZlbnREYXRhKCkgKTtcblx0XHR0aGlzLl9pbml0KCk7XG5cdH0sXG5cblx0X2dldENyZWF0ZU9wdGlvbnM6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB7fTtcblx0fSxcblxuXHRfZ2V0Q3JlYXRlRXZlbnREYXRhOiAkLm5vb3AsXG5cblx0X2NyZWF0ZTogJC5ub29wLFxuXG5cdF9pbml0OiAkLm5vb3AsXG5cblx0ZGVzdHJveTogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXG5cdFx0dGhpcy5fZGVzdHJveSgpO1xuXHRcdCQuZWFjaCggdGhpcy5jbGFzc2VzRWxlbWVudExvb2t1cCwgZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0XHR0aGF0Ll9yZW1vdmVDbGFzcyggdmFsdWUsIGtleSApO1xuXHRcdH0gKTtcblxuXHRcdC8vIFdlIGNhbiBwcm9iYWJseSByZW1vdmUgdGhlIHVuYmluZCBjYWxscyBpbiAyLjBcblx0XHQvLyBhbGwgZXZlbnQgYmluZGluZ3Mgc2hvdWxkIGdvIHRocm91Z2ggdGhpcy5fb24oKVxuXHRcdHRoaXMuZWxlbWVudFxuXHRcdFx0Lm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApXG5cdFx0XHQucmVtb3ZlRGF0YSggdGhpcy53aWRnZXRGdWxsTmFtZSApO1xuXHRcdHRoaXMud2lkZ2V0KClcblx0XHRcdC5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKVxuXHRcdFx0LnJlbW92ZUF0dHIoIFwiYXJpYS1kaXNhYmxlZFwiICk7XG5cblx0XHQvLyBDbGVhbiB1cCBldmVudHMgYW5kIHN0YXRlc1xuXHRcdHRoaXMuYmluZGluZ3Mub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlICk7XG5cdH0sXG5cblx0X2Rlc3Ryb3k6ICQubm9vcCxcblxuXHR3aWRnZXQ6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLmVsZW1lbnQ7XG5cdH0sXG5cblx0b3B0aW9uOiBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHR2YXIgb3B0aW9ucyA9IGtleTtcblx0XHR2YXIgcGFydHM7XG5cdFx0dmFyIGN1ck9wdGlvbjtcblx0XHR2YXIgaTtcblxuXHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCA9PT0gMCApIHtcblxuXHRcdFx0Ly8gRG9uJ3QgcmV0dXJuIGEgcmVmZXJlbmNlIHRvIHRoZSBpbnRlcm5hbCBoYXNoXG5cdFx0XHRyZXR1cm4gJC53aWRnZXQuZXh0ZW5kKCB7fSwgdGhpcy5vcHRpb25zICk7XG5cdFx0fVxuXG5cdFx0aWYgKCB0eXBlb2Yga2V5ID09PSBcInN0cmluZ1wiICkge1xuXG5cdFx0XHQvLyBIYW5kbGUgbmVzdGVkIGtleXMsIGUuZy4sIFwiZm9vLmJhclwiID0+IHsgZm9vOiB7IGJhcjogX19fIH0gfVxuXHRcdFx0b3B0aW9ucyA9IHt9O1xuXHRcdFx0cGFydHMgPSBrZXkuc3BsaXQoIFwiLlwiICk7XG5cdFx0XHRrZXkgPSBwYXJ0cy5zaGlmdCgpO1xuXHRcdFx0aWYgKCBwYXJ0cy5sZW5ndGggKSB7XG5cdFx0XHRcdGN1ck9wdGlvbiA9IG9wdGlvbnNbIGtleSBdID0gJC53aWRnZXQuZXh0ZW5kKCB7fSwgdGhpcy5vcHRpb25zWyBrZXkgXSApO1xuXHRcdFx0XHRmb3IgKCBpID0gMDsgaSA8IHBhcnRzLmxlbmd0aCAtIDE7IGkrKyApIHtcblx0XHRcdFx0XHRjdXJPcHRpb25bIHBhcnRzWyBpIF0gXSA9IGN1ck9wdGlvblsgcGFydHNbIGkgXSBdIHx8IHt9O1xuXHRcdFx0XHRcdGN1ck9wdGlvbiA9IGN1ck9wdGlvblsgcGFydHNbIGkgXSBdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGtleSA9IHBhcnRzLnBvcCgpO1xuXHRcdFx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggPT09IDEgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGN1ck9wdGlvblsga2V5IF0gPT09IHVuZGVmaW5lZCA/IG51bGwgOiBjdXJPcHRpb25bIGtleSBdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGN1ck9wdGlvblsga2V5IF0gPSB2YWx1ZTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCA9PT0gMSApIHtcblx0XHRcdFx0XHRyZXR1cm4gdGhpcy5vcHRpb25zWyBrZXkgXSA9PT0gdW5kZWZpbmVkID8gbnVsbCA6IHRoaXMub3B0aW9uc1sga2V5IF07XG5cdFx0XHRcdH1cblx0XHRcdFx0b3B0aW9uc1sga2V5IF0gPSB2YWx1ZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHR0aGlzLl9zZXRPcHRpb25zKCBvcHRpb25zICk7XG5cblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfc2V0T3B0aW9uczogZnVuY3Rpb24oIG9wdGlvbnMgKSB7XG5cdFx0dmFyIGtleTtcblxuXHRcdGZvciAoIGtleSBpbiBvcHRpb25zICkge1xuXHRcdFx0dGhpcy5fc2V0T3B0aW9uKCBrZXksIG9wdGlvbnNbIGtleSBdICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHRoaXM7XG5cdH0sXG5cblx0X3NldE9wdGlvbjogZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0aWYgKCBrZXkgPT09IFwiY2xhc3Nlc1wiICkge1xuXHRcdFx0dGhpcy5fc2V0T3B0aW9uQ2xhc3NlcyggdmFsdWUgKTtcblx0XHR9XG5cblx0XHR0aGlzLm9wdGlvbnNbIGtleSBdID0gdmFsdWU7XG5cblx0XHRpZiAoIGtleSA9PT0gXCJkaXNhYmxlZFwiICkge1xuXHRcdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIHZhbHVlICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHRoaXM7XG5cdH0sXG5cblx0X3NldE9wdGlvbkNsYXNzZXM6IGZ1bmN0aW9uKCB2YWx1ZSApIHtcblx0XHR2YXIgY2xhc3NLZXksIGVsZW1lbnRzLCBjdXJyZW50RWxlbWVudHM7XG5cblx0XHRmb3IgKCBjbGFzc0tleSBpbiB2YWx1ZSApIHtcblx0XHRcdGN1cnJlbnRFbGVtZW50cyA9IHRoaXMuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGNsYXNzS2V5IF07XG5cdFx0XHRpZiAoIHZhbHVlWyBjbGFzc0tleSBdID09PSB0aGlzLm9wdGlvbnMuY2xhc3Nlc1sgY2xhc3NLZXkgXSB8fFxuXHRcdFx0XHRcdCFjdXJyZW50RWxlbWVudHMgfHxcblx0XHRcdFx0XHQhY3VycmVudEVsZW1lbnRzLmxlbmd0aCApIHtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cblx0XHRcdC8vIFdlIGFyZSBkb2luZyB0aGlzIHRvIGNyZWF0ZSBhIG5ldyBqUXVlcnkgb2JqZWN0IGJlY2F1c2UgdGhlIF9yZW1vdmVDbGFzcygpIGNhbGxcblx0XHRcdC8vIG9uIHRoZSBuZXh0IGxpbmUgaXMgZ29pbmcgdG8gZGVzdHJveSB0aGUgcmVmZXJlbmNlIHRvIHRoZSBjdXJyZW50IGVsZW1lbnRzIGJlaW5nXG5cdFx0XHQvLyB0cmFja2VkLiBXZSBuZWVkIHRvIHNhdmUgYSBjb3B5IG9mIHRoaXMgY29sbGVjdGlvbiBzbyB0aGF0IHdlIGNhbiBhZGQgdGhlIG5ldyBjbGFzc2VzXG5cdFx0XHQvLyBiZWxvdy5cblx0XHRcdGVsZW1lbnRzID0gJCggY3VycmVudEVsZW1lbnRzLmdldCgpICk7XG5cdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggY3VycmVudEVsZW1lbnRzLCBjbGFzc0tleSApO1xuXG5cdFx0XHQvLyBXZSBkb24ndCB1c2UgX2FkZENsYXNzKCkgaGVyZSwgYmVjYXVzZSB0aGF0IHVzZXMgdGhpcy5vcHRpb25zLmNsYXNzZXNcblx0XHRcdC8vIGZvciBnZW5lcmF0aW5nIHRoZSBzdHJpbmcgb2YgY2xhc3Nlcy4gV2Ugd2FudCB0byB1c2UgdGhlIHZhbHVlIHBhc3NlZCBpbiBmcm9tXG5cdFx0XHQvLyBfc2V0T3B0aW9uKCksIHRoaXMgaXMgdGhlIG5ldyB2YWx1ZSBvZiB0aGUgY2xhc3NlcyBvcHRpb24gd2hpY2ggd2FzIHBhc3NlZCB0b1xuXHRcdFx0Ly8gX3NldE9wdGlvbigpLiBXZSBwYXNzIHRoaXMgdmFsdWUgZGlyZWN0bHkgdG8gX2NsYXNzZXMoKS5cblx0XHRcdGVsZW1lbnRzLmFkZENsYXNzKCB0aGlzLl9jbGFzc2VzKCB7XG5cdFx0XHRcdGVsZW1lbnQ6IGVsZW1lbnRzLFxuXHRcdFx0XHRrZXlzOiBjbGFzc0tleSxcblx0XHRcdFx0Y2xhc3NlczogdmFsdWUsXG5cdFx0XHRcdGFkZDogdHJ1ZVxuXHRcdFx0fSApICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9zZXRPcHRpb25EaXNhYmxlZDogZnVuY3Rpb24oIHZhbHVlICkge1xuXHRcdHRoaXMuX3RvZ2dsZUNsYXNzKCB0aGlzLndpZGdldCgpLCB0aGlzLndpZGdldEZ1bGxOYW1lICsgXCItZGlzYWJsZWRcIiwgbnVsbCwgISF2YWx1ZSApO1xuXG5cdFx0Ly8gSWYgdGhlIHdpZGdldCBpcyBiZWNvbWluZyBkaXNhYmxlZCwgdGhlbiBub3RoaW5nIGlzIGludGVyYWN0aXZlXG5cdFx0aWYgKCB2YWx1ZSApIHtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCB0aGlzLmhvdmVyYWJsZSwgbnVsbCwgXCJ1aS1zdGF0ZS1ob3ZlclwiICk7XG5cdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggdGhpcy5mb2N1c2FibGUsIG51bGwsIFwidWktc3RhdGUtZm9jdXNcIiApO1xuXHRcdH1cblx0fSxcblxuXHRlbmFibGU6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLl9zZXRPcHRpb25zKCB7IGRpc2FibGVkOiBmYWxzZSB9ICk7XG5cdH0sXG5cblx0ZGlzYWJsZTogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3NldE9wdGlvbnMoIHsgZGlzYWJsZWQ6IHRydWUgfSApO1xuXHR9LFxuXG5cdF9jbGFzc2VzOiBmdW5jdGlvbiggb3B0aW9ucyApIHtcblx0XHR2YXIgZnVsbCA9IFtdO1xuXHRcdHZhciB0aGF0ID0gdGhpcztcblxuXHRcdG9wdGlvbnMgPSAkLmV4dGVuZCgge1xuXHRcdFx0ZWxlbWVudDogdGhpcy5lbGVtZW50LFxuXHRcdFx0Y2xhc3NlczogdGhpcy5vcHRpb25zLmNsYXNzZXMgfHwge31cblx0XHR9LCBvcHRpb25zICk7XG5cblx0XHRmdW5jdGlvbiBiaW5kUmVtb3ZlRXZlbnQoKSB7XG5cdFx0XHRvcHRpb25zLmVsZW1lbnQuZWFjaCggZnVuY3Rpb24oIF8sIGVsZW1lbnQgKSB7XG5cdFx0XHRcdHZhciBpc1RyYWNrZWQgPSAkLm1hcCggdGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cCwgZnVuY3Rpb24oIGVsZW1lbnRzICkge1xuXHRcdFx0XHRcdHJldHVybiBlbGVtZW50cztcblx0XHRcdFx0fSApXG5cdFx0XHRcdFx0LnNvbWUoIGZ1bmN0aW9uKCBlbGVtZW50cyApIHtcblx0XHRcdFx0XHRcdHJldHVybiBlbGVtZW50cy5pcyggZWxlbWVudCApO1xuXHRcdFx0XHRcdH0gKTtcblxuXHRcdFx0XHRpZiAoICFpc1RyYWNrZWQgKSB7XG5cdFx0XHRcdFx0dGhhdC5fb24oICQoIGVsZW1lbnQgKSwge1xuXHRcdFx0XHRcdFx0cmVtb3ZlOiBcIl91bnRyYWNrQ2xhc3Nlc0VsZW1lbnRcIlxuXHRcdFx0XHRcdH0gKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdH1cblxuXHRcdGZ1bmN0aW9uIHByb2Nlc3NDbGFzc1N0cmluZyggY2xhc3NlcywgY2hlY2tPcHRpb24gKSB7XG5cdFx0XHR2YXIgY3VycmVudCwgaTtcblx0XHRcdGZvciAoIGkgPSAwOyBpIDwgY2xhc3Nlcy5sZW5ndGg7IGkrKyApIHtcblx0XHRcdFx0Y3VycmVudCA9IHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGNsYXNzZXNbIGkgXSBdIHx8ICQoKTtcblx0XHRcdFx0aWYgKCBvcHRpb25zLmFkZCApIHtcblx0XHRcdFx0XHRiaW5kUmVtb3ZlRXZlbnQoKTtcblx0XHRcdFx0XHRjdXJyZW50ID0gJCggJC51bmlxdWVTb3J0KCBjdXJyZW50LmdldCgpLmNvbmNhdCggb3B0aW9ucy5lbGVtZW50LmdldCgpICkgKSApO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdGN1cnJlbnQgPSAkKCBjdXJyZW50Lm5vdCggb3B0aW9ucy5lbGVtZW50ICkuZ2V0KCkgKTtcblx0XHRcdFx0fVxuXHRcdFx0XHR0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwWyBjbGFzc2VzWyBpIF0gXSA9IGN1cnJlbnQ7XG5cdFx0XHRcdGZ1bGwucHVzaCggY2xhc3Nlc1sgaSBdICk7XG5cdFx0XHRcdGlmICggY2hlY2tPcHRpb24gJiYgb3B0aW9ucy5jbGFzc2VzWyBjbGFzc2VzWyBpIF0gXSApIHtcblx0XHRcdFx0XHRmdWxsLnB1c2goIG9wdGlvbnMuY2xhc3Nlc1sgY2xhc3Nlc1sgaSBdIF0gKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGlmICggb3B0aW9ucy5rZXlzICkge1xuXHRcdFx0cHJvY2Vzc0NsYXNzU3RyaW5nKCBvcHRpb25zLmtleXMubWF0Y2goIC9cXFMrL2cgKSB8fCBbXSwgdHJ1ZSApO1xuXHRcdH1cblx0XHRpZiAoIG9wdGlvbnMuZXh0cmEgKSB7XG5cdFx0XHRwcm9jZXNzQ2xhc3NTdHJpbmcoIG9wdGlvbnMuZXh0cmEubWF0Y2goIC9cXFMrL2cgKSB8fCBbXSApO1xuXHRcdH1cblxuXHRcdHJldHVybiBmdWxsLmpvaW4oIFwiIFwiICk7XG5cdH0sXG5cblx0X3VudHJhY2tDbGFzc2VzRWxlbWVudDogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciB0aGF0ID0gdGhpcztcblx0XHQkLmVhY2goIHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXAsIGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdFx0aWYgKCAkLmluQXJyYXkoIGV2ZW50LnRhcmdldCwgdmFsdWUgKSAhPT0gLTEgKSB7XG5cdFx0XHRcdHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGtleSBdID0gJCggdmFsdWUubm90KCBldmVudC50YXJnZXQgKS5nZXQoKSApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblxuXHRcdHRoaXMuX29mZiggJCggZXZlbnQudGFyZ2V0ICkgKTtcblx0fSxcblxuXHRfcmVtb3ZlQ2xhc3M6IGZ1bmN0aW9uKCBlbGVtZW50LCBrZXlzLCBleHRyYSApIHtcblx0XHRyZXR1cm4gdGhpcy5fdG9nZ2xlQ2xhc3MoIGVsZW1lbnQsIGtleXMsIGV4dHJhLCBmYWxzZSApO1xuXHR9LFxuXG5cdF9hZGRDbGFzczogZnVuY3Rpb24oIGVsZW1lbnQsIGtleXMsIGV4dHJhICkge1xuXHRcdHJldHVybiB0aGlzLl90b2dnbGVDbGFzcyggZWxlbWVudCwga2V5cywgZXh0cmEsIHRydWUgKTtcblx0fSxcblxuXHRfdG9nZ2xlQ2xhc3M6IGZ1bmN0aW9uKCBlbGVtZW50LCBrZXlzLCBleHRyYSwgYWRkICkge1xuXHRcdGFkZCA9ICggdHlwZW9mIGFkZCA9PT0gXCJib29sZWFuXCIgKSA/IGFkZCA6IGV4dHJhO1xuXHRcdHZhciBzaGlmdCA9ICggdHlwZW9mIGVsZW1lbnQgPT09IFwic3RyaW5nXCIgfHwgZWxlbWVudCA9PT0gbnVsbCApLFxuXHRcdFx0b3B0aW9ucyA9IHtcblx0XHRcdFx0ZXh0cmE6IHNoaWZ0ID8ga2V5cyA6IGV4dHJhLFxuXHRcdFx0XHRrZXlzOiBzaGlmdCA/IGVsZW1lbnQgOiBrZXlzLFxuXHRcdFx0XHRlbGVtZW50OiBzaGlmdCA/IHRoaXMuZWxlbWVudCA6IGVsZW1lbnQsXG5cdFx0XHRcdGFkZDogYWRkXG5cdFx0XHR9O1xuXHRcdG9wdGlvbnMuZWxlbWVudC50b2dnbGVDbGFzcyggdGhpcy5fY2xhc3Nlcyggb3B0aW9ucyApLCBhZGQgKTtcblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfb246IGZ1bmN0aW9uKCBzdXBwcmVzc0Rpc2FibGVkQ2hlY2ssIGVsZW1lbnQsIGhhbmRsZXJzICkge1xuXHRcdHZhciBkZWxlZ2F0ZUVsZW1lbnQ7XG5cdFx0dmFyIGluc3RhbmNlID0gdGhpcztcblxuXHRcdC8vIE5vIHN1cHByZXNzRGlzYWJsZWRDaGVjayBmbGFnLCBzaHVmZmxlIGFyZ3VtZW50c1xuXHRcdGlmICggdHlwZW9mIHN1cHByZXNzRGlzYWJsZWRDaGVjayAhPT0gXCJib29sZWFuXCIgKSB7XG5cdFx0XHRoYW5kbGVycyA9IGVsZW1lbnQ7XG5cdFx0XHRlbGVtZW50ID0gc3VwcHJlc3NEaXNhYmxlZENoZWNrO1xuXHRcdFx0c3VwcHJlc3NEaXNhYmxlZENoZWNrID0gZmFsc2U7XG5cdFx0fVxuXG5cdFx0Ly8gTm8gZWxlbWVudCBhcmd1bWVudCwgc2h1ZmZsZSBhbmQgdXNlIHRoaXMuZWxlbWVudFxuXHRcdGlmICggIWhhbmRsZXJzICkge1xuXHRcdFx0aGFuZGxlcnMgPSBlbGVtZW50O1xuXHRcdFx0ZWxlbWVudCA9IHRoaXMuZWxlbWVudDtcblx0XHRcdGRlbGVnYXRlRWxlbWVudCA9IHRoaXMud2lkZ2V0KCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGVsZW1lbnQgPSBkZWxlZ2F0ZUVsZW1lbnQgPSAkKCBlbGVtZW50ICk7XG5cdFx0XHR0aGlzLmJpbmRpbmdzID0gdGhpcy5iaW5kaW5ncy5hZGQoIGVsZW1lbnQgKTtcblx0XHR9XG5cblx0XHQkLmVhY2goIGhhbmRsZXJzLCBmdW5jdGlvbiggZXZlbnQsIGhhbmRsZXIgKSB7XG5cdFx0XHRmdW5jdGlvbiBoYW5kbGVyUHJveHkoKSB7XG5cblx0XHRcdFx0Ly8gQWxsb3cgd2lkZ2V0cyB0byBjdXN0b21pemUgdGhlIGRpc2FibGVkIGhhbmRsaW5nXG5cdFx0XHRcdC8vIC0gZGlzYWJsZWQgYXMgYW4gYXJyYXkgaW5zdGVhZCBvZiBib29sZWFuXG5cdFx0XHRcdC8vIC0gZGlzYWJsZWQgY2xhc3MgYXMgbWV0aG9kIGZvciBkaXNhYmxpbmcgaW5kaXZpZHVhbCBwYXJ0c1xuXHRcdFx0XHRpZiAoICFzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgJiZcblx0XHRcdFx0XHRcdCggaW5zdGFuY2Uub3B0aW9ucy5kaXNhYmxlZCA9PT0gdHJ1ZSB8fFxuXHRcdFx0XHRcdFx0JCggdGhpcyApLmhhc0NsYXNzKCBcInVpLXN0YXRlLWRpc2FibGVkXCIgKSApICkge1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gKCB0eXBlb2YgaGFuZGxlciA9PT0gXCJzdHJpbmdcIiA/IGluc3RhbmNlWyBoYW5kbGVyIF0gOiBoYW5kbGVyIClcblx0XHRcdFx0XHQuYXBwbHkoIGluc3RhbmNlLCBhcmd1bWVudHMgKTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gQ29weSB0aGUgZ3VpZCBzbyBkaXJlY3QgdW5iaW5kaW5nIHdvcmtzXG5cdFx0XHRpZiAoIHR5cGVvZiBoYW5kbGVyICE9PSBcInN0cmluZ1wiICkge1xuXHRcdFx0XHRoYW5kbGVyUHJveHkuZ3VpZCA9IGhhbmRsZXIuZ3VpZCA9XG5cdFx0XHRcdFx0aGFuZGxlci5ndWlkIHx8IGhhbmRsZXJQcm94eS5ndWlkIHx8ICQuZ3VpZCsrO1xuXHRcdFx0fVxuXG5cdFx0XHR2YXIgbWF0Y2ggPSBldmVudC5tYXRjaCggL14oW1xcdzotXSopXFxzKiguKikkLyApO1xuXHRcdFx0dmFyIGV2ZW50TmFtZSA9IG1hdGNoWyAxIF0gKyBpbnN0YW5jZS5ldmVudE5hbWVzcGFjZTtcblx0XHRcdHZhciBzZWxlY3RvciA9IG1hdGNoWyAyIF07XG5cblx0XHRcdGlmICggc2VsZWN0b3IgKSB7XG5cdFx0XHRcdGRlbGVnYXRlRWxlbWVudC5vbiggZXZlbnROYW1lLCBzZWxlY3RvciwgaGFuZGxlclByb3h5ICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRlbGVtZW50Lm9uKCBldmVudE5hbWUsIGhhbmRsZXJQcm94eSApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblx0fSxcblxuXHRfb2ZmOiBmdW5jdGlvbiggZWxlbWVudCwgZXZlbnROYW1lICkge1xuXHRcdGV2ZW50TmFtZSA9ICggZXZlbnROYW1lIHx8IFwiXCIgKS5zcGxpdCggXCIgXCIgKS5qb2luKCB0aGlzLmV2ZW50TmFtZXNwYWNlICsgXCIgXCIgKSArXG5cdFx0XHR0aGlzLmV2ZW50TmFtZXNwYWNlO1xuXHRcdGVsZW1lbnQub2ZmKCBldmVudE5hbWUgKTtcblxuXHRcdC8vIENsZWFyIHRoZSBzdGFjayB0byBhdm9pZCBtZW1vcnkgbGVha3MgKCMxMDA1Nilcblx0XHR0aGlzLmJpbmRpbmdzID0gJCggdGhpcy5iaW5kaW5ncy5ub3QoIGVsZW1lbnQgKS5nZXQoKSApO1xuXHRcdHRoaXMuZm9jdXNhYmxlID0gJCggdGhpcy5mb2N1c2FibGUubm90KCBlbGVtZW50ICkuZ2V0KCkgKTtcblx0XHR0aGlzLmhvdmVyYWJsZSA9ICQoIHRoaXMuaG92ZXJhYmxlLm5vdCggZWxlbWVudCApLmdldCgpICk7XG5cdH0sXG5cblx0X2RlbGF5OiBmdW5jdGlvbiggaGFuZGxlciwgZGVsYXkgKSB7XG5cdFx0ZnVuY3Rpb24gaGFuZGxlclByb3h5KCkge1xuXHRcdFx0cmV0dXJuICggdHlwZW9mIGhhbmRsZXIgPT09IFwic3RyaW5nXCIgPyBpbnN0YW5jZVsgaGFuZGxlciBdIDogaGFuZGxlciApXG5cdFx0XHRcdC5hcHBseSggaW5zdGFuY2UsIGFyZ3VtZW50cyApO1xuXHRcdH1cblx0XHR2YXIgaW5zdGFuY2UgPSB0aGlzO1xuXHRcdHJldHVybiBzZXRUaW1lb3V0KCBoYW5kbGVyUHJveHksIGRlbGF5IHx8IDAgKTtcblx0fSxcblxuXHRfaG92ZXJhYmxlOiBmdW5jdGlvbiggZWxlbWVudCApIHtcblx0XHR0aGlzLmhvdmVyYWJsZSA9IHRoaXMuaG92ZXJhYmxlLmFkZCggZWxlbWVudCApO1xuXHRcdHRoaXMuX29uKCBlbGVtZW50LCB7XG5cdFx0XHRtb3VzZWVudGVyOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdHRoaXMuX2FkZENsYXNzKCAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksIG51bGwsIFwidWktc3RhdGUtaG92ZXJcIiApO1xuXHRcdFx0fSxcblx0XHRcdG1vdXNlbGVhdmU6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1ob3ZlclwiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9LFxuXG5cdF9mb2N1c2FibGU6IGZ1bmN0aW9uKCBlbGVtZW50ICkge1xuXHRcdHRoaXMuZm9jdXNhYmxlID0gdGhpcy5mb2N1c2FibGUuYWRkKCBlbGVtZW50ICk7XG5cdFx0dGhpcy5fb24oIGVsZW1lbnQsIHtcblx0XHRcdGZvY3VzaW46IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fYWRkQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1mb2N1c1wiICk7XG5cdFx0XHR9LFxuXHRcdFx0Zm9jdXNvdXQ6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1mb2N1c1wiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9LFxuXG5cdF90cmlnZ2VyOiBmdW5jdGlvbiggdHlwZSwgZXZlbnQsIGRhdGEgKSB7XG5cdFx0dmFyIHByb3AsIG9yaWc7XG5cdFx0dmFyIGNhbGxiYWNrID0gdGhpcy5vcHRpb25zWyB0eXBlIF07XG5cblx0XHRkYXRhID0gZGF0YSB8fCB7fTtcblx0XHRldmVudCA9ICQuRXZlbnQoIGV2ZW50ICk7XG5cdFx0ZXZlbnQudHlwZSA9ICggdHlwZSA9PT0gdGhpcy53aWRnZXRFdmVudFByZWZpeCA/XG5cdFx0XHR0eXBlIDpcblx0XHRcdHRoaXMud2lkZ2V0RXZlbnRQcmVmaXggKyB0eXBlICkudG9Mb3dlckNhc2UoKTtcblxuXHRcdC8vIFRoZSBvcmlnaW5hbCBldmVudCBtYXkgY29tZSBmcm9tIGFueSBlbGVtZW50XG5cdFx0Ly8gc28gd2UgbmVlZCB0byByZXNldCB0aGUgdGFyZ2V0IG9uIHRoZSBuZXcgZXZlbnRcblx0XHRldmVudC50YXJnZXQgPSB0aGlzLmVsZW1lbnRbIDAgXTtcblxuXHRcdC8vIENvcHkgb3JpZ2luYWwgZXZlbnQgcHJvcGVydGllcyBvdmVyIHRvIHRoZSBuZXcgZXZlbnRcblx0XHRvcmlnID0gZXZlbnQub3JpZ2luYWxFdmVudDtcblx0XHRpZiAoIG9yaWcgKSB7XG5cdFx0XHRmb3IgKCBwcm9wIGluIG9yaWcgKSB7XG5cdFx0XHRcdGlmICggISggcHJvcCBpbiBldmVudCApICkge1xuXHRcdFx0XHRcdGV2ZW50WyBwcm9wIF0gPSBvcmlnWyBwcm9wIF07XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cblx0XHR0aGlzLmVsZW1lbnQudHJpZ2dlciggZXZlbnQsIGRhdGEgKTtcblx0XHRyZXR1cm4gISggdHlwZW9mIGNhbGxiYWNrID09PSBcImZ1bmN0aW9uXCIgJiZcblx0XHRcdGNhbGxiYWNrLmFwcGx5KCB0aGlzLmVsZW1lbnRbIDAgXSwgWyBldmVudCBdLmNvbmNhdCggZGF0YSApICkgPT09IGZhbHNlIHx8XG5cdFx0XHRldmVudC5pc0RlZmF1bHRQcmV2ZW50ZWQoKSApO1xuXHR9XG59O1xuXG4kLmVhY2goIHsgc2hvdzogXCJmYWRlSW5cIiwgaGlkZTogXCJmYWRlT3V0XCIgfSwgZnVuY3Rpb24oIG1ldGhvZCwgZGVmYXVsdEVmZmVjdCApIHtcblx0JC5XaWRnZXQucHJvdG90eXBlWyBcIl9cIiArIG1ldGhvZCBdID0gZnVuY3Rpb24oIGVsZW1lbnQsIG9wdGlvbnMsIGNhbGxiYWNrICkge1xuXHRcdGlmICggdHlwZW9mIG9wdGlvbnMgPT09IFwic3RyaW5nXCIgKSB7XG5cdFx0XHRvcHRpb25zID0geyBlZmZlY3Q6IG9wdGlvbnMgfTtcblx0XHR9XG5cblx0XHR2YXIgaGFzT3B0aW9ucztcblx0XHR2YXIgZWZmZWN0TmFtZSA9ICFvcHRpb25zID9cblx0XHRcdG1ldGhvZCA6XG5cdFx0XHRvcHRpb25zID09PSB0cnVlIHx8IHR5cGVvZiBvcHRpb25zID09PSBcIm51bWJlclwiID9cblx0XHRcdFx0ZGVmYXVsdEVmZmVjdCA6XG5cdFx0XHRcdG9wdGlvbnMuZWZmZWN0IHx8IGRlZmF1bHRFZmZlY3Q7XG5cblx0XHRvcHRpb25zID0gb3B0aW9ucyB8fCB7fTtcblx0XHRpZiAoIHR5cGVvZiBvcHRpb25zID09PSBcIm51bWJlclwiICkge1xuXHRcdFx0b3B0aW9ucyA9IHsgZHVyYXRpb246IG9wdGlvbnMgfTtcblx0XHR9IGVsc2UgaWYgKCBvcHRpb25zID09PSB0cnVlICkge1xuXHRcdFx0b3B0aW9ucyA9IHt9O1xuXHRcdH1cblxuXHRcdGhhc09wdGlvbnMgPSAhJC5pc0VtcHR5T2JqZWN0KCBvcHRpb25zICk7XG5cdFx0b3B0aW9ucy5jb21wbGV0ZSA9IGNhbGxiYWNrO1xuXG5cdFx0aWYgKCBvcHRpb25zLmRlbGF5ICkge1xuXHRcdFx0ZWxlbWVudC5kZWxheSggb3B0aW9ucy5kZWxheSApO1xuXHRcdH1cblxuXHRcdGlmICggaGFzT3B0aW9ucyAmJiAkLmVmZmVjdHMgJiYgJC5lZmZlY3RzLmVmZmVjdFsgZWZmZWN0TmFtZSBdICkge1xuXHRcdFx0ZWxlbWVudFsgbWV0aG9kIF0oIG9wdGlvbnMgKTtcblx0XHR9IGVsc2UgaWYgKCBlZmZlY3ROYW1lICE9PSBtZXRob2QgJiYgZWxlbWVudFsgZWZmZWN0TmFtZSBdICkge1xuXHRcdFx0ZWxlbWVudFsgZWZmZWN0TmFtZSBdKCBvcHRpb25zLmR1cmF0aW9uLCBvcHRpb25zLmVhc2luZywgY2FsbGJhY2sgKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0ZWxlbWVudC5xdWV1ZSggZnVuY3Rpb24oIG5leHQgKSB7XG5cdFx0XHRcdCQoIHRoaXMgKVsgbWV0aG9kIF0oKTtcblx0XHRcdFx0aWYgKCBjYWxsYmFjayApIHtcblx0XHRcdFx0XHRjYWxsYmFjay5jYWxsKCBlbGVtZW50WyAwIF0gKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRuZXh0KCk7XG5cdFx0XHR9ICk7XG5cdFx0fVxuXHR9O1xufSApO1xuXG5yZXR1cm4gJC53aWRnZXQ7XG5cbn0gKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIFRhYnMgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IFRhYnNcbi8vPj5ncm91cDogV2lkZ2V0c1xuLy8+PmRlc2NyaXB0aW9uOiBUcmFuc2Zvcm1zIGEgc2V0IG9mIGNvbnRhaW5lciBlbGVtZW50cyBpbnRvIGEgdGFiIHN0cnVjdHVyZS5cbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS90YWJzL1xuLy8+PmRlbW9zOiBodHRwOi8vanF1ZXJ5dWkuY29tL3RhYnMvXG4vLz4+Y3NzLnN0cnVjdHVyZTogLi4vLi4vdGhlbWVzL2Jhc2UvY29yZS5jc3Ncbi8vPj5jc3Muc3RydWN0dXJlOiAuLi8uLi90aGVtZXMvYmFzZS90YWJzLmNzc1xuLy8+PmNzcy50aGVtZTogLi4vLi4vdGhlbWVzL2Jhc2UvdGhlbWUuY3NzXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbXG5cdFx0XHRcImpxdWVyeVwiLFxuXHRcdFx0XCIuLi9rZXljb2RlXCIsXG5cdFx0XHRcIi4uL3NhZmUtYWN0aXZlLWVsZW1lbnRcIixcblx0XHRcdFwiLi4vdW5pcXVlLWlkXCIsXG5cdFx0XHRcIi4uL3ZlcnNpb25cIixcblx0XHRcdFwiLi4vd2lkZ2V0XCJcblx0XHRdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG4kLndpZGdldCggXCJ1aS50YWJzXCIsIHtcblx0dmVyc2lvbjogXCIxLjEzLjBcIixcblx0ZGVsYXk6IDMwMCxcblx0b3B0aW9uczoge1xuXHRcdGFjdGl2ZTogbnVsbCxcblx0XHRjbGFzc2VzOiB7XG5cdFx0XHRcInVpLXRhYnNcIjogXCJ1aS1jb3JuZXItYWxsXCIsXG5cdFx0XHRcInVpLXRhYnMtbmF2XCI6IFwidWktY29ybmVyLWFsbFwiLFxuXHRcdFx0XCJ1aS10YWJzLXBhbmVsXCI6IFwidWktY29ybmVyLWJvdHRvbVwiLFxuXHRcdFx0XCJ1aS10YWJzLXRhYlwiOiBcInVpLWNvcm5lci10b3BcIlxuXHRcdH0sXG5cdFx0Y29sbGFwc2libGU6IGZhbHNlLFxuXHRcdGV2ZW50OiBcImNsaWNrXCIsXG5cdFx0aGVpZ2h0U3R5bGU6IFwiY29udGVudFwiLFxuXHRcdGhpZGU6IG51bGwsXG5cdFx0c2hvdzogbnVsbCxcblxuXHRcdC8vIENhbGxiYWNrc1xuXHRcdGFjdGl2YXRlOiBudWxsLFxuXHRcdGJlZm9yZUFjdGl2YXRlOiBudWxsLFxuXHRcdGJlZm9yZUxvYWQ6IG51bGwsXG5cdFx0bG9hZDogbnVsbFxuXHR9LFxuXG5cdF9pc0xvY2FsOiAoIGZ1bmN0aW9uKCkge1xuXHRcdHZhciByaGFzaCA9IC8jLiokLztcblxuXHRcdHJldHVybiBmdW5jdGlvbiggYW5jaG9yICkge1xuXHRcdFx0dmFyIGFuY2hvclVybCwgbG9jYXRpb25Vcmw7XG5cblx0XHRcdGFuY2hvclVybCA9IGFuY2hvci5ocmVmLnJlcGxhY2UoIHJoYXNoLCBcIlwiICk7XG5cdFx0XHRsb2NhdGlvblVybCA9IGxvY2F0aW9uLmhyZWYucmVwbGFjZSggcmhhc2gsIFwiXCIgKTtcblxuXHRcdFx0Ly8gRGVjb2RpbmcgbWF5IHRocm93IGFuIGVycm9yIGlmIHRoZSBVUkwgaXNuJ3QgVVRGLTggKCM5NTE4KVxuXHRcdFx0dHJ5IHtcblx0XHRcdFx0YW5jaG9yVXJsID0gZGVjb2RlVVJJQ29tcG9uZW50KCBhbmNob3JVcmwgKTtcblx0XHRcdH0gY2F0Y2ggKCBlcnJvciApIHt9XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRsb2NhdGlvblVybCA9IGRlY29kZVVSSUNvbXBvbmVudCggbG9jYXRpb25VcmwgKTtcblx0XHRcdH0gY2F0Y2ggKCBlcnJvciApIHt9XG5cblx0XHRcdHJldHVybiBhbmNob3IuaGFzaC5sZW5ndGggPiAxICYmIGFuY2hvclVybCA9PT0gbG9jYXRpb25Vcmw7XG5cdFx0fTtcblx0fSApKCksXG5cblx0X2NyZWF0ZTogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzLFxuXHRcdFx0b3B0aW9ucyA9IHRoaXMub3B0aW9ucztcblxuXHRcdHRoaXMucnVubmluZyA9IGZhbHNlO1xuXG5cdFx0dGhpcy5fYWRkQ2xhc3MoIFwidWktdGFic1wiLCBcInVpLXdpZGdldCB1aS13aWRnZXQtY29udGVudFwiICk7XG5cdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIFwidWktdGFicy1jb2xsYXBzaWJsZVwiLCBudWxsLCBvcHRpb25zLmNvbGxhcHNpYmxlICk7XG5cblx0XHR0aGlzLl9wcm9jZXNzVGFicygpO1xuXHRcdG9wdGlvbnMuYWN0aXZlID0gdGhpcy5faW5pdGlhbEFjdGl2ZSgpO1xuXG5cdFx0Ly8gVGFrZSBkaXNhYmxpbmcgdGFicyB2aWEgY2xhc3MgYXR0cmlidXRlIGZyb20gSFRNTFxuXHRcdC8vIGludG8gYWNjb3VudCBhbmQgdXBkYXRlIG9wdGlvbiBwcm9wZXJseS5cblx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIG9wdGlvbnMuZGlzYWJsZWQgKSApIHtcblx0XHRcdG9wdGlvbnMuZGlzYWJsZWQgPSAkLnVuaXF1ZVNvcnQoIG9wdGlvbnMuZGlzYWJsZWQuY29uY2F0KFxuXHRcdFx0XHQkLm1hcCggdGhpcy50YWJzLmZpbHRlciggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApLCBmdW5jdGlvbiggbGkgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIHRoYXQudGFicy5pbmRleCggbGkgKTtcblx0XHRcdFx0fSApXG5cdFx0XHQpICkuc29ydCgpO1xuXHRcdH1cblxuXHRcdC8vIENoZWNrIGZvciBsZW5ndGggYXZvaWRzIGVycm9yIHdoZW4gaW5pdGlhbGl6aW5nIGVtcHR5IGxpc3Rcblx0XHRpZiAoIHRoaXMub3B0aW9ucy5hY3RpdmUgIT09IGZhbHNlICYmIHRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLmFjdGl2ZSA9IHRoaXMuX2ZpbmRBY3RpdmUoIG9wdGlvbnMuYWN0aXZlICk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMuYWN0aXZlID0gJCgpO1xuXHRcdH1cblxuXHRcdHRoaXMuX3JlZnJlc2goKTtcblxuXHRcdGlmICggdGhpcy5hY3RpdmUubGVuZ3RoICkge1xuXHRcdFx0dGhpcy5sb2FkKCBvcHRpb25zLmFjdGl2ZSApO1xuXHRcdH1cblx0fSxcblxuXHRfaW5pdGlhbEFjdGl2ZTogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIGFjdGl2ZSA9IHRoaXMub3B0aW9ucy5hY3RpdmUsXG5cdFx0XHRjb2xsYXBzaWJsZSA9IHRoaXMub3B0aW9ucy5jb2xsYXBzaWJsZSxcblx0XHRcdGxvY2F0aW9uSGFzaCA9IGxvY2F0aW9uLmhhc2guc3Vic3RyaW5nKCAxICk7XG5cblx0XHRpZiAoIGFjdGl2ZSA9PT0gbnVsbCApIHtcblxuXHRcdFx0Ly8gY2hlY2sgdGhlIGZyYWdtZW50IGlkZW50aWZpZXIgaW4gdGhlIFVSTFxuXHRcdFx0aWYgKCBsb2NhdGlvbkhhc2ggKSB7XG5cdFx0XHRcdHRoaXMudGFicy5lYWNoKCBmdW5jdGlvbiggaSwgdGFiICkge1xuXHRcdFx0XHRcdGlmICggJCggdGFiICkuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKSA9PT0gbG9jYXRpb25IYXNoICkge1xuXHRcdFx0XHRcdFx0YWN0aXZlID0gaTtcblx0XHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gKTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gQ2hlY2sgZm9yIGEgdGFiIG1hcmtlZCBhY3RpdmUgdmlhIGEgY2xhc3Ncblx0XHRcdGlmICggYWN0aXZlID09PSBudWxsICkge1xuXHRcdFx0XHRhY3RpdmUgPSB0aGlzLnRhYnMuaW5kZXgoIHRoaXMudGFicy5maWx0ZXIoIFwiLnVpLXRhYnMtYWN0aXZlXCIgKSApO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBObyBhY3RpdmUgdGFiLCBzZXQgdG8gZmFsc2Vcblx0XHRcdGlmICggYWN0aXZlID09PSBudWxsIHx8IGFjdGl2ZSA9PT0gLTEgKSB7XG5cdFx0XHRcdGFjdGl2ZSA9IHRoaXMudGFicy5sZW5ndGggPyAwIDogZmFsc2U7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gSGFuZGxlIG51bWJlcnM6IG5lZ2F0aXZlLCBvdXQgb2YgcmFuZ2Vcblx0XHRpZiAoIGFjdGl2ZSAhPT0gZmFsc2UgKSB7XG5cdFx0XHRhY3RpdmUgPSB0aGlzLnRhYnMuaW5kZXgoIHRoaXMudGFicy5lcSggYWN0aXZlICkgKTtcblx0XHRcdGlmICggYWN0aXZlID09PSAtMSApIHtcblx0XHRcdFx0YWN0aXZlID0gY29sbGFwc2libGUgPyBmYWxzZSA6IDA7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gRG9uJ3QgYWxsb3cgY29sbGFwc2libGU6IGZhbHNlIGFuZCBhY3RpdmU6IGZhbHNlXG5cdFx0aWYgKCAhY29sbGFwc2libGUgJiYgYWN0aXZlID09PSBmYWxzZSAmJiB0aGlzLmFuY2hvcnMubGVuZ3RoICkge1xuXHRcdFx0YWN0aXZlID0gMDtcblx0XHR9XG5cblx0XHRyZXR1cm4gYWN0aXZlO1xuXHR9LFxuXG5cdF9nZXRDcmVhdGVFdmVudERhdGE6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB7XG5cdFx0XHR0YWI6IHRoaXMuYWN0aXZlLFxuXHRcdFx0cGFuZWw6ICF0aGlzLmFjdGl2ZS5sZW5ndGggPyAkKCkgOiB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGhpcy5hY3RpdmUgKVxuXHRcdH07XG5cdH0sXG5cblx0X3RhYktleWRvd246IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgZm9jdXNlZFRhYiA9ICQoICQudWkuc2FmZUFjdGl2ZUVsZW1lbnQoIHRoaXMuZG9jdW1lbnRbIDAgXSApICkuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRzZWxlY3RlZEluZGV4ID0gdGhpcy50YWJzLmluZGV4KCBmb2N1c2VkVGFiICksXG5cdFx0XHRnb2luZ0ZvcndhcmQgPSB0cnVlO1xuXG5cdFx0aWYgKCB0aGlzLl9oYW5kbGVQYWdlTmF2KCBldmVudCApICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdHN3aXRjaCAoIGV2ZW50LmtleUNvZGUgKSB7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuUklHSFQ6XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuRE9XTjpcblx0XHRcdHNlbGVjdGVkSW5kZXgrKztcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLlVQOlxuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkxFRlQ6XG5cdFx0XHRnb2luZ0ZvcndhcmQgPSBmYWxzZTtcblx0XHRcdHNlbGVjdGVkSW5kZXgtLTtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkVORDpcblx0XHRcdHNlbGVjdGVkSW5kZXggPSB0aGlzLmFuY2hvcnMubGVuZ3RoIC0gMTtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLkhPTUU6XG5cdFx0XHRzZWxlY3RlZEluZGV4ID0gMDtcblx0XHRcdGJyZWFrO1xuXHRcdGNhc2UgJC51aS5rZXlDb2RlLlNQQUNFOlxuXG5cdFx0XHQvLyBBY3RpdmF0ZSBvbmx5LCBubyBjb2xsYXBzaW5nXG5cdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0Y2xlYXJUaW1lb3V0KCB0aGlzLmFjdGl2YXRpbmcgKTtcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCBzZWxlY3RlZEluZGV4ICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuRU5URVI6XG5cblx0XHRcdC8vIFRvZ2dsZSAoY2FuY2VsIGRlbGF5ZWQgYWN0aXZhdGlvbiwgYWxsb3cgY29sbGFwc2luZylcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRjbGVhclRpbWVvdXQoIHRoaXMuYWN0aXZhdGluZyApO1xuXG5cdFx0XHQvLyBEZXRlcm1pbmUgaWYgd2Ugc2hvdWxkIGNvbGxhcHNlIG9yIGFjdGl2YXRlXG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggc2VsZWN0ZWRJbmRleCA9PT0gdGhpcy5vcHRpb25zLmFjdGl2ZSA/IGZhbHNlIDogc2VsZWN0ZWRJbmRleCApO1xuXHRcdFx0cmV0dXJuO1xuXHRcdGRlZmF1bHQ6XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gRm9jdXMgdGhlIGFwcHJvcHJpYXRlIHRhYiwgYmFzZWQgb24gd2hpY2gga2V5IHdhcyBwcmVzc2VkXG5cdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRjbGVhclRpbWVvdXQoIHRoaXMuYWN0aXZhdGluZyApO1xuXHRcdHNlbGVjdGVkSW5kZXggPSB0aGlzLl9mb2N1c05leHRUYWIoIHNlbGVjdGVkSW5kZXgsIGdvaW5nRm9yd2FyZCApO1xuXG5cdFx0Ly8gTmF2aWdhdGluZyB3aXRoIGNvbnRyb2wvY29tbWFuZCBrZXkgd2lsbCBwcmV2ZW50IGF1dG9tYXRpYyBhY3RpdmF0aW9uXG5cdFx0aWYgKCAhZXZlbnQuY3RybEtleSAmJiAhZXZlbnQubWV0YUtleSApIHtcblxuXHRcdFx0Ly8gVXBkYXRlIGFyaWEtc2VsZWN0ZWQgaW1tZWRpYXRlbHkgc28gdGhhdCBBVCB0aGluayB0aGUgdGFiIGlzIGFscmVhZHkgc2VsZWN0ZWQuXG5cdFx0XHQvLyBPdGhlcndpc2UgQVQgbWF5IGNvbmZ1c2UgdGhlIHVzZXIgYnkgc3RhdGluZyB0aGF0IHRoZXkgbmVlZCB0byBhY3RpdmF0ZSB0aGUgdGFiLFxuXHRcdFx0Ly8gYnV0IHRoZSB0YWIgd2lsbCBhbHJlYWR5IGJlIGFjdGl2YXRlZCBieSB0aGUgdGltZSB0aGUgYW5ub3VuY2VtZW50IGZpbmlzaGVzLlxuXHRcdFx0Zm9jdXNlZFRhYi5hdHRyKCBcImFyaWEtc2VsZWN0ZWRcIiwgXCJmYWxzZVwiICk7XG5cdFx0XHR0aGlzLnRhYnMuZXEoIHNlbGVjdGVkSW5kZXggKS5hdHRyKCBcImFyaWEtc2VsZWN0ZWRcIiwgXCJ0cnVlXCIgKTtcblxuXHRcdFx0dGhpcy5hY3RpdmF0aW5nID0gdGhpcy5fZGVsYXkoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR0aGlzLm9wdGlvbiggXCJhY3RpdmVcIiwgc2VsZWN0ZWRJbmRleCApO1xuXHRcdFx0fSwgdGhpcy5kZWxheSApO1xuXHRcdH1cblx0fSxcblxuXHRfcGFuZWxLZXlkb3duOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0aWYgKCB0aGlzLl9oYW5kbGVQYWdlTmF2KCBldmVudCApICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIEN0cmwrdXAgbW92ZXMgZm9jdXMgdG8gdGhlIGN1cnJlbnQgdGFiXG5cdFx0aWYgKCBldmVudC5jdHJsS2V5ICYmIGV2ZW50LmtleUNvZGUgPT09ICQudWkua2V5Q29kZS5VUCApIHtcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHR0aGlzLmFjdGl2ZS50cmlnZ2VyKCBcImZvY3VzXCIgKTtcblx0XHR9XG5cdH0sXG5cblx0Ly8gQWx0K3BhZ2UgdXAvZG93biBtb3ZlcyBmb2N1cyB0byB0aGUgcHJldmlvdXMvbmV4dCB0YWIgKGFuZCBhY3RpdmF0ZXMpXG5cdF9oYW5kbGVQYWdlTmF2OiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0aWYgKCBldmVudC5hbHRLZXkgJiYgZXZlbnQua2V5Q29kZSA9PT0gJC51aS5rZXlDb2RlLlBBR0VfVVAgKSB7XG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggdGhpcy5fZm9jdXNOZXh0VGFiKCB0aGlzLm9wdGlvbnMuYWN0aXZlIC0gMSwgZmFsc2UgKSApO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHRcdGlmICggZXZlbnQuYWx0S2V5ICYmIGV2ZW50LmtleUNvZGUgPT09ICQudWkua2V5Q29kZS5QQUdFX0RPV04gKSB7XG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggdGhpcy5fZm9jdXNOZXh0VGFiKCB0aGlzLm9wdGlvbnMuYWN0aXZlICsgMSwgdHJ1ZSApICk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdH0sXG5cblx0X2ZpbmROZXh0VGFiOiBmdW5jdGlvbiggaW5kZXgsIGdvaW5nRm9yd2FyZCApIHtcblx0XHR2YXIgbGFzdFRhYkluZGV4ID0gdGhpcy50YWJzLmxlbmd0aCAtIDE7XG5cblx0XHRmdW5jdGlvbiBjb25zdHJhaW4oKSB7XG5cdFx0XHRpZiAoIGluZGV4ID4gbGFzdFRhYkluZGV4ICkge1xuXHRcdFx0XHRpbmRleCA9IDA7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIGluZGV4IDwgMCApIHtcblx0XHRcdFx0aW5kZXggPSBsYXN0VGFiSW5kZXg7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gaW5kZXg7XG5cdFx0fVxuXG5cdFx0d2hpbGUgKCAkLmluQXJyYXkoIGNvbnN0cmFpbigpLCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKSAhPT0gLTEgKSB7XG5cdFx0XHRpbmRleCA9IGdvaW5nRm9yd2FyZCA/IGluZGV4ICsgMSA6IGluZGV4IC0gMTtcblx0XHR9XG5cblx0XHRyZXR1cm4gaW5kZXg7XG5cdH0sXG5cblx0X2ZvY3VzTmV4dFRhYjogZnVuY3Rpb24oIGluZGV4LCBnb2luZ0ZvcndhcmQgKSB7XG5cdFx0aW5kZXggPSB0aGlzLl9maW5kTmV4dFRhYiggaW5kZXgsIGdvaW5nRm9yd2FyZCApO1xuXHRcdHRoaXMudGFicy5lcSggaW5kZXggKS50cmlnZ2VyKCBcImZvY3VzXCIgKTtcblx0XHRyZXR1cm4gaW5kZXg7XG5cdH0sXG5cblx0X3NldE9wdGlvbjogZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0aWYgKCBrZXkgPT09IFwiYWN0aXZlXCIgKSB7XG5cblx0XHRcdC8vIF9hY3RpdmF0ZSgpIHdpbGwgaGFuZGxlIGludmFsaWQgdmFsdWVzIGFuZCB1cGRhdGUgdGhpcy5vcHRpb25zXG5cdFx0XHR0aGlzLl9hY3RpdmF0ZSggdmFsdWUgKTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHR0aGlzLl9zdXBlcigga2V5LCB2YWx1ZSApO1xuXG5cdFx0aWYgKCBrZXkgPT09IFwiY29sbGFwc2libGVcIiApIHtcblx0XHRcdHRoaXMuX3RvZ2dsZUNsYXNzKCBcInVpLXRhYnMtY29sbGFwc2libGVcIiwgbnVsbCwgdmFsdWUgKTtcblxuXHRcdFx0Ly8gU2V0dGluZyBjb2xsYXBzaWJsZTogZmFsc2Ugd2hpbGUgY29sbGFwc2VkOyBvcGVuIGZpcnN0IHBhbmVsXG5cdFx0XHRpZiAoICF2YWx1ZSAmJiB0aGlzLm9wdGlvbnMuYWN0aXZlID09PSBmYWxzZSApIHtcblx0XHRcdFx0dGhpcy5fYWN0aXZhdGUoIDAgKTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHRpZiAoIGtleSA9PT0gXCJldmVudFwiICkge1xuXHRcdFx0dGhpcy5fc2V0dXBFdmVudHMoIHZhbHVlICk7XG5cdFx0fVxuXG5cdFx0aWYgKCBrZXkgPT09IFwiaGVpZ2h0U3R5bGVcIiApIHtcblx0XHRcdHRoaXMuX3NldHVwSGVpZ2h0U3R5bGUoIHZhbHVlICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9zYW5pdGl6ZVNlbGVjdG9yOiBmdW5jdGlvbiggaGFzaCApIHtcblx0XHRyZXR1cm4gaGFzaCA/IGhhc2gucmVwbGFjZSggL1shXCIkJSYnKCkqKywuXFwvOjs8PT4/QFxcW1xcXVxcXmB7fH1+XS9nLCBcIlxcXFwkJlwiICkgOiBcIlwiO1xuXHR9LFxuXG5cdHJlZnJlc2g6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciBvcHRpb25zID0gdGhpcy5vcHRpb25zLFxuXHRcdFx0bGlzID0gdGhpcy50YWJsaXN0LmNoaWxkcmVuKCBcIjpoYXMoYVtocmVmXSlcIiApO1xuXG5cdFx0Ly8gR2V0IGRpc2FibGVkIHRhYnMgZnJvbSBjbGFzcyBhdHRyaWJ1dGUgZnJvbSBIVE1MXG5cdFx0Ly8gdGhpcyB3aWxsIGdldCBjb252ZXJ0ZWQgdG8gYSBib29sZWFuIGlmIG5lZWRlZCBpbiBfcmVmcmVzaCgpXG5cdFx0b3B0aW9ucy5kaXNhYmxlZCA9ICQubWFwKCBsaXMuZmlsdGVyKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICksIGZ1bmN0aW9uKCB0YWIgKSB7XG5cdFx0XHRyZXR1cm4gbGlzLmluZGV4KCB0YWIgKTtcblx0XHR9ICk7XG5cblx0XHR0aGlzLl9wcm9jZXNzVGFicygpO1xuXG5cdFx0Ly8gV2FzIGNvbGxhcHNlZCBvciBubyB0YWJzXG5cdFx0aWYgKCBvcHRpb25zLmFjdGl2ZSA9PT0gZmFsc2UgfHwgIXRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHRvcHRpb25zLmFjdGl2ZSA9IGZhbHNlO1xuXHRcdFx0dGhpcy5hY3RpdmUgPSAkKCk7XG5cblx0XHQvLyB3YXMgYWN0aXZlLCBidXQgYWN0aXZlIHRhYiBpcyBnb25lXG5cdFx0fSBlbHNlIGlmICggdGhpcy5hY3RpdmUubGVuZ3RoICYmICEkLmNvbnRhaW5zKCB0aGlzLnRhYmxpc3RbIDAgXSwgdGhpcy5hY3RpdmVbIDAgXSApICkge1xuXG5cdFx0XHQvLyBhbGwgcmVtYWluaW5nIHRhYnMgYXJlIGRpc2FibGVkXG5cdFx0XHRpZiAoIHRoaXMudGFicy5sZW5ndGggPT09IG9wdGlvbnMuZGlzYWJsZWQubGVuZ3RoICkge1xuXHRcdFx0XHRvcHRpb25zLmFjdGl2ZSA9IGZhbHNlO1xuXHRcdFx0XHR0aGlzLmFjdGl2ZSA9ICQoKTtcblxuXHRcdFx0Ly8gYWN0aXZhdGUgcHJldmlvdXMgdGFiXG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR0aGlzLl9hY3RpdmF0ZSggdGhpcy5fZmluZE5leHRUYWIoIE1hdGgubWF4KCAwLCBvcHRpb25zLmFjdGl2ZSAtIDEgKSwgZmFsc2UgKSApO1xuXHRcdFx0fVxuXG5cdFx0Ly8gd2FzIGFjdGl2ZSwgYWN0aXZlIHRhYiBzdGlsbCBleGlzdHNcblx0XHR9IGVsc2Uge1xuXG5cdFx0XHQvLyBtYWtlIHN1cmUgYWN0aXZlIGluZGV4IGlzIGNvcnJlY3Rcblx0XHRcdG9wdGlvbnMuYWN0aXZlID0gdGhpcy50YWJzLmluZGV4KCB0aGlzLmFjdGl2ZSApO1xuXHRcdH1cblxuXHRcdHRoaXMuX3JlZnJlc2goKTtcblx0fSxcblxuXHRfcmVmcmVzaDogZnVuY3Rpb24oKSB7XG5cdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApO1xuXHRcdHRoaXMuX3NldHVwRXZlbnRzKCB0aGlzLm9wdGlvbnMuZXZlbnQgKTtcblx0XHR0aGlzLl9zZXR1cEhlaWdodFN0eWxlKCB0aGlzLm9wdGlvbnMuaGVpZ2h0U3R5bGUgKTtcblxuXHRcdHRoaXMudGFicy5ub3QoIHRoaXMuYWN0aXZlICkuYXR0cigge1xuXHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwiZmFsc2VcIixcblx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcImZhbHNlXCIsXG5cdFx0XHR0YWJJbmRleDogLTFcblx0XHR9ICk7XG5cdFx0dGhpcy5wYW5lbHMubm90KCB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGhpcy5hY3RpdmUgKSApXG5cdFx0XHQuaGlkZSgpXG5cdFx0XHQuYXR0cigge1xuXHRcdFx0XHRcImFyaWEtaGlkZGVuXCI6IFwidHJ1ZVwiXG5cdFx0XHR9ICk7XG5cblx0XHQvLyBNYWtlIHN1cmUgb25lIHRhYiBpcyBpbiB0aGUgdGFiIG9yZGVyXG5cdFx0aWYgKCAhdGhpcy5hY3RpdmUubGVuZ3RoICkge1xuXHRcdFx0dGhpcy50YWJzLmVxKCAwICkuYXR0ciggXCJ0YWJJbmRleFwiLCAwICk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMuYWN0aXZlXG5cdFx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcInRydWVcIixcblx0XHRcdFx0XHR0YWJJbmRleDogMFxuXHRcdFx0XHR9ICk7XG5cdFx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy5hY3RpdmUsIFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXHRcdFx0dGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRoaXMuYWN0aXZlIClcblx0XHRcdFx0LnNob3coKVxuXHRcdFx0XHQuYXR0cigge1xuXHRcdFx0XHRcdFwiYXJpYS1oaWRkZW5cIjogXCJmYWxzZVwiXG5cdFx0XHRcdH0gKTtcblx0XHR9XG5cdH0sXG5cblx0X3Byb2Nlc3NUYWJzOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHRwcmV2VGFicyA9IHRoaXMudGFicyxcblx0XHRcdHByZXZBbmNob3JzID0gdGhpcy5hbmNob3JzLFxuXHRcdFx0cHJldlBhbmVscyA9IHRoaXMucGFuZWxzO1xuXG5cdFx0dGhpcy50YWJsaXN0ID0gdGhpcy5fZ2V0TGlzdCgpLmF0dHIoIFwicm9sZVwiLCBcInRhYmxpc3RcIiApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnRhYmxpc3QsIFwidWktdGFicy1uYXZcIixcblx0XHRcdFwidWktaGVscGVyLXJlc2V0IHVpLWhlbHBlci1jbGVhcmZpeCB1aS13aWRnZXQtaGVhZGVyXCIgKTtcblxuXHRcdC8vIFByZXZlbnQgdXNlcnMgZnJvbSBmb2N1c2luZyBkaXNhYmxlZCB0YWJzIHZpYSBjbGlja1xuXHRcdHRoaXMudGFibGlzdFxuXHRcdFx0Lm9uKCBcIm1vdXNlZG93blwiICsgdGhpcy5ldmVudE5hbWVzcGFjZSwgXCI+IGxpXCIsIGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0aWYgKCAkKCB0aGlzICkuaXMoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSApIHtcblx0XHRcdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IClcblxuXHRcdFx0Ly8gU3VwcG9ydDogSUUgPDlcblx0XHRcdC8vIFByZXZlbnRpbmcgdGhlIGRlZmF1bHQgYWN0aW9uIGluIG1vdXNlZG93biBkb2Vzbid0IHByZXZlbnQgSUVcblx0XHRcdC8vIGZyb20gZm9jdXNpbmcgdGhlIGVsZW1lbnQsIHNvIGlmIHRoZSBhbmNob3IgZ2V0cyBmb2N1c2VkLCBibHVyLlxuXHRcdFx0Ly8gV2UgZG9uJ3QgaGF2ZSB0byB3b3JyeSBhYm91dCBmb2N1c2luZyB0aGUgcHJldmlvdXNseSBmb2N1c2VkXG5cdFx0XHQvLyBlbGVtZW50IHNpbmNlIGNsaWNraW5nIG9uIGEgbm9uLWZvY3VzYWJsZSBlbGVtZW50IHNob3VsZCBmb2N1c1xuXHRcdFx0Ly8gdGhlIGJvZHkgYW55d2F5LlxuXHRcdFx0Lm9uKCBcImZvY3VzXCIgKyB0aGlzLmV2ZW50TmFtZXNwYWNlLCBcIi51aS10YWJzLWFuY2hvclwiLCBmdW5jdGlvbigpIHtcblx0XHRcdFx0aWYgKCAkKCB0aGlzICkuY2xvc2VzdCggXCJsaVwiICkuaXMoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSApIHtcblx0XHRcdFx0XHR0aGlzLmJsdXIoKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXG5cdFx0dGhpcy50YWJzID0gdGhpcy50YWJsaXN0LmZpbmQoIFwiPiBsaTpoYXMoYVtocmVmXSlcIiApXG5cdFx0XHQuYXR0cigge1xuXHRcdFx0XHRyb2xlOiBcInRhYlwiLFxuXHRcdFx0XHR0YWJJbmRleDogLTFcblx0XHRcdH0gKTtcblx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy50YWJzLCBcInVpLXRhYnMtdGFiXCIsIFwidWktc3RhdGUtZGVmYXVsdFwiICk7XG5cblx0XHR0aGlzLmFuY2hvcnMgPSB0aGlzLnRhYnMubWFwKCBmdW5jdGlvbigpIHtcblx0XHRcdHJldHVybiAkKCBcImFcIiwgdGhpcyApWyAwIF07XG5cdFx0fSApXG5cdFx0XHQuYXR0cigge1xuXHRcdFx0XHR0YWJJbmRleDogLTFcblx0XHRcdH0gKTtcblx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy5hbmNob3JzLCBcInVpLXRhYnMtYW5jaG9yXCIgKTtcblxuXHRcdHRoaXMucGFuZWxzID0gJCgpO1xuXG5cdFx0dGhpcy5hbmNob3JzLmVhY2goIGZ1bmN0aW9uKCBpLCBhbmNob3IgKSB7XG5cdFx0XHR2YXIgc2VsZWN0b3IsIHBhbmVsLCBwYW5lbElkLFxuXHRcdFx0XHRhbmNob3JJZCA9ICQoIGFuY2hvciApLnVuaXF1ZUlkKCkuYXR0ciggXCJpZFwiICksXG5cdFx0XHRcdHRhYiA9ICQoIGFuY2hvciApLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0XHRvcmlnaW5hbEFyaWFDb250cm9scyA9IHRhYi5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApO1xuXG5cdFx0XHQvLyBJbmxpbmUgdGFiXG5cdFx0XHRpZiAoIHRoYXQuX2lzTG9jYWwoIGFuY2hvciApICkge1xuXHRcdFx0XHRzZWxlY3RvciA9IGFuY2hvci5oYXNoO1xuXHRcdFx0XHRwYW5lbElkID0gc2VsZWN0b3Iuc3Vic3RyaW5nKCAxICk7XG5cdFx0XHRcdHBhbmVsID0gdGhhdC5lbGVtZW50LmZpbmQoIHRoYXQuX3Nhbml0aXplU2VsZWN0b3IoIHNlbGVjdG9yICkgKTtcblxuXHRcdFx0Ly8gcmVtb3RlIHRhYlxuXHRcdFx0fSBlbHNlIHtcblxuXHRcdFx0XHQvLyBJZiB0aGUgdGFiIGRvZXNuJ3QgYWxyZWFkeSBoYXZlIGFyaWEtY29udHJvbHMsXG5cdFx0XHRcdC8vIGdlbmVyYXRlIGFuIGlkIGJ5IHVzaW5nIGEgdGhyb3ctYXdheSBlbGVtZW50XG5cdFx0XHRcdHBhbmVsSWQgPSB0YWIuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKSB8fCAkKCB7fSApLnVuaXF1ZUlkKClbIDAgXS5pZDtcblx0XHRcdFx0c2VsZWN0b3IgPSBcIiNcIiArIHBhbmVsSWQ7XG5cdFx0XHRcdHBhbmVsID0gdGhhdC5lbGVtZW50LmZpbmQoIHNlbGVjdG9yICk7XG5cdFx0XHRcdGlmICggIXBhbmVsLmxlbmd0aCApIHtcblx0XHRcdFx0XHRwYW5lbCA9IHRoYXQuX2NyZWF0ZVBhbmVsKCBwYW5lbElkICk7XG5cdFx0XHRcdFx0cGFuZWwuaW5zZXJ0QWZ0ZXIoIHRoYXQucGFuZWxzWyBpIC0gMSBdIHx8IHRoYXQudGFibGlzdCApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHBhbmVsLmF0dHIoIFwiYXJpYS1saXZlXCIsIFwicG9saXRlXCIgKTtcblx0XHRcdH1cblxuXHRcdFx0aWYgKCBwYW5lbC5sZW5ndGggKSB7XG5cdFx0XHRcdHRoYXQucGFuZWxzID0gdGhhdC5wYW5lbHMuYWRkKCBwYW5lbCApO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBvcmlnaW5hbEFyaWFDb250cm9scyApIHtcblx0XHRcdFx0dGFiLmRhdGEoIFwidWktdGFicy1hcmlhLWNvbnRyb2xzXCIsIG9yaWdpbmFsQXJpYUNvbnRyb2xzICk7XG5cdFx0XHR9XG5cdFx0XHR0YWIuYXR0cigge1xuXHRcdFx0XHRcImFyaWEtY29udHJvbHNcIjogcGFuZWxJZCxcblx0XHRcdFx0XCJhcmlhLWxhYmVsbGVkYnlcIjogYW5jaG9ySWRcblx0XHRcdH0gKTtcblx0XHRcdHBhbmVsLmF0dHIoIFwiYXJpYS1sYWJlbGxlZGJ5XCIsIGFuY2hvcklkICk7XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5wYW5lbHMuYXR0ciggXCJyb2xlXCIsIFwidGFicGFuZWxcIiApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnBhbmVscywgXCJ1aS10YWJzLXBhbmVsXCIsIFwidWktd2lkZ2V0LWNvbnRlbnRcIiApO1xuXG5cdFx0Ly8gQXZvaWQgbWVtb3J5IGxlYWtzICgjMTAwNTYpXG5cdFx0aWYgKCBwcmV2VGFicyApIHtcblx0XHRcdHRoaXMuX29mZiggcHJldlRhYnMubm90KCB0aGlzLnRhYnMgKSApO1xuXHRcdFx0dGhpcy5fb2ZmKCBwcmV2QW5jaG9ycy5ub3QoIHRoaXMuYW5jaG9ycyApICk7XG5cdFx0XHR0aGlzLl9vZmYoIHByZXZQYW5lbHMubm90KCB0aGlzLnBhbmVscyApICk7XG5cdFx0fVxuXHR9LFxuXG5cdC8vIEFsbG93IG92ZXJyaWRpbmcgaG93IHRvIGZpbmQgdGhlIGxpc3QgZm9yIHJhcmUgdXNhZ2Ugc2NlbmFyaW9zICgjNzcxNSlcblx0X2dldExpc3Q6IGZ1bmN0aW9uKCkge1xuXHRcdHJldHVybiB0aGlzLnRhYmxpc3QgfHwgdGhpcy5lbGVtZW50LmZpbmQoIFwib2wsIHVsXCIgKS5lcSggMCApO1xuXHR9LFxuXG5cdF9jcmVhdGVQYW5lbDogZnVuY3Rpb24oIGlkICkge1xuXHRcdHJldHVybiAkKCBcIjxkaXY+XCIgKVxuXHRcdFx0LmF0dHIoIFwiaWRcIiwgaWQgKVxuXHRcdFx0LmRhdGEoIFwidWktdGFicy1kZXN0cm95XCIsIHRydWUgKTtcblx0fSxcblxuXHRfc2V0T3B0aW9uRGlzYWJsZWQ6IGZ1bmN0aW9uKCBkaXNhYmxlZCApIHtcblx0XHR2YXIgY3VycmVudEl0ZW0sIGxpLCBpO1xuXG5cdFx0aWYgKCBBcnJheS5pc0FycmF5KCBkaXNhYmxlZCApICkge1xuXHRcdFx0aWYgKCAhZGlzYWJsZWQubGVuZ3RoICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9IGZhbHNlO1xuXHRcdFx0fSBlbHNlIGlmICggZGlzYWJsZWQubGVuZ3RoID09PSB0aGlzLmFuY2hvcnMubGVuZ3RoICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9IHRydWU7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gRGlzYWJsZSB0YWJzXG5cdFx0Zm9yICggaSA9IDA7ICggbGkgPSB0aGlzLnRhYnNbIGkgXSApOyBpKysgKSB7XG5cdFx0XHRjdXJyZW50SXRlbSA9ICQoIGxpICk7XG5cdFx0XHRpZiAoIGRpc2FibGVkID09PSB0cnVlIHx8ICQuaW5BcnJheSggaSwgZGlzYWJsZWQgKSAhPT0gLTEgKSB7XG5cdFx0XHRcdGN1cnJlbnRJdGVtLmF0dHIoIFwiYXJpYS1kaXNhYmxlZFwiLCBcInRydWVcIiApO1xuXHRcdFx0XHR0aGlzLl9hZGRDbGFzcyggY3VycmVudEl0ZW0sIG51bGwsIFwidWktc3RhdGUtZGlzYWJsZWRcIiApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Y3VycmVudEl0ZW0ucmVtb3ZlQXR0ciggXCJhcmlhLWRpc2FibGVkXCIgKTtcblx0XHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIGN1cnJlbnRJdGVtLCBudWxsLCBcInVpLXN0YXRlLWRpc2FibGVkXCIgKTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHR0aGlzLm9wdGlvbnMuZGlzYWJsZWQgPSBkaXNhYmxlZDtcblxuXHRcdHRoaXMuX3RvZ2dsZUNsYXNzKCB0aGlzLndpZGdldCgpLCB0aGlzLndpZGdldEZ1bGxOYW1lICsgXCItZGlzYWJsZWRcIiwgbnVsbCxcblx0XHRcdGRpc2FibGVkID09PSB0cnVlICk7XG5cdH0sXG5cblx0X3NldHVwRXZlbnRzOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIGV2ZW50cyA9IHt9O1xuXHRcdGlmICggZXZlbnQgKSB7XG5cdFx0XHQkLmVhY2goIGV2ZW50LnNwbGl0KCBcIiBcIiApLCBmdW5jdGlvbiggaW5kZXgsIGV2ZW50TmFtZSApIHtcblx0XHRcdFx0ZXZlbnRzWyBldmVudE5hbWUgXSA9IFwiX2V2ZW50SGFuZGxlclwiO1xuXHRcdFx0fSApO1xuXHRcdH1cblxuXHRcdHRoaXMuX29mZiggdGhpcy5hbmNob3JzLmFkZCggdGhpcy50YWJzICkuYWRkKCB0aGlzLnBhbmVscyApICk7XG5cblx0XHQvLyBBbHdheXMgcHJldmVudCB0aGUgZGVmYXVsdCBhY3Rpb24sIGV2ZW4gd2hlbiBkaXNhYmxlZFxuXHRcdHRoaXMuX29uKCB0cnVlLCB0aGlzLmFuY2hvcnMsIHtcblx0XHRcdGNsaWNrOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHRcdHRoaXMuX29uKCB0aGlzLmFuY2hvcnMsIGV2ZW50cyApO1xuXHRcdHRoaXMuX29uKCB0aGlzLnRhYnMsIHsga2V5ZG93bjogXCJfdGFiS2V5ZG93blwiIH0gKTtcblx0XHR0aGlzLl9vbiggdGhpcy5wYW5lbHMsIHsga2V5ZG93bjogXCJfcGFuZWxLZXlkb3duXCIgfSApO1xuXG5cdFx0dGhpcy5fZm9jdXNhYmxlKCB0aGlzLnRhYnMgKTtcblx0XHR0aGlzLl9ob3ZlcmFibGUoIHRoaXMudGFicyApO1xuXHR9LFxuXG5cdF9zZXR1cEhlaWdodFN0eWxlOiBmdW5jdGlvbiggaGVpZ2h0U3R5bGUgKSB7XG5cdFx0dmFyIG1heEhlaWdodCxcblx0XHRcdHBhcmVudCA9IHRoaXMuZWxlbWVudC5wYXJlbnQoKTtcblxuXHRcdGlmICggaGVpZ2h0U3R5bGUgPT09IFwiZmlsbFwiICkge1xuXHRcdFx0bWF4SGVpZ2h0ID0gcGFyZW50LmhlaWdodCgpO1xuXHRcdFx0bWF4SGVpZ2h0IC09IHRoaXMuZWxlbWVudC5vdXRlckhlaWdodCgpIC0gdGhpcy5lbGVtZW50LmhlaWdodCgpO1xuXG5cdFx0XHR0aGlzLmVsZW1lbnQuc2libGluZ3MoIFwiOnZpc2libGVcIiApLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR2YXIgZWxlbSA9ICQoIHRoaXMgKSxcblx0XHRcdFx0XHRwb3NpdGlvbiA9IGVsZW0uY3NzKCBcInBvc2l0aW9uXCIgKTtcblxuXHRcdFx0XHRpZiAoIHBvc2l0aW9uID09PSBcImFic29sdXRlXCIgfHwgcG9zaXRpb24gPT09IFwiZml4ZWRcIiApIHtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0bWF4SGVpZ2h0IC09IGVsZW0ub3V0ZXJIZWlnaHQoIHRydWUgKTtcblx0XHRcdH0gKTtcblxuXHRcdFx0dGhpcy5lbGVtZW50LmNoaWxkcmVuKCkubm90KCB0aGlzLnBhbmVscyApLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRtYXhIZWlnaHQgLT0gJCggdGhpcyApLm91dGVySGVpZ2h0KCB0cnVlICk7XG5cdFx0XHR9ICk7XG5cblx0XHRcdHRoaXMucGFuZWxzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHQkKCB0aGlzICkuaGVpZ2h0KCBNYXRoLm1heCggMCwgbWF4SGVpZ2h0IC1cblx0XHRcdFx0XHQkKCB0aGlzICkuaW5uZXJIZWlnaHQoKSArICQoIHRoaXMgKS5oZWlnaHQoKSApICk7XG5cdFx0XHR9IClcblx0XHRcdFx0LmNzcyggXCJvdmVyZmxvd1wiLCBcImF1dG9cIiApO1xuXHRcdH0gZWxzZSBpZiAoIGhlaWdodFN0eWxlID09PSBcImF1dG9cIiApIHtcblx0XHRcdG1heEhlaWdodCA9IDA7XG5cdFx0XHR0aGlzLnBhbmVscy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0bWF4SGVpZ2h0ID0gTWF0aC5tYXgoIG1heEhlaWdodCwgJCggdGhpcyApLmhlaWdodCggXCJcIiApLmhlaWdodCgpICk7XG5cdFx0XHR9ICkuaGVpZ2h0KCBtYXhIZWlnaHQgKTtcblx0XHR9XG5cdH0sXG5cblx0X2V2ZW50SGFuZGxlcjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciBvcHRpb25zID0gdGhpcy5vcHRpb25zLFxuXHRcdFx0YWN0aXZlID0gdGhpcy5hY3RpdmUsXG5cdFx0XHRhbmNob3IgPSAkKCBldmVudC5jdXJyZW50VGFyZ2V0ICksXG5cdFx0XHR0YWIgPSBhbmNob3IuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRjbGlja2VkSXNBY3RpdmUgPSB0YWJbIDAgXSA9PT0gYWN0aXZlWyAwIF0sXG5cdFx0XHRjb2xsYXBzaW5nID0gY2xpY2tlZElzQWN0aXZlICYmIG9wdGlvbnMuY29sbGFwc2libGUsXG5cdFx0XHR0b1Nob3cgPSBjb2xsYXBzaW5nID8gJCgpIDogdGhpcy5fZ2V0UGFuZWxGb3JUYWIoIHRhYiApLFxuXHRcdFx0dG9IaWRlID0gIWFjdGl2ZS5sZW5ndGggPyAkKCkgOiB0aGlzLl9nZXRQYW5lbEZvclRhYiggYWN0aXZlICksXG5cdFx0XHRldmVudERhdGEgPSB7XG5cdFx0XHRcdG9sZFRhYjogYWN0aXZlLFxuXHRcdFx0XHRvbGRQYW5lbDogdG9IaWRlLFxuXHRcdFx0XHRuZXdUYWI6IGNvbGxhcHNpbmcgPyAkKCkgOiB0YWIsXG5cdFx0XHRcdG5ld1BhbmVsOiB0b1Nob3dcblx0XHRcdH07XG5cblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG5cdFx0aWYgKCB0YWIuaGFzQ2xhc3MoIFwidWktc3RhdGUtZGlzYWJsZWRcIiApIHx8XG5cblx0XHRcdFx0Ly8gdGFiIGlzIGFscmVhZHkgbG9hZGluZ1xuXHRcdFx0XHR0YWIuaGFzQ2xhc3MoIFwidWktdGFicy1sb2FkaW5nXCIgKSB8fFxuXG5cdFx0XHRcdC8vIGNhbid0IHN3aXRjaCBkdXJuaW5nIGFuIGFuaW1hdGlvblxuXHRcdFx0XHR0aGlzLnJ1bm5pbmcgfHxcblxuXHRcdFx0XHQvLyBjbGljayBvbiBhY3RpdmUgaGVhZGVyLCBidXQgbm90IGNvbGxhcHNpYmxlXG5cdFx0XHRcdCggY2xpY2tlZElzQWN0aXZlICYmICFvcHRpb25zLmNvbGxhcHNpYmxlICkgfHxcblxuXHRcdFx0XHQvLyBhbGxvdyBjYW5jZWxpbmcgYWN0aXZhdGlvblxuXHRcdFx0XHQoIHRoaXMuX3RyaWdnZXIoIFwiYmVmb3JlQWN0aXZhdGVcIiwgZXZlbnQsIGV2ZW50RGF0YSApID09PSBmYWxzZSApICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdG9wdGlvbnMuYWN0aXZlID0gY29sbGFwc2luZyA/IGZhbHNlIDogdGhpcy50YWJzLmluZGV4KCB0YWIgKTtcblxuXHRcdHRoaXMuYWN0aXZlID0gY2xpY2tlZElzQWN0aXZlID8gJCgpIDogdGFiO1xuXHRcdGlmICggdGhpcy54aHIgKSB7XG5cdFx0XHR0aGlzLnhoci5hYm9ydCgpO1xuXHRcdH1cblxuXHRcdGlmICggIXRvSGlkZS5sZW5ndGggJiYgIXRvU2hvdy5sZW5ndGggKSB7XG5cdFx0XHQkLmVycm9yKCBcImpRdWVyeSBVSSBUYWJzOiBNaXNtYXRjaGluZyBmcmFnbWVudCBpZGVudGlmaWVyLlwiICk7XG5cdFx0fVxuXG5cdFx0aWYgKCB0b1Nob3cubGVuZ3RoICkge1xuXHRcdFx0dGhpcy5sb2FkKCB0aGlzLnRhYnMuaW5kZXgoIHRhYiApLCBldmVudCApO1xuXHRcdH1cblx0XHR0aGlzLl90b2dnbGUoIGV2ZW50LCBldmVudERhdGEgKTtcblx0fSxcblxuXHQvLyBIYW5kbGVzIHNob3cvaGlkZSBmb3Igc2VsZWN0aW5nIHRhYnNcblx0X3RvZ2dsZTogZnVuY3Rpb24oIGV2ZW50LCBldmVudERhdGEgKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzLFxuXHRcdFx0dG9TaG93ID0gZXZlbnREYXRhLm5ld1BhbmVsLFxuXHRcdFx0dG9IaWRlID0gZXZlbnREYXRhLm9sZFBhbmVsO1xuXG5cdFx0dGhpcy5ydW5uaW5nID0gdHJ1ZTtcblxuXHRcdGZ1bmN0aW9uIGNvbXBsZXRlKCkge1xuXHRcdFx0dGhhdC5ydW5uaW5nID0gZmFsc2U7XG5cdFx0XHR0aGF0Ll90cmlnZ2VyKCBcImFjdGl2YXRlXCIsIGV2ZW50LCBldmVudERhdGEgKTtcblx0XHR9XG5cblx0XHRmdW5jdGlvbiBzaG93KCkge1xuXHRcdFx0dGhhdC5fYWRkQ2xhc3MoIGV2ZW50RGF0YS5uZXdUYWIuY2xvc2VzdCggXCJsaVwiICksIFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXG5cdFx0XHRpZiAoIHRvU2hvdy5sZW5ndGggJiYgdGhhdC5vcHRpb25zLnNob3cgKSB7XG5cdFx0XHRcdHRoYXQuX3Nob3coIHRvU2hvdywgdGhhdC5vcHRpb25zLnNob3csIGNvbXBsZXRlICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR0b1Nob3cuc2hvdygpO1xuXHRcdFx0XHRjb21wbGV0ZSgpO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdC8vIFN0YXJ0IG91dCBieSBoaWRpbmcsIHRoZW4gc2hvd2luZywgdGhlbiBjb21wbGV0aW5nXG5cdFx0aWYgKCB0b0hpZGUubGVuZ3RoICYmIHRoaXMub3B0aW9ucy5oaWRlICkge1xuXHRcdFx0dGhpcy5faGlkZSggdG9IaWRlLCB0aGlzLm9wdGlvbnMuaGlkZSwgZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHRoYXQuX3JlbW92ZUNsYXNzKCBldmVudERhdGEub2xkVGFiLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0XHRcdFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXHRcdFx0XHRzaG93KCk7XG5cdFx0XHR9ICk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCBldmVudERhdGEub2xkVGFiLmNsb3Nlc3QoIFwibGlcIiApLFxuXHRcdFx0XHRcInVpLXRhYnMtYWN0aXZlXCIsIFwidWktc3RhdGUtYWN0aXZlXCIgKTtcblx0XHRcdHRvSGlkZS5oaWRlKCk7XG5cdFx0XHRzaG93KCk7XG5cdFx0fVxuXG5cdFx0dG9IaWRlLmF0dHIoIFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIgKTtcblx0XHRldmVudERhdGEub2xkVGFiLmF0dHIoIHtcblx0XHRcdFwiYXJpYS1zZWxlY3RlZFwiOiBcImZhbHNlXCIsXG5cdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJmYWxzZVwiXG5cdFx0fSApO1xuXG5cdFx0Ly8gSWYgd2UncmUgc3dpdGNoaW5nIHRhYnMsIHJlbW92ZSB0aGUgb2xkIHRhYiBmcm9tIHRoZSB0YWIgb3JkZXIuXG5cdFx0Ly8gSWYgd2UncmUgb3BlbmluZyBmcm9tIGNvbGxhcHNlZCBzdGF0ZSwgcmVtb3ZlIHRoZSBwcmV2aW91cyB0YWIgZnJvbSB0aGUgdGFiIG9yZGVyLlxuXHRcdC8vIElmIHdlJ3JlIGNvbGxhcHNpbmcsIHRoZW4ga2VlcCB0aGUgY29sbGFwc2luZyB0YWIgaW4gdGhlIHRhYiBvcmRlci5cblx0XHRpZiAoIHRvU2hvdy5sZW5ndGggJiYgdG9IaWRlLmxlbmd0aCApIHtcblx0XHRcdGV2ZW50RGF0YS5vbGRUYWIuYXR0ciggXCJ0YWJJbmRleFwiLCAtMSApO1xuXHRcdH0gZWxzZSBpZiAoIHRvU2hvdy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLnRhYnMuZmlsdGVyKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0cmV0dXJuICQoIHRoaXMgKS5hdHRyKCBcInRhYkluZGV4XCIgKSA9PT0gMDtcblx0XHRcdH0gKVxuXHRcdFx0XHQuYXR0ciggXCJ0YWJJbmRleFwiLCAtMSApO1xuXHRcdH1cblxuXHRcdHRvU2hvdy5hdHRyKCBcImFyaWEtaGlkZGVuXCIsIFwiZmFsc2VcIiApO1xuXHRcdGV2ZW50RGF0YS5uZXdUYWIuYXR0cigge1xuXHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0dGFiSW5kZXg6IDBcblx0XHR9ICk7XG5cdH0sXG5cblx0X2FjdGl2YXRlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0dmFyIGFuY2hvcixcblx0XHRcdGFjdGl2ZSA9IHRoaXMuX2ZpbmRBY3RpdmUoIGluZGV4ICk7XG5cblx0XHQvLyBUcnlpbmcgdG8gYWN0aXZhdGUgdGhlIGFscmVhZHkgYWN0aXZlIHBhbmVsXG5cdFx0aWYgKCBhY3RpdmVbIDAgXSA9PT0gdGhpcy5hY3RpdmVbIDAgXSApIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBUcnlpbmcgdG8gY29sbGFwc2UsIHNpbXVsYXRlIGEgY2xpY2sgb24gdGhlIGN1cnJlbnQgYWN0aXZlIGhlYWRlclxuXHRcdGlmICggIWFjdGl2ZS5sZW5ndGggKSB7XG5cdFx0XHRhY3RpdmUgPSB0aGlzLmFjdGl2ZTtcblx0XHR9XG5cblx0XHRhbmNob3IgPSBhY3RpdmUuZmluZCggXCIudWktdGFicy1hbmNob3JcIiApWyAwIF07XG5cdFx0dGhpcy5fZXZlbnRIYW5kbGVyKCB7XG5cdFx0XHR0YXJnZXQ6IGFuY2hvcixcblx0XHRcdGN1cnJlbnRUYXJnZXQ6IGFuY2hvcixcblx0XHRcdHByZXZlbnREZWZhdWx0OiAkLm5vb3Bcblx0XHR9ICk7XG5cdH0sXG5cblx0X2ZpbmRBY3RpdmU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHRyZXR1cm4gaW5kZXggPT09IGZhbHNlID8gJCgpIDogdGhpcy50YWJzLmVxKCBpbmRleCApO1xuXHR9LFxuXG5cdF9nZXRJbmRleDogZnVuY3Rpb24oIGluZGV4ICkge1xuXG5cdFx0Ly8gbWV0YS1mdW5jdGlvbiB0byBnaXZlIHVzZXJzIG9wdGlvbiB0byBwcm92aWRlIGEgaHJlZiBzdHJpbmcgaW5zdGVhZCBvZiBhIG51bWVyaWNhbCBpbmRleC5cblx0XHRpZiAoIHR5cGVvZiBpbmRleCA9PT0gXCJzdHJpbmdcIiApIHtcblx0XHRcdGluZGV4ID0gdGhpcy5hbmNob3JzLmluZGV4KCB0aGlzLmFuY2hvcnMuZmlsdGVyKCBcIltocmVmJD0nXCIgK1xuXHRcdFx0XHQkLmVzY2FwZVNlbGVjdG9yKCBpbmRleCApICsgXCInXVwiICkgKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gaW5kZXg7XG5cdH0sXG5cblx0X2Rlc3Ryb3k6IGZ1bmN0aW9uKCkge1xuXHRcdGlmICggdGhpcy54aHIgKSB7XG5cdFx0XHR0aGlzLnhoci5hYm9ydCgpO1xuXHRcdH1cblxuXHRcdHRoaXMudGFibGlzdFxuXHRcdFx0LnJlbW92ZUF0dHIoIFwicm9sZVwiIClcblx0XHRcdC5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKTtcblxuXHRcdHRoaXMuYW5jaG9yc1xuXHRcdFx0LnJlbW92ZUF0dHIoIFwicm9sZSB0YWJJbmRleFwiIClcblx0XHRcdC5yZW1vdmVVbmlxdWVJZCgpO1xuXG5cdFx0dGhpcy50YWJzLmFkZCggdGhpcy5wYW5lbHMgKS5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdGlmICggJC5kYXRhKCB0aGlzLCBcInVpLXRhYnMtZGVzdHJveVwiICkgKSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5yZW1vdmUoKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5yZW1vdmVBdHRyKCBcInJvbGUgdGFiSW5kZXggXCIgK1xuXHRcdFx0XHRcdFwiYXJpYS1saXZlIGFyaWEtYnVzeSBhcmlhLXNlbGVjdGVkIGFyaWEtbGFiZWxsZWRieSBhcmlhLWhpZGRlbiBhcmlhLWV4cGFuZGVkXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cblx0XHR0aGlzLnRhYnMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHR2YXIgbGkgPSAkKCB0aGlzICksXG5cdFx0XHRcdHByZXYgPSBsaS5kYXRhKCBcInVpLXRhYnMtYXJpYS1jb250cm9sc1wiICk7XG5cdFx0XHRpZiAoIHByZXYgKSB7XG5cdFx0XHRcdGxpXG5cdFx0XHRcdFx0LmF0dHIoIFwiYXJpYS1jb250cm9sc1wiLCBwcmV2IClcblx0XHRcdFx0XHQucmVtb3ZlRGF0YSggXCJ1aS10YWJzLWFyaWEtY29udHJvbHNcIiApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0bGkucmVtb3ZlQXR0ciggXCJhcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cblx0XHR0aGlzLnBhbmVscy5zaG93KCk7XG5cblx0XHRpZiAoIHRoaXMub3B0aW9ucy5oZWlnaHRTdHlsZSAhPT0gXCJjb250ZW50XCIgKSB7XG5cdFx0XHR0aGlzLnBhbmVscy5jc3MoIFwiaGVpZ2h0XCIsIFwiXCIgKTtcblx0XHR9XG5cdH0sXG5cblx0ZW5hYmxlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0dmFyIGRpc2FibGVkID0gdGhpcy5vcHRpb25zLmRpc2FibGVkO1xuXHRcdGlmICggZGlzYWJsZWQgPT09IGZhbHNlICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdGlmICggaW5kZXggPT09IHVuZGVmaW5lZCApIHtcblx0XHRcdGRpc2FibGVkID0gZmFsc2U7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGluZGV4ID0gdGhpcy5fZ2V0SW5kZXgoIGluZGV4ICk7XG5cdFx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIGRpc2FibGVkICkgKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gJC5tYXAoIGRpc2FibGVkLCBmdW5jdGlvbiggbnVtICkge1xuXHRcdFx0XHRcdHJldHVybiBudW0gIT09IGluZGV4ID8gbnVtIDogbnVsbDtcblx0XHRcdFx0fSApO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSAkLm1hcCggdGhpcy50YWJzLCBmdW5jdGlvbiggbGksIG51bSApIHtcblx0XHRcdFx0XHRyZXR1cm4gbnVtICE9PSBpbmRleCA/IG51bSA6IG51bGw7XG5cdFx0XHRcdH0gKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIGRpc2FibGVkICk7XG5cdH0sXG5cblx0ZGlzYWJsZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHZhciBkaXNhYmxlZCA9IHRoaXMub3B0aW9ucy5kaXNhYmxlZDtcblx0XHRpZiAoIGRpc2FibGVkID09PSB0cnVlICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdGlmICggaW5kZXggPT09IHVuZGVmaW5lZCApIHtcblx0XHRcdGRpc2FibGVkID0gdHJ1ZTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0aW5kZXggPSB0aGlzLl9nZXRJbmRleCggaW5kZXggKTtcblx0XHRcdGlmICggJC5pbkFycmF5KCBpbmRleCwgZGlzYWJsZWQgKSAhPT0gLTEgKSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGlmICggQXJyYXkuaXNBcnJheSggZGlzYWJsZWQgKSApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSAkLm1lcmdlKCBbIGluZGV4IF0sIGRpc2FibGVkICkuc29ydCgpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSBbIGluZGV4IF07XG5cdFx0XHR9XG5cdFx0fVxuXHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCBkaXNhYmxlZCApO1xuXHR9LFxuXG5cdGxvYWQ6IGZ1bmN0aW9uKCBpbmRleCwgZXZlbnQgKSB7XG5cdFx0aW5kZXggPSB0aGlzLl9nZXRJbmRleCggaW5kZXggKTtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHR0YWIgPSB0aGlzLnRhYnMuZXEoIGluZGV4ICksXG5cdFx0XHRhbmNob3IgPSB0YWIuZmluZCggXCIudWktdGFicy1hbmNob3JcIiApLFxuXHRcdFx0cGFuZWwgPSB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGFiICksXG5cdFx0XHRldmVudERhdGEgPSB7XG5cdFx0XHRcdHRhYjogdGFiLFxuXHRcdFx0XHRwYW5lbDogcGFuZWxcblx0XHRcdH0sXG5cdFx0XHRjb21wbGV0ZSA9IGZ1bmN0aW9uKCBqcVhIUiwgc3RhdHVzICkge1xuXHRcdFx0XHRpZiAoIHN0YXR1cyA9PT0gXCJhYm9ydFwiICkge1xuXHRcdFx0XHRcdHRoYXQucGFuZWxzLnN0b3AoIGZhbHNlLCB0cnVlICk7XG5cdFx0XHRcdH1cblxuXHRcdFx0XHR0aGF0Ll9yZW1vdmVDbGFzcyggdGFiLCBcInVpLXRhYnMtbG9hZGluZ1wiICk7XG5cdFx0XHRcdHBhbmVsLnJlbW92ZUF0dHIoIFwiYXJpYS1idXN5XCIgKTtcblxuXHRcdFx0XHRpZiAoIGpxWEhSID09PSB0aGF0LnhociApIHtcblx0XHRcdFx0XHRkZWxldGUgdGhhdC54aHI7XG5cdFx0XHRcdH1cblx0XHRcdH07XG5cblx0XHQvLyBOb3QgcmVtb3RlXG5cdFx0aWYgKCB0aGlzLl9pc0xvY2FsKCBhbmNob3JbIDAgXSApICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdHRoaXMueGhyID0gJC5hamF4KCB0aGlzLl9hamF4U2V0dGluZ3MoIGFuY2hvciwgZXZlbnQsIGV2ZW50RGF0YSApICk7XG5cblx0XHQvLyBTdXBwb3J0OiBqUXVlcnkgPDEuOFxuXHRcdC8vIGpRdWVyeSA8MS44IHJldHVybnMgZmFsc2UgaWYgdGhlIHJlcXVlc3QgaXMgY2FuY2VsZWQgaW4gYmVmb3JlU2VuZCxcblx0XHQvLyBidXQgYXMgb2YgMS44LCAkLmFqYXgoKSBhbHdheXMgcmV0dXJucyBhIGpxWEhSIG9iamVjdC5cblx0XHRpZiAoIHRoaXMueGhyICYmIHRoaXMueGhyLnN0YXR1c1RleHQgIT09IFwiY2FuY2VsZWRcIiApIHtcblx0XHRcdHRoaXMuX2FkZENsYXNzKCB0YWIsIFwidWktdGFicy1sb2FkaW5nXCIgKTtcblx0XHRcdHBhbmVsLmF0dHIoIFwiYXJpYS1idXN5XCIsIFwidHJ1ZVwiICk7XG5cblx0XHRcdHRoaXMueGhyXG5cdFx0XHRcdC5kb25lKCBmdW5jdGlvbiggcmVzcG9uc2UsIHN0YXR1cywganFYSFIgKSB7XG5cblx0XHRcdFx0XHQvLyBzdXBwb3J0OiBqUXVlcnkgPDEuOFxuXHRcdFx0XHRcdC8vIGh0dHA6Ly9idWdzLmpxdWVyeS5jb20vdGlja2V0LzExNzc4XG5cdFx0XHRcdFx0c2V0VGltZW91dCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdFx0XHRwYW5lbC5odG1sKCByZXNwb25zZSApO1xuXHRcdFx0XHRcdFx0dGhhdC5fdHJpZ2dlciggXCJsb2FkXCIsIGV2ZW50LCBldmVudERhdGEgKTtcblxuXHRcdFx0XHRcdFx0Y29tcGxldGUoIGpxWEhSLCBzdGF0dXMgKTtcblx0XHRcdFx0XHR9LCAxICk7XG5cdFx0XHRcdH0gKVxuXHRcdFx0XHQuZmFpbCggZnVuY3Rpb24oIGpxWEhSLCBzdGF0dXMgKSB7XG5cblx0XHRcdFx0XHQvLyBzdXBwb3J0OiBqUXVlcnkgPDEuOFxuXHRcdFx0XHRcdC8vIGh0dHA6Ly9idWdzLmpxdWVyeS5jb20vdGlja2V0LzExNzc4XG5cdFx0XHRcdFx0c2V0VGltZW91dCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdFx0XHRjb21wbGV0ZSgganFYSFIsIHN0YXR1cyApO1xuXHRcdFx0XHRcdH0sIDEgKTtcblx0XHRcdFx0fSApO1xuXHRcdH1cblx0fSxcblxuXHRfYWpheFNldHRpbmdzOiBmdW5jdGlvbiggYW5jaG9yLCBldmVudCwgZXZlbnREYXRhICkge1xuXHRcdHZhciB0aGF0ID0gdGhpcztcblx0XHRyZXR1cm4ge1xuXG5cdFx0XHQvLyBTdXBwb3J0OiBJRSA8MTEgb25seVxuXHRcdFx0Ly8gU3RyaXAgYW55IGhhc2ggdGhhdCBleGlzdHMgdG8gcHJldmVudCBlcnJvcnMgd2l0aCB0aGUgQWpheCByZXF1ZXN0XG5cdFx0XHR1cmw6IGFuY2hvci5hdHRyKCBcImhyZWZcIiApLnJlcGxhY2UoIC8jLiokLywgXCJcIiApLFxuXHRcdFx0YmVmb3JlU2VuZDogZnVuY3Rpb24oIGpxWEhSLCBzZXR0aW5ncyApIHtcblx0XHRcdFx0cmV0dXJuIHRoYXQuX3RyaWdnZXIoIFwiYmVmb3JlTG9hZFwiLCBldmVudCxcblx0XHRcdFx0XHQkLmV4dGVuZCggeyBqcVhIUjoganFYSFIsIGFqYXhTZXR0aW5nczogc2V0dGluZ3MgfSwgZXZlbnREYXRhICkgKTtcblx0XHRcdH1cblx0XHR9O1xuXHR9LFxuXG5cdF9nZXRQYW5lbEZvclRhYjogZnVuY3Rpb24oIHRhYiApIHtcblx0XHR2YXIgaWQgPSAkKCB0YWIgKS5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApO1xuXHRcdHJldHVybiB0aGlzLmVsZW1lbnQuZmluZCggdGhpcy5fc2FuaXRpemVTZWxlY3RvciggXCIjXCIgKyBpZCApICk7XG5cdH1cbn0gKTtcblxuLy8gREVQUkVDQVRFRFxuLy8gVE9ETzogU3dpdGNoIHJldHVybiBiYWNrIHRvIHdpZGdldCBkZWNsYXJhdGlvbiBhdCB0b3Agb2YgZmlsZSB3aGVuIHRoaXMgaXMgcmVtb3ZlZFxuaWYgKCAkLnVpQmFja0NvbXBhdCAhPT0gZmFsc2UgKSB7XG5cblx0Ly8gQmFja2NvbXBhdCBmb3IgdWktdGFiIGNsYXNzIChub3cgdWktdGFicy10YWIpXG5cdCQud2lkZ2V0KCBcInVpLnRhYnNcIiwgJC51aS50YWJzLCB7XG5cdFx0X3Byb2Nlc3NUYWJzOiBmdW5jdGlvbigpIHtcblx0XHRcdHRoaXMuX3N1cGVyQXBwbHkoIGFyZ3VtZW50cyApO1xuXHRcdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMudGFicywgXCJ1aS10YWJcIiApO1xuXHRcdH1cblx0fSApO1xufVxuXG5yZXR1cm4gJC51aS50YWJzO1xuXG59ICk7XG4iLCIvKiEgbnBtLmltL29iamVjdC1maXQtaW1hZ2VzIDMuMi40ICovXG4ndXNlIHN0cmljdCc7XG5cbnZhciBPRkkgPSAnYmZyZWQtaXQ6b2JqZWN0LWZpdC1pbWFnZXMnO1xudmFyIHByb3BSZWdleCA9IC8ob2JqZWN0LWZpdHxvYmplY3QtcG9zaXRpb24pXFxzKjpcXHMqKFstLlxcd1xccyVdKykvZztcbnZhciB0ZXN0SW1nID0gdHlwZW9mIEltYWdlID09PSAndW5kZWZpbmVkJyA/IHtzdHlsZTogeydvYmplY3QtcG9zaXRpb24nOiAxfX0gOiBuZXcgSW1hZ2UoKTtcbnZhciBzdXBwb3J0c09iamVjdEZpdCA9ICdvYmplY3QtZml0JyBpbiB0ZXN0SW1nLnN0eWxlO1xudmFyIHN1cHBvcnRzT2JqZWN0UG9zaXRpb24gPSAnb2JqZWN0LXBvc2l0aW9uJyBpbiB0ZXN0SW1nLnN0eWxlO1xudmFyIHN1cHBvcnRzT0ZJID0gJ2JhY2tncm91bmQtc2l6ZScgaW4gdGVzdEltZy5zdHlsZTtcbnZhciBzdXBwb3J0c0N1cnJlbnRTcmMgPSB0eXBlb2YgdGVzdEltZy5jdXJyZW50U3JjID09PSAnc3RyaW5nJztcbnZhciBuYXRpdmVHZXRBdHRyaWJ1dGUgPSB0ZXN0SW1nLmdldEF0dHJpYnV0ZTtcbnZhciBuYXRpdmVTZXRBdHRyaWJ1dGUgPSB0ZXN0SW1nLnNldEF0dHJpYnV0ZTtcbnZhciBhdXRvTW9kZUVuYWJsZWQgPSBmYWxzZTtcblxuZnVuY3Rpb24gY3JlYXRlUGxhY2Vob2xkZXIodywgaCkge1xuXHRyZXR1cm4gKFwiZGF0YTppbWFnZS9zdmcreG1sLCUzQ3N2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSdcIiArIHcgKyBcIicgaGVpZ2h0PSdcIiArIGggKyBcIiclM0UlM0Mvc3ZnJTNFXCIpO1xufVxuXG5mdW5jdGlvbiBwb2x5ZmlsbEN1cnJlbnRTcmMoZWwpIHtcblx0aWYgKGVsLnNyY3NldCAmJiAhc3VwcG9ydHNDdXJyZW50U3JjICYmIHdpbmRvdy5waWN0dXJlZmlsbCkge1xuXHRcdHZhciBwZiA9IHdpbmRvdy5waWN0dXJlZmlsbC5fO1xuXHRcdC8vIHBhcnNlIHNyY3NldCB3aXRoIHBpY3R1cmVmaWxsIHdoZXJlIGN1cnJlbnRTcmMgaXNuJ3QgYXZhaWxhYmxlXG5cdFx0aWYgKCFlbFtwZi5uc10gfHwgIWVsW3BmLm5zXS5ldmFsZWQpIHtcblx0XHRcdC8vIGZvcmNlIHN5bmNocm9ub3VzIHNyY3NldCBwYXJzaW5nXG5cdFx0XHRwZi5maWxsSW1nKGVsLCB7cmVzZWxlY3Q6IHRydWV9KTtcblx0XHR9XG5cblx0XHRpZiAoIWVsW3BmLm5zXS5jdXJTcmMpIHtcblx0XHRcdC8vIGZvcmNlIHBpY3R1cmVmaWxsIHRvIHBhcnNlIHNyY3NldFxuXHRcdFx0ZWxbcGYubnNdLnN1cHBvcnRlZCA9IGZhbHNlO1xuXHRcdFx0cGYuZmlsbEltZyhlbCwge3Jlc2VsZWN0OiB0cnVlfSk7XG5cdFx0fVxuXG5cdFx0Ly8gcmV0cmlldmUgcGFyc2VkIGN1cnJlbnRTcmMsIGlmIGFueVxuXHRcdGVsLmN1cnJlbnRTcmMgPSBlbFtwZi5uc10uY3VyU3JjIHx8IGVsLnNyYztcblx0fVxufVxuXG5mdW5jdGlvbiBnZXRTdHlsZShlbCkge1xuXHR2YXIgc3R5bGUgPSBnZXRDb21wdXRlZFN0eWxlKGVsKS5mb250RmFtaWx5O1xuXHR2YXIgcGFyc2VkO1xuXHR2YXIgcHJvcHMgPSB7fTtcblx0d2hpbGUgKChwYXJzZWQgPSBwcm9wUmVnZXguZXhlYyhzdHlsZSkpICE9PSBudWxsKSB7XG5cdFx0cHJvcHNbcGFyc2VkWzFdXSA9IHBhcnNlZFsyXTtcblx0fVxuXHRyZXR1cm4gcHJvcHM7XG59XG5cbmZ1bmN0aW9uIHNldFBsYWNlaG9sZGVyKGltZywgd2lkdGgsIGhlaWdodCkge1xuXHQvLyBEZWZhdWx0OiBmaWxsIHdpZHRoLCBubyBoZWlnaHRcblx0dmFyIHBsYWNlaG9sZGVyID0gY3JlYXRlUGxhY2Vob2xkZXIod2lkdGggfHwgMSwgaGVpZ2h0IHx8IDApO1xuXG5cdC8vIE9ubHkgc2V0IHBsYWNlaG9sZGVyIGlmIGl0J3MgZGlmZmVyZW50XG5cdGlmIChuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChpbWcsICdzcmMnKSAhPT0gcGxhY2Vob2xkZXIpIHtcblx0XHRuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChpbWcsICdzcmMnLCBwbGFjZWhvbGRlcik7XG5cdH1cbn1cblxuZnVuY3Rpb24gb25JbWFnZVJlYWR5KGltZywgY2FsbGJhY2spIHtcblx0Ly8gbmF0dXJhbFdpZHRoIGlzIG9ubHkgYXZhaWxhYmxlIHdoZW4gdGhlIGltYWdlIGhlYWRlcnMgYXJlIGxvYWRlZCxcblx0Ly8gdGhpcyBsb29wIHdpbGwgcG9sbCBpdCBldmVyeSAxMDBtcy5cblx0aWYgKGltZy5uYXR1cmFsV2lkdGgpIHtcblx0XHRjYWxsYmFjayhpbWcpO1xuXHR9IGVsc2Uge1xuXHRcdHNldFRpbWVvdXQob25JbWFnZVJlYWR5LCAxMDAsIGltZywgY2FsbGJhY2spO1xuXHR9XG59XG5cbmZ1bmN0aW9uIGZpeE9uZShlbCkge1xuXHR2YXIgc3R5bGUgPSBnZXRTdHlsZShlbCk7XG5cdHZhciBvZmkgPSBlbFtPRkldO1xuXHRzdHlsZVsnb2JqZWN0LWZpdCddID0gc3R5bGVbJ29iamVjdC1maXQnXSB8fCAnZmlsbCc7IC8vIGRlZmF1bHQgdmFsdWVcblxuXHQvLyBBdm9pZCBydW5uaW5nIHdoZXJlIHVubmVjZXNzYXJ5LCB1bmxlc3MgT0ZJIGhhZCBhbHJlYWR5IGRvbmUgaXRzIGRlZWRcblx0aWYgKCFvZmkuaW1nKSB7XG5cdFx0Ly8gZmlsbCBpcyB0aGUgZGVmYXVsdCBiZWhhdmlvciBzbyBubyBhY3Rpb24gaXMgbmVjZXNzYXJ5XG5cdFx0aWYgKHN0eWxlWydvYmplY3QtZml0J10gPT09ICdmaWxsJykge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIFdoZXJlIG9iamVjdC1maXQgaXMgc3VwcG9ydGVkIGFuZCBvYmplY3QtcG9zaXRpb24gaXNuJ3QgKFNhZmFyaSA8IDEwKVxuXHRcdGlmIChcblx0XHRcdCFvZmkuc2tpcFRlc3QgJiYgLy8gdW5sZXNzIHVzZXIgd2FudHMgdG8gYXBwbHkgcmVnYXJkbGVzcyBvZiBicm93c2VyIHN1cHBvcnRcblx0XHRcdHN1cHBvcnRzT2JqZWN0Rml0ICYmIC8vIGlmIGJyb3dzZXIgYWxyZWFkeSBzdXBwb3J0cyBvYmplY3QtZml0XG5cdFx0XHQhc3R5bGVbJ29iamVjdC1wb3NpdGlvbiddIC8vIHVubGVzcyBvYmplY3QtcG9zaXRpb24gaXMgdXNlZFxuXHRcdCkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0fVxuXG5cdC8vIGtlZXAgYSBjbG9uZSBpbiBtZW1vcnkgd2hpbGUgcmVzZXR0aW5nIHRoZSBvcmlnaW5hbCB0byBhIGJsYW5rXG5cdGlmICghb2ZpLmltZykge1xuXHRcdG9maS5pbWcgPSBuZXcgSW1hZ2UoZWwud2lkdGgsIGVsLmhlaWdodCk7XG5cdFx0b2ZpLmltZy5zcmNzZXQgPSBuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNzZXRcIikgfHwgZWwuc3Jjc2V0O1xuXHRcdG9maS5pbWcuc3JjID0gbmF0aXZlR2V0QXR0cmlidXRlLmNhbGwoZWwsIFwiZGF0YS1vZmktc3JjXCIpIHx8IGVsLnNyYztcblxuXHRcdC8vIHByZXNlcnZlIGZvciBhbnkgZnV0dXJlIGNsb25lTm9kZSBjYWxsc1xuXHRcdC8vIGh0dHBzOi8vZ2l0aHViLmNvbS9iZnJlZC1pdC9vYmplY3QtZml0LWltYWdlcy9pc3N1ZXMvNTNcblx0XHRuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNcIiwgZWwuc3JjKTtcblx0XHRpZiAoZWwuc3Jjc2V0KSB7XG5cdFx0XHRuYXRpdmVTZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNzZXRcIiwgZWwuc3Jjc2V0KTtcblx0XHR9XG5cblx0XHRzZXRQbGFjZWhvbGRlcihlbCwgZWwubmF0dXJhbFdpZHRoIHx8IGVsLndpZHRoLCBlbC5uYXR1cmFsSGVpZ2h0IHx8IGVsLmhlaWdodCk7XG5cblx0XHQvLyByZW1vdmUgc3Jjc2V0IGJlY2F1c2UgaXQgb3ZlcnJpZGVzIHNyY1xuXHRcdGlmIChlbC5zcmNzZXQpIHtcblx0XHRcdGVsLnNyY3NldCA9ICcnO1xuXHRcdH1cblx0XHR0cnkge1xuXHRcdFx0a2VlcFNyY1VzYWJsZShlbCk7XG5cdFx0fSBjYXRjaCAoZXJyKSB7XG5cdFx0XHRpZiAod2luZG93LmNvbnNvbGUpIHtcblx0XHRcdFx0Y29uc29sZS53YXJuKCdodHRwczovL2JpdC5seS9vZmktb2xkLWJyb3dzZXInKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblxuXHRwb2x5ZmlsbEN1cnJlbnRTcmMob2ZpLmltZyk7XG5cblx0ZWwuc3R5bGUuYmFja2dyb3VuZEltYWdlID0gXCJ1cmwoXFxcIlwiICsgKChvZmkuaW1nLmN1cnJlbnRTcmMgfHwgb2ZpLmltZy5zcmMpLnJlcGxhY2UoL1wiL2csICdcXFxcXCInKSkgKyBcIlxcXCIpXCI7XG5cdGVsLnN0eWxlLmJhY2tncm91bmRQb3NpdGlvbiA9IHN0eWxlWydvYmplY3QtcG9zaXRpb24nXSB8fCAnY2VudGVyJztcblx0ZWwuc3R5bGUuYmFja2dyb3VuZFJlcGVhdCA9ICduby1yZXBlYXQnO1xuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kT3JpZ2luID0gJ2NvbnRlbnQtYm94JztcblxuXHRpZiAoL3NjYWxlLWRvd24vLnRlc3Qoc3R5bGVbJ29iamVjdC1maXQnXSkpIHtcblx0XHRvbkltYWdlUmVhZHkob2ZpLmltZywgZnVuY3Rpb24gKCkge1xuXHRcdFx0aWYgKG9maS5pbWcubmF0dXJhbFdpZHRoID4gZWwud2lkdGggfHwgb2ZpLmltZy5uYXR1cmFsSGVpZ2h0ID4gZWwuaGVpZ2h0KSB7XG5cdFx0XHRcdGVsLnN0eWxlLmJhY2tncm91bmRTaXplID0gJ2NvbnRhaW4nO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0ZWwuc3R5bGUuYmFja2dyb3VuZFNpemUgPSAnYXV0byc7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdH0gZWxzZSB7XG5cdFx0ZWwuc3R5bGUuYmFja2dyb3VuZFNpemUgPSBzdHlsZVsnb2JqZWN0LWZpdCddLnJlcGxhY2UoJ25vbmUnLCAnYXV0bycpLnJlcGxhY2UoJ2ZpbGwnLCAnMTAwJSAxMDAlJyk7XG5cdH1cblxuXHRvbkltYWdlUmVhZHkob2ZpLmltZywgZnVuY3Rpb24gKGltZykge1xuXHRcdHNldFBsYWNlaG9sZGVyKGVsLCBpbWcubmF0dXJhbFdpZHRoLCBpbWcubmF0dXJhbEhlaWdodCk7XG5cdH0pO1xufVxuXG5mdW5jdGlvbiBrZWVwU3JjVXNhYmxlKGVsKSB7XG5cdHZhciBkZXNjcmlwdG9ycyA9IHtcblx0XHRnZXQ6IGZ1bmN0aW9uIGdldChwcm9wKSB7XG5cdFx0XHRyZXR1cm4gZWxbT0ZJXS5pbWdbcHJvcCA/IHByb3AgOiAnc3JjJ107XG5cdFx0fSxcblx0XHRzZXQ6IGZ1bmN0aW9uIHNldCh2YWx1ZSwgcHJvcCkge1xuXHRcdFx0ZWxbT0ZJXS5pbWdbcHJvcCA/IHByb3AgOiAnc3JjJ10gPSB2YWx1ZTtcblx0XHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGVsLCAoXCJkYXRhLW9maS1cIiArIHByb3ApLCB2YWx1ZSk7IC8vIHByZXNlcnZlIGZvciBhbnkgZnV0dXJlIGNsb25lTm9kZVxuXHRcdFx0Zml4T25lKGVsKTtcblx0XHRcdHJldHVybiB2YWx1ZTtcblx0XHR9XG5cdH07XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShlbCwgJ3NyYycsIGRlc2NyaXB0b3JzKTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGVsLCAnY3VycmVudFNyYycsIHtcblx0XHRnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGRlc2NyaXB0b3JzLmdldCgnY3VycmVudFNyYycpOyB9XG5cdH0pO1xuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZWwsICdzcmNzZXQnLCB7XG5cdFx0Z2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBkZXNjcmlwdG9ycy5nZXQoJ3NyY3NldCcpOyB9LFxuXHRcdHNldDogZnVuY3Rpb24gKHNzKSB7IHJldHVybiBkZXNjcmlwdG9ycy5zZXQoc3MsICdzcmNzZXQnKTsgfVxuXHR9KTtcbn1cblxuZnVuY3Rpb24gaGlqYWNrQXR0cmlidXRlcygpIHtcblx0ZnVuY3Rpb24gZ2V0T2ZpSW1hZ2VNYXliZShlbCwgbmFtZSkge1xuXHRcdHJldHVybiBlbFtPRkldICYmIGVsW09GSV0uaW1nICYmIChuYW1lID09PSAnc3JjJyB8fCBuYW1lID09PSAnc3Jjc2V0JykgPyBlbFtPRkldLmltZyA6IGVsO1xuXHR9XG5cdGlmICghc3VwcG9ydHNPYmplY3RQb3NpdGlvbikge1xuXHRcdEhUTUxJbWFnZUVsZW1lbnQucHJvdG90eXBlLmdldEF0dHJpYnV0ZSA9IGZ1bmN0aW9uIChuYW1lKSB7XG5cdFx0XHRyZXR1cm4gbmF0aXZlR2V0QXR0cmlidXRlLmNhbGwoZ2V0T2ZpSW1hZ2VNYXliZSh0aGlzLCBuYW1lKSwgbmFtZSk7XG5cdFx0fTtcblxuXHRcdEhUTUxJbWFnZUVsZW1lbnQucHJvdG90eXBlLnNldEF0dHJpYnV0ZSA9IGZ1bmN0aW9uIChuYW1lLCB2YWx1ZSkge1xuXHRcdFx0cmV0dXJuIG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGdldE9maUltYWdlTWF5YmUodGhpcywgbmFtZSksIG5hbWUsIFN0cmluZyh2YWx1ZSkpO1xuXHRcdH07XG5cdH1cbn1cblxuZnVuY3Rpb24gZml4KGltZ3MsIG9wdHMpIHtcblx0dmFyIHN0YXJ0QXV0b01vZGUgPSAhYXV0b01vZGVFbmFibGVkICYmICFpbWdzO1xuXHRvcHRzID0gb3B0cyB8fCB7fTtcblx0aW1ncyA9IGltZ3MgfHwgJ2ltZyc7XG5cblx0aWYgKChzdXBwb3J0c09iamVjdFBvc2l0aW9uICYmICFvcHRzLnNraXBUZXN0KSB8fCAhc3VwcG9ydHNPRkkpIHtcblx0XHRyZXR1cm4gZmFsc2U7XG5cdH1cblxuXHQvLyB1c2UgaW1ncyBhcyBhIHNlbGVjdG9yIG9yIGp1c3Qgc2VsZWN0IGFsbCBpbWFnZXNcblx0aWYgKGltZ3MgPT09ICdpbWcnKSB7XG5cdFx0aW1ncyA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKCdpbWcnKTtcblx0fSBlbHNlIGlmICh0eXBlb2YgaW1ncyA9PT0gJ3N0cmluZycpIHtcblx0XHRpbWdzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChpbWdzKTtcblx0fSBlbHNlIGlmICghKCdsZW5ndGgnIGluIGltZ3MpKSB7XG5cdFx0aW1ncyA9IFtpbWdzXTtcblx0fVxuXG5cdC8vIGFwcGx5IGZpeCB0byBhbGxcblx0Zm9yICh2YXIgaSA9IDA7IGkgPCBpbWdzLmxlbmd0aDsgaSsrKSB7XG5cdFx0aW1nc1tpXVtPRkldID0gaW1nc1tpXVtPRkldIHx8IHtcblx0XHRcdHNraXBUZXN0OiBvcHRzLnNraXBUZXN0XG5cdFx0fTtcblx0XHRmaXhPbmUoaW1nc1tpXSk7XG5cdH1cblxuXHRpZiAoc3RhcnRBdXRvTW9kZSkge1xuXHRcdGRvY3VtZW50LmJvZHkuYWRkRXZlbnRMaXN0ZW5lcignbG9hZCcsIGZ1bmN0aW9uIChlKSB7XG5cdFx0XHRpZiAoZS50YXJnZXQudGFnTmFtZSA9PT0gJ0lNRycpIHtcblx0XHRcdFx0Zml4KGUudGFyZ2V0LCB7XG5cdFx0XHRcdFx0c2tpcFRlc3Q6IG9wdHMuc2tpcFRlc3Rcblx0XHRcdFx0fSk7XG5cdFx0XHR9XG5cdFx0fSwgdHJ1ZSk7XG5cdFx0YXV0b01vZGVFbmFibGVkID0gdHJ1ZTtcblx0XHRpbWdzID0gJ2ltZyc7IC8vIHJlc2V0IHRvIGEgZ2VuZXJpYyBzZWxlY3RvciBmb3Igd2F0Y2hNUVxuXHR9XG5cblx0Ly8gaWYgcmVxdWVzdGVkLCB3YXRjaCBtZWRpYSBxdWVyaWVzIGZvciBvYmplY3QtZml0IGNoYW5nZVxuXHRpZiAob3B0cy53YXRjaE1RKSB7XG5cdFx0d2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIGZpeC5iaW5kKG51bGwsIGltZ3MsIHtcblx0XHRcdHNraXBUZXN0OiBvcHRzLnNraXBUZXN0XG5cdFx0fSkpO1xuXHR9XG59XG5cbmZpeC5zdXBwb3J0c09iamVjdEZpdCA9IHN1cHBvcnRzT2JqZWN0Rml0O1xuZml4LnN1cHBvcnRzT2JqZWN0UG9zaXRpb24gPSBzdXBwb3J0c09iamVjdFBvc2l0aW9uO1xuXG5oaWphY2tBdHRyaWJ1dGVzKCk7XG5cbm1vZHVsZS5leHBvcnRzID0gZml4O1xuIiwiZXhwb3J0IGNvbnN0IGNoZWNrQmVoYXZpb3IgPSAoYmVoYXZpb3I/OiBzdHJpbmcpOiBiZWhhdmlvciBpcyB1bmRlZmluZWQgfCBTY3JvbGxCZWhhdmlvciA9PiB7XG4gICAgcmV0dXJuIGJlaGF2aW9yID09PSB1bmRlZmluZWQgfHwgYmVoYXZpb3IgPT09IFwiYXV0b1wiIHx8IGJlaGF2aW9yID09PSBcImluc3RhbnRcIiB8fCBiZWhhdmlvciA9PT0gXCJzbW9vdGhcIjtcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBlbGVtZW50U2Nyb2xsWFkodGhpczogRWxlbWVudCwgeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNjcm9sbExlZnQgPSB4O1xuICAgIHRoaXMuc2Nyb2xsVG9wID0geTtcbn1cblxuZXhwb3J0IGNvbnN0IGZhaWxlZEV4ZWN1dGUgPSAobWV0aG9kOiBzdHJpbmcsIG9iamVjdDogc3RyaW5nLCByZWFzb24gPSBcImNhbm5vdCBjb252ZXJ0IHRvIGRpY3Rpb25hcnkuXCIpOiBzdHJpbmcgPT5cbiAgICBgRmFpbGVkIHRvIGV4ZWN1dGUgJyR7bWV0aG9kfScgb24gJyR7b2JqZWN0fSc6ICR7cmVhc29ufWA7XG5cbmV4cG9ydCBjb25zdCBmYWlsZWRFeGVjdXRlSW52YWxpZEVudW1WYWx1ZSA9IChtZXRob2Q6IHN0cmluZywgb2JqZWN0OiBzdHJpbmcsIHZhbHVlOiBzdHJpbmcpOiBzdHJpbmcgPT5cbiAgICBmYWlsZWRFeGVjdXRlKG1ldGhvZCwgb2JqZWN0LCBgVGhlIHByb3ZpZGVkIHZhbHVlICcke3ZhbHVlfScgaXMgbm90IGEgdmFsaWQgZW51bSB2YWx1ZSBvZiB0eXBlIFNjcm9sbEJlaGF2aW9yLmApO1xuXG5pbnRlcmZhY2UgQmFja3VwTWV0aG9kIHtcbiAgICA8SyBleHRlbmRzIGtleW9mIEVsZW1lbnQ+KHByb3RvOiBFbGVtZW50LCBtZXRob2Q6IEspOiBFbGVtZW50W0tdIHwgdW5kZWZpbmVkO1xuICAgIDxLIGV4dGVuZHMga2V5b2YgRWxlbWVudD4ocHJvdG86IEVsZW1lbnQsIG1ldGhvZDogSywgZmFsbGJhY2s6IHVua25vd24pOiBFbGVtZW50W0tdO1xuICAgIDxLIGV4dGVuZHMga2V5b2YgV2luZG93Pihwcm90bzogV2luZG93LCBtZXRob2Q6IEspOiBXaW5kb3dbS10gfCB1bmRlZmluZWQ7XG4gICAgPEsgZXh0ZW5kcyBrZXlvZiBXaW5kb3c+KHByb3RvOiBXaW5kb3csIG1ldGhvZDogSywgZmFsbGJhY2s6IHVua25vd24pOiBXaW5kb3dbS107XG59XG5cbi8qIGVzbGludC1kaXNhYmxlICovXG5leHBvcnQgY29uc3QgYmFja3VwTWV0aG9kOiBCYWNrdXBNZXRob2QgPSAocHJvdG86IGFueSwgbWV0aG9kOiBzdHJpbmcsIGZhbGxiYWNrPzogdW5rbm93bikgPT4ge1xuICAgIGNvbnN0IGJhY2t1cCA9IGBfX1NFQU1MRVNTLkJBQ0tVUCQke21ldGhvZH1gO1xuXG4gICAgaWYgKCFwcm90b1tiYWNrdXBdICYmIHByb3RvW21ldGhvZF0gJiYgIXByb3RvW21ldGhvZF0/Ll9faXNQb2x5ZmlsbCkge1xuICAgICAgICBwcm90b1tiYWNrdXBdID0gcHJvdG9bbWV0aG9kXTtcbiAgICB9XG5cbiAgICByZXR1cm4gcHJvdG9bYmFja3VwXSB8fCBmYWxsYmFjaztcbn07XG4vKiBlc2xpbnQtZW5hYmxlICovXG5cbmV4cG9ydCBjb25zdCBpc09iamVjdCA9ICh2YWx1ZTogdW5rbm93bik6IGJvb2xlYW4gPT4ge1xuICAgIGNvbnN0IHR5cGUgPSB0eXBlb2YgdmFsdWU7XG4gICAgcmV0dXJuIHZhbHVlICE9PSBudWxsICYmICh0eXBlID09PSBcIm9iamVjdFwiIHx8IHR5cGUgPT09IFwiZnVuY3Rpb25cIik7XG59O1xuXG5leHBvcnQgY29uc3QgaXNTY3JvbGxCZWhhdmlvclN1cHBvcnRlZCA9ICgpOiBib29sZWFuID0+IFwic2Nyb2xsQmVoYXZpb3JcIiBpbiB3aW5kb3cuZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlO1xuXG5leHBvcnQgY29uc3QgbWFya1BvbHlmaWxsID0gKG1ldGhvZDogKCkgPT4gdm9pZCk6IHZvaWQgPT4ge1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShtZXRob2QsIFwiX19pc1BvbHlmaWxsXCIsIHsgdmFsdWU6IHRydWUgfSk7XG59O1xuXG50eXBlIFByb3RvdHlwZSA9IHR5cGVvZiBIVE1MRWxlbWVudC5wcm90b3R5cGUgfCB0eXBlb2YgU1ZHRWxlbWVudC5wcm90b3R5cGUgfCB0eXBlb2YgRWxlbWVudC5wcm90b3R5cGU7XG5cbmV4cG9ydCBjb25zdCBtb2RpZnlQcm90b3R5cGVzID0gPFQgZXh0ZW5kcyBcInNjcm9sbFwiIHwgXCJzY3JvbGxUb1wiIHwgXCJzY3JvbGxCeVwiIHwgXCJzY3JvbGxJbnRvVmlld1wiPihcbiAgICBwcm9wOiBULFxuICAgIGZ1bmM6IFByb3RvdHlwZVtUXSxcbik6IHZvaWQgPT4ge1xuICAgIG1hcmtQb2x5ZmlsbChmdW5jKTtcbiAgICBbSFRNTEVsZW1lbnQucHJvdG90eXBlLCBTVkdFbGVtZW50LnByb3RvdHlwZSwgRWxlbWVudC5wcm90b3R5cGVdLmZvckVhY2goKHByb3RvdHlwZSkgPT4ge1xuICAgICAgICBiYWNrdXBNZXRob2QocHJvdG90eXBlLCBwcm9wKTtcbiAgICAgICAgcHJvdG90eXBlW3Byb3BdID0gZnVuYztcbiAgICB9KTtcbn07XG5cbi8qKlxuICogLSBPbiBDaHJvbWUgYW5kIEZpcmVmb3gsIGRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgd2lsbCByZXR1cm4gdGhlIDxodG1sPiBlbGVtZW50LlxuICogLSBTYWZhcmksIGRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgd2lsbCByZXR1cm4gdGhlIDxib2R5PiBlbGVtZW50LlxuICogLSBPbiBFZGdlLCBkb2N1bWVudC5zY3JvbGxpbmdFbGVtZW50IHdpbGwgcmV0dXJuIHRoZSA8Ym9keT4gZWxlbWVudC5cbiAqIC0gSUUxMSBkb2VzIG5vdCBzdXBwb3J0IGRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQsIGJ1dCB5b3UgY2FuIGFzc3VtZSBpdHMgPGh0bWw+LlxuICovXG5leHBvcnQgY29uc3Qgc2Nyb2xsaW5nRWxlbWVudCA9IChlbGVtZW50OiBFbGVtZW50KTogRWxlbWVudCA9PlxuICAgIGVsZW1lbnQub3duZXJEb2N1bWVudC5zY3JvbGxpbmdFbGVtZW50IHx8IGVsZW1lbnQub3duZXJEb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ7XG4iLCJleHBvcnQgaW50ZXJmYWNlIElTY3JvbGxDb25maWcge1xuICAgIHJlYWRvbmx5IGR1cmF0aW9uPzogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHRpbWluZ0Z1bmM/OiAoazogbnVtYmVyKSA9PiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSUNvbnRleHQgZXh0ZW5kcyBJU2Nyb2xsQ29uZmlnIHtcbiAgICByZWFkb25seSB0aW1lU3RhbXA6IG51bWJlcjtcbiAgICByZWFkb25seSBzdGFydFg6IG51bWJlcjtcbiAgICByZWFkb25seSBzdGFydFk6IG51bWJlcjtcbiAgICByZWFkb25seSB0YXJnZXRYOiBudW1iZXI7XG4gICAgcmVhZG9ubHkgdGFyZ2V0WTogbnVtYmVyO1xuICAgIHJlYWRvbmx5IG1ldGhvZDogKHg6IG51bWJlciwgeTogbnVtYmVyKSA9PiB2b2lkO1xuICAgIHJlYWRvbmx5IGNhbGxiYWNrOiAoKSA9PiB2b2lkO1xuICAgIHJhZklkOiBudW1iZXI7XG59XG5cbmNvbnN0IGVhc2UgPSAoazogbnVtYmVyKSA9PiB7XG4gICAgcmV0dXJuIDAuNSAqICgxIC0gTWF0aC5jb3MoTWF0aC5QSSAqIGspKTtcbn07XG5cbmV4cG9ydCBjb25zdCBub3cgPSAoKTogbnVtYmVyID0+IHdpbmRvdy5wZXJmb3JtYW5jZT8ubm93Py4oKSA/PyB3aW5kb3cuRGF0ZS5ub3coKTtcblxuY29uc3QgRFVSQVRJT04gPSA1MDA7XG5cbmV4cG9ydCBjb25zdCBzdGVwID0gKGNvbnRleHQ6IElDb250ZXh0KTogdm9pZCA9PiB7XG4gICAgY29uc3QgY3VycmVudFRpbWUgPSBub3coKTtcblxuICAgIGNvbnN0IGVsYXBzZWQgPSAoY3VycmVudFRpbWUgLSBjb250ZXh0LnRpbWVTdGFtcCkgLyAoY29udGV4dC5kdXJhdGlvbiB8fCBEVVJBVElPTik7XG4gICAgaWYgKGVsYXBzZWQgPiAxKSB7XG4gICAgICAgIGNvbnRleHQubWV0aG9kKGNvbnRleHQudGFyZ2V0WCwgY29udGV4dC50YXJnZXRZKTtcbiAgICAgICAgY29udGV4dC5jYWxsYmFjaygpO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHZhbHVlID0gKGNvbnRleHQudGltaW5nRnVuYyB8fCBlYXNlKShlbGFwc2VkKTtcblxuICAgIGNvbnN0IGN1cnJlbnRYID0gY29udGV4dC5zdGFydFggKyAoY29udGV4dC50YXJnZXRYIC0gY29udGV4dC5zdGFydFgpICogdmFsdWU7XG4gICAgY29uc3QgY3VycmVudFkgPSBjb250ZXh0LnN0YXJ0WSArIChjb250ZXh0LnRhcmdldFkgLSBjb250ZXh0LnN0YXJ0WSkgKiB2YWx1ZTtcblxuICAgIGNvbnRleHQubWV0aG9kKGN1cnJlbnRYLCBjdXJyZW50WSk7XG5cbiAgICBjb250ZXh0LnJhZklkID0gd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICAgIHN0ZXAoY29udGV4dCk7XG4gICAgfSk7XG59O1xuIiwiaW1wb3J0IHtcbiAgICBiYWNrdXBNZXRob2QsXG4gICAgY2hlY2tCZWhhdmlvcixcbiAgICBlbGVtZW50U2Nyb2xsWFksXG4gICAgZmFpbGVkRXhlY3V0ZSxcbiAgICBmYWlsZWRFeGVjdXRlSW52YWxpZEVudW1WYWx1ZSxcbiAgICBpc09iamVjdCxcbiAgICBzY3JvbGxpbmdFbGVtZW50LFxufSBmcm9tIFwiLi9jb21tb24uanNcIjtcbmltcG9ydCB0eXBlIHsgSUNvbnRleHQsIElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcFwiO1xuaW1wb3J0IHsgbm93LCBzdGVwIH0gZnJvbSBcIi4vc2Nyb2xsLXN0ZXAuanNcIjtcblxuLy8gaHR0cHM6Ly9kcmFmdHMuY3Nzd2cub3JnL2Nzc29tLXZpZXcvI25vcm1hbGl6ZS1ub24tZmluaXRlLXZhbHVlc1xuY29uc3Qgbm9uRmluaXRlID0gKHZhbHVlOiB1bmtub3duKTogbnVtYmVyID0+IHtcbiAgICBpZiAoIWlzRmluaXRlKHZhbHVlIGFzIG51bWJlcikpIHtcbiAgICAgICAgcmV0dXJuIDA7XG4gICAgfVxuICAgIHJldHVybiBOdW1iZXIodmFsdWUpO1xufTtcblxuY29uc3QgaXNDb25uZWN0ZWQgPSAobm9kZTogTm9kZSkgPT4ge1xuICAgIHJldHVybiAoXG4gICAgICAgIG5vZGUuaXNDb25uZWN0ZWQgPz9cbiAgICAgICAgKCFub2RlLm93bmVyRG9jdW1lbnQgfHxcbiAgICAgICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1iaXR3aXNlXG4gICAgICAgICAgICAhKG5vZGUub3duZXJEb2N1bWVudC5jb21wYXJlRG9jdW1lbnRQb3NpdGlvbihub2RlKSAmIC8qKiBET0NVTUVOVF9QT1NJVElPTl9ESVNDT05ORUNURUQgKi8gMSkpXG4gICAgKTtcbn07XG5cbmNvbnN0IHNjcm9sbFdpdGhPcHRpb25zID0gKGVsZW1lbnQ6IEVsZW1lbnQsIG9wdGlvbnM6IFJlYWRvbmx5PFNjcm9sbFRvT3B0aW9ucz4sIGNvbmZpZz86IElTY3JvbGxDb25maWcpOiB2b2lkID0+IHtcbiAgICBpZiAoIWlzQ29ubmVjdGVkKGVsZW1lbnQpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBzdGFydFggPSBlbGVtZW50LnNjcm9sbExlZnQ7XG4gICAgY29uc3Qgc3RhcnRZID0gZWxlbWVudC5zY3JvbGxUb3A7XG5cbiAgICBjb25zdCB0YXJnZXRYID0gbm9uRmluaXRlKG9wdGlvbnMubGVmdCA/PyBzdGFydFgpO1xuICAgIGNvbnN0IHRhcmdldFkgPSBub25GaW5pdGUob3B0aW9ucy50b3AgPz8gc3RhcnRZKTtcblxuICAgIGlmICh0YXJnZXRYID09PSBzdGFydFggJiYgdGFyZ2V0WSA9PT0gc3RhcnRZKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBmYWxsYmFjayA9IGJhY2t1cE1ldGhvZChIVE1MRWxlbWVudC5wcm90b3R5cGUsIFwic2Nyb2xsXCIsIGVsZW1lbnRTY3JvbGxYWSk7XG4gICAgY29uc3QgbWV0aG9kID0gYmFja3VwTWV0aG9kKE9iamVjdC5nZXRQcm90b3R5cGVPZihlbGVtZW50KSBhcyBFbGVtZW50LCBcInNjcm9sbFwiLCBmYWxsYmFjaykuYmluZChlbGVtZW50KTtcblxuICAgIGlmIChvcHRpb25zLmJlaGF2aW9yICE9PSBcInNtb290aFwiKSB7XG4gICAgICAgIG1ldGhvZCh0YXJnZXRYLCB0YXJnZXRZKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHJlbW92ZUV2ZW50TGlzdGVuZXIgPSAoKSA9PiB7XG4gICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKFwid2hlZWxcIiwgY2FuY2VsU2Nyb2xsKTtcbiAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJ0b3VjaG1vdmVcIiwgY2FuY2VsU2Nyb2xsKTtcbiAgICB9O1xuXG4gICAgY29uc3QgY29udGV4dDogSUNvbnRleHQgPSB7XG4gICAgICAgIC4uLmNvbmZpZyxcbiAgICAgICAgdGltZVN0YW1wOiBub3coKSxcbiAgICAgICAgc3RhcnRYLFxuICAgICAgICBzdGFydFksXG4gICAgICAgIHRhcmdldFgsXG4gICAgICAgIHRhcmdldFksXG4gICAgICAgIHJhZklkOiAwLFxuICAgICAgICBtZXRob2QsXG4gICAgICAgIGNhbGxiYWNrOiByZW1vdmVFdmVudExpc3RlbmVyLFxuICAgIH07XG5cbiAgICBjb25zdCBjYW5jZWxTY3JvbGwgPSAoKSA9PiB7XG4gICAgICAgIHdpbmRvdy5jYW5jZWxBbmltYXRpb25GcmFtZShjb250ZXh0LnJhZklkKTtcbiAgICAgICAgcmVtb3ZlRXZlbnRMaXN0ZW5lcigpO1xuICAgIH07XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcIndoZWVsXCIsIGNhbmNlbFNjcm9sbCwge1xuICAgICAgICBwYXNzaXZlOiB0cnVlLFxuICAgICAgICBvbmNlOiB0cnVlLFxuICAgIH0pO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwidG91Y2htb3ZlXCIsIGNhbmNlbFNjcm9sbCwge1xuICAgICAgICBwYXNzaXZlOiB0cnVlLFxuICAgICAgICBvbmNlOiB0cnVlLFxuICAgIH0pO1xuXG4gICAgc3RlcChjb250ZXh0KTtcbn07XG5cbmNvbnN0IGlzV2luZG93ID0gKG9iajogdW5rbm93bik6IG9iaiBpcyBXaW5kb3cgPT4gKG9iaiBhcyBXaW5kb3cpLndpbmRvdyA9PT0gb2JqO1xuXG5pbnRlcmZhY2UgU2Nyb2xsTWV0aG9kPFQgZXh0ZW5kcyBFbGVtZW50IHwgdHlwZW9mIHdpbmRvdz4ge1xuICAgICh0YXJnZXQ6IFQsIHNjcm9sbE9wdGlvbnM/OiBTY3JvbGxUb09wdGlvbnMsIGNvbmZpZz86IElTY3JvbGxDb25maWcpOiB2b2lkO1xufVxuXG5jb25zdCBjcmVhdGVTY3JvbGwgPVxuICAgIDxUIGV4dGVuZHMgRWxlbWVudCB8IHR5cGVvZiB3aW5kb3c+KHNjcm9sbE5hbWU6IFwic2Nyb2xsXCIgfCBcInNjcm9sbFRvXCIgfCBcInNjcm9sbEJ5XCIpOiBTY3JvbGxNZXRob2Q8VD4gPT5cbiAgICAodGFyZ2V0LCBzY3JvbGxPcHRpb25zLCBjb25maWcpOiB2b2lkID0+IHtcbiAgICAgICAgY29uc3QgW2VsZW1lbnQsIHNjcm9sbFR5cGVdOiBbRWxlbWVudCwgXCJXaW5kb3dcIiB8IFwiRWxlbWVudFwiXSA9IGlzV2luZG93KHRhcmdldClcbiAgICAgICAgICAgID8gW3Njcm9sbGluZ0VsZW1lbnQodGFyZ2V0LmRvY3VtZW50LmRvY3VtZW50RWxlbWVudCksIFwiV2luZG93XCJdXG4gICAgICAgICAgICA6IFt0YXJnZXQsIFwiRWxlbWVudFwiXTtcblxuICAgICAgICBjb25zdCBvcHRpb25zID0gc2Nyb2xsT3B0aW9ucyA/PyB7fTtcblxuICAgICAgICBpZiAoIWlzT2JqZWN0KG9wdGlvbnMpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGZhaWxlZEV4ZWN1dGUoc2Nyb2xsTmFtZSwgc2Nyb2xsVHlwZSkpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFjaGVja0JlaGF2aW9yKG9wdGlvbnMuYmVoYXZpb3IpKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGZhaWxlZEV4ZWN1dGVJbnZhbGlkRW51bVZhbHVlKHNjcm9sbE5hbWUsIHNjcm9sbFR5cGUsIG9wdGlvbnMuYmVoYXZpb3IpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzY3JvbGxOYW1lID09PSBcInNjcm9sbEJ5XCIpIHtcbiAgICAgICAgICAgIG9wdGlvbnMubGVmdCA9IG5vbkZpbml0ZShvcHRpb25zLmxlZnQpICsgZWxlbWVudC5zY3JvbGxMZWZ0O1xuICAgICAgICAgICAgb3B0aW9ucy50b3AgPSBub25GaW5pdGUob3B0aW9ucy50b3ApICsgZWxlbWVudC5zY3JvbGxUb3A7XG4gICAgICAgIH1cblxuICAgICAgICBzY3JvbGxXaXRoT3B0aW9ucyhlbGVtZW50LCBvcHRpb25zLCBjb25maWcpO1xuICAgIH07XG5cbmV4cG9ydCBjb25zdCBzY3JvbGwgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlU2Nyb2xsKFwic2Nyb2xsXCIpO1xuZXhwb3J0IGNvbnN0IHNjcm9sbFRvID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVNjcm9sbChcInNjcm9sbFRvXCIpO1xuZXhwb3J0IGNvbnN0IHNjcm9sbEJ5ID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVNjcm9sbChcInNjcm9sbEJ5XCIpO1xuXG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbCA9IHNjcm9sbCBhcyBTY3JvbGxNZXRob2Q8RWxlbWVudD47XG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbFRvID0gc2Nyb2xsVG8gYXMgU2Nyb2xsTWV0aG9kPEVsZW1lbnQ+O1xuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGxCeSA9IHNjcm9sbEJ5IGFzIFNjcm9sbE1ldGhvZDxFbGVtZW50PjtcblxuZXhwb3J0IGNvbnN0IHdpbmRvd1Njcm9sbCA9IHNjcm9sbCBhcyBTY3JvbGxNZXRob2Q8dHlwZW9mIHdpbmRvdz47XG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsVG8gPSBzY3JvbGxUbyBhcyBTY3JvbGxNZXRob2Q8dHlwZW9mIHdpbmRvdz47XG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsQnkgPSBzY3JvbGxCeSBhcyBTY3JvbGxNZXRob2Q8dHlwZW9mIHdpbmRvdz47XG4iLCIvKiBlc2xpbnQtZGlzYWJsZSBuby1iaXR3aXNlICovXG5pbXBvcnQgeyBjaGVja0JlaGF2aW9yLCBmYWlsZWRFeGVjdXRlSW52YWxpZEVudW1WYWx1ZSwgc2Nyb2xsaW5nRWxlbWVudCB9IGZyb20gXCIuL2NvbW1vbi5qc1wiO1xuaW1wb3J0IHR5cGUgeyBJU2Nyb2xsQ29uZmlnIH0gZnJvbSBcIi4vc2Nyb2xsLXN0ZXBcIjtcbmltcG9ydCB7IGVsZW1lbnRTY3JvbGwgfSBmcm9tIFwiLi9zY3JvbGwuanNcIjtcblxuY29uc3QgZW51bSBTY3JvbGxBbGlnbm1lbnQge1xuICAgIFRvRWRnZUlmTmVlZGVkLFxuICAgIENlbnRlckFsd2F5cyxcbiAgICBMZWZ0T3JUb3AsXG4gICAgUmlnaHRPckJvdHRvbSxcbn1cblxuY29uc3QgZW51bSBXcml0aW5nTW9kZSB7XG4gICAgSG9yaXpvbnRhbFRiLFxuICAgIFZlcnRpY2FsUmwsXG4gICAgVmVydGljYWxMcixcbiAgICBTaWRld2F5c1JsLFxuICAgIFNpZGV3YXlzTHIsXG59XG5cbi8vIGh0dHBzOi8vZHJhZnRzLmNzc3dnLm9yZy9jc3Mtd3JpdGluZy1tb2Rlcy00LyNibG9jay1mbG93XG5jb25zdCBub3JtYWxpemVXcml0aW5nTW9kZSA9ICh3cml0aW5nTW9kZTogc3RyaW5nKTogV3JpdGluZ01vZGUgPT4ge1xuICAgIHN3aXRjaCAod3JpdGluZ01vZGUpIHtcbiAgICAgICAgY2FzZSBcImhvcml6b250YWwtdGJcIjpcbiAgICAgICAgY2FzZSBcImxyXCI6XG4gICAgICAgIGNhc2UgXCJsci10YlwiOlxuICAgICAgICBjYXNlIFwicmxcIjpcbiAgICAgICAgY2FzZSBcInJsLXRiXCI6XG4gICAgICAgICAgICByZXR1cm4gV3JpdGluZ01vZGUuSG9yaXpvbnRhbFRiO1xuXG4gICAgICAgIGNhc2UgXCJ2ZXJ0aWNhbC1ybFwiOlxuICAgICAgICBjYXNlIFwidGJcIjpcbiAgICAgICAgY2FzZSBcInRiLXJsXCI6XG4gICAgICAgICAgICByZXR1cm4gV3JpdGluZ01vZGUuVmVydGljYWxSbDtcblxuICAgICAgICBjYXNlIFwidmVydGljYWwtbHJcIjpcbiAgICAgICAgY2FzZSBcInRiLWxyXCI6XG4gICAgICAgICAgICByZXR1cm4gV3JpdGluZ01vZGUuVmVydGljYWxMcjtcblxuICAgICAgICBjYXNlIFwic2lkZXdheXMtcmxcIjpcbiAgICAgICAgICAgIHJldHVybiBXcml0aW5nTW9kZS5TaWRld2F5c1JsO1xuXG4gICAgICAgIGNhc2UgXCJzaWRld2F5cy1sclwiOlxuICAgICAgICAgICAgcmV0dXJuIFdyaXRpbmdNb2RlLlNpZGV3YXlzTHI7XG4gICAgfVxuXG4gICAgcmV0dXJuIFdyaXRpbmdNb2RlLkhvcml6b250YWxUYjtcbn07XG5cbnR5cGUgVHVwbGUyPFQ+ID0gW1QsIFRdO1xuXG5jb25zdCBjYWxjUGh5c2ljYWxBeGlzID0gPFQ+KHdyaXRpbmdNb2RlOiBXcml0aW5nTW9kZSwgaXNMVFI6IGJvb2xlYW4sIGhQb3M6IFQsIHZQb3M6IFQpOiBbbnVtYmVyLCBULCBUXSA9PiB7XG4gICAgLyoqICAwYnt2ZXJ0aWNhbH17aG9yaXpvbnRhbH0gIDA6IG5vcm1hbCwgMTogcmV2ZXJzZSAqL1xuICAgIGxldCBsYXlvdXQgPSAwYjAwO1xuXG4gICAgY29uc3QgZW51bSBPUCB7XG4gICAgICAgIFJldmVyc2VIb3Jpem9udGFsID0gMGIwMSxcbiAgICAgICAgUmV2ZXJzZVZlcnRpY2FsID0gMGIxMCxcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBXcml0aW5nTW9kZS5WZXJ0aWNhbExyOiDihpPihpJcbiAgICAgKiB8IDEgfCA0IHwgICB8XG4gICAgICogfCAyIHwgNSB8ICAgfFxuICAgICAqIHwgMyB8ICAgfCAgIHxcbiAgICAgKlxuICAgICAqIFJUTDog4oaR4oaSXG4gICAgICogfCAzIHwgICB8ICAgfFxuICAgICAqIHwgMiB8IDUgfCAgIHxcbiAgICAgKiB8IDEgfCA0IHwgICB8XG4gICAgICovXG4gICAgaWYgKCFpc0xUUikge1xuICAgICAgICBsYXlvdXQgXj0gT1AuUmV2ZXJzZVZlcnRpY2FsO1xuICAgIH1cblxuICAgIHN3aXRjaCAod3JpdGluZ01vZGUpIHtcbiAgICAgICAgLyoqXG4gICAgICAgICAqIOKGk+KGklxuICAgICAgICAgKiB8IDEgfCAyIHwgMyB8XG4gICAgICAgICAqIHwgNCB8IDUgfCAgIHxcbiAgICAgICAgICogfCAgIHwgICB8ICAgfFxuICAgICAgICAgKlxuICAgICAgICAgKiBSVEw6IOKGk+KGkFxuICAgICAgICAgKiB8IDMgfCAyIHwgMSB8XG4gICAgICAgICAqIHwgICB8IDUgfCA0IHxcbiAgICAgICAgICogfCAgIHwgICB8ICAgfFxuICAgICAgICAgKi9cbiAgICAgICAgY2FzZSBXcml0aW5nTW9kZS5Ib3Jpem9udGFsVGI6XG4gICAgICAgICAgICAvLyBzd2FwIGhvcml6b250YWwgYW5kIHZlcnRpY2FsXG4gICAgICAgICAgICBsYXlvdXQgPSAobGF5b3V0ID4+IDEpIHwgKChsYXlvdXQgJiAxKSA8PCAxKTtcbiAgICAgICAgICAgIFtoUG9zLCB2UG9zXSA9IFt2UG9zLCBoUG9zXTtcbiAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgIC8qKlxuICAgICAgICAgKiDihpPihpBcbiAgICAgICAgICogfCAgIHwgNCB8IDEgfFxuICAgICAgICAgKiB8ICAgfCA1IHwgMiB8XG4gICAgICAgICAqIHwgICB8ICAgfCAzIHxcbiAgICAgICAgICpcbiAgICAgICAgICogUlRMOiDihpHihpBcbiAgICAgICAgICogfCAgIHwgICB8IDMgfFxuICAgICAgICAgKiB8ICAgfCA1IHwgMiB8XG4gICAgICAgICAqIHwgICB8IDQgfCAxIHxcbiAgICAgICAgICovXG4gICAgICAgIGNhc2UgV3JpdGluZ01vZGUuVmVydGljYWxSbDpcbiAgICAgICAgY2FzZSBXcml0aW5nTW9kZS5TaWRld2F5c1JsOlxuICAgICAgICAgICAgLy8gIHJldmVyc2UgaG9yaXpvbnRhbFxuICAgICAgICAgICAgbGF5b3V0IF49IE9QLlJldmVyc2VIb3Jpem9udGFsO1xuICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgLyoqXG4gICAgICAgICAqIOKGkeKGklxuICAgICAgICAgKiB8IDMgfCAgIHwgICB8XG4gICAgICAgICAqIHwgMiB8IDUgfCAgIHxcbiAgICAgICAgICogfCAxIHwgNCB8ICAgfFxuICAgICAgICAgKlxuICAgICAgICAgKiBSVEw6IOKGk+KGklxuICAgICAgICAgKiB8IDEgfCA0IHwgICB8XG4gICAgICAgICAqIHwgMiB8IDUgfCAgIHxcbiAgICAgICAgICogfCAzIHwgICB8ICAgfFxuICAgICAgICAgKi9cbiAgICAgICAgY2FzZSBXcml0aW5nTW9kZS5TaWRld2F5c0xyOlxuICAgICAgICAgICAgLy8gcmV2ZXJzZSB2ZXJ0aWNhbFxuICAgICAgICAgICAgbGF5b3V0IF49IE9QLlJldmVyc2VWZXJ0aWNhbDtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIHJldHVybiBbbGF5b3V0LCBoUG9zLCB2UG9zXTtcbn07XG5cbmNvbnN0IGlzWFJldmVyc2VkID0gKGNvbXB1dGVkU3R5bGU6IFJlYWRvbmx5PENTU1N0eWxlRGVjbGFyYXRpb24+KTogYm9vbGVhbiA9PiB7XG4gICAgY29uc3QgbGF5b3V0ID0gY2FsY1BoeXNpY2FsQXhpcyhcbiAgICAgICAgbm9ybWFsaXplV3JpdGluZ01vZGUoY29tcHV0ZWRTdHlsZS53cml0aW5nTW9kZSksXG4gICAgICAgIGNvbXB1dGVkU3R5bGUuZGlyZWN0aW9uICE9PSBcInJ0bFwiLFxuICAgICAgICB1bmRlZmluZWQsXG4gICAgICAgIHVuZGVmaW5lZCxcbiAgICApWzBdO1xuICAgIHJldHVybiAobGF5b3V0ICYgMSkgPT09IDE7XG59O1xuXG4vLyBodHRwczovL3NvdXJjZS5jaHJvbWl1bS5vcmcvY2hyb21pdW0vY2hyb21pdW0vc3JjLysvbWFpbjp0aGlyZF9wYXJ0eS9ibGluay9yZW5kZXJlci9jb3JlL2RvbS9lbGVtZW50LmNjO2w9MTA5Ny0xMTg5O2RyYz02YTc1MzNkNGExZTlmMjM3MjIyM2E5ZDkxMmE5ZTUzYTZmYTM1YWUwXG5jb25zdCB0b1BoeXNpY2FsQWxpZ25tZW50ID0gKFxuICAgIG9wdGlvbnM6IFJlYWRvbmx5PFNjcm9sbEludG9WaWV3T3B0aW9ucz4sXG4gICAgd3JpdGluZ01vZGU6IFdyaXRpbmdNb2RlLFxuICAgIGlzTFRSOiBib29sZWFuLFxuKTogVHVwbGUyPFNjcm9sbEFsaWdubWVudD4gPT4ge1xuICAgIGNvbnN0IFtsYXlvdXQsIGhQb3MsIHZQb3NdID0gY2FsY1BoeXNpY2FsQXhpcyhcbiAgICAgICAgd3JpdGluZ01vZGUsXG4gICAgICAgIGlzTFRSLFxuICAgICAgICBvcHRpb25zLmJsb2NrIHx8IFwic3RhcnRcIixcbiAgICAgICAgb3B0aW9ucy5pbmxpbmUgfHwgXCJuZWFyZXN0XCIsXG4gICAgKTtcblxuICAgIHJldHVybiBbaFBvcywgdlBvc10ubWFwKCh2YWx1ZSwgaW5kZXgpID0+IHtcbiAgICAgICAgc3dpdGNoICh2YWx1ZSkge1xuICAgICAgICAgICAgY2FzZSBcImNlbnRlclwiOlxuICAgICAgICAgICAgICAgIHJldHVybiBTY3JvbGxBbGlnbm1lbnQuQ2VudGVyQWx3YXlzO1xuICAgICAgICAgICAgY2FzZSBcIm5lYXJlc3RcIjpcbiAgICAgICAgICAgICAgICByZXR1cm4gU2Nyb2xsQWxpZ25tZW50LlRvRWRnZUlmTmVlZGVkO1xuXG4gICAgICAgICAgICBkZWZhdWx0OiB7XG4gICAgICAgICAgICAgICAgY29uc3QgcmV2ZXJzZSA9IChsYXlvdXQgPj4gaW5kZXgpICYgMTtcbiAgICAgICAgICAgICAgICByZXR1cm4gKHZhbHVlID09PSBcInN0YXJ0XCIpID09PSAhcmV2ZXJzZSA/IFNjcm9sbEFsaWdubWVudC5MZWZ0T3JUb3AgOiBTY3JvbGxBbGlnbm1lbnQuUmlnaHRPckJvdHRvbTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0pIGFzIFR1cGxlMjxTY3JvbGxBbGlnbm1lbnQ+O1xufTtcblxuLy8gY29kZSBmcm9tIHN0aXBzYW4vY29tcHV0ZS1zY3JvbGwtaW50by12aWV3XG4vLyBodHRwczovL2dpdGh1Yi5jb20vc3RpcHNhbi9jb21wdXRlLXNjcm9sbC1pbnRvLXZpZXcvYmxvYi81Mzk2YzZiNzhhZjVkMGJiY2UxMWE3YzRlOTNjYzMxNDY1NDZmY2QzL3NyYy9pbmRleC50c1xuLyoqXG4gKiBGaW5kIG91dCB3aGljaCBlZGdlIHRvIGFsaWduIGFnYWluc3Qgd2hlbiBsb2dpY2FsIHNjcm9sbCBwb3NpdGlvbiBpcyBcIm5lYXJlc3RcIlxuICogSW50ZXJlc3RpbmcgZmFjdDogXCJuZWFyZXN0XCIgd29ya3Mgc2ltaWxhcmlseSB0byBcImlmLW5lZWRlZFwiLCBpZiB0aGUgZWxlbWVudCBpcyBmdWxseSB2aXNpYmxlIGl0IHdpbGwgbm90IHNjcm9sbCBpdFxuICpcbiAqIExlZ2VuZHM6XG4gKiDilIzilIDilIDilIDilIDilIDilIDilIDilIDilJAg4pSPIOKUgSDilIEg4pSBIOKUk1xuICog4pSCIHRhcmdldCDilIIgICBmcmFtZVxuICog4pSU4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSYIOKUlyDilIEg4pSBIOKUgSDilJtcbiAqL1xuY29uc3QgbWFwTmVhcmVzdCA9IChcbiAgICBhbGlnbjogU2Nyb2xsQWxpZ25tZW50LFxuICAgIHNjcm9sbGluZ0VkZ2VTdGFydDogbnVtYmVyLFxuICAgIHNjcm9sbGluZ0VkZ2VFbmQ6IG51bWJlcixcbiAgICBzY3JvbGxpbmdTaXplOiBudW1iZXIsXG4gICAgZWxlbWVudEVkZ2VTdGFydDogbnVtYmVyLFxuICAgIGVsZW1lbnRFZGdlRW5kOiBudW1iZXIsXG4gICAgZWxlbWVudFNpemU6IG51bWJlcixcbik6IEV4Y2x1ZGU8U2Nyb2xsQWxpZ25tZW50LCBTY3JvbGxBbGlnbm1lbnQuVG9FZGdlSWZOZWVkZWQ+IHwgbnVsbCA9PiB7XG4gICAgaWYgKGFsaWduICE9PSBTY3JvbGxBbGlnbm1lbnQuVG9FZGdlSWZOZWVkZWQpIHtcbiAgICAgICAgcmV0dXJuIGFsaWduO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBBIGFuZCBlbGVtZW50IGVkZ2UgQiBhcmUgYm90aCBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBBIGFuZCBzY3JvbGxpbmcgYm94IGVkZ2UgQlxuICAgICAqXG4gICAgICogICAgICAgICAg4pSM4pSA4pSA4pSQXG4gICAgICogICAgICAgIOKUj+KUgeKUguKUgeKUgeKUguKUgeKUk1xuICAgICAqICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgIOKUgyDilIIgIOKUgiDilIMgICAgICAgIGRvIG5vdGhpbmdcbiAgICAgKiAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICDilJfilIHilILilIHilIHilILilIHilJtcbiAgICAgKiAgICAgICAgICDilJTilIDilIDilJhcbiAgICAgKlxuICAgICAqICBJZiBlbGVtZW50IGVkZ2UgQyBhbmQgZWxlbWVudCBlZGdlIEQgYXJlIGJvdGggb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQyBhbmQgc2Nyb2xsaW5nIGJveCBlZGdlIERcbiAgICAgKlxuICAgICAqICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTXG4gICAgICogICDilIzilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJBcbiAgICAgKiAgIOKUguKUgyAgICAgICAgIOKUg+KUgiAgICAgICAgZG8gbm90aGluZ1xuICAgICAqICAg4pSU4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSYXG4gICAgICogICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJtcbiAgICAgKi9cbiAgICBpZiAoXG4gICAgICAgIChlbGVtZW50RWRnZVN0YXJ0IDwgc2Nyb2xsaW5nRWRnZVN0YXJ0ICYmIGVsZW1lbnRFZGdlRW5kID4gc2Nyb2xsaW5nRWRnZUVuZCkgfHxcbiAgICAgICAgKGVsZW1lbnRFZGdlU3RhcnQgPiBzY3JvbGxpbmdFZGdlU3RhcnQgJiYgZWxlbWVudEVkZ2VFbmQgPCBzY3JvbGxpbmdFZGdlRW5kKVxuICAgICkge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQSBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBBIGFuZCBlbGVtZW50IGhlaWdodCBpcyBsZXNzIHRoYW4gc2Nyb2xsaW5nIGJveCBoZWlnaHRcbiAgICAgKlxuICAgICAqICAgICAgICAgIOKUjOKUgOKUgOKUkFxuICAgICAqICAgICAgICDilI/ilIHilILilIHilIHilILilIHilJMgICAgICAgICDilI/ilIHilIzilIHilIHilJDilIHilJNcbiAgICAgKiAgICAgICAgICDilJTilIDilIDilJggICAgICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgZnJvbSAg4pSDICAgICAg4pSDICAgICB0byAg4pSDIOKUlOKUgOKUgOKUmCDilINcbiAgICAgKlxuICAgICAqICAgICAgICDilJfilIEg4pSB4pSBIOKUgeKUmyAgICAgICAgIOKUl+KUgSDilIHilIEg4pSB4pSbXG4gICAgICpcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQiBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBCIGFuZCBlbGVtZW50IGhlaWdodCBpcyBncmVhdGVyIHRoYW4gc2Nyb2xsaW5nIGJveCBoZWlnaHRcbiAgICAgKlxuICAgICAqICAgICAgICDilI/ilIEg4pSB4pSBIOKUgeKUkyAgICAgICAgIOKUj+KUgeKUjOKUgeKUgeKUkOKUgeKUk1xuICAgICAqICAgICAgICAgICAgICAgICAgICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgZnJvbSAg4pSDIOKUjOKUgOKUgOKUkCDilIMgICAgIHRvICDilIMg4pSCICDilIIg4pSDXG4gICAgICogICAgICAgICAg4pSCICDilIIgICAgICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAg4pSX4pSB4pSC4pSB4pSB4pSC4pSB4pSbICAgICAgICAg4pSX4pSB4pSC4pSB4pSB4pSC4pSB4pSbXG4gICAgICogICAgICAgICAg4pSCICDilIIgICAgICAgICAgICAg4pSU4pSA4pSA4pSYXG4gICAgICogICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAgICDilJTilIDilIDilJhcbiAgICAgKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBDIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEMgYW5kIGVsZW1lbnQgd2lkdGggaXMgbGVzcyB0aGFuIHNjcm9sbGluZyBib3ggd2lkdGhcbiAgICAgKlxuICAgICAqICAgICAgIGZyb20gICAgICAgICAgICAgICAgIHRvXG4gICAgICogICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJMgICAgICAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUk1xuICAgICAqICDilIzilIDilIDilIDilJAgICAgICAgICAgICAgICAgIOKUjOKUgOKUgOKUgOKUkFxuICAgICAqICDilIIg4pSDIOKUgiAgICAgICDilIMgICAgICAgICDilIMgICDilIIgICAgIOKUg1xuICAgICAqICDilJTilIDilIDilIDilJggICAgICAgICAgICAgICAgIOKUlOKUgOKUgOKUgOKUmFxuICAgICAqICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbICAgICAgICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJtcbiAgICAgKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBEIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEQgYW5kIGVsZW1lbnQgd2lkdGggaXMgZ3JlYXRlciB0aGFuIHNjcm9sbGluZyBib3ggd2lkdGhcbiAgICAgKlxuICAgICAqICAgICAgIGZyb20gICAgICAgICAgICAgICAgIHRvXG4gICAgICogICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJMgICAgICAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUk1xuICAgICAqICAgICAgICDilIzilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJAgICDilIzilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJBcbiAgICAgKiAgICDilIMgICDilIIgICAgIOKUgyAgICAg4pSCICAg4pSDICAgICAgICAg4pSDIOKUglxuICAgICAqICAgICAgICDilJTilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJggICDilJTilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJhcbiAgICAgKiAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUmyAgICAgICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbXG4gICAgICovXG4gICAgaWYgKFxuICAgICAgICAoZWxlbWVudEVkZ2VTdGFydCA8PSBzY3JvbGxpbmdFZGdlU3RhcnQgJiYgZWxlbWVudFNpemUgPD0gc2Nyb2xsaW5nU2l6ZSkgfHxcbiAgICAgICAgKGVsZW1lbnRFZGdlRW5kID49IHNjcm9sbGluZ0VkZ2VFbmQgJiYgZWxlbWVudFNpemUgPj0gc2Nyb2xsaW5nU2l6ZSlcbiAgICApIHtcbiAgICAgICAgcmV0dXJuIFNjcm9sbEFsaWdubWVudC5MZWZ0T3JUb3A7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEIgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQiBhbmQgZWxlbWVudCBoZWlnaHQgaXMgbGVzcyB0aGFuIHNjcm9sbGluZyBib3ggaGVpZ2h0XG4gICAgICpcbiAgICAgKiAgICAgICAg4pSP4pSBIOKUgeKUgSDilIHilJMgICAgICAgICDilI/ilIEg4pSB4pSBIOKUgeKUk1xuICAgICAqXG4gICAgICogIGZyb20gIOKUgyAgICAgIOKUgyAgICAgdG8gIOKUgyDilIzilIDilIDilJAg4pSDXG4gICAgICogICAgICAgICAg4pSM4pSA4pSA4pSQICAgICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgIOKUl+KUgeKUguKUgeKUgeKUguKUgeKUmyAgICAgICAgIOKUl+KUgeKUlOKUgeKUgeKUmOKUgeKUm1xuICAgICAqICAgICAgICAgIOKUlOKUgOKUgOKUmFxuICAgICAqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEEgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQSBhbmQgZWxlbWVudCBoZWlnaHQgaXMgZ3JlYXRlciB0aGFuIHNjcm9sbGluZyBib3ggaGVpZ2h0XG4gICAgICpcbiAgICAgKiAgICAgICAgICDilIzilIDilIDilJBcbiAgICAgKiAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICAgIOKUgiAg4pSCICAgICAgICAgICAgIOKUjOKUgOKUgOKUkFxuICAgICAqICAgICAgICDilI/ilIHilILilIHilIHilILilIHilJMgICAgICAgICDilI/ilIHilILilIHilIHilILilIHilJNcbiAgICAgKiAgICAgICAgICDilIIgIOKUgiAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICBmcm9tICDilIMg4pSU4pSA4pSA4pSYIOKUgyAgICAgdG8gIOKUgyDilIIgIOKUgiDilINcbiAgICAgKiAgICAgICAgICAgICAgICAgICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgIOKUl+KUgSDilIHilIEg4pSB4pSbICAgICAgICAg4pSX4pSB4pSU4pSB4pSB4pSY4pSB4pSbXG4gICAgICpcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQyBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBDIGFuZCBlbGVtZW50IHdpZHRoIGlzIGdyZWF0ZXIgdGhhbiBzY3JvbGxpbmcgYm94IHdpZHRoXG4gICAgICpcbiAgICAgKiAgICAgICAgICAgZnJvbSAgICAgICAgICAgICAgICAgdG9cbiAgICAgKiAgICAgICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJMgICAgICAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUk1xuICAgICAqICDilIzilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJAgICAgICAgICAgIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkFxuICAgICAqICDilIIgICAgIOKUgyAgICAg4pSCICAg4pSDICAgICAgIOKUgiDilIMgICAgICAgICDilINcbiAgICAgKiAg4pSU4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSYICAgICAgICAgICDilJTilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJhcbiAgICAgKiAgICAgICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJsgICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUm1xuICAgICAqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEQgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgRCBhbmQgZWxlbWVudCB3aWR0aCBpcyBsZXNzIHRoYW4gc2Nyb2xsaW5nIGJveCB3aWR0aFxuICAgICAqXG4gICAgICogICAgICAgICAgIGZyb20gICAgICAgICAgICAgICAgIHRvXG4gICAgICogICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTICAgICAgICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJNcbiAgICAgKiAgICAgICAgICAgICAgICDilIzilIDilIDilIDilJAgICAgICAgICAgICAg4pSM4pSA4pSA4pSA4pSQXG4gICAgICogICAgICAgIOKUgyAgICAgICDilIIg4pSDIOKUgiAgICAgICDilIMgICAgIOKUgiAgIOKUg1xuICAgICAqICAgICAgICAgICAgICAgIOKUlOKUgOKUgOKUgOKUmCAgICAgICAgICAgICDilJTilIDilIDilIDilJhcbiAgICAgKiAgICAgICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJsgICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUm1xuICAgICAqXG4gICAgICovXG4gICAgaWYgKFxuICAgICAgICAoZWxlbWVudEVkZ2VFbmQgPiBzY3JvbGxpbmdFZGdlRW5kICYmIGVsZW1lbnRTaXplIDwgc2Nyb2xsaW5nU2l6ZSkgfHxcbiAgICAgICAgKGVsZW1lbnRFZGdlU3RhcnQgPCBzY3JvbGxpbmdFZGdlU3RhcnQgJiYgZWxlbWVudFNpemUgPiBzY3JvbGxpbmdTaXplKVxuICAgICkge1xuICAgICAgICByZXR1cm4gU2Nyb2xsQWxpZ25tZW50LlJpZ2h0T3JCb3R0b207XG4gICAgfVxuXG4gICAgcmV0dXJuIG51bGw7XG59O1xuXG5jb25zdCBjYW5PdmVyZmxvdyA9IChvdmVyZmxvdzogc3RyaW5nIHwgbnVsbCk6IGJvb2xlYW4gPT4ge1xuICAgIHJldHVybiBvdmVyZmxvdyAhPT0gXCJ2aXNpYmxlXCIgJiYgb3ZlcmZsb3cgIT09IFwiY2xpcFwiO1xufTtcblxuY29uc3QgZ2V0RnJhbWVFbGVtZW50ID0gKGVsZW1lbnQ6IEVsZW1lbnQpOiBFbGVtZW50IHwgbnVsbCA9PiB7XG4gICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIGVsZW1lbnQub3duZXJEb2N1bWVudC5kZWZhdWx0Vmlldz8uZnJhbWVFbGVtZW50IHx8IG51bGw7XG4gICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbn07XG5cbmNvbnN0IGlzU2Nyb2xsYWJsZSA9IChlbGVtZW50OiBFbGVtZW50LCBjb21wdXRlZFN0eWxlOiBSZWFkb25seTxDU1NTdHlsZURlY2xhcmF0aW9uPik6IGJvb2xlYW4gPT4ge1xuICAgIGlmIChlbGVtZW50LmNsaWVudEhlaWdodCA8IGVsZW1lbnQuc2Nyb2xsSGVpZ2h0IHx8IGVsZW1lbnQuY2xpZW50V2lkdGggPCBlbGVtZW50LnNjcm9sbFdpZHRoKSB7XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICBjYW5PdmVyZmxvdyhjb21wdXRlZFN0eWxlLm92ZXJmbG93WSkgfHxcbiAgICAgICAgICAgIGNhbk92ZXJmbG93KGNvbXB1dGVkU3R5bGUub3ZlcmZsb3dYKSB8fFxuICAgICAgICAgICAgZWxlbWVudCA9PT0gc2Nyb2xsaW5nRWxlbWVudChlbGVtZW50KVxuICAgICAgICApO1xuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbn07XG5cbmNvbnN0IHBhcmVudEVsZW1lbnQgPSAoZWxlbWVudDogRWxlbWVudCk6IEVsZW1lbnQgfCBudWxsID0+IHtcbiAgICBjb25zdCBwTm9kZSA9IGVsZW1lbnQucGFyZW50Tm9kZTtcbiAgICBjb25zdCBwRWxlbWVudCA9IGVsZW1lbnQucGFyZW50RWxlbWVudDtcblxuICAgIGlmIChwRWxlbWVudCA9PT0gbnVsbCAmJiBwTm9kZSAhPT0gbnVsbCkge1xuICAgICAgICBpZiAocE5vZGUubm9kZVR5cGUgPT09IC8qKiBOb2RlLkRPQ1VNRU5UX0ZSQUdNRU5UX05PREUgKi8gMTEpIHtcbiAgICAgICAgICAgIHJldHVybiAocE5vZGUgYXMgU2hhZG93Um9vdCkuaG9zdDtcbiAgICAgICAgfVxuICAgICAgICBpZiAocE5vZGUubm9kZVR5cGUgPT09IC8qKiBOb2RlLkRPQ1VNRU5UX05PREUgKi8gOSkge1xuICAgICAgICAgICAgcmV0dXJuIGdldEZyYW1lRWxlbWVudChlbGVtZW50KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBwRWxlbWVudDtcbn07XG5cbmNvbnN0IGNsYW1wID0gKHZhbHVlOiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciA9PiB7XG4gICAgaWYgKHZhbHVlIDwgbWluKSB7XG4gICAgICAgIHJldHVybiBtaW47XG4gICAgfVxuXG4gICAgaWYgKHZhbHVlID4gbWF4KSB7XG4gICAgICAgIHJldHVybiBtYXg7XG4gICAgfVxuXG4gICAgcmV0dXJuIHZhbHVlO1xufTtcblxuY29uc3QgZ2V0U3VwcG9ydGVkU2Nyb2xsTWFyZ2luUHJvcGVydHkgPSAoXG4gICAgb3duZXJEb2N1bWVudDogRG9jdW1lbnQsXG4pOiBcInNjcm9sbC1tYXJnaW5cIiB8IFwic2Nyb2xsLXNuYXAtbWFyZ2luXCIgfCB1bmRlZmluZWQgPT4ge1xuICAgIC8vIFdlYmtpdCB1c2VzIFwic2Nyb2xsLXNuYXAtbWFyZ2luXCIgaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTE4OTI2NS5cbiAgICByZXR1cm4gKFtcInNjcm9sbC1tYXJnaW5cIiwgXCJzY3JvbGwtc25hcC1tYXJnaW5cIl0gYXMgY29uc3QpLmZpbHRlcihcbiAgICAgICAgKHByb3BlcnR5KSA9PiBwcm9wZXJ0eSBpbiBvd25lckRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZSxcbiAgICApWzBdO1xufTtcblxuY29uc3QgZ2V0RWxlbWVudFNjcm9sbFNuYXBBcmVhID0gKFxuICAgIGVsZW1lbnQ6IEVsZW1lbnQsXG4gICAgZWxlbWVudFJlY3Q6IFJlYWRvbmx5PERPTVJlY3Q+LFxuICAgIGNvbXB1dGVkU3R5bGU6IFJlYWRvbmx5PENTU1N0eWxlRGVjbGFyYXRpb24+LFxuKTogW3RvcDogbnVtYmVyLCByaWdodDogbnVtYmVyLCBib3R0b206IG51bWJlciwgbGVmdDogbnVtYmVyXSA9PiB7XG4gICAgY29uc3QgeyB0b3AsIHJpZ2h0LCBib3R0b20sIGxlZnQgfSA9IGVsZW1lbnRSZWN0O1xuICAgIGNvbnN0IHNjcm9sbFByb3BlcnR5ID0gZ2V0U3VwcG9ydGVkU2Nyb2xsTWFyZ2luUHJvcGVydHkoZWxlbWVudC5vd25lckRvY3VtZW50KTtcbiAgICBpZiAoIXNjcm9sbFByb3BlcnR5KSB7XG4gICAgICAgIHJldHVybiBbdG9wLCByaWdodCwgYm90dG9tLCBsZWZ0XTtcbiAgICB9XG5cbiAgICBjb25zdCBzY3JvbGxNYXJnaW5WYWx1ZSA9IChlZGdlOiBcInRvcFwiIHwgXCJyaWdodFwiIHwgXCJib3R0b21cIiB8IFwibGVmdFwiKTogbnVtYmVyID0+IHtcbiAgICAgICAgY29uc3QgdmFsdWUgPSBjb21wdXRlZFN0eWxlLmdldFByb3BlcnR5VmFsdWUoYCR7c2Nyb2xsUHJvcGVydHl9LSR7ZWRnZX1gKTtcbiAgICAgICAgcmV0dXJuIHBhcnNlSW50KHZhbHVlLCAxMCkgfHwgMDtcbiAgICB9O1xuXG4gICAgcmV0dXJuIFtcbiAgICAgICAgdG9wIC0gc2Nyb2xsTWFyZ2luVmFsdWUoXCJ0b3BcIiksXG4gICAgICAgIHJpZ2h0ICsgc2Nyb2xsTWFyZ2luVmFsdWUoXCJyaWdodFwiKSxcbiAgICAgICAgYm90dG9tICsgc2Nyb2xsTWFyZ2luVmFsdWUoXCJib3R0b21cIiksXG4gICAgICAgIGxlZnQgLSBzY3JvbGxNYXJnaW5WYWx1ZShcImxlZnRcIiksXG4gICAgXTtcbn07XG5cbmNvbnN0IGNhbGNBbGlnbkVkZ2UgPSAoYWxpZ246IFNjcm9sbEFsaWdubWVudCwgc3RhcnQ6IG51bWJlciwgZW5kOiBudW1iZXIpOiBudW1iZXIgPT4ge1xuICAgIHN3aXRjaCAoYWxpZ24pIHtcbiAgICAgICAgY2FzZSBTY3JvbGxBbGlnbm1lbnQuQ2VudGVyQWx3YXlzOlxuICAgICAgICAgICAgcmV0dXJuIChzdGFydCArIGVuZCkgLyAyO1xuXG4gICAgICAgIGNhc2UgU2Nyb2xsQWxpZ25tZW50LlJpZ2h0T3JCb3R0b206XG4gICAgICAgICAgICByZXR1cm4gZW5kO1xuXG4gICAgICAgIGNhc2UgU2Nyb2xsQWxpZ25tZW50LkxlZnRPclRvcDpcbiAgICAgICAgY2FzZSBTY3JvbGxBbGlnbm1lbnQuVG9FZGdlSWZOZWVkZWQ6XG4gICAgICAgICAgICByZXR1cm4gc3RhcnQ7XG4gICAgfVxufTtcblxuY29uc3QgZ2V0RnJhbWVWaWV3cG9ydCA9IChmcmFtZTogRWxlbWVudCwgZnJhbWVSZWN0OiBSZWFkb25seTxET01SZWN0PikgPT4ge1xuICAgIGNvbnN0IHZpc3VhbFZpZXdwb3J0ID0gZnJhbWUub3duZXJEb2N1bWVudC5kZWZhdWx0Vmlldz8udmlzdWFsVmlld3BvcnQ7XG4gICAgY29uc3QgW3gsIHksIHdpZHRoLCBoZWlnaHRdID1cbiAgICAgICAgZnJhbWUgPT09IHNjcm9sbGluZ0VsZW1lbnQoZnJhbWUpXG4gICAgICAgICAgICA/IFswLCAwLCB2aXN1YWxWaWV3cG9ydD8ud2lkdGggPz8gZnJhbWUuY2xpZW50V2lkdGgsIHZpc3VhbFZpZXdwb3J0Py5oZWlnaHQgPz8gZnJhbWUuY2xpZW50SGVpZ2h0XVxuICAgICAgICAgICAgOiBbZnJhbWVSZWN0LmxlZnQsIGZyYW1lUmVjdC50b3AsIGZyYW1lLmNsaWVudFdpZHRoLCBmcmFtZS5jbGllbnRIZWlnaHRdO1xuXG4gICAgY29uc3QgbGVmdCA9IHggKyBmcmFtZS5jbGllbnRMZWZ0O1xuICAgIGNvbnN0IHRvcCA9IHkgKyBmcmFtZS5jbGllbnRUb3A7XG4gICAgY29uc3QgcmlnaHQgPSBsZWZ0ICsgd2lkdGg7XG4gICAgY29uc3QgYm90dG9tID0gdG9wICsgaGVpZ2h0O1xuXG4gICAgcmV0dXJuIFt0b3AsIHJpZ2h0LCBib3R0b20sIGxlZnRdIGFzIGNvbnN0O1xufTtcblxuY29uc3QgY29tcHV0ZVNjcm9sbEludG9WaWV3ID0gKGVsZW1lbnQ6IEVsZW1lbnQsIG9wdGlvbnM6IFNjcm9sbEludG9WaWV3T3B0aW9ucyk6IFtFbGVtZW50LCBTY3JvbGxUb09wdGlvbnNdW10gPT4ge1xuICAgIC8vIENvbGxlY3QgYWxsIHRoZSBzY3JvbGxpbmcgYm94ZXMsIGFzIGRlZmluZWQgaW4gdGhlIHNwZWM6IGh0dHBzOi8vZHJhZnRzLmNzc3dnLm9yZy9jc3NvbS12aWV3LyNzY3JvbGxpbmctYm94XG4gICAgY29uc3QgYWN0aW9uczogW0VsZW1lbnQsIFNjcm9sbFRvT3B0aW9uc11bXSA9IFtdO1xuXG4gICAgbGV0IG93bmVyRG9jdW1lbnQgPSBlbGVtZW50Lm93bmVyRG9jdW1lbnQ7XG4gICAgbGV0IG93bmVyV2luZG93ID0gb3duZXJEb2N1bWVudC5kZWZhdWx0VmlldztcblxuICAgIGlmICghb3duZXJXaW5kb3cpIHtcbiAgICAgICAgcmV0dXJuIGFjdGlvbnM7XG4gICAgfVxuXG4gICAgY29uc3QgY29tcHV0ZWRTdHlsZSA9IHdpbmRvdy5nZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpO1xuICAgIGNvbnN0IGlzTFRSID0gY29tcHV0ZWRTdHlsZS5kaXJlY3Rpb24gIT09IFwicnRsXCI7XG5cbiAgICBjb25zdCB3cml0aW5nTW9kZSA9IG5vcm1hbGl6ZVdyaXRpbmdNb2RlKFxuICAgICAgICBjb21wdXRlZFN0eWxlLndyaXRpbmdNb2RlIHx8XG4gICAgICAgICAgICBjb21wdXRlZFN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCItd2Via2l0LXdyaXRpbmctbW9kZVwiKSB8fFxuICAgICAgICAgICAgY29tcHV0ZWRTdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKFwiLW1zLXdyaXRpbmctbW9kZVwiKSxcbiAgICApO1xuXG4gICAgY29uc3QgW2FsaWduSCwgYWxpZ25WXSA9IHRvUGh5c2ljYWxBbGlnbm1lbnQob3B0aW9ucywgd3JpdGluZ01vZGUsIGlzTFRSKTtcblxuICAgIGxldCBbdG9wLCByaWdodCwgYm90dG9tLCBsZWZ0XSA9IGdldEVsZW1lbnRTY3JvbGxTbmFwQXJlYShlbGVtZW50LCBlbGVtZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLCBjb21wdXRlZFN0eWxlKTtcblxuICAgIGZvciAobGV0IGZyYW1lID0gcGFyZW50RWxlbWVudChlbGVtZW50KTsgZnJhbWUgIT09IG51bGw7IGZyYW1lID0gcGFyZW50RWxlbWVudChmcmFtZSkpIHtcbiAgICAgICAgaWYgKG93bmVyRG9jdW1lbnQgIT09IGZyYW1lLm93bmVyRG9jdW1lbnQpIHtcbiAgICAgICAgICAgIG93bmVyRG9jdW1lbnQgPSBmcmFtZS5vd25lckRvY3VtZW50O1xuICAgICAgICAgICAgb3duZXJXaW5kb3cgPSBvd25lckRvY3VtZW50LmRlZmF1bHRWaWV3O1xuICAgICAgICAgICAgaWYgKCFvd25lcldpbmRvdykge1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCB7IGxlZnQ6IGRYLCB0b3A6IGRZIH0gPSBmcmFtZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgICAgICAgIHRvcCArPSBkWTtcbiAgICAgICAgICAgIHJpZ2h0ICs9IGRYO1xuICAgICAgICAgICAgYm90dG9tICs9IGRZO1xuICAgICAgICAgICAgbGVmdCArPSBkWDtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGZyYW1lU3R5bGUgPSBvd25lcldpbmRvdy5nZXRDb21wdXRlZFN0eWxlKGZyYW1lKTtcblxuICAgICAgICBpZiAoZnJhbWVTdHlsZS5wb3NpdGlvbiA9PT0gXCJmaXhlZFwiKSB7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghaXNTY3JvbGxhYmxlKGZyYW1lLCBmcmFtZVN0eWxlKSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmcmFtZVJlY3QgPSBmcmFtZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcblxuICAgICAgICBjb25zdCBbZnJhbWVUb3AsIGZyYW1lUmlnaHQsIGZyYW1lQm90dG9tLCBmcmFtZUxlZnRdID0gZ2V0RnJhbWVWaWV3cG9ydChmcmFtZSwgZnJhbWVSZWN0KTtcblxuICAgICAgICBjb25zdCBlQWxpZ25IID0gbWFwTmVhcmVzdChhbGlnbkgsIGZyYW1lTGVmdCwgZnJhbWVSaWdodCwgZnJhbWUuY2xpZW50V2lkdGgsIGxlZnQsIHJpZ2h0LCByaWdodCAtIGxlZnQpO1xuICAgICAgICBjb25zdCBlQWxpZ25WID0gbWFwTmVhcmVzdChhbGlnblYsIGZyYW1lVG9wLCBmcmFtZUJvdHRvbSwgZnJhbWUuY2xpZW50SGVpZ2h0LCB0b3AsIGJvdHRvbSwgYm90dG9tIC0gdG9wKTtcblxuICAgICAgICBjb25zdCBkaWZmWCA9XG4gICAgICAgICAgICBlQWxpZ25IID09PSBudWxsID8gMCA6IGNhbGNBbGlnbkVkZ2UoZUFsaWduSCwgbGVmdCwgcmlnaHQpIC0gY2FsY0FsaWduRWRnZShlQWxpZ25ILCBmcmFtZUxlZnQsIGZyYW1lUmlnaHQpO1xuICAgICAgICBjb25zdCBkaWZmWSA9XG4gICAgICAgICAgICBlQWxpZ25WID09PSBudWxsID8gMCA6IGNhbGNBbGlnbkVkZ2UoZUFsaWduViwgdG9wLCBib3R0b20pIC0gY2FsY0FsaWduRWRnZShlQWxpZ25WLCBmcmFtZVRvcCwgZnJhbWVCb3R0b20pO1xuXG4gICAgICAgIGNvbnN0IG1vdmVYID0gaXNYUmV2ZXJzZWQoZnJhbWVTdHlsZSlcbiAgICAgICAgICAgID8gY2xhbXAoZGlmZlgsIC1mcmFtZS5zY3JvbGxXaWR0aCArIGZyYW1lLmNsaWVudFdpZHRoIC0gZnJhbWUuc2Nyb2xsTGVmdCwgLWZyYW1lLnNjcm9sbExlZnQpXG4gICAgICAgICAgICA6IGNsYW1wKGRpZmZYLCAtZnJhbWUuc2Nyb2xsTGVmdCwgZnJhbWUuc2Nyb2xsV2lkdGggLSBmcmFtZS5jbGllbnRXaWR0aCAtIGZyYW1lLnNjcm9sbExlZnQpO1xuICAgICAgICBjb25zdCBtb3ZlWSA9IGNsYW1wKGRpZmZZLCAtZnJhbWUuc2Nyb2xsVG9wLCBmcmFtZS5zY3JvbGxIZWlnaHQgLSBmcmFtZS5jbGllbnRIZWlnaHQgLSBmcmFtZS5zY3JvbGxUb3ApO1xuXG4gICAgICAgIGFjdGlvbnMucHVzaChbXG4gICAgICAgICAgICBmcmFtZSxcbiAgICAgICAgICAgIHsgbGVmdDogZnJhbWUuc2Nyb2xsTGVmdCArIG1vdmVYLCB0b3A6IGZyYW1lLnNjcm9sbFRvcCArIG1vdmVZLCBiZWhhdmlvcjogb3B0aW9ucy5iZWhhdmlvciB9LFxuICAgICAgICBdKTtcblxuICAgICAgICB0b3AgPSBNYXRoLm1heCh0b3AgLSBtb3ZlWSwgZnJhbWVUb3ApO1xuICAgICAgICByaWdodCA9IE1hdGgubWluKHJpZ2h0IC0gbW92ZVgsIGZyYW1lUmlnaHQpO1xuICAgICAgICBib3R0b20gPSBNYXRoLm1pbihib3R0b20gLSBtb3ZlWSwgZnJhbWVCb3R0b20pO1xuICAgICAgICBsZWZ0ID0gTWF0aC5tYXgobGVmdCAtIG1vdmVYLCBmcmFtZUxlZnQpO1xuICAgIH1cblxuICAgIHJldHVybiBhY3Rpb25zO1xufTtcblxuZXhwb3J0IGNvbnN0IHNjcm9sbEludG9WaWV3ID0gKFxuICAgIGVsZW1lbnQ6IEVsZW1lbnQsXG4gICAgc2Nyb2xsSW50b1ZpZXdPcHRpb25zPzogU2Nyb2xsSW50b1ZpZXdPcHRpb25zLFxuICAgIGNvbmZpZz86IElTY3JvbGxDb25maWcsXG4pOiB2b2lkID0+IHtcbiAgICBjb25zdCBvcHRpb25zID0gc2Nyb2xsSW50b1ZpZXdPcHRpb25zIHx8IHt9O1xuXG4gICAgaWYgKCFjaGVja0JlaGF2aW9yKG9wdGlvbnMuYmVoYXZpb3IpKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUoXCJzY3JvbGxJbnRvVmlld1wiLCBcIkVsZW1lbnRcIiwgb3B0aW9ucy5iZWhhdmlvcikpO1xuICAgIH1cblxuICAgIGNvbnN0IGFjdGlvbnMgPSBjb21wdXRlU2Nyb2xsSW50b1ZpZXcoZWxlbWVudCwgb3B0aW9ucyk7XG5cbiAgICBhY3Rpb25zLmZvckVhY2goKFtmcmFtZSwgc2Nyb2xsVG9PcHRpb25zXSkgPT4ge1xuICAgICAgICBlbGVtZW50U2Nyb2xsKGZyYW1lLCBzY3JvbGxUb09wdGlvbnMsIGNvbmZpZyk7XG4gICAgfSk7XG59O1xuXG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbEludG9WaWV3ID0gc2Nyb2xsSW50b1ZpZXc7XG4iLCJpbXBvcnQgeyBiYWNrdXBNZXRob2QsIGlzU2Nyb2xsQmVoYXZpb3JTdXBwb3J0ZWQsIG1hcmtQb2x5ZmlsbCwgbW9kaWZ5UHJvdG90eXBlcyB9IGZyb20gXCIuL2NvbW1vbi5qc1wiO1xuaW1wb3J0IHR5cGUgeyBJU2Nyb2xsQ29uZmlnIH0gZnJvbSBcIi4vc2Nyb2xsLXN0ZXBcIjtcbmltcG9ydCB7IHNjcm9sbCwgc2Nyb2xsQnksIHNjcm9sbFRvIH0gZnJvbSBcIi4vc2Nyb2xsLmpzXCI7XG5cbnR5cGUgU2Nyb2xsTmFtZSA9IFwic2Nyb2xsXCIgfCBcInNjcm9sbFRvXCIgfCBcInNjcm9sbEJ5XCI7XG5cbnR5cGUgUGF0Y2ggPSA8VCBleHRlbmRzIFNjcm9sbE5hbWU+KHByb3A6IFQsIGZ1bmM6IChFbGVtZW50IHwgdHlwZW9mIHdpbmRvdylbVF0pID0+IHZvaWQ7XG5cbmNvbnN0IGNyZWF0ZVBvbHlmaWxsID1cbiAgICAoc2Nyb2xsTmFtZTogU2Nyb2xsTmFtZSwgcGF0Y2g6IFBhdGNoKSA9PlxuICAgIChjb25maWc/OiBJU2Nyb2xsQ29uZmlnKTogdm9pZCA9PiB7XG4gICAgICAgIGlmIChpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkKCkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHNjcm9sbE1ldGhvZCA9IHtcbiAgICAgICAgICAgIHNjcm9sbCxcbiAgICAgICAgICAgIHNjcm9sbFRvLFxuICAgICAgICAgICAgc2Nyb2xsQnksXG4gICAgICAgIH1bc2Nyb2xsTmFtZV07XG5cbiAgICAgICAgcGF0Y2goc2Nyb2xsTmFtZSwgZnVuY3Rpb24gKHRoaXM6IEVsZW1lbnQgfCB0eXBlb2Ygd2luZG93KTogdm9pZCB7XG4gICAgICAgICAgICBjb25zdCBhcmdzID0gYXJndW1lbnRzO1xuICAgICAgICAgICAgaWYgKGFyZ3VtZW50cy5sZW5ndGggPT09IDEpIHtcbiAgICAgICAgICAgICAgICBzY3JvbGxNZXRob2QodGhpcywgYXJnc1swXSBhcyBTY3JvbGxUb09wdGlvbnMsIGNvbmZpZyk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCBsZWZ0ID0gYXJnc1swXSBhcyBudW1iZXI7XG4gICAgICAgICAgICBjb25zdCB0b3AgPSBhcmdzWzFdIGFzIG51bWJlcjtcbiAgICAgICAgICAgIHNjcm9sbE1ldGhvZCh0aGlzLCB7IGxlZnQsIHRvcCB9KTtcbiAgICAgICAgfSk7XG4gICAgfTtcblxuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGxQb2x5ZmlsbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVQb2x5ZmlsbChcInNjcm9sbFwiLCBtb2RpZnlQcm90b3R5cGVzKTtcbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsVG9Qb2x5ZmlsbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVQb2x5ZmlsbChcInNjcm9sbFRvXCIsIG1vZGlmeVByb3RvdHlwZXMpO1xuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGxCeVBvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsQnlcIiwgbW9kaWZ5UHJvdG90eXBlcyk7XG5cbmV4cG9ydCBjb25zdCBtb2RpZnlXaW5kb3cgPSA8VCBleHRlbmRzIFwic2Nyb2xsXCIgfCBcInNjcm9sbFRvXCIgfCBcInNjcm9sbEJ5XCI+KHByb3A6IFQsIGZ1bmM6IHR5cGVvZiB3aW5kb3dbVF0pOiB2b2lkID0+IHtcbiAgICBtYXJrUG9seWZpbGwoZnVuYyk7XG4gICAgYmFja3VwTWV0aG9kKHdpbmRvdywgcHJvcCk7XG4gICAgd2luZG93W3Byb3BdID0gZnVuYztcbn07XG5cbmV4cG9ydCBjb25zdCB3aW5kb3dTY3JvbGxQb2x5ZmlsbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVQb2x5ZmlsbChcInNjcm9sbFwiLCBtb2RpZnlXaW5kb3cpO1xuZXhwb3J0IGNvbnN0IHdpbmRvd1Njcm9sbFRvUG9seWZpbGwgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlUG9seWZpbGwoXCJzY3JvbGxUb1wiLCBtb2RpZnlXaW5kb3cpO1xuZXhwb3J0IGNvbnN0IHdpbmRvd1Njcm9sbEJ5UG9seWZpbGwgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlUG9seWZpbGwoXCJzY3JvbGxCeVwiLCBtb2RpZnlXaW5kb3cpO1xuIiwiaW1wb3J0IHsgYmFja3VwTWV0aG9kLCBpc09iamVjdCwgaXNTY3JvbGxCZWhhdmlvclN1cHBvcnRlZCwgbW9kaWZ5UHJvdG90eXBlcyB9IGZyb20gXCIuL2NvbW1vbi5qc1wiO1xuaW1wb3J0IHR5cGUgeyBJU2Nyb2xsQ29uZmlnIH0gZnJvbSBcIi4vc2Nyb2xsLXN0ZXBcIjtcbmltcG9ydCB7IGVsZW1lbnRTY3JvbGxJbnRvVmlldyB9IGZyb20gXCIuL3Njcm9sbEludG9WaWV3LmpzXCI7XG5cbmZ1bmN0aW9uIGVsZW1lbnRTY3JvbGxJbnRvVmlld0Jvb2xlYW4odGhpczogRWxlbWVudCwgYWxpZ25Ub1RvcD86IHVua25vd24pIHtcbiAgICBlbGVtZW50U2Nyb2xsSW50b1ZpZXcodGhpcywge1xuICAgICAgICBibG9jazogYWxpZ25Ub1RvcCA/PyB0cnVlID8gXCJzdGFydFwiIDogXCJlbmRcIixcbiAgICAgICAgaW5saW5lOiBcIm5lYXJlc3RcIixcbiAgICB9KTtcbn1cblxuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGxJbnRvVmlld1BvbHlmaWxsID0gKGNvbmZpZz86IElTY3JvbGxDb25maWcpOiB2b2lkID0+IHtcbiAgICBpZiAoaXNTY3JvbGxCZWhhdmlvclN1cHBvcnRlZCgpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBvcmlnaW5hbEZ1bmMgPSBiYWNrdXBNZXRob2Qod2luZG93LkhUTUxFbGVtZW50LnByb3RvdHlwZSwgXCJzY3JvbGxJbnRvVmlld1wiLCBlbGVtZW50U2Nyb2xsSW50b1ZpZXdCb29sZWFuKTtcblxuICAgIG1vZGlmeVByb3RvdHlwZXMoXCJzY3JvbGxJbnRvVmlld1wiLCBmdW5jdGlvbiBzY3JvbGxJbnRvVmlldyh0aGlzOiBFbGVtZW50KTogdm9pZCB7XG4gICAgICAgIGNvbnN0IGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgICAgIGNvbnN0IG9wdGlvbnMgPSBhcmdzWzBdIGFzIHVua25vd247XG5cbiAgICAgICAgaWYgKGFyZ3MubGVuZ3RoID09PSAxICYmIGlzT2JqZWN0KG9wdGlvbnMpKSB7XG4gICAgICAgICAgICBlbGVtZW50U2Nyb2xsSW50b1ZpZXcodGhpcywgb3B0aW9ucyBhcyBTY3JvbGxJbnRvVmlld09wdGlvbnMsIGNvbmZpZyk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBvcmlnaW5hbEZ1bmMuYXBwbHkodGhpcywgYXJncyBhcyBuZXZlcik7XG4gICAgfSk7XG59O1xuIiwiaW1wb3J0IHsgaXNTY3JvbGxCZWhhdmlvclN1cHBvcnRlZCB9IGZyb20gXCIuL2NvbW1vbi5qc1wiO1xuaW1wb3J0IHR5cGUgeyBJU2Nyb2xsQ29uZmlnIH0gZnJvbSBcIi4vc2Nyb2xsLXN0ZXAuanNcIjtcbmltcG9ydCB7XG4gICAgZWxlbWVudFNjcm9sbEJ5UG9seWZpbGwsXG4gICAgZWxlbWVudFNjcm9sbFBvbHlmaWxsLFxuICAgIGVsZW1lbnRTY3JvbGxUb1BvbHlmaWxsLFxuICAgIHdpbmRvd1Njcm9sbEJ5UG9seWZpbGwsXG4gICAgd2luZG93U2Nyb2xsUG9seWZpbGwsXG4gICAgd2luZG93U2Nyb2xsVG9Qb2x5ZmlsbCxcbn0gZnJvbSBcIi4vc2Nyb2xsLnBvbHlmaWxsLmpzXCI7XG5pbXBvcnQgeyBlbGVtZW50U2Nyb2xsSW50b1ZpZXdQb2x5ZmlsbCB9IGZyb20gXCIuL3Njcm9sbEludG9WaWV3LnBvbHlmaWxsLmpzXCI7XG5cbmV4cG9ydCAqIGZyb20gXCIuL3Njcm9sbC5wb2x5ZmlsbC5qc1wiO1xuZXhwb3J0ICogZnJvbSBcIi4vc2Nyb2xsSW50b1ZpZXcucG9seWZpbGwuanNcIjtcblxuZXhwb3J0IGNvbnN0IHBvbHlmaWxsID0gKGNvbmZpZz86IElTY3JvbGxDb25maWcpOiB2b2lkID0+IHtcbiAgICBpZiAoaXNTY3JvbGxCZWhhdmlvclN1cHBvcnRlZCgpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBlbGVtZW50U2Nyb2xsUG9seWZpbGwoY29uZmlnKTtcbiAgICBlbGVtZW50U2Nyb2xsVG9Qb2x5ZmlsbChjb25maWcpO1xuICAgIGVsZW1lbnRTY3JvbGxCeVBvbHlmaWxsKGNvbmZpZyk7XG4gICAgZWxlbWVudFNjcm9sbEludG9WaWV3UG9seWZpbGwoY29uZmlnKTtcblxuICAgIHdpbmRvd1Njcm9sbFBvbHlmaWxsKGNvbmZpZyk7XG4gICAgd2luZG93U2Nyb2xsVG9Qb2x5ZmlsbChjb25maWcpO1xuICAgIHdpbmRvd1Njcm9sbEJ5UG9seWZpbGwoY29uZmlnKTtcbn07XG4iLCIvKlxuICAgICBfIF8gICAgICBfICAgICAgIF9cbiBfX198IChfKSBfX198IHwgX18gIChfKV9fX1xuLyBfX3wgfCB8LyBfX3wgfC8gLyAgfCAvIF9ffFxuXFxfXyBcXCB8IHwgKF9ffCAgIDwgXyB8IFxcX18gXFxcbnxfX18vX3xffFxcX19ffF98XFxfKF8pLyB8X19fL1xuICAgICAgICAgICAgICAgICAgIHxfXy9cblxuIFZlcnNpb246IDEuOC4xXG4gIEF1dGhvcjogS2VuIFdoZWVsZXJcbiBXZWJzaXRlOiBodHRwOi8va2Vud2hlZWxlci5naXRodWIuaW9cbiAgICBEb2NzOiBodHRwOi8va2Vud2hlZWxlci5naXRodWIuaW8vc2xpY2tcbiAgICBSZXBvOiBodHRwOi8vZ2l0aHViLmNvbS9rZW53aGVlbGVyL3NsaWNrXG4gIElzc3VlczogaHR0cDovL2dpdGh1Yi5jb20va2Vud2hlZWxlci9zbGljay9pc3N1ZXNcblxuICovXG4vKiBnbG9iYWwgd2luZG93LCBkb2N1bWVudCwgZGVmaW5lLCBqUXVlcnksIHNldEludGVydmFsLCBjbGVhckludGVydmFsICovXG47KGZ1bmN0aW9uKGZhY3RvcnkpIHtcbiAgICAndXNlIHN0cmljdCc7XG4gICAgaWYgKHR5cGVvZiBkZWZpbmUgPT09ICdmdW5jdGlvbicgJiYgZGVmaW5lLmFtZCkge1xuICAgICAgICBkZWZpbmUoWydqcXVlcnknXSwgZmFjdG9yeSk7XG4gICAgfSBlbHNlIGlmICh0eXBlb2YgZXhwb3J0cyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgbW9kdWxlLmV4cG9ydHMgPSBmYWN0b3J5KHJlcXVpcmUoJ2pxdWVyeScpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgICBmYWN0b3J5KGpRdWVyeSk7XG4gICAgfVxuXG59KGZ1bmN0aW9uKCQpIHtcbiAgICAndXNlIHN0cmljdCc7XG4gICAgdmFyIFNsaWNrID0gd2luZG93LlNsaWNrIHx8IHt9O1xuXG4gICAgU2xpY2sgPSAoZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIGluc3RhbmNlVWlkID0gMDtcblxuICAgICAgICBmdW5jdGlvbiBTbGljayhlbGVtZW50LCBzZXR0aW5ncykge1xuXG4gICAgICAgICAgICB2YXIgXyA9IHRoaXMsIGRhdGFTZXR0aW5ncztcblxuICAgICAgICAgICAgXy5kZWZhdWx0cyA9IHtcbiAgICAgICAgICAgICAgICBhY2Nlc3NpYmlsaXR5OiB0cnVlLFxuICAgICAgICAgICAgICAgIGFkYXB0aXZlSGVpZ2h0OiBmYWxzZSxcbiAgICAgICAgICAgICAgICBhcHBlbmRBcnJvd3M6ICQoZWxlbWVudCksXG4gICAgICAgICAgICAgICAgYXBwZW5kRG90czogJChlbGVtZW50KSxcbiAgICAgICAgICAgICAgICBhcnJvd3M6IHRydWUsXG4gICAgICAgICAgICAgICAgYXNOYXZGb3I6IG51bGwsXG4gICAgICAgICAgICAgICAgcHJldkFycm93OiAnPGJ1dHRvbiBjbGFzcz1cInNsaWNrLXByZXZcIiBhcmlhLWxhYmVsPVwiUHJldmlvdXNcIiB0eXBlPVwiYnV0dG9uXCI+UHJldmlvdXM8L2J1dHRvbj4nLFxuICAgICAgICAgICAgICAgIG5leHRBcnJvdzogJzxidXR0b24gY2xhc3M9XCJzbGljay1uZXh0XCIgYXJpYS1sYWJlbD1cIk5leHRcIiB0eXBlPVwiYnV0dG9uXCI+TmV4dDwvYnV0dG9uPicsXG4gICAgICAgICAgICAgICAgYXV0b3BsYXk6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGF1dG9wbGF5U3BlZWQ6IDMwMDAsXG4gICAgICAgICAgICAgICAgY2VudGVyTW9kZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgY2VudGVyUGFkZGluZzogJzUwcHgnLFxuICAgICAgICAgICAgICAgIGNzc0Vhc2U6ICdlYXNlJyxcbiAgICAgICAgICAgICAgICBjdXN0b21QYWdpbmc6IGZ1bmN0aW9uKHNsaWRlciwgaSkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gJCgnPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgLz4nKS50ZXh0KGkgKyAxKTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGRvdHM6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGRvdHNDbGFzczogJ3NsaWNrLWRvdHMnLFxuICAgICAgICAgICAgICAgIGRyYWdnYWJsZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICBlYXNpbmc6ICdsaW5lYXInLFxuICAgICAgICAgICAgICAgIGVkZ2VGcmljdGlvbjogMC4zNSxcbiAgICAgICAgICAgICAgICBmYWRlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBmb2N1c09uU2VsZWN0OiBmYWxzZSxcbiAgICAgICAgICAgICAgICBmb2N1c09uQ2hhbmdlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBpbmZpbml0ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICBpbml0aWFsU2xpZGU6IDAsXG4gICAgICAgICAgICAgICAgbGF6eUxvYWQ6ICdvbmRlbWFuZCcsXG4gICAgICAgICAgICAgICAgbW9iaWxlRmlyc3Q6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHBhdXNlT25Ib3ZlcjogdHJ1ZSxcbiAgICAgICAgICAgICAgICBwYXVzZU9uRm9jdXM6IHRydWUsXG4gICAgICAgICAgICAgICAgcGF1c2VPbkRvdHNIb3ZlcjogZmFsc2UsXG4gICAgICAgICAgICAgICAgcmVzcG9uZFRvOiAnd2luZG93JyxcbiAgICAgICAgICAgICAgICByZXNwb25zaXZlOiBudWxsLFxuICAgICAgICAgICAgICAgIHJvd3M6IDEsXG4gICAgICAgICAgICAgICAgcnRsOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBzbGlkZTogJycsXG4gICAgICAgICAgICAgICAgc2xpZGVzUGVyUm93OiAxLFxuICAgICAgICAgICAgICAgIHNsaWRlc1RvU2hvdzogMSxcbiAgICAgICAgICAgICAgICBzbGlkZXNUb1Njcm9sbDogMSxcbiAgICAgICAgICAgICAgICBzcGVlZDogNTAwLFxuICAgICAgICAgICAgICAgIHN3aXBlOiB0cnVlLFxuICAgICAgICAgICAgICAgIHN3aXBlVG9TbGlkZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgdG91Y2hNb3ZlOiB0cnVlLFxuICAgICAgICAgICAgICAgIHRvdWNoVGhyZXNob2xkOiA1LFxuICAgICAgICAgICAgICAgIHVzZUNTUzogdHJ1ZSxcbiAgICAgICAgICAgICAgICB1c2VUcmFuc2Zvcm06IHRydWUsXG4gICAgICAgICAgICAgICAgdmFyaWFibGVXaWR0aDogZmFsc2UsXG4gICAgICAgICAgICAgICAgdmVydGljYWw6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHZlcnRpY2FsU3dpcGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgd2FpdEZvckFuaW1hdGU6IHRydWUsXG4gICAgICAgICAgICAgICAgekluZGV4OiAxMDAwXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBfLmluaXRpYWxzID0ge1xuICAgICAgICAgICAgICAgIGFuaW1hdGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgZHJhZ2dpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGF1dG9QbGF5VGltZXI6IG51bGwsXG4gICAgICAgICAgICAgICAgY3VycmVudERpcmVjdGlvbjogMCxcbiAgICAgICAgICAgICAgICBjdXJyZW50TGVmdDogbnVsbCxcbiAgICAgICAgICAgICAgICBjdXJyZW50U2xpZGU6IDAsXG4gICAgICAgICAgICAgICAgZGlyZWN0aW9uOiAxLFxuICAgICAgICAgICAgICAgICRkb3RzOiBudWxsLFxuICAgICAgICAgICAgICAgIGxpc3RXaWR0aDogbnVsbCxcbiAgICAgICAgICAgICAgICBsaXN0SGVpZ2h0OiBudWxsLFxuICAgICAgICAgICAgICAgIGxvYWRJbmRleDogMCxcbiAgICAgICAgICAgICAgICAkbmV4dEFycm93OiBudWxsLFxuICAgICAgICAgICAgICAgICRwcmV2QXJyb3c6IG51bGwsXG4gICAgICAgICAgICAgICAgc2Nyb2xsaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBzbGlkZUNvdW50OiBudWxsLFxuICAgICAgICAgICAgICAgIHNsaWRlV2lkdGg6IG51bGwsXG4gICAgICAgICAgICAgICAgJHNsaWRlVHJhY2s6IG51bGwsXG4gICAgICAgICAgICAgICAgJHNsaWRlczogbnVsbCxcbiAgICAgICAgICAgICAgICBzbGlkaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBzbGlkZU9mZnNldDogMCxcbiAgICAgICAgICAgICAgICBzd2lwZUxlZnQ6IG51bGwsXG4gICAgICAgICAgICAgICAgc3dpcGluZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgJGxpc3Q6IG51bGwsXG4gICAgICAgICAgICAgICAgdG91Y2hPYmplY3Q6IHt9LFxuICAgICAgICAgICAgICAgIHRyYW5zZm9ybXNFbmFibGVkOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB1bnNsaWNrZWQ6IGZhbHNlXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAkLmV4dGVuZChfLCBfLmluaXRpYWxzKTtcblxuICAgICAgICAgICAgXy5hY3RpdmVCcmVha3BvaW50ID0gbnVsbDtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSBudWxsO1xuICAgICAgICAgICAgXy5hbmltUHJvcCA9IG51bGw7XG4gICAgICAgICAgICBfLmJyZWFrcG9pbnRzID0gW107XG4gICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5ncyA9IFtdO1xuICAgICAgICAgICAgXy5jc3NUcmFuc2l0aW9ucyA9IGZhbHNlO1xuICAgICAgICAgICAgXy5mb2N1c3NlZCA9IGZhbHNlO1xuICAgICAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuICAgICAgICAgICAgXy5oaWRkZW4gPSAnaGlkZGVuJztcbiAgICAgICAgICAgIF8ucGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgICAgIF8ucG9zaXRpb25Qcm9wID0gbnVsbDtcbiAgICAgICAgICAgIF8ucmVzcG9uZFRvID0gbnVsbDtcbiAgICAgICAgICAgIF8ucm93Q291bnQgPSAxO1xuICAgICAgICAgICAgXy5zaG91bGRDbGljayA9IHRydWU7XG4gICAgICAgICAgICBfLiRzbGlkZXIgPSAkKGVsZW1lbnQpO1xuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBudWxsO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gbnVsbDtcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSBudWxsO1xuICAgICAgICAgICAgXy52aXNpYmlsaXR5Q2hhbmdlID0gJ3Zpc2liaWxpdHljaGFuZ2UnO1xuICAgICAgICAgICAgXy53aW5kb3dXaWR0aCA9IDA7XG4gICAgICAgICAgICBfLndpbmRvd1RpbWVyID0gbnVsbDtcblxuICAgICAgICAgICAgZGF0YVNldHRpbmdzID0gJChlbGVtZW50KS5kYXRhKCdzbGljaycpIHx8IHt9O1xuXG4gICAgICAgICAgICBfLm9wdGlvbnMgPSAkLmV4dGVuZCh7fSwgXy5kZWZhdWx0cywgc2V0dGluZ3MsIGRhdGFTZXR0aW5ncyk7XG5cbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcblxuICAgICAgICAgICAgXy5vcmlnaW5hbFNldHRpbmdzID0gXy5vcHRpb25zO1xuXG4gICAgICAgICAgICBpZiAodHlwZW9mIGRvY3VtZW50Lm1vekhpZGRlbiAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICBfLmhpZGRlbiA9ICdtb3pIaWRkZW4nO1xuICAgICAgICAgICAgICAgIF8udmlzaWJpbGl0eUNoYW5nZSA9ICdtb3p2aXNpYmlsaXR5Y2hhbmdlJztcbiAgICAgICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIGRvY3VtZW50LndlYmtpdEhpZGRlbiAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICBfLmhpZGRlbiA9ICd3ZWJraXRIaWRkZW4nO1xuICAgICAgICAgICAgICAgIF8udmlzaWJpbGl0eUNoYW5nZSA9ICd3ZWJraXR2aXNpYmlsaXR5Y2hhbmdlJztcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5hdXRvUGxheSA9ICQucHJveHkoXy5hdXRvUGxheSwgXyk7XG4gICAgICAgICAgICBfLmF1dG9QbGF5Q2xlYXIgPSAkLnByb3h5KF8uYXV0b1BsYXlDbGVhciwgXyk7XG4gICAgICAgICAgICBfLmF1dG9QbGF5SXRlcmF0b3IgPSAkLnByb3h5KF8uYXV0b1BsYXlJdGVyYXRvciwgXyk7XG4gICAgICAgICAgICBfLmNoYW5nZVNsaWRlID0gJC5wcm94eShfLmNoYW5nZVNsaWRlLCBfKTtcbiAgICAgICAgICAgIF8uY2xpY2tIYW5kbGVyID0gJC5wcm94eShfLmNsaWNrSGFuZGxlciwgXyk7XG4gICAgICAgICAgICBfLnNlbGVjdEhhbmRsZXIgPSAkLnByb3h5KF8uc2VsZWN0SGFuZGxlciwgXyk7XG4gICAgICAgICAgICBfLnNldFBvc2l0aW9uID0gJC5wcm94eShfLnNldFBvc2l0aW9uLCBfKTtcbiAgICAgICAgICAgIF8uc3dpcGVIYW5kbGVyID0gJC5wcm94eShfLnN3aXBlSGFuZGxlciwgXyk7XG4gICAgICAgICAgICBfLmRyYWdIYW5kbGVyID0gJC5wcm94eShfLmRyYWdIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8ua2V5SGFuZGxlciA9ICQucHJveHkoXy5rZXlIYW5kbGVyLCBfKTtcblxuICAgICAgICAgICAgXy5pbnN0YW5jZVVpZCA9IGluc3RhbmNlVWlkKys7XG5cbiAgICAgICAgICAgIC8vIEEgc2ltcGxlIHdheSB0byBjaGVjayBmb3IgSFRNTCBzdHJpbmdzXG4gICAgICAgICAgICAvLyBTdHJpY3QgSFRNTCByZWNvZ25pdGlvbiAobXVzdCBzdGFydCB3aXRoIDwpXG4gICAgICAgICAgICAvLyBFeHRyYWN0ZWQgZnJvbSBqUXVlcnkgdjEuMTEgc291cmNlXG4gICAgICAgICAgICBfLmh0bWxFeHByID0gL14oPzpcXHMqKDxbXFx3XFxXXSs+KVtePl0qKSQvO1xuXG5cbiAgICAgICAgICAgIF8ucmVnaXN0ZXJCcmVha3BvaW50cygpO1xuICAgICAgICAgICAgXy5pbml0KHRydWUpO1xuXG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gU2xpY2s7XG5cbiAgICB9KCkpO1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFjdGl2YXRlQURBID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1hY3RpdmUnKS5hdHRyKHtcbiAgICAgICAgICAgICdhcmlhLWhpZGRlbic6ICdmYWxzZSdcbiAgICAgICAgfSkuZmluZCgnYSwgaW5wdXQsIGJ1dHRvbiwgc2VsZWN0JykuYXR0cih7XG4gICAgICAgICAgICAndGFiaW5kZXgnOiAnMCdcbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFkZFNsaWRlID0gU2xpY2sucHJvdG90eXBlLnNsaWNrQWRkID0gZnVuY3Rpb24obWFya3VwLCBpbmRleCwgYWRkQmVmb3JlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICh0eXBlb2YoaW5kZXgpID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICAgIGFkZEJlZm9yZSA9IGluZGV4O1xuICAgICAgICAgICAgaW5kZXggPSBudWxsO1xuICAgICAgICB9IGVsc2UgaWYgKGluZGV4IDwgMCB8fCAoaW5kZXggPj0gXy5zbGlkZUNvdW50KSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgXy51bmxvYWQoKTtcblxuICAgICAgICBpZiAodHlwZW9mKGluZGV4KSA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgICAgIGlmIChpbmRleCA9PT0gMCAmJiBfLiRzbGlkZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChhZGRCZWZvcmUpIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuaW5zZXJ0QmVmb3JlKF8uJHNsaWRlcy5lcShpbmRleCkpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuaW5zZXJ0QWZ0ZXIoXy4kc2xpZGVzLmVxKGluZGV4KSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpZiAoYWRkQmVmb3JlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLnByZXBlbmRUbyhfLiRzbGlkZVRyYWNrKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJChtYXJrdXApLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVzID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmFwcGVuZChfLiRzbGlkZXMpO1xuXG4gICAgICAgIF8uJHNsaWRlcy5lYWNoKGZ1bmN0aW9uKGluZGV4LCBlbGVtZW50KSB7XG4gICAgICAgICAgICAkKGVsZW1lbnQpLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBpbmRleCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlc0NhY2hlID0gXy4kc2xpZGVzO1xuXG4gICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFuaW1hdGVIZWlnaHQgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PT0gMSAmJiBfLm9wdGlvbnMuYWRhcHRpdmVIZWlnaHQgPT09IHRydWUgJiYgXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdmFyIHRhcmdldEhlaWdodCA9IF8uJHNsaWRlcy5lcShfLmN1cnJlbnRTbGlkZSkub3V0ZXJIZWlnaHQodHJ1ZSk7XG4gICAgICAgICAgICBfLiRsaXN0LmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgIGhlaWdodDogdGFyZ2V0SGVpZ2h0XG4gICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQpO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hbmltYXRlU2xpZGUgPSBmdW5jdGlvbih0YXJnZXRMZWZ0LCBjYWxsYmFjaykge1xuXG4gICAgICAgIHZhciBhbmltUHJvcHMgPSB7fSxcbiAgICAgICAgICAgIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYW5pbWF0ZUhlaWdodCgpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlICYmIF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHRhcmdldExlZnQgPSAtdGFyZ2V0TGVmdDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoXy50cmFuc2Zvcm1zRW5hYmxlZCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICAgICAgbGVmdDogdGFyZ2V0TGVmdFxuICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZywgY2FsbGJhY2spO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICB0b3A6IHRhcmdldExlZnRcbiAgICAgICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBpZiAoXy5jc3NUcmFuc2l0aW9ucyA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRMZWZ0ID0gLShfLmN1cnJlbnRMZWZ0KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgJCh7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1TdGFydDogXy5jdXJyZW50TGVmdFxuICAgICAgICAgICAgICAgIH0pLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICBhbmltU3RhcnQ6IHRhcmdldExlZnRcbiAgICAgICAgICAgICAgICB9LCB7XG4gICAgICAgICAgICAgICAgICAgIGR1cmF0aW9uOiBfLm9wdGlvbnMuc3BlZWQsXG4gICAgICAgICAgICAgICAgICAgIGVhc2luZzogXy5vcHRpb25zLmVhc2luZyxcbiAgICAgICAgICAgICAgICAgICAgc3RlcDogZnVuY3Rpb24obm93KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBub3cgPSBNYXRoLmNlaWwobm93KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYW5pbVByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZSgnICtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbm93ICsgJ3B4LCAwcHgpJztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhhbmltUHJvcHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlKDBweCwnICtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbm93ICsgJ3B4KSc7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoYW5pbVByb3BzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGU6IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2suY2FsbCgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICBfLmFwcGx5VHJhbnNpdGlvbigpO1xuICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSBNYXRoLmNlaWwodGFyZ2V0TGVmdCk7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlM2QoJyArIHRhcmdldExlZnQgKyAncHgsIDBweCwgMHB4KSc7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZTNkKDBweCwnICsgdGFyZ2V0TGVmdCArICdweCwgMHB4KSc7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKGFuaW1Qcm9wcyk7XG5cbiAgICAgICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgXy5kaXNhYmxlVHJhbnNpdGlvbigpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBjYWxsYmFjay5jYWxsKCk7XG4gICAgICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXROYXZUYXJnZXQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBhc05hdkZvciA9IF8ub3B0aW9ucy5hc05hdkZvcjtcblxuICAgICAgICBpZiAoIGFzTmF2Rm9yICYmIGFzTmF2Rm9yICE9PSBudWxsICkge1xuICAgICAgICAgICAgYXNOYXZGb3IgPSAkKGFzTmF2Rm9yKS5ub3QoXy4kc2xpZGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBhc05hdkZvcjtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXNOYXZGb3IgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGFzTmF2Rm9yID0gXy5nZXROYXZUYXJnZXQoKTtcblxuICAgICAgICBpZiAoIGFzTmF2Rm9yICE9PSBudWxsICYmIHR5cGVvZiBhc05hdkZvciA9PT0gJ29iamVjdCcgKSB7XG4gICAgICAgICAgICBhc05hdkZvci5lYWNoKGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIHZhciB0YXJnZXQgPSAkKHRoaXMpLnNsaWNrKCdnZXRTbGljaycpO1xuICAgICAgICAgICAgICAgIGlmKCF0YXJnZXQudW5zbGlja2VkKSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldC5zbGlkZUhhbmRsZXIoaW5kZXgsIHRydWUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFwcGx5VHJhbnNpdGlvbiA9IGZ1bmN0aW9uKHNsaWRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdHJhbnNpdGlvbiA9IHt9O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIHRyYW5zaXRpb25bXy50cmFuc2l0aW9uVHlwZV0gPSBfLnRyYW5zZm9ybVR5cGUgKyAnICcgKyBfLm9wdGlvbnMuc3BlZWQgKyAnbXMgJyArIF8ub3B0aW9ucy5jc3NFYXNlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdHJhbnNpdGlvbltfLnRyYW5zaXRpb25UeXBlXSA9ICdvcGFjaXR5ICcgKyBfLm9wdGlvbnMuc3BlZWQgKyAnbXMgJyArIF8ub3B0aW9ucy5jc3NFYXNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGUpLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hdXRvUGxheSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5Q2xlYXIoKTtcblxuICAgICAgICBpZiAoIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKSB7XG4gICAgICAgICAgICBfLmF1dG9QbGF5VGltZXIgPSBzZXRJbnRlcnZhbCggXy5hdXRvUGxheUl0ZXJhdG9yLCBfLm9wdGlvbnMuYXV0b3BsYXlTcGVlZCApO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmF1dG9QbGF5Q2xlYXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uYXV0b1BsYXlUaW1lcikge1xuICAgICAgICAgICAgY2xlYXJJbnRlcnZhbChfLmF1dG9QbGF5VGltZXIpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmF1dG9QbGF5SXRlcmF0b3IgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBzbGlkZVRvID0gXy5jdXJyZW50U2xpZGUgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgaWYgKCAhXy5wYXVzZWQgJiYgIV8uaW50ZXJydXB0ZWQgJiYgIV8uZm9jdXNzZWQgKSB7XG5cbiAgICAgICAgICAgIGlmICggXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSApIHtcblxuICAgICAgICAgICAgICAgIGlmICggXy5kaXJlY3Rpb24gPT09IDEgJiYgKCBfLmN1cnJlbnRTbGlkZSArIDEgKSA9PT0gKCBfLnNsaWRlQ291bnQgLSAxICkpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5kaXJlY3Rpb24gPSAwO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGVsc2UgaWYgKCBfLmRpcmVjdGlvbiA9PT0gMCApIHtcblxuICAgICAgICAgICAgICAgICAgICBzbGlkZVRvID0gXy5jdXJyZW50U2xpZGUgLSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKCBfLmN1cnJlbnRTbGlkZSAtIDEgPT09IDAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLmRpcmVjdGlvbiA9IDE7XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLnNsaWRlSGFuZGxlciggc2xpZGVUbyApO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGRBcnJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgKSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdyA9ICQoXy5vcHRpb25zLnByZXZBcnJvdykuYWRkQ2xhc3MoJ3NsaWNrLWFycm93Jyk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cgPSAkKF8ub3B0aW9ucy5uZXh0QXJyb3cpLmFkZENsYXNzKCdzbGljay1hcnJvdycpO1xuXG4gICAgICAgICAgICBpZiggXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcblxuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2staGlkZGVuJykucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gdGFiaW5kZXgnKTtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWhpZGRlbicpLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIHRhYmluZGV4Jyk7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5wcmV2QXJyb3cpKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5wcmVwZW5kVG8oXy5vcHRpb25zLmFwcGVuZEFycm93cyk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMubmV4dEFycm93KSkge1xuICAgICAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cuYXBwZW5kVG8oXy5vcHRpb25zLmFwcGVuZEFycm93cyk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSAhPT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3dcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stZGlzYWJsZWQnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5hZGQoIF8uJG5leHRBcnJvdyApXG5cbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1oaWRkZW4nKVxuICAgICAgICAgICAgICAgICAgICAuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICAgICAnYXJpYS1kaXNhYmxlZCc6ICd0cnVlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICd0YWJpbmRleCc6ICctMSdcbiAgICAgICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmJ1aWxkRG90cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGksIGRvdDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLWRvdHRlZCcpO1xuXG4gICAgICAgICAgICBkb3QgPSAkKCc8dWwgLz4nKS5hZGRDbGFzcyhfLm9wdGlvbnMuZG90c0NsYXNzKTtcblxuICAgICAgICAgICAgZm9yIChpID0gMDsgaSA8PSBfLmdldERvdENvdW50KCk7IGkgKz0gMSkge1xuICAgICAgICAgICAgICAgIGRvdC5hcHBlbmQoJCgnPGxpIC8+JykuYXBwZW5kKF8ub3B0aW9ucy5jdXN0b21QYWdpbmcuY2FsbCh0aGlzLCBfLCBpKSkpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLiRkb3RzID0gZG90LmFwcGVuZFRvKF8ub3B0aW9ucy5hcHBlbmREb3RzKTtcblxuICAgICAgICAgICAgXy4kZG90cy5maW5kKCdsaScpLmZpcnN0KCkuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGRPdXQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVzID1cbiAgICAgICAgICAgIF8uJHNsaWRlclxuICAgICAgICAgICAgICAgIC5jaGlsZHJlbiggXy5vcHRpb25zLnNsaWRlICsgJzpub3QoLnNsaWNrLWNsb25lZCknKVxuICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stc2xpZGUnKTtcblxuICAgICAgICBfLnNsaWRlQ291bnQgPSBfLiRzbGlkZXMubGVuZ3RoO1xuXG4gICAgICAgIF8uJHNsaWRlcy5lYWNoKGZ1bmN0aW9uKGluZGV4LCBlbGVtZW50KSB7XG4gICAgICAgICAgICAkKGVsZW1lbnQpXG4gICAgICAgICAgICAgICAgLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBpbmRleClcbiAgICAgICAgICAgICAgICAuZGF0YSgnb3JpZ2luYWxTdHlsaW5nJywgJChlbGVtZW50KS5hdHRyKCdzdHlsZScpIHx8ICcnKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVyLmFkZENsYXNzKCdzbGljay1zbGlkZXInKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrID0gKF8uc2xpZGVDb3VudCA9PT0gMCkgP1xuICAgICAgICAgICAgJCgnPGRpdiBjbGFzcz1cInNsaWNrLXRyYWNrXCIvPicpLmFwcGVuZFRvKF8uJHNsaWRlcikgOlxuICAgICAgICAgICAgXy4kc2xpZGVzLndyYXBBbGwoJzxkaXYgY2xhc3M9XCJzbGljay10cmFja1wiLz4nKS5wYXJlbnQoKTtcblxuICAgICAgICBfLiRsaXN0ID0gXy4kc2xpZGVUcmFjay53cmFwKFxuICAgICAgICAgICAgJzxkaXYgY2xhc3M9XCJzbGljay1saXN0XCIvPicpLnBhcmVudCgpO1xuICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcygnb3BhY2l0eScsIDApO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSB8fCBfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPSAxO1xuICAgICAgICB9XG5cbiAgICAgICAgJCgnaW1nW2RhdGEtbGF6eV0nLCBfLiRzbGlkZXIpLm5vdCgnW3NyY10nKS5hZGRDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgICAgIF8uc2V0dXBJbmZpbml0ZSgpO1xuXG4gICAgICAgIF8uYnVpbGRBcnJvd3MoKTtcblxuICAgICAgICBfLmJ1aWxkRG90cygpO1xuXG4gICAgICAgIF8udXBkYXRlRG90cygpO1xuXG5cbiAgICAgICAgXy5zZXRTbGlkZUNsYXNzZXModHlwZW9mIF8uY3VycmVudFNsaWRlID09PSAnbnVtYmVyJyA/IF8uY3VycmVudFNsaWRlIDogMCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kcmFnZ2FibGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJGxpc3QuYWRkQ2xhc3MoJ2RyYWdnYWJsZScpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmJ1aWxkUm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgYSwgYiwgYywgbmV3U2xpZGVzLCBudW1PZlNsaWRlcywgb3JpZ2luYWxTbGlkZXMsc2xpZGVzUGVyU2VjdGlvbjtcblxuICAgICAgICBuZXdTbGlkZXMgPSBkb2N1bWVudC5jcmVhdGVEb2N1bWVudEZyYWdtZW50KCk7XG4gICAgICAgIG9yaWdpbmFsU2xpZGVzID0gXy4kc2xpZGVyLmNoaWxkcmVuKCk7XG5cbiAgICAgICAgaWYoXy5vcHRpb25zLnJvd3MgPiAwKSB7XG5cbiAgICAgICAgICAgIHNsaWRlc1BlclNlY3Rpb24gPSBfLm9wdGlvbnMuc2xpZGVzUGVyUm93ICogXy5vcHRpb25zLnJvd3M7XG4gICAgICAgICAgICBudW1PZlNsaWRlcyA9IE1hdGguY2VpbChcbiAgICAgICAgICAgICAgICBvcmlnaW5hbFNsaWRlcy5sZW5ndGggLyBzbGlkZXNQZXJTZWN0aW9uXG4gICAgICAgICAgICApO1xuXG4gICAgICAgICAgICBmb3IoYSA9IDA7IGEgPCBudW1PZlNsaWRlczsgYSsrKXtcbiAgICAgICAgICAgICAgICB2YXIgc2xpZGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgICAgICAgICBmb3IoYiA9IDA7IGIgPCBfLm9wdGlvbnMucm93czsgYisrKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciByb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgICAgICAgICAgICAgZm9yKGMgPSAwOyBjIDwgXy5vcHRpb25zLnNsaWRlc1BlclJvdzsgYysrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB2YXIgdGFyZ2V0ID0gKGEgKiBzbGlkZXNQZXJTZWN0aW9uICsgKChiICogXy5vcHRpb25zLnNsaWRlc1BlclJvdykgKyBjKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAob3JpZ2luYWxTbGlkZXMuZ2V0KHRhcmdldCkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByb3cuYXBwZW5kQ2hpbGQob3JpZ2luYWxTbGlkZXMuZ2V0KHRhcmdldCkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHNsaWRlLmFwcGVuZENoaWxkKHJvdyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIG5ld1NsaWRlcy5hcHBlbmRDaGlsZChzbGlkZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci5lbXB0eSgpLmFwcGVuZChuZXdTbGlkZXMpO1xuICAgICAgICAgICAgXy4kc2xpZGVyLmNoaWxkcmVuKCkuY2hpbGRyZW4oKS5jaGlsZHJlbigpXG4gICAgICAgICAgICAgICAgLmNzcyh7XG4gICAgICAgICAgICAgICAgICAgICd3aWR0aCc6KDEwMCAvIF8ub3B0aW9ucy5zbGlkZXNQZXJSb3cpICsgJyUnLFxuICAgICAgICAgICAgICAgICAgICAnZGlzcGxheSc6ICdpbmxpbmUtYmxvY2snXG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jaGVja1Jlc3BvbnNpdmUgPSBmdW5jdGlvbihpbml0aWFsLCBmb3JjZVVwZGF0ZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGJyZWFrcG9pbnQsIHRhcmdldEJyZWFrcG9pbnQsIHJlc3BvbmRUb1dpZHRoLCB0cmlnZ2VyQnJlYWtwb2ludCA9IGZhbHNlO1xuICAgICAgICB2YXIgc2xpZGVyV2lkdGggPSBfLiRzbGlkZXIud2lkdGgoKTtcbiAgICAgICAgdmFyIHdpbmRvd1dpZHRoID0gd2luZG93LmlubmVyV2lkdGggfHwgJCh3aW5kb3cpLndpZHRoKCk7XG5cbiAgICAgICAgaWYgKF8ucmVzcG9uZFRvID09PSAnd2luZG93Jykge1xuICAgICAgICAgICAgcmVzcG9uZFRvV2lkdGggPSB3aW5kb3dXaWR0aDtcbiAgICAgICAgfSBlbHNlIGlmIChfLnJlc3BvbmRUbyA9PT0gJ3NsaWRlcicpIHtcbiAgICAgICAgICAgIHJlc3BvbmRUb1dpZHRoID0gc2xpZGVyV2lkdGg7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5yZXNwb25kVG8gPT09ICdtaW4nKSB7XG4gICAgICAgICAgICByZXNwb25kVG9XaWR0aCA9IE1hdGgubWluKHdpbmRvd1dpZHRoLCBzbGlkZXJXaWR0aCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5yZXNwb25zaXZlICYmXG4gICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZS5sZW5ndGggJiZcbiAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnQgPSBudWxsO1xuXG4gICAgICAgICAgICBmb3IgKGJyZWFrcG9pbnQgaW4gXy5icmVha3BvaW50cykge1xuICAgICAgICAgICAgICAgIGlmIChfLmJyZWFrcG9pbnRzLmhhc093blByb3BlcnR5KGJyZWFrcG9pbnQpKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChfLm9yaWdpbmFsU2V0dGluZ3MubW9iaWxlRmlyc3QgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVzcG9uZFRvV2lkdGggPCBfLmJyZWFrcG9pbnRzW2JyZWFrcG9pbnRdKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludCA9IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF07XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVzcG9uZFRvV2lkdGggPiBfLmJyZWFrcG9pbnRzW2JyZWFrcG9pbnRdKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludCA9IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF07XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0YXJnZXRCcmVha3BvaW50ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uYWN0aXZlQnJlYWtwb2ludCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICBpZiAodGFyZ2V0QnJlYWtwb2ludCAhPT0gXy5hY3RpdmVCcmVha3BvaW50IHx8IGZvcmNlVXBkYXRlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoXy5icmVha3BvaW50U2V0dGluZ3NbdGFyZ2V0QnJlYWtwb2ludF0gPT09ICd1bnNsaWNrJykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8udW5zbGljayh0YXJnZXRCcmVha3BvaW50KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zID0gJC5leHRlbmQoe30sIF8ub3JpZ2luYWxTZXR0aW5ncyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50U2V0dGluZ3NbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50XSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGluaXRpYWwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLnJlZnJlc2goaW5pdGlhbCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICB0cmlnZ2VyQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPSB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgICAgICBpZiAoXy5icmVha3BvaW50U2V0dGluZ3NbdGFyZ2V0QnJlYWtwb2ludF0gPT09ICd1bnNsaWNrJykge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy51bnNsaWNrKHRhcmdldEJyZWFrcG9pbnQpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zID0gJC5leHRlbmQoe30sIF8ub3JpZ2luYWxTZXR0aW5ncyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5nc1tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludF0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGluaXRpYWwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnJlZnJlc2goaW5pdGlhbCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgdHJpZ2dlckJyZWFrcG9pbnQgPSB0YXJnZXRCcmVha3BvaW50O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uYWN0aXZlQnJlYWtwb2ludCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMgPSBfLm9yaWdpbmFsU2V0dGluZ3M7XG4gICAgICAgICAgICAgICAgICAgIGlmIChpbml0aWFsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgXy5yZWZyZXNoKGluaXRpYWwpO1xuICAgICAgICAgICAgICAgICAgICB0cmlnZ2VyQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBvbmx5IHRyaWdnZXIgYnJlYWtwb2ludHMgZHVyaW5nIGFuIGFjdHVhbCBicmVhay4gbm90IG9uIGluaXRpYWxpemUuXG4gICAgICAgICAgICBpZiggIWluaXRpYWwgJiYgdHJpZ2dlckJyZWFrcG9pbnQgIT09IGZhbHNlICkge1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdicmVha3BvaW50JywgW18sIHRyaWdnZXJCcmVha3BvaW50XSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2hhbmdlU2xpZGUgPSBmdW5jdGlvbihldmVudCwgZG9udEFuaW1hdGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICAkdGFyZ2V0ID0gJChldmVudC5jdXJyZW50VGFyZ2V0KSxcbiAgICAgICAgICAgIGluZGV4T2Zmc2V0LCBzbGlkZU9mZnNldCwgdW5ldmVuT2Zmc2V0O1xuXG4gICAgICAgIC8vIElmIHRhcmdldCBpcyBhIGxpbmssIHByZXZlbnQgZGVmYXVsdCBhY3Rpb24uXG4gICAgICAgIGlmKCR0YXJnZXQuaXMoJ2EnKSkge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIElmIHRhcmdldCBpcyBub3QgdGhlIDxsaT4gZWxlbWVudCAoaWU6IGEgY2hpbGQpLCBmaW5kIHRoZSA8bGk+LlxuICAgICAgICBpZighJHRhcmdldC5pcygnbGknKSkge1xuICAgICAgICAgICAgJHRhcmdldCA9ICR0YXJnZXQuY2xvc2VzdCgnbGknKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHVuZXZlbk9mZnNldCA9IChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApO1xuICAgICAgICBpbmRleE9mZnNldCA9IHVuZXZlbk9mZnNldCA/IDAgOiAoXy5zbGlkZUNvdW50IC0gXy5jdXJyZW50U2xpZGUpICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuXG4gICAgICAgIHN3aXRjaCAoZXZlbnQuZGF0YS5tZXNzYWdlKSB7XG5cbiAgICAgICAgICAgIGNhc2UgJ3ByZXZpb3VzJzpcbiAgICAgICAgICAgICAgICBzbGlkZU9mZnNldCA9IGluZGV4T2Zmc2V0ID09PSAwID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIGluZGV4T2Zmc2V0O1xuICAgICAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKF8uY3VycmVudFNsaWRlIC0gc2xpZGVPZmZzZXQsIGZhbHNlLCBkb250QW5pbWF0ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlICduZXh0JzpcbiAgICAgICAgICAgICAgICBzbGlkZU9mZnNldCA9IGluZGV4T2Zmc2V0ID09PSAwID8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDogaW5kZXhPZmZzZXQ7XG4gICAgICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoXy5jdXJyZW50U2xpZGUgKyBzbGlkZU9mZnNldCwgZmFsc2UsIGRvbnRBbmltYXRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ2luZGV4JzpcbiAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSBldmVudC5kYXRhLmluZGV4ID09PSAwID8gMCA6XG4gICAgICAgICAgICAgICAgICAgIGV2ZW50LmRhdGEuaW5kZXggfHwgJHRhcmdldC5pbmRleCgpICogXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuXG4gICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoXy5jaGVja05hdmlnYWJsZShpbmRleCksIGZhbHNlLCBkb250QW5pbWF0ZSk7XG4gICAgICAgICAgICAgICAgJHRhcmdldC5jaGlsZHJlbigpLnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNoZWNrTmF2aWdhYmxlID0gZnVuY3Rpb24oaW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBuYXZpZ2FibGVzLCBwcmV2TmF2aWdhYmxlO1xuXG4gICAgICAgIG5hdmlnYWJsZXMgPSBfLmdldE5hdmlnYWJsZUluZGV4ZXMoKTtcbiAgICAgICAgcHJldk5hdmlnYWJsZSA9IDA7XG4gICAgICAgIGlmIChpbmRleCA+IG5hdmlnYWJsZXNbbmF2aWdhYmxlcy5sZW5ndGggLSAxXSkge1xuICAgICAgICAgICAgaW5kZXggPSBuYXZpZ2FibGVzW25hdmlnYWJsZXMubGVuZ3RoIC0gMV07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBmb3IgKHZhciBuIGluIG5hdmlnYWJsZXMpIHtcbiAgICAgICAgICAgICAgICBpZiAoaW5kZXggPCBuYXZpZ2FibGVzW25dKSB7XG4gICAgICAgICAgICAgICAgICAgIGluZGV4ID0gcHJldk5hdmlnYWJsZTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHByZXZOYXZpZ2FibGUgPSBuYXZpZ2FibGVzW25dO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGluZGV4O1xuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xlYW5VcEV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgJiYgXy4kZG90cyAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICAkKCdsaScsIF8uJGRvdHMpXG4gICAgICAgICAgICAgICAgLm9mZignY2xpY2suc2xpY2snLCBfLmNoYW5nZVNsaWRlKVxuICAgICAgICAgICAgICAgIC5vZmYoJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSlcbiAgICAgICAgICAgICAgICAub2ZmKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kZG90cy5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVyLm9mZignZm9jdXMuc2xpY2sgYmx1ci5zbGljaycpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uJHByZXZBcnJvdyAmJiBfLiRwcmV2QXJyb3cub2ZmKCdjbGljay5zbGljaycsIF8uY2hhbmdlU2xpZGUpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93ICYmIF8uJG5leHRBcnJvdy5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jaGFuZ2VTbGlkZSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdyAmJiBfLiRwcmV2QXJyb3cub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cgJiYgXy4kbmV4dEFycm93Lm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2hzdGFydC5zbGljayBtb3VzZWRvd24uc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaG1vdmUuc2xpY2sgbW91c2Vtb3ZlLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2hlbmQuc2xpY2sgbW91c2V1cC5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNoY2FuY2VsLnNsaWNrIG1vdXNlbGVhdmUuc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG5cbiAgICAgICAgXy4kbGlzdC5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jbGlja0hhbmRsZXIpO1xuXG4gICAgICAgICQoZG9jdW1lbnQpLm9mZihfLnZpc2liaWxpdHlDaGFuZ2UsIF8udmlzaWJpbGl0eSk7XG5cbiAgICAgICAgXy5jbGVhblVwU2xpZGVFdmVudHMoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJGxpc3Qub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPblNlbGVjdCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgJChfLiRzbGlkZVRyYWNrKS5jaGlsZHJlbigpLm9mZignY2xpY2suc2xpY2snLCBfLnNlbGVjdEhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgJCh3aW5kb3cpLm9mZignb3JpZW50YXRpb25jaGFuZ2Uuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8ub3JpZW50YXRpb25DaGFuZ2UpO1xuXG4gICAgICAgICQod2luZG93KS5vZmYoJ3Jlc2l6ZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5yZXNpemUpO1xuXG4gICAgICAgICQoJ1tkcmFnZ2FibGUhPXRydWVdJywgXy4kc2xpZGVUcmFjaykub2ZmKCdkcmFnc3RhcnQnLCBfLnByZXZlbnREZWZhdWx0KTtcblxuICAgICAgICAkKHdpbmRvdykub2ZmKCdsb2FkLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLnNldFBvc2l0aW9uKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xlYW5VcFNsaWRlRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJGxpc3Qub2ZmKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpO1xuICAgICAgICBfLiRsaXN0Lm9mZignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNsZWFuVXBSb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBvcmlnaW5hbFNsaWRlcztcblxuICAgICAgICBpZihfLm9wdGlvbnMucm93cyA+IDApIHtcbiAgICAgICAgICAgIG9yaWdpbmFsU2xpZGVzID0gXy4kc2xpZGVzLmNoaWxkcmVuKCkuY2hpbGRyZW4oKTtcbiAgICAgICAgICAgIG9yaWdpbmFsU2xpZGVzLnJlbW92ZUF0dHIoJ3N0eWxlJyk7XG4gICAgICAgICAgICBfLiRzbGlkZXIuZW1wdHkoKS5hcHBlbmQob3JpZ2luYWxTbGlkZXMpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNsaWNrSGFuZGxlciA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLnNob3VsZENsaWNrID09PSBmYWxzZSkge1xuICAgICAgICAgICAgZXZlbnQuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZGVzdHJveSA9IGZ1bmN0aW9uKHJlZnJlc2gpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hdXRvUGxheUNsZWFyKCk7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuXG4gICAgICAgIF8uY2xlYW5VcEV2ZW50cygpO1xuXG4gICAgICAgICQoJy5zbGljay1jbG9uZWQnLCBfLiRzbGlkZXIpLmRldGFjaCgpO1xuXG4gICAgICAgIGlmIChfLiRkb3RzKSB7XG4gICAgICAgICAgICBfLiRkb3RzLnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLiRwcmV2QXJyb3cgJiYgXy4kcHJldkFycm93Lmxlbmd0aCApIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93XG4gICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCBzbGljay1hcnJvdyBzbGljay1oaWRkZW4nKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiBhcmlhLWRpc2FibGVkIHRhYmluZGV4JylcbiAgICAgICAgICAgICAgICAuY3NzKCdkaXNwbGF5JywnJyk7XG5cbiAgICAgICAgICAgIGlmICggXy5odG1sRXhwci50ZXN0KCBfLm9wdGlvbnMucHJldkFycm93ICkpIHtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8uJG5leHRBcnJvdyAmJiBfLiRuZXh0QXJyb3cubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBfLiRuZXh0QXJyb3dcbiAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkIHNsaWNrLWFycm93IHNsaWNrLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIGFyaWEtZGlzYWJsZWQgdGFiaW5kZXgnKVxuICAgICAgICAgICAgICAgIC5jc3MoJ2Rpc3BsYXknLCcnKTtcblxuICAgICAgICAgICAgaWYgKCBfLmh0bWxFeHByLnRlc3QoIF8ub3B0aW9ucy5uZXh0QXJyb3cgKSkge1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG5cbiAgICAgICAgaWYgKF8uJHNsaWRlcykge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLXNsaWRlIHNsaWNrLWFjdGl2ZSBzbGljay1jZW50ZXIgc2xpY2stdmlzaWJsZSBzbGljay1jdXJyZW50JylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4nKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdkYXRhLXNsaWNrLWluZGV4JylcbiAgICAgICAgICAgICAgICAuZWFjaChmdW5jdGlvbigpe1xuICAgICAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoJ3N0eWxlJywgJCh0aGlzKS5kYXRhKCdvcmlnaW5hbFN0eWxpbmcnKSk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kbGlzdC5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVyLmFwcGVuZChfLiRzbGlkZXMpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5jbGVhblVwUm93cygpO1xuXG4gICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2stc2xpZGVyJyk7XG4gICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2staW5pdGlhbGl6ZWQnKTtcbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1kb3R0ZWQnKTtcblxuICAgICAgICBfLnVuc2xpY2tlZCA9IHRydWU7XG5cbiAgICAgICAgaWYoIXJlZnJlc2gpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdkZXN0cm95JywgW19dKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5kaXNhYmxlVHJhbnNpdGlvbiA9IGZ1bmN0aW9uKHNsaWRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdHJhbnNpdGlvbiA9IHt9O1xuXG4gICAgICAgIHRyYW5zaXRpb25bXy50cmFuc2l0aW9uVHlwZV0gPSAnJztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZSkuY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmZhZGVTbGlkZSA9IGZ1bmN0aW9uKHNsaWRlSW5kZXgsIGNhbGxiYWNrKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuY3NzKHtcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXhcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMVxuICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayk7XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgXy5hcHBseVRyYW5zaXRpb24oc2xpZGVJbmRleCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5jc3Moe1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDEsXG4gICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICBfLmRpc2FibGVUcmFuc2l0aW9uKHNsaWRlSW5kZXgpO1xuXG4gICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrLmNhbGwoKTtcbiAgICAgICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZmFkZVNsaWRlT3V0ID0gZnVuY3Rpb24oc2xpZGVJbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5jc3NUcmFuc2l0aW9ucyA9PT0gZmFsc2UpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgIG9wYWNpdHk6IDAsXG4gICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMlxuICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nKTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBfLmFwcGx5VHJhbnNpdGlvbihzbGlkZUluZGV4KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmNzcyh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMCxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyXG4gICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmZpbHRlclNsaWRlcyA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0ZpbHRlciA9IGZ1bmN0aW9uKGZpbHRlcikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoZmlsdGVyICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc0NhY2hlID0gXy4kc2xpZGVzO1xuXG4gICAgICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc0NhY2hlLmZpbHRlcihmaWx0ZXIpLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuXG4gICAgICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZm9jdXNIYW5kbGVyID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlclxuICAgICAgICAgICAgLm9mZignZm9jdXMuc2xpY2sgYmx1ci5zbGljaycpXG4gICAgICAgICAgICAub24oJ2ZvY3VzLnNsaWNrIGJsdXIuc2xpY2snLCAnKicsIGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgICAgIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgdmFyICRzZiA9ICQodGhpcyk7XG5cbiAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICBpZiggXy5vcHRpb25zLnBhdXNlT25Gb2N1cyApIHtcbiAgICAgICAgICAgICAgICAgICAgXy5mb2N1c3NlZCA9ICRzZi5pcygnOmZvY3VzJyk7XG4gICAgICAgICAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH0sIDApO1xuXG4gICAgICAgIH0pO1xuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0Q3VycmVudCA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0N1cnJlbnRTbGlkZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgcmV0dXJuIF8uY3VycmVudFNsaWRlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXREb3RDb3VudCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICB2YXIgYnJlYWtQb2ludCA9IDA7XG4gICAgICAgIHZhciBjb3VudGVyID0gMDtcbiAgICAgICAgdmFyIHBhZ2VyUXR5ID0gMDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgKytwYWdlclF0eTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgd2hpbGUgKGJyZWFrUG9pbnQgPCBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICAgICAgKytwYWdlclF0eTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWtQb2ludCA9IGNvdW50ZXIgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgICAgICAgICAgICAgIGNvdW50ZXIgKz0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcGFnZXJRdHkgPSBfLnNsaWRlQ291bnQ7XG4gICAgICAgIH0gZWxzZSBpZighXy5vcHRpb25zLmFzTmF2Rm9yKSB7XG4gICAgICAgICAgICBwYWdlclF0eSA9IDEgKyBNYXRoLmNlaWwoKF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIC8gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKTtcbiAgICAgICAgfWVsc2Uge1xuICAgICAgICAgICAgd2hpbGUgKGJyZWFrUG9pbnQgPCBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICArK3BhZ2VyUXR5O1xuICAgICAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBjb3VudGVyICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICAgICAgICAgIGNvdW50ZXIgKz0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHBhZ2VyUXR5IC0gMTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0TGVmdCA9IGZ1bmN0aW9uKHNsaWRlSW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0YXJnZXRMZWZ0LFxuICAgICAgICAgICAgdmVydGljYWxIZWlnaHQsXG4gICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9IDAsXG4gICAgICAgICAgICB0YXJnZXRTbGlkZSxcbiAgICAgICAgICAgIGNvZWY7XG5cbiAgICAgICAgXy5zbGlkZU9mZnNldCA9IDA7XG4gICAgICAgIHZlcnRpY2FsSGVpZ2h0ID0gXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJIZWlnaHQodHJ1ZSk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKF8uc2xpZGVXaWR0aCAqIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpICogLTE7XG4gICAgICAgICAgICAgICAgY29lZiA9IC0xXG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSB0cnVlICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb2VmID0gLTEuNTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAxKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb2VmID0gLTJcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9ICh2ZXJ0aWNhbEhlaWdodCAqIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpICogY29lZjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApIHtcbiAgICAgICAgICAgICAgICBpZiAoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA+IF8uc2xpZGVDb3VudCAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChzbGlkZUluZGV4ID4gXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gKHNsaWRlSW5kZXggLSBfLnNsaWRlQ291bnQpKSAqIF8uc2xpZGVXaWR0aCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gKHNsaWRlSW5kZXggLSBfLnNsaWRlQ291bnQpKSAqIHZlcnRpY2FsSGVpZ2h0KSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9ICgoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSAqIF8uc2xpZGVXaWR0aCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpICogdmVydGljYWxIZWlnaHQpICogLTE7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpZiAoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPiBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgLSBfLnNsaWRlQ291bnQpICogXy5zbGlkZVdpZHRoO1xuICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgLSBfLnNsaWRlQ291bnQpICogdmVydGljYWxIZWlnaHQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAwO1xuICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAwO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpKSAvIDIpIC0gKChfLnNsaWRlV2lkdGggKiBfLnNsaWRlQ291bnQpIC8gMik7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgJiYgXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ICs9IF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpIC0gXy5zbGlkZVdpZHRoO1xuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gMDtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgKz0gXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9ICgoc2xpZGVJbmRleCAqIF8uc2xpZGVXaWR0aCkgKiAtMSkgKyBfLnNsaWRlT2Zmc2V0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9ICgoc2xpZGVJbmRleCAqIHZlcnRpY2FsSGVpZ2h0KSAqIC0xKSArIHZlcnRpY2FsT2Zmc2V0O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSB0cnVlKSB7XG5cbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyB8fCBfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5lcShzbGlkZUluZGV4KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5lcShzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHRhcmdldFNsaWRlWzBdKSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAoXy4kc2xpZGVUcmFjay53aWR0aCgpIC0gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAtIHRhcmdldFNsaWRlLndpZHRoKCkpICogLTE7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9ICAwO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IHRhcmdldFNsaWRlWzBdID8gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAqIC0xIDogMDtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93IHx8IF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5lcShzbGlkZUluZGV4KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgMSk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRhcmdldFNsaWRlWzBdKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKF8uJHNsaWRlVHJhY2sud2lkdGgoKSAtIHRhcmdldFNsaWRlWzBdLm9mZnNldExlZnQgLSB0YXJnZXRTbGlkZS53aWR0aCgpKSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9ICAwO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IHRhcmdldFNsaWRlWzBdID8gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAqIC0xIDogMDtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ICs9IChfLiRsaXN0LndpZHRoKCkgLSB0YXJnZXRTbGlkZS5vdXRlcldpZHRoKCkpIC8gMjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB0YXJnZXRMZWZ0O1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRPcHRpb24gPSBTbGljay5wcm90b3R5cGUuc2xpY2tHZXRPcHRpb24gPSBmdW5jdGlvbihvcHRpb24pIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgcmV0dXJuIF8ub3B0aW9uc1tvcHRpb25dO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXROYXZpZ2FibGVJbmRleGVzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYnJlYWtQb2ludCA9IDAsXG4gICAgICAgICAgICBjb3VudGVyID0gMCxcbiAgICAgICAgICAgIGluZGV4ZXMgPSBbXSxcbiAgICAgICAgICAgIG1heDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgbWF4ID0gXy5zbGlkZUNvdW50O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYnJlYWtQb2ludCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAqIC0xO1xuICAgICAgICAgICAgY291bnRlciA9IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAqIC0xO1xuICAgICAgICAgICAgbWF4ID0gXy5zbGlkZUNvdW50ICogMjtcbiAgICAgICAgfVxuXG4gICAgICAgIHdoaWxlIChicmVha1BvaW50IDwgbWF4KSB7XG4gICAgICAgICAgICBpbmRleGVzLnB1c2goYnJlYWtQb2ludCk7XG4gICAgICAgICAgICBicmVha1BvaW50ID0gY291bnRlciArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgICAgIGNvdW50ZXIgKz0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGluZGV4ZXM7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldFNsaWNrID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgcmV0dXJuIHRoaXM7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldFNsaWRlQ291bnQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBzbGlkZXNUcmF2ZXJzZWQsIHN3aXBlZFNsaWRlLCBjZW50ZXJPZmZzZXQ7XG5cbiAgICAgICAgY2VudGVyT2Zmc2V0ID0gXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgPyBfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKSA6IDA7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLXNsaWRlJykuZWFjaChmdW5jdGlvbihpbmRleCwgc2xpZGUpIHtcbiAgICAgICAgICAgICAgICBpZiAoc2xpZGUub2Zmc2V0TGVmdCAtIGNlbnRlck9mZnNldCArICgkKHNsaWRlKS5vdXRlcldpZHRoKCkgLyAyKSA+IChfLnN3aXBlTGVmdCAqIC0xKSkge1xuICAgICAgICAgICAgICAgICAgICBzd2lwZWRTbGlkZSA9IHNsaWRlO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIHNsaWRlc1RyYXZlcnNlZCA9IE1hdGguYWJzKCQoc3dpcGVkU2xpZGUpLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnKSAtIF8uY3VycmVudFNsaWRlKSB8fCAxO1xuXG4gICAgICAgICAgICByZXR1cm4gc2xpZGVzVHJhdmVyc2VkO1xuXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXR1cm4gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdvVG8gPSBTbGljay5wcm90b3R5cGUuc2xpY2tHb1RvID0gZnVuY3Rpb24oc2xpZGUsIGRvbnRBbmltYXRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdpbmRleCcsXG4gICAgICAgICAgICAgICAgaW5kZXg6IHBhcnNlSW50KHNsaWRlKVxuICAgICAgICAgICAgfVxuICAgICAgICB9LCBkb250QW5pbWF0ZSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXQgPSBmdW5jdGlvbihjcmVhdGlvbikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoISQoXy4kc2xpZGVyKS5oYXNDbGFzcygnc2xpY2staW5pdGlhbGl6ZWQnKSkge1xuXG4gICAgICAgICAgICAkKF8uJHNsaWRlcikuYWRkQ2xhc3MoJ3NsaWNrLWluaXRpYWxpemVkJyk7XG5cbiAgICAgICAgICAgIF8uYnVpbGRSb3dzKCk7XG4gICAgICAgICAgICBfLmJ1aWxkT3V0KCk7XG4gICAgICAgICAgICBfLnNldFByb3BzKCk7XG4gICAgICAgICAgICBfLnN0YXJ0TG9hZCgpO1xuICAgICAgICAgICAgXy5sb2FkU2xpZGVyKCk7XG4gICAgICAgICAgICBfLmluaXRpYWxpemVFdmVudHMoKTtcbiAgICAgICAgICAgIF8udXBkYXRlQXJyb3dzKCk7XG4gICAgICAgICAgICBfLnVwZGF0ZURvdHMoKTtcbiAgICAgICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKHRydWUpO1xuICAgICAgICAgICAgXy5mb2N1c0hhbmRsZXIoKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGNyZWF0aW9uKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignaW5pdCcsIFtfXSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uaW5pdEFEQSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG5cbiAgICAgICAgICAgIF8ucGF1c2VkID0gZmFsc2U7XG4gICAgICAgICAgICBfLmF1dG9QbGF5KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0QURBID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgICAgICBudW1Eb3RHcm91cHMgPSBNYXRoLmNlaWwoXy5zbGlkZUNvdW50IC8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyksXG4gICAgICAgICAgICAgICAgdGFiQ29udHJvbEluZGV4ZXMgPSBfLmdldE5hdmlnYWJsZUluZGV4ZXMoKS5maWx0ZXIoZnVuY3Rpb24odmFsKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiAodmFsID49IDApICYmICh2YWwgPCBfLnNsaWRlQ291bnQpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlcy5hZGQoXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stY2xvbmVkJykpLmF0dHIoe1xuICAgICAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ3RydWUnLFxuICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICB9KS5maW5kKCdhLCBpbnB1dCwgYnV0dG9uLCBzZWxlY3QnKS5hdHRyKHtcbiAgICAgICAgICAgICd0YWJpbmRleCc6ICctMSdcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMgIT09IG51bGwpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5ub3QoXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stY2xvbmVkJykpLmVhY2goZnVuY3Rpb24oaSkge1xuICAgICAgICAgICAgICAgIHZhciBzbGlkZUNvbnRyb2xJbmRleCA9IHRhYkNvbnRyb2xJbmRleGVzLmluZGV4T2YoaSk7XG5cbiAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAncm9sZSc6ICd0YWJwYW5lbCcsXG4gICAgICAgICAgICAgICAgICAgICdpZCc6ICdzbGljay1zbGlkZScgKyBfLmluc3RhbmNlVWlkICsgaSxcbiAgICAgICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogLTFcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgIGlmIChzbGlkZUNvbnRyb2xJbmRleCAhPT0gLTEpIHtcbiAgICAgICAgICAgICAgICAgICB2YXIgYXJpYUJ1dHRvbkNvbnRyb2wgPSAnc2xpY2stc2xpZGUtY29udHJvbCcgKyBfLmluc3RhbmNlVWlkICsgc2xpZGVDb250cm9sSW5kZXhcbiAgICAgICAgICAgICAgICAgICBpZiAoJCgnIycgKyBhcmlhQnV0dG9uQ29udHJvbCkubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAgICAgICdhcmlhLWRlc2NyaWJlZGJ5JzogYXJpYUJ1dHRvbkNvbnRyb2xcbiAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgXy4kZG90cy5hdHRyKCdyb2xlJywgJ3RhYmxpc3QnKS5maW5kKCdsaScpLmVhY2goZnVuY3Rpb24oaSkge1xuICAgICAgICAgICAgICAgIHZhciBtYXBwZWRTbGlkZUluZGV4ID0gdGFiQ29udHJvbEluZGV4ZXNbaV07XG5cbiAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoe1xuICAgICAgICAgICAgICAgICAgICAncm9sZSc6ICdwcmVzZW50YXRpb24nXG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICAgICAkKHRoaXMpLmZpbmQoJ2J1dHRvbicpLmZpcnN0KCkuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICdyb2xlJzogJ3RhYicsXG4gICAgICAgICAgICAgICAgICAgICdpZCc6ICdzbGljay1zbGlkZS1jb250cm9sJyArIF8uaW5zdGFuY2VVaWQgKyBpLFxuICAgICAgICAgICAgICAgICAgICAnYXJpYS1jb250cm9scyc6ICdzbGljay1zbGlkZScgKyBfLmluc3RhbmNlVWlkICsgbWFwcGVkU2xpZGVJbmRleCxcbiAgICAgICAgICAgICAgICAgICAgJ2FyaWEtbGFiZWwnOiAoaSArIDEpICsgJyBvZiAnICsgbnVtRG90R3JvdXBzLFxuICAgICAgICAgICAgICAgICAgICAnYXJpYS1zZWxlY3RlZCc6IG51bGwsXG4gICAgICAgICAgICAgICAgICAgICd0YWJpbmRleCc6ICctMSdcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfSkuZXEoXy5jdXJyZW50U2xpZGUpLmZpbmQoJ2J1dHRvbicpLmF0dHIoe1xuICAgICAgICAgICAgICAgICdhcmlhLXNlbGVjdGVkJzogJ3RydWUnLFxuICAgICAgICAgICAgICAgICd0YWJpbmRleCc6ICcwJ1xuICAgICAgICAgICAgfSkuZW5kKCk7XG4gICAgICAgIH1cblxuICAgICAgICBmb3IgKHZhciBpPV8uY3VycmVudFNsaWRlLCBtYXg9aStfLm9wdGlvbnMuc2xpZGVzVG9TaG93OyBpIDwgbWF4OyBpKyspIHtcbiAgICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25DaGFuZ2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShpKS5hdHRyKHsndGFiaW5kZXgnOiAnMCd9KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKGkpLnJlbW92ZUF0dHIoJ3RhYmluZGV4Jyk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy5hY3RpdmF0ZUFEQSgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0QXJyb3dFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy4kcHJldkFycm93XG4gICAgICAgICAgICAgICAub2ZmKCdjbGljay5zbGljaycpXG4gICAgICAgICAgICAgICAub24oJ2NsaWNrLnNsaWNrJywge1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiAncHJldmlvdXMnXG4gICAgICAgICAgICAgICB9LCBfLmNoYW5nZVNsaWRlKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvd1xuICAgICAgICAgICAgICAgLm9mZignY2xpY2suc2xpY2snKVxuICAgICAgICAgICAgICAgLm9uKCdjbGljay5zbGljaycsIHtcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogJ25leHQnXG4gICAgICAgICAgICAgICB9LCBfLmNoYW5nZVNsaWRlKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93Lm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgICAgICBfLiRuZXh0QXJyb3cub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXREb3RFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICQoJ2xpJywgXy4kZG90cykub24oJ2NsaWNrLnNsaWNrJywge1xuICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdpbmRleCdcbiAgICAgICAgICAgIH0sIF8uY2hhbmdlU2xpZGUpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRkb3RzLm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMucGF1c2VPbkRvdHNIb3ZlciA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICQoJ2xpJywgXy4kZG90cylcbiAgICAgICAgICAgICAgICAub24oJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSlcbiAgICAgICAgICAgICAgICAub24oJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdFNsaWRlRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICggXy5vcHRpb25zLnBhdXNlT25Ib3ZlciApIHtcblxuICAgICAgICAgICAgXy4kbGlzdC5vbignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKTtcbiAgICAgICAgICAgIF8uJGxpc3Qub24oJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdGlhbGl6ZUV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmluaXRBcnJvd0V2ZW50cygpO1xuXG4gICAgICAgIF8uaW5pdERvdEV2ZW50cygpO1xuICAgICAgICBfLmluaXRTbGlkZUV2ZW50cygpO1xuXG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNoc3RhcnQuc2xpY2sgbW91c2Vkb3duLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnc3RhcnQnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2htb3ZlLnNsaWNrIG1vdXNlbW92ZS5zbGljaycsIHtcbiAgICAgICAgICAgIGFjdGlvbjogJ21vdmUnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2hlbmQuc2xpY2sgbW91c2V1cC5zbGljaycsIHtcbiAgICAgICAgICAgIGFjdGlvbjogJ2VuZCdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaGNhbmNlbC5zbGljayBtb3VzZWxlYXZlLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnZW5kJ1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG5cbiAgICAgICAgXy4kbGlzdC5vbignY2xpY2suc2xpY2snLCBfLmNsaWNrSGFuZGxlcik7XG5cbiAgICAgICAgJChkb2N1bWVudCkub24oXy52aXNpYmlsaXR5Q2hhbmdlLCAkLnByb3h5KF8udmlzaWJpbGl0eSwgXykpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kbGlzdC5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25TZWxlY3QgPT09IHRydWUpIHtcbiAgICAgICAgICAgICQoXy4kc2xpZGVUcmFjaykuY2hpbGRyZW4oKS5vbignY2xpY2suc2xpY2snLCBfLnNlbGVjdEhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uKCdvcmllbnRhdGlvbmNoYW5nZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgJC5wcm94eShfLm9yaWVudGF0aW9uQ2hhbmdlLCBfKSk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uKCdyZXNpemUuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsICQucHJveHkoXy5yZXNpemUsIF8pKTtcblxuICAgICAgICAkKCdbZHJhZ2dhYmxlIT10cnVlXScsIF8uJHNsaWRlVHJhY2spLm9uKCdkcmFnc3RhcnQnLCBfLnByZXZlbnREZWZhdWx0KTtcblxuICAgICAgICAkKHdpbmRvdykub24oJ2xvYWQuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8uc2V0UG9zaXRpb24pO1xuICAgICAgICAkKF8uc2V0UG9zaXRpb24pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0VUkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cuc2hvdygpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LnNob3coKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kZG90cy5zaG93KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5rZXlIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgICAvL0RvbnQgc2xpZGUgaWYgdGhlIGN1cnNvciBpcyBpbnNpZGUgdGhlIGZvcm0gZmllbGRzIGFuZCBhcnJvdyBrZXlzIGFyZSBwcmVzc2VkXG4gICAgICAgIGlmKCFldmVudC50YXJnZXQudGFnTmFtZS5tYXRjaCgnVEVYVEFSRUF8SU5QVVR8U0VMRUNUJykpIHtcbiAgICAgICAgICAgIGlmIChldmVudC5rZXlDb2RlID09PSAzNyAmJiBfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiBfLm9wdGlvbnMucnRsID09PSB0cnVlID8gJ25leHQnIDogICdwcmV2aW91cydcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXlDb2RlID09PSAzOSAmJiBfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiBfLm9wdGlvbnMucnRsID09PSB0cnVlID8gJ3ByZXZpb3VzJyA6ICduZXh0J1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUubGF6eUxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBsb2FkUmFuZ2UsIGNsb25lUmFuZ2UsIHJhbmdlU3RhcnQsIHJhbmdlRW5kO1xuXG4gICAgICAgIGZ1bmN0aW9uIGxvYWRJbWFnZXMoaW1hZ2VzU2NvcGUpIHtcblxuICAgICAgICAgICAgJCgnaW1nW2RhdGEtbGF6eV0nLCBpbWFnZXNTY29wZSkuZWFjaChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIHZhciBpbWFnZSA9ICQodGhpcyksXG4gICAgICAgICAgICAgICAgICAgIGltYWdlU291cmNlID0gJCh0aGlzKS5hdHRyKCdkYXRhLWxhenknKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VTcmNTZXQgPSAkKHRoaXMpLmF0dHIoJ2RhdGEtc3Jjc2V0JyksXG4gICAgICAgICAgICAgICAgICAgIGltYWdlU2l6ZXMgID0gJCh0aGlzKS5hdHRyKCdkYXRhLXNpemVzJykgfHwgXy4kc2xpZGVyLmF0dHIoJ2RhdGEtc2l6ZXMnKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbWcnKTtcblxuICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9ubG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAuYW5pbWF0ZSh7IG9wYWNpdHk6IDAgfSwgMTAwLCBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbWFnZVNyY1NldCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NyY3NldCcsIGltYWdlU3JjU2V0ICk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGltYWdlU2l6ZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NpemVzJywgaW1hZ2VTaXplcyApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NyYycsIGltYWdlU291cmNlKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYW5pbWF0ZSh7IG9wYWNpdHk6IDEgfSwgMjAwLCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2RhdGEtbGF6eSBkYXRhLXNyY3NldCBkYXRhLXNpemVzJylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2xhenlMb2FkZWQnLCBbXywgaW1hZ2UsIGltYWdlU291cmNlXSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmVycm9yID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCAnZGF0YS1sYXp5JyApXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoICdzbGljay1sb2FkaW5nJyApXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoICdzbGljay1sYXp5bG9hZC1lcnJvcicgKTtcblxuICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRFcnJvcicsIFsgXywgaW1hZ2UsIGltYWdlU291cmNlIF0pO1xuXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkLnNyYyA9IGltYWdlU291cmNlO1xuXG4gICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgcmFuZ2VTdGFydCA9IF8uY3VycmVudFNsaWRlICsgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyICsgMSk7XG4gICAgICAgICAgICAgICAgcmFuZ2VFbmQgPSByYW5nZVN0YXJ0ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIDI7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHJhbmdlU3RhcnQgPSBNYXRoLm1heCgwLCBfLmN1cnJlbnRTbGlkZSAtIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMiArIDEpKTtcbiAgICAgICAgICAgICAgICByYW5nZUVuZCA9IDIgKyAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIgKyAxKSArIF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmFuZ2VTdGFydCA9IF8ub3B0aW9ucy5pbmZpbml0ZSA/IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyBfLmN1cnJlbnRTbGlkZSA6IF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgcmFuZ2VFbmQgPSBNYXRoLmNlaWwocmFuZ2VTdGFydCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHJhbmdlU3RhcnQgPiAwKSByYW5nZVN0YXJ0LS07XG4gICAgICAgICAgICAgICAgaWYgKHJhbmdlRW5kIDw9IF8uc2xpZGVDb3VudCkgcmFuZ2VFbmQrKztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGxvYWRSYW5nZSA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stc2xpZGUnKS5zbGljZShyYW5nZVN0YXJ0LCByYW5nZUVuZCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ2FudGljaXBhdGVkJykge1xuICAgICAgICAgICAgdmFyIHByZXZTbGlkZSA9IHJhbmdlU3RhcnQgLSAxLFxuICAgICAgICAgICAgICAgIG5leHRTbGlkZSA9IHJhbmdlRW5kLFxuICAgICAgICAgICAgICAgICRzbGlkZXMgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpZiAocHJldlNsaWRlIDwgMCkgcHJldlNsaWRlID0gXy5zbGlkZUNvdW50IC0gMTtcbiAgICAgICAgICAgICAgICBsb2FkUmFuZ2UgPSBsb2FkUmFuZ2UuYWRkKCRzbGlkZXMuZXEocHJldlNsaWRlKSk7XG4gICAgICAgICAgICAgICAgbG9hZFJhbmdlID0gbG9hZFJhbmdlLmFkZCgkc2xpZGVzLmVxKG5leHRTbGlkZSkpO1xuICAgICAgICAgICAgICAgIHByZXZTbGlkZS0tO1xuICAgICAgICAgICAgICAgIG5leHRTbGlkZSsrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgbG9hZEltYWdlcyhsb2FkUmFuZ2UpO1xuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgY2xvbmVSYW5nZSA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stc2xpZGUnKTtcbiAgICAgICAgICAgIGxvYWRJbWFnZXMoY2xvbmVSYW5nZSk7XG4gICAgICAgIH0gZWxzZVxuICAgICAgICBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgY2xvbmVSYW5nZSA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stY2xvbmVkJykuc2xpY2UoMCwgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBsb2FkSW1hZ2VzKGNsb25lUmFuZ2UpO1xuICAgICAgICB9IGVsc2UgaWYgKF8uY3VycmVudFNsaWRlID09PSAwKSB7XG4gICAgICAgICAgICBjbG9uZVJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1jbG9uZWQnKS5zbGljZShfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICogLTEpO1xuICAgICAgICAgICAgbG9hZEltYWdlcyhjbG9uZVJhbmdlKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5sb2FkU2xpZGVyID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uc2V0UG9zaXRpb24oKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyh7XG4gICAgICAgICAgICBvcGFjaXR5OiAxXG4gICAgICAgIH0pO1xuXG4gICAgICAgIF8uJHNsaWRlci5yZW1vdmVDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgICAgIF8uaW5pdFVJKCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ3Byb2dyZXNzaXZlJykge1xuICAgICAgICAgICAgXy5wcm9ncmVzc2l2ZUxhenlMb2FkKCk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUubmV4dCA9IFNsaWNrLnByb3RvdHlwZS5zbGlja05leHQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ25leHQnXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5vcmllbnRhdGlvbkNoYW5nZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZSgpO1xuICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnBhdXNlID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUGF1c2UgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hdXRvUGxheUNsZWFyKCk7XG4gICAgICAgIF8ucGF1c2VkID0gdHJ1ZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucGxheSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1BsYXkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICBfLm9wdGlvbnMuYXV0b3BsYXkgPSB0cnVlO1xuICAgICAgICBfLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgICBfLmZvY3Vzc2VkID0gZmFsc2U7XG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucG9zdFNsaWRlID0gZnVuY3Rpb24oaW5kZXgpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYoICFfLnVuc2xpY2tlZCApIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2FmdGVyQ2hhbmdlJywgW18sIGluZGV4XSk7XG5cbiAgICAgICAgICAgIF8uYW5pbWF0aW5nID0gZmFsc2U7XG5cbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IG51bGw7XG5cbiAgICAgICAgICAgIGlmICggXy5vcHRpb25zLmF1dG9wbGF5ICkge1xuICAgICAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5pbml0QURBKCk7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZvY3VzT25DaGFuZ2UpIHtcbiAgICAgICAgICAgICAgICAgICAgdmFyICRjdXJyZW50U2xpZGUgPSAkKF8uJHNsaWRlcy5nZXQoXy5jdXJyZW50U2xpZGUpKTtcbiAgICAgICAgICAgICAgICAgICAgJGN1cnJlbnRTbGlkZS5hdHRyKCd0YWJpbmRleCcsIDApLmZvY3VzKCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucHJldiA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1ByZXYgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ3ByZXZpb3VzJ1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucHJldmVudERlZmF1bHQgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnByb2dyZXNzaXZlTGF6eUxvYWQgPSBmdW5jdGlvbiggdHJ5Q291bnQgKSB7XG5cbiAgICAgICAgdHJ5Q291bnQgPSB0cnlDb3VudCB8fCAxO1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgICRpbWdzVG9Mb2FkID0gJCggJ2ltZ1tkYXRhLWxhenldJywgXy4kc2xpZGVyICksXG4gICAgICAgICAgICBpbWFnZSxcbiAgICAgICAgICAgIGltYWdlU291cmNlLFxuICAgICAgICAgICAgaW1hZ2VTcmNTZXQsXG4gICAgICAgICAgICBpbWFnZVNpemVzLFxuICAgICAgICAgICAgaW1hZ2VUb0xvYWQ7XG5cbiAgICAgICAgaWYgKCAkaW1nc1RvTG9hZC5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIGltYWdlID0gJGltZ3NUb0xvYWQuZmlyc3QoKTtcbiAgICAgICAgICAgIGltYWdlU291cmNlID0gaW1hZ2UuYXR0cignZGF0YS1sYXp5Jyk7XG4gICAgICAgICAgICBpbWFnZVNyY1NldCA9IGltYWdlLmF0dHIoJ2RhdGEtc3Jjc2V0Jyk7XG4gICAgICAgICAgICBpbWFnZVNpemVzICA9IGltYWdlLmF0dHIoJ2RhdGEtc2l6ZXMnKSB8fCBfLiRzbGlkZXIuYXR0cignZGF0YS1zaXplcycpO1xuICAgICAgICAgICAgaW1hZ2VUb0xvYWQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbWcnKTtcblxuICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25sb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTcmNTZXQpIHtcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzcmNzZXQnLCBpbWFnZVNyY1NldCApO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmIChpbWFnZVNpemVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdzaXplcycsIGltYWdlU2l6ZXMgKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKCAnc3JjJywgaW1hZ2VTb3VyY2UgKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignZGF0YS1sYXp5IGRhdGEtc3Jjc2V0IGRhdGEtc2l6ZXMnKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcblxuICAgICAgICAgICAgICAgIGlmICggXy5vcHRpb25zLmFkYXB0aXZlSGVpZ2h0ID09PSB0cnVlICkge1xuICAgICAgICAgICAgICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2xhenlMb2FkZWQnLCBbIF8sIGltYWdlLCBpbWFnZVNvdXJjZSBdKTtcbiAgICAgICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoKTtcblxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25lcnJvciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgaWYgKCB0cnlDb3VudCA8IDMgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgLyoqXG4gICAgICAgICAgICAgICAgICAgICAqIHRyeSB0byBsb2FkIHRoZSBpbWFnZSAzIHRpbWVzLFxuICAgICAgICAgICAgICAgICAgICAgKiBsZWF2ZSBhIHNsaWdodCBkZWxheSBzbyB3ZSBkb24ndCBnZXRcbiAgICAgICAgICAgICAgICAgICAgICogc2VydmVycyBibG9ja2luZyB0aGUgcmVxdWVzdC5cbiAgICAgICAgICAgICAgICAgICAgICovXG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5wcm9ncmVzc2l2ZUxhenlMb2FkKCB0cnlDb3VudCArIDEgKTtcbiAgICAgICAgICAgICAgICAgICAgfSwgNTAwICk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0ciggJ2RhdGEtbGF6eScgKVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCAnc2xpY2stbG9hZGluZycgKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCAnc2xpY2stbGF6eWxvYWQtZXJyb3InICk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2xhenlMb2FkRXJyb3InLCBbIF8sIGltYWdlLCBpbWFnZVNvdXJjZSBdKTtcblxuICAgICAgICAgICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgaW1hZ2VUb0xvYWQuc3JjID0gaW1hZ2VTb3VyY2U7XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2FsbEltYWdlc0xvYWRlZCcsIFsgXyBdKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlZnJlc2ggPSBmdW5jdGlvbiggaW5pdGlhbGl6aW5nICkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgY3VycmVudFNsaWRlLCBsYXN0VmlzaWJsZUluZGV4O1xuXG4gICAgICAgIGxhc3RWaXNpYmxlSW5kZXggPSBfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuXG4gICAgICAgIC8vIGluIG5vbi1pbmZpbml0ZSBzbGlkZXJzLCB3ZSBkb24ndCB3YW50IHRvIGdvIHBhc3QgdGhlXG4gICAgICAgIC8vIGxhc3QgdmlzaWJsZSBpbmRleC5cbiAgICAgICAgaWYoICFfLm9wdGlvbnMuaW5maW5pdGUgJiYgKCBfLmN1cnJlbnRTbGlkZSA+IGxhc3RWaXNpYmxlSW5kZXggKSkge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBsYXN0VmlzaWJsZUluZGV4O1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gaWYgbGVzcyBzbGlkZXMgdGhhbiB0byBzaG93LCBnbyB0byBzdGFydC5cbiAgICAgICAgaWYgKCBfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcbiAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gMDtcblxuICAgICAgICB9XG5cbiAgICAgICAgY3VycmVudFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG5cbiAgICAgICAgXy5kZXN0cm95KHRydWUpO1xuXG4gICAgICAgICQuZXh0ZW5kKF8sIF8uaW5pdGlhbHMsIHsgY3VycmVudFNsaWRlOiBjdXJyZW50U2xpZGUgfSk7XG5cbiAgICAgICAgXy5pbml0KCk7XG5cbiAgICAgICAgaWYoICFpbml0aWFsaXppbmcgKSB7XG5cbiAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUoe1xuICAgICAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICAgICAgbWVzc2FnZTogJ2luZGV4JyxcbiAgICAgICAgICAgICAgICAgICAgaW5kZXg6IGN1cnJlbnRTbGlkZVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0sIGZhbHNlKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlZ2lzdGVyQnJlYWtwb2ludHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGJyZWFrcG9pbnQsIGN1cnJlbnRCcmVha3BvaW50LCBsLFxuICAgICAgICAgICAgcmVzcG9uc2l2ZVNldHRpbmdzID0gXy5vcHRpb25zLnJlc3BvbnNpdmUgfHwgbnVsbDtcblxuICAgICAgICBpZiAoICQudHlwZShyZXNwb25zaXZlU2V0dGluZ3MpID09PSAnYXJyYXknICYmIHJlc3BvbnNpdmVTZXR0aW5ncy5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIF8ucmVzcG9uZFRvID0gXy5vcHRpb25zLnJlc3BvbmRUbyB8fCAnd2luZG93JztcblxuICAgICAgICAgICAgZm9yICggYnJlYWtwb2ludCBpbiByZXNwb25zaXZlU2V0dGluZ3MgKSB7XG5cbiAgICAgICAgICAgICAgICBsID0gXy5icmVha3BvaW50cy5sZW5ndGgtMTtcblxuICAgICAgICAgICAgICAgIGlmIChyZXNwb25zaXZlU2V0dGluZ3MuaGFzT3duUHJvcGVydHkoYnJlYWtwb2ludCkpIHtcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudEJyZWFrcG9pbnQgPSByZXNwb25zaXZlU2V0dGluZ3NbYnJlYWtwb2ludF0uYnJlYWtwb2ludDtcblxuICAgICAgICAgICAgICAgICAgICAvLyBsb29wIHRocm91Z2ggdGhlIGJyZWFrcG9pbnRzIGFuZCBjdXQgb3V0IGFueSBleGlzdGluZ1xuICAgICAgICAgICAgICAgICAgICAvLyBvbmVzIHdpdGggdGhlIHNhbWUgYnJlYWtwb2ludCBudW1iZXIsIHdlIGRvbid0IHdhbnQgZHVwZXMuXG4gICAgICAgICAgICAgICAgICAgIHdoaWxlKCBsID49IDAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiggXy5icmVha3BvaW50c1tsXSAmJiBfLmJyZWFrcG9pbnRzW2xdID09PSBjdXJyZW50QnJlYWtwb2ludCApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRzLnNwbGljZShsLDEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgbC0tO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50cy5wdXNoKGN1cnJlbnRCcmVha3BvaW50KTtcbiAgICAgICAgICAgICAgICAgICAgXy5icmVha3BvaW50U2V0dGluZ3NbY3VycmVudEJyZWFrcG9pbnRdID0gcmVzcG9uc2l2ZVNldHRpbmdzW2JyZWFrcG9pbnRdLnNldHRpbmdzO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uYnJlYWtwb2ludHMuc29ydChmdW5jdGlvbihhLCBiKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuICggXy5vcHRpb25zLm1vYmlsZUZpcnN0ICkgPyBhLWIgOiBiLWE7XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlaW5pdCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZXMgPVxuICAgICAgICAgICAgXy4kc2xpZGVUcmFja1xuICAgICAgICAgICAgICAgIC5jaGlsZHJlbihfLm9wdGlvbnMuc2xpZGUpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1zbGlkZScpO1xuXG4gICAgICAgIF8uc2xpZGVDb3VudCA9IF8uJHNsaWRlcy5sZW5ndGg7XG5cbiAgICAgICAgaWYgKF8uY3VycmVudFNsaWRlID49IF8uc2xpZGVDb3VudCAmJiBfLmN1cnJlbnRTbGlkZSAhPT0gMCkge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLmN1cnJlbnRTbGlkZSAtIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSAwO1xuICAgICAgICB9XG5cbiAgICAgICAgXy5yZWdpc3RlckJyZWFrcG9pbnRzKCk7XG5cbiAgICAgICAgXy5zZXRQcm9wcygpO1xuICAgICAgICBfLnNldHVwSW5maW5pdGUoKTtcbiAgICAgICAgXy5idWlsZEFycm93cygpO1xuICAgICAgICBfLnVwZGF0ZUFycm93cygpO1xuICAgICAgICBfLmluaXRBcnJvd0V2ZW50cygpO1xuICAgICAgICBfLmJ1aWxkRG90cygpO1xuICAgICAgICBfLnVwZGF0ZURvdHMoKTtcbiAgICAgICAgXy5pbml0RG90RXZlbnRzKCk7XG4gICAgICAgIF8uY2xlYW5VcFNsaWRlRXZlbnRzKCk7XG4gICAgICAgIF8uaW5pdFNsaWRlRXZlbnRzKCk7XG5cbiAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUoZmFsc2UsIHRydWUpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPblNlbGVjdCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgJChfLiRzbGlkZVRyYWNrKS5jaGlsZHJlbigpLm9uKCdjbGljay5zbGljaycsIF8uc2VsZWN0SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICBfLnNldFNsaWRlQ2xhc3Nlcyh0eXBlb2YgXy5jdXJyZW50U2xpZGUgPT09ICdudW1iZXInID8gXy5jdXJyZW50U2xpZGUgOiAwKTtcblxuICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG4gICAgICAgIF8uZm9jdXNIYW5kbGVyKCk7XG5cbiAgICAgICAgXy5wYXVzZWQgPSAhXy5vcHRpb25zLmF1dG9wbGF5O1xuICAgICAgICBfLmF1dG9QbGF5KCk7XG5cbiAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ3JlSW5pdCcsIFtfXSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnJlc2l6ZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoJCh3aW5kb3cpLndpZHRoKCkgIT09IF8ud2luZG93V2lkdGgpIHtcbiAgICAgICAgICAgIGNsZWFyVGltZW91dChfLndpbmRvd0RlbGF5KTtcbiAgICAgICAgICAgIF8ud2luZG93RGVsYXkgPSB3aW5kb3cuc2V0VGltZW91dChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICBfLndpbmRvd1dpZHRoID0gJCh3aW5kb3cpLndpZHRoKCk7XG4gICAgICAgICAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUoKTtcbiAgICAgICAgICAgICAgICBpZiggIV8udW5zbGlja2VkICkgeyBfLnNldFBvc2l0aW9uKCk7IH1cbiAgICAgICAgICAgIH0sIDUwKTtcbiAgICAgICAgfVxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVtb3ZlU2xpZGUgPSBTbGljay5wcm90b3R5cGUuc2xpY2tSZW1vdmUgPSBmdW5jdGlvbihpbmRleCwgcmVtb3ZlQmVmb3JlLCByZW1vdmVBbGwpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKHR5cGVvZihpbmRleCkgPT09ICdib29sZWFuJykge1xuICAgICAgICAgICAgcmVtb3ZlQmVmb3JlID0gaW5kZXg7XG4gICAgICAgICAgICBpbmRleCA9IHJlbW92ZUJlZm9yZSA9PT0gdHJ1ZSA/IDAgOiBfLnNsaWRlQ291bnQgLSAxO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaW5kZXggPSByZW1vdmVCZWZvcmUgPT09IHRydWUgPyAtLWluZGV4IDogaW5kZXg7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDwgMSB8fCBpbmRleCA8IDAgfHwgaW5kZXggPiBfLnNsaWRlQ291bnQgLSAxKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgIGlmIChyZW1vdmVBbGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oKS5yZW1vdmUoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5lcShpbmRleCkucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXMgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suYXBwZW5kKF8uJHNsaWRlcyk7XG5cbiAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBfLiRzbGlkZXM7XG5cbiAgICAgICAgXy5yZWluaXQoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0Q1NTID0gZnVuY3Rpb24ocG9zaXRpb24pIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBwb3NpdGlvblByb3BzID0ge30sXG4gICAgICAgICAgICB4LCB5O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICBwb3NpdGlvbiA9IC1wb3NpdGlvbjtcbiAgICAgICAgfVxuICAgICAgICB4ID0gXy5wb3NpdGlvblByb3AgPT0gJ2xlZnQnID8gTWF0aC5jZWlsKHBvc2l0aW9uKSArICdweCcgOiAnMHB4JztcbiAgICAgICAgeSA9IF8ucG9zaXRpb25Qcm9wID09ICd0b3AnID8gTWF0aC5jZWlsKHBvc2l0aW9uKSArICdweCcgOiAnMHB4JztcblxuICAgICAgICBwb3NpdGlvblByb3BzW18ucG9zaXRpb25Qcm9wXSA9IHBvc2l0aW9uO1xuXG4gICAgICAgIGlmIChfLnRyYW5zZm9ybXNFbmFibGVkID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MocG9zaXRpb25Qcm9wcyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBwb3NpdGlvblByb3BzID0ge307XG4gICAgICAgICAgICBpZiAoXy5jc3NUcmFuc2l0aW9ucyA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICBwb3NpdGlvblByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZSgnICsgeCArICcsICcgKyB5ICsgJyknO1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHBvc2l0aW9uUHJvcHMpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBwb3NpdGlvblByb3BzW18uYW5pbVR5cGVdID0gJ3RyYW5zbGF0ZTNkKCcgKyB4ICsgJywgJyArIHkgKyAnLCAwcHgpJztcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhwb3NpdGlvblByb3BzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXREaW1lbnNpb25zID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRsaXN0LmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6ICgnMHB4ICcgKyBfLm9wdGlvbnMuY2VudGVyUGFkZGluZylcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJGxpc3QuaGVpZ2h0KF8uJHNsaWRlcy5maXJzdCgpLm91dGVySGVpZ2h0KHRydWUpICogXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRsaXN0LmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6IChfLm9wdGlvbnMuY2VudGVyUGFkZGluZyArICcgMHB4JylcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8ubGlzdFdpZHRoID0gXy4kbGlzdC53aWR0aCgpO1xuICAgICAgICBfLmxpc3RIZWlnaHQgPSBfLiRsaXN0LmhlaWdodCgpO1xuXG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UgJiYgXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLnNsaWRlV2lkdGggPSBNYXRoLmNlaWwoXy5saXN0V2lkdGggLyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2sud2lkdGgoTWF0aC5jZWlsKChfLnNsaWRlV2lkdGggKiBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5sZW5ndGgpKSk7XG5cbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay53aWR0aCg1MDAwICogXy5zbGlkZUNvdW50KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uc2xpZGVXaWR0aCA9IE1hdGguY2VpbChfLmxpc3RXaWR0aCk7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmhlaWdodChNYXRoLmNlaWwoKF8uJHNsaWRlcy5maXJzdCgpLm91dGVySGVpZ2h0KHRydWUpICogXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykubGVuZ3RoKSkpO1xuICAgICAgICB9XG5cbiAgICAgICAgdmFyIG9mZnNldCA9IF8uJHNsaWRlcy5maXJzdCgpLm91dGVyV2lkdGgodHJ1ZSkgLSBfLiRzbGlkZXMuZmlyc3QoKS53aWR0aCgpO1xuICAgICAgICBpZiAoXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IGZhbHNlKSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS53aWR0aChfLnNsaWRlV2lkdGggLSBvZmZzZXQpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRGYWRlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdGFyZ2V0TGVmdDtcblxuICAgICAgICBfLiRzbGlkZXMuZWFjaChmdW5jdGlvbihpbmRleCwgZWxlbWVudCkge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IChfLnNsaWRlV2lkdGggKiBpbmRleCkgKiAtMTtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgJChlbGVtZW50KS5jc3Moe1xuICAgICAgICAgICAgICAgICAgICBwb3NpdGlvbjogJ3JlbGF0aXZlJyxcbiAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IHRhcmdldExlZnQsXG4gICAgICAgICAgICAgICAgICAgIHRvcDogMCxcbiAgICAgICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMixcbiAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogMFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkKGVsZW1lbnQpLmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiAncmVsYXRpdmUnLFxuICAgICAgICAgICAgICAgICAgICBsZWZ0OiB0YXJnZXRMZWZ0LFxuICAgICAgICAgICAgICAgICAgICB0b3A6IDAsXG4gICAgICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDIsXG4gICAgICAgICAgICAgICAgICAgIG9wYWNpdHk6IDBcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVxKF8uY3VycmVudFNsaWRlKS5jc3Moe1xuICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMSxcbiAgICAgICAgICAgIG9wYWNpdHk6IDFcbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldEhlaWdodCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA9PT0gMSAmJiBfLm9wdGlvbnMuYWRhcHRpdmVIZWlnaHQgPT09IHRydWUgJiYgXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdmFyIHRhcmdldEhlaWdodCA9IF8uJHNsaWRlcy5lcShfLmN1cnJlbnRTbGlkZSkub3V0ZXJIZWlnaHQodHJ1ZSk7XG4gICAgICAgICAgICBfLiRsaXN0LmNzcygnaGVpZ2h0JywgdGFyZ2V0SGVpZ2h0KTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRPcHRpb24gPVxuICAgIFNsaWNrLnByb3RvdHlwZS5zbGlja1NldE9wdGlvbiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIC8qKlxuICAgICAgICAgKiBhY2NlcHRzIGFyZ3VtZW50cyBpbiBmb3JtYXQgb2Y6XG4gICAgICAgICAqXG4gICAgICAgICAqICAtIGZvciBjaGFuZ2luZyBhIHNpbmdsZSBvcHRpb24ncyB2YWx1ZTpcbiAgICAgICAgICogICAgIC5zbGljayhcInNldE9wdGlvblwiLCBvcHRpb24sIHZhbHVlLCByZWZyZXNoIClcbiAgICAgICAgICpcbiAgICAgICAgICogIC0gZm9yIGNoYW5naW5nIGEgc2V0IG9mIHJlc3BvbnNpdmUgb3B0aW9uczpcbiAgICAgICAgICogICAgIC5zbGljayhcInNldE9wdGlvblwiLCAncmVzcG9uc2l2ZScsIFt7fSwgLi4uXSwgcmVmcmVzaCApXG4gICAgICAgICAqXG4gICAgICAgICAqICAtIGZvciB1cGRhdGluZyBtdWx0aXBsZSB2YWx1ZXMgYXQgb25jZSAobm90IHJlc3BvbnNpdmUpXG4gICAgICAgICAqICAgICAuc2xpY2soXCJzZXRPcHRpb25cIiwgeyAnb3B0aW9uJzogdmFsdWUsIC4uLiB9LCByZWZyZXNoIClcbiAgICAgICAgICovXG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBsLCBpdGVtLCBvcHRpb24sIHZhbHVlLCByZWZyZXNoID0gZmFsc2UsIHR5cGU7XG5cbiAgICAgICAgaWYoICQudHlwZSggYXJndW1lbnRzWzBdICkgPT09ICdvYmplY3QnICkge1xuXG4gICAgICAgICAgICBvcHRpb24gPSAgYXJndW1lbnRzWzBdO1xuICAgICAgICAgICAgcmVmcmVzaCA9IGFyZ3VtZW50c1sxXTtcbiAgICAgICAgICAgIHR5cGUgPSAnbXVsdGlwbGUnO1xuXG4gICAgICAgIH0gZWxzZSBpZiAoICQudHlwZSggYXJndW1lbnRzWzBdICkgPT09ICdzdHJpbmcnICkge1xuXG4gICAgICAgICAgICBvcHRpb24gPSAgYXJndW1lbnRzWzBdO1xuICAgICAgICAgICAgdmFsdWUgPSBhcmd1bWVudHNbMV07XG4gICAgICAgICAgICByZWZyZXNoID0gYXJndW1lbnRzWzJdO1xuXG4gICAgICAgICAgICBpZiAoIGFyZ3VtZW50c1swXSA9PT0gJ3Jlc3BvbnNpdmUnICYmICQudHlwZSggYXJndW1lbnRzWzFdICkgPT09ICdhcnJheScgKSB7XG5cbiAgICAgICAgICAgICAgICB0eXBlID0gJ3Jlc3BvbnNpdmUnO1xuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKCB0eXBlb2YgYXJndW1lbnRzWzFdICE9PSAndW5kZWZpbmVkJyApIHtcblxuICAgICAgICAgICAgICAgIHR5cGUgPSAnc2luZ2xlJztcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIHR5cGUgPT09ICdzaW5nbGUnICkge1xuXG4gICAgICAgICAgICBfLm9wdGlvbnNbb3B0aW9uXSA9IHZhbHVlO1xuXG5cbiAgICAgICAgfSBlbHNlIGlmICggdHlwZSA9PT0gJ211bHRpcGxlJyApIHtcblxuICAgICAgICAgICAgJC5lYWNoKCBvcHRpb24gLCBmdW5jdGlvbiggb3B0LCB2YWwgKSB7XG5cbiAgICAgICAgICAgICAgICBfLm9wdGlvbnNbb3B0XSA9IHZhbDtcblxuICAgICAgICAgICAgfSk7XG5cblxuICAgICAgICB9IGVsc2UgaWYgKCB0eXBlID09PSAncmVzcG9uc2l2ZScgKSB7XG5cbiAgICAgICAgICAgIGZvciAoIGl0ZW0gaW4gdmFsdWUgKSB7XG5cbiAgICAgICAgICAgICAgICBpZiggJC50eXBlKCBfLm9wdGlvbnMucmVzcG9uc2l2ZSApICE9PSAnYXJyYXknICkge1xuXG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlID0gWyB2YWx1ZVtpdGVtXSBdO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBsID0gXy5vcHRpb25zLnJlc3BvbnNpdmUubGVuZ3RoLTE7XG5cbiAgICAgICAgICAgICAgICAgICAgLy8gbG9vcCB0aHJvdWdoIHRoZSByZXNwb25zaXZlIG9iamVjdCBhbmQgc3BsaWNlIG91dCBkdXBsaWNhdGVzLlxuICAgICAgICAgICAgICAgICAgICB3aGlsZSggbCA+PSAwICkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiggXy5vcHRpb25zLnJlc3BvbnNpdmVbbF0uYnJlYWtwb2ludCA9PT0gdmFsdWVbaXRlbV0uYnJlYWtwb2ludCApIHtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlLnNwbGljZShsLDEpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGwtLTtcblxuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUucHVzaCggdmFsdWVbaXRlbV0gKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIHJlZnJlc2ggKSB7XG5cbiAgICAgICAgICAgIF8udW5sb2FkKCk7XG4gICAgICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0UG9zaXRpb24gPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5zZXREaW1lbnNpb25zKCk7XG5cbiAgICAgICAgXy5zZXRIZWlnaHQoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLnNldENTUyhfLmdldExlZnQoXy5jdXJyZW50U2xpZGUpKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uc2V0RmFkZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ3NldFBvc2l0aW9uJywgW19dKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0UHJvcHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBib2R5U3R5bGUgPSBkb2N1bWVudC5ib2R5LnN0eWxlO1xuXG4gICAgICAgIF8ucG9zaXRpb25Qcm9wID0gXy5vcHRpb25zLnZlcnRpY2FsID09PSB0cnVlID8gJ3RvcCcgOiAnbGVmdCc7XG5cbiAgICAgICAgaWYgKF8ucG9zaXRpb25Qcm9wID09PSAndG9wJykge1xuICAgICAgICAgICAgXy4kc2xpZGVyLmFkZENsYXNzKCdzbGljay12ZXJ0aWNhbCcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay12ZXJ0aWNhbCcpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5XZWJraXRUcmFuc2l0aW9uICE9PSB1bmRlZmluZWQgfHxcbiAgICAgICAgICAgIGJvZHlTdHlsZS5Nb3pUcmFuc2l0aW9uICE9PSB1bmRlZmluZWQgfHxcbiAgICAgICAgICAgIGJvZHlTdHlsZS5tc1RyYW5zaXRpb24gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy51c2VDU1MgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmNzc1RyYW5zaXRpb25zID0gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmZhZGUgKSB7XG4gICAgICAgICAgICBpZiAoIHR5cGVvZiBfLm9wdGlvbnMuekluZGV4ID09PSAnbnVtYmVyJyApIHtcbiAgICAgICAgICAgICAgICBpZiggXy5vcHRpb25zLnpJbmRleCA8IDMgKSB7XG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucy56SW5kZXggPSAzO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgXy5vcHRpb25zLnpJbmRleCA9IF8uZGVmYXVsdHMuekluZGV4O1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5PVHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnT1RyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLW8tdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnT1RyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5wZXJzcGVjdGl2ZVByb3BlcnR5ID09PSB1bmRlZmluZWQgJiYgYm9keVN0eWxlLndlYmtpdFBlcnNwZWN0aXZlID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLk1velRyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ01velRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLW1vei10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICdNb3pUcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUucGVyc3BlY3RpdmVQcm9wZXJ0eSA9PT0gdW5kZWZpbmVkICYmIGJvZHlTdHlsZS5Nb3pQZXJzcGVjdGl2ZSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS53ZWJraXRUcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICd3ZWJraXRUcmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2Zvcm1UeXBlID0gJy13ZWJraXQtdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnd2Via2l0VHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLnBlcnNwZWN0aXZlUHJvcGVydHkgPT09IHVuZGVmaW5lZCAmJiBib2R5U3R5bGUud2Via2l0UGVyc3BlY3RpdmUgPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUubXNUcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICdtc1RyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLW1zLXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ21zVHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLm1zVHJhbnNmb3JtID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLnRyYW5zZm9ybSAhPT0gdW5kZWZpbmVkICYmIF8uYW5pbVR5cGUgIT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ3RyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAndHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAndHJhbnNpdGlvbic7XG4gICAgICAgIH1cbiAgICAgICAgXy50cmFuc2Zvcm1zRW5hYmxlZCA9IF8ub3B0aW9ucy51c2VUcmFuc2Zvcm0gJiYgKF8uYW5pbVR5cGUgIT09IG51bGwgJiYgXy5hbmltVHlwZSAhPT0gZmFsc2UpO1xuICAgIH07XG5cblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRTbGlkZUNsYXNzZXMgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGNlbnRlck9mZnNldCwgYWxsU2xpZGVzLCBpbmRleE9mZnNldCwgcmVtYWluZGVyO1xuXG4gICAgICAgIGFsbFNsaWRlcyA9IF8uJHNsaWRlclxuICAgICAgICAgICAgLmZpbmQoJy5zbGljay1zbGlkZScpXG4gICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWFjdGl2ZSBzbGljay1jZW50ZXIgc2xpY2stY3VycmVudCcpXG4gICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAndHJ1ZScpO1xuXG4gICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgLmVxKGluZGV4KVxuICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jdXJyZW50Jyk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG5cbiAgICAgICAgICAgIHZhciBldmVuQ29lZiA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgJSAyID09PSAwID8gMSA6IDA7XG5cbiAgICAgICAgICAgIGNlbnRlck9mZnNldCA9IE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoaW5kZXggPj0gY2VudGVyT2Zmc2V0ICYmIGluZGV4IDw9IChfLnNsaWRlQ291bnQgLSAxKSAtIGNlbnRlck9mZnNldCkge1xuICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleCAtIGNlbnRlck9mZnNldCArIGV2ZW5Db2VmLCBpbmRleCArIGNlbnRlck9mZnNldCArIDEpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW5kZXhPZmZzZXQgPSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgaW5kZXg7XG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4T2Zmc2V0IC0gY2VudGVyT2Zmc2V0ICsgMSArIGV2ZW5Db2VmLCBpbmRleE9mZnNldCArIGNlbnRlck9mZnNldCArIDIpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmIChpbmRleCA9PT0gMCkge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLmVxKGFsbFNsaWRlcy5sZW5ndGggLSAxIC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stY2VudGVyJyk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKGluZGV4ID09PSBfLnNsaWRlQ291bnQgLSAxKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuZXEoXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stY2VudGVyJyk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAgICAgLmVxKGluZGV4KVxuICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stY2VudGVyJyk7XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgaWYgKGluZGV4ID49IDAgJiYgaW5kZXggPD0gKF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4LCBpbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoYWxsU2xpZGVzLmxlbmd0aCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIHJlbWFpbmRlciA9IF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICAgICAgaW5kZXhPZmZzZXQgPSBfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUgPyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgaW5kZXggOiBpbmRleDtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAmJiAoXy5zbGlkZUNvdW50IC0gaW5kZXgpIDwgXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4T2Zmc2V0IC0gKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSByZW1haW5kZXIpLCBpbmRleE9mZnNldCArIHJlbWFpbmRlcilcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5zbGljZShpbmRleE9mZnNldCwgaW5kZXhPZmZzZXQgKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ29uZGVtYW5kJyB8fCBfLm9wdGlvbnMubGF6eUxvYWQgPT09ICdhbnRpY2lwYXRlZCcpIHtcbiAgICAgICAgICAgIF8ubGF6eUxvYWQoKTtcbiAgICAgICAgfVxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0dXBJbmZpbml0ZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGksIHNsaWRlSW5kZXgsIGluZmluaXRlQ291bnQ7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLm9wdGlvbnMuY2VudGVyTW9kZSA9IGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcblxuICAgICAgICAgICAgc2xpZGVJbmRleCA9IG51bGw7XG5cbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgaW5maW5pdGVDb3VudCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyAxO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGluZmluaXRlQ291bnQgPSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93O1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGZvciAoaSA9IF8uc2xpZGVDb3VudDsgaSA+IChfLnNsaWRlQ291bnQgLVxuICAgICAgICAgICAgICAgICAgICAgICAgaW5maW5pdGVDb3VudCk7IGkgLT0gMSkge1xuICAgICAgICAgICAgICAgICAgICBzbGlkZUluZGV4ID0gaSAtIDE7XG4gICAgICAgICAgICAgICAgICAgICQoXy4kc2xpZGVzW3NsaWRlSW5kZXhdKS5jbG9uZSh0cnVlKS5hdHRyKCdpZCcsICcnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBzbGlkZUluZGV4IC0gXy5zbGlkZUNvdW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnByZXBlbmRUbyhfLiRzbGlkZVRyYWNrKS5hZGRDbGFzcygnc2xpY2stY2xvbmVkJyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGZvciAoaSA9IDA7IGkgPCBpbmZpbml0ZUNvdW50ICArIF8uc2xpZGVDb3VudDsgaSArPSAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHNsaWRlSW5kZXggPSBpO1xuICAgICAgICAgICAgICAgICAgICAkKF8uJHNsaWRlc1tzbGlkZUluZGV4XSkuY2xvbmUodHJ1ZSkuYXR0cignaWQnLCAnJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdkYXRhLXNsaWNrLWluZGV4Jywgc2xpZGVJbmRleCArIF8uc2xpZGVDb3VudClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hcHBlbmRUbyhfLiRzbGlkZVRyYWNrKS5hZGRDbGFzcygnc2xpY2stY2xvbmVkJyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWNsb25lZCcpLmZpbmQoJ1tpZF0nKS5lYWNoKGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAkKHRoaXMpLmF0dHIoJ2lkJywgJycpO1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbnRlcnJ1cHQgPSBmdW5jdGlvbiggdG9nZ2xlICkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiggIXRvZ2dsZSApIHtcbiAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcbiAgICAgICAgfVxuICAgICAgICBfLmludGVycnVwdGVkID0gdG9nZ2xlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZWxlY3RIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgdmFyIHRhcmdldEVsZW1lbnQgPVxuICAgICAgICAgICAgJChldmVudC50YXJnZXQpLmlzKCcuc2xpY2stc2xpZGUnKSA/XG4gICAgICAgICAgICAgICAgJChldmVudC50YXJnZXQpIDpcbiAgICAgICAgICAgICAgICAkKGV2ZW50LnRhcmdldCkucGFyZW50cygnLnNsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgdmFyIGluZGV4ID0gcGFyc2VJbnQodGFyZ2V0RWxlbWVudC5hdHRyKCdkYXRhLXNsaWNrLWluZGV4JykpO1xuXG4gICAgICAgIGlmICghaW5kZXgpIGluZGV4ID0gMDtcblxuICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoaW5kZXgsIGZhbHNlLCB0cnVlKTtcbiAgICAgICAgICAgIHJldHVybjtcblxuICAgICAgICB9XG5cbiAgICAgICAgXy5zbGlkZUhhbmRsZXIoaW5kZXgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zbGlkZUhhbmRsZXIgPSBmdW5jdGlvbihpbmRleCwgc3luYywgZG9udEFuaW1hdGUpIHtcblxuICAgICAgICB2YXIgdGFyZ2V0U2xpZGUsIGFuaW1TbGlkZSwgb2xkU2xpZGUsIHNsaWRlTGVmdCwgdGFyZ2V0TGVmdCA9IG51bGwsXG4gICAgICAgICAgICBfID0gdGhpcywgbmF2VGFyZ2V0O1xuXG4gICAgICAgIHN5bmMgPSBzeW5jIHx8IGZhbHNlO1xuXG4gICAgICAgIGlmIChfLmFuaW1hdGluZyA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMud2FpdEZvckFuaW1hdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSAmJiBfLmN1cnJlbnRTbGlkZSA9PT0gaW5kZXgpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzeW5jID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5hc05hdkZvcihpbmRleCk7XG4gICAgICAgIH1cblxuICAgICAgICB0YXJnZXRTbGlkZSA9IGluZGV4O1xuICAgICAgICB0YXJnZXRMZWZ0ID0gXy5nZXRMZWZ0KHRhcmdldFNsaWRlKTtcbiAgICAgICAgc2xpZGVMZWZ0ID0gXy5nZXRMZWZ0KF8uY3VycmVudFNsaWRlKTtcblxuICAgICAgICBfLmN1cnJlbnRMZWZ0ID0gXy5zd2lwZUxlZnQgPT09IG51bGwgPyBzbGlkZUxlZnQgOiBfLnN3aXBlTGVmdDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gZmFsc2UgJiYgKGluZGV4IDwgMCB8fCBpbmRleCA+IF8uZ2V0RG90Q291bnQoKSAqIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYW5pbWF0ZVNsaWRlKHNsaWRlTGVmdCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSAmJiAoaW5kZXggPCAwIHx8IGluZGV4ID4gKF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkpKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0U2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLmFuaW1hdGVTbGlkZShzbGlkZUxlZnQsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG4gICAgICAgICAgICBjbGVhckludGVydmFsKF8uYXV0b1BsYXlUaW1lcik7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGFyZ2V0U2xpZGUgPCAwKSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gXy5zbGlkZUNvdW50IC0gKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGFuaW1TbGlkZSA9IF8uc2xpZGVDb3VudCArIHRhcmdldFNsaWRlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHRhcmdldFNsaWRlID49IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCkge1xuICAgICAgICAgICAgICAgIGFuaW1TbGlkZSA9IDA7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGFuaW1TbGlkZSA9IHRhcmdldFNsaWRlIC0gXy5zbGlkZUNvdW50O1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYW5pbVNsaWRlID0gdGFyZ2V0U2xpZGU7XG4gICAgICAgIH1cblxuICAgICAgICBfLmFuaW1hdGluZyA9IHRydWU7XG5cbiAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2JlZm9yZUNoYW5nZScsIFtfLCBfLmN1cnJlbnRTbGlkZSwgYW5pbVNsaWRlXSk7XG5cbiAgICAgICAgb2xkU2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcbiAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBhbmltU2xpZGU7XG5cbiAgICAgICAgXy5zZXRTbGlkZUNsYXNzZXMoXy5jdXJyZW50U2xpZGUpO1xuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmFzTmF2Rm9yICkge1xuXG4gICAgICAgICAgICBuYXZUYXJnZXQgPSBfLmdldE5hdlRhcmdldCgpO1xuICAgICAgICAgICAgbmF2VGFyZ2V0ID0gbmF2VGFyZ2V0LnNsaWNrKCdnZXRTbGljaycpO1xuXG4gICAgICAgICAgICBpZiAoIG5hdlRhcmdldC5zbGlkZUNvdW50IDw9IG5hdlRhcmdldC5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcbiAgICAgICAgICAgICAgICBuYXZUYXJnZXQuc2V0U2xpZGVDbGFzc2VzKF8uY3VycmVudFNsaWRlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICAgICAgXy51cGRhdGVEb3RzKCk7XG4gICAgICAgIF8udXBkYXRlQXJyb3dzKCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUpIHtcblxuICAgICAgICAgICAgICAgIF8uZmFkZVNsaWRlT3V0KG9sZFNsaWRlKTtcblxuICAgICAgICAgICAgICAgIF8uZmFkZVNsaWRlKGFuaW1TbGlkZSwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKGFuaW1TbGlkZSk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIF8uYW5pbWF0ZUhlaWdodCgpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uYW5pbWF0ZVNsaWRlKHRhcmdldExlZnQsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKGFuaW1TbGlkZSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8ucG9zdFNsaWRlKGFuaW1TbGlkZSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3RhcnRMb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93LmhpZGUoKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5oaWRlKCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJGRvdHMuaGlkZSgpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLWxvYWRpbmcnKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVEaXJlY3Rpb24gPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgeERpc3QsIHlEaXN0LCByLCBzd2lwZUFuZ2xlLCBfID0gdGhpcztcblxuICAgICAgICB4RGlzdCA9IF8udG91Y2hPYmplY3Quc3RhcnRYIC0gXy50b3VjaE9iamVjdC5jdXJYO1xuICAgICAgICB5RGlzdCA9IF8udG91Y2hPYmplY3Quc3RhcnRZIC0gXy50b3VjaE9iamVjdC5jdXJZO1xuICAgICAgICByID0gTWF0aC5hdGFuMih5RGlzdCwgeERpc3QpO1xuXG4gICAgICAgIHN3aXBlQW5nbGUgPSBNYXRoLnJvdW5kKHIgKiAxODAgLyBNYXRoLlBJKTtcbiAgICAgICAgaWYgKHN3aXBlQW5nbGUgPCAwKSB7XG4gICAgICAgICAgICBzd2lwZUFuZ2xlID0gMzYwIC0gTWF0aC5hYnMoc3dpcGVBbmdsZSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPD0gNDUpICYmIChzd2lwZUFuZ2xlID49IDApKSB7XG4gICAgICAgICAgICByZXR1cm4gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gJ2xlZnQnIDogJ3JpZ2h0Jyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKChzd2lwZUFuZ2xlIDw9IDM2MCkgJiYgKHN3aXBlQW5nbGUgPj0gMzE1KSkge1xuICAgICAgICAgICAgcmV0dXJuIChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/ICdsZWZ0JyA6ICdyaWdodCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmICgoc3dpcGVBbmdsZSA+PSAxMzUpICYmIChzd2lwZUFuZ2xlIDw9IDIyNSkpIHtcbiAgICAgICAgICAgIHJldHVybiAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAncmlnaHQnIDogJ2xlZnQnKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgaWYgKChzd2lwZUFuZ2xlID49IDM1KSAmJiAoc3dpcGVBbmdsZSA8PSAxMzUpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuICdkb3duJztcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuICd1cCc7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gJ3ZlcnRpY2FsJztcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVFbmQgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHNsaWRlQ291bnQsXG4gICAgICAgICAgICBkaXJlY3Rpb247XG5cbiAgICAgICAgXy5kcmFnZ2luZyA9IGZhbHNlO1xuICAgICAgICBfLnN3aXBpbmcgPSBmYWxzZTtcblxuICAgICAgICBpZiAoXy5zY3JvbGxpbmcpIHtcbiAgICAgICAgICAgIF8uc2Nyb2xsaW5nID0gZmFsc2U7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG4gICAgICAgIF8uc2hvdWxkQ2xpY2sgPSAoIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPiAxMCApID8gZmFsc2UgOiB0cnVlO1xuXG4gICAgICAgIGlmICggXy50b3VjaE9iamVjdC5jdXJYID09PSB1bmRlZmluZWQgKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8udG91Y2hPYmplY3QuZWRnZUhpdCA9PT0gdHJ1ZSApIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdlZGdlJywgW18sIF8uc3dpcGVEaXJlY3Rpb24oKSBdKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA+PSBfLnRvdWNoT2JqZWN0Lm1pblN3aXBlICkge1xuXG4gICAgICAgICAgICBkaXJlY3Rpb24gPSBfLnN3aXBlRGlyZWN0aW9uKCk7XG5cbiAgICAgICAgICAgIHN3aXRjaCAoIGRpcmVjdGlvbiApIHtcblxuICAgICAgICAgICAgICAgIGNhc2UgJ2xlZnQnOlxuICAgICAgICAgICAgICAgIGNhc2UgJ2Rvd24nOlxuXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlQ291bnQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jaGVja05hdmlnYWJsZSggXy5jdXJyZW50U2xpZGUgKyBfLmdldFNsaWRlQ291bnQoKSApIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSArIF8uZ2V0U2xpZGVDb3VudCgpO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uY3VycmVudERpcmVjdGlvbiA9IDA7XG5cbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgICAgICBjYXNlICdyaWdodCc6XG4gICAgICAgICAgICAgICAgY2FzZSAndXAnOlxuXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlQ291bnQgPVxuICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5jaGVja05hdmlnYWJsZSggXy5jdXJyZW50U2xpZGUgLSBfLmdldFNsaWRlQ291bnQoKSApIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSAtIF8uZ2V0U2xpZGVDb3VudCgpO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uY3VycmVudERpcmVjdGlvbiA9IDE7XG5cbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgICAgICBkZWZhdWx0OlxuXG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYoIGRpcmVjdGlvbiAhPSAndmVydGljYWwnICkge1xuXG4gICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoIHNsaWRlQ291bnQgKTtcbiAgICAgICAgICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ3N3aXBlJywgW18sIGRpcmVjdGlvbiBdKTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIGlmICggXy50b3VjaE9iamVjdC5zdGFydFggIT09IF8udG91Y2hPYmplY3QuY3VyWCApIHtcblxuICAgICAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKCBfLmN1cnJlbnRTbGlkZSApO1xuICAgICAgICAgICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKChfLm9wdGlvbnMuc3dpcGUgPT09IGZhbHNlKSB8fCAoJ29udG91Y2hlbmQnIGluIGRvY3VtZW50ICYmIF8ub3B0aW9ucy5zd2lwZSA9PT0gZmFsc2UpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmRyYWdnYWJsZSA9PT0gZmFsc2UgJiYgZXZlbnQudHlwZS5pbmRleE9mKCdtb3VzZScpICE9PSAtMSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5maW5nZXJDb3VudCA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQgJiYgZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzICE9PSB1bmRlZmluZWQgP1xuICAgICAgICAgICAgZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzLmxlbmd0aCA6IDE7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5taW5Td2lwZSA9IF8ubGlzdFdpZHRoIC8gXy5vcHRpb25zXG4gICAgICAgICAgICAudG91Y2hUaHJlc2hvbGQ7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8udG91Y2hPYmplY3QubWluU3dpcGUgPSBfLmxpc3RIZWlnaHQgLyBfLm9wdGlvbnNcbiAgICAgICAgICAgICAgICAudG91Y2hUaHJlc2hvbGQ7XG4gICAgICAgIH1cblxuICAgICAgICBzd2l0Y2ggKGV2ZW50LmRhdGEuYWN0aW9uKSB7XG5cbiAgICAgICAgICAgIGNhc2UgJ3N0YXJ0JzpcbiAgICAgICAgICAgICAgICBfLnN3aXBlU3RhcnQoZXZlbnQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlICdtb3ZlJzpcbiAgICAgICAgICAgICAgICBfLnN3aXBlTW92ZShldmVudCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ2VuZCc6XG4gICAgICAgICAgICAgICAgXy5zd2lwZUVuZChldmVudCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZU1vdmUgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGVkZ2VXYXNIaXQgPSBmYWxzZSxcbiAgICAgICAgICAgIGN1ckxlZnQsIHN3aXBlRGlyZWN0aW9uLCBzd2lwZUxlbmd0aCwgcG9zaXRpb25PZmZzZXQsIHRvdWNoZXMsIHZlcnRpY2FsU3dpcGVMZW5ndGg7XG5cbiAgICAgICAgdG91Y2hlcyA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQgIT09IHVuZGVmaW5lZCA/IGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlcyA6IG51bGw7XG5cbiAgICAgICAgaWYgKCFfLmRyYWdnaW5nIHx8IF8uc2Nyb2xsaW5nIHx8IHRvdWNoZXMgJiYgdG91Y2hlcy5sZW5ndGggIT09IDEpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGN1ckxlZnQgPSBfLmdldExlZnQoXy5jdXJyZW50U2xpZGUpO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3QuY3VyWCA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXNbMF0ucGFnZVggOiBldmVudC5jbGllbnRYO1xuICAgICAgICBfLnRvdWNoT2JqZWN0LmN1clkgPSB0b3VjaGVzICE9PSB1bmRlZmluZWQgPyB0b3VjaGVzWzBdLnBhZ2VZIDogZXZlbnQuY2xpZW50WTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID0gTWF0aC5yb3VuZChNYXRoLnNxcnQoXG4gICAgICAgICAgICBNYXRoLnBvdyhfLnRvdWNoT2JqZWN0LmN1clggLSBfLnRvdWNoT2JqZWN0LnN0YXJ0WCwgMikpKTtcblxuICAgICAgICB2ZXJ0aWNhbFN3aXBlTGVuZ3RoID0gTWF0aC5yb3VuZChNYXRoLnNxcnQoXG4gICAgICAgICAgICBNYXRoLnBvdyhfLnRvdWNoT2JqZWN0LmN1clkgLSBfLnRvdWNoT2JqZWN0LnN0YXJ0WSwgMikpKTtcblxuICAgICAgICBpZiAoIV8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgJiYgIV8uc3dpcGluZyAmJiB2ZXJ0aWNhbFN3aXBlTGVuZ3RoID4gNCkge1xuICAgICAgICAgICAgXy5zY3JvbGxpbmcgPSB0cnVlO1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbFN3aXBpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPSB2ZXJ0aWNhbFN3aXBlTGVuZ3RoO1xuICAgICAgICB9XG5cbiAgICAgICAgc3dpcGVEaXJlY3Rpb24gPSBfLnN3aXBlRGlyZWN0aW9uKCk7XG5cbiAgICAgICAgaWYgKGV2ZW50Lm9yaWdpbmFsRXZlbnQgIT09IHVuZGVmaW5lZCAmJiBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID4gNCkge1xuICAgICAgICAgICAgXy5zd2lwaW5nID0gdHJ1ZTtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH1cblxuICAgICAgICBwb3NpdGlvbk9mZnNldCA9IChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/IDEgOiAtMSkgKiAoXy50b3VjaE9iamVjdC5jdXJYID4gXy50b3VjaE9iamVjdC5zdGFydFggPyAxIDogLTEpO1xuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcG9zaXRpb25PZmZzZXQgPSBfLnRvdWNoT2JqZWN0LmN1clkgPiBfLnRvdWNoT2JqZWN0LnN0YXJ0WSA/IDEgOiAtMTtcbiAgICAgICAgfVxuXG5cbiAgICAgICAgc3dpcGVMZW5ndGggPSBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3QuZWRnZUhpdCA9IGZhbHNlO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBpZiAoKF8uY3VycmVudFNsaWRlID09PSAwICYmIHN3aXBlRGlyZWN0aW9uID09PSAncmlnaHQnKSB8fCAoXy5jdXJyZW50U2xpZGUgPj0gXy5nZXREb3RDb3VudCgpICYmIHN3aXBlRGlyZWN0aW9uID09PSAnbGVmdCcpKSB7XG4gICAgICAgICAgICAgICAgc3dpcGVMZW5ndGggPSBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoICogXy5vcHRpb25zLmVkZ2VGcmljdGlvbjtcbiAgICAgICAgICAgICAgICBfLnRvdWNoT2JqZWN0LmVkZ2VIaXQgPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gY3VyTGVmdCArIHN3aXBlTGVuZ3RoICogcG9zaXRpb25PZmZzZXQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IGN1ckxlZnQgKyAoc3dpcGVMZW5ndGggKiAoXy4kbGlzdC5oZWlnaHQoKSAvIF8ubGlzdFdpZHRoKSkgKiBwb3NpdGlvbk9mZnNldDtcbiAgICAgICAgfVxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBjdXJMZWZ0ICsgc3dpcGVMZW5ndGggKiBwb3NpdGlvbk9mZnNldDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gdHJ1ZSB8fCBfLm9wdGlvbnMudG91Y2hNb3ZlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uYW5pbWF0aW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IG51bGw7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLnNldENTUyhfLnN3aXBlTGVmdCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlU3RhcnQgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRvdWNoZXM7XG5cbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IHRydWU7XG5cbiAgICAgICAgaWYgKF8udG91Y2hPYmplY3QuZmluZ2VyQ291bnQgIT09IDEgfHwgXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChldmVudC5vcmlnaW5hbEV2ZW50ICE9PSB1bmRlZmluZWQgJiYgZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHRvdWNoZXMgPSBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXNbMF07XG4gICAgICAgIH1cblxuICAgICAgICBfLnRvdWNoT2JqZWN0LnN0YXJ0WCA9IF8udG91Y2hPYmplY3QuY3VyWCA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXMucGFnZVggOiBldmVudC5jbGllbnRYO1xuICAgICAgICBfLnRvdWNoT2JqZWN0LnN0YXJ0WSA9IF8udG91Y2hPYmplY3QuY3VyWSA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXMucGFnZVkgOiBldmVudC5jbGllbnRZO1xuXG4gICAgICAgIF8uZHJhZ2dpbmcgPSB0cnVlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51bmZpbHRlclNsaWRlcyA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1VuZmlsdGVyID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLiRzbGlkZXNDYWNoZSAhPT0gbnVsbCkge1xuXG4gICAgICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc0NhY2hlLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuXG4gICAgICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudW5sb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgICQoJy5zbGljay1jbG9uZWQnLCBfLiRzbGlkZXIpLnJlbW92ZSgpO1xuXG4gICAgICAgIGlmIChfLiRkb3RzKSB7XG4gICAgICAgICAgICBfLiRkb3RzLnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uJHByZXZBcnJvdyAmJiBfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLnByZXZBcnJvdykpIHtcbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLiRuZXh0QXJyb3cgJiYgXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5uZXh0QXJyb3cpKSB7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stc2xpZGUgc2xpY2stYWN0aXZlIHNsaWNrLXZpc2libGUgc2xpY2stY3VycmVudCcpXG4gICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAndHJ1ZScpXG4gICAgICAgICAgICAuY3NzKCd3aWR0aCcsICcnKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudW5zbGljayA9IGZ1bmN0aW9uKGZyb21CcmVha3BvaW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcigndW5zbGljaycsIFtfLCBmcm9tQnJlYWtwb2ludF0pO1xuICAgICAgICBfLmRlc3Ryb3koKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUudXBkYXRlQXJyb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgY2VudGVyT2Zmc2V0O1xuXG4gICAgICAgIGNlbnRlck9mZnNldCA9IE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpO1xuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJlxuICAgICAgICAgICAgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAmJlxuICAgICAgICAgICAgIV8ub3B0aW9ucy5pbmZpbml0ZSApIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIGlmIChfLmN1cnJlbnRTbGlkZSA9PT0gMCkge1xuXG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gZmFsc2UpIHtcblxuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5hZGRDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ3RydWUnKTtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2UgaWYgKF8uY3VycmVudFNsaWRlID49IF8uc2xpZGVDb3VudCAtIDEgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcblxuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5hZGRDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ3RydWUnKTtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51cGRhdGVEb3RzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLiRkb3RzICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIF8uJGRvdHNcbiAgICAgICAgICAgICAgICAuZmluZCgnbGknKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5lbmQoKTtcblxuICAgICAgICAgICAgXy4kZG90c1xuICAgICAgICAgICAgICAgIC5maW5kKCdsaScpXG4gICAgICAgICAgICAgICAgLmVxKE1hdGguZmxvb3IoXy5jdXJyZW50U2xpZGUgLyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpKVxuICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJyk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS52aXNpYmlsaXR5ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICggXy5vcHRpb25zLmF1dG9wbGF5ICkge1xuXG4gICAgICAgICAgICBpZiAoIGRvY3VtZW50W18uaGlkZGVuXSApIHtcblxuICAgICAgICAgICAgICAgIF8uaW50ZXJydXB0ZWQgPSB0cnVlO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgICQuZm4uc2xpY2sgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgb3B0ID0gYXJndW1lbnRzWzBdLFxuICAgICAgICAgICAgYXJncyA9IEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGFyZ3VtZW50cywgMSksXG4gICAgICAgICAgICBsID0gXy5sZW5ndGgsXG4gICAgICAgICAgICBpLFxuICAgICAgICAgICAgcmV0O1xuICAgICAgICBmb3IgKGkgPSAwOyBpIDwgbDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAodHlwZW9mIG9wdCA9PSAnb2JqZWN0JyB8fCB0eXBlb2Ygb3B0ID09ICd1bmRlZmluZWQnKVxuICAgICAgICAgICAgICAgIF9baV0uc2xpY2sgPSBuZXcgU2xpY2soX1tpXSwgb3B0KTtcbiAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICByZXQgPSBfW2ldLnNsaWNrW29wdF0uYXBwbHkoX1tpXS5zbGljaywgYXJncyk7XG4gICAgICAgICAgICBpZiAodHlwZW9mIHJldCAhPSAndW5kZWZpbmVkJykgcmV0dXJuIHJldDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gXztcbiAgICB9O1xuXG59KSk7XG4iLCJpbXBvcnQgJCBmcm9tIFwianF1ZXJ5XCI7XG5pbXBvcnQgXCJqcXVlcnktdWkvdWkvd2lkZ2V0cy90YWJzXCI7XG5pbXBvcnQgXCJzbGljay1jYXJvdXNlbFwiO1xuaW1wb3J0IG9iamVjdEZpdEltYWdlcyBmcm9tIFwib2JqZWN0LWZpdC1pbWFnZXNcIjtcbi8vIGltcG9ydCB7IHBvbHlmaWxsIH0gZnJvbSBcInNlYW1sZXNzLXNjcm9sbC1wb2x5ZmlsbFwiO1xuaW1wb3J0IHsgZWxlbWVudFNjcm9sbEludG9WaWV3IH0gZnJvbSBcInNlYW1sZXNzLXNjcm9sbC1wb2x5ZmlsbFwiO1xuXG4vLyAkKGRvY3VtZW50KS5vbihcImNsaWNrXCIsICdhW2hyZWZePVwiI1wiXScsIGZ1bmN0aW9uIChldmVudCkge1xuLy8gICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4vLyAgICQoXCJodG1sLCBib2R5XCIpLmFuaW1hdGUoXG4vLyAgICAge1xuLy8gICAgICAgc2Nyb2xsVG9wOiAkKCQuYXR0cih0aGlzLCBcImhyZWZcIikpLm9mZnNldCgpLnRvcCxcbi8vICAgICB9LFxuLy8gICAgIDUwMFxuLy8gICApO1xuLy8gfSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgJChmdW5jdGlvbiAoKSB7XG4gICAgb2JqZWN0Rml0SW1hZ2VzKCk7XG4gIH0pO1xuXG4gICQoXCIuaGFtYnVyZ2VyXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICAkKHRoaXMpLnRvZ2dsZUNsYXNzKFwib3BlblwiKTtcbiAgICAkKFwiI21vYmlsZS1tZW51XCIpLnRvZ2dsZUNsYXNzKFwib3BlblwiKTtcbiAgfSk7XG5cbiAgJChcIiNzZWFyY2gtaWNvbi1tb2JpbGVcIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoXCIjc2VhcmNoYmFyLW1vYmlsZVwiKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gIH0pO1xuICAkKFwiLmNyb3NzLWltZ1wiKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJChcIi5taW5pLXBvcHVwXCIpLnRvZ2dsZUNsYXNzKFwiY2xvc2VcIik7XG4gICAgQ29va2llcy5zZXQoJ21pbmlfYmFubmVyJywgXCJ0cnVlXCIpO1xuICB9KTtcblxuICAvLyBwb2x5ZmlsbCgpO1xuICBlbGVtZW50U2Nyb2xsSW50b1ZpZXcoZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b3BcIiksIHsgYmVoYXZpb3I6IFwic21vb3RoXCIsIGJsb2NrOiBcImNlbnRlclwiLCBpbmxpbmU6IFwiY2VudGVyXCIgfSk7XG5cbiAgJCgnLnNpemVfbW9kYWxfYnRuJykuY2xpY2soZnVuY3Rpb24oKXtcbiAgICAkKCcubW9kYWwnKS5hZGRDbGFzcygnYmctYWN0aXZlJyk7XG4gIH0pXG4gICQoJy5zaXplX21vZGFsX2Nsb3NlJykuY2xpY2soZnVuY3Rpb24oKXtcbiAgICAkKCcubW9kYWwnKS5yZW1vdmVDbGFzcygnYmctYWN0aXZlJyk7XG4gIH0pXG4gIFxufSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgLy9zbGlkZXIgXG4gICQoJy5zbGljay1mb3InKS5zbGljayh7XG4gICAgc2xpZGVzVG9TaG93OiAxLFxuICAgIHNsaWRlc1RvU2Nyb2xsOiAxLFxuICAgIGFycm93czogZmFsc2UsXG4gICAgZmFkZTogdHJ1ZSxcbiAgICBhc05hdkZvcjogJy5zbGljay1uYXYnXG4gIH0pO1xuICAkKCcuc2xpY2stbmF2Jykuc2xpY2soe1xuICAgIHNsaWRlc1RvU2hvdzogNCxcbiAgICBzbGlkZXNUb1Njcm9sbDogMSxcbiAgICBhc05hdkZvcjogJy5zbGljay1mb3InLFxuICAgIGRvdHM6IGZhbHNlLFxuICAgIGFycm93czogZmFsc2UsXG4gICAgZm9jdXNPblNlbGVjdDogdHJ1ZVxuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoJy5sYW5kaW5nLXNsaWRlcicpLnNsaWNrKHtcbiAgICBkb3RzOiB0cnVlLFxuICAgIGFycm93czogZmFsc2UsXG4gIH0pO1xufSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgJCgnLnNlYXJjaC1idG4nKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJCgnLmF3cy1zZWFyY2gtZm9ybScpLnRvZ2dsZUNsYXNzKCdhY3RpdmUnKTtcbiAgICAkKHRoaXMpLnRvZ2dsZUNsYXNzKCdvcGVuJyk7XG4gIH0pO1xufSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgJCgnI3Nob3ctbW90byAuYnV0dG9uJykuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgIGlmICgkKCcubW90b3JjeWNsZXMnKS5oYXNDbGFzcygnb3BlbicpKSB7XG4gICAgICAkKCcubW90b3JjeWNsZXMnKS5yZW1vdmVDbGFzcygnb3BlbicpO1xuICAgICAgJCgnI3Nob3ctbW90byAuYnV0dG9uJykudGV4dCgnU2hvdyBhbGwnKTtcbiAgICB9ZWxzZXtcbiAgICAgICQoJy5tb3RvcmN5Y2xlcycpLmFkZENsYXNzKCdvcGVuJyk7XG4gICAgICAkKCcjc2hvdy1tb3RvIC5idXR0b24nKS50ZXh0KCdIaWRlIHNvbWUnKTtcbiAgICB9XG4gIH0pO1xufSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgJCgnLmFyY2hpdmUgLnNpZGViYXJfbWVudSA+IGxpIGInKS5jbGljayhmdW5jdGlvbiAoZSkge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAkKCcuc2lkZWJhcl9zdWJtZW51JykudG9nZ2xlQ2xhc3MoJ29wZW4nKTtcblxuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gIGNvbnN0IG1heCA9ICQoXCIuaW5wdXQtdGV4dC5xdHlcIikuYXR0cihcIm1heFwiKTtcbiAgJChcIi5pbnB1dC10ZXh0LnF0eVwiKS5vbihcImNoYW5nZVwiLCBmdW5jdGlvbiAoKSB7XG4gICAgdmFyIHZhbCA9ICQoXCIuaW5wdXQtdGV4dC5xdHlcIikudmFsKCk7XG4gICAgLy9jb25zb2xlLmxvZyhtYXgsIHZhbCk7XG4gICAgaWYgKHZhbCA+PSBtYXgpIHtcbiAgICAgIGNvbnNvbGUubG9nKCdsZXNzIG9yIGV2ZW4nKTtcbiAgICAgICQoXCIuY2hlY2tvdXQtYnV0dG9uXCIpLnJlbW92ZUNsYXNzKFwiZGlzYWJsZWRcIik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnNvbGUubG9nKCdtb3JlJyk7XG4gICAgICAkKFwiLmNoZWNrb3V0LWJ1dHRvblwiKS5hZGRDbGFzcyhcImRpc2FibGVkXCIpO1xuICAgIH1cbiAgfSk7XG59KTtcblxuXG4kKFwiI2JyYW5kc1wiKS5jaGFuZ2UoZnVuY3Rpb24gKCkge1xuICB2YXIgYnJhbmRzID0gJChcIiNicmFuZHNcIikudmFsKCk7XG4gIHZhciB0eXBlcyA9ICQoXCIjdHlwZXMgc2VsZWN0XCIpLnZhbCgpO1xuICB2YXIgeWVhcnMgPSAkKFwiI3llYXJzIHNlbGVjdFwiKS52YWwoKTtcbiAgLy9jb25zb2xlLnRhYmxlKHN1YmplY3RzLCB0eXBlcyk7XG5cbiAgdmFyIGRhdGEgPSB7XG4gICAgYWN0aW9uOiBcImZpbHRlcl9wYXJ0c19icmFuZHNcIixcbiAgICBicmFuZHM6IGJyYW5kcyxcbiAgICB0eXBlczogdHlwZXMsXG4gICAgeWVhcnMsIHllYXJzXG4gIH07XG4gICQuYWpheCh7XG4gICAgdXJsOiBhamF4X29iamVjdC5hamF4X3VybCxcbiAgICBkYXRhVHlwZSA6IFwianNvblwiLFxuICAgIGRhdGE6IGRhdGEsXG4gICAgdHlwZTogXCJQT1NUXCIsXG4gICAgc3VjY2VzczogZnVuY3Rpb24gKGRhdGEpIHtcbiAgICAgIC8vY29uc29sZS50YWJsZShkYXRhLnR5cGVzKTtcbiAgICAgIHZhciB0eXBlcyA9ICc8c2VsZWN0IG5hbWU9XCJ0eXBlc1wiIGlkPVwidHlwZXNcIj48b3B0aW9uIHZhbHVlPVwiXCI+QWxsIFR5cGVzPC9vcHRpb24+JztcbiAgICAgIGZvciAobGV0IHR5cGUgaW4gZGF0YS50eXBlcykge1xuICAgICAgICB0eXBlcyArPSBgPG9wdGlvbiB2YWx1ZT1cIiR7dHlwZX1cIj4ke2RhdGEudHlwZXNbdHlwZV19PC9vcHRpb24+YDtcbiAgICAgIH1cbiAgICAgIHR5cGVzICs9ICc8L3NlbGVjdD4nO1xuICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5maWx0ZXItdHlwZXNcIikuaW5uZXJIVE1MID0gdHlwZXM7XG4gICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmZpbHRlci15ZWFyc1wiKS5pbm5lckhUTUwgPSBcIlwiO1xuICAgICAgfVxuICB9KTtcbn0pO1xuXG4kKFwiI3R5cGVzXCIpLmNoYW5nZShmdW5jdGlvbiAoKSB7XG4gIHZhciBicmFuZHMgPSAkKFwiI2JyYW5kc1wiKS52YWwoKTtcbiAgdmFyIHR5cGVzID0gJChcIiN0eXBlcyBzZWxlY3RcIikudmFsKCk7XG4gIHZhciB5ZWFycyA9ICQoXCIjeWVhcnMgc2VsZWN0XCIpLnZhbCgpO1xuICAvL2NvbnNvbGUudGFibGUoc3ViamVjdHMsIHR5cGVzKTtcblxuICB2YXIgZGF0YSA9IHtcbiAgICBhY3Rpb246IFwiZmlsdGVyX3BhcnRzX3R5cGVzXCIsXG4gICAgYnJhbmRzOiBicmFuZHMsXG4gICAgdHlwZXM6IHR5cGVzLFxuICAgIHllYXJzLCB5ZWFyc1xuICB9O1xuICAkLmFqYXgoe1xuICAgIHVybDogYWpheF9vYmplY3QuYWpheF91cmwsXG4gICAgZGF0YTogZGF0YSxcbiAgICBkYXRhVHlwZSA6IFwianNvblwiLFxuICAgIHR5cGU6IFwiUE9TVFwiLFxuICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChkYXRhKSB7XG4gICAgICAvL2NvbnNvbGUudGFibGUoZGF0YS55ZWFycyk7XG4gICAgICB2YXIgeWVhcnMgPSAnPHNlbGVjdCBuYW1lPVwieWVhcnNcIiBpZD1cInllYXJzXCI+PG9wdGlvbiB2YWx1ZT1cIlwiPkFsbCBZZWFyczwvb3B0aW9uPic7XG4gICAgICBmb3IgKGxldCB5ZWFyIGluIGRhdGEueWVhcnMpIHtcbiAgICAgICAgeWVhcnMgKz0gYDxvcHRpb24gdmFsdWU9XCIke3llYXJ9XCI+JHtkYXRhLnllYXJzW3llYXJdfTwvb3B0aW9uPmA7XG4gICAgICB9XG4gICAgICB5ZWFycyArPSAnPC9zZWxlY3Q+JztcbiAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuZmlsdGVyLXllYXJzXCIpLmlubmVySFRNTCA9IHllYXJzO1xuICAgIH0sXG4gIH0pO1xufSk7XG5cbiQoXCIjeWVhcnNcIikuY2hhbmdlKGZ1bmN0aW9uICgpIHtcbiAgdmFyIGJyYW5kcyA9ICQoXCIjYnJhbmRzXCIpLnZhbCgpO1xuICB2YXIgdHlwZXMgPSAkKFwiI3R5cGVzIHNlbGVjdFwiKS52YWwoKTtcbiAgdmFyIHllYXJzID0gJChcIiN5ZWFycyBzZWxlY3RcIikudmFsKCk7XG4gIC8vY29uc29sZS50YWJsZShzdWJqZWN0cywgdHlwZXMpO1xuXG4gIHZhciBkYXRhID0ge1xuICAgIGFjdGlvbjogXCJmaWx0ZXJfcGFydHNfeWVhcnNcIixcbiAgICBicmFuZHM6IGJyYW5kcyxcbiAgICB0eXBlczogdHlwZXMsXG4gICAgeWVhcnMsIHllYXJzXG4gIH07XG4gICQuYWpheCh7XG4gICAgdXJsOiBhamF4X29iamVjdC5hamF4X3VybCxcbiAgICBkYXRhOiBkYXRhLFxuICAgIHR5cGU6IFwiUE9TVFwiLFxuICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChkYXRhKSB7XG4gICAgICBpZiAoZGF0YSkge1xuICAgICAgICB3aW5kb3cubG9jYXRpb24uaHJlZiA9IGRhdGE7XG4gICAgICB9XG4gICAgICAgIGlmIChkYXRhLmluZGV4T2YoXCJodHRwczovL1wiKSA+PSAwKSB7XG4gICAgICAgICAgd2luZG93LmxvY2F0aW9uLmhyZWYgPSBkYXRhO1x0XG4gICAgICAgIH0gZWxzZSB7ICAgIFxuICAgICAgICAgICAgICBhbGVydChkYXRhKTtcdFxuICAgICAgICB9XG5cbiAgICB9LFxuICB9KTtcbn0pOyIsIm1vZHVsZS5leHBvcnRzID0galF1ZXJ5OyJdLCJzb3VyY2VSb290IjoiIn0=