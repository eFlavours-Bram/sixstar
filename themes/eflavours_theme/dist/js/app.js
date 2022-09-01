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
    Cookies.set("mini_banner", "true");
  }); // polyfill();

  Object(seamless_scroll_polyfill__WEBPACK_IMPORTED_MODULE_4__["elementScrollIntoView"])(document.querySelector("#top"), {
    behavior: "smooth",
    block: "center",
    inline: "center"
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".size_modal_btn").click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(".modal").addClass("bg-active");
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".size_modal_close").click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(".modal").removeClass("bg-active");
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  //slider
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".slick-for").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: ".slick-nav"
  });
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".slick-nav").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: ".slick-for",
    dots: false,
    arrows: false,
    focusOnSelect: true
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".landing-slider").slick({
    dots: true,
    arrows: false
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".search-btn").click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(".aws-search-form").toggleClass("active");
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this).toggleClass("open");
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()("#show-moto .button").click(function () {
    if (jquery__WEBPACK_IMPORTED_MODULE_0___default()(".motorcycles").hasClass("open")) {
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(".motorcycles").removeClass("open");
      jquery__WEBPACK_IMPORTED_MODULE_0___default()("#show-moto .button").text("Show all");
    } else {
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(".motorcycles").addClass("open");
      jquery__WEBPACK_IMPORTED_MODULE_0___default()("#show-moto .button").text("Hide some");
    }
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".archive .sidebar_menu > li b").click(function (e) {
    e.preventDefault();
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(".sidebar_submenu").toggleClass("open");
  });
});
jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).ready(function () {
  const max = jquery__WEBPACK_IMPORTED_MODULE_0___default()(".input-text.qty").attr("max");
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(".input-text.qty").on("change", function () {
    var val = jquery__WEBPACK_IMPORTED_MODULE_0___default()(".input-text.qty").val(); //console.log(max, val);

    if (val >= max) {
      console.log("less or even");
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(".checkout-button").removeClass("disabled");
    } else {
      console.log("more");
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

      types += "</select>";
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

      years += "</select>";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS9rZXljb2RlLmpzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9qcXVlcnktdWkvdWkvc2FmZS1hY3RpdmUtZWxlbWVudC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3VuaXF1ZS1pZC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3ZlcnNpb24uanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXQuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXRzL3RhYnMuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL29iamVjdC1maXQtaW1hZ2VzL2Rpc3Qvb2ZpLmNvbW1vbi1qcy5qcyIsIndlYnBhY2s6Ly8vLi4vc3JjL2NvbW1vbi50cyIsIndlYnBhY2s6Ly8vLi4vc3JjL3Njcm9sbC1zdGVwLnRzIiwid2VicGFjazovLy8uLi9zcmMvc2Nyb2xsLnRzIiwid2VicGFjazovLy8uLi9zcmMvc2Nyb2xsSW50b1ZpZXcudHMiLCJ3ZWJwYWNrOi8vLy4uL3NyYy9zY3JvbGwucG9seWZpbGwudHMiLCJ3ZWJwYWNrOi8vLy4uL3NyYy9zY3JvbGxJbnRvVmlldy5wb2x5ZmlsbC50cyIsIndlYnBhY2s6Ly8vLi4vc3JjL3BvbHlmaWxsLnRzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9zbGljay1jYXJvdXNlbC9zbGljay9zbGljay5qcyIsIndlYnBhY2s6Ly8vLi9zcmMvanMvYXBwLmpzIiwid2VicGFjazovLy9leHRlcm5hbCBcImpRdWVyeVwiIl0sIm5hbWVzIjpbImZhY3RvcnkiLCJkZWZpbmUiLCIkIiwidWkiLCJrZXlDb2RlIiwiQkFDS1NQQUNFIiwiQ09NTUEiLCJERUxFVEUiLCJET1dOIiwiRU5EIiwiRU5URVIiLCJFU0NBUEUiLCJIT01FIiwiTEVGVCIsIlBBR0VfRE9XTiIsIlBBR0VfVVAiLCJQRVJJT0QiLCJSSUdIVCIsIlNQQUNFIiwiVEFCIiwiVVAiLCJzYWZlQWN0aXZlRWxlbWVudCIsImRvY3VtZW50IiwiYWN0aXZlRWxlbWVudCIsImVycm9yIiwiYm9keSIsIm5vZGVOYW1lIiwiZm4iLCJleHRlbmQiLCJ1bmlxdWVJZCIsInV1aWQiLCJlYWNoIiwiaWQiLCJyZW1vdmVVbmlxdWVJZCIsInRlc3QiLCJyZW1vdmVBdHRyIiwidmVyc2lvbiIsIndpZGdldFV1aWQiLCJ3aWRnZXRIYXNPd25Qcm9wZXJ0eSIsIkFycmF5IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJ3aWRnZXRTbGljZSIsInNsaWNlIiwiY2xlYW5EYXRhIiwib3JpZyIsImVsZW1zIiwiZXZlbnRzIiwiZWxlbSIsImkiLCJfZGF0YSIsInJlbW92ZSIsInRyaWdnZXJIYW5kbGVyIiwid2lkZ2V0IiwibmFtZSIsImJhc2UiLCJleGlzdGluZ0NvbnN0cnVjdG9yIiwiY29uc3RydWN0b3IiLCJiYXNlUHJvdG90eXBlIiwicHJveGllZFByb3RvdHlwZSIsIm5hbWVzcGFjZSIsInNwbGl0IiwiZnVsbE5hbWUiLCJXaWRnZXQiLCJpc0FycmF5IiwiYXBwbHkiLCJjb25jYXQiLCJleHByIiwicHNldWRvcyIsInRvTG93ZXJDYXNlIiwiZGF0YSIsIm9wdGlvbnMiLCJlbGVtZW50IiwiX2NyZWF0ZVdpZGdldCIsImFyZ3VtZW50cyIsImxlbmd0aCIsIl9wcm90byIsIl9jaGlsZENvbnN0cnVjdG9ycyIsInByb3AiLCJ2YWx1ZSIsIl9zdXBlciIsIl9zdXBlckFwcGx5IiwiYXJncyIsIl9fc3VwZXIiLCJfX3N1cGVyQXBwbHkiLCJyZXR1cm5WYWx1ZSIsIndpZGdldEV2ZW50UHJlZml4Iiwid2lkZ2V0TmFtZSIsIndpZGdldEZ1bGxOYW1lIiwiY2hpbGQiLCJjaGlsZFByb3RvdHlwZSIsInB1c2giLCJicmlkZ2UiLCJ0YXJnZXQiLCJpbnB1dCIsImNhbGwiLCJpbnB1dEluZGV4IiwiaW5wdXRMZW5ndGgiLCJrZXkiLCJ1bmRlZmluZWQiLCJpc1BsYWluT2JqZWN0Iiwib2JqZWN0IiwiaXNNZXRob2RDYWxsIiwibWV0aG9kVmFsdWUiLCJpbnN0YW5jZSIsImNoYXJBdCIsImpxdWVyeSIsInB1c2hTdGFjayIsImdldCIsIm9wdGlvbiIsIl9pbml0IiwiZGVmYXVsdEVsZW1lbnQiLCJjbGFzc2VzIiwiZGlzYWJsZWQiLCJjcmVhdGUiLCJldmVudE5hbWVzcGFjZSIsImJpbmRpbmdzIiwiaG92ZXJhYmxlIiwiZm9jdXNhYmxlIiwiY2xhc3Nlc0VsZW1lbnRMb29rdXAiLCJfb24iLCJldmVudCIsImRlc3Ryb3kiLCJzdHlsZSIsIm93bmVyRG9jdW1lbnQiLCJ3aW5kb3ciLCJkZWZhdWx0VmlldyIsInBhcmVudFdpbmRvdyIsIl9nZXRDcmVhdGVPcHRpb25zIiwiX2NyZWF0ZSIsIl9zZXRPcHRpb25EaXNhYmxlZCIsIl90cmlnZ2VyIiwiX2dldENyZWF0ZUV2ZW50RGF0YSIsIm5vb3AiLCJ0aGF0IiwiX2Rlc3Ryb3kiLCJfcmVtb3ZlQ2xhc3MiLCJvZmYiLCJyZW1vdmVEYXRhIiwicGFydHMiLCJjdXJPcHRpb24iLCJzaGlmdCIsInBvcCIsIl9zZXRPcHRpb25zIiwiX3NldE9wdGlvbiIsIl9zZXRPcHRpb25DbGFzc2VzIiwiY2xhc3NLZXkiLCJlbGVtZW50cyIsImN1cnJlbnRFbGVtZW50cyIsImFkZENsYXNzIiwiX2NsYXNzZXMiLCJrZXlzIiwiYWRkIiwiX3RvZ2dsZUNsYXNzIiwiZW5hYmxlIiwiZGlzYWJsZSIsImZ1bGwiLCJiaW5kUmVtb3ZlRXZlbnQiLCJfIiwiaXNUcmFja2VkIiwibWFwIiwic29tZSIsImlzIiwicHJvY2Vzc0NsYXNzU3RyaW5nIiwiY2hlY2tPcHRpb24iLCJjdXJyZW50IiwidW5pcXVlU29ydCIsIm5vdCIsIm1hdGNoIiwiZXh0cmEiLCJqb2luIiwiX3VudHJhY2tDbGFzc2VzRWxlbWVudCIsImluQXJyYXkiLCJfb2ZmIiwiX2FkZENsYXNzIiwidG9nZ2xlQ2xhc3MiLCJzdXBwcmVzc0Rpc2FibGVkQ2hlY2siLCJoYW5kbGVycyIsImRlbGVnYXRlRWxlbWVudCIsImhhbmRsZXIiLCJoYW5kbGVyUHJveHkiLCJoYXNDbGFzcyIsImd1aWQiLCJldmVudE5hbWUiLCJzZWxlY3RvciIsIm9uIiwiX2RlbGF5IiwiZGVsYXkiLCJzZXRUaW1lb3V0IiwiX2hvdmVyYWJsZSIsIm1vdXNlZW50ZXIiLCJjdXJyZW50VGFyZ2V0IiwibW91c2VsZWF2ZSIsIl9mb2N1c2FibGUiLCJmb2N1c2luIiwiZm9jdXNvdXQiLCJ0eXBlIiwiY2FsbGJhY2siLCJFdmVudCIsIm9yaWdpbmFsRXZlbnQiLCJ0cmlnZ2VyIiwiaXNEZWZhdWx0UHJldmVudGVkIiwic2hvdyIsImhpZGUiLCJtZXRob2QiLCJkZWZhdWx0RWZmZWN0IiwiZWZmZWN0IiwiaGFzT3B0aW9ucyIsImVmZmVjdE5hbWUiLCJkdXJhdGlvbiIsImlzRW1wdHlPYmplY3QiLCJjb21wbGV0ZSIsImVmZmVjdHMiLCJlYXNpbmciLCJxdWV1ZSIsIm5leHQiLCJhY3RpdmUiLCJjb2xsYXBzaWJsZSIsImhlaWdodFN0eWxlIiwiYWN0aXZhdGUiLCJiZWZvcmVBY3RpdmF0ZSIsImJlZm9yZUxvYWQiLCJsb2FkIiwiX2lzTG9jYWwiLCJyaGFzaCIsImFuY2hvciIsImFuY2hvclVybCIsImxvY2F0aW9uVXJsIiwiaHJlZiIsInJlcGxhY2UiLCJsb2NhdGlvbiIsImRlY29kZVVSSUNvbXBvbmVudCIsImhhc2giLCJydW5uaW5nIiwiX3Byb2Nlc3NUYWJzIiwiX2luaXRpYWxBY3RpdmUiLCJ0YWJzIiwiZmlsdGVyIiwibGkiLCJpbmRleCIsInNvcnQiLCJhbmNob3JzIiwiX2ZpbmRBY3RpdmUiLCJfcmVmcmVzaCIsImxvY2F0aW9uSGFzaCIsInN1YnN0cmluZyIsInRhYiIsImF0dHIiLCJlcSIsInBhbmVsIiwiX2dldFBhbmVsRm9yVGFiIiwiX3RhYktleWRvd24iLCJmb2N1c2VkVGFiIiwiY2xvc2VzdCIsInNlbGVjdGVkSW5kZXgiLCJnb2luZ0ZvcndhcmQiLCJfaGFuZGxlUGFnZU5hdiIsInByZXZlbnREZWZhdWx0IiwiY2xlYXJUaW1lb3V0IiwiYWN0aXZhdGluZyIsIl9hY3RpdmF0ZSIsIl9mb2N1c05leHRUYWIiLCJjdHJsS2V5IiwibWV0YUtleSIsIl9wYW5lbEtleWRvd24iLCJhbHRLZXkiLCJfZmluZE5leHRUYWIiLCJsYXN0VGFiSW5kZXgiLCJjb25zdHJhaW4iLCJfc2V0dXBFdmVudHMiLCJfc2V0dXBIZWlnaHRTdHlsZSIsIl9zYW5pdGl6ZVNlbGVjdG9yIiwicmVmcmVzaCIsImxpcyIsInRhYmxpc3QiLCJjaGlsZHJlbiIsImNvbnRhaW5zIiwiTWF0aCIsIm1heCIsInRhYkluZGV4IiwicGFuZWxzIiwicHJldlRhYnMiLCJwcmV2QW5jaG9ycyIsInByZXZQYW5lbHMiLCJfZ2V0TGlzdCIsImJsdXIiLCJmaW5kIiwicm9sZSIsInBhbmVsSWQiLCJhbmNob3JJZCIsIm9yaWdpbmFsQXJpYUNvbnRyb2xzIiwiX2NyZWF0ZVBhbmVsIiwiaW5zZXJ0QWZ0ZXIiLCJjdXJyZW50SXRlbSIsImNsaWNrIiwia2V5ZG93biIsIm1heEhlaWdodCIsInBhcmVudCIsImhlaWdodCIsIm91dGVySGVpZ2h0Iiwic2libGluZ3MiLCJwb3NpdGlvbiIsImNzcyIsImlubmVySGVpZ2h0IiwiX2V2ZW50SGFuZGxlciIsImNsaWNrZWRJc0FjdGl2ZSIsImNvbGxhcHNpbmciLCJ0b1Nob3ciLCJ0b0hpZGUiLCJldmVudERhdGEiLCJvbGRUYWIiLCJvbGRQYW5lbCIsIm5ld1RhYiIsIm5ld1BhbmVsIiwieGhyIiwiYWJvcnQiLCJfdG9nZ2xlIiwiX3Nob3ciLCJfaGlkZSIsIl9nZXRJbmRleCIsImVzY2FwZVNlbGVjdG9yIiwicHJldiIsIm51bSIsIm1lcmdlIiwianFYSFIiLCJzdGF0dXMiLCJzdG9wIiwiYWpheCIsIl9hamF4U2V0dGluZ3MiLCJzdGF0dXNUZXh0IiwiZG9uZSIsInJlc3BvbnNlIiwiaHRtbCIsImZhaWwiLCJ1cmwiLCJiZWZvcmVTZW5kIiwic2V0dGluZ3MiLCJhamF4U2V0dGluZ3MiLCJ1aUJhY2tDb21wYXQiLCJPRkkiLCJwcm9wUmVnZXgiLCJ0ZXN0SW1nIiwiSW1hZ2UiLCJzdXBwb3J0c09iamVjdEZpdCIsInN1cHBvcnRzT2JqZWN0UG9zaXRpb24iLCJzdXBwb3J0c09GSSIsInN1cHBvcnRzQ3VycmVudFNyYyIsImN1cnJlbnRTcmMiLCJuYXRpdmVHZXRBdHRyaWJ1dGUiLCJnZXRBdHRyaWJ1dGUiLCJuYXRpdmVTZXRBdHRyaWJ1dGUiLCJzZXRBdHRyaWJ1dGUiLCJhdXRvTW9kZUVuYWJsZWQiLCJjcmVhdGVQbGFjZWhvbGRlciIsInciLCJoIiwicG9seWZpbGxDdXJyZW50U3JjIiwiZWwiLCJzcmNzZXQiLCJwaWN0dXJlZmlsbCIsInBmIiwibnMiLCJldmFsZWQiLCJmaWxsSW1nIiwicmVzZWxlY3QiLCJjdXJTcmMiLCJzdXBwb3J0ZWQiLCJzcmMiLCJnZXRTdHlsZSIsImdldENvbXB1dGVkU3R5bGUiLCJmb250RmFtaWx5IiwicGFyc2VkIiwicHJvcHMiLCJleGVjIiwic2V0UGxhY2Vob2xkZXIiLCJpbWciLCJ3aWR0aCIsInBsYWNlaG9sZGVyIiwib25JbWFnZVJlYWR5IiwibmF0dXJhbFdpZHRoIiwiZml4T25lIiwib2ZpIiwic2tpcFRlc3QiLCJuYXR1cmFsSGVpZ2h0Iiwia2VlcFNyY1VzYWJsZSIsImVyciIsImNvbnNvbGUiLCJ3YXJuIiwiYmFja2dyb3VuZEltYWdlIiwiYmFja2dyb3VuZFBvc2l0aW9uIiwiYmFja2dyb3VuZFJlcGVhdCIsImJhY2tncm91bmRPcmlnaW4iLCJiYWNrZ3JvdW5kU2l6ZSIsImRlc2NyaXB0b3JzIiwic2V0IiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJzcyIsImhpamFja0F0dHJpYnV0ZXMiLCJnZXRPZmlJbWFnZU1heWJlIiwiSFRNTEltYWdlRWxlbWVudCIsIlN0cmluZyIsImZpeCIsImltZ3MiLCJvcHRzIiwic3RhcnRBdXRvTW9kZSIsImdldEVsZW1lbnRzQnlUYWdOYW1lIiwicXVlcnlTZWxlY3RvckFsbCIsImFkZEV2ZW50TGlzdGVuZXIiLCJlIiwidGFnTmFtZSIsIndhdGNoTVEiLCJiaW5kIiwibW9kdWxlIiwiZXhwb3J0cyIsImNoZWNrQmVoYXZpb3IiLCJiZWhhdmlvciIsImVsZW1lbnRTY3JvbGxYWSIsIngiLCJ5IiwidGhpcyIsInNjcm9sbExlZnQiLCJzY3JvbGxUb3AiLCJmYWlsZWRFeGVjdXRlIiwicmVhc29uIiwiZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUiLCJiYWNrdXBNZXRob2QiLCJwcm90byIsImZhbGxiYWNrIiwiYmFja3VwIiwiX19pc1BvbHlmaWxsIiwiaXNPYmplY3QiLCJpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkIiwiZG9jdW1lbnRFbGVtZW50IiwibWFya1BvbHlmaWxsIiwibW9kaWZ5UHJvdG90eXBlcyIsImZ1bmMiLCJIVE1MRWxlbWVudCIsIlNWR0VsZW1lbnQiLCJFbGVtZW50IiwiZm9yRWFjaCIsInNjcm9sbGluZ0VsZW1lbnQiLCJlYXNlIiwiayIsImNvcyIsIlBJIiwibm93IiwicGVyZm9ybWFuY2UiLCJEYXRlIiwic3RlcCIsImNvbnRleHQiLCJlbGFwc2VkIiwidGltZVN0YW1wIiwidGFyZ2V0WCIsInRhcmdldFkiLCJ0aW1pbmdGdW5jIiwiY3VycmVudFgiLCJzdGFydFgiLCJjdXJyZW50WSIsInN0YXJ0WSIsInJhZklkIiwicmVxdWVzdEFuaW1hdGlvbkZyYW1lIiwibm9uRmluaXRlIiwiaXNGaW5pdGUiLCJOdW1iZXIiLCJjcmVhdGVTY3JvbGwiLCJzY3JvbGxOYW1lIiwic2Nyb2xsT3B0aW9ucyIsImNvbmZpZyIsIm9iaiIsInNjcm9sbFR5cGUiLCJUeXBlRXJyb3IiLCJsZWZ0IiwidG9wIiwibm9kZSIsImlzQ29ubmVjdGVkIiwiY29tcGFyZURvY3VtZW50UG9zaXRpb24iLCJnZXRQcm90b3R5cGVPZiIsInJlbW92ZUV2ZW50TGlzdGVuZXIiLCJjYW5jZWxTY3JvbGwiLCJjYW5jZWxBbmltYXRpb25GcmFtZSIsInBhc3NpdmUiLCJvbmNlIiwic2Nyb2xsV2l0aE9wdGlvbnMiLCJzY3JvbGwiLCJzY3JvbGxUbyIsInNjcm9sbEJ5IiwiZWxlbWVudFNjcm9sbCIsImVsZW1lbnRTY3JvbGxUbyIsImVsZW1lbnRTY3JvbGxCeSIsIndpbmRvd1Njcm9sbCIsIndpbmRvd1Njcm9sbFRvIiwid2luZG93U2Nyb2xsQnkiLCJub3JtYWxpemVXcml0aW5nTW9kZSIsIndyaXRpbmdNb2RlIiwiY2FsY1BoeXNpY2FsQXhpcyIsImlzTFRSIiwiaFBvcyIsInZQb3MiLCJsYXlvdXQiLCJfYSIsImlzWFJldmVyc2VkIiwiY29tcHV0ZWRTdHlsZSIsImRpcmVjdGlvbiIsIm1hcE5lYXJlc3QiLCJhbGlnbiIsInNjcm9sbGluZ0VkZ2VTdGFydCIsInNjcm9sbGluZ0VkZ2VFbmQiLCJzY3JvbGxpbmdTaXplIiwiZWxlbWVudEVkZ2VTdGFydCIsImVsZW1lbnRFZGdlRW5kIiwiZWxlbWVudFNpemUiLCJjYW5PdmVyZmxvdyIsIm92ZXJmbG93IiwiaXNTY3JvbGxhYmxlIiwiY2xpZW50SGVpZ2h0Iiwic2Nyb2xsSGVpZ2h0IiwiY2xpZW50V2lkdGgiLCJzY3JvbGxXaWR0aCIsIm92ZXJmbG93WSIsIm92ZXJmbG93WCIsInBhcmVudEVsZW1lbnQiLCJwTm9kZSIsInBhcmVudE5vZGUiLCJwRWxlbWVudCIsIm5vZGVUeXBlIiwiaG9zdCIsImZyYW1lRWxlbWVudCIsImdldEZyYW1lRWxlbWVudCIsImNsYW1wIiwibWluIiwiY2FsY0FsaWduRWRnZSIsInN0YXJ0IiwiZW5kIiwiZ2V0RnJhbWVWaWV3cG9ydCIsImZyYW1lIiwiZnJhbWVSZWN0IiwidmlzdWFsVmlld3BvcnQiLCJfZCIsImNsaWVudExlZnQiLCJjbGllbnRUb3AiLCJjb21wdXRlU2Nyb2xsSW50b1ZpZXciLCJhY3Rpb25zIiwib3duZXJXaW5kb3ciLCJibG9jayIsImlubGluZSIsInRvUGh5c2ljYWxBbGlnbm1lbnQiLCJnZXRQcm9wZXJ0eVZhbHVlIiwiYWxpZ25IIiwiYWxpZ25WIiwiX2IiLCJlbGVtZW50UmVjdCIsInJpZ2h0IiwiYm90dG9tIiwic2Nyb2xsUHJvcGVydHkiLCJwcm9wZXJ0eSIsInNjcm9sbE1hcmdpblZhbHVlIiwiZWRnZSIsInBhcnNlSW50IiwiZ2V0RWxlbWVudFNjcm9sbFNuYXBBcmVhIiwiZ2V0Qm91bmRpbmdDbGllbnRSZWN0IiwiZFgiLCJkWSIsImZyYW1lU3R5bGUiLCJmcmFtZVRvcCIsImZyYW1lUmlnaHQiLCJmcmFtZUJvdHRvbSIsImZyYW1lTGVmdCIsImVBbGlnbkgiLCJlQWxpZ25WIiwiZGlmZlgiLCJkaWZmWSIsIm1vdmVYIiwibW92ZVkiLCJzY3JvbGxJbnRvVmlldyIsInNjcm9sbEludG9WaWV3T3B0aW9ucyIsInNjcm9sbFRvT3B0aW9ucyIsImVsZW1lbnRTY3JvbGxJbnRvVmlldyIsImNyZWF0ZVBvbHlmaWxsIiwicGF0Y2giLCJzY3JvbGxNZXRob2QiLCJlbGVtZW50U2Nyb2xsUG9seWZpbGwiLCJlbGVtZW50U2Nyb2xsVG9Qb2x5ZmlsbCIsImVsZW1lbnRTY3JvbGxCeVBvbHlmaWxsIiwibW9kaWZ5V2luZG93Iiwid2luZG93U2Nyb2xsUG9seWZpbGwiLCJ3aW5kb3dTY3JvbGxUb1BvbHlmaWxsIiwid2luZG93U2Nyb2xsQnlQb2x5ZmlsbCIsImVsZW1lbnRTY3JvbGxJbnRvVmlld0Jvb2xlYW4iLCJhbGlnblRvVG9wIiwiZWxlbWVudFNjcm9sbEludG9WaWV3UG9seWZpbGwiLCJvcmlnaW5hbEZ1bmMiLCJTbGljayIsImluc3RhbmNlVWlkIiwiZGF0YVNldHRpbmdzIiwiZGVmYXVsdHMiLCJhY2Nlc3NpYmlsaXR5IiwiYWRhcHRpdmVIZWlnaHQiLCJhcHBlbmRBcnJvd3MiLCJhcHBlbmREb3RzIiwiYXJyb3dzIiwiYXNOYXZGb3IiLCJwcmV2QXJyb3ciLCJuZXh0QXJyb3ciLCJhdXRvcGxheSIsImF1dG9wbGF5U3BlZWQiLCJjZW50ZXJNb2RlIiwiY2VudGVyUGFkZGluZyIsImNzc0Vhc2UiLCJjdXN0b21QYWdpbmciLCJzbGlkZXIiLCJ0ZXh0IiwiZG90cyIsImRvdHNDbGFzcyIsImRyYWdnYWJsZSIsImVkZ2VGcmljdGlvbiIsImZhZGUiLCJmb2N1c09uU2VsZWN0IiwiZm9jdXNPbkNoYW5nZSIsImluZmluaXRlIiwiaW5pdGlhbFNsaWRlIiwibGF6eUxvYWQiLCJtb2JpbGVGaXJzdCIsInBhdXNlT25Ib3ZlciIsInBhdXNlT25Gb2N1cyIsInBhdXNlT25Eb3RzSG92ZXIiLCJyZXNwb25kVG8iLCJyZXNwb25zaXZlIiwicm93cyIsInJ0bCIsInNsaWRlIiwic2xpZGVzUGVyUm93Iiwic2xpZGVzVG9TaG93Iiwic2xpZGVzVG9TY3JvbGwiLCJzcGVlZCIsInN3aXBlIiwic3dpcGVUb1NsaWRlIiwidG91Y2hNb3ZlIiwidG91Y2hUaHJlc2hvbGQiLCJ1c2VDU1MiLCJ1c2VUcmFuc2Zvcm0iLCJ2YXJpYWJsZVdpZHRoIiwidmVydGljYWwiLCJ2ZXJ0aWNhbFN3aXBpbmciLCJ3YWl0Rm9yQW5pbWF0ZSIsInpJbmRleCIsImluaXRpYWxzIiwiYW5pbWF0aW5nIiwiZHJhZ2dpbmciLCJhdXRvUGxheVRpbWVyIiwiY3VycmVudERpcmVjdGlvbiIsImN1cnJlbnRMZWZ0IiwiY3VycmVudFNsaWRlIiwiJGRvdHMiLCJsaXN0V2lkdGgiLCJsaXN0SGVpZ2h0IiwibG9hZEluZGV4IiwiJG5leHRBcnJvdyIsIiRwcmV2QXJyb3ciLCJzY3JvbGxpbmciLCJzbGlkZUNvdW50Iiwic2xpZGVXaWR0aCIsIiRzbGlkZVRyYWNrIiwiJHNsaWRlcyIsInNsaWRpbmciLCJzbGlkZU9mZnNldCIsInN3aXBlTGVmdCIsInN3aXBpbmciLCIkbGlzdCIsInRvdWNoT2JqZWN0IiwidHJhbnNmb3Jtc0VuYWJsZWQiLCJ1bnNsaWNrZWQiLCJhY3RpdmVCcmVha3BvaW50IiwiYW5pbVR5cGUiLCJhbmltUHJvcCIsImJyZWFrcG9pbnRzIiwiYnJlYWtwb2ludFNldHRpbmdzIiwiY3NzVHJhbnNpdGlvbnMiLCJmb2N1c3NlZCIsImludGVycnVwdGVkIiwiaGlkZGVuIiwicGF1c2VkIiwicG9zaXRpb25Qcm9wIiwicm93Q291bnQiLCJzaG91bGRDbGljayIsIiRzbGlkZXIiLCIkc2xpZGVzQ2FjaGUiLCJ0cmFuc2Zvcm1UeXBlIiwidHJhbnNpdGlvblR5cGUiLCJ2aXNpYmlsaXR5Q2hhbmdlIiwid2luZG93V2lkdGgiLCJ3aW5kb3dUaW1lciIsIm9yaWdpbmFsU2V0dGluZ3MiLCJtb3pIaWRkZW4iLCJ3ZWJraXRIaWRkZW4iLCJhdXRvUGxheSIsInByb3h5IiwiYXV0b1BsYXlDbGVhciIsImF1dG9QbGF5SXRlcmF0b3IiLCJjaGFuZ2VTbGlkZSIsImNsaWNrSGFuZGxlciIsInNlbGVjdEhhbmRsZXIiLCJzZXRQb3NpdGlvbiIsInN3aXBlSGFuZGxlciIsImRyYWdIYW5kbGVyIiwia2V5SGFuZGxlciIsImh0bWxFeHByIiwicmVnaXN0ZXJCcmVha3BvaW50cyIsImluaXQiLCJhY3RpdmF0ZUFEQSIsImFkZFNsaWRlIiwic2xpY2tBZGQiLCJtYXJrdXAiLCJhZGRCZWZvcmUiLCJ1bmxvYWQiLCJhcHBlbmRUbyIsImluc2VydEJlZm9yZSIsInByZXBlbmRUbyIsImRldGFjaCIsImFwcGVuZCIsInJlaW5pdCIsImFuaW1hdGVIZWlnaHQiLCJ0YXJnZXRIZWlnaHQiLCJhbmltYXRlIiwiYW5pbWF0ZVNsaWRlIiwidGFyZ2V0TGVmdCIsImFuaW1Qcm9wcyIsImFuaW1TdGFydCIsImNlaWwiLCJhcHBseVRyYW5zaXRpb24iLCJkaXNhYmxlVHJhbnNpdGlvbiIsImdldE5hdlRhcmdldCIsInNsaWNrIiwic2xpZGVIYW5kbGVyIiwidHJhbnNpdGlvbiIsInNldEludGVydmFsIiwiY2xlYXJJbnRlcnZhbCIsInNsaWRlVG8iLCJidWlsZEFycm93cyIsInJlbW92ZUNsYXNzIiwiYnVpbGREb3RzIiwiZG90IiwiZ2V0RG90Q291bnQiLCJmaXJzdCIsImJ1aWxkT3V0Iiwid3JhcEFsbCIsIndyYXAiLCJzZXR1cEluZmluaXRlIiwidXBkYXRlRG90cyIsInNldFNsaWRlQ2xhc3NlcyIsImJ1aWxkUm93cyIsImEiLCJiIiwiYyIsIm5ld1NsaWRlcyIsIm51bU9mU2xpZGVzIiwib3JpZ2luYWxTbGlkZXMiLCJzbGlkZXNQZXJTZWN0aW9uIiwiY3JlYXRlRG9jdW1lbnRGcmFnbWVudCIsImNyZWF0ZUVsZW1lbnQiLCJyb3ciLCJhcHBlbmRDaGlsZCIsImVtcHR5IiwiY2hlY2tSZXNwb25zaXZlIiwiaW5pdGlhbCIsImZvcmNlVXBkYXRlIiwiYnJlYWtwb2ludCIsInRhcmdldEJyZWFrcG9pbnQiLCJyZXNwb25kVG9XaWR0aCIsInRyaWdnZXJCcmVha3BvaW50Iiwic2xpZGVyV2lkdGgiLCJpbm5lcldpZHRoIiwidW5zbGljayIsImRvbnRBbmltYXRlIiwiJHRhcmdldCIsImluZGV4T2Zmc2V0IiwidW5ldmVuT2Zmc2V0IiwibWVzc2FnZSIsImNoZWNrTmF2aWdhYmxlIiwibmF2aWdhYmxlcyIsInByZXZOYXZpZ2FibGUiLCJnZXROYXZpZ2FibGVJbmRleGVzIiwibiIsImNsZWFuVXBFdmVudHMiLCJpbnRlcnJ1cHQiLCJ2aXNpYmlsaXR5IiwiY2xlYW5VcFNsaWRlRXZlbnRzIiwib3JpZW50YXRpb25DaGFuZ2UiLCJyZXNpemUiLCJjbGVhblVwUm93cyIsInN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbiIsInN0b3BQcm9wYWdhdGlvbiIsImZhZGVTbGlkZSIsInNsaWRlSW5kZXgiLCJvcGFjaXR5IiwiZmFkZVNsaWRlT3V0IiwiZmlsdGVyU2xpZGVzIiwic2xpY2tGaWx0ZXIiLCJmb2N1c0hhbmRsZXIiLCIkc2YiLCJnZXRDdXJyZW50Iiwic2xpY2tDdXJyZW50U2xpZGUiLCJicmVha1BvaW50IiwiY291bnRlciIsInBhZ2VyUXR5IiwiZ2V0TGVmdCIsInZlcnRpY2FsSGVpZ2h0IiwidmVydGljYWxPZmZzZXQiLCJ0YXJnZXRTbGlkZSIsImNvZWYiLCJmbG9vciIsIm9mZnNldExlZnQiLCJvdXRlcldpZHRoIiwiZ2V0T3B0aW9uIiwic2xpY2tHZXRPcHRpb24iLCJpbmRleGVzIiwiZ2V0U2xpY2siLCJnZXRTbGlkZUNvdW50Iiwic2xpZGVzVHJhdmVyc2VkIiwic3dpcGVkU2xpZGUiLCJjZW50ZXJPZmZzZXQiLCJhYnMiLCJnb1RvIiwic2xpY2tHb1RvIiwiY3JlYXRpb24iLCJzZXRQcm9wcyIsInN0YXJ0TG9hZCIsImxvYWRTbGlkZXIiLCJpbml0aWFsaXplRXZlbnRzIiwidXBkYXRlQXJyb3dzIiwiaW5pdEFEQSIsIm51bURvdEdyb3VwcyIsInRhYkNvbnRyb2xJbmRleGVzIiwidmFsIiwic2xpZGVDb250cm9sSW5kZXgiLCJpbmRleE9mIiwiYXJpYUJ1dHRvbkNvbnRyb2wiLCJtYXBwZWRTbGlkZUluZGV4IiwiaW5pdEFycm93RXZlbnRzIiwiaW5pdERvdEV2ZW50cyIsImluaXRTbGlkZUV2ZW50cyIsImFjdGlvbiIsImluaXRVSSIsImxvYWRSYW5nZSIsImNsb25lUmFuZ2UiLCJyYW5nZVN0YXJ0IiwicmFuZ2VFbmQiLCJsb2FkSW1hZ2VzIiwiaW1hZ2VzU2NvcGUiLCJpbWFnZSIsImltYWdlU291cmNlIiwiaW1hZ2VTcmNTZXQiLCJpbWFnZVNpemVzIiwiaW1hZ2VUb0xvYWQiLCJvbmxvYWQiLCJvbmVycm9yIiwicHJldlNsaWRlIiwibmV4dFNsaWRlIiwicHJvZ3Jlc3NpdmVMYXp5TG9hZCIsInNsaWNrTmV4dCIsInBhdXNlIiwic2xpY2tQYXVzZSIsInBsYXkiLCJzbGlja1BsYXkiLCJwb3N0U2xpZGUiLCIkY3VycmVudFNsaWRlIiwiZm9jdXMiLCJzbGlja1ByZXYiLCJ0cnlDb3VudCIsIiRpbWdzVG9Mb2FkIiwiaW5pdGlhbGl6aW5nIiwibGFzdFZpc2libGVJbmRleCIsImN1cnJlbnRCcmVha3BvaW50IiwibCIsInJlc3BvbnNpdmVTZXR0aW5ncyIsInNwbGljZSIsIndpbmRvd0RlbGF5IiwicmVtb3ZlU2xpZGUiLCJzbGlja1JlbW92ZSIsInJlbW92ZUJlZm9yZSIsInJlbW92ZUFsbCIsInNldENTUyIsInBvc2l0aW9uUHJvcHMiLCJzZXREaW1lbnNpb25zIiwicGFkZGluZyIsIm9mZnNldCIsInNldEZhZGUiLCJzZXRIZWlnaHQiLCJzZXRPcHRpb24iLCJzbGlja1NldE9wdGlvbiIsIml0ZW0iLCJvcHQiLCJib2R5U3R5bGUiLCJXZWJraXRUcmFuc2l0aW9uIiwiTW96VHJhbnNpdGlvbiIsIm1zVHJhbnNpdGlvbiIsIk9UcmFuc2Zvcm0iLCJwZXJzcGVjdGl2ZVByb3BlcnR5Iiwid2Via2l0UGVyc3BlY3RpdmUiLCJNb3pUcmFuc2Zvcm0iLCJNb3pQZXJzcGVjdGl2ZSIsIndlYmtpdFRyYW5zZm9ybSIsIm1zVHJhbnNmb3JtIiwidHJhbnNmb3JtIiwiYWxsU2xpZGVzIiwicmVtYWluZGVyIiwiZXZlbkNvZWYiLCJpbmZpbml0ZUNvdW50IiwiY2xvbmUiLCJ0b2dnbGUiLCJ0YXJnZXRFbGVtZW50IiwicGFyZW50cyIsInN5bmMiLCJhbmltU2xpZGUiLCJvbGRTbGlkZSIsInNsaWRlTGVmdCIsIm5hdlRhcmdldCIsInN3aXBlRGlyZWN0aW9uIiwieERpc3QiLCJ5RGlzdCIsInIiLCJzd2lwZUFuZ2xlIiwiY3VyWCIsImN1clkiLCJhdGFuMiIsInJvdW5kIiwic3dpcGVFbmQiLCJzd2lwZUxlbmd0aCIsImVkZ2VIaXQiLCJtaW5Td2lwZSIsImZpbmdlckNvdW50IiwidG91Y2hlcyIsInN3aXBlU3RhcnQiLCJzd2lwZU1vdmUiLCJlZGdlV2FzSGl0IiwiY3VyTGVmdCIsInBvc2l0aW9uT2Zmc2V0IiwidmVydGljYWxTd2lwZUxlbmd0aCIsInBhZ2VYIiwiY2xpZW50WCIsInBhZ2VZIiwiY2xpZW50WSIsInNxcnQiLCJwb3ciLCJ1bmZpbHRlclNsaWRlcyIsInNsaWNrVW5maWx0ZXIiLCJmcm9tQnJlYWtwb2ludCIsInJldCIsInJlYWR5Iiwib2JqZWN0Rml0SW1hZ2VzIiwiQ29va2llcyIsInF1ZXJ5U2VsZWN0b3IiLCJsb2ciLCJjaGFuZ2UiLCJicmFuZHMiLCJ0eXBlcyIsInllYXJzIiwiYWpheF9vYmpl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RUFBRSxvQkFEQztBQUVUaUgsVUFBTSxFQUFFQSxNQUZDO0FBR1RDLFNBQUssRUFBRUEsS0FIRTtBQUlUQyxTQUpTO0FBS1RBO0FBTFMsR0FBWDtBQU9BMTdCLCtDQUFDLENBQUNxVSxJQUFGLENBQU87QUFDTE8sT0FBRyxFQUFFK21CLFdBQVcsQ0FBQ0MsUUFEWjtBQUVMeDNCLFFBQUksRUFBRUEsSUFGRDtBQUdMOEgsUUFBSSxFQUFFLE1BSEQ7QUFJTDR2QixXQUFPLEVBQUUsVUFBVTEzQixJQUFWLEVBQWdCO0FBQ3ZCLFVBQUlBLElBQUosRUFBVTtBQUNSdUQsY0FBTSxDQUFDeUcsUUFBUCxDQUFnQkYsSUFBaEIsR0FBdUI5SixJQUF2QjtBQUNEOztBQUNELFVBQUlBLElBQUksQ0FBQzZ2QixPQUFMLENBQWEsVUFBYixLQUE0QixDQUFoQyxFQUFtQztBQUNqQ3RzQixjQUFNLENBQUN5RyxRQUFQLENBQWdCRixJQUFoQixHQUF1QjlKLElBQXZCO0FBQ0QsT0FGRCxNQUVPO0FBQ0w2M0IsYUFBSyxDQUFDNzNCLElBQUQsQ0FBTDtBQUNEO0FBQ0Y7QUFiSSxHQUFQO0FBZUQsQ0E1QkQsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUN0TEEsd0IiLCJmaWxlIjoiYXBwLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgS2V5Y29kZSAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogS2V5Y29kZVxuLy8+Pmdyb3VwOiBDb3JlXG4vLz4+ZGVzY3JpcHRpb246IFByb3ZpZGUga2V5Y29kZXMgYXMga2V5bmFtZXNcbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS9qUXVlcnkudWkua2V5Q29kZS9cblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG5yZXR1cm4gJC51aS5rZXlDb2RlID0ge1xuXHRCQUNLU1BBQ0U6IDgsXG5cdENPTU1BOiAxODgsXG5cdERFTEVURTogNDYsXG5cdERPV046IDQwLFxuXHRFTkQ6IDM1LFxuXHRFTlRFUjogMTMsXG5cdEVTQ0FQRTogMjcsXG5cdEhPTUU6IDM2LFxuXHRMRUZUOiAzNyxcblx0UEFHRV9ET1dOOiAzNCxcblx0UEFHRV9VUDogMzMsXG5cdFBFUklPRDogMTkwLFxuXHRSSUdIVDogMzksXG5cdFNQQUNFOiAzMixcblx0VEFCOiA5LFxuXHRVUDogMzhcbn07XG5cbn0gKTtcbiIsIiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxucmV0dXJuICQudWkuc2FmZUFjdGl2ZUVsZW1lbnQgPSBmdW5jdGlvbiggZG9jdW1lbnQgKSB7XG5cdHZhciBhY3RpdmVFbGVtZW50O1xuXG5cdC8vIFN1cHBvcnQ6IElFIDkgb25seVxuXHQvLyBJRTkgdGhyb3dzIGFuIFwiVW5zcGVjaWZpZWQgZXJyb3JcIiBhY2Nlc3NpbmcgZG9jdW1lbnQuYWN0aXZlRWxlbWVudCBmcm9tIGFuIDxpZnJhbWU+XG5cdHRyeSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ7XG5cdH0gY2F0Y2ggKCBlcnJvciApIHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYm9keTtcblx0fVxuXG5cdC8vIFN1cHBvcnQ6IElFIDkgLSAxMSBvbmx5XG5cdC8vIElFIG1heSByZXR1cm4gbnVsbCBpbnN0ZWFkIG9mIGFuIGVsZW1lbnRcblx0Ly8gSW50ZXJlc3RpbmdseSwgdGhpcyBvbmx5IHNlZW1zIHRvIG9jY3VyIHdoZW4gTk9UIGluIGFuIGlmcmFtZVxuXHRpZiAoICFhY3RpdmVFbGVtZW50ICkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5ib2R5O1xuXHR9XG5cblx0Ly8gU3VwcG9ydDogSUUgMTEgb25seVxuXHQvLyBJRTExIHJldHVybnMgYSBzZWVtaW5nbHkgZW1wdHkgb2JqZWN0IGluIHNvbWUgY2FzZXMgd2hlbiBhY2Nlc3Npbmdcblx0Ly8gZG9jdW1lbnQuYWN0aXZlRWxlbWVudCBmcm9tIGFuIDxpZnJhbWU+XG5cdGlmICggIWFjdGl2ZUVsZW1lbnQubm9kZU5hbWUgKSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmJvZHk7XG5cdH1cblxuXHRyZXR1cm4gYWN0aXZlRWxlbWVudDtcbn07XG5cbn0gKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIFVuaXF1ZSBJRCAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogdW5pcXVlSWRcbi8vPj5ncm91cDogQ29yZVxuLy8+PmRlc2NyaXB0aW9uOiBGdW5jdGlvbnMgdG8gZ2VuZXJhdGUgYW5kIHJlbW92ZSB1bmlxdWVJZCdzXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20vdW5pcXVlSWQvXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxucmV0dXJuICQuZm4uZXh0ZW5kKCB7XG5cdHVuaXF1ZUlkOiAoIGZ1bmN0aW9uKCkge1xuXHRcdHZhciB1dWlkID0gMDtcblxuXHRcdHJldHVybiBmdW5jdGlvbigpIHtcblx0XHRcdHJldHVybiB0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRpZiAoICF0aGlzLmlkICkge1xuXHRcdFx0XHRcdHRoaXMuaWQgPSBcInVpLWlkLVwiICsgKCArK3V1aWQgKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdH07XG5cdH0gKSgpLFxuXG5cdHJlbW92ZVVuaXF1ZUlkOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdGlmICggL151aS1pZC1cXGQrJC8udGVzdCggdGhpcy5pZCApICkge1xuXHRcdFx0XHQkKCB0aGlzICkucmVtb3ZlQXR0ciggXCJpZFwiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9XG59ICk7XG5cbn0gKTtcbiIsIiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxuJC51aSA9ICQudWkgfHwge307XG5cbnJldHVybiAkLnVpLnZlcnNpb24gPSBcIjEuMTMuMFwiO1xuXG59ICk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBXaWRnZXQgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IFdpZGdldFxuLy8+Pmdyb3VwOiBDb3JlXG4vLz4+ZGVzY3JpcHRpb246IFByb3ZpZGVzIGEgZmFjdG9yeSBmb3IgY3JlYXRpbmcgc3RhdGVmdWwgd2lkZ2V0cyB3aXRoIGEgY29tbW9uIEFQSS5cbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS9qUXVlcnkud2lkZ2V0L1xuLy8+PmRlbW9zOiBodHRwOi8vanF1ZXJ5dWkuY29tL3dpZGdldC9cblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG52YXIgd2lkZ2V0VXVpZCA9IDA7XG52YXIgd2lkZ2V0SGFzT3duUHJvcGVydHkgPSBBcnJheS5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgd2lkZ2V0U2xpY2UgPSBBcnJheS5wcm90b3R5cGUuc2xpY2U7XG5cbiQuY2xlYW5EYXRhID0gKCBmdW5jdGlvbiggb3JpZyApIHtcblx0cmV0dXJuIGZ1bmN0aW9uKCBlbGVtcyApIHtcblx0XHR2YXIgZXZlbnRzLCBlbGVtLCBpO1xuXHRcdGZvciAoIGkgPSAwOyAoIGVsZW0gPSBlbGVtc1sgaSBdICkgIT0gbnVsbDsgaSsrICkge1xuXG5cdFx0XHQvLyBPbmx5IHRyaWdnZXIgcmVtb3ZlIHdoZW4gbmVjZXNzYXJ5IHRvIHNhdmUgdGltZVxuXHRcdFx0ZXZlbnRzID0gJC5fZGF0YSggZWxlbSwgXCJldmVudHNcIiApO1xuXHRcdFx0aWYgKCBldmVudHMgJiYgZXZlbnRzLnJlbW92ZSApIHtcblx0XHRcdFx0JCggZWxlbSApLnRyaWdnZXJIYW5kbGVyKCBcInJlbW92ZVwiICk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdG9yaWcoIGVsZW1zICk7XG5cdH07XG59ICkoICQuY2xlYW5EYXRhICk7XG5cbiQud2lkZ2V0ID0gZnVuY3Rpb24oIG5hbWUsIGJhc2UsIHByb3RvdHlwZSApIHtcblx0dmFyIGV4aXN0aW5nQ29uc3RydWN0b3IsIGNvbnN0cnVjdG9yLCBiYXNlUHJvdG90eXBlO1xuXG5cdC8vIFByb3hpZWRQcm90b3R5cGUgYWxsb3dzIHRoZSBwcm92aWRlZCBwcm90b3R5cGUgdG8gcmVtYWluIHVubW9kaWZpZWRcblx0Ly8gc28gdGhhdCBpdCBjYW4gYmUgdXNlZCBhcyBhIG1peGluIGZvciBtdWx0aXBsZSB3aWRnZXRzICgjODg3Nilcblx0dmFyIHByb3hpZWRQcm90b3R5cGUgPSB7fTtcblxuXHR2YXIgbmFtZXNwYWNlID0gbmFtZS5zcGxpdCggXCIuXCIgKVsgMCBdO1xuXHRuYW1lID0gbmFtZS5zcGxpdCggXCIuXCIgKVsgMSBdO1xuXHR2YXIgZnVsbE5hbWUgPSBuYW1lc3BhY2UgKyBcIi1cIiArIG5hbWU7XG5cblx0aWYgKCAhcHJvdG90eXBlICkge1xuXHRcdHByb3RvdHlwZSA9IGJhc2U7XG5cdFx0YmFzZSA9ICQuV2lkZ2V0O1xuXHR9XG5cblx0aWYgKCBBcnJheS5pc0FycmF5KCBwcm90b3R5cGUgKSApIHtcblx0XHRwcm90b3R5cGUgPSAkLmV4dGVuZC5hcHBseSggbnVsbCwgWyB7fSBdLmNvbmNhdCggcHJvdG90eXBlICkgKTtcblx0fVxuXG5cdC8vIENyZWF0ZSBzZWxlY3RvciBmb3IgcGx1Z2luXG5cdCQuZXhwci5wc2V1ZG9zWyBmdWxsTmFtZS50b0xvd2VyQ2FzZSgpIF0gPSBmdW5jdGlvbiggZWxlbSApIHtcblx0XHRyZXR1cm4gISEkLmRhdGEoIGVsZW0sIGZ1bGxOYW1lICk7XG5cdH07XG5cblx0JFsgbmFtZXNwYWNlIF0gPSAkWyBuYW1lc3BhY2UgXSB8fCB7fTtcblx0ZXhpc3RpbmdDb25zdHJ1Y3RvciA9ICRbIG5hbWVzcGFjZSBdWyBuYW1lIF07XG5cdGNvbnN0cnVjdG9yID0gJFsgbmFtZXNwYWNlIF1bIG5hbWUgXSA9IGZ1bmN0aW9uKCBvcHRpb25zLCBlbGVtZW50ICkge1xuXG5cdFx0Ly8gQWxsb3cgaW5zdGFudGlhdGlvbiB3aXRob3V0IFwibmV3XCIga2V5d29yZFxuXHRcdGlmICggIXRoaXMuX2NyZWF0ZVdpZGdldCApIHtcblx0XHRcdHJldHVybiBuZXcgY29uc3RydWN0b3IoIG9wdGlvbnMsIGVsZW1lbnQgKTtcblx0XHR9XG5cblx0XHQvLyBBbGxvdyBpbnN0YW50aWF0aW9uIHdpdGhvdXQgaW5pdGlhbGl6aW5nIGZvciBzaW1wbGUgaW5oZXJpdGFuY2Vcblx0XHQvLyBtdXN0IHVzZSBcIm5ld1wiIGtleXdvcmQgKHRoZSBjb2RlIGFib3ZlIGFsd2F5cyBwYXNzZXMgYXJncylcblx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLl9jcmVhdGVXaWRnZXQoIG9wdGlvbnMsIGVsZW1lbnQgKTtcblx0XHR9XG5cdH07XG5cblx0Ly8gRXh0ZW5kIHdpdGggdGhlIGV4aXN0aW5nIGNvbnN0cnVjdG9yIHRvIGNhcnJ5IG92ZXIgYW55IHN0YXRpYyBwcm9wZXJ0aWVzXG5cdCQuZXh0ZW5kKCBjb25zdHJ1Y3RvciwgZXhpc3RpbmdDb25zdHJ1Y3Rvciwge1xuXHRcdHZlcnNpb246IHByb3RvdHlwZS52ZXJzaW9uLFxuXG5cdFx0Ly8gQ29weSB0aGUgb2JqZWN0IHVzZWQgdG8gY3JlYXRlIHRoZSBwcm90b3R5cGUgaW4gY2FzZSB3ZSBuZWVkIHRvXG5cdFx0Ly8gcmVkZWZpbmUgdGhlIHdpZGdldCBsYXRlclxuXHRcdF9wcm90bzogJC5leHRlbmQoIHt9LCBwcm90b3R5cGUgKSxcblxuXHRcdC8vIFRyYWNrIHdpZGdldHMgdGhhdCBpbmhlcml0IGZyb20gdGhpcyB3aWRnZXQgaW4gY2FzZSB0aGlzIHdpZGdldCBpc1xuXHRcdC8vIHJlZGVmaW5lZCBhZnRlciBhIHdpZGdldCBpbmhlcml0cyBmcm9tIGl0XG5cdFx0X2NoaWxkQ29uc3RydWN0b3JzOiBbXVxuXHR9ICk7XG5cblx0YmFzZVByb3RvdHlwZSA9IG5ldyBiYXNlKCk7XG5cblx0Ly8gV2UgbmVlZCB0byBtYWtlIHRoZSBvcHRpb25zIGhhc2ggYSBwcm9wZXJ0eSBkaXJlY3RseSBvbiB0aGUgbmV3IGluc3RhbmNlXG5cdC8vIG90aGVyd2lzZSB3ZSdsbCBtb2RpZnkgdGhlIG9wdGlvbnMgaGFzaCBvbiB0aGUgcHJvdG90eXBlIHRoYXQgd2UncmVcblx0Ly8gaW5oZXJpdGluZyBmcm9tXG5cdGJhc2VQcm90b3R5cGUub3B0aW9ucyA9ICQud2lkZ2V0LmV4dGVuZCgge30sIGJhc2VQcm90b3R5cGUub3B0aW9ucyApO1xuXHQkLmVhY2goIHByb3RvdHlwZSwgZnVuY3Rpb24oIHByb3AsIHZhbHVlICkge1xuXHRcdGlmICggdHlwZW9mIHZhbHVlICE9PSBcImZ1bmN0aW9uXCIgKSB7XG5cdFx0XHRwcm94aWVkUHJvdG90eXBlWyBwcm9wIF0gPSB2YWx1ZTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0cHJveGllZFByb3RvdHlwZVsgcHJvcCBdID0gKCBmdW5jdGlvbigpIHtcblx0XHRcdGZ1bmN0aW9uIF9zdXBlcigpIHtcblx0XHRcdFx0cmV0dXJuIGJhc2UucHJvdG90eXBlWyBwcm9wIF0uYXBwbHkoIHRoaXMsIGFyZ3VtZW50cyApO1xuXHRcdFx0fVxuXG5cdFx0XHRmdW5jdGlvbiBfc3VwZXJBcHBseSggYXJncyApIHtcblx0XHRcdFx0cmV0dXJuIGJhc2UucHJvdG90eXBlWyBwcm9wIF0uYXBwbHkoIHRoaXMsIGFyZ3MgKTtcblx0XHRcdH1cblxuXHRcdFx0cmV0dXJuIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR2YXIgX19zdXBlciA9IHRoaXMuX3N1cGVyO1xuXHRcdFx0XHR2YXIgX19zdXBlckFwcGx5ID0gdGhpcy5fc3VwZXJBcHBseTtcblx0XHRcdFx0dmFyIHJldHVyblZhbHVlO1xuXG5cdFx0XHRcdHRoaXMuX3N1cGVyID0gX3N1cGVyO1xuXHRcdFx0XHR0aGlzLl9zdXBlckFwcGx5ID0gX3N1cGVyQXBwbHk7XG5cblx0XHRcdFx0cmV0dXJuVmFsdWUgPSB2YWx1ZS5hcHBseSggdGhpcywgYXJndW1lbnRzICk7XG5cblx0XHRcdFx0dGhpcy5fc3VwZXIgPSBfX3N1cGVyO1xuXHRcdFx0XHR0aGlzLl9zdXBlckFwcGx5ID0gX19zdXBlckFwcGx5O1xuXG5cdFx0XHRcdHJldHVybiByZXR1cm5WYWx1ZTtcblx0XHRcdH07XG5cdFx0fSApKCk7XG5cdH0gKTtcblx0Y29uc3RydWN0b3IucHJvdG90eXBlID0gJC53aWRnZXQuZXh0ZW5kKCBiYXNlUHJvdG90eXBlLCB7XG5cblx0XHQvLyBUT0RPOiByZW1vdmUgc3VwcG9ydCBmb3Igd2lkZ2V0RXZlbnRQcmVmaXhcblx0XHQvLyBhbHdheXMgdXNlIHRoZSBuYW1lICsgYSBjb2xvbiBhcyB0aGUgcHJlZml4LCBlLmcuLCBkcmFnZ2FibGU6c3RhcnRcblx0XHQvLyBkb24ndCBwcmVmaXggZm9yIHdpZGdldHMgdGhhdCBhcmVuJ3QgRE9NLWJhc2VkXG5cdFx0d2lkZ2V0RXZlbnRQcmVmaXg6IGV4aXN0aW5nQ29uc3RydWN0b3IgPyAoIGJhc2VQcm90b3R5cGUud2lkZ2V0RXZlbnRQcmVmaXggfHwgbmFtZSApIDogbmFtZVxuXHR9LCBwcm94aWVkUHJvdG90eXBlLCB7XG5cdFx0Y29uc3RydWN0b3I6IGNvbnN0cnVjdG9yLFxuXHRcdG5hbWVzcGFjZTogbmFtZXNwYWNlLFxuXHRcdHdpZGdldE5hbWU6IG5hbWUsXG5cdFx0d2lkZ2V0RnVsbE5hbWU6IGZ1bGxOYW1lXG5cdH0gKTtcblxuXHQvLyBJZiB0aGlzIHdpZGdldCBpcyBiZWluZyByZWRlZmluZWQgdGhlbiB3ZSBuZWVkIHRvIGZpbmQgYWxsIHdpZGdldHMgdGhhdFxuXHQvLyBhcmUgaW5oZXJpdGluZyBmcm9tIGl0IGFuZCByZWRlZmluZSBhbGwgb2YgdGhlbSBzbyB0aGF0IHRoZXkgaW5oZXJpdCBmcm9tXG5cdC8vIHRoZSBuZXcgdmVyc2lvbiBvZiB0aGlzIHdpZGdldC4gV2UncmUgZXNzZW50aWFsbHkgdHJ5aW5nIHRvIHJlcGxhY2Ugb25lXG5cdC8vIGxldmVsIGluIHRoZSBwcm90b3R5cGUgY2hhaW4uXG5cdGlmICggZXhpc3RpbmdDb25zdHJ1Y3RvciApIHtcblx0XHQkLmVhY2goIGV4aXN0aW5nQ29uc3RydWN0b3IuX2NoaWxkQ29uc3RydWN0b3JzLCBmdW5jdGlvbiggaSwgY2hpbGQgKSB7XG5cdFx0XHR2YXIgY2hpbGRQcm90b3R5cGUgPSBjaGlsZC5wcm90b3R5cGU7XG5cblx0XHRcdC8vIFJlZGVmaW5lIHRoZSBjaGlsZCB3aWRnZXQgdXNpbmcgdGhlIHNhbWUgcHJvdG90eXBlIHRoYXQgd2FzXG5cdFx0XHQvLyBvcmlnaW5hbGx5IHVzZWQsIGJ1dCBpbmhlcml0IGZyb20gdGhlIG5ldyB2ZXJzaW9uIG9mIHRoZSBiYXNlXG5cdFx0XHQkLndpZGdldCggY2hpbGRQcm90b3R5cGUubmFtZXNwYWNlICsgXCIuXCIgKyBjaGlsZFByb3RvdHlwZS53aWRnZXROYW1lLCBjb25zdHJ1Y3Rvcixcblx0XHRcdFx0Y2hpbGQuX3Byb3RvICk7XG5cdFx0fSApO1xuXG5cdFx0Ly8gUmVtb3ZlIHRoZSBsaXN0IG9mIGV4aXN0aW5nIGNoaWxkIGNvbnN0cnVjdG9ycyBmcm9tIHRoZSBvbGQgY29uc3RydWN0b3Jcblx0XHQvLyBzbyB0aGUgb2xkIGNoaWxkIGNvbnN0cnVjdG9ycyBjYW4gYmUgZ2FyYmFnZSBjb2xsZWN0ZWRcblx0XHRkZWxldGUgZXhpc3RpbmdDb25zdHJ1Y3Rvci5fY2hpbGRDb25zdHJ1Y3RvcnM7XG5cdH0gZWxzZSB7XG5cdFx0YmFzZS5fY2hpbGRDb25zdHJ1Y3RvcnMucHVzaCggY29uc3RydWN0b3IgKTtcblx0fVxuXG5cdCQud2lkZ2V0LmJyaWRnZSggbmFtZSwgY29uc3RydWN0b3IgKTtcblxuXHRyZXR1cm4gY29uc3RydWN0b3I7XG59O1xuXG4kLndpZGdldC5leHRlbmQgPSBmdW5jdGlvbiggdGFyZ2V0ICkge1xuXHR2YXIgaW5wdXQgPSB3aWRnZXRTbGljZS5jYWxsKCBhcmd1bWVudHMsIDEgKTtcblx0dmFyIGlucHV0SW5kZXggPSAwO1xuXHR2YXIgaW5wdXRMZW5ndGggPSBpbnB1dC5sZW5ndGg7XG5cdHZhciBrZXk7XG5cdHZhciB2YWx1ZTtcblxuXHRmb3IgKCA7IGlucHV0SW5kZXggPCBpbnB1dExlbmd0aDsgaW5wdXRJbmRleCsrICkge1xuXHRcdGZvciAoIGtleSBpbiBpbnB1dFsgaW5wdXRJbmRleCBdICkge1xuXHRcdFx0dmFsdWUgPSBpbnB1dFsgaW5wdXRJbmRleCBdWyBrZXkgXTtcblx0XHRcdGlmICggd2lkZ2V0SGFzT3duUHJvcGVydHkuY2FsbCggaW5wdXRbIGlucHV0SW5kZXggXSwga2V5ICkgJiYgdmFsdWUgIT09IHVuZGVmaW5lZCApIHtcblxuXHRcdFx0XHQvLyBDbG9uZSBvYmplY3RzXG5cdFx0XHRcdGlmICggJC5pc1BsYWluT2JqZWN0KCB2YWx1ZSApICkge1xuXHRcdFx0XHRcdHRhcmdldFsga2V5IF0gPSAkLmlzUGxhaW5PYmplY3QoIHRhcmdldFsga2V5IF0gKSA/XG5cdFx0XHRcdFx0XHQkLndpZGdldC5leHRlbmQoIHt9LCB0YXJnZXRbIGtleSBdLCB2YWx1ZSApIDpcblxuXHRcdFx0XHRcdFx0Ly8gRG9uJ3QgZXh0ZW5kIHN0cmluZ3MsIGFycmF5cywgZXRjLiB3aXRoIG9iamVjdHNcblx0XHRcdFx0XHRcdCQud2lkZ2V0LmV4dGVuZCgge30sIHZhbHVlICk7XG5cblx0XHRcdFx0Ly8gQ29weSBldmVyeXRoaW5nIGVsc2UgYnkgcmVmZXJlbmNlXG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0dGFyZ2V0WyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiB0YXJnZXQ7XG59O1xuXG4kLndpZGdldC5icmlkZ2UgPSBmdW5jdGlvbiggbmFtZSwgb2JqZWN0ICkge1xuXHR2YXIgZnVsbE5hbWUgPSBvYmplY3QucHJvdG90eXBlLndpZGdldEZ1bGxOYW1lIHx8IG5hbWU7XG5cdCQuZm5bIG5hbWUgXSA9IGZ1bmN0aW9uKCBvcHRpb25zICkge1xuXHRcdHZhciBpc01ldGhvZENhbGwgPSB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJzdHJpbmdcIjtcblx0XHR2YXIgYXJncyA9IHdpZGdldFNsaWNlLmNhbGwoIGFyZ3VtZW50cywgMSApO1xuXHRcdHZhciByZXR1cm5WYWx1ZSA9IHRoaXM7XG5cblx0XHRpZiAoIGlzTWV0aG9kQ2FsbCApIHtcblxuXHRcdFx0Ly8gSWYgdGhpcyBpcyBhbiBlbXB0eSBjb2xsZWN0aW9uLCB3ZSBuZWVkIHRvIGhhdmUgdGhlIGluc3RhbmNlIG1ldGhvZFxuXHRcdFx0Ly8gcmV0dXJuIHVuZGVmaW5lZCBpbnN0ZWFkIG9mIHRoZSBqUXVlcnkgaW5zdGFuY2Vcblx0XHRcdGlmICggIXRoaXMubGVuZ3RoICYmIG9wdGlvbnMgPT09IFwiaW5zdGFuY2VcIiApIHtcblx0XHRcdFx0cmV0dXJuVmFsdWUgPSB1bmRlZmluZWQ7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRcdHZhciBtZXRob2RWYWx1ZTtcblx0XHRcdFx0XHR2YXIgaW5zdGFuY2UgPSAkLmRhdGEoIHRoaXMsIGZ1bGxOYW1lICk7XG5cblx0XHRcdFx0XHRpZiAoIG9wdGlvbnMgPT09IFwiaW5zdGFuY2VcIiApIHtcblx0XHRcdFx0XHRcdHJldHVyblZhbHVlID0gaW5zdGFuY2U7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0aWYgKCAhaW5zdGFuY2UgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJC5lcnJvciggXCJjYW5ub3QgY2FsbCBtZXRob2RzIG9uIFwiICsgbmFtZSArXG5cdFx0XHRcdFx0XHRcdFwiIHByaW9yIHRvIGluaXRpYWxpemF0aW9uOyBcIiArXG5cdFx0XHRcdFx0XHRcdFwiYXR0ZW1wdGVkIHRvIGNhbGwgbWV0aG9kICdcIiArIG9wdGlvbnMgKyBcIidcIiApO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdGlmICggdHlwZW9mIGluc3RhbmNlWyBvcHRpb25zIF0gIT09IFwiZnVuY3Rpb25cIiB8fFxuXHRcdFx0XHRcdFx0b3B0aW9ucy5jaGFyQXQoIDAgKSA9PT0gXCJfXCIgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJC5lcnJvciggXCJubyBzdWNoIG1ldGhvZCAnXCIgKyBvcHRpb25zICsgXCInIGZvciBcIiArIG5hbWUgK1xuXHRcdFx0XHRcdFx0XHRcIiB3aWRnZXQgaW5zdGFuY2VcIiApO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdG1ldGhvZFZhbHVlID0gaW5zdGFuY2VbIG9wdGlvbnMgXS5hcHBseSggaW5zdGFuY2UsIGFyZ3MgKTtcblxuXHRcdFx0XHRcdGlmICggbWV0aG9kVmFsdWUgIT09IGluc3RhbmNlICYmIG1ldGhvZFZhbHVlICE9PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm5WYWx1ZSA9IG1ldGhvZFZhbHVlICYmIG1ldGhvZFZhbHVlLmpxdWVyeSA/XG5cdFx0XHRcdFx0XHRcdHJldHVyblZhbHVlLnB1c2hTdGFjayggbWV0aG9kVmFsdWUuZ2V0KCkgKSA6XG5cdFx0XHRcdFx0XHRcdG1ldGhvZFZhbHVlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXHRcdH0gZWxzZSB7XG5cblx0XHRcdC8vIEFsbG93IG11bHRpcGxlIGhhc2hlcyB0byBiZSBwYXNzZWQgb24gaW5pdFxuXHRcdFx0aWYgKCBhcmdzLmxlbmd0aCApIHtcblx0XHRcdFx0b3B0aW9ucyA9ICQud2lkZ2V0LmV4dGVuZC5hcHBseSggbnVsbCwgWyBvcHRpb25zIF0uY29uY2F0KCBhcmdzICkgKTtcblx0XHRcdH1cblxuXHRcdFx0dGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dmFyIGluc3RhbmNlID0gJC5kYXRhKCB0aGlzLCBmdWxsTmFtZSApO1xuXHRcdFx0XHRpZiAoIGluc3RhbmNlICkge1xuXHRcdFx0XHRcdGluc3RhbmNlLm9wdGlvbiggb3B0aW9ucyB8fCB7fSApO1xuXHRcdFx0XHRcdGlmICggaW5zdGFuY2UuX2luaXQgKSB7XG5cdFx0XHRcdFx0XHRpbnN0YW5jZS5faW5pdCgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHQkLmRhdGEoIHRoaXMsIGZ1bGxOYW1lLCBuZXcgb2JqZWN0KCBvcHRpb25zLCB0aGlzICkgKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdH1cblxuXHRcdHJldHVybiByZXR1cm5WYWx1ZTtcblx0fTtcbn07XG5cbiQuV2lkZ2V0ID0gZnVuY3Rpb24oIC8qIG9wdGlvbnMsIGVsZW1lbnQgKi8gKSB7fTtcbiQuV2lkZ2V0Ll9jaGlsZENvbnN0cnVjdG9ycyA9IFtdO1xuXG4kLldpZGdldC5wcm90b3R5cGUgPSB7XG5cdHdpZGdldE5hbWU6IFwid2lkZ2V0XCIsXG5cdHdpZGdldEV2ZW50UHJlZml4OiBcIlwiLFxuXHRkZWZhdWx0RWxlbWVudDogXCI8ZGl2PlwiLFxuXG5cdG9wdGlvbnM6IHtcblx0XHRjbGFzc2VzOiB7fSxcblx0XHRkaXNhYmxlZDogZmFsc2UsXG5cblx0XHQvLyBDYWxsYmFja3Ncblx0XHRjcmVhdGU6IG51bGxcblx0fSxcblxuXHRfY3JlYXRlV2lkZ2V0OiBmdW5jdGlvbiggb3B0aW9ucywgZWxlbWVudCApIHtcblx0XHRlbGVtZW50ID0gJCggZWxlbWVudCB8fCB0aGlzLmRlZmF1bHRFbGVtZW50IHx8IHRoaXMgKVsgMCBdO1xuXHRcdHRoaXMuZWxlbWVudCA9ICQoIGVsZW1lbnQgKTtcblx0XHR0aGlzLnV1aWQgPSB3aWRnZXRVdWlkKys7XG5cdFx0dGhpcy5ldmVudE5hbWVzcGFjZSA9IFwiLlwiICsgdGhpcy53aWRnZXROYW1lICsgdGhpcy51dWlkO1xuXG5cdFx0dGhpcy5iaW5kaW5ncyA9ICQoKTtcblx0XHR0aGlzLmhvdmVyYWJsZSA9ICQoKTtcblx0XHR0aGlzLmZvY3VzYWJsZSA9ICQoKTtcblx0XHR0aGlzLmNsYXNzZXNFbGVtZW50TG9va3VwID0ge307XG5cblx0XHRpZiAoIGVsZW1lbnQgIT09IHRoaXMgKSB7XG5cdFx0XHQkLmRhdGEoIGVsZW1lbnQsIHRoaXMud2lkZ2V0RnVsbE5hbWUsIHRoaXMgKTtcblx0XHRcdHRoaXMuX29uKCB0cnVlLCB0aGlzLmVsZW1lbnQsIHtcblx0XHRcdFx0cmVtb3ZlOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdFx0aWYgKCBldmVudC50YXJnZXQgPT09IGVsZW1lbnQgKSB7XG5cdFx0XHRcdFx0XHR0aGlzLmRlc3Ryb3koKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHRcdHRoaXMuZG9jdW1lbnQgPSAkKCBlbGVtZW50LnN0eWxlID9cblxuXHRcdFx0XHQvLyBFbGVtZW50IHdpdGhpbiB0aGUgZG9jdW1lbnRcblx0XHRcdFx0ZWxlbWVudC5vd25lckRvY3VtZW50IDpcblxuXHRcdFx0XHQvLyBFbGVtZW50IGlzIHdpbmRvdyBvciBkb2N1bWVudFxuXHRcdFx0XHRlbGVtZW50LmRvY3VtZW50IHx8IGVsZW1lbnQgKTtcblx0XHRcdHRoaXMud2luZG93ID0gJCggdGhpcy5kb2N1bWVudFsgMCBdLmRlZmF1bHRWaWV3IHx8IHRoaXMuZG9jdW1lbnRbIDAgXS5wYXJlbnRXaW5kb3cgKTtcblx0XHR9XG5cblx0XHR0aGlzLm9wdGlvbnMgPSAkLndpZGdldC5leHRlbmQoIHt9LFxuXHRcdFx0dGhpcy5vcHRpb25zLFxuXHRcdFx0dGhpcy5fZ2V0Q3JlYXRlT3B0aW9ucygpLFxuXHRcdFx0b3B0aW9ucyApO1xuXG5cdFx0dGhpcy5fY3JlYXRlKCk7XG5cblx0XHRpZiAoIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKTtcblx0XHR9XG5cblx0XHR0aGlzLl90cmlnZ2VyKCBcImNyZWF0ZVwiLCBudWxsLCB0aGlzLl9nZXRDcmVhdGVFdmVudERhdGEoKSApO1xuXHRcdHRoaXMuX2luaXQoKTtcblx0fSxcblxuXHRfZ2V0Q3JlYXRlT3B0aW9uczogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHt9O1xuXHR9LFxuXG5cdF9nZXRDcmVhdGVFdmVudERhdGE6ICQubm9vcCxcblxuXHRfY3JlYXRlOiAkLm5vb3AsXG5cblx0X2luaXQ6ICQubm9vcCxcblxuXHRkZXN0cm95OiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cblx0XHR0aGlzLl9kZXN0cm95KCk7XG5cdFx0JC5lYWNoKCB0aGlzLmNsYXNzZXNFbGVtZW50TG9va3VwLCBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRcdHRoYXQuX3JlbW92ZUNsYXNzKCB2YWx1ZSwga2V5ICk7XG5cdFx0fSApO1xuXG5cdFx0Ly8gV2UgY2FuIHByb2JhYmx5IHJlbW92ZSB0aGUgdW5iaW5kIGNhbGxzIGluIDIuMFxuXHRcdC8vIGFsbCBldmVudCBiaW5kaW5ncyBzaG91bGQgZ28gdGhyb3VnaCB0aGlzLl9vbigpXG5cdFx0dGhpcy5lbGVtZW50XG5cdFx0XHQub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlIClcblx0XHRcdC5yZW1vdmVEYXRhKCB0aGlzLndpZGdldEZ1bGxOYW1lICk7XG5cdFx0dGhpcy53aWRnZXQoKVxuXHRcdFx0Lm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApXG5cdFx0XHQucmVtb3ZlQXR0ciggXCJhcmlhLWRpc2FibGVkXCIgKTtcblxuXHRcdC8vIENsZWFuIHVwIGV2ZW50cyBhbmQgc3RhdGVzXG5cdFx0dGhpcy5iaW5kaW5ncy5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKTtcblx0fSxcblxuXHRfZGVzdHJveTogJC5ub29wLFxuXG5cdHdpZGdldDogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuZWxlbWVudDtcblx0fSxcblxuXHRvcHRpb246IGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdHZhciBvcHRpb25zID0ga2V5O1xuXHRcdHZhciBwYXJ0cztcblx0XHR2YXIgY3VyT3B0aW9uO1xuXHRcdHZhciBpO1xuXG5cdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoID09PSAwICkge1xuXG5cdFx0XHQvLyBEb24ndCByZXR1cm4gYSByZWZlcmVuY2UgdG8gdGhlIGludGVybmFsIGhhc2hcblx0XHRcdHJldHVybiAkLndpZGdldC5leHRlbmQoIHt9LCB0aGlzLm9wdGlvbnMgKTtcblx0XHR9XG5cblx0XHRpZiAoIHR5cGVvZiBrZXkgPT09IFwic3RyaW5nXCIgKSB7XG5cblx0XHRcdC8vIEhhbmRsZSBuZXN0ZWQga2V5cywgZS5nLiwgXCJmb28uYmFyXCIgPT4geyBmb286IHsgYmFyOiBfX18gfSB9XG5cdFx0XHRvcHRpb25zID0ge307XG5cdFx0XHRwYXJ0cyA9IGtleS5zcGxpdCggXCIuXCIgKTtcblx0XHRcdGtleSA9IHBhcnRzLnNoaWZ0KCk7XG5cdFx0XHRpZiAoIHBhcnRzLmxlbmd0aCApIHtcblx0XHRcdFx0Y3VyT3B0aW9uID0gb3B0aW9uc1sga2V5IF0gPSAkLndpZGdldC5leHRlbmQoIHt9LCB0aGlzLm9wdGlvbnNbIGtleSBdICk7XG5cdFx0XHRcdGZvciAoIGkgPSAwOyBpIDwgcGFydHMubGVuZ3RoIC0gMTsgaSsrICkge1xuXHRcdFx0XHRcdGN1ck9wdGlvblsgcGFydHNbIGkgXSBdID0gY3VyT3B0aW9uWyBwYXJ0c1sgaSBdIF0gfHwge307XG5cdFx0XHRcdFx0Y3VyT3B0aW9uID0gY3VyT3B0aW9uWyBwYXJ0c1sgaSBdIF07XG5cdFx0XHRcdH1cblx0XHRcdFx0a2V5ID0gcGFydHMucG9wKCk7XG5cdFx0XHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCA9PT0gMSApIHtcblx0XHRcdFx0XHRyZXR1cm4gY3VyT3B0aW9uWyBrZXkgXSA9PT0gdW5kZWZpbmVkID8gbnVsbCA6IGN1ck9wdGlvblsga2V5IF07XG5cdFx0XHRcdH1cblx0XHRcdFx0Y3VyT3B0aW9uWyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoID09PSAxICkge1xuXHRcdFx0XHRcdHJldHVybiB0aGlzLm9wdGlvbnNbIGtleSBdID09PSB1bmRlZmluZWQgPyBudWxsIDogdGhpcy5vcHRpb25zWyBrZXkgXTtcblx0XHRcdFx0fVxuXHRcdFx0XHRvcHRpb25zWyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMuX3NldE9wdGlvbnMoIG9wdGlvbnMgKTtcblxuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9zZXRPcHRpb25zOiBmdW5jdGlvbiggb3B0aW9ucyApIHtcblx0XHR2YXIga2V5O1xuXG5cdFx0Zm9yICgga2V5IGluIG9wdGlvbnMgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb24oIGtleSwgb3B0aW9uc1sga2V5IF0gKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfc2V0T3B0aW9uOiBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRpZiAoIGtleSA9PT0gXCJjbGFzc2VzXCIgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb25DbGFzc2VzKCB2YWx1ZSApO1xuXHRcdH1cblxuXHRcdHRoaXMub3B0aW9uc1sga2V5IF0gPSB2YWx1ZTtcblxuXHRcdGlmICgga2V5ID09PSBcImRpc2FibGVkXCIgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggdmFsdWUgKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfc2V0T3B0aW9uQ2xhc3NlczogZnVuY3Rpb24oIHZhbHVlICkge1xuXHRcdHZhciBjbGFzc0tleSwgZWxlbWVudHMsIGN1cnJlbnRFbGVtZW50cztcblxuXHRcdGZvciAoIGNsYXNzS2V5IGluIHZhbHVlICkge1xuXHRcdFx0Y3VycmVudEVsZW1lbnRzID0gdGhpcy5jbGFzc2VzRWxlbWVudExvb2t1cFsgY2xhc3NLZXkgXTtcblx0XHRcdGlmICggdmFsdWVbIGNsYXNzS2V5IF0gPT09IHRoaXMub3B0aW9ucy5jbGFzc2VzWyBjbGFzc0tleSBdIHx8XG5cdFx0XHRcdFx0IWN1cnJlbnRFbGVtZW50cyB8fFxuXHRcdFx0XHRcdCFjdXJyZW50RWxlbWVudHMubGVuZ3RoICkge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gV2UgYXJlIGRvaW5nIHRoaXMgdG8gY3JlYXRlIGEgbmV3IGpRdWVyeSBvYmplY3QgYmVjYXVzZSB0aGUgX3JlbW92ZUNsYXNzKCkgY2FsbFxuXHRcdFx0Ly8gb24gdGhlIG5leHQgbGluZSBpcyBnb2luZyB0byBkZXN0cm95IHRoZSByZWZlcmVuY2UgdG8gdGhlIGN1cnJlbnQgZWxlbWVudHMgYmVpbmdcblx0XHRcdC8vIHRyYWNrZWQuIFdlIG5lZWQgdG8gc2F2ZSBhIGNvcHkgb2YgdGhpcyBjb2xsZWN0aW9uIHNvIHRoYXQgd2UgY2FuIGFkZCB0aGUgbmV3IGNsYXNzZXNcblx0XHRcdC8vIGJlbG93LlxuXHRcdFx0ZWxlbWVudHMgPSAkKCBjdXJyZW50RWxlbWVudHMuZ2V0KCkgKTtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCBjdXJyZW50RWxlbWVudHMsIGNsYXNzS2V5ICk7XG5cblx0XHRcdC8vIFdlIGRvbid0IHVzZSBfYWRkQ2xhc3MoKSBoZXJlLCBiZWNhdXNlIHRoYXQgdXNlcyB0aGlzLm9wdGlvbnMuY2xhc3Nlc1xuXHRcdFx0Ly8gZm9yIGdlbmVyYXRpbmcgdGhlIHN0cmluZyBvZiBjbGFzc2VzLiBXZSB3YW50IHRvIHVzZSB0aGUgdmFsdWUgcGFzc2VkIGluIGZyb21cblx0XHRcdC8vIF9zZXRPcHRpb24oKSwgdGhpcyBpcyB0aGUgbmV3IHZhbHVlIG9mIHRoZSBjbGFzc2VzIG9wdGlvbiB3aGljaCB3YXMgcGFzc2VkIHRvXG5cdFx0XHQvLyBfc2V0T3B0aW9uKCkuIFdlIHBhc3MgdGhpcyB2YWx1ZSBkaXJlY3RseSB0byBfY2xhc3NlcygpLlxuXHRcdFx0ZWxlbWVudHMuYWRkQ2xhc3MoIHRoaXMuX2NsYXNzZXMoIHtcblx0XHRcdFx0ZWxlbWVudDogZWxlbWVudHMsXG5cdFx0XHRcdGtleXM6IGNsYXNzS2V5LFxuXHRcdFx0XHRjbGFzc2VzOiB2YWx1ZSxcblx0XHRcdFx0YWRkOiB0cnVlXG5cdFx0XHR9ICkgKTtcblx0XHR9XG5cdH0sXG5cblx0X3NldE9wdGlvbkRpc2FibGVkOiBmdW5jdGlvbiggdmFsdWUgKSB7XG5cdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIHRoaXMud2lkZ2V0KCksIHRoaXMud2lkZ2V0RnVsbE5hbWUgKyBcIi1kaXNhYmxlZFwiLCBudWxsLCAhIXZhbHVlICk7XG5cblx0XHQvLyBJZiB0aGUgd2lkZ2V0IGlzIGJlY29taW5nIGRpc2FibGVkLCB0aGVuIG5vdGhpbmcgaXMgaW50ZXJhY3RpdmVcblx0XHRpZiAoIHZhbHVlICkge1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIHRoaXMuaG92ZXJhYmxlLCBudWxsLCBcInVpLXN0YXRlLWhvdmVyXCIgKTtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCB0aGlzLmZvY3VzYWJsZSwgbnVsbCwgXCJ1aS1zdGF0ZS1mb2N1c1wiICk7XG5cdFx0fVxuXHR9LFxuXG5cdGVuYWJsZTogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3NldE9wdGlvbnMoIHsgZGlzYWJsZWQ6IGZhbHNlIH0gKTtcblx0fSxcblxuXHRkaXNhYmxlOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2V0T3B0aW9ucyggeyBkaXNhYmxlZDogdHJ1ZSB9ICk7XG5cdH0sXG5cblx0X2NsYXNzZXM6IGZ1bmN0aW9uKCBvcHRpb25zICkge1xuXHRcdHZhciBmdWxsID0gW107XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXG5cdFx0b3B0aW9ucyA9ICQuZXh0ZW5kKCB7XG5cdFx0XHRlbGVtZW50OiB0aGlzLmVsZW1lbnQsXG5cdFx0XHRjbGFzc2VzOiB0aGlzLm9wdGlvbnMuY2xhc3NlcyB8fCB7fVxuXHRcdH0sIG9wdGlvbnMgKTtcblxuXHRcdGZ1bmN0aW9uIGJpbmRSZW1vdmVFdmVudCgpIHtcblx0XHRcdG9wdGlvbnMuZWxlbWVudC5lYWNoKCBmdW5jdGlvbiggXywgZWxlbWVudCApIHtcblx0XHRcdFx0dmFyIGlzVHJhY2tlZCA9ICQubWFwKCB0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwLCBmdW5jdGlvbiggZWxlbWVudHMgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGVsZW1lbnRzO1xuXHRcdFx0XHR9IClcblx0XHRcdFx0XHQuc29tZSggZnVuY3Rpb24oIGVsZW1lbnRzICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuIGVsZW1lbnRzLmlzKCBlbGVtZW50ICk7XG5cdFx0XHRcdFx0fSApO1xuXG5cdFx0XHRcdGlmICggIWlzVHJhY2tlZCApIHtcblx0XHRcdFx0XHR0aGF0Ll9vbiggJCggZWxlbWVudCApLCB7XG5cdFx0XHRcdFx0XHRyZW1vdmU6IFwiX3VudHJhY2tDbGFzc2VzRWxlbWVudFwiXG5cdFx0XHRcdFx0fSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0fVxuXG5cdFx0ZnVuY3Rpb24gcHJvY2Vzc0NsYXNzU3RyaW5nKCBjbGFzc2VzLCBjaGVja09wdGlvbiApIHtcblx0XHRcdHZhciBjdXJyZW50LCBpO1xuXHRcdFx0Zm9yICggaSA9IDA7IGkgPCBjbGFzc2VzLmxlbmd0aDsgaSsrICkge1xuXHRcdFx0XHRjdXJyZW50ID0gdGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cFsgY2xhc3Nlc1sgaSBdIF0gfHwgJCgpO1xuXHRcdFx0XHRpZiAoIG9wdGlvbnMuYWRkICkge1xuXHRcdFx0XHRcdGJpbmRSZW1vdmVFdmVudCgpO1xuXHRcdFx0XHRcdGN1cnJlbnQgPSAkKCAkLnVuaXF1ZVNvcnQoIGN1cnJlbnQuZ2V0KCkuY29uY2F0KCBvcHRpb25zLmVsZW1lbnQuZ2V0KCkgKSApICk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0Y3VycmVudCA9ICQoIGN1cnJlbnQubm90KCBvcHRpb25zLmVsZW1lbnQgKS5nZXQoKSApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGNsYXNzZXNbIGkgXSBdID0gY3VycmVudDtcblx0XHRcdFx0ZnVsbC5wdXNoKCBjbGFzc2VzWyBpIF0gKTtcblx0XHRcdFx0aWYgKCBjaGVja09wdGlvbiAmJiBvcHRpb25zLmNsYXNzZXNbIGNsYXNzZXNbIGkgXSBdICkge1xuXHRcdFx0XHRcdGZ1bGwucHVzaCggb3B0aW9ucy5jbGFzc2VzWyBjbGFzc2VzWyBpIF0gXSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0aWYgKCBvcHRpb25zLmtleXMgKSB7XG5cdFx0XHRwcm9jZXNzQ2xhc3NTdHJpbmcoIG9wdGlvbnMua2V5cy5tYXRjaCggL1xcUysvZyApIHx8IFtdLCB0cnVlICk7XG5cdFx0fVxuXHRcdGlmICggb3B0aW9ucy5leHRyYSApIHtcblx0XHRcdHByb2Nlc3NDbGFzc1N0cmluZyggb3B0aW9ucy5leHRyYS5tYXRjaCggL1xcUysvZyApIHx8IFtdICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGZ1bGwuam9pbiggXCIgXCIgKTtcblx0fSxcblxuXHRfdW50cmFja0NsYXNzZXNFbGVtZW50OiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXHRcdCQuZWFjaCggdGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cCwgZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0XHRpZiAoICQuaW5BcnJheSggZXZlbnQudGFyZ2V0LCB2YWx1ZSApICE9PSAtMSApIHtcblx0XHRcdFx0dGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cFsga2V5IF0gPSAkKCB2YWx1ZS5ub3QoIGV2ZW50LnRhcmdldCApLmdldCgpICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5fb2ZmKCAkKCBldmVudC50YXJnZXQgKSApO1xuXHR9LFxuXG5cdF9yZW1vdmVDbGFzczogZnVuY3Rpb24oIGVsZW1lbnQsIGtleXMsIGV4dHJhICkge1xuXHRcdHJldHVybiB0aGlzLl90b2dnbGVDbGFzcyggZWxlbWVudCwga2V5cywgZXh0cmEsIGZhbHNlICk7XG5cdH0sXG5cblx0X2FkZENsYXNzOiBmdW5jdGlvbiggZWxlbWVudCwga2V5cywgZXh0cmEgKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3RvZ2dsZUNsYXNzKCBlbGVtZW50LCBrZXlzLCBleHRyYSwgdHJ1ZSApO1xuXHR9LFxuXG5cdF90b2dnbGVDbGFzczogZnVuY3Rpb24oIGVsZW1lbnQsIGtleXMsIGV4dHJhLCBhZGQgKSB7XG5cdFx0YWRkID0gKCB0eXBlb2YgYWRkID09PSBcImJvb2xlYW5cIiApID8gYWRkIDogZXh0cmE7XG5cdFx0dmFyIHNoaWZ0ID0gKCB0eXBlb2YgZWxlbWVudCA9PT0gXCJzdHJpbmdcIiB8fCBlbGVtZW50ID09PSBudWxsICksXG5cdFx0XHRvcHRpb25zID0ge1xuXHRcdFx0XHRleHRyYTogc2hpZnQgPyBrZXlzIDogZXh0cmEsXG5cdFx0XHRcdGtleXM6IHNoaWZ0ID8gZWxlbWVudCA6IGtleXMsXG5cdFx0XHRcdGVsZW1lbnQ6IHNoaWZ0ID8gdGhpcy5lbGVtZW50IDogZWxlbWVudCxcblx0XHRcdFx0YWRkOiBhZGRcblx0XHRcdH07XG5cdFx0b3B0aW9ucy5lbGVtZW50LnRvZ2dsZUNsYXNzKCB0aGlzLl9jbGFzc2VzKCBvcHRpb25zICksIGFkZCApO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9vbjogZnVuY3Rpb24oIHN1cHByZXNzRGlzYWJsZWRDaGVjaywgZWxlbWVudCwgaGFuZGxlcnMgKSB7XG5cdFx0dmFyIGRlbGVnYXRlRWxlbWVudDtcblx0XHR2YXIgaW5zdGFuY2UgPSB0aGlzO1xuXG5cdFx0Ly8gTm8gc3VwcHJlc3NEaXNhYmxlZENoZWNrIGZsYWcsIHNodWZmbGUgYXJndW1lbnRzXG5cdFx0aWYgKCB0eXBlb2Ygc3VwcHJlc3NEaXNhYmxlZENoZWNrICE9PSBcImJvb2xlYW5cIiApIHtcblx0XHRcdGhhbmRsZXJzID0gZWxlbWVudDtcblx0XHRcdGVsZW1lbnQgPSBzdXBwcmVzc0Rpc2FibGVkQ2hlY2s7XG5cdFx0XHRzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgPSBmYWxzZTtcblx0XHR9XG5cblx0XHQvLyBObyBlbGVtZW50IGFyZ3VtZW50LCBzaHVmZmxlIGFuZCB1c2UgdGhpcy5lbGVtZW50XG5cdFx0aWYgKCAhaGFuZGxlcnMgKSB7XG5cdFx0XHRoYW5kbGVycyA9IGVsZW1lbnQ7XG5cdFx0XHRlbGVtZW50ID0gdGhpcy5lbGVtZW50O1xuXHRcdFx0ZGVsZWdhdGVFbGVtZW50ID0gdGhpcy53aWRnZXQoKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0ZWxlbWVudCA9IGRlbGVnYXRlRWxlbWVudCA9ICQoIGVsZW1lbnQgKTtcblx0XHRcdHRoaXMuYmluZGluZ3MgPSB0aGlzLmJpbmRpbmdzLmFkZCggZWxlbWVudCApO1xuXHRcdH1cblxuXHRcdCQuZWFjaCggaGFuZGxlcnMsIGZ1bmN0aW9uKCBldmVudCwgaGFuZGxlciApIHtcblx0XHRcdGZ1bmN0aW9uIGhhbmRsZXJQcm94eSgpIHtcblxuXHRcdFx0XHQvLyBBbGxvdyB3aWRnZXRzIHRvIGN1c3RvbWl6ZSB0aGUgZGlzYWJsZWQgaGFuZGxpbmdcblx0XHRcdFx0Ly8gLSBkaXNhYmxlZCBhcyBhbiBhcnJheSBpbnN0ZWFkIG9mIGJvb2xlYW5cblx0XHRcdFx0Ly8gLSBkaXNhYmxlZCBjbGFzcyBhcyBtZXRob2QgZm9yIGRpc2FibGluZyBpbmRpdmlkdWFsIHBhcnRzXG5cdFx0XHRcdGlmICggIXN1cHByZXNzRGlzYWJsZWRDaGVjayAmJlxuXHRcdFx0XHRcdFx0KCBpbnN0YW5jZS5vcHRpb25zLmRpc2FibGVkID09PSB0cnVlIHx8XG5cdFx0XHRcdFx0XHQkKCB0aGlzICkuaGFzQ2xhc3MoIFwidWktc3RhdGUtZGlzYWJsZWRcIiApICkgKSB7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiAoIHR5cGVvZiBoYW5kbGVyID09PSBcInN0cmluZ1wiID8gaW5zdGFuY2VbIGhhbmRsZXIgXSA6IGhhbmRsZXIgKVxuXHRcdFx0XHRcdC5hcHBseSggaW5zdGFuY2UsIGFyZ3VtZW50cyApO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBDb3B5IHRoZSBndWlkIHNvIGRpcmVjdCB1bmJpbmRpbmcgd29ya3Ncblx0XHRcdGlmICggdHlwZW9mIGhhbmRsZXIgIT09IFwic3RyaW5nXCIgKSB7XG5cdFx0XHRcdGhhbmRsZXJQcm94eS5ndWlkID0gaGFuZGxlci5ndWlkID1cblx0XHRcdFx0XHRoYW5kbGVyLmd1aWQgfHwgaGFuZGxlclByb3h5Lmd1aWQgfHwgJC5ndWlkKys7XG5cdFx0XHR9XG5cblx0XHRcdHZhciBtYXRjaCA9IGV2ZW50Lm1hdGNoKCAvXihbXFx3Oi1dKilcXHMqKC4qKSQvICk7XG5cdFx0XHR2YXIgZXZlbnROYW1lID0gbWF0Y2hbIDEgXSArIGluc3RhbmNlLmV2ZW50TmFtZXNwYWNlO1xuXHRcdFx0dmFyIHNlbGVjdG9yID0gbWF0Y2hbIDIgXTtcblxuXHRcdFx0aWYgKCBzZWxlY3RvciApIHtcblx0XHRcdFx0ZGVsZWdhdGVFbGVtZW50Lm9uKCBldmVudE5hbWUsIHNlbGVjdG9yLCBoYW5kbGVyUHJveHkgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGVsZW1lbnQub24oIGV2ZW50TmFtZSwgaGFuZGxlclByb3h5ICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9LFxuXG5cdF9vZmY6IGZ1bmN0aW9uKCBlbGVtZW50LCBldmVudE5hbWUgKSB7XG5cdFx0ZXZlbnROYW1lID0gKCBldmVudE5hbWUgfHwgXCJcIiApLnNwbGl0KCBcIiBcIiApLmpvaW4oIHRoaXMuZXZlbnROYW1lc3BhY2UgKyBcIiBcIiApICtcblx0XHRcdHRoaXMuZXZlbnROYW1lc3BhY2U7XG5cdFx0ZWxlbWVudC5vZmYoIGV2ZW50TmFtZSApO1xuXG5cdFx0Ly8gQ2xlYXIgdGhlIHN0YWNrIHRvIGF2b2lkIG1lbW9yeSBsZWFrcyAoIzEwMDU2KVxuXHRcdHRoaXMuYmluZGluZ3MgPSAkKCB0aGlzLmJpbmRpbmdzLm5vdCggZWxlbWVudCApLmdldCgpICk7XG5cdFx0dGhpcy5mb2N1c2FibGUgPSAkKCB0aGlzLmZvY3VzYWJsZS5ub3QoIGVsZW1lbnQgKS5nZXQoKSApO1xuXHRcdHRoaXMuaG92ZXJhYmxlID0gJCggdGhpcy5ob3ZlcmFibGUubm90KCBlbGVtZW50ICkuZ2V0KCkgKTtcblx0fSxcblxuXHRfZGVsYXk6IGZ1bmN0aW9uKCBoYW5kbGVyLCBkZWxheSApIHtcblx0XHRmdW5jdGlvbiBoYW5kbGVyUHJveHkoKSB7XG5cdFx0XHRyZXR1cm4gKCB0eXBlb2YgaGFuZGxlciA9PT0gXCJzdHJpbmdcIiA/IGluc3RhbmNlWyBoYW5kbGVyIF0gOiBoYW5kbGVyIClcblx0XHRcdFx0LmFwcGx5KCBpbnN0YW5jZSwgYXJndW1lbnRzICk7XG5cdFx0fVxuXHRcdHZhciBpbnN0YW5jZSA9IHRoaXM7XG5cdFx0cmV0dXJuIHNldFRpbWVvdXQoIGhhbmRsZXJQcm94eSwgZGVsYXkgfHwgMCApO1xuXHR9LFxuXG5cdF9ob3ZlcmFibGU6IGZ1bmN0aW9uKCBlbGVtZW50ICkge1xuXHRcdHRoaXMuaG92ZXJhYmxlID0gdGhpcy5ob3ZlcmFibGUuYWRkKCBlbGVtZW50ICk7XG5cdFx0dGhpcy5fb24oIGVsZW1lbnQsIHtcblx0XHRcdG1vdXNlZW50ZXI6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fYWRkQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1ob3ZlclwiICk7XG5cdFx0XHR9LFxuXHRcdFx0bW91c2VsZWF2ZTogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWhvdmVyXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH0sXG5cblx0X2ZvY3VzYWJsZTogZnVuY3Rpb24oIGVsZW1lbnQgKSB7XG5cdFx0dGhpcy5mb2N1c2FibGUgPSB0aGlzLmZvY3VzYWJsZS5hZGQoIGVsZW1lbnQgKTtcblx0XHR0aGlzLl9vbiggZWxlbWVudCwge1xuXHRcdFx0Zm9jdXNpbjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9hZGRDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWZvY3VzXCIgKTtcblx0XHRcdH0sXG5cdFx0XHRmb2N1c291dDogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWZvY3VzXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH0sXG5cblx0X3RyaWdnZXI6IGZ1bmN0aW9uKCB0eXBlLCBldmVudCwgZGF0YSApIHtcblx0XHR2YXIgcHJvcCwgb3JpZztcblx0XHR2YXIgY2FsbGJhY2sgPSB0aGlzLm9wdGlvbnNbIHR5cGUgXTtcblxuXHRcdGRhdGEgPSBkYXRhIHx8IHt9O1xuXHRcdGV2ZW50ID0gJC5FdmVudCggZXZlbnQgKTtcblx0XHRldmVudC50eXBlID0gKCB0eXBlID09PSB0aGlzLndpZGdldEV2ZW50UHJlZml4ID9cblx0XHRcdHR5cGUgOlxuXHRcdFx0dGhpcy53aWRnZXRFdmVudFByZWZpeCArIHR5cGUgKS50b0xvd2VyQ2FzZSgpO1xuXG5cdFx0Ly8gVGhlIG9yaWdpbmFsIGV2ZW50IG1heSBjb21lIGZyb20gYW55IGVsZW1lbnRcblx0XHQvLyBzbyB3ZSBuZWVkIHRvIHJlc2V0IHRoZSB0YXJnZXQgb24gdGhlIG5ldyBldmVudFxuXHRcdGV2ZW50LnRhcmdldCA9IHRoaXMuZWxlbWVudFsgMCBdO1xuXG5cdFx0Ly8gQ29weSBvcmlnaW5hbCBldmVudCBwcm9wZXJ0aWVzIG92ZXIgdG8gdGhlIG5ldyBldmVudFxuXHRcdG9yaWcgPSBldmVudC5vcmlnaW5hbEV2ZW50O1xuXHRcdGlmICggb3JpZyApIHtcblx0XHRcdGZvciAoIHByb3AgaW4gb3JpZyApIHtcblx0XHRcdFx0aWYgKCAhKCBwcm9wIGluIGV2ZW50ICkgKSB7XG5cdFx0XHRcdFx0ZXZlbnRbIHByb3AgXSA9IG9yaWdbIHByb3AgXTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMuZWxlbWVudC50cmlnZ2VyKCBldmVudCwgZGF0YSApO1xuXHRcdHJldHVybiAhKCB0eXBlb2YgY2FsbGJhY2sgPT09IFwiZnVuY3Rpb25cIiAmJlxuXHRcdFx0Y2FsbGJhY2suYXBwbHkoIHRoaXMuZWxlbWVudFsgMCBdLCBbIGV2ZW50IF0uY29uY2F0KCBkYXRhICkgKSA9PT0gZmFsc2UgfHxcblx0XHRcdGV2ZW50LmlzRGVmYXVsdFByZXZlbnRlZCgpICk7XG5cdH1cbn07XG5cbiQuZWFjaCggeyBzaG93OiBcImZhZGVJblwiLCBoaWRlOiBcImZhZGVPdXRcIiB9LCBmdW5jdGlvbiggbWV0aG9kLCBkZWZhdWx0RWZmZWN0ICkge1xuXHQkLldpZGdldC5wcm90b3R5cGVbIFwiX1wiICsgbWV0aG9kIF0gPSBmdW5jdGlvbiggZWxlbWVudCwgb3B0aW9ucywgY2FsbGJhY2sgKSB7XG5cdFx0aWYgKCB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJzdHJpbmdcIiApIHtcblx0XHRcdG9wdGlvbnMgPSB7IGVmZmVjdDogb3B0aW9ucyB9O1xuXHRcdH1cblxuXHRcdHZhciBoYXNPcHRpb25zO1xuXHRcdHZhciBlZmZlY3ROYW1lID0gIW9wdGlvbnMgP1xuXHRcdFx0bWV0aG9kIDpcblx0XHRcdG9wdGlvbnMgPT09IHRydWUgfHwgdHlwZW9mIG9wdGlvbnMgPT09IFwibnVtYmVyXCIgP1xuXHRcdFx0XHRkZWZhdWx0RWZmZWN0IDpcblx0XHRcdFx0b3B0aW9ucy5lZmZlY3QgfHwgZGVmYXVsdEVmZmVjdDtcblxuXHRcdG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuXHRcdGlmICggdHlwZW9mIG9wdGlvbnMgPT09IFwibnVtYmVyXCIgKSB7XG5cdFx0XHRvcHRpb25zID0geyBkdXJhdGlvbjogb3B0aW9ucyB9O1xuXHRcdH0gZWxzZSBpZiAoIG9wdGlvbnMgPT09IHRydWUgKSB7XG5cdFx0XHRvcHRpb25zID0ge307XG5cdFx0fVxuXG5cdFx0aGFzT3B0aW9ucyA9ICEkLmlzRW1wdHlPYmplY3QoIG9wdGlvbnMgKTtcblx0XHRvcHRpb25zLmNvbXBsZXRlID0gY2FsbGJhY2s7XG5cblx0XHRpZiAoIG9wdGlvbnMuZGVsYXkgKSB7XG5cdFx0XHRlbGVtZW50LmRlbGF5KCBvcHRpb25zLmRlbGF5ICk7XG5cdFx0fVxuXG5cdFx0aWYgKCBoYXNPcHRpb25zICYmICQuZWZmZWN0cyAmJiAkLmVmZmVjdHMuZWZmZWN0WyBlZmZlY3ROYW1lIF0gKSB7XG5cdFx0XHRlbGVtZW50WyBtZXRob2QgXSggb3B0aW9ucyApO1xuXHRcdH0gZWxzZSBpZiAoIGVmZmVjdE5hbWUgIT09IG1ldGhvZCAmJiBlbGVtZW50WyBlZmZlY3ROYW1lIF0gKSB7XG5cdFx0XHRlbGVtZW50WyBlZmZlY3ROYW1lIF0oIG9wdGlvbnMuZHVyYXRpb24sIG9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRlbGVtZW50LnF1ZXVlKCBmdW5jdGlvbiggbmV4dCApIHtcblx0XHRcdFx0JCggdGhpcyApWyBtZXRob2QgXSgpO1xuXHRcdFx0XHRpZiAoIGNhbGxiYWNrICkge1xuXHRcdFx0XHRcdGNhbGxiYWNrLmNhbGwoIGVsZW1lbnRbIDAgXSApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdG5leHQoKTtcblx0XHRcdH0gKTtcblx0XHR9XG5cdH07XG59ICk7XG5cbnJldHVybiAkLndpZGdldDtcblxufSApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgVGFicyAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogVGFic1xuLy8+Pmdyb3VwOiBXaWRnZXRzXG4vLz4+ZGVzY3JpcHRpb246IFRyYW5zZm9ybXMgYSBzZXQgb2YgY29udGFpbmVyIGVsZW1lbnRzIGludG8gYSB0YWIgc3RydWN0dXJlLlxuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL3RhYnMvXG4vLz4+ZGVtb3M6IGh0dHA6Ly9qcXVlcnl1aS5jb20vdGFicy9cbi8vPj5jc3Muc3RydWN0dXJlOiAuLi8uLi90aGVtZXMvYmFzZS9jb3JlLmNzc1xuLy8+PmNzcy5zdHJ1Y3R1cmU6IC4uLy4uL3RoZW1lcy9iYXNlL3RhYnMuY3NzXG4vLz4+Y3NzLnRoZW1lOiAuLi8uLi90aGVtZXMvYmFzZS90aGVtZS5jc3NcblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFtcblx0XHRcdFwianF1ZXJ5XCIsXG5cdFx0XHRcIi4uL2tleWNvZGVcIixcblx0XHRcdFwiLi4vc2FmZS1hY3RpdmUtZWxlbWVudFwiLFxuXHRcdFx0XCIuLi91bmlxdWUtaWRcIixcblx0XHRcdFwiLi4vdmVyc2lvblwiLFxuXHRcdFx0XCIuLi93aWRnZXRcIlxuXHRcdF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbiQud2lkZ2V0KCBcInVpLnRhYnNcIiwge1xuXHR2ZXJzaW9uOiBcIjEuMTMuMFwiLFxuXHRkZWxheTogMzAwLFxuXHRvcHRpb25zOiB7XG5cdFx0YWN0aXZlOiBudWxsLFxuXHRcdGNsYXNzZXM6IHtcblx0XHRcdFwidWktdGFic1wiOiBcInVpLWNvcm5lci1hbGxcIixcblx0XHRcdFwidWktdGFicy1uYXZcIjogXCJ1aS1jb3JuZXItYWxsXCIsXG5cdFx0XHRcInVpLXRhYnMtcGFuZWxcIjogXCJ1aS1jb3JuZXItYm90dG9tXCIsXG5cdFx0XHRcInVpLXRhYnMtdGFiXCI6IFwidWktY29ybmVyLXRvcFwiXG5cdFx0fSxcblx0XHRjb2xsYXBzaWJsZTogZmFsc2UsXG5cdFx0ZXZlbnQ6IFwiY2xpY2tcIixcblx0XHRoZWlnaHRTdHlsZTogXCJjb250ZW50XCIsXG5cdFx0aGlkZTogbnVsbCxcblx0XHRzaG93OiBudWxsLFxuXG5cdFx0Ly8gQ2FsbGJhY2tzXG5cdFx0YWN0aXZhdGU6IG51bGwsXG5cdFx0YmVmb3JlQWN0aXZhdGU6IG51bGwsXG5cdFx0YmVmb3JlTG9hZDogbnVsbCxcblx0XHRsb2FkOiBudWxsXG5cdH0sXG5cblx0X2lzTG9jYWw6ICggZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHJoYXNoID0gLyMuKiQvO1xuXG5cdFx0cmV0dXJuIGZ1bmN0aW9uKCBhbmNob3IgKSB7XG5cdFx0XHR2YXIgYW5jaG9yVXJsLCBsb2NhdGlvblVybDtcblxuXHRcdFx0YW5jaG9yVXJsID0gYW5jaG9yLmhyZWYucmVwbGFjZSggcmhhc2gsIFwiXCIgKTtcblx0XHRcdGxvY2F0aW9uVXJsID0gbG9jYXRpb24uaHJlZi5yZXBsYWNlKCByaGFzaCwgXCJcIiApO1xuXG5cdFx0XHQvLyBEZWNvZGluZyBtYXkgdGhyb3cgYW4gZXJyb3IgaWYgdGhlIFVSTCBpc24ndCBVVEYtOCAoIzk1MTgpXG5cdFx0XHR0cnkge1xuXHRcdFx0XHRhbmNob3JVcmwgPSBkZWNvZGVVUklDb21wb25lbnQoIGFuY2hvclVybCApO1xuXHRcdFx0fSBjYXRjaCAoIGVycm9yICkge31cblx0XHRcdHRyeSB7XG5cdFx0XHRcdGxvY2F0aW9uVXJsID0gZGVjb2RlVVJJQ29tcG9uZW50KCBsb2NhdGlvblVybCApO1xuXHRcdFx0fSBjYXRjaCAoIGVycm9yICkge31cblxuXHRcdFx0cmV0dXJuIGFuY2hvci5oYXNoLmxlbmd0aCA+IDEgJiYgYW5jaG9yVXJsID09PSBsb2NhdGlvblVybDtcblx0XHR9O1xuXHR9ICkoKSxcblxuXHRfY3JlYXRlOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHRvcHRpb25zID0gdGhpcy5vcHRpb25zO1xuXG5cdFx0dGhpcy5ydW5uaW5nID0gZmFsc2U7XG5cblx0XHR0aGlzLl9hZGRDbGFzcyggXCJ1aS10YWJzXCIsIFwidWktd2lkZ2V0IHVpLXdpZGdldC1jb250ZW50XCIgKTtcblx0XHR0aGlzLl90b2dnbGVDbGFzcyggXCJ1aS10YWJzLWNvbGxhcHNpYmxlXCIsIG51bGwsIG9wdGlvbnMuY29sbGFwc2libGUgKTtcblxuXHRcdHRoaXMuX3Byb2Nlc3NUYWJzKCk7XG5cdFx0b3B0aW9ucy5hY3RpdmUgPSB0aGlzLl9pbml0aWFsQWN0aXZlKCk7XG5cblx0XHQvLyBUYWtlIGRpc2FibGluZyB0YWJzIHZpYSBjbGFzcyBhdHRyaWJ1dGUgZnJvbSBIVE1MXG5cdFx0Ly8gaW50byBhY2NvdW50IGFuZCB1cGRhdGUgb3B0aW9uIHByb3Blcmx5LlxuXHRcdGlmICggQXJyYXkuaXNBcnJheSggb3B0aW9ucy5kaXNhYmxlZCApICkge1xuXHRcdFx0b3B0aW9ucy5kaXNhYmxlZCA9ICQudW5pcXVlU29ydCggb3B0aW9ucy5kaXNhYmxlZC5jb25jYXQoXG5cdFx0XHRcdCQubWFwKCB0aGlzLnRhYnMuZmlsdGVyKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICksIGZ1bmN0aW9uKCBsaSApIHtcblx0XHRcdFx0XHRyZXR1cm4gdGhhdC50YWJzLmluZGV4KCBsaSApO1xuXHRcdFx0XHR9IClcblx0XHRcdCkgKS5zb3J0KCk7XG5cdFx0fVxuXG5cdFx0Ly8gQ2hlY2sgZm9yIGxlbmd0aCBhdm9pZHMgZXJyb3Igd2hlbiBpbml0aWFsaXppbmcgZW1wdHkgbGlzdFxuXHRcdGlmICggdGhpcy5vcHRpb25zLmFjdGl2ZSAhPT0gZmFsc2UgJiYgdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdHRoaXMuYWN0aXZlID0gdGhpcy5fZmluZEFjdGl2ZSggb3B0aW9ucy5hY3RpdmUgKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5hY3RpdmUgPSAkKCk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fcmVmcmVzaCgpO1xuXG5cdFx0aWYgKCB0aGlzLmFjdGl2ZS5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLmxvYWQoIG9wdGlvbnMuYWN0aXZlICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9pbml0aWFsQWN0aXZlOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgYWN0aXZlID0gdGhpcy5vcHRpb25zLmFjdGl2ZSxcblx0XHRcdGNvbGxhcHNpYmxlID0gdGhpcy5vcHRpb25zLmNvbGxhcHNpYmxlLFxuXHRcdFx0bG9jYXRpb25IYXNoID0gbG9jYXRpb24uaGFzaC5zdWJzdHJpbmcoIDEgKTtcblxuXHRcdGlmICggYWN0aXZlID09PSBudWxsICkge1xuXG5cdFx0XHQvLyBjaGVjayB0aGUgZnJhZ21lbnQgaWRlbnRpZmllciBpbiB0aGUgVVJMXG5cdFx0XHRpZiAoIGxvY2F0aW9uSGFzaCApIHtcblx0XHRcdFx0dGhpcy50YWJzLmVhY2goIGZ1bmN0aW9uKCBpLCB0YWIgKSB7XG5cdFx0XHRcdFx0aWYgKCAkKCB0YWIgKS5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApID09PSBsb2NhdGlvbkhhc2ggKSB7XG5cdFx0XHRcdFx0XHRhY3RpdmUgPSBpO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBDaGVjayBmb3IgYSB0YWIgbWFya2VkIGFjdGl2ZSB2aWEgYSBjbGFzc1xuXHRcdFx0aWYgKCBhY3RpdmUgPT09IG51bGwgKSB7XG5cdFx0XHRcdGFjdGl2ZSA9IHRoaXMudGFicy5pbmRleCggdGhpcy50YWJzLmZpbHRlciggXCIudWktdGFicy1hY3RpdmVcIiApICk7XG5cdFx0XHR9XG5cblx0XHRcdC8vIE5vIGFjdGl2ZSB0YWIsIHNldCB0byBmYWxzZVxuXHRcdFx0aWYgKCBhY3RpdmUgPT09IG51bGwgfHwgYWN0aXZlID09PSAtMSApIHtcblx0XHRcdFx0YWN0aXZlID0gdGhpcy50YWJzLmxlbmd0aCA/IDAgOiBmYWxzZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBIYW5kbGUgbnVtYmVyczogbmVnYXRpdmUsIG91dCBvZiByYW5nZVxuXHRcdGlmICggYWN0aXZlICE9PSBmYWxzZSApIHtcblx0XHRcdGFjdGl2ZSA9IHRoaXMudGFicy5pbmRleCggdGhpcy50YWJzLmVxKCBhY3RpdmUgKSApO1xuXHRcdFx0aWYgKCBhY3RpdmUgPT09IC0xICkge1xuXHRcdFx0XHRhY3RpdmUgPSBjb2xsYXBzaWJsZSA/IGZhbHNlIDogMDtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBEb24ndCBhbGxvdyBjb2xsYXBzaWJsZTogZmFsc2UgYW5kIGFjdGl2ZTogZmFsc2Vcblx0XHRpZiAoICFjb2xsYXBzaWJsZSAmJiBhY3RpdmUgPT09IGZhbHNlICYmIHRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHRhY3RpdmUgPSAwO1xuXHRcdH1cblxuXHRcdHJldHVybiBhY3RpdmU7XG5cdH0sXG5cblx0X2dldENyZWF0ZUV2ZW50RGF0YTogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHRhYjogdGhpcy5hY3RpdmUsXG5cdFx0XHRwYW5lbDogIXRoaXMuYWN0aXZlLmxlbmd0aCA/ICQoKSA6IHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0aGlzLmFjdGl2ZSApXG5cdFx0fTtcblx0fSxcblxuXHRfdGFiS2V5ZG93bjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciBmb2N1c2VkVGFiID0gJCggJC51aS5zYWZlQWN0aXZlRWxlbWVudCggdGhpcy5kb2N1bWVudFsgMCBdICkgKS5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdHNlbGVjdGVkSW5kZXggPSB0aGlzLnRhYnMuaW5kZXgoIGZvY3VzZWRUYWIgKSxcblx0XHRcdGdvaW5nRm9yd2FyZCA9IHRydWU7XG5cblx0XHRpZiAoIHRoaXMuX2hhbmRsZVBhZ2VOYXYoIGV2ZW50ICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0c3dpdGNoICggZXZlbnQua2V5Q29kZSApIHtcblx0XHRjYXNlICQudWkua2V5Q29kZS5SSUdIVDpcblx0XHRjYXNlICQudWkua2V5Q29kZS5ET1dOOlxuXHRcdFx0c2VsZWN0ZWRJbmRleCsrO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuVVA6XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuTEVGVDpcblx0XHRcdGdvaW5nRm9yd2FyZCA9IGZhbHNlO1xuXHRcdFx0c2VsZWN0ZWRJbmRleC0tO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuRU5EOlxuXHRcdFx0c2VsZWN0ZWRJbmRleCA9IHRoaXMuYW5jaG9ycy5sZW5ndGggLSAxO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuSE9NRTpcblx0XHRcdHNlbGVjdGVkSW5kZXggPSAwO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuU1BBQ0U6XG5cblx0XHRcdC8vIEFjdGl2YXRlIG9ubHksIG5vIGNvbGxhcHNpbmdcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRjbGVhclRpbWVvdXQoIHRoaXMuYWN0aXZhdGluZyApO1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHNlbGVjdGVkSW5kZXggKTtcblx0XHRcdHJldHVybjtcblx0XHRjYXNlICQudWkua2V5Q29kZS5FTlRFUjpcblxuXHRcdFx0Ly8gVG9nZ2xlIChjYW5jZWwgZGVsYXllZCBhY3RpdmF0aW9uLCBhbGxvdyBjb2xsYXBzaW5nKVxuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdGNsZWFyVGltZW91dCggdGhpcy5hY3RpdmF0aW5nICk7XG5cblx0XHRcdC8vIERldGVybWluZSBpZiB3ZSBzaG91bGQgY29sbGFwc2Ugb3IgYWN0aXZhdGVcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCBzZWxlY3RlZEluZGV4ID09PSB0aGlzLm9wdGlvbnMuYWN0aXZlID8gZmFsc2UgOiBzZWxlY3RlZEluZGV4ICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0ZGVmYXVsdDpcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBGb2N1cyB0aGUgYXBwcm9wcmlhdGUgdGFiLCBiYXNlZCBvbiB3aGljaCBrZXkgd2FzIHByZXNzZWRcblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdGNsZWFyVGltZW91dCggdGhpcy5hY3RpdmF0aW5nICk7XG5cdFx0c2VsZWN0ZWRJbmRleCA9IHRoaXMuX2ZvY3VzTmV4dFRhYiggc2VsZWN0ZWRJbmRleCwgZ29pbmdGb3J3YXJkICk7XG5cblx0XHQvLyBOYXZpZ2F0aW5nIHdpdGggY29udHJvbC9jb21tYW5kIGtleSB3aWxsIHByZXZlbnQgYXV0b21hdGljIGFjdGl2YXRpb25cblx0XHRpZiAoICFldmVudC5jdHJsS2V5ICYmICFldmVudC5tZXRhS2V5ICkge1xuXG5cdFx0XHQvLyBVcGRhdGUgYXJpYS1zZWxlY3RlZCBpbW1lZGlhdGVseSBzbyB0aGF0IEFUIHRoaW5rIHRoZSB0YWIgaXMgYWxyZWFkeSBzZWxlY3RlZC5cblx0XHRcdC8vIE90aGVyd2lzZSBBVCBtYXkgY29uZnVzZSB0aGUgdXNlciBieSBzdGF0aW5nIHRoYXQgdGhleSBuZWVkIHRvIGFjdGl2YXRlIHRoZSB0YWIsXG5cdFx0XHQvLyBidXQgdGhlIHRhYiB3aWxsIGFscmVhZHkgYmUgYWN0aXZhdGVkIGJ5IHRoZSB0aW1lIHRoZSBhbm5vdW5jZW1lbnQgZmluaXNoZXMuXG5cdFx0XHRmb2N1c2VkVGFiLmF0dHIoIFwiYXJpYS1zZWxlY3RlZFwiLCBcImZhbHNlXCIgKTtcblx0XHRcdHRoaXMudGFicy5lcSggc2VsZWN0ZWRJbmRleCApLmF0dHIoIFwiYXJpYS1zZWxlY3RlZFwiLCBcInRydWVcIiApO1xuXG5cdFx0XHR0aGlzLmFjdGl2YXRpbmcgPSB0aGlzLl9kZWxheSggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHRoaXMub3B0aW9uKCBcImFjdGl2ZVwiLCBzZWxlY3RlZEluZGV4ICk7XG5cdFx0XHR9LCB0aGlzLmRlbGF5ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9wYW5lbEtleWRvd246IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRpZiAoIHRoaXMuX2hhbmRsZVBhZ2VOYXYoIGV2ZW50ICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gQ3RybCt1cCBtb3ZlcyBmb2N1cyB0byB0aGUgY3VycmVudCB0YWJcblx0XHRpZiAoIGV2ZW50LmN0cmxLZXkgJiYgZXZlbnQua2V5Q29kZSA9PT0gJC51aS5rZXlDb2RlLlVQICkge1xuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdHRoaXMuYWN0aXZlLnRyaWdnZXIoIFwiZm9jdXNcIiApO1xuXHRcdH1cblx0fSxcblxuXHQvLyBBbHQrcGFnZSB1cC9kb3duIG1vdmVzIGZvY3VzIHRvIHRoZSBwcmV2aW91cy9uZXh0IHRhYiAoYW5kIGFjdGl2YXRlcylcblx0X2hhbmRsZVBhZ2VOYXY6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRpZiAoIGV2ZW50LmFsdEtleSAmJiBldmVudC5rZXlDb2RlID09PSAkLnVpLmtleUNvZGUuUEFHRV9VUCApIHtcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9mb2N1c05leHRUYWIoIHRoaXMub3B0aW9ucy5hY3RpdmUgLSAxLCBmYWxzZSApICk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0aWYgKCBldmVudC5hbHRLZXkgJiYgZXZlbnQua2V5Q29kZSA9PT0gJC51aS5rZXlDb2RlLlBBR0VfRE9XTiApIHtcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9mb2N1c05leHRUYWIoIHRoaXMub3B0aW9ucy5hY3RpdmUgKyAxLCB0cnVlICkgKTtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0fSxcblxuXHRfZmluZE5leHRUYWI6IGZ1bmN0aW9uKCBpbmRleCwgZ29pbmdGb3J3YXJkICkge1xuXHRcdHZhciBsYXN0VGFiSW5kZXggPSB0aGlzLnRhYnMubGVuZ3RoIC0gMTtcblxuXHRcdGZ1bmN0aW9uIGNvbnN0cmFpbigpIHtcblx0XHRcdGlmICggaW5kZXggPiBsYXN0VGFiSW5kZXggKSB7XG5cdFx0XHRcdGluZGV4ID0gMDtcblx0XHRcdH1cblx0XHRcdGlmICggaW5kZXggPCAwICkge1xuXHRcdFx0XHRpbmRleCA9IGxhc3RUYWJJbmRleDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBpbmRleDtcblx0XHR9XG5cblx0XHR3aGlsZSAoICQuaW5BcnJheSggY29uc3RyYWluKCksIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdGluZGV4ID0gZ29pbmdGb3J3YXJkID8gaW5kZXggKyAxIDogaW5kZXggLSAxO1xuXHRcdH1cblxuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfZm9jdXNOZXh0VGFiOiBmdW5jdGlvbiggaW5kZXgsIGdvaW5nRm9yd2FyZCApIHtcblx0XHRpbmRleCA9IHRoaXMuX2ZpbmROZXh0VGFiKCBpbmRleCwgZ29pbmdGb3J3YXJkICk7XG5cdFx0dGhpcy50YWJzLmVxKCBpbmRleCApLnRyaWdnZXIoIFwiZm9jdXNcIiApO1xuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfc2V0T3B0aW9uOiBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRpZiAoIGtleSA9PT0gXCJhY3RpdmVcIiApIHtcblxuXHRcdFx0Ly8gX2FjdGl2YXRlKCkgd2lsbCBoYW5kbGUgaW52YWxpZCB2YWx1ZXMgYW5kIHVwZGF0ZSB0aGlzLm9wdGlvbnNcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB2YWx1ZSApO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdHRoaXMuX3N1cGVyKCBrZXksIHZhbHVlICk7XG5cblx0XHRpZiAoIGtleSA9PT0gXCJjb2xsYXBzaWJsZVwiICkge1xuXHRcdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIFwidWktdGFicy1jb2xsYXBzaWJsZVwiLCBudWxsLCB2YWx1ZSApO1xuXG5cdFx0XHQvLyBTZXR0aW5nIGNvbGxhcHNpYmxlOiBmYWxzZSB3aGlsZSBjb2xsYXBzZWQ7IG9wZW4gZmlyc3QgcGFuZWxcblx0XHRcdGlmICggIXZhbHVlICYmIHRoaXMub3B0aW9ucy5hY3RpdmUgPT09IGZhbHNlICkge1xuXHRcdFx0XHR0aGlzLl9hY3RpdmF0ZSggMCApO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGlmICgga2V5ID09PSBcImV2ZW50XCIgKSB7XG5cdFx0XHR0aGlzLl9zZXR1cEV2ZW50cyggdmFsdWUgKTtcblx0XHR9XG5cblx0XHRpZiAoIGtleSA9PT0gXCJoZWlnaHRTdHlsZVwiICkge1xuXHRcdFx0dGhpcy5fc2V0dXBIZWlnaHRTdHlsZSggdmFsdWUgKTtcblx0XHR9XG5cdH0sXG5cblx0X3Nhbml0aXplU2VsZWN0b3I6IGZ1bmN0aW9uKCBoYXNoICkge1xuXHRcdHJldHVybiBoYXNoID8gaGFzaC5yZXBsYWNlKCAvWyFcIiQlJicoKSorLC5cXC86Ozw9Pj9AXFxbXFxdXFxeYHt8fX5dL2csIFwiXFxcXCQmXCIgKSA6IFwiXCI7XG5cdH0sXG5cblx0cmVmcmVzaDogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIG9wdGlvbnMgPSB0aGlzLm9wdGlvbnMsXG5cdFx0XHRsaXMgPSB0aGlzLnRhYmxpc3QuY2hpbGRyZW4oIFwiOmhhcyhhW2hyZWZdKVwiICk7XG5cblx0XHQvLyBHZXQgZGlzYWJsZWQgdGFicyBmcm9tIGNsYXNzIGF0dHJpYnV0ZSBmcm9tIEhUTUxcblx0XHQvLyB0aGlzIHdpbGwgZ2V0IGNvbnZlcnRlZCB0byBhIGJvb2xlYW4gaWYgbmVlZGVkIGluIF9yZWZyZXNoKClcblx0XHRvcHRpb25zLmRpc2FibGVkID0gJC5tYXAoIGxpcy5maWx0ZXIoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSwgZnVuY3Rpb24oIHRhYiApIHtcblx0XHRcdHJldHVybiBsaXMuaW5kZXgoIHRhYiApO1xuXHRcdH0gKTtcblxuXHRcdHRoaXMuX3Byb2Nlc3NUYWJzKCk7XG5cblx0XHQvLyBXYXMgY29sbGFwc2VkIG9yIG5vIHRhYnNcblx0XHRpZiAoIG9wdGlvbnMuYWN0aXZlID09PSBmYWxzZSB8fCAhdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdG9wdGlvbnMuYWN0aXZlID0gZmFsc2U7XG5cdFx0XHR0aGlzLmFjdGl2ZSA9ICQoKTtcblxuXHRcdC8vIHdhcyBhY3RpdmUsIGJ1dCBhY3RpdmUgdGFiIGlzIGdvbmVcblx0XHR9IGVsc2UgaWYgKCB0aGlzLmFjdGl2ZS5sZW5ndGggJiYgISQuY29udGFpbnMoIHRoaXMudGFibGlzdFsgMCBdLCB0aGlzLmFjdGl2ZVsgMCBdICkgKSB7XG5cblx0XHRcdC8vIGFsbCByZW1haW5pbmcgdGFicyBhcmUgZGlzYWJsZWRcblx0XHRcdGlmICggdGhpcy50YWJzLmxlbmd0aCA9PT0gb3B0aW9ucy5kaXNhYmxlZC5sZW5ndGggKSB7XG5cdFx0XHRcdG9wdGlvbnMuYWN0aXZlID0gZmFsc2U7XG5cdFx0XHRcdHRoaXMuYWN0aXZlID0gJCgpO1xuXG5cdFx0XHQvLyBhY3RpdmF0ZSBwcmV2aW91cyB0YWJcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9maW5kTmV4dFRhYiggTWF0aC5tYXgoIDAsIG9wdGlvbnMuYWN0aXZlIC0gMSApLCBmYWxzZSApICk7XG5cdFx0XHR9XG5cblx0XHQvLyB3YXMgYWN0aXZlLCBhY3RpdmUgdGFiIHN0aWxsIGV4aXN0c1xuXHRcdH0gZWxzZSB7XG5cblx0XHRcdC8vIG1ha2Ugc3VyZSBhY3RpdmUgaW5kZXggaXMgY29ycmVjdFxuXHRcdFx0b3B0aW9ucy5hY3RpdmUgPSB0aGlzLnRhYnMuaW5kZXgoIHRoaXMuYWN0aXZlICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fcmVmcmVzaCgpO1xuXHR9LFxuXG5cdF9yZWZyZXNoOiBmdW5jdGlvbigpIHtcblx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggdGhpcy5vcHRpb25zLmRpc2FibGVkICk7XG5cdFx0dGhpcy5fc2V0dXBFdmVudHMoIHRoaXMub3B0aW9ucy5ldmVudCApO1xuXHRcdHRoaXMuX3NldHVwSGVpZ2h0U3R5bGUoIHRoaXMub3B0aW9ucy5oZWlnaHRTdHlsZSApO1xuXG5cdFx0dGhpcy50YWJzLm5vdCggdGhpcy5hY3RpdmUgKS5hdHRyKCB7XG5cdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJmYWxzZVwiLFxuXHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwiZmFsc2VcIixcblx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdH0gKTtcblx0XHR0aGlzLnBhbmVscy5ub3QoIHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0aGlzLmFjdGl2ZSApIClcblx0XHRcdC5oaWRlKClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdFwiYXJpYS1oaWRkZW5cIjogXCJ0cnVlXCJcblx0XHRcdH0gKTtcblxuXHRcdC8vIE1ha2Ugc3VyZSBvbmUgdGFiIGlzIGluIHRoZSB0YWIgb3JkZXJcblx0XHRpZiAoICF0aGlzLmFjdGl2ZS5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLnRhYnMuZXEoIDAgKS5hdHRyKCBcInRhYkluZGV4XCIsIDAgKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5hY3RpdmVcblx0XHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0XHRcdHRhYkluZGV4OiAwXG5cdFx0XHRcdH0gKTtcblx0XHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLmFjdGl2ZSwgXCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cdFx0XHR0aGlzLl9nZXRQYW5lbEZvclRhYiggdGhpcy5hY3RpdmUgKVxuXHRcdFx0XHQuc2hvdygpXG5cdFx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdFx0XCJhcmlhLWhpZGRlblwiOiBcImZhbHNlXCJcblx0XHRcdFx0fSApO1xuXHRcdH1cblx0fSxcblxuXHRfcHJvY2Vzc1RhYnM6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdHByZXZUYWJzID0gdGhpcy50YWJzLFxuXHRcdFx0cHJldkFuY2hvcnMgPSB0aGlzLmFuY2hvcnMsXG5cdFx0XHRwcmV2UGFuZWxzID0gdGhpcy5wYW5lbHM7XG5cblx0XHR0aGlzLnRhYmxpc3QgPSB0aGlzLl9nZXRMaXN0KCkuYXR0ciggXCJyb2xlXCIsIFwidGFibGlzdFwiICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMudGFibGlzdCwgXCJ1aS10YWJzLW5hdlwiLFxuXHRcdFx0XCJ1aS1oZWxwZXItcmVzZXQgdWktaGVscGVyLWNsZWFyZml4IHVpLXdpZGdldC1oZWFkZXJcIiApO1xuXG5cdFx0Ly8gUHJldmVudCB1c2VycyBmcm9tIGZvY3VzaW5nIGRpc2FibGVkIHRhYnMgdmlhIGNsaWNrXG5cdFx0dGhpcy50YWJsaXN0XG5cdFx0XHQub24oIFwibW91c2Vkb3duXCIgKyB0aGlzLmV2ZW50TmFtZXNwYWNlLCBcIj4gbGlcIiwgZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHRpZiAoICQoIHRoaXMgKS5pcyggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApICkge1xuXHRcdFx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKVxuXG5cdFx0XHQvLyBTdXBwb3J0OiBJRSA8OVxuXHRcdFx0Ly8gUHJldmVudGluZyB0aGUgZGVmYXVsdCBhY3Rpb24gaW4gbW91c2Vkb3duIGRvZXNuJ3QgcHJldmVudCBJRVxuXHRcdFx0Ly8gZnJvbSBmb2N1c2luZyB0aGUgZWxlbWVudCwgc28gaWYgdGhlIGFuY2hvciBnZXRzIGZvY3VzZWQsIGJsdXIuXG5cdFx0XHQvLyBXZSBkb24ndCBoYXZlIHRvIHdvcnJ5IGFib3V0IGZvY3VzaW5nIHRoZSBwcmV2aW91c2x5IGZvY3VzZWRcblx0XHRcdC8vIGVsZW1lbnQgc2luY2UgY2xpY2tpbmcgb24gYSBub24tZm9jdXNhYmxlIGVsZW1lbnQgc2hvdWxkIGZvY3VzXG5cdFx0XHQvLyB0aGUgYm9keSBhbnl3YXkuXG5cdFx0XHQub24oIFwiZm9jdXNcIiArIHRoaXMuZXZlbnROYW1lc3BhY2UsIFwiLnVpLXRhYnMtYW5jaG9yXCIsIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRpZiAoICQoIHRoaXMgKS5jbG9zZXN0KCBcImxpXCIgKS5pcyggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApICkge1xuXHRcdFx0XHRcdHRoaXMuYmx1cigpO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cblx0XHR0aGlzLnRhYnMgPSB0aGlzLnRhYmxpc3QuZmluZCggXCI+IGxpOmhhcyhhW2hyZWZdKVwiIClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdHJvbGU6IFwidGFiXCIsXG5cdFx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdFx0fSApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnRhYnMsIFwidWktdGFicy10YWJcIiwgXCJ1aS1zdGF0ZS1kZWZhdWx0XCIgKTtcblxuXHRcdHRoaXMuYW5jaG9ycyA9IHRoaXMudGFicy5tYXAoIGZ1bmN0aW9uKCkge1xuXHRcdFx0cmV0dXJuICQoIFwiYVwiLCB0aGlzIClbIDAgXTtcblx0XHR9IClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdFx0fSApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLmFuY2hvcnMsIFwidWktdGFicy1hbmNob3JcIiApO1xuXG5cdFx0dGhpcy5wYW5lbHMgPSAkKCk7XG5cblx0XHR0aGlzLmFuY2hvcnMuZWFjaCggZnVuY3Rpb24oIGksIGFuY2hvciApIHtcblx0XHRcdHZhciBzZWxlY3RvciwgcGFuZWwsIHBhbmVsSWQsXG5cdFx0XHRcdGFuY2hvcklkID0gJCggYW5jaG9yICkudW5pcXVlSWQoKS5hdHRyKCBcImlkXCIgKSxcblx0XHRcdFx0dGFiID0gJCggYW5jaG9yICkuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdG9yaWdpbmFsQXJpYUNvbnRyb2xzID0gdGFiLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICk7XG5cblx0XHRcdC8vIElubGluZSB0YWJcblx0XHRcdGlmICggdGhhdC5faXNMb2NhbCggYW5jaG9yICkgKSB7XG5cdFx0XHRcdHNlbGVjdG9yID0gYW5jaG9yLmhhc2g7XG5cdFx0XHRcdHBhbmVsSWQgPSBzZWxlY3Rvci5zdWJzdHJpbmcoIDEgKTtcblx0XHRcdFx0cGFuZWwgPSB0aGF0LmVsZW1lbnQuZmluZCggdGhhdC5fc2FuaXRpemVTZWxlY3Rvciggc2VsZWN0b3IgKSApO1xuXG5cdFx0XHQvLyByZW1vdGUgdGFiXG5cdFx0XHR9IGVsc2Uge1xuXG5cdFx0XHRcdC8vIElmIHRoZSB0YWIgZG9lc24ndCBhbHJlYWR5IGhhdmUgYXJpYS1jb250cm9scyxcblx0XHRcdFx0Ly8gZ2VuZXJhdGUgYW4gaWQgYnkgdXNpbmcgYSB0aHJvdy1hd2F5IGVsZW1lbnRcblx0XHRcdFx0cGFuZWxJZCA9IHRhYi5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApIHx8ICQoIHt9ICkudW5pcXVlSWQoKVsgMCBdLmlkO1xuXHRcdFx0XHRzZWxlY3RvciA9IFwiI1wiICsgcGFuZWxJZDtcblx0XHRcdFx0cGFuZWwgPSB0aGF0LmVsZW1lbnQuZmluZCggc2VsZWN0b3IgKTtcblx0XHRcdFx0aWYgKCAhcGFuZWwubGVuZ3RoICkge1xuXHRcdFx0XHRcdHBhbmVsID0gdGhhdC5fY3JlYXRlUGFuZWwoIHBhbmVsSWQgKTtcblx0XHRcdFx0XHRwYW5lbC5pbnNlcnRBZnRlciggdGhhdC5wYW5lbHNbIGkgLSAxIF0gfHwgdGhhdC50YWJsaXN0ICk7XG5cdFx0XHRcdH1cblx0XHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWxpdmVcIiwgXCJwb2xpdGVcIiApO1xuXHRcdFx0fVxuXG5cdFx0XHRpZiAoIHBhbmVsLmxlbmd0aCApIHtcblx0XHRcdFx0dGhhdC5wYW5lbHMgPSB0aGF0LnBhbmVscy5hZGQoIHBhbmVsICk7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIG9yaWdpbmFsQXJpYUNvbnRyb2xzICkge1xuXHRcdFx0XHR0YWIuZGF0YSggXCJ1aS10YWJzLWFyaWEtY29udHJvbHNcIiwgb3JpZ2luYWxBcmlhQ29udHJvbHMgKTtcblx0XHRcdH1cblx0XHRcdHRhYi5hdHRyKCB7XG5cdFx0XHRcdFwiYXJpYS1jb250cm9sc1wiOiBwYW5lbElkLFxuXHRcdFx0XHRcImFyaWEtbGFiZWxsZWRieVwiOiBhbmNob3JJZFxuXHRcdFx0fSApO1xuXHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWxhYmVsbGVkYnlcIiwgYW5jaG9ySWQgKTtcblx0XHR9ICk7XG5cblx0XHR0aGlzLnBhbmVscy5hdHRyKCBcInJvbGVcIiwgXCJ0YWJwYW5lbFwiICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMucGFuZWxzLCBcInVpLXRhYnMtcGFuZWxcIiwgXCJ1aS13aWRnZXQtY29udGVudFwiICk7XG5cblx0XHQvLyBBdm9pZCBtZW1vcnkgbGVha3MgKCMxMDA1Nilcblx0XHRpZiAoIHByZXZUYWJzICkge1xuXHRcdFx0dGhpcy5fb2ZmKCBwcmV2VGFicy5ub3QoIHRoaXMudGFicyApICk7XG5cdFx0XHR0aGlzLl9vZmYoIHByZXZBbmNob3JzLm5vdCggdGhpcy5hbmNob3JzICkgKTtcblx0XHRcdHRoaXMuX29mZiggcHJldlBhbmVscy5ub3QoIHRoaXMucGFuZWxzICkgKTtcblx0XHR9XG5cdH0sXG5cblx0Ly8gQWxsb3cgb3ZlcnJpZGluZyBob3cgdG8gZmluZCB0aGUgbGlzdCBmb3IgcmFyZSB1c2FnZSBzY2VuYXJpb3MgKCM3NzE1KVxuXHRfZ2V0TGlzdDogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMudGFibGlzdCB8fCB0aGlzLmVsZW1lbnQuZmluZCggXCJvbCwgdWxcIiApLmVxKCAwICk7XG5cdH0sXG5cblx0X2NyZWF0ZVBhbmVsOiBmdW5jdGlvbiggaWQgKSB7XG5cdFx0cmV0dXJuICQoIFwiPGRpdj5cIiApXG5cdFx0XHQuYXR0ciggXCJpZFwiLCBpZCApXG5cdFx0XHQuZGF0YSggXCJ1aS10YWJzLWRlc3Ryb3lcIiwgdHJ1ZSApO1xuXHR9LFxuXG5cdF9zZXRPcHRpb25EaXNhYmxlZDogZnVuY3Rpb24oIGRpc2FibGVkICkge1xuXHRcdHZhciBjdXJyZW50SXRlbSwgbGksIGk7XG5cblx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIGRpc2FibGVkICkgKSB7XG5cdFx0XHRpZiAoICFkaXNhYmxlZC5sZW5ndGggKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gZmFsc2U7XG5cdFx0XHR9IGVsc2UgaWYgKCBkaXNhYmxlZC5sZW5ndGggPT09IHRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gdHJ1ZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBEaXNhYmxlIHRhYnNcblx0XHRmb3IgKCBpID0gMDsgKCBsaSA9IHRoaXMudGFic1sgaSBdICk7IGkrKyApIHtcblx0XHRcdGN1cnJlbnRJdGVtID0gJCggbGkgKTtcblx0XHRcdGlmICggZGlzYWJsZWQgPT09IHRydWUgfHwgJC5pbkFycmF5KCBpLCBkaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdFx0Y3VycmVudEl0ZW0uYXR0ciggXCJhcmlhLWRpc2FibGVkXCIsIFwidHJ1ZVwiICk7XG5cdFx0XHRcdHRoaXMuX2FkZENsYXNzKCBjdXJyZW50SXRlbSwgbnVsbCwgXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRjdXJyZW50SXRlbS5yZW1vdmVBdHRyKCBcImFyaWEtZGlzYWJsZWRcIiApO1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggY3VycmVudEl0ZW0sIG51bGwsIFwidWktc3RhdGUtZGlzYWJsZWRcIiApO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMub3B0aW9ucy5kaXNhYmxlZCA9IGRpc2FibGVkO1xuXG5cdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIHRoaXMud2lkZ2V0KCksIHRoaXMud2lkZ2V0RnVsbE5hbWUgKyBcIi1kaXNhYmxlZFwiLCBudWxsLFxuXHRcdFx0ZGlzYWJsZWQgPT09IHRydWUgKTtcblx0fSxcblxuXHRfc2V0dXBFdmVudHM6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgZXZlbnRzID0ge307XG5cdFx0aWYgKCBldmVudCApIHtcblx0XHRcdCQuZWFjaCggZXZlbnQuc3BsaXQoIFwiIFwiICksIGZ1bmN0aW9uKCBpbmRleCwgZXZlbnROYW1lICkge1xuXHRcdFx0XHRldmVudHNbIGV2ZW50TmFtZSBdID0gXCJfZXZlbnRIYW5kbGVyXCI7XG5cdFx0XHR9ICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fb2ZmKCB0aGlzLmFuY2hvcnMuYWRkKCB0aGlzLnRhYnMgKS5hZGQoIHRoaXMucGFuZWxzICkgKTtcblxuXHRcdC8vIEFsd2F5cyBwcmV2ZW50IHRoZSBkZWZhdWx0IGFjdGlvbiwgZXZlbiB3aGVuIGRpc2FibGVkXG5cdFx0dGhpcy5fb24oIHRydWUsIHRoaXMuYW5jaG9ycywge1xuXHRcdFx0Y2xpY2s6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdFx0dGhpcy5fb24oIHRoaXMuYW5jaG9ycywgZXZlbnRzICk7XG5cdFx0dGhpcy5fb24oIHRoaXMudGFicywgeyBrZXlkb3duOiBcIl90YWJLZXlkb3duXCIgfSApO1xuXHRcdHRoaXMuX29uKCB0aGlzLnBhbmVscywgeyBrZXlkb3duOiBcIl9wYW5lbEtleWRvd25cIiB9ICk7XG5cblx0XHR0aGlzLl9mb2N1c2FibGUoIHRoaXMudGFicyApO1xuXHRcdHRoaXMuX2hvdmVyYWJsZSggdGhpcy50YWJzICk7XG5cdH0sXG5cblx0X3NldHVwSGVpZ2h0U3R5bGU6IGZ1bmN0aW9uKCBoZWlnaHRTdHlsZSApIHtcblx0XHR2YXIgbWF4SGVpZ2h0LFxuXHRcdFx0cGFyZW50ID0gdGhpcy5lbGVtZW50LnBhcmVudCgpO1xuXG5cdFx0aWYgKCBoZWlnaHRTdHlsZSA9PT0gXCJmaWxsXCIgKSB7XG5cdFx0XHRtYXhIZWlnaHQgPSBwYXJlbnQuaGVpZ2h0KCk7XG5cdFx0XHRtYXhIZWlnaHQgLT0gdGhpcy5lbGVtZW50Lm91dGVySGVpZ2h0KCkgLSB0aGlzLmVsZW1lbnQuaGVpZ2h0KCk7XG5cblx0XHRcdHRoaXMuZWxlbWVudC5zaWJsaW5ncyggXCI6dmlzaWJsZVwiICkuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHZhciBlbGVtID0gJCggdGhpcyApLFxuXHRcdFx0XHRcdHBvc2l0aW9uID0gZWxlbS5jc3MoIFwicG9zaXRpb25cIiApO1xuXG5cdFx0XHRcdGlmICggcG9zaXRpb24gPT09IFwiYWJzb2x1dGVcIiB8fCBwb3NpdGlvbiA9PT0gXCJmaXhlZFwiICkge1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRtYXhIZWlnaHQgLT0gZWxlbS5vdXRlckhlaWdodCggdHJ1ZSApO1xuXHRcdFx0fSApO1xuXG5cdFx0XHR0aGlzLmVsZW1lbnQuY2hpbGRyZW4oKS5ub3QoIHRoaXMucGFuZWxzICkuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdG1heEhlaWdodCAtPSAkKCB0aGlzICkub3V0ZXJIZWlnaHQoIHRydWUgKTtcblx0XHRcdH0gKTtcblxuXHRcdFx0dGhpcy5wYW5lbHMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5oZWlnaHQoIE1hdGgubWF4KCAwLCBtYXhIZWlnaHQgLVxuXHRcdFx0XHRcdCQoIHRoaXMgKS5pbm5lckhlaWdodCgpICsgJCggdGhpcyApLmhlaWdodCgpICkgKTtcblx0XHRcdH0gKVxuXHRcdFx0XHQuY3NzKCBcIm92ZXJmbG93XCIsIFwiYXV0b1wiICk7XG5cdFx0fSBlbHNlIGlmICggaGVpZ2h0U3R5bGUgPT09IFwiYXV0b1wiICkge1xuXHRcdFx0bWF4SGVpZ2h0ID0gMDtcblx0XHRcdHRoaXMucGFuZWxzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRtYXhIZWlnaHQgPSBNYXRoLm1heCggbWF4SGVpZ2h0LCAkKCB0aGlzICkuaGVpZ2h0KCBcIlwiICkuaGVpZ2h0KCkgKTtcblx0XHRcdH0gKS5oZWlnaHQoIG1heEhlaWdodCApO1xuXHRcdH1cblx0fSxcblxuXHRfZXZlbnRIYW5kbGVyOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIG9wdGlvbnMgPSB0aGlzLm9wdGlvbnMsXG5cdFx0XHRhY3RpdmUgPSB0aGlzLmFjdGl2ZSxcblx0XHRcdGFuY2hvciA9ICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSxcblx0XHRcdHRhYiA9IGFuY2hvci5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdGNsaWNrZWRJc0FjdGl2ZSA9IHRhYlsgMCBdID09PSBhY3RpdmVbIDAgXSxcblx0XHRcdGNvbGxhcHNpbmcgPSBjbGlja2VkSXNBY3RpdmUgJiYgb3B0aW9ucy5jb2xsYXBzaWJsZSxcblx0XHRcdHRvU2hvdyA9IGNvbGxhcHNpbmcgPyAkKCkgOiB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGFiICksXG5cdFx0XHR0b0hpZGUgPSAhYWN0aXZlLmxlbmd0aCA/ICQoKSA6IHRoaXMuX2dldFBhbmVsRm9yVGFiKCBhY3RpdmUgKSxcblx0XHRcdGV2ZW50RGF0YSA9IHtcblx0XHRcdFx0b2xkVGFiOiBhY3RpdmUsXG5cdFx0XHRcdG9sZFBhbmVsOiB0b0hpZGUsXG5cdFx0XHRcdG5ld1RhYjogY29sbGFwc2luZyA/ICQoKSA6IHRhYixcblx0XHRcdFx0bmV3UGFuZWw6IHRvU2hvd1xuXHRcdFx0fTtcblxuXHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cblx0XHRpZiAoIHRhYi5oYXNDbGFzcyggXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICkgfHxcblxuXHRcdFx0XHQvLyB0YWIgaXMgYWxyZWFkeSBsb2FkaW5nXG5cdFx0XHRcdHRhYi5oYXNDbGFzcyggXCJ1aS10YWJzLWxvYWRpbmdcIiApIHx8XG5cblx0XHRcdFx0Ly8gY2FuJ3Qgc3dpdGNoIGR1cm5pbmcgYW4gYW5pbWF0aW9uXG5cdFx0XHRcdHRoaXMucnVubmluZyB8fFxuXG5cdFx0XHRcdC8vIGNsaWNrIG9uIGFjdGl2ZSBoZWFkZXIsIGJ1dCBub3QgY29sbGFwc2libGVcblx0XHRcdFx0KCBjbGlja2VkSXNBY3RpdmUgJiYgIW9wdGlvbnMuY29sbGFwc2libGUgKSB8fFxuXG5cdFx0XHRcdC8vIGFsbG93IGNhbmNlbGluZyBhY3RpdmF0aW9uXG5cdFx0XHRcdCggdGhpcy5fdHJpZ2dlciggXCJiZWZvcmVBY3RpdmF0ZVwiLCBldmVudCwgZXZlbnREYXRhICkgPT09IGZhbHNlICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0b3B0aW9ucy5hY3RpdmUgPSBjb2xsYXBzaW5nID8gZmFsc2UgOiB0aGlzLnRhYnMuaW5kZXgoIHRhYiApO1xuXG5cdFx0dGhpcy5hY3RpdmUgPSBjbGlja2VkSXNBY3RpdmUgPyAkKCkgOiB0YWI7XG5cdFx0aWYgKCB0aGlzLnhociApIHtcblx0XHRcdHRoaXMueGhyLmFib3J0KCk7XG5cdFx0fVxuXG5cdFx0aWYgKCAhdG9IaWRlLmxlbmd0aCAmJiAhdG9TaG93Lmxlbmd0aCApIHtcblx0XHRcdCQuZXJyb3IoIFwialF1ZXJ5IFVJIFRhYnM6IE1pc21hdGNoaW5nIGZyYWdtZW50IGlkZW50aWZpZXIuXCIgKTtcblx0XHR9XG5cblx0XHRpZiAoIHRvU2hvdy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLmxvYWQoIHRoaXMudGFicy5pbmRleCggdGFiICksIGV2ZW50ICk7XG5cdFx0fVxuXHRcdHRoaXMuX3RvZ2dsZSggZXZlbnQsIGV2ZW50RGF0YSApO1xuXHR9LFxuXG5cdC8vIEhhbmRsZXMgc2hvdy9oaWRlIGZvciBzZWxlY3RpbmcgdGFic1xuXHRfdG9nZ2xlOiBmdW5jdGlvbiggZXZlbnQsIGV2ZW50RGF0YSApIHtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHR0b1Nob3cgPSBldmVudERhdGEubmV3UGFuZWwsXG5cdFx0XHR0b0hpZGUgPSBldmVudERhdGEub2xkUGFuZWw7XG5cblx0XHR0aGlzLnJ1bm5pbmcgPSB0cnVlO1xuXG5cdFx0ZnVuY3Rpb24gY29tcGxldGUoKSB7XG5cdFx0XHR0aGF0LnJ1bm5pbmcgPSBmYWxzZTtcblx0XHRcdHRoYXQuX3RyaWdnZXIoIFwiYWN0aXZhdGVcIiwgZXZlbnQsIGV2ZW50RGF0YSApO1xuXHRcdH1cblxuXHRcdGZ1bmN0aW9uIHNob3coKSB7XG5cdFx0XHR0aGF0Ll9hZGRDbGFzcyggZXZlbnREYXRhLm5ld1RhYi5jbG9zZXN0KCBcImxpXCIgKSwgXCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cblx0XHRcdGlmICggdG9TaG93Lmxlbmd0aCAmJiB0aGF0Lm9wdGlvbnMuc2hvdyApIHtcblx0XHRcdFx0dGhhdC5fc2hvdyggdG9TaG93LCB0aGF0Lm9wdGlvbnMuc2hvdywgY29tcGxldGUgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRvU2hvdy5zaG93KCk7XG5cdFx0XHRcdGNvbXBsZXRlKCk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gU3RhcnQgb3V0IGJ5IGhpZGluZywgdGhlbiBzaG93aW5nLCB0aGVuIGNvbXBsZXRpbmdcblx0XHRpZiAoIHRvSGlkZS5sZW5ndGggJiYgdGhpcy5vcHRpb25zLmhpZGUgKSB7XG5cdFx0XHR0aGlzLl9oaWRlKCB0b0hpZGUsIHRoaXMub3B0aW9ucy5oaWRlLCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dGhhdC5fcmVtb3ZlQ2xhc3MoIGV2ZW50RGF0YS5vbGRUYWIuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdFx0XCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cdFx0XHRcdHNob3coKTtcblx0XHRcdH0gKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIGV2ZW50RGF0YS5vbGRUYWIuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXHRcdFx0dG9IaWRlLmhpZGUoKTtcblx0XHRcdHNob3coKTtcblx0XHR9XG5cblx0XHR0b0hpZGUuYXR0ciggXCJhcmlhLWhpZGRlblwiLCBcInRydWVcIiApO1xuXHRcdGV2ZW50RGF0YS5vbGRUYWIuYXR0cigge1xuXHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwiZmFsc2VcIixcblx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcImZhbHNlXCJcblx0XHR9ICk7XG5cblx0XHQvLyBJZiB3ZSdyZSBzd2l0Y2hpbmcgdGFicywgcmVtb3ZlIHRoZSBvbGQgdGFiIGZyb20gdGhlIHRhYiBvcmRlci5cblx0XHQvLyBJZiB3ZSdyZSBvcGVuaW5nIGZyb20gY29sbGFwc2VkIHN0YXRlLCByZW1vdmUgdGhlIHByZXZpb3VzIHRhYiBmcm9tIHRoZSB0YWIgb3JkZXIuXG5cdFx0Ly8gSWYgd2UncmUgY29sbGFwc2luZywgdGhlbiBrZWVwIHRoZSBjb2xsYXBzaW5nIHRhYiBpbiB0aGUgdGFiIG9yZGVyLlxuXHRcdGlmICggdG9TaG93Lmxlbmd0aCAmJiB0b0hpZGUubGVuZ3RoICkge1xuXHRcdFx0ZXZlbnREYXRhLm9sZFRhYi5hdHRyKCBcInRhYkluZGV4XCIsIC0xICk7XG5cdFx0fSBlbHNlIGlmICggdG9TaG93Lmxlbmd0aCApIHtcblx0XHRcdHRoaXMudGFicy5maWx0ZXIoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRyZXR1cm4gJCggdGhpcyApLmF0dHIoIFwidGFiSW5kZXhcIiApID09PSAwO1xuXHRcdFx0fSApXG5cdFx0XHRcdC5hdHRyKCBcInRhYkluZGV4XCIsIC0xICk7XG5cdFx0fVxuXG5cdFx0dG9TaG93LmF0dHIoIFwiYXJpYS1oaWRkZW5cIiwgXCJmYWxzZVwiICk7XG5cdFx0ZXZlbnREYXRhLm5ld1RhYi5hdHRyKCB7XG5cdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHR0YWJJbmRleDogMFxuXHRcdH0gKTtcblx0fSxcblxuXHRfYWN0aXZhdGU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHR2YXIgYW5jaG9yLFxuXHRcdFx0YWN0aXZlID0gdGhpcy5fZmluZEFjdGl2ZSggaW5kZXggKTtcblxuXHRcdC8vIFRyeWluZyB0byBhY3RpdmF0ZSB0aGUgYWxyZWFkeSBhY3RpdmUgcGFuZWxcblx0XHRpZiAoIGFjdGl2ZVsgMCBdID09PSB0aGlzLmFjdGl2ZVsgMCBdICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIFRyeWluZyB0byBjb2xsYXBzZSwgc2ltdWxhdGUgYSBjbGljayBvbiB0aGUgY3VycmVudCBhY3RpdmUgaGVhZGVyXG5cdFx0aWYgKCAhYWN0aXZlLmxlbmd0aCApIHtcblx0XHRcdGFjdGl2ZSA9IHRoaXMuYWN0aXZlO1xuXHRcdH1cblxuXHRcdGFuY2hvciA9IGFjdGl2ZS5maW5kKCBcIi51aS10YWJzLWFuY2hvclwiIClbIDAgXTtcblx0XHR0aGlzLl9ldmVudEhhbmRsZXIoIHtcblx0XHRcdHRhcmdldDogYW5jaG9yLFxuXHRcdFx0Y3VycmVudFRhcmdldDogYW5jaG9yLFxuXHRcdFx0cHJldmVudERlZmF1bHQ6ICQubm9vcFxuXHRcdH0gKTtcblx0fSxcblxuXHRfZmluZEFjdGl2ZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHJldHVybiBpbmRleCA9PT0gZmFsc2UgPyAkKCkgOiB0aGlzLnRhYnMuZXEoIGluZGV4ICk7XG5cdH0sXG5cblx0X2dldEluZGV4OiBmdW5jdGlvbiggaW5kZXggKSB7XG5cblx0XHQvLyBtZXRhLWZ1bmN0aW9uIHRvIGdpdmUgdXNlcnMgb3B0aW9uIHRvIHByb3ZpZGUgYSBocmVmIHN0cmluZyBpbnN0ZWFkIG9mIGEgbnVtZXJpY2FsIGluZGV4LlxuXHRcdGlmICggdHlwZW9mIGluZGV4ID09PSBcInN0cmluZ1wiICkge1xuXHRcdFx0aW5kZXggPSB0aGlzLmFuY2hvcnMuaW5kZXgoIHRoaXMuYW5jaG9ycy5maWx0ZXIoIFwiW2hyZWYkPSdcIiArXG5cdFx0XHRcdCQuZXNjYXBlU2VsZWN0b3IoIGluZGV4ICkgKyBcIiddXCIgKSApO1xuXHRcdH1cblxuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfZGVzdHJveTogZnVuY3Rpb24oKSB7XG5cdFx0aWYgKCB0aGlzLnhociApIHtcblx0XHRcdHRoaXMueGhyLmFib3J0KCk7XG5cdFx0fVxuXG5cdFx0dGhpcy50YWJsaXN0XG5cdFx0XHQucmVtb3ZlQXR0ciggXCJyb2xlXCIgKVxuXHRcdFx0Lm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApO1xuXG5cdFx0dGhpcy5hbmNob3JzXG5cdFx0XHQucmVtb3ZlQXR0ciggXCJyb2xlIHRhYkluZGV4XCIgKVxuXHRcdFx0LnJlbW92ZVVuaXF1ZUlkKCk7XG5cblx0XHR0aGlzLnRhYnMuYWRkKCB0aGlzLnBhbmVscyApLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0aWYgKCAkLmRhdGEoIHRoaXMsIFwidWktdGFicy1kZXN0cm95XCIgKSApIHtcblx0XHRcdFx0JCggdGhpcyApLnJlbW92ZSgpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0JCggdGhpcyApLnJlbW92ZUF0dHIoIFwicm9sZSB0YWJJbmRleCBcIiArXG5cdFx0XHRcdFx0XCJhcmlhLWxpdmUgYXJpYS1idXN5IGFyaWEtc2VsZWN0ZWQgYXJpYS1sYWJlbGxlZGJ5IGFyaWEtaGlkZGVuIGFyaWEtZXhwYW5kZWRcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblxuXHRcdHRoaXMudGFicy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdHZhciBsaSA9ICQoIHRoaXMgKSxcblx0XHRcdFx0cHJldiA9IGxpLmRhdGEoIFwidWktdGFicy1hcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRcdGlmICggcHJldiApIHtcblx0XHRcdFx0bGlcblx0XHRcdFx0XHQuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIsIHByZXYgKVxuXHRcdFx0XHRcdC5yZW1vdmVEYXRhKCBcInVpLXRhYnMtYXJpYS1jb250cm9sc1wiICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRsaS5yZW1vdmVBdHRyKCBcImFyaWEtY29udHJvbHNcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblxuXHRcdHRoaXMucGFuZWxzLnNob3coKTtcblxuXHRcdGlmICggdGhpcy5vcHRpb25zLmhlaWdodFN0eWxlICE9PSBcImNvbnRlbnRcIiApIHtcblx0XHRcdHRoaXMucGFuZWxzLmNzcyggXCJoZWlnaHRcIiwgXCJcIiApO1xuXHRcdH1cblx0fSxcblxuXHRlbmFibGU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHR2YXIgZGlzYWJsZWQgPSB0aGlzLm9wdGlvbnMuZGlzYWJsZWQ7XG5cdFx0aWYgKCBkaXNhYmxlZCA9PT0gZmFsc2UgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0aWYgKCBpbmRleCA9PT0gdW5kZWZpbmVkICkge1xuXHRcdFx0ZGlzYWJsZWQgPSBmYWxzZTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0aW5kZXggPSB0aGlzLl9nZXRJbmRleCggaW5kZXggKTtcblx0XHRcdGlmICggQXJyYXkuaXNBcnJheSggZGlzYWJsZWQgKSApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSAkLm1hcCggZGlzYWJsZWQsIGZ1bmN0aW9uKCBudW0gKSB7XG5cdFx0XHRcdFx0cmV0dXJuIG51bSAhPT0gaW5kZXggPyBudW0gOiBudWxsO1xuXHRcdFx0XHR9ICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRkaXNhYmxlZCA9ICQubWFwKCB0aGlzLnRhYnMsIGZ1bmN0aW9uKCBsaSwgbnVtICkge1xuXHRcdFx0XHRcdHJldHVybiBudW0gIT09IGluZGV4ID8gbnVtIDogbnVsbDtcblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXHRcdH1cblx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggZGlzYWJsZWQgKTtcblx0fSxcblxuXHRkaXNhYmxlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0dmFyIGRpc2FibGVkID0gdGhpcy5vcHRpb25zLmRpc2FibGVkO1xuXHRcdGlmICggZGlzYWJsZWQgPT09IHRydWUgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0aWYgKCBpbmRleCA9PT0gdW5kZWZpbmVkICkge1xuXHRcdFx0ZGlzYWJsZWQgPSB0cnVlO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbmRleCA9IHRoaXMuX2dldEluZGV4KCBpbmRleCApO1xuXHRcdFx0aWYgKCAkLmluQXJyYXkoIGluZGV4LCBkaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBBcnJheS5pc0FycmF5KCBkaXNhYmxlZCApICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9ICQubWVyZ2UoIFsgaW5kZXggXSwgZGlzYWJsZWQgKS5zb3J0KCk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRkaXNhYmxlZCA9IFsgaW5kZXggXTtcblx0XHRcdH1cblx0XHR9XG5cdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIGRpc2FibGVkICk7XG5cdH0sXG5cblx0bG9hZDogZnVuY3Rpb24oIGluZGV4LCBldmVudCApIHtcblx0XHRpbmRleCA9IHRoaXMuX2dldEluZGV4KCBpbmRleCApO1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdHRhYiA9IHRoaXMudGFicy5lcSggaW5kZXggKSxcblx0XHRcdGFuY2hvciA9IHRhYi5maW5kKCBcIi51aS10YWJzLWFuY2hvclwiICksXG5cdFx0XHRwYW5lbCA9IHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0YWIgKSxcblx0XHRcdGV2ZW50RGF0YSA9IHtcblx0XHRcdFx0dGFiOiB0YWIsXG5cdFx0XHRcdHBhbmVsOiBwYW5lbFxuXHRcdFx0fSxcblx0XHRcdGNvbXBsZXRlID0gZnVuY3Rpb24oIGpxWEhSLCBzdGF0dXMgKSB7XG5cdFx0XHRcdGlmICggc3RhdHVzID09PSBcImFib3J0XCIgKSB7XG5cdFx0XHRcdFx0dGhhdC5wYW5lbHMuc3RvcCggZmFsc2UsIHRydWUgKTtcblx0XHRcdFx0fVxuXG5cdFx0XHRcdHRoYXQuX3JlbW92ZUNsYXNzKCB0YWIsIFwidWktdGFicy1sb2FkaW5nXCIgKTtcblx0XHRcdFx0cGFuZWwucmVtb3ZlQXR0ciggXCJhcmlhLWJ1c3lcIiApO1xuXG5cdFx0XHRcdGlmICgganFYSFIgPT09IHRoYXQueGhyICkge1xuXHRcdFx0XHRcdGRlbGV0ZSB0aGF0Lnhocjtcblx0XHRcdFx0fVxuXHRcdFx0fTtcblxuXHRcdC8vIE5vdCByZW1vdGVcblx0XHRpZiAoIHRoaXMuX2lzTG9jYWwoIGFuY2hvclsgMCBdICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0dGhpcy54aHIgPSAkLmFqYXgoIHRoaXMuX2FqYXhTZXR0aW5ncyggYW5jaG9yLCBldmVudCwgZXZlbnREYXRhICkgKTtcblxuXHRcdC8vIFN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0Ly8galF1ZXJ5IDwxLjggcmV0dXJucyBmYWxzZSBpZiB0aGUgcmVxdWVzdCBpcyBjYW5jZWxlZCBpbiBiZWZvcmVTZW5kLFxuXHRcdC8vIGJ1dCBhcyBvZiAxLjgsICQuYWpheCgpIGFsd2F5cyByZXR1cm5zIGEganFYSFIgb2JqZWN0LlxuXHRcdGlmICggdGhpcy54aHIgJiYgdGhpcy54aHIuc3RhdHVzVGV4dCAhPT0gXCJjYW5jZWxlZFwiICkge1xuXHRcdFx0dGhpcy5fYWRkQ2xhc3MoIHRhYiwgXCJ1aS10YWJzLWxvYWRpbmdcIiApO1xuXHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWJ1c3lcIiwgXCJ0cnVlXCIgKTtcblxuXHRcdFx0dGhpcy54aHJcblx0XHRcdFx0LmRvbmUoIGZ1bmN0aW9uKCByZXNwb25zZSwgc3RhdHVzLCBqcVhIUiApIHtcblxuXHRcdFx0XHRcdC8vIHN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0XHRcdFx0Ly8gaHR0cDovL2J1Z3MuanF1ZXJ5LmNvbS90aWNrZXQvMTE3Nzhcblx0XHRcdFx0XHRzZXRUaW1lb3V0KCBmdW5jdGlvbigpIHtcblx0XHRcdFx0XHRcdHBhbmVsLmh0bWwoIHJlc3BvbnNlICk7XG5cdFx0XHRcdFx0XHR0aGF0Ll90cmlnZ2VyKCBcImxvYWRcIiwgZXZlbnQsIGV2ZW50RGF0YSApO1xuXG5cdFx0XHRcdFx0XHRjb21wbGV0ZSgganFYSFIsIHN0YXR1cyApO1xuXHRcdFx0XHRcdH0sIDEgKTtcblx0XHRcdFx0fSApXG5cdFx0XHRcdC5mYWlsKCBmdW5jdGlvbigganFYSFIsIHN0YXR1cyApIHtcblxuXHRcdFx0XHRcdC8vIHN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0XHRcdFx0Ly8gaHR0cDovL2J1Z3MuanF1ZXJ5LmNvbS90aWNrZXQvMTE3Nzhcblx0XHRcdFx0XHRzZXRUaW1lb3V0KCBmdW5jdGlvbigpIHtcblx0XHRcdFx0XHRcdGNvbXBsZXRlKCBqcVhIUiwgc3RhdHVzICk7XG5cdFx0XHRcdFx0fSwgMSApO1xuXHRcdFx0XHR9ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9hamF4U2V0dGluZ3M6IGZ1bmN0aW9uKCBhbmNob3IsIGV2ZW50LCBldmVudERhdGEgKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXHRcdHJldHVybiB7XG5cblx0XHRcdC8vIFN1cHBvcnQ6IElFIDwxMSBvbmx5XG5cdFx0XHQvLyBTdHJpcCBhbnkgaGFzaCB0aGF0IGV4aXN0cyB0byBwcmV2ZW50IGVycm9ycyB3aXRoIHRoZSBBamF4IHJlcXVlc3Rcblx0XHRcdHVybDogYW5jaG9yLmF0dHIoIFwiaHJlZlwiICkucmVwbGFjZSggLyMuKiQvLCBcIlwiICksXG5cdFx0XHRiZWZvcmVTZW5kOiBmdW5jdGlvbigganFYSFIsIHNldHRpbmdzICkge1xuXHRcdFx0XHRyZXR1cm4gdGhhdC5fdHJpZ2dlciggXCJiZWZvcmVMb2FkXCIsIGV2ZW50LFxuXHRcdFx0XHRcdCQuZXh0ZW5kKCB7IGpxWEhSOiBqcVhIUiwgYWpheFNldHRpbmdzOiBzZXR0aW5ncyB9LCBldmVudERhdGEgKSApO1xuXHRcdFx0fVxuXHRcdH07XG5cdH0sXG5cblx0X2dldFBhbmVsRm9yVGFiOiBmdW5jdGlvbiggdGFiICkge1xuXHRcdHZhciBpZCA9ICQoIHRhYiApLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICk7XG5cdFx0cmV0dXJuIHRoaXMuZWxlbWVudC5maW5kKCB0aGlzLl9zYW5pdGl6ZVNlbGVjdG9yKCBcIiNcIiArIGlkICkgKTtcblx0fVxufSApO1xuXG4vLyBERVBSRUNBVEVEXG4vLyBUT0RPOiBTd2l0Y2ggcmV0dXJuIGJhY2sgdG8gd2lkZ2V0IGRlY2xhcmF0aW9uIGF0IHRvcCBvZiBmaWxlIHdoZW4gdGhpcyBpcyByZW1vdmVkXG5pZiAoICQudWlCYWNrQ29tcGF0ICE9PSBmYWxzZSApIHtcblxuXHQvLyBCYWNrY29tcGF0IGZvciB1aS10YWIgY2xhc3MgKG5vdyB1aS10YWJzLXRhYilcblx0JC53aWRnZXQoIFwidWkudGFic1wiLCAkLnVpLnRhYnMsIHtcblx0XHRfcHJvY2Vzc1RhYnM6IGZ1bmN0aW9uKCkge1xuXHRcdFx0dGhpcy5fc3VwZXJBcHBseSggYXJndW1lbnRzICk7XG5cdFx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy50YWJzLCBcInVpLXRhYlwiICk7XG5cdFx0fVxuXHR9ICk7XG59XG5cbnJldHVybiAkLnVpLnRhYnM7XG5cbn0gKTtcbiIsIi8qISBucG0uaW0vb2JqZWN0LWZpdC1pbWFnZXMgMy4yLjQgKi9cbid1c2Ugc3RyaWN0JztcblxudmFyIE9GSSA9ICdiZnJlZC1pdDpvYmplY3QtZml0LWltYWdlcyc7XG52YXIgcHJvcFJlZ2V4ID0gLyhvYmplY3QtZml0fG9iamVjdC1wb3NpdGlvbilcXHMqOlxccyooWy0uXFx3XFxzJV0rKS9nO1xudmFyIHRlc3RJbWcgPSB0eXBlb2YgSW1hZ2UgPT09ICd1bmRlZmluZWQnID8ge3N0eWxlOiB7J29iamVjdC1wb3NpdGlvbic6IDF9fSA6IG5ldyBJbWFnZSgpO1xudmFyIHN1cHBvcnRzT2JqZWN0Rml0ID0gJ29iamVjdC1maXQnIGluIHRlc3RJbWcuc3R5bGU7XG52YXIgc3VwcG9ydHNPYmplY3RQb3NpdGlvbiA9ICdvYmplY3QtcG9zaXRpb24nIGluIHRlc3RJbWcuc3R5bGU7XG52YXIgc3VwcG9ydHNPRkkgPSAnYmFja2dyb3VuZC1zaXplJyBpbiB0ZXN0SW1nLnN0eWxlO1xudmFyIHN1cHBvcnRzQ3VycmVudFNyYyA9IHR5cGVvZiB0ZXN0SW1nLmN1cnJlbnRTcmMgPT09ICdzdHJpbmcnO1xudmFyIG5hdGl2ZUdldEF0dHJpYnV0ZSA9IHRlc3RJbWcuZ2V0QXR0cmlidXRlO1xudmFyIG5hdGl2ZVNldEF0dHJpYnV0ZSA9IHRlc3RJbWcuc2V0QXR0cmlidXRlO1xudmFyIGF1dG9Nb2RlRW5hYmxlZCA9IGZhbHNlO1xuXG5mdW5jdGlvbiBjcmVhdGVQbGFjZWhvbGRlcih3LCBoKSB7XG5cdHJldHVybiAoXCJkYXRhOmltYWdlL3N2Zyt4bWwsJTNDc3ZnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zycgd2lkdGg9J1wiICsgdyArIFwiJyBoZWlnaHQ9J1wiICsgaCArIFwiJyUzRSUzQy9zdmclM0VcIik7XG59XG5cbmZ1bmN0aW9uIHBvbHlmaWxsQ3VycmVudFNyYyhlbCkge1xuXHRpZiAoZWwuc3Jjc2V0ICYmICFzdXBwb3J0c0N1cnJlbnRTcmMgJiYgd2luZG93LnBpY3R1cmVmaWxsKSB7XG5cdFx0dmFyIHBmID0gd2luZG93LnBpY3R1cmVmaWxsLl87XG5cdFx0Ly8gcGFyc2Ugc3Jjc2V0IHdpdGggcGljdHVyZWZpbGwgd2hlcmUgY3VycmVudFNyYyBpc24ndCBhdmFpbGFibGVcblx0XHRpZiAoIWVsW3BmLm5zXSB8fCAhZWxbcGYubnNdLmV2YWxlZCkge1xuXHRcdFx0Ly8gZm9yY2Ugc3luY2hyb25vdXMgc3Jjc2V0IHBhcnNpbmdcblx0XHRcdHBmLmZpbGxJbWcoZWwsIHtyZXNlbGVjdDogdHJ1ZX0pO1xuXHRcdH1cblxuXHRcdGlmICghZWxbcGYubnNdLmN1clNyYykge1xuXHRcdFx0Ly8gZm9yY2UgcGljdHVyZWZpbGwgdG8gcGFyc2Ugc3Jjc2V0XG5cdFx0XHRlbFtwZi5uc10uc3VwcG9ydGVkID0gZmFsc2U7XG5cdFx0XHRwZi5maWxsSW1nKGVsLCB7cmVzZWxlY3Q6IHRydWV9KTtcblx0XHR9XG5cblx0XHQvLyByZXRyaWV2ZSBwYXJzZWQgY3VycmVudFNyYywgaWYgYW55XG5cdFx0ZWwuY3VycmVudFNyYyA9IGVsW3BmLm5zXS5jdXJTcmMgfHwgZWwuc3JjO1xuXHR9XG59XG5cbmZ1bmN0aW9uIGdldFN0eWxlKGVsKSB7XG5cdHZhciBzdHlsZSA9IGdldENvbXB1dGVkU3R5bGUoZWwpLmZvbnRGYW1pbHk7XG5cdHZhciBwYXJzZWQ7XG5cdHZhciBwcm9wcyA9IHt9O1xuXHR3aGlsZSAoKHBhcnNlZCA9IHByb3BSZWdleC5leGVjKHN0eWxlKSkgIT09IG51bGwpIHtcblx0XHRwcm9wc1twYXJzZWRbMV1dID0gcGFyc2VkWzJdO1xuXHR9XG5cdHJldHVybiBwcm9wcztcbn1cblxuZnVuY3Rpb24gc2V0UGxhY2Vob2xkZXIoaW1nLCB3aWR0aCwgaGVpZ2h0KSB7XG5cdC8vIERlZmF1bHQ6IGZpbGwgd2lkdGgsIG5vIGhlaWdodFxuXHR2YXIgcGxhY2Vob2xkZXIgPSBjcmVhdGVQbGFjZWhvbGRlcih3aWR0aCB8fCAxLCBoZWlnaHQgfHwgMCk7XG5cblx0Ly8gT25seSBzZXQgcGxhY2Vob2xkZXIgaWYgaXQncyBkaWZmZXJlbnRcblx0aWYgKG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGltZywgJ3NyYycpICE9PSBwbGFjZWhvbGRlcikge1xuXHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGltZywgJ3NyYycsIHBsYWNlaG9sZGVyKTtcblx0fVxufVxuXG5mdW5jdGlvbiBvbkltYWdlUmVhZHkoaW1nLCBjYWxsYmFjaykge1xuXHQvLyBuYXR1cmFsV2lkdGggaXMgb25seSBhdmFpbGFibGUgd2hlbiB0aGUgaW1hZ2UgaGVhZGVycyBhcmUgbG9hZGVkLFxuXHQvLyB0aGlzIGxvb3Agd2lsbCBwb2xsIGl0IGV2ZXJ5IDEwMG1zLlxuXHRpZiAoaW1nLm5hdHVyYWxXaWR0aCkge1xuXHRcdGNhbGxiYWNrKGltZyk7XG5cdH0gZWxzZSB7XG5cdFx0c2V0VGltZW91dChvbkltYWdlUmVhZHksIDEwMCwgaW1nLCBjYWxsYmFjayk7XG5cdH1cbn1cblxuZnVuY3Rpb24gZml4T25lKGVsKSB7XG5cdHZhciBzdHlsZSA9IGdldFN0eWxlKGVsKTtcblx0dmFyIG9maSA9IGVsW09GSV07XG5cdHN0eWxlWydvYmplY3QtZml0J10gPSBzdHlsZVsnb2JqZWN0LWZpdCddIHx8ICdmaWxsJzsgLy8gZGVmYXVsdCB2YWx1ZVxuXG5cdC8vIEF2b2lkIHJ1bm5pbmcgd2hlcmUgdW5uZWNlc3NhcnksIHVubGVzcyBPRkkgaGFkIGFscmVhZHkgZG9uZSBpdHMgZGVlZFxuXHRpZiAoIW9maS5pbWcpIHtcblx0XHQvLyBmaWxsIGlzIHRoZSBkZWZhdWx0IGJlaGF2aW9yIHNvIG5vIGFjdGlvbiBpcyBuZWNlc3Nhcnlcblx0XHRpZiAoc3R5bGVbJ29iamVjdC1maXQnXSA9PT0gJ2ZpbGwnKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gV2hlcmUgb2JqZWN0LWZpdCBpcyBzdXBwb3J0ZWQgYW5kIG9iamVjdC1wb3NpdGlvbiBpc24ndCAoU2FmYXJpIDwgMTApXG5cdFx0aWYgKFxuXHRcdFx0IW9maS5za2lwVGVzdCAmJiAvLyB1bmxlc3MgdXNlciB3YW50cyB0byBhcHBseSByZWdhcmRsZXNzIG9mIGJyb3dzZXIgc3VwcG9ydFxuXHRcdFx0c3VwcG9ydHNPYmplY3RGaXQgJiYgLy8gaWYgYnJvd3NlciBhbHJlYWR5IHN1cHBvcnRzIG9iamVjdC1maXRcblx0XHRcdCFzdHlsZVsnb2JqZWN0LXBvc2l0aW9uJ10gLy8gdW5sZXNzIG9iamVjdC1wb3NpdGlvbiBpcyB1c2VkXG5cdFx0KSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9XG5cblx0Ly8ga2VlcCBhIGNsb25lIGluIG1lbW9yeSB3aGlsZSByZXNldHRpbmcgdGhlIG9yaWdpbmFsIHRvIGEgYmxhbmtcblx0aWYgKCFvZmkuaW1nKSB7XG5cdFx0b2ZpLmltZyA9IG5ldyBJbWFnZShlbC53aWR0aCwgZWwuaGVpZ2h0KTtcblx0XHRvZmkuaW1nLnNyY3NldCA9IG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY3NldFwiKSB8fCBlbC5zcmNzZXQ7XG5cdFx0b2ZpLmltZy5zcmMgPSBuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNcIikgfHwgZWwuc3JjO1xuXG5cdFx0Ly8gcHJlc2VydmUgZm9yIGFueSBmdXR1cmUgY2xvbmVOb2RlIGNhbGxzXG5cdFx0Ly8gaHR0cHM6Ly9naXRodWIuY29tL2JmcmVkLWl0L29iamVjdC1maXQtaW1hZ2VzL2lzc3Vlcy81M1xuXHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY1wiLCBlbC5zcmMpO1xuXHRcdGlmIChlbC5zcmNzZXQpIHtcblx0XHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY3NldFwiLCBlbC5zcmNzZXQpO1xuXHRcdH1cblxuXHRcdHNldFBsYWNlaG9sZGVyKGVsLCBlbC5uYXR1cmFsV2lkdGggfHwgZWwud2lkdGgsIGVsLm5hdHVyYWxIZWlnaHQgfHwgZWwuaGVpZ2h0KTtcblxuXHRcdC8vIHJlbW92ZSBzcmNzZXQgYmVjYXVzZSBpdCBvdmVycmlkZXMgc3JjXG5cdFx0aWYgKGVsLnNyY3NldCkge1xuXHRcdFx0ZWwuc3Jjc2V0ID0gJyc7XG5cdFx0fVxuXHRcdHRyeSB7XG5cdFx0XHRrZWVwU3JjVXNhYmxlKGVsKTtcblx0XHR9IGNhdGNoIChlcnIpIHtcblx0XHRcdGlmICh3aW5kb3cuY29uc29sZSkge1xuXHRcdFx0XHRjb25zb2xlLndhcm4oJ2h0dHBzOi8vYml0Lmx5L29maS1vbGQtYnJvd3NlcicpO1xuXHRcdFx0fVxuXHRcdH1cblx0fVxuXG5cdHBvbHlmaWxsQ3VycmVudFNyYyhvZmkuaW1nKTtcblxuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSBcInVybChcXFwiXCIgKyAoKG9maS5pbWcuY3VycmVudFNyYyB8fCBvZmkuaW1nLnNyYykucmVwbGFjZSgvXCIvZywgJ1xcXFxcIicpKSArIFwiXFxcIilcIjtcblx0ZWwuc3R5bGUuYmFja2dyb3VuZFBvc2l0aW9uID0gc3R5bGVbJ29iamVjdC1wb3NpdGlvbiddIHx8ICdjZW50ZXInO1xuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kUmVwZWF0ID0gJ25vLXJlcGVhdCc7XG5cdGVsLnN0eWxlLmJhY2tncm91bmRPcmlnaW4gPSAnY29udGVudC1ib3gnO1xuXG5cdGlmICgvc2NhbGUtZG93bi8udGVzdChzdHlsZVsnb2JqZWN0LWZpdCddKSkge1xuXHRcdG9uSW1hZ2VSZWFkeShvZmkuaW1nLCBmdW5jdGlvbiAoKSB7XG5cdFx0XHRpZiAob2ZpLmltZy5uYXR1cmFsV2lkdGggPiBlbC53aWR0aCB8fCBvZmkuaW1nLm5hdHVyYWxIZWlnaHQgPiBlbC5oZWlnaHQpIHtcblx0XHRcdFx0ZWwuc3R5bGUuYmFja2dyb3VuZFNpemUgPSAnY29udGFpbic7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRlbC5zdHlsZS5iYWNrZ3JvdW5kU2l6ZSA9ICdhdXRvJztcblx0XHRcdH1cblx0XHR9KTtcblx0fSBlbHNlIHtcblx0XHRlbC5zdHlsZS5iYWNrZ3JvdW5kU2l6ZSA9IHN0eWxlWydvYmplY3QtZml0J10ucmVwbGFjZSgnbm9uZScsICdhdXRvJykucmVwbGFjZSgnZmlsbCcsICcxMDAlIDEwMCUnKTtcblx0fVxuXG5cdG9uSW1hZ2VSZWFkeShvZmkuaW1nLCBmdW5jdGlvbiAoaW1nKSB7XG5cdFx0c2V0UGxhY2Vob2xkZXIoZWwsIGltZy5uYXR1cmFsV2lkdGgsIGltZy5uYXR1cmFsSGVpZ2h0KTtcblx0fSk7XG59XG5cbmZ1bmN0aW9uIGtlZXBTcmNVc2FibGUoZWwpIHtcblx0dmFyIGRlc2NyaXB0b3JzID0ge1xuXHRcdGdldDogZnVuY3Rpb24gZ2V0KHByb3ApIHtcblx0XHRcdHJldHVybiBlbFtPRkldLmltZ1twcm9wID8gcHJvcCA6ICdzcmMnXTtcblx0XHR9LFxuXHRcdHNldDogZnVuY3Rpb24gc2V0KHZhbHVlLCBwcm9wKSB7XG5cdFx0XHRlbFtPRkldLmltZ1twcm9wID8gcHJvcCA6ICdzcmMnXSA9IHZhbHVlO1xuXHRcdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZWwsIChcImRhdGEtb2ZpLVwiICsgcHJvcCksIHZhbHVlKTsgLy8gcHJlc2VydmUgZm9yIGFueSBmdXR1cmUgY2xvbmVOb2RlXG5cdFx0XHRmaXhPbmUoZWwpO1xuXHRcdFx0cmV0dXJuIHZhbHVlO1xuXHRcdH1cblx0fTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGVsLCAnc3JjJywgZGVzY3JpcHRvcnMpO1xuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZWwsICdjdXJyZW50U3JjJywge1xuXHRcdGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZGVzY3JpcHRvcnMuZ2V0KCdjdXJyZW50U3JjJyk7IH1cblx0fSk7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShlbCwgJ3NyY3NldCcsIHtcblx0XHRnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGRlc2NyaXB0b3JzLmdldCgnc3Jjc2V0Jyk7IH0sXG5cdFx0c2V0OiBmdW5jdGlvbiAoc3MpIHsgcmV0dXJuIGRlc2NyaXB0b3JzLnNldChzcywgJ3NyY3NldCcpOyB9XG5cdH0pO1xufVxuXG5mdW5jdGlvbiBoaWphY2tBdHRyaWJ1dGVzKCkge1xuXHRmdW5jdGlvbiBnZXRPZmlJbWFnZU1heWJlKGVsLCBuYW1lKSB7XG5cdFx0cmV0dXJuIGVsW09GSV0gJiYgZWxbT0ZJXS5pbWcgJiYgKG5hbWUgPT09ICdzcmMnIHx8IG5hbWUgPT09ICdzcmNzZXQnKSA/IGVsW09GSV0uaW1nIDogZWw7XG5cdH1cblx0aWYgKCFzdXBwb3J0c09iamVjdFBvc2l0aW9uKSB7XG5cdFx0SFRNTEltYWdlRWxlbWVudC5wcm90b3R5cGUuZ2V0QXR0cmlidXRlID0gZnVuY3Rpb24gKG5hbWUpIHtcblx0XHRcdHJldHVybiBuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChnZXRPZmlJbWFnZU1heWJlKHRoaXMsIG5hbWUpLCBuYW1lKTtcblx0XHR9O1xuXG5cdFx0SFRNTEltYWdlRWxlbWVudC5wcm90b3R5cGUuc2V0QXR0cmlidXRlID0gZnVuY3Rpb24gKG5hbWUsIHZhbHVlKSB7XG5cdFx0XHRyZXR1cm4gbmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZ2V0T2ZpSW1hZ2VNYXliZSh0aGlzLCBuYW1lKSwgbmFtZSwgU3RyaW5nKHZhbHVlKSk7XG5cdFx0fTtcblx0fVxufVxuXG5mdW5jdGlvbiBmaXgoaW1ncywgb3B0cykge1xuXHR2YXIgc3RhcnRBdXRvTW9kZSA9ICFhdXRvTW9kZUVuYWJsZWQgJiYgIWltZ3M7XG5cdG9wdHMgPSBvcHRzIHx8IHt9O1xuXHRpbWdzID0gaW1ncyB8fCAnaW1nJztcblxuXHRpZiAoKHN1cHBvcnRzT2JqZWN0UG9zaXRpb24gJiYgIW9wdHMuc2tpcFRlc3QpIHx8ICFzdXBwb3J0c09GSSkge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxuXG5cdC8vIHVzZSBpbWdzIGFzIGEgc2VsZWN0b3Igb3IganVzdCBzZWxlY3QgYWxsIGltYWdlc1xuXHRpZiAoaW1ncyA9PT0gJ2ltZycpIHtcblx0XHRpbWdzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoJ2ltZycpO1xuXHR9IGVsc2UgaWYgKHR5cGVvZiBpbWdzID09PSAnc3RyaW5nJykge1xuXHRcdGltZ3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKGltZ3MpO1xuXHR9IGVsc2UgaWYgKCEoJ2xlbmd0aCcgaW4gaW1ncykpIHtcblx0XHRpbWdzID0gW2ltZ3NdO1xuXHR9XG5cblx0Ly8gYXBwbHkgZml4IHRvIGFsbFxuXHRmb3IgKHZhciBpID0gMDsgaSA8IGltZ3MubGVuZ3RoOyBpKyspIHtcblx0XHRpbWdzW2ldW09GSV0gPSBpbWdzW2ldW09GSV0gfHwge1xuXHRcdFx0c2tpcFRlc3Q6IG9wdHMuc2tpcFRlc3Rcblx0XHR9O1xuXHRcdGZpeE9uZShpbWdzW2ldKTtcblx0fVxuXG5cdGlmIChzdGFydEF1dG9Nb2RlKSB7XG5cdFx0ZG9jdW1lbnQuYm9keS5hZGRFdmVudExpc3RlbmVyKCdsb2FkJywgZnVuY3Rpb24gKGUpIHtcblx0XHRcdGlmIChlLnRhcmdldC50YWdOYW1lID09PSAnSU1HJykge1xuXHRcdFx0XHRmaXgoZS50YXJnZXQsIHtcblx0XHRcdFx0XHRza2lwVGVzdDogb3B0cy5za2lwVGVzdFxuXHRcdFx0XHR9KTtcblx0XHRcdH1cblx0XHR9LCB0cnVlKTtcblx0XHRhdXRvTW9kZUVuYWJsZWQgPSB0cnVlO1xuXHRcdGltZ3MgPSAnaW1nJzsgLy8gcmVzZXQgdG8gYSBnZW5lcmljIHNlbGVjdG9yIGZvciB3YXRjaE1RXG5cdH1cblxuXHQvLyBpZiByZXF1ZXN0ZWQsIHdhdGNoIG1lZGlhIHF1ZXJpZXMgZm9yIG9iamVjdC1maXQgY2hhbmdlXG5cdGlmIChvcHRzLndhdGNoTVEpIHtcblx0XHR3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgZml4LmJpbmQobnVsbCwgaW1ncywge1xuXHRcdFx0c2tpcFRlc3Q6IG9wdHMuc2tpcFRlc3Rcblx0XHR9KSk7XG5cdH1cbn1cblxuZml4LnN1cHBvcnRzT2JqZWN0Rml0ID0gc3VwcG9ydHNPYmplY3RGaXQ7XG5maXguc3VwcG9ydHNPYmplY3RQb3NpdGlvbiA9IHN1cHBvcnRzT2JqZWN0UG9zaXRpb247XG5cbmhpamFja0F0dHJpYnV0ZXMoKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmaXg7XG4iLCJleHBvcnQgY29uc3QgY2hlY2tCZWhhdmlvciA9IChiZWhhdmlvcj86IHN0cmluZyk6IGJlaGF2aW9yIGlzIHVuZGVmaW5lZCB8IFNjcm9sbEJlaGF2aW9yID0+IHtcbiAgICByZXR1cm4gYmVoYXZpb3IgPT09IHVuZGVmaW5lZCB8fCBiZWhhdmlvciA9PT0gXCJhdXRvXCIgfHwgYmVoYXZpb3IgPT09IFwiaW5zdGFudFwiIHx8IGJlaGF2aW9yID09PSBcInNtb290aFwiO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGVsZW1lbnRTY3JvbGxYWSh0aGlzOiBFbGVtZW50LCB4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2Nyb2xsTGVmdCA9IHg7XG4gICAgdGhpcy5zY3JvbGxUb3AgPSB5O1xufVxuXG5leHBvcnQgY29uc3QgZmFpbGVkRXhlY3V0ZSA9IChtZXRob2Q6IHN0cmluZywgb2JqZWN0OiBzdHJpbmcsIHJlYXNvbiA9IFwiY2Fubm90IGNvbnZlcnQgdG8gZGljdGlvbmFyeS5cIik6IHN0cmluZyA9PlxuICAgIGBGYWlsZWQgdG8gZXhlY3V0ZSAnJHttZXRob2R9JyBvbiAnJHtvYmplY3R9JzogJHtyZWFzb259YDtcblxuZXhwb3J0IGNvbnN0IGZhaWxlZEV4ZWN1dGVJbnZhbGlkRW51bVZhbHVlID0gKG1ldGhvZDogc3RyaW5nLCBvYmplY3Q6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHN0cmluZyA9PlxuICAgIGZhaWxlZEV4ZWN1dGUobWV0aG9kLCBvYmplY3QsIGBUaGUgcHJvdmlkZWQgdmFsdWUgJyR7dmFsdWV9JyBpcyBub3QgYSB2YWxpZCBlbnVtIHZhbHVlIG9mIHR5cGUgU2Nyb2xsQmVoYXZpb3IuYCk7XG5cbmludGVyZmFjZSBCYWNrdXBNZXRob2Qge1xuICAgIDxLIGV4dGVuZHMga2V5b2YgRWxlbWVudD4ocHJvdG86IEVsZW1lbnQsIG1ldGhvZDogSyk6IEVsZW1lbnRbS10gfCB1bmRlZmluZWQ7XG4gICAgPEsgZXh0ZW5kcyBrZXlvZiBFbGVtZW50Pihwcm90bzogRWxlbWVudCwgbWV0aG9kOiBLLCBmYWxsYmFjazogdW5rbm93bik6IEVsZW1lbnRbS107XG4gICAgPEsgZXh0ZW5kcyBrZXlvZiBXaW5kb3c+KHByb3RvOiBXaW5kb3csIG1ldGhvZDogSyk6IFdpbmRvd1tLXSB8IHVuZGVmaW5lZDtcbiAgICA8SyBleHRlbmRzIGtleW9mIFdpbmRvdz4ocHJvdG86IFdpbmRvdywgbWV0aG9kOiBLLCBmYWxsYmFjazogdW5rbm93bik6IFdpbmRvd1tLXTtcbn1cblxuLyogZXNsaW50LWRpc2FibGUgKi9cbmV4cG9ydCBjb25zdCBiYWNrdXBNZXRob2Q6IEJhY2t1cE1ldGhvZCA9IChwcm90bzogYW55LCBtZXRob2Q6IHN0cmluZywgZmFsbGJhY2s/OiB1bmtub3duKSA9PiB7XG4gICAgY29uc3QgYmFja3VwID0gYF9fU0VBTUxFU1MuQkFDS1VQJCR7bWV0aG9kfWA7XG5cbiAgICBpZiAoIXByb3RvW2JhY2t1cF0gJiYgcHJvdG9bbWV0aG9kXSAmJiAhcHJvdG9bbWV0aG9kXT8uX19pc1BvbHlmaWxsKSB7XG4gICAgICAgIHByb3RvW2JhY2t1cF0gPSBwcm90b1ttZXRob2RdO1xuICAgIH1cblxuICAgIHJldHVybiBwcm90b1tiYWNrdXBdIHx8IGZhbGxiYWNrO1xufTtcbi8qIGVzbGludC1lbmFibGUgKi9cblxuZXhwb3J0IGNvbnN0IGlzT2JqZWN0ID0gKHZhbHVlOiB1bmtub3duKTogYm9vbGVhbiA9PiB7XG4gICAgY29uc3QgdHlwZSA9IHR5cGVvZiB2YWx1ZTtcbiAgICByZXR1cm4gdmFsdWUgIT09IG51bGwgJiYgKHR5cGUgPT09IFwib2JqZWN0XCIgfHwgdHlwZSA9PT0gXCJmdW5jdGlvblwiKTtcbn07XG5cbmV4cG9ydCBjb25zdCBpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkID0gKCk6IGJvb2xlYW4gPT4gXCJzY3JvbGxCZWhhdmlvclwiIGluIHdpbmRvdy5kb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGU7XG5cbmV4cG9ydCBjb25zdCBtYXJrUG9seWZpbGwgPSAobWV0aG9kOiAoKSA9PiB2b2lkKTogdm9pZCA9PiB7XG4gICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KG1ldGhvZCwgXCJfX2lzUG9seWZpbGxcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07XG5cbnR5cGUgUHJvdG90eXBlID0gdHlwZW9mIEhUTUxFbGVtZW50LnByb3RvdHlwZSB8IHR5cGVvZiBTVkdFbGVtZW50LnByb3RvdHlwZSB8IHR5cGVvZiBFbGVtZW50LnByb3RvdHlwZTtcblxuZXhwb3J0IGNvbnN0IG1vZGlmeVByb3RvdHlwZXMgPSA8VCBleHRlbmRzIFwic2Nyb2xsXCIgfCBcInNjcm9sbFRvXCIgfCBcInNjcm9sbEJ5XCIgfCBcInNjcm9sbEludG9WaWV3XCI+KFxuICAgIHByb3A6IFQsXG4gICAgZnVuYzogUHJvdG90eXBlW1RdLFxuKTogdm9pZCA9PiB7XG4gICAgbWFya1BvbHlmaWxsKGZ1bmMpO1xuICAgIFtIVE1MRWxlbWVudC5wcm90b3R5cGUsIFNWR0VsZW1lbnQucHJvdG90eXBlLCBFbGVtZW50LnByb3RvdHlwZV0uZm9yRWFjaCgocHJvdG90eXBlKSA9PiB7XG4gICAgICAgIGJhY2t1cE1ldGhvZChwcm90b3R5cGUsIHByb3ApO1xuICAgICAgICBwcm90b3R5cGVbcHJvcF0gPSBmdW5jO1xuICAgIH0pO1xufTtcblxuLyoqXG4gKiAtIE9uIENocm9tZSBhbmQgRmlyZWZveCwgZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCB3aWxsIHJldHVybiB0aGUgPGh0bWw+IGVsZW1lbnQuXG4gKiAtIFNhZmFyaSwgZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCB3aWxsIHJldHVybiB0aGUgPGJvZHk+IGVsZW1lbnQuXG4gKiAtIE9uIEVkZ2UsIGRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgd2lsbCByZXR1cm4gdGhlIDxib2R5PiBlbGVtZW50LlxuICogLSBJRTExIGRvZXMgbm90IHN1cHBvcnQgZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCwgYnV0IHlvdSBjYW4gYXNzdW1lIGl0cyA8aHRtbD4uXG4gKi9cbmV4cG9ydCBjb25zdCBzY3JvbGxpbmdFbGVtZW50ID0gKGVsZW1lbnQ6IEVsZW1lbnQpOiBFbGVtZW50ID0+XG4gICAgZWxlbWVudC5vd25lckRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgfHwgZWxlbWVudC5vd25lckRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcbiIsImV4cG9ydCBpbnRlcmZhY2UgSVNjcm9sbENvbmZpZyB7XG4gICAgcmVhZG9ubHkgZHVyYXRpb24/OiBudW1iZXI7XG4gICAgcmVhZG9ubHkgdGltaW5nRnVuYz86IChrOiBudW1iZXIpID0+IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBJQ29udGV4dCBleHRlbmRzIElTY3JvbGxDb25maWcge1xuICAgIHJlYWRvbmx5IHRpbWVTdGFtcDogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHN0YXJ0WDogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHN0YXJ0WTogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHRhcmdldFg6IG51bWJlcjtcbiAgICByZWFkb25seSB0YXJnZXRZOiBudW1iZXI7XG4gICAgcmVhZG9ubHkgbWV0aG9kOiAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHZvaWQ7XG4gICAgcmVhZG9ubHkgY2FsbGJhY2s6ICgpID0+IHZvaWQ7XG4gICAgcmFmSWQ6IG51bWJlcjtcbn1cblxuY29uc3QgZWFzZSA9IChrOiBudW1iZXIpID0+IHtcbiAgICByZXR1cm4gMC41ICogKDEgLSBNYXRoLmNvcyhNYXRoLlBJICogaykpO1xufTtcblxuZXhwb3J0IGNvbnN0IG5vdyA9ICgpOiBudW1iZXIgPT4gd2luZG93LnBlcmZvcm1hbmNlPy5ub3c/LigpID8/IHdpbmRvdy5EYXRlLm5vdygpO1xuXG5jb25zdCBEVVJBVElPTiA9IDUwMDtcblxuZXhwb3J0IGNvbnN0IHN0ZXAgPSAoY29udGV4dDogSUNvbnRleHQpOiB2b2lkID0+IHtcbiAgICBjb25zdCBjdXJyZW50VGltZSA9IG5vdygpO1xuXG4gICAgY29uc3QgZWxhcHNlZCA9IChjdXJyZW50VGltZSAtIGNvbnRleHQudGltZVN0YW1wKSAvIChjb250ZXh0LmR1cmF0aW9uIHx8IERVUkFUSU9OKTtcbiAgICBpZiAoZWxhcHNlZCA+IDEpIHtcbiAgICAgICAgY29udGV4dC5tZXRob2QoY29udGV4dC50YXJnZXRYLCBjb250ZXh0LnRhcmdldFkpO1xuICAgICAgICBjb250ZXh0LmNhbGxiYWNrKCk7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgdmFsdWUgPSAoY29udGV4dC50aW1pbmdGdW5jIHx8IGVhc2UpKGVsYXBzZWQpO1xuXG4gICAgY29uc3QgY3VycmVudFggPSBjb250ZXh0LnN0YXJ0WCArIChjb250ZXh0LnRhcmdldFggLSBjb250ZXh0LnN0YXJ0WCkgKiB2YWx1ZTtcbiAgICBjb25zdCBjdXJyZW50WSA9IGNvbnRleHQuc3RhcnRZICsgKGNvbnRleHQudGFyZ2V0WSAtIGNvbnRleHQuc3RhcnRZKSAqIHZhbHVlO1xuXG4gICAgY29udGV4dC5tZXRob2QoY3VycmVudFgsIGN1cnJlbnRZKTtcblxuICAgIGNvbnRleHQucmFmSWQgPSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgICAgc3RlcChjb250ZXh0KTtcbiAgICB9KTtcbn07XG4iLCJpbXBvcnQge1xuICAgIGJhY2t1cE1ldGhvZCxcbiAgICBjaGVja0JlaGF2aW9yLFxuICAgIGVsZW1lbnRTY3JvbGxYWSxcbiAgICBmYWlsZWRFeGVjdXRlLFxuICAgIGZhaWxlZEV4ZWN1dGVJbnZhbGlkRW51bVZhbHVlLFxuICAgIGlzT2JqZWN0LFxuICAgIHNjcm9sbGluZ0VsZW1lbnQsXG59IGZyb20gXCIuL2NvbW1vbi5qc1wiO1xuaW1wb3J0IHR5cGUgeyBJQ29udGV4dCwgSVNjcm9sbENvbmZpZyB9IGZyb20gXCIuL3Njcm9sbC1zdGVwXCI7XG5pbXBvcnQgeyBub3csIHN0ZXAgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcC5qc1wiO1xuXG4vLyBodHRwczovL2RyYWZ0cy5jc3N3Zy5vcmcvY3Nzb20tdmlldy8jbm9ybWFsaXplLW5vbi1maW5pdGUtdmFsdWVzXG5jb25zdCBub25GaW5pdGUgPSAodmFsdWU6IHVua25vd24pOiBudW1iZXIgPT4ge1xuICAgIGlmICghaXNGaW5pdGUodmFsdWUgYXMgbnVtYmVyKSkge1xuICAgICAgICByZXR1cm4gMDtcbiAgICB9XG4gICAgcmV0dXJuIE51bWJlcih2YWx1ZSk7XG59O1xuXG5jb25zdCBpc0Nvbm5lY3RlZCA9IChub2RlOiBOb2RlKSA9PiB7XG4gICAgcmV0dXJuIChcbiAgICAgICAgbm9kZS5pc0Nvbm5lY3RlZCA/P1xuICAgICAgICAoIW5vZGUub3duZXJEb2N1bWVudCB8fFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWJpdHdpc2VcbiAgICAgICAgICAgICEobm9kZS5vd25lckRvY3VtZW50LmNvbXBhcmVEb2N1bWVudFBvc2l0aW9uKG5vZGUpICYgLyoqIERPQ1VNRU5UX1BPU0lUSU9OX0RJU0NPTk5FQ1RFRCAqLyAxKSlcbiAgICApO1xufTtcblxuY29uc3Qgc2Nyb2xsV2l0aE9wdGlvbnMgPSAoZWxlbWVudDogRWxlbWVudCwgb3B0aW9uczogUmVhZG9ubHk8U2Nyb2xsVG9PcHRpb25zPiwgY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQgPT4ge1xuICAgIGlmICghaXNDb25uZWN0ZWQoZWxlbWVudCkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHN0YXJ0WCA9IGVsZW1lbnQuc2Nyb2xsTGVmdDtcbiAgICBjb25zdCBzdGFydFkgPSBlbGVtZW50LnNjcm9sbFRvcDtcblxuICAgIGNvbnN0IHRhcmdldFggPSBub25GaW5pdGUob3B0aW9ucy5sZWZ0ID8/IHN0YXJ0WCk7XG4gICAgY29uc3QgdGFyZ2V0WSA9IG5vbkZpbml0ZShvcHRpb25zLnRvcCA/PyBzdGFydFkpO1xuXG4gICAgaWYgKHRhcmdldFggPT09IHN0YXJ0WCAmJiB0YXJnZXRZID09PSBzdGFydFkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGZhbGxiYWNrID0gYmFja3VwTWV0aG9kKEhUTUxFbGVtZW50LnByb3RvdHlwZSwgXCJzY3JvbGxcIiwgZWxlbWVudFNjcm9sbFhZKTtcbiAgICBjb25zdCBtZXRob2QgPSBiYWNrdXBNZXRob2QoT2JqZWN0LmdldFByb3RvdHlwZU9mKGVsZW1lbnQpIGFzIEVsZW1lbnQsIFwic2Nyb2xsXCIsIGZhbGxiYWNrKS5iaW5kKGVsZW1lbnQpO1xuXG4gICAgaWYgKG9wdGlvbnMuYmVoYXZpb3IgIT09IFwic21vb3RoXCIpIHtcbiAgICAgICAgbWV0aG9kKHRhcmdldFgsIHRhcmdldFkpO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcmVtb3ZlRXZlbnRMaXN0ZW5lciA9ICgpID0+IHtcbiAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJ3aGVlbFwiLCBjYW5jZWxTY3JvbGwpO1xuICAgICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInRvdWNobW92ZVwiLCBjYW5jZWxTY3JvbGwpO1xuICAgIH07XG5cbiAgICBjb25zdCBjb250ZXh0OiBJQ29udGV4dCA9IHtcbiAgICAgICAgLi4uY29uZmlnLFxuICAgICAgICB0aW1lU3RhbXA6IG5vdygpLFxuICAgICAgICBzdGFydFgsXG4gICAgICAgIHN0YXJ0WSxcbiAgICAgICAgdGFyZ2V0WCxcbiAgICAgICAgdGFyZ2V0WSxcbiAgICAgICAgcmFmSWQ6IDAsXG4gICAgICAgIG1ldGhvZCxcbiAgICAgICAgY2FsbGJhY2s6IHJlbW92ZUV2ZW50TGlzdGVuZXIsXG4gICAgfTtcblxuICAgIGNvbnN0IGNhbmNlbFNjcm9sbCA9ICgpID0+IHtcbiAgICAgICAgd2luZG93LmNhbmNlbEFuaW1hdGlvbkZyYW1lKGNvbnRleHQucmFmSWQpO1xuICAgICAgICByZW1vdmVFdmVudExpc3RlbmVyKCk7XG4gICAgfTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwid2hlZWxcIiwgY2FuY2VsU2Nyb2xsLCB7XG4gICAgICAgIHBhc3NpdmU6IHRydWUsXG4gICAgICAgIG9uY2U6IHRydWUsXG4gICAgfSk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJ0b3VjaG1vdmVcIiwgY2FuY2VsU2Nyb2xsLCB7XG4gICAgICAgIHBhc3NpdmU6IHRydWUsXG4gICAgICAgIG9uY2U6IHRydWUsXG4gICAgfSk7XG5cbiAgICBzdGVwKGNvbnRleHQpO1xufTtcblxuY29uc3QgaXNXaW5kb3cgPSAob2JqOiB1bmtub3duKTogb2JqIGlzIFdpbmRvdyA9PiAob2JqIGFzIFdpbmRvdykud2luZG93ID09PSBvYmo7XG5cbmludGVyZmFjZSBTY3JvbGxNZXRob2Q8VCBleHRlbmRzIEVsZW1lbnQgfCB0eXBlb2Ygd2luZG93PiB7XG4gICAgKHRhcmdldDogVCwgc2Nyb2xsT3B0aW9ucz86IFNjcm9sbFRvT3B0aW9ucywgY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQ7XG59XG5cbmNvbnN0IGNyZWF0ZVNjcm9sbCA9XG4gICAgPFQgZXh0ZW5kcyBFbGVtZW50IHwgdHlwZW9mIHdpbmRvdz4oc2Nyb2xsTmFtZTogXCJzY3JvbGxcIiB8IFwic2Nyb2xsVG9cIiB8IFwic2Nyb2xsQnlcIik6IFNjcm9sbE1ldGhvZDxUPiA9PlxuICAgICh0YXJnZXQsIHNjcm9sbE9wdGlvbnMsIGNvbmZpZyk6IHZvaWQgPT4ge1xuICAgICAgICBjb25zdCBbZWxlbWVudCwgc2Nyb2xsVHlwZV06IFtFbGVtZW50LCBcIldpbmRvd1wiIHwgXCJFbGVtZW50XCJdID0gaXNXaW5kb3codGFyZ2V0KVxuICAgICAgICAgICAgPyBbc2Nyb2xsaW5nRWxlbWVudCh0YXJnZXQuZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50KSwgXCJXaW5kb3dcIl1cbiAgICAgICAgICAgIDogW3RhcmdldCwgXCJFbGVtZW50XCJdO1xuXG4gICAgICAgIGNvbnN0IG9wdGlvbnMgPSBzY3JvbGxPcHRpb25zID8/IHt9O1xuXG4gICAgICAgIGlmICghaXNPYmplY3Qob3B0aW9ucykpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoZmFpbGVkRXhlY3V0ZShzY3JvbGxOYW1lLCBzY3JvbGxUeXBlKSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWNoZWNrQmVoYXZpb3Iob3B0aW9ucy5iZWhhdmlvcikpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUoc2Nyb2xsTmFtZSwgc2Nyb2xsVHlwZSwgb3B0aW9ucy5iZWhhdmlvcikpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHNjcm9sbE5hbWUgPT09IFwic2Nyb2xsQnlcIikge1xuICAgICAgICAgICAgb3B0aW9ucy5sZWZ0ID0gbm9uRmluaXRlKG9wdGlvbnMubGVmdCkgKyBlbGVtZW50LnNjcm9sbExlZnQ7XG4gICAgICAgICAgICBvcHRpb25zLnRvcCA9IG5vbkZpbml0ZShvcHRpb25zLnRvcCkgKyBlbGVtZW50LnNjcm9sbFRvcDtcbiAgICAgICAgfVxuXG4gICAgICAgIHNjcm9sbFdpdGhPcHRpb25zKGVsZW1lbnQsIG9wdGlvbnMsIGNvbmZpZyk7XG4gICAgfTtcblxuZXhwb3J0IGNvbnN0IHNjcm9sbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVTY3JvbGwoXCJzY3JvbGxcIik7XG5leHBvcnQgY29uc3Qgc2Nyb2xsVG8gPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlU2Nyb2xsKFwic2Nyb2xsVG9cIik7XG5leHBvcnQgY29uc3Qgc2Nyb2xsQnkgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlU2Nyb2xsKFwic2Nyb2xsQnlcIik7XG5cbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsID0gc2Nyb2xsIGFzIFNjcm9sbE1ldGhvZDxFbGVtZW50PjtcbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsVG8gPSBzY3JvbGxUbyBhcyBTY3JvbGxNZXRob2Q8RWxlbWVudD47XG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbEJ5ID0gc2Nyb2xsQnkgYXMgU2Nyb2xsTWV0aG9kPEVsZW1lbnQ+O1xuXG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsID0gc2Nyb2xsIGFzIFNjcm9sbE1ldGhvZDx0eXBlb2Ygd2luZG93PjtcbmV4cG9ydCBjb25zdCB3aW5kb3dTY3JvbGxUbyA9IHNjcm9sbFRvIGFzIFNjcm9sbE1ldGhvZDx0eXBlb2Ygd2luZG93PjtcbmV4cG9ydCBjb25zdCB3aW5kb3dTY3JvbGxCeSA9IHNjcm9sbEJ5IGFzIFNjcm9sbE1ldGhvZDx0eXBlb2Ygd2luZG93PjtcbiIsIi8qIGVzbGludC1kaXNhYmxlIG5vLWJpdHdpc2UgKi9cbmltcG9ydCB7IGNoZWNrQmVoYXZpb3IsIGZhaWxlZEV4ZWN1dGVJbnZhbGlkRW51bVZhbHVlLCBzY3JvbGxpbmdFbGVtZW50IH0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcFwiO1xuaW1wb3J0IHsgZWxlbWVudFNjcm9sbCB9IGZyb20gXCIuL3Njcm9sbC5qc1wiO1xuXG5jb25zdCBlbnVtIFNjcm9sbEFsaWdubWVudCB7XG4gICAgVG9FZGdlSWZOZWVkZWQsXG4gICAgQ2VudGVyQWx3YXlzLFxuICAgIExlZnRPclRvcCxcbiAgICBSaWdodE9yQm90dG9tLFxufVxuXG5jb25zdCBlbnVtIFdyaXRpbmdNb2RlIHtcbiAgICBIb3Jpem9udGFsVGIsXG4gICAgVmVydGljYWxSbCxcbiAgICBWZXJ0aWNhbExyLFxuICAgIFNpZGV3YXlzUmwsXG4gICAgU2lkZXdheXNMcixcbn1cblxuLy8gaHR0cHM6Ly9kcmFmdHMuY3Nzd2cub3JnL2Nzcy13cml0aW5nLW1vZGVzLTQvI2Jsb2NrLWZsb3dcbmNvbnN0IG5vcm1hbGl6ZVdyaXRpbmdNb2RlID0gKHdyaXRpbmdNb2RlOiBzdHJpbmcpOiBXcml0aW5nTW9kZSA9PiB7XG4gICAgc3dpdGNoICh3cml0aW5nTW9kZSkge1xuICAgICAgICBjYXNlIFwiaG9yaXpvbnRhbC10YlwiOlxuICAgICAgICBjYXNlIFwibHJcIjpcbiAgICAgICAgY2FzZSBcImxyLXRiXCI6XG4gICAgICAgIGNhc2UgXCJybFwiOlxuICAgICAgICBjYXNlIFwicmwtdGJcIjpcbiAgICAgICAgICAgIHJldHVybiBXcml0aW5nTW9kZS5Ib3Jpem9udGFsVGI7XG5cbiAgICAgICAgY2FzZSBcInZlcnRpY2FsLXJsXCI6XG4gICAgICAgIGNhc2UgXCJ0YlwiOlxuICAgICAgICBjYXNlIFwidGItcmxcIjpcbiAgICAgICAgICAgIHJldHVybiBXcml0aW5nTW9kZS5WZXJ0aWNhbFJsO1xuXG4gICAgICAgIGNhc2UgXCJ2ZXJ0aWNhbC1sclwiOlxuICAgICAgICBjYXNlIFwidGItbHJcIjpcbiAgICAgICAgICAgIHJldHVybiBXcml0aW5nTW9kZS5WZXJ0aWNhbExyO1xuXG4gICAgICAgIGNhc2UgXCJzaWRld2F5cy1ybFwiOlxuICAgICAgICAgICAgcmV0dXJuIFdyaXRpbmdNb2RlLlNpZGV3YXlzUmw7XG5cbiAgICAgICAgY2FzZSBcInNpZGV3YXlzLWxyXCI6XG4gICAgICAgICAgICByZXR1cm4gV3JpdGluZ01vZGUuU2lkZXdheXNMcjtcbiAgICB9XG5cbiAgICByZXR1cm4gV3JpdGluZ01vZGUuSG9yaXpvbnRhbFRiO1xufTtcblxudHlwZSBUdXBsZTI8VD4gPSBbVCwgVF07XG5cbmNvbnN0IGNhbGNQaHlzaWNhbEF4aXMgPSA8VD4od3JpdGluZ01vZGU6IFdyaXRpbmdNb2RlLCBpc0xUUjogYm9vbGVhbiwgaFBvczogVCwgdlBvczogVCk6IFtudW1iZXIsIFQsIFRdID0+IHtcbiAgICAvKiogIDBie3ZlcnRpY2FsfXtob3Jpem9udGFsfSAgMDogbm9ybWFsLCAxOiByZXZlcnNlICovXG4gICAgbGV0IGxheW91dCA9IDBiMDA7XG5cbiAgICBjb25zdCBlbnVtIE9QIHtcbiAgICAgICAgUmV2ZXJzZUhvcml6b250YWwgPSAwYjAxLFxuICAgICAgICBSZXZlcnNlVmVydGljYWwgPSAwYjEwLFxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFdyaXRpbmdNb2RlLlZlcnRpY2FsTHI6IOKGk+KGklxuICAgICAqIHwgMSB8IDQgfCAgIHxcbiAgICAgKiB8IDIgfCA1IHwgICB8XG4gICAgICogfCAzIHwgICB8ICAgfFxuICAgICAqXG4gICAgICogUlRMOiDihpHihpJcbiAgICAgKiB8IDMgfCAgIHwgICB8XG4gICAgICogfCAyIHwgNSB8ICAgfFxuICAgICAqIHwgMSB8IDQgfCAgIHxcbiAgICAgKi9cbiAgICBpZiAoIWlzTFRSKSB7XG4gICAgICAgIGxheW91dCBePSBPUC5SZXZlcnNlVmVydGljYWw7XG4gICAgfVxuXG4gICAgc3dpdGNoICh3cml0aW5nTW9kZSkge1xuICAgICAgICAvKipcbiAgICAgICAgICog4oaT4oaSXG4gICAgICAgICAqIHwgMSB8IDIgfCAzIHxcbiAgICAgICAgICogfCA0IHwgNSB8ICAgfFxuICAgICAgICAgKiB8ICAgfCAgIHwgICB8XG4gICAgICAgICAqXG4gICAgICAgICAqIFJUTDog4oaT4oaQXG4gICAgICAgICAqIHwgMyB8IDIgfCAxIHxcbiAgICAgICAgICogfCAgIHwgNSB8IDQgfFxuICAgICAgICAgKiB8ICAgfCAgIHwgICB8XG4gICAgICAgICAqL1xuICAgICAgICBjYXNlIFdyaXRpbmdNb2RlLkhvcml6b250YWxUYjpcbiAgICAgICAgICAgIC8vIHN3YXAgaG9yaXpvbnRhbCBhbmQgdmVydGljYWxcbiAgICAgICAgICAgIGxheW91dCA9IChsYXlvdXQgPj4gMSkgfCAoKGxheW91dCAmIDEpIDw8IDEpO1xuICAgICAgICAgICAgW2hQb3MsIHZQb3NdID0gW3ZQb3MsIGhQb3NdO1xuICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgLyoqXG4gICAgICAgICAqIOKGk+KGkFxuICAgICAgICAgKiB8ICAgfCA0IHwgMSB8XG4gICAgICAgICAqIHwgICB8IDUgfCAyIHxcbiAgICAgICAgICogfCAgIHwgICB8IDMgfFxuICAgICAgICAgKlxuICAgICAgICAgKiBSVEw6IOKGkeKGkFxuICAgICAgICAgKiB8ICAgfCAgIHwgMyB8XG4gICAgICAgICAqIHwgICB8IDUgfCAyIHxcbiAgICAgICAgICogfCAgIHwgNCB8IDEgfFxuICAgICAgICAgKi9cbiAgICAgICAgY2FzZSBXcml0aW5nTW9kZS5WZXJ0aWNhbFJsOlxuICAgICAgICBjYXNlIFdyaXRpbmdNb2RlLlNpZGV3YXlzUmw6XG4gICAgICAgICAgICAvLyAgcmV2ZXJzZSBob3Jpem9udGFsXG4gICAgICAgICAgICBsYXlvdXQgXj0gT1AuUmV2ZXJzZUhvcml6b250YWw7XG4gICAgICAgICAgICBicmVhaztcblxuICAgICAgICAvKipcbiAgICAgICAgICog4oaR4oaSXG4gICAgICAgICAqIHwgMyB8ICAgfCAgIHxcbiAgICAgICAgICogfCAyIHwgNSB8ICAgfFxuICAgICAgICAgKiB8IDEgfCA0IHwgICB8XG4gICAgICAgICAqXG4gICAgICAgICAqIFJUTDog4oaT4oaSXG4gICAgICAgICAqIHwgMSB8IDQgfCAgIHxcbiAgICAgICAgICogfCAyIHwgNSB8ICAgfFxuICAgICAgICAgKiB8IDMgfCAgIHwgICB8XG4gICAgICAgICAqL1xuICAgICAgICBjYXNlIFdyaXRpbmdNb2RlLlNpZGV3YXlzTHI6XG4gICAgICAgICAgICAvLyByZXZlcnNlIHZlcnRpY2FsXG4gICAgICAgICAgICBsYXlvdXQgXj0gT1AuUmV2ZXJzZVZlcnRpY2FsO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgcmV0dXJuIFtsYXlvdXQsIGhQb3MsIHZQb3NdO1xufTtcblxuY29uc3QgaXNYUmV2ZXJzZWQgPSAoY29tcHV0ZWRTdHlsZTogUmVhZG9ubHk8Q1NTU3R5bGVEZWNsYXJhdGlvbj4pOiBib29sZWFuID0+IHtcbiAgICBjb25zdCBsYXlvdXQgPSBjYWxjUGh5c2ljYWxBeGlzKFxuICAgICAgICBub3JtYWxpemVXcml0aW5nTW9kZShjb21wdXRlZFN0eWxlLndyaXRpbmdNb2RlKSxcbiAgICAgICAgY29tcHV0ZWRTdHlsZS5kaXJlY3Rpb24gIT09IFwicnRsXCIsXG4gICAgICAgIHVuZGVmaW5lZCxcbiAgICAgICAgdW5kZWZpbmVkLFxuICAgIClbMF07XG4gICAgcmV0dXJuIChsYXlvdXQgJiAxKSA9PT0gMTtcbn07XG5cbi8vIGh0dHBzOi8vc291cmNlLmNocm9taXVtLm9yZy9jaHJvbWl1bS9jaHJvbWl1bS9zcmMvKy9tYWluOnRoaXJkX3BhcnR5L2JsaW5rL3JlbmRlcmVyL2NvcmUvZG9tL2VsZW1lbnQuY2M7bD0xMDk3LTExODk7ZHJjPTZhNzUzM2Q0YTFlOWYyMzcyMjIzYTlkOTEyYTllNTNhNmZhMzVhZTBcbmNvbnN0IHRvUGh5c2ljYWxBbGlnbm1lbnQgPSAoXG4gICAgb3B0aW9uczogUmVhZG9ubHk8U2Nyb2xsSW50b1ZpZXdPcHRpb25zPixcbiAgICB3cml0aW5nTW9kZTogV3JpdGluZ01vZGUsXG4gICAgaXNMVFI6IGJvb2xlYW4sXG4pOiBUdXBsZTI8U2Nyb2xsQWxpZ25tZW50PiA9PiB7XG4gICAgY29uc3QgW2xheW91dCwgaFBvcywgdlBvc10gPSBjYWxjUGh5c2ljYWxBeGlzKFxuICAgICAgICB3cml0aW5nTW9kZSxcbiAgICAgICAgaXNMVFIsXG4gICAgICAgIG9wdGlvbnMuYmxvY2sgfHwgXCJzdGFydFwiLFxuICAgICAgICBvcHRpb25zLmlubGluZSB8fCBcIm5lYXJlc3RcIixcbiAgICApO1xuXG4gICAgcmV0dXJuIFtoUG9zLCB2UG9zXS5tYXAoKHZhbHVlLCBpbmRleCkgPT4ge1xuICAgICAgICBzd2l0Y2ggKHZhbHVlKSB7XG4gICAgICAgICAgICBjYXNlIFwiY2VudGVyXCI6XG4gICAgICAgICAgICAgICAgcmV0dXJuIFNjcm9sbEFsaWdubWVudC5DZW50ZXJBbHdheXM7XG4gICAgICAgICAgICBjYXNlIFwibmVhcmVzdFwiOlxuICAgICAgICAgICAgICAgIHJldHVybiBTY3JvbGxBbGlnbm1lbnQuVG9FZGdlSWZOZWVkZWQ7XG5cbiAgICAgICAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgICAgICAgICBjb25zdCByZXZlcnNlID0gKGxheW91dCA+PiBpbmRleCkgJiAxO1xuICAgICAgICAgICAgICAgIHJldHVybiAodmFsdWUgPT09IFwic3RhcnRcIikgPT09ICFyZXZlcnNlID8gU2Nyb2xsQWxpZ25tZW50LkxlZnRPclRvcCA6IFNjcm9sbEFsaWdubWVudC5SaWdodE9yQm90dG9tO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSkgYXMgVHVwbGUyPFNjcm9sbEFsaWdubWVudD47XG59O1xuXG4vLyBjb2RlIGZyb20gc3RpcHNhbi9jb21wdXRlLXNjcm9sbC1pbnRvLXZpZXdcbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS9zdGlwc2FuL2NvbXB1dGUtc2Nyb2xsLWludG8tdmlldy9ibG9iLzUzOTZjNmI3OGFmNWQwYmJjZTExYTdjNGU5M2NjMzE0NjU0NmZjZDMvc3JjL2luZGV4LnRzXG4vKipcbiAqIEZpbmQgb3V0IHdoaWNoIGVkZ2UgdG8gYWxpZ24gYWdhaW5zdCB3aGVuIGxvZ2ljYWwgc2Nyb2xsIHBvc2l0aW9uIGlzIFwibmVhcmVzdFwiXG4gKiBJbnRlcmVzdGluZyBmYWN0OiBcIm5lYXJlc3RcIiB3b3JrcyBzaW1pbGFyaWx5IHRvIFwiaWYtbmVlZGVkXCIsIGlmIHRoZSBlbGVtZW50IGlzIGZ1bGx5IHZpc2libGUgaXQgd2lsbCBub3Qgc2Nyb2xsIGl0XG4gKlxuICogTGVnZW5kczpcbiAqIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkCDilI8g4pSBIOKUgSDilIEg4pSTXG4gKiDilIIgdGFyZ2V0IOKUgiAgIGZyYW1lXG4gKiDilJTilIDilIDilIDilIDilIDilIDilIDilIDilJgg4pSXIOKUgSDilIEg4pSBIOKUm1xuICovXG5jb25zdCBtYXBOZWFyZXN0ID0gKFxuICAgIGFsaWduOiBTY3JvbGxBbGlnbm1lbnQsXG4gICAgc2Nyb2xsaW5nRWRnZVN0YXJ0OiBudW1iZXIsXG4gICAgc2Nyb2xsaW5nRWRnZUVuZDogbnVtYmVyLFxuICAgIHNjcm9sbGluZ1NpemU6IG51bWJlcixcbiAgICBlbGVtZW50RWRnZVN0YXJ0OiBudW1iZXIsXG4gICAgZWxlbWVudEVkZ2VFbmQ6IG51bWJlcixcbiAgICBlbGVtZW50U2l6ZTogbnVtYmVyLFxuKTogRXhjbHVkZTxTY3JvbGxBbGlnbm1lbnQsIFNjcm9sbEFsaWdubWVudC5Ub0VkZ2VJZk5lZWRlZD4gfCBudWxsID0+IHtcbiAgICBpZiAoYWxpZ24gIT09IFNjcm9sbEFsaWdubWVudC5Ub0VkZ2VJZk5lZWRlZCkge1xuICAgICAgICByZXR1cm4gYWxpZ247XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEEgYW5kIGVsZW1lbnQgZWRnZSBCIGFyZSBib3RoIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEEgYW5kIHNjcm9sbGluZyBib3ggZWRnZSBCXG4gICAgICpcbiAgICAgKiAgICAgICAgICDilIzilIDilIDilJBcbiAgICAgKiAgICAgICAg4pSP4pSB4pSC4pSB4pSB4pSC4pSB4pSTXG4gICAgICogICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAg4pSDIOKUgiAg4pSCIOKUgyAgICAgICAgZG8gbm90aGluZ1xuICAgICAqICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgIOKUl+KUgeKUguKUgeKUgeKUguKUgeKUm1xuICAgICAqICAgICAgICAgIOKUlOKUgOKUgOKUmFxuICAgICAqXG4gICAgICogIElmIGVsZW1lbnQgZWRnZSBDIGFuZCBlbGVtZW50IGVkZ2UgRCBhcmUgYm90aCBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBDIGFuZCBzY3JvbGxpbmcgYm94IGVkZ2UgRFxuICAgICAqXG4gICAgICogICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJNcbiAgICAgKiAgIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkFxuICAgICAqICAg4pSC4pSDICAgICAgICAg4pSD4pSCICAgICAgICBkbyBub3RoaW5nXG4gICAgICogICDilJTilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJhcbiAgICAgKiAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUm1xuICAgICAqL1xuICAgIGlmIChcbiAgICAgICAgKGVsZW1lbnRFZGdlU3RhcnQgPCBzY3JvbGxpbmdFZGdlU3RhcnQgJiYgZWxlbWVudEVkZ2VFbmQgPiBzY3JvbGxpbmdFZGdlRW5kKSB8fFxuICAgICAgICAoZWxlbWVudEVkZ2VTdGFydCA+IHNjcm9sbGluZ0VkZ2VTdGFydCAmJiBlbGVtZW50RWRnZUVuZCA8IHNjcm9sbGluZ0VkZ2VFbmQpXG4gICAgKSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBBIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEEgYW5kIGVsZW1lbnQgaGVpZ2h0IGlzIGxlc3MgdGhhbiBzY3JvbGxpbmcgYm94IGhlaWdodFxuICAgICAqXG4gICAgICogICAgICAgICAg4pSM4pSA4pSA4pSQXG4gICAgICogICAgICAgIOKUj+KUgeKUguKUgeKUgeKUguKUgeKUkyAgICAgICAgIOKUj+KUgeKUjOKUgeKUgeKUkOKUgeKUk1xuICAgICAqICAgICAgICAgIOKUlOKUgOKUgOKUmCAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICBmcm9tICDilIMgICAgICDilIMgICAgIHRvICDilIMg4pSU4pSA4pSA4pSYIOKUg1xuICAgICAqXG4gICAgICogICAgICAgIOKUl+KUgSDilIHilIEg4pSB4pSbICAgICAgICAg4pSX4pSBIOKUgeKUgSDilIHilJtcbiAgICAgKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBCIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEIgYW5kIGVsZW1lbnQgaGVpZ2h0IGlzIGdyZWF0ZXIgdGhhbiBzY3JvbGxpbmcgYm94IGhlaWdodFxuICAgICAqXG4gICAgICogICAgICAgIOKUj+KUgSDilIHilIEg4pSB4pSTICAgICAgICAg4pSP4pSB4pSM4pSB4pSB4pSQ4pSB4pSTXG4gICAgICogICAgICAgICAgICAgICAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICBmcm9tICDilIMg4pSM4pSA4pSA4pSQIOKUgyAgICAgdG8gIOKUgyDilIIgIOKUgiDilINcbiAgICAgKiAgICAgICAgICDilIIgIOKUgiAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICDilJfilIHilILilIHilIHilILilIHilJsgICAgICAgICDilJfilIHilILilIHilIHilILilIHilJtcbiAgICAgKiAgICAgICAgICDilIIgIOKUgiAgICAgICAgICAgICDilJTilIDilIDilJhcbiAgICAgKiAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICAgIOKUlOKUgOKUgOKUmFxuICAgICAqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEMgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQyBhbmQgZWxlbWVudCB3aWR0aCBpcyBsZXNzIHRoYW4gc2Nyb2xsaW5nIGJveCB3aWR0aFxuICAgICAqXG4gICAgICogICAgICAgZnJvbSAgICAgICAgICAgICAgICAgdG9cbiAgICAgKiAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUkyAgICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTXG4gICAgICogIOKUjOKUgOKUgOKUgOKUkCAgICAgICAgICAgICAgICAg4pSM4pSA4pSA4pSA4pSQXG4gICAgICogIOKUgiDilIMg4pSCICAgICAgIOKUgyAgICAgICAgIOKUgyAgIOKUgiAgICAg4pSDXG4gICAgICogIOKUlOKUgOKUgOKUgOKUmCAgICAgICAgICAgICAgICAg4pSU4pSA4pSA4pSA4pSYXG4gICAgICogICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJsgICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUm1xuICAgICAqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEQgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgRCBhbmQgZWxlbWVudCB3aWR0aCBpcyBncmVhdGVyIHRoYW4gc2Nyb2xsaW5nIGJveCB3aWR0aFxuICAgICAqXG4gICAgICogICAgICAgZnJvbSAgICAgICAgICAgICAgICAgdG9cbiAgICAgKiAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUkyAgICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTXG4gICAgICogICAgICAgIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkCAgIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkFxuICAgICAqICAgIOKUgyAgIOKUgiAgICAg4pSDICAgICDilIIgICDilIMgICAgICAgICDilIMg4pSCXG4gICAgICogICAgICAgIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmCAgIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmFxuICAgICAqICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbICAgICAgICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJtcbiAgICAgKi9cbiAgICBpZiAoXG4gICAgICAgIChlbGVtZW50RWRnZVN0YXJ0IDw9IHNjcm9sbGluZ0VkZ2VTdGFydCAmJiBlbGVtZW50U2l6ZSA8PSBzY3JvbGxpbmdTaXplKSB8fFxuICAgICAgICAoZWxlbWVudEVkZ2VFbmQgPj0gc2Nyb2xsaW5nRWRnZUVuZCAmJiBlbGVtZW50U2l6ZSA+PSBzY3JvbGxpbmdTaXplKVxuICAgICkge1xuICAgICAgICByZXR1cm4gU2Nyb2xsQWxpZ25tZW50LkxlZnRPclRvcDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQiBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBCIGFuZCBlbGVtZW50IGhlaWdodCBpcyBsZXNzIHRoYW4gc2Nyb2xsaW5nIGJveCBoZWlnaHRcbiAgICAgKlxuICAgICAqICAgICAgICDilI/ilIEg4pSB4pSBIOKUgeKUkyAgICAgICAgIOKUj+KUgSDilIHilIEg4pSB4pSTXG4gICAgICpcbiAgICAgKiAgZnJvbSAg4pSDICAgICAg4pSDICAgICB0byAg4pSDIOKUjOKUgOKUgOKUkCDilINcbiAgICAgKiAgICAgICAgICDilIzilIDilIDilJAgICAgICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAg4pSX4pSB4pSC4pSB4pSB4pSC4pSB4pSbICAgICAgICAg4pSX4pSB4pSU4pSB4pSB4pSY4pSB4pSbXG4gICAgICogICAgICAgICAg4pSU4pSA4pSA4pSYXG4gICAgICpcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQSBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBBIGFuZCBlbGVtZW50IGhlaWdodCBpcyBncmVhdGVyIHRoYW4gc2Nyb2xsaW5nIGJveCBoZWlnaHRcbiAgICAgKlxuICAgICAqICAgICAgICAgIOKUjOKUgOKUgOKUkFxuICAgICAqICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgICAg4pSCICDilIIgICAgICAgICAgICAg4pSM4pSA4pSA4pSQXG4gICAgICogICAgICAgIOKUj+KUgeKUguKUgeKUgeKUguKUgeKUkyAgICAgICAgIOKUj+KUgeKUguKUgeKUgeKUguKUgeKUk1xuICAgICAqICAgICAgICAgIOKUgiAg4pSCICAgICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogIGZyb20gIOKUgyDilJTilIDilIDilJgg4pSDICAgICB0byAg4pSDIOKUgiAg4pSCIOKUg1xuICAgICAqICAgICAgICAgICAgICAgICAgICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAg4pSX4pSBIOKUgeKUgSDilIHilJsgICAgICAgICDilJfilIHilJTilIHilIHilJjilIHilJtcbiAgICAgKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBDIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEMgYW5kIGVsZW1lbnQgd2lkdGggaXMgZ3JlYXRlciB0aGFuIHNjcm9sbGluZyBib3ggd2lkdGhcbiAgICAgKlxuICAgICAqICAgICAgICAgICBmcm9tICAgICAgICAgICAgICAgICB0b1xuICAgICAqICAgICAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUkyAgICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTXG4gICAgICogIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkCAgICAgICAgICAg4pSM4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSQXG4gICAgICogIOKUgiAgICAg4pSDICAgICDilIIgICDilIMgICAgICAg4pSCIOKUgyAgICAgICAgIOKUg1xuICAgICAqICDilJTilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJggICAgICAgICAgIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmFxuICAgICAqICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUmyAgICAgICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbXG4gICAgICpcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgRCBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBEIGFuZCBlbGVtZW50IHdpZHRoIGlzIGxlc3MgdGhhbiBzY3JvbGxpbmcgYm94IHdpZHRoXG4gICAgICpcbiAgICAgKiAgICAgICAgICAgZnJvbSAgICAgICAgICAgICAgICAgdG9cbiAgICAgKiAgICAgICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJMgICAgICAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUk1xuICAgICAqICAgICAgICAgICAgICAgIOKUjOKUgOKUgOKUgOKUkCAgICAgICAgICAgICDilIzilIDilIDilIDilJBcbiAgICAgKiAgICAgICAg4pSDICAgICAgIOKUgiDilIMg4pSCICAgICAgIOKUgyAgICAg4pSCICAg4pSDXG4gICAgICogICAgICAgICAgICAgICAg4pSU4pSA4pSA4pSA4pSYICAgICAgICAgICAgIOKUlOKUgOKUgOKUgOKUmFxuICAgICAqICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUmyAgICAgICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbXG4gICAgICpcbiAgICAgKi9cbiAgICBpZiAoXG4gICAgICAgIChlbGVtZW50RWRnZUVuZCA+IHNjcm9sbGluZ0VkZ2VFbmQgJiYgZWxlbWVudFNpemUgPCBzY3JvbGxpbmdTaXplKSB8fFxuICAgICAgICAoZWxlbWVudEVkZ2VTdGFydCA8IHNjcm9sbGluZ0VkZ2VTdGFydCAmJiBlbGVtZW50U2l6ZSA+IHNjcm9sbGluZ1NpemUpXG4gICAgKSB7XG4gICAgICAgIHJldHVybiBTY3JvbGxBbGlnbm1lbnQuUmlnaHRPckJvdHRvbTtcbiAgICB9XG5cbiAgICByZXR1cm4gbnVsbDtcbn07XG5cbmNvbnN0IGNhbk92ZXJmbG93ID0gKG92ZXJmbG93OiBzdHJpbmcgfCBudWxsKTogYm9vbGVhbiA9PiB7XG4gICAgcmV0dXJuIG92ZXJmbG93ICE9PSBcInZpc2libGVcIiAmJiBvdmVyZmxvdyAhPT0gXCJjbGlwXCI7XG59O1xuXG5jb25zdCBnZXRGcmFtZUVsZW1lbnQgPSAoZWxlbWVudDogRWxlbWVudCk6IEVsZW1lbnQgfCBudWxsID0+IHtcbiAgICB0cnkge1xuICAgICAgICByZXR1cm4gZWxlbWVudC5vd25lckRvY3VtZW50LmRlZmF1bHRWaWV3Py5mcmFtZUVsZW1lbnQgfHwgbnVsbDtcbiAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufTtcblxuY29uc3QgaXNTY3JvbGxhYmxlID0gKGVsZW1lbnQ6IEVsZW1lbnQsIGNvbXB1dGVkU3R5bGU6IFJlYWRvbmx5PENTU1N0eWxlRGVjbGFyYXRpb24+KTogYm9vbGVhbiA9PiB7XG4gICAgaWYgKGVsZW1lbnQuY2xpZW50SGVpZ2h0IDwgZWxlbWVudC5zY3JvbGxIZWlnaHQgfHwgZWxlbWVudC5jbGllbnRXaWR0aCA8IGVsZW1lbnQuc2Nyb2xsV2lkdGgpIHtcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIGNhbk92ZXJmbG93KGNvbXB1dGVkU3R5bGUub3ZlcmZsb3dZKSB8fFxuICAgICAgICAgICAgY2FuT3ZlcmZsb3coY29tcHV0ZWRTdHlsZS5vdmVyZmxvd1gpIHx8XG4gICAgICAgICAgICBlbGVtZW50ID09PSBzY3JvbGxpbmdFbGVtZW50KGVsZW1lbnQpXG4gICAgICAgICk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xufTtcblxuY29uc3QgcGFyZW50RWxlbWVudCA9IChlbGVtZW50OiBFbGVtZW50KTogRWxlbWVudCB8IG51bGwgPT4ge1xuICAgIGNvbnN0IHBOb2RlID0gZWxlbWVudC5wYXJlbnROb2RlO1xuICAgIGNvbnN0IHBFbGVtZW50ID0gZWxlbWVudC5wYXJlbnRFbGVtZW50O1xuXG4gICAgaWYgKHBFbGVtZW50ID09PSBudWxsICYmIHBOb2RlICE9PSBudWxsKSB7XG4gICAgICAgIGlmIChwTm9kZS5ub2RlVHlwZSA9PT0gLyoqIE5vZGUuRE9DVU1FTlRfRlJBR01FTlRfTk9ERSAqLyAxMSkge1xuICAgICAgICAgICAgcmV0dXJuIChwTm9kZSBhcyBTaGFkb3dSb290KS5ob3N0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChwTm9kZS5ub2RlVHlwZSA9PT0gLyoqIE5vZGUuRE9DVU1FTlRfTk9ERSAqLyA5KSB7XG4gICAgICAgICAgICByZXR1cm4gZ2V0RnJhbWVFbGVtZW50KGVsZW1lbnQpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHBFbGVtZW50O1xufTtcblxuY29uc3QgY2xhbXAgPSAodmFsdWU6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyID0+IHtcbiAgICBpZiAodmFsdWUgPCBtaW4pIHtcbiAgICAgICAgcmV0dXJuIG1pbjtcbiAgICB9XG5cbiAgICBpZiAodmFsdWUgPiBtYXgpIHtcbiAgICAgICAgcmV0dXJuIG1heDtcbiAgICB9XG5cbiAgICByZXR1cm4gdmFsdWU7XG59O1xuXG5jb25zdCBnZXRTdXBwb3J0ZWRTY3JvbGxNYXJnaW5Qcm9wZXJ0eSA9IChcbiAgICBvd25lckRvY3VtZW50OiBEb2N1bWVudCxcbik6IFwic2Nyb2xsLW1hcmdpblwiIHwgXCJzY3JvbGwtc25hcC1tYXJnaW5cIiB8IHVuZGVmaW5lZCA9PiB7XG4gICAgLy8gV2Via2l0IHVzZXMgXCJzY3JvbGwtc25hcC1tYXJnaW5cIiBodHRwczovL2J1Z3Mud2Via2l0Lm9yZy9zaG93X2J1Zy5jZ2k/aWQ9MTg5MjY1LlxuICAgIHJldHVybiAoW1wic2Nyb2xsLW1hcmdpblwiLCBcInNjcm9sbC1zbmFwLW1hcmdpblwiXSBhcyBjb25zdCkuZmlsdGVyKFxuICAgICAgICAocHJvcGVydHkpID0+IHByb3BlcnR5IGluIG93bmVyRG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLFxuICAgIClbMF07XG59O1xuXG5jb25zdCBnZXRFbGVtZW50U2Nyb2xsU25hcEFyZWEgPSAoXG4gICAgZWxlbWVudDogRWxlbWVudCxcbiAgICBlbGVtZW50UmVjdDogUmVhZG9ubHk8RE9NUmVjdD4sXG4gICAgY29tcHV0ZWRTdHlsZTogUmVhZG9ubHk8Q1NTU3R5bGVEZWNsYXJhdGlvbj4sXG4pOiBbdG9wOiBudW1iZXIsIHJpZ2h0OiBudW1iZXIsIGJvdHRvbTogbnVtYmVyLCBsZWZ0OiBudW1iZXJdID0+IHtcbiAgICBjb25zdCB7IHRvcCwgcmlnaHQsIGJvdHRvbSwgbGVmdCB9ID0gZWxlbWVudFJlY3Q7XG4gICAgY29uc3Qgc2Nyb2xsUHJvcGVydHkgPSBnZXRTdXBwb3J0ZWRTY3JvbGxNYXJnaW5Qcm9wZXJ0eShlbGVtZW50Lm93bmVyRG9jdW1lbnQpO1xuICAgIGlmICghc2Nyb2xsUHJvcGVydHkpIHtcbiAgICAgICAgcmV0dXJuIFt0b3AsIHJpZ2h0LCBib3R0b20sIGxlZnRdO1xuICAgIH1cblxuICAgIGNvbnN0IHNjcm9sbE1hcmdpblZhbHVlID0gKGVkZ2U6IFwidG9wXCIgfCBcInJpZ2h0XCIgfCBcImJvdHRvbVwiIHwgXCJsZWZ0XCIpOiBudW1iZXIgPT4ge1xuICAgICAgICBjb25zdCB2YWx1ZSA9IGNvbXB1dGVkU3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShgJHtzY3JvbGxQcm9wZXJ0eX0tJHtlZGdlfWApO1xuICAgICAgICByZXR1cm4gcGFyc2VJbnQodmFsdWUsIDEwKSB8fCAwO1xuICAgIH07XG5cbiAgICByZXR1cm4gW1xuICAgICAgICB0b3AgLSBzY3JvbGxNYXJnaW5WYWx1ZShcInRvcFwiKSxcbiAgICAgICAgcmlnaHQgKyBzY3JvbGxNYXJnaW5WYWx1ZShcInJpZ2h0XCIpLFxuICAgICAgICBib3R0b20gKyBzY3JvbGxNYXJnaW5WYWx1ZShcImJvdHRvbVwiKSxcbiAgICAgICAgbGVmdCAtIHNjcm9sbE1hcmdpblZhbHVlKFwibGVmdFwiKSxcbiAgICBdO1xufTtcblxuY29uc3QgY2FsY0FsaWduRWRnZSA9IChhbGlnbjogU2Nyb2xsQWxpZ25tZW50LCBzdGFydDogbnVtYmVyLCBlbmQ6IG51bWJlcik6IG51bWJlciA9PiB7XG4gICAgc3dpdGNoIChhbGlnbikge1xuICAgICAgICBjYXNlIFNjcm9sbEFsaWdubWVudC5DZW50ZXJBbHdheXM6XG4gICAgICAgICAgICByZXR1cm4gKHN0YXJ0ICsgZW5kKSAvIDI7XG5cbiAgICAgICAgY2FzZSBTY3JvbGxBbGlnbm1lbnQuUmlnaHRPckJvdHRvbTpcbiAgICAgICAgICAgIHJldHVybiBlbmQ7XG5cbiAgICAgICAgY2FzZSBTY3JvbGxBbGlnbm1lbnQuTGVmdE9yVG9wOlxuICAgICAgICBjYXNlIFNjcm9sbEFsaWdubWVudC5Ub0VkZ2VJZk5lZWRlZDpcbiAgICAgICAgICAgIHJldHVybiBzdGFydDtcbiAgICB9XG59O1xuXG5jb25zdCBnZXRGcmFtZVZpZXdwb3J0ID0gKGZyYW1lOiBFbGVtZW50LCBmcmFtZVJlY3Q6IFJlYWRvbmx5PERPTVJlY3Q+KSA9PiB7XG4gICAgY29uc3QgdmlzdWFsVmlld3BvcnQgPSBmcmFtZS5vd25lckRvY3VtZW50LmRlZmF1bHRWaWV3Py52aXN1YWxWaWV3cG9ydDtcbiAgICBjb25zdCBbeCwgeSwgd2lkdGgsIGhlaWdodF0gPVxuICAgICAgICBmcmFtZSA9PT0gc2Nyb2xsaW5nRWxlbWVudChmcmFtZSlcbiAgICAgICAgICAgID8gWzAsIDAsIHZpc3VhbFZpZXdwb3J0Py53aWR0aCA/PyBmcmFtZS5jbGllbnRXaWR0aCwgdmlzdWFsVmlld3BvcnQ/LmhlaWdodCA/PyBmcmFtZS5jbGllbnRIZWlnaHRdXG4gICAgICAgICAgICA6IFtmcmFtZVJlY3QubGVmdCwgZnJhbWVSZWN0LnRvcCwgZnJhbWUuY2xpZW50V2lkdGgsIGZyYW1lLmNsaWVudEhlaWdodF07XG5cbiAgICBjb25zdCBsZWZ0ID0geCArIGZyYW1lLmNsaWVudExlZnQ7XG4gICAgY29uc3QgdG9wID0geSArIGZyYW1lLmNsaWVudFRvcDtcbiAgICBjb25zdCByaWdodCA9IGxlZnQgKyB3aWR0aDtcbiAgICBjb25zdCBib3R0b20gPSB0b3AgKyBoZWlnaHQ7XG5cbiAgICByZXR1cm4gW3RvcCwgcmlnaHQsIGJvdHRvbSwgbGVmdF0gYXMgY29uc3Q7XG59O1xuXG5jb25zdCBjb21wdXRlU2Nyb2xsSW50b1ZpZXcgPSAoZWxlbWVudDogRWxlbWVudCwgb3B0aW9uczogU2Nyb2xsSW50b1ZpZXdPcHRpb25zKTogW0VsZW1lbnQsIFNjcm9sbFRvT3B0aW9uc11bXSA9PiB7XG4gICAgLy8gQ29sbGVjdCBhbGwgdGhlIHNjcm9sbGluZyBib3hlcywgYXMgZGVmaW5lZCBpbiB0aGUgc3BlYzogaHR0cHM6Ly9kcmFmdHMuY3Nzd2cub3JnL2Nzc29tLXZpZXcvI3Njcm9sbGluZy1ib3hcbiAgICBjb25zdCBhY3Rpb25zOiBbRWxlbWVudCwgU2Nyb2xsVG9PcHRpb25zXVtdID0gW107XG5cbiAgICBsZXQgb3duZXJEb2N1bWVudCA9IGVsZW1lbnQub3duZXJEb2N1bWVudDtcbiAgICBsZXQgb3duZXJXaW5kb3cgPSBvd25lckRvY3VtZW50LmRlZmF1bHRWaWV3O1xuXG4gICAgaWYgKCFvd25lcldpbmRvdykge1xuICAgICAgICByZXR1cm4gYWN0aW9ucztcbiAgICB9XG5cbiAgICBjb25zdCBjb21wdXRlZFN0eWxlID0gd2luZG93LmdldENvbXB1dGVkU3R5bGUoZWxlbWVudCk7XG4gICAgY29uc3QgaXNMVFIgPSBjb21wdXRlZFN0eWxlLmRpcmVjdGlvbiAhPT0gXCJydGxcIjtcblxuICAgIGNvbnN0IHdyaXRpbmdNb2RlID0gbm9ybWFsaXplV3JpdGluZ01vZGUoXG4gICAgICAgIGNvbXB1dGVkU3R5bGUud3JpdGluZ01vZGUgfHxcbiAgICAgICAgICAgIGNvbXB1dGVkU3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShcIi13ZWJraXQtd3JpdGluZy1tb2RlXCIpIHx8XG4gICAgICAgICAgICBjb21wdXRlZFN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCItbXMtd3JpdGluZy1tb2RlXCIpLFxuICAgICk7XG5cbiAgICBjb25zdCBbYWxpZ25ILCBhbGlnblZdID0gdG9QaHlzaWNhbEFsaWdubWVudChvcHRpb25zLCB3cml0aW5nTW9kZSwgaXNMVFIpO1xuXG4gICAgbGV0IFt0b3AsIHJpZ2h0LCBib3R0b20sIGxlZnRdID0gZ2V0RWxlbWVudFNjcm9sbFNuYXBBcmVhKGVsZW1lbnQsIGVsZW1lbnQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCksIGNvbXB1dGVkU3R5bGUpO1xuXG4gICAgZm9yIChsZXQgZnJhbWUgPSBwYXJlbnRFbGVtZW50KGVsZW1lbnQpOyBmcmFtZSAhPT0gbnVsbDsgZnJhbWUgPSBwYXJlbnRFbGVtZW50KGZyYW1lKSkge1xuICAgICAgICBpZiAob3duZXJEb2N1bWVudCAhPT0gZnJhbWUub3duZXJEb2N1bWVudCkge1xuICAgICAgICAgICAgb3duZXJEb2N1bWVudCA9IGZyYW1lLm93bmVyRG9jdW1lbnQ7XG4gICAgICAgICAgICBvd25lcldpbmRvdyA9IG93bmVyRG9jdW1lbnQuZGVmYXVsdFZpZXc7XG4gICAgICAgICAgICBpZiAoIW93bmVyV2luZG93KSB7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IHsgbGVmdDogZFgsIHRvcDogZFkgfSA9IGZyYW1lLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICAgICAgdG9wICs9IGRZO1xuICAgICAgICAgICAgcmlnaHQgKz0gZFg7XG4gICAgICAgICAgICBib3R0b20gKz0gZFk7XG4gICAgICAgICAgICBsZWZ0ICs9IGRYO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZnJhbWVTdHlsZSA9IG93bmVyV2luZG93LmdldENvbXB1dGVkU3R5bGUoZnJhbWUpO1xuXG4gICAgICAgIGlmIChmcmFtZVN0eWxlLnBvc2l0aW9uID09PSBcImZpeGVkXCIpIHtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFpc1Njcm9sbGFibGUoZnJhbWUsIGZyYW1lU3R5bGUpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGZyYW1lUmVjdCA9IGZyYW1lLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuXG4gICAgICAgIGNvbnN0IFtmcmFtZVRvcCwgZnJhbWVSaWdodCwgZnJhbWVCb3R0b20sIGZyYW1lTGVmdF0gPSBnZXRGcmFtZVZpZXdwb3J0KGZyYW1lLCBmcmFtZVJlY3QpO1xuXG4gICAgICAgIGNvbnN0IGVBbGlnbkggPSBtYXBOZWFyZXN0KGFsaWduSCwgZnJhbWVMZWZ0LCBmcmFtZVJpZ2h0LCBmcmFtZS5jbGllbnRXaWR0aCwgbGVmdCwgcmlnaHQsIHJpZ2h0IC0gbGVmdCk7XG4gICAgICAgIGNvbnN0IGVBbGlnblYgPSBtYXBOZWFyZXN0KGFsaWduViwgZnJhbWVUb3AsIGZyYW1lQm90dG9tLCBmcmFtZS5jbGllbnRIZWlnaHQsIHRvcCwgYm90dG9tLCBib3R0b20gLSB0b3ApO1xuXG4gICAgICAgIGNvbnN0IGRpZmZYID1cbiAgICAgICAgICAgIGVBbGlnbkggPT09IG51bGwgPyAwIDogY2FsY0FsaWduRWRnZShlQWxpZ25ILCBsZWZ0LCByaWdodCkgLSBjYWxjQWxpZ25FZGdlKGVBbGlnbkgsIGZyYW1lTGVmdCwgZnJhbWVSaWdodCk7XG4gICAgICAgIGNvbnN0IGRpZmZZID1cbiAgICAgICAgICAgIGVBbGlnblYgPT09IG51bGwgPyAwIDogY2FsY0FsaWduRWRnZShlQWxpZ25WLCB0b3AsIGJvdHRvbSkgLSBjYWxjQWxpZ25FZGdlKGVBbGlnblYsIGZyYW1lVG9wLCBmcmFtZUJvdHRvbSk7XG5cbiAgICAgICAgY29uc3QgbW92ZVggPSBpc1hSZXZlcnNlZChmcmFtZVN0eWxlKVxuICAgICAgICAgICAgPyBjbGFtcChkaWZmWCwgLWZyYW1lLnNjcm9sbFdpZHRoICsgZnJhbWUuY2xpZW50V2lkdGggLSBmcmFtZS5zY3JvbGxMZWZ0LCAtZnJhbWUuc2Nyb2xsTGVmdClcbiAgICAgICAgICAgIDogY2xhbXAoZGlmZlgsIC1mcmFtZS5zY3JvbGxMZWZ0LCBmcmFtZS5zY3JvbGxXaWR0aCAtIGZyYW1lLmNsaWVudFdpZHRoIC0gZnJhbWUuc2Nyb2xsTGVmdCk7XG4gICAgICAgIGNvbnN0IG1vdmVZID0gY2xhbXAoZGlmZlksIC1mcmFtZS5zY3JvbGxUb3AsIGZyYW1lLnNjcm9sbEhlaWdodCAtIGZyYW1lLmNsaWVudEhlaWdodCAtIGZyYW1lLnNjcm9sbFRvcCk7XG5cbiAgICAgICAgYWN0aW9ucy5wdXNoKFtcbiAgICAgICAgICAgIGZyYW1lLFxuICAgICAgICAgICAgeyBsZWZ0OiBmcmFtZS5zY3JvbGxMZWZ0ICsgbW92ZVgsIHRvcDogZnJhbWUuc2Nyb2xsVG9wICsgbW92ZVksIGJlaGF2aW9yOiBvcHRpb25zLmJlaGF2aW9yIH0sXG4gICAgICAgIF0pO1xuXG4gICAgICAgIHRvcCA9IE1hdGgubWF4KHRvcCAtIG1vdmVZLCBmcmFtZVRvcCk7XG4gICAgICAgIHJpZ2h0ID0gTWF0aC5taW4ocmlnaHQgLSBtb3ZlWCwgZnJhbWVSaWdodCk7XG4gICAgICAgIGJvdHRvbSA9IE1hdGgubWluKGJvdHRvbSAtIG1vdmVZLCBmcmFtZUJvdHRvbSk7XG4gICAgICAgIGxlZnQgPSBNYXRoLm1heChsZWZ0IC0gbW92ZVgsIGZyYW1lTGVmdCk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGFjdGlvbnM7XG59O1xuXG5leHBvcnQgY29uc3Qgc2Nyb2xsSW50b1ZpZXcgPSAoXG4gICAgZWxlbWVudDogRWxlbWVudCxcbiAgICBzY3JvbGxJbnRvVmlld09wdGlvbnM/OiBTY3JvbGxJbnRvVmlld09wdGlvbnMsXG4gICAgY29uZmlnPzogSVNjcm9sbENvbmZpZyxcbik6IHZvaWQgPT4ge1xuICAgIGNvbnN0IG9wdGlvbnMgPSBzY3JvbGxJbnRvVmlld09wdGlvbnMgfHwge307XG5cbiAgICBpZiAoIWNoZWNrQmVoYXZpb3Iob3B0aW9ucy5iZWhhdmlvcikpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihmYWlsZWRFeGVjdXRlSW52YWxpZEVudW1WYWx1ZShcInNjcm9sbEludG9WaWV3XCIsIFwiRWxlbWVudFwiLCBvcHRpb25zLmJlaGF2aW9yKSk7XG4gICAgfVxuXG4gICAgY29uc3QgYWN0aW9ucyA9IGNvbXB1dGVTY3JvbGxJbnRvVmlldyhlbGVtZW50LCBvcHRpb25zKTtcblxuICAgIGFjdGlvbnMuZm9yRWFjaCgoW2ZyYW1lLCBzY3JvbGxUb09wdGlvbnNdKSA9PiB7XG4gICAgICAgIGVsZW1lbnRTY3JvbGwoZnJhbWUsIHNjcm9sbFRvT3B0aW9ucywgY29uZmlnKTtcbiAgICB9KTtcbn07XG5cbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsSW50b1ZpZXcgPSBzY3JvbGxJbnRvVmlldztcbiIsImltcG9ydCB7IGJhY2t1cE1ldGhvZCwgaXNTY3JvbGxCZWhhdmlvclN1cHBvcnRlZCwgbWFya1BvbHlmaWxsLCBtb2RpZnlQcm90b3R5cGVzIH0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcFwiO1xuaW1wb3J0IHsgc2Nyb2xsLCBzY3JvbGxCeSwgc2Nyb2xsVG8gfSBmcm9tIFwiLi9zY3JvbGwuanNcIjtcblxudHlwZSBTY3JvbGxOYW1lID0gXCJzY3JvbGxcIiB8IFwic2Nyb2xsVG9cIiB8IFwic2Nyb2xsQnlcIjtcblxudHlwZSBQYXRjaCA9IDxUIGV4dGVuZHMgU2Nyb2xsTmFtZT4ocHJvcDogVCwgZnVuYzogKEVsZW1lbnQgfCB0eXBlb2Ygd2luZG93KVtUXSkgPT4gdm9pZDtcblxuY29uc3QgY3JlYXRlUG9seWZpbGwgPVxuICAgIChzY3JvbGxOYW1lOiBTY3JvbGxOYW1lLCBwYXRjaDogUGF0Y2gpID0+XG4gICAgKGNvbmZpZz86IElTY3JvbGxDb25maWcpOiB2b2lkID0+IHtcbiAgICAgICAgaWYgKGlzU2Nyb2xsQmVoYXZpb3JTdXBwb3J0ZWQoKSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2Nyb2xsTWV0aG9kID0ge1xuICAgICAgICAgICAgc2Nyb2xsLFxuICAgICAgICAgICAgc2Nyb2xsVG8sXG4gICAgICAgICAgICBzY3JvbGxCeSxcbiAgICAgICAgfVtzY3JvbGxOYW1lXTtcblxuICAgICAgICBwYXRjaChzY3JvbGxOYW1lLCBmdW5jdGlvbiAodGhpczogRWxlbWVudCB8IHR5cGVvZiB3aW5kb3cpOiB2b2lkIHtcbiAgICAgICAgICAgIGNvbnN0IGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgICAgICAgICBpZiAoYXJndW1lbnRzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgICAgICAgICAgIHNjcm9sbE1ldGhvZCh0aGlzLCBhcmdzWzBdIGFzIFNjcm9sbFRvT3B0aW9ucywgY29uZmlnKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IGxlZnQgPSBhcmdzWzBdIGFzIG51bWJlcjtcbiAgICAgICAgICAgIGNvbnN0IHRvcCA9IGFyZ3NbMV0gYXMgbnVtYmVyO1xuICAgICAgICAgICAgc2Nyb2xsTWV0aG9kKHRoaXMsIHsgbGVmdCwgdG9wIH0pO1xuICAgICAgICB9KTtcbiAgICB9O1xuXG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbFBvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsXCIsIG1vZGlmeVByb3RvdHlwZXMpO1xuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGxUb1BvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsVG9cIiwgbW9kaWZ5UHJvdG90eXBlcyk7XG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbEJ5UG9seWZpbGwgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlUG9seWZpbGwoXCJzY3JvbGxCeVwiLCBtb2RpZnlQcm90b3R5cGVzKTtcblxuZXhwb3J0IGNvbnN0IG1vZGlmeVdpbmRvdyA9IDxUIGV4dGVuZHMgXCJzY3JvbGxcIiB8IFwic2Nyb2xsVG9cIiB8IFwic2Nyb2xsQnlcIj4ocHJvcDogVCwgZnVuYzogdHlwZW9mIHdpbmRvd1tUXSk6IHZvaWQgPT4ge1xuICAgIG1hcmtQb2x5ZmlsbChmdW5jKTtcbiAgICBiYWNrdXBNZXRob2Qod2luZG93LCBwcm9wKTtcbiAgICB3aW5kb3dbcHJvcF0gPSBmdW5jO1xufTtcblxuZXhwb3J0IGNvbnN0IHdpbmRvd1Njcm9sbFBvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsXCIsIG1vZGlmeVdpbmRvdyk7XG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsVG9Qb2x5ZmlsbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVQb2x5ZmlsbChcInNjcm9sbFRvXCIsIG1vZGlmeVdpbmRvdyk7XG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsQnlQb2x5ZmlsbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVQb2x5ZmlsbChcInNjcm9sbEJ5XCIsIG1vZGlmeVdpbmRvdyk7XG4iLCJpbXBvcnQgeyBiYWNrdXBNZXRob2QsIGlzT2JqZWN0LCBpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkLCBtb2RpZnlQcm90b3R5cGVzIH0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcFwiO1xuaW1wb3J0IHsgZWxlbWVudFNjcm9sbEludG9WaWV3IH0gZnJvbSBcIi4vc2Nyb2xsSW50b1ZpZXcuanNcIjtcblxuZnVuY3Rpb24gZWxlbWVudFNjcm9sbEludG9WaWV3Qm9vbGVhbih0aGlzOiBFbGVtZW50LCBhbGlnblRvVG9wPzogdW5rbm93bikge1xuICAgIGVsZW1lbnRTY3JvbGxJbnRvVmlldyh0aGlzLCB7XG4gICAgICAgIGJsb2NrOiBhbGlnblRvVG9wID8/IHRydWUgPyBcInN0YXJ0XCIgOiBcImVuZFwiLFxuICAgICAgICBpbmxpbmU6IFwibmVhcmVzdFwiLFxuICAgIH0pO1xufVxuXG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbEludG9WaWV3UG9seWZpbGwgPSAoY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQgPT4ge1xuICAgIGlmIChpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkKCkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9yaWdpbmFsRnVuYyA9IGJhY2t1cE1ldGhvZCh3aW5kb3cuSFRNTEVsZW1lbnQucHJvdG90eXBlLCBcInNjcm9sbEludG9WaWV3XCIsIGVsZW1lbnRTY3JvbGxJbnRvVmlld0Jvb2xlYW4pO1xuXG4gICAgbW9kaWZ5UHJvdG90eXBlcyhcInNjcm9sbEludG9WaWV3XCIsIGZ1bmN0aW9uIHNjcm9sbEludG9WaWV3KHRoaXM6IEVsZW1lbnQpOiB2b2lkIHtcbiAgICAgICAgY29uc3QgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgICAgY29uc3Qgb3B0aW9ucyA9IGFyZ3NbMF0gYXMgdW5rbm93bjtcblxuICAgICAgICBpZiAoYXJncy5sZW5ndGggPT09IDEgJiYgaXNPYmplY3Qob3B0aW9ucykpIHtcbiAgICAgICAgICAgIGVsZW1lbnRTY3JvbGxJbnRvVmlldyh0aGlzLCBvcHRpb25zIGFzIFNjcm9sbEludG9WaWV3T3B0aW9ucywgY29uZmlnKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIG9yaWdpbmFsRnVuYy5hcHBseSh0aGlzLCBhcmdzIGFzIG5ldmVyKTtcbiAgICB9KTtcbn07XG4iLCJpbXBvcnQgeyBpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkIH0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcC5qc1wiO1xuaW1wb3J0IHtcbiAgICBlbGVtZW50U2Nyb2xsQnlQb2x5ZmlsbCxcbiAgICBlbGVtZW50U2Nyb2xsUG9seWZpbGwsXG4gICAgZWxlbWVudFNjcm9sbFRvUG9seWZpbGwsXG4gICAgd2luZG93U2Nyb2xsQnlQb2x5ZmlsbCxcbiAgICB3aW5kb3dTY3JvbGxQb2x5ZmlsbCxcbiAgICB3aW5kb3dTY3JvbGxUb1BvbHlmaWxsLFxufSBmcm9tIFwiLi9zY3JvbGwucG9seWZpbGwuanNcIjtcbmltcG9ydCB7IGVsZW1lbnRTY3JvbGxJbnRvVmlld1BvbHlmaWxsIH0gZnJvbSBcIi4vc2Nyb2xsSW50b1ZpZXcucG9seWZpbGwuanNcIjtcblxuZXhwb3J0ICogZnJvbSBcIi4vc2Nyb2xsLnBvbHlmaWxsLmpzXCI7XG5leHBvcnQgKiBmcm9tIFwiLi9zY3JvbGxJbnRvVmlldy5wb2x5ZmlsbC5qc1wiO1xuXG5leHBvcnQgY29uc3QgcG9seWZpbGwgPSAoY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQgPT4ge1xuICAgIGlmIChpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkKCkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGVsZW1lbnRTY3JvbGxQb2x5ZmlsbChjb25maWcpO1xuICAgIGVsZW1lbnRTY3JvbGxUb1BvbHlmaWxsKGNvbmZpZyk7XG4gICAgZWxlbWVudFNjcm9sbEJ5UG9seWZpbGwoY29uZmlnKTtcbiAgICBlbGVtZW50U2Nyb2xsSW50b1ZpZXdQb2x5ZmlsbChjb25maWcpO1xuXG4gICAgd2luZG93U2Nyb2xsUG9seWZpbGwoY29uZmlnKTtcbiAgICB3aW5kb3dTY3JvbGxUb1BvbHlmaWxsKGNvbmZpZyk7XG4gICAgd2luZG93U2Nyb2xsQnlQb2x5ZmlsbChjb25maWcpO1xufTtcbiIsIi8qXG4gICAgIF8gXyAgICAgIF8gICAgICAgX1xuIF9fX3wgKF8pIF9fX3wgfCBfXyAgKF8pX19fXG4vIF9ffCB8IHwvIF9ffCB8LyAvICB8IC8gX198XG5cXF9fIFxcIHwgfCAoX198ICAgPCBfIHwgXFxfXyBcXFxufF9fXy9ffF98XFxfX198X3xcXF8oXykvIHxfX18vXG4gICAgICAgICAgICAgICAgICAgfF9fL1xuXG4gVmVyc2lvbjogMS44LjFcbiAgQXV0aG9yOiBLZW4gV2hlZWxlclxuIFdlYnNpdGU6IGh0dHA6Ly9rZW53aGVlbGVyLmdpdGh1Yi5pb1xuICAgIERvY3M6IGh0dHA6Ly9rZW53aGVlbGVyLmdpdGh1Yi5pby9zbGlja1xuICAgIFJlcG86IGh0dHA6Ly9naXRodWIuY29tL2tlbndoZWVsZXIvc2xpY2tcbiAgSXNzdWVzOiBodHRwOi8vZ2l0aHViLmNvbS9rZW53aGVlbGVyL3NsaWNrL2lzc3Vlc1xuXG4gKi9cbi8qIGdsb2JhbCB3aW5kb3csIGRvY3VtZW50LCBkZWZpbmUsIGpRdWVyeSwgc2V0SW50ZXJ2YWwsIGNsZWFySW50ZXJ2YWwgKi9cbjsoZnVuY3Rpb24oZmFjdG9yeSkge1xuICAgICd1c2Ugc3RyaWN0JztcbiAgICBpZiAodHlwZW9mIGRlZmluZSA9PT0gJ2Z1bmN0aW9uJyAmJiBkZWZpbmUuYW1kKSB7XG4gICAgICAgIGRlZmluZShbJ2pxdWVyeSddLCBmYWN0b3J5KTtcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiBleHBvcnRzICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBtb2R1bGUuZXhwb3J0cyA9IGZhY3RvcnkocmVxdWlyZSgnanF1ZXJ5JykpO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIGZhY3RvcnkoalF1ZXJ5KTtcbiAgICB9XG5cbn0oZnVuY3Rpb24oJCkge1xuICAgICd1c2Ugc3RyaWN0JztcbiAgICB2YXIgU2xpY2sgPSB3aW5kb3cuU2xpY2sgfHwge307XG5cbiAgICBTbGljayA9IChmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgaW5zdGFuY2VVaWQgPSAwO1xuXG4gICAgICAgIGZ1bmN0aW9uIFNsaWNrKGVsZW1lbnQsIHNldHRpbmdzKSB7XG5cbiAgICAgICAgICAgIHZhciBfID0gdGhpcywgZGF0YVNldHRpbmdzO1xuXG4gICAgICAgICAgICBfLmRlZmF1bHRzID0ge1xuICAgICAgICAgICAgICAgIGFjY2Vzc2liaWxpdHk6IHRydWUsXG4gICAgICAgICAgICAgICAgYWRhcHRpdmVIZWlnaHQ6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGFwcGVuZEFycm93czogJChlbGVtZW50KSxcbiAgICAgICAgICAgICAgICBhcHBlbmREb3RzOiAkKGVsZW1lbnQpLFxuICAgICAgICAgICAgICAgIGFycm93czogdHJ1ZSxcbiAgICAgICAgICAgICAgICBhc05hdkZvcjogbnVsbCxcbiAgICAgICAgICAgICAgICBwcmV2QXJyb3c6ICc8YnV0dG9uIGNsYXNzPVwic2xpY2stcHJldlwiIGFyaWEtbGFiZWw9XCJQcmV2aW91c1wiIHR5cGU9XCJidXR0b25cIj5QcmV2aW91czwvYnV0dG9uPicsXG4gICAgICAgICAgICAgICAgbmV4dEFycm93OiAnPGJ1dHRvbiBjbGFzcz1cInNsaWNrLW5leHRcIiBhcmlhLWxhYmVsPVwiTmV4dFwiIHR5cGU9XCJidXR0b25cIj5OZXh0PC9idXR0b24+JyxcbiAgICAgICAgICAgICAgICBhdXRvcGxheTogZmFsc2UsXG4gICAgICAgICAgICAgICAgYXV0b3BsYXlTcGVlZDogMzAwMCxcbiAgICAgICAgICAgICAgICBjZW50ZXJNb2RlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBjZW50ZXJQYWRkaW5nOiAnNTBweCcsXG4gICAgICAgICAgICAgICAgY3NzRWFzZTogJ2Vhc2UnLFxuICAgICAgICAgICAgICAgIGN1c3RvbVBhZ2luZzogZnVuY3Rpb24oc2xpZGVyLCBpKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiAkKCc8YnV0dG9uIHR5cGU9XCJidXR0b25cIiAvPicpLnRleHQoaSArIDEpO1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZG90czogZmFsc2UsXG4gICAgICAgICAgICAgICAgZG90c0NsYXNzOiAnc2xpY2stZG90cycsXG4gICAgICAgICAgICAgICAgZHJhZ2dhYmxlOiB0cnVlLFxuICAgICAgICAgICAgICAgIGVhc2luZzogJ2xpbmVhcicsXG4gICAgICAgICAgICAgICAgZWRnZUZyaWN0aW9uOiAwLjM1LFxuICAgICAgICAgICAgICAgIGZhZGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGZvY3VzT25TZWxlY3Q6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGZvY3VzT25DaGFuZ2U6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGluZmluaXRlOiB0cnVlLFxuICAgICAgICAgICAgICAgIGluaXRpYWxTbGlkZTogMCxcbiAgICAgICAgICAgICAgICBsYXp5TG9hZDogJ29uZGVtYW5kJyxcbiAgICAgICAgICAgICAgICBtb2JpbGVGaXJzdDogZmFsc2UsXG4gICAgICAgICAgICAgICAgcGF1c2VPbkhvdmVyOiB0cnVlLFxuICAgICAgICAgICAgICAgIHBhdXNlT25Gb2N1czogdHJ1ZSxcbiAgICAgICAgICAgICAgICBwYXVzZU9uRG90c0hvdmVyOiBmYWxzZSxcbiAgICAgICAgICAgICAgICByZXNwb25kVG86ICd3aW5kb3cnLFxuICAgICAgICAgICAgICAgIHJlc3BvbnNpdmU6IG51bGwsXG4gICAgICAgICAgICAgICAgcm93czogMSxcbiAgICAgICAgICAgICAgICBydGw6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlOiAnJyxcbiAgICAgICAgICAgICAgICBzbGlkZXNQZXJSb3c6IDEsXG4gICAgICAgICAgICAgICAgc2xpZGVzVG9TaG93OiAxLFxuICAgICAgICAgICAgICAgIHNsaWRlc1RvU2Nyb2xsOiAxLFxuICAgICAgICAgICAgICAgIHNwZWVkOiA1MDAsXG4gICAgICAgICAgICAgICAgc3dpcGU6IHRydWUsXG4gICAgICAgICAgICAgICAgc3dpcGVUb1NsaWRlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB0b3VjaE1vdmU6IHRydWUsXG4gICAgICAgICAgICAgICAgdG91Y2hUaHJlc2hvbGQ6IDUsXG4gICAgICAgICAgICAgICAgdXNlQ1NTOiB0cnVlLFxuICAgICAgICAgICAgICAgIHVzZVRyYW5zZm9ybTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB2YXJpYWJsZVdpZHRoOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbDogZmFsc2UsXG4gICAgICAgICAgICAgICAgdmVydGljYWxTd2lwaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB3YWl0Rm9yQW5pbWF0ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IDEwMDBcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIF8uaW5pdGlhbHMgPSB7XG4gICAgICAgICAgICAgICAgYW5pbWF0aW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBkcmFnZ2luZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgYXV0b1BsYXlUaW1lcjogbnVsbCxcbiAgICAgICAgICAgICAgICBjdXJyZW50RGlyZWN0aW9uOiAwLFxuICAgICAgICAgICAgICAgIGN1cnJlbnRMZWZ0OiBudWxsLFxuICAgICAgICAgICAgICAgIGN1cnJlbnRTbGlkZTogMCxcbiAgICAgICAgICAgICAgICBkaXJlY3Rpb246IDEsXG4gICAgICAgICAgICAgICAgJGRvdHM6IG51bGwsXG4gICAgICAgICAgICAgICAgbGlzdFdpZHRoOiBudWxsLFxuICAgICAgICAgICAgICAgIGxpc3RIZWlnaHQ6IG51bGwsXG4gICAgICAgICAgICAgICAgbG9hZEluZGV4OiAwLFxuICAgICAgICAgICAgICAgICRuZXh0QXJyb3c6IG51bGwsXG4gICAgICAgICAgICAgICAgJHByZXZBcnJvdzogbnVsbCxcbiAgICAgICAgICAgICAgICBzY3JvbGxpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlQ291bnQ6IG51bGwsXG4gICAgICAgICAgICAgICAgc2xpZGVXaWR0aDogbnVsbCxcbiAgICAgICAgICAgICAgICAkc2xpZGVUcmFjazogbnVsbCxcbiAgICAgICAgICAgICAgICAkc2xpZGVzOiBudWxsLFxuICAgICAgICAgICAgICAgIHNsaWRpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0OiAwLFxuICAgICAgICAgICAgICAgIHN3aXBlTGVmdDogbnVsbCxcbiAgICAgICAgICAgICAgICBzd2lwaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAkbGlzdDogbnVsbCxcbiAgICAgICAgICAgICAgICB0b3VjaE9iamVjdDoge30sXG4gICAgICAgICAgICAgICAgdHJhbnNmb3Jtc0VuYWJsZWQ6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHVuc2xpY2tlZDogZmFsc2VcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICQuZXh0ZW5kKF8sIF8uaW5pdGlhbHMpO1xuXG4gICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPSBudWxsO1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9IG51bGw7XG4gICAgICAgICAgICBfLmFuaW1Qcm9wID0gbnVsbDtcbiAgICAgICAgICAgIF8uYnJlYWtwb2ludHMgPSBbXTtcbiAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzID0gW107XG4gICAgICAgICAgICBfLmNzc1RyYW5zaXRpb25zID0gZmFsc2U7XG4gICAgICAgICAgICBfLmZvY3Vzc2VkID0gZmFsc2U7XG4gICAgICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG4gICAgICAgICAgICBfLmhpZGRlbiA9ICdoaWRkZW4nO1xuICAgICAgICAgICAgXy5wYXVzZWQgPSB0cnVlO1xuICAgICAgICAgICAgXy5wb3NpdGlvblByb3AgPSBudWxsO1xuICAgICAgICAgICAgXy5yZXNwb25kVG8gPSBudWxsO1xuICAgICAgICAgICAgXy5yb3dDb3VudCA9IDE7XG4gICAgICAgICAgICBfLnNob3VsZENsaWNrID0gdHJ1ZTtcbiAgICAgICAgICAgIF8uJHNsaWRlciA9ICQoZWxlbWVudCk7XG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IG51bGw7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSBudWxsO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9IG51bGw7XG4gICAgICAgICAgICBfLnZpc2liaWxpdHlDaGFuZ2UgPSAndmlzaWJpbGl0eWNoYW5nZSc7XG4gICAgICAgICAgICBfLndpbmRvd1dpZHRoID0gMDtcbiAgICAgICAgICAgIF8ud2luZG93VGltZXIgPSBudWxsO1xuXG4gICAgICAgICAgICBkYXRhU2V0dGluZ3MgPSAkKGVsZW1lbnQpLmRhdGEoJ3NsaWNrJykgfHwge307XG5cbiAgICAgICAgICAgIF8ub3B0aW9ucyA9ICQuZXh0ZW5kKHt9LCBfLmRlZmF1bHRzLCBzZXR0aW5ncywgZGF0YVNldHRpbmdzKTtcblxuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuXG4gICAgICAgICAgICBfLm9yaWdpbmFsU2V0dGluZ3MgPSBfLm9wdGlvbnM7XG5cbiAgICAgICAgICAgIGlmICh0eXBlb2YgZG9jdW1lbnQubW96SGlkZGVuICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgIF8uaGlkZGVuID0gJ21vekhpZGRlbic7XG4gICAgICAgICAgICAgICAgXy52aXNpYmlsaXR5Q2hhbmdlID0gJ21venZpc2liaWxpdHljaGFuZ2UnO1xuICAgICAgICAgICAgfSBlbHNlIGlmICh0eXBlb2YgZG9jdW1lbnQud2Via2l0SGlkZGVuICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgIF8uaGlkZGVuID0gJ3dlYmtpdEhpZGRlbic7XG4gICAgICAgICAgICAgICAgXy52aXNpYmlsaXR5Q2hhbmdlID0gJ3dlYmtpdHZpc2liaWxpdHljaGFuZ2UnO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLmF1dG9QbGF5ID0gJC5wcm94eShfLmF1dG9QbGF5LCBfKTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlDbGVhciA9ICQucHJveHkoXy5hdXRvUGxheUNsZWFyLCBfKTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlJdGVyYXRvciA9ICQucHJveHkoXy5hdXRvUGxheUl0ZXJhdG9yLCBfKTtcbiAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUgPSAkLnByb3h5KF8uY2hhbmdlU2xpZGUsIF8pO1xuICAgICAgICAgICAgXy5jbGlja0hhbmRsZXIgPSAkLnByb3h5KF8uY2xpY2tIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uc2VsZWN0SGFuZGxlciA9ICQucHJveHkoXy5zZWxlY3RIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uc2V0UG9zaXRpb24gPSAkLnByb3h5KF8uc2V0UG9zaXRpb24sIF8pO1xuICAgICAgICAgICAgXy5zd2lwZUhhbmRsZXIgPSAkLnByb3h5KF8uc3dpcGVIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uZHJhZ0hhbmRsZXIgPSAkLnByb3h5KF8uZHJhZ0hhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5rZXlIYW5kbGVyID0gJC5wcm94eShfLmtleUhhbmRsZXIsIF8pO1xuXG4gICAgICAgICAgICBfLmluc3RhbmNlVWlkID0gaW5zdGFuY2VVaWQrKztcblxuICAgICAgICAgICAgLy8gQSBzaW1wbGUgd2F5IHRvIGNoZWNrIGZvciBIVE1MIHN0cmluZ3NcbiAgICAgICAgICAgIC8vIFN0cmljdCBIVE1MIHJlY29nbml0aW9uIChtdXN0IHN0YXJ0IHdpdGggPClcbiAgICAgICAgICAgIC8vIEV4dHJhY3RlZCBmcm9tIGpRdWVyeSB2MS4xMSBzb3VyY2VcbiAgICAgICAgICAgIF8uaHRtbEV4cHIgPSAvXig/OlxccyooPFtcXHdcXFddKz4pW14+XSopJC87XG5cblxuICAgICAgICAgICAgXy5yZWdpc3RlckJyZWFrcG9pbnRzKCk7XG4gICAgICAgICAgICBfLmluaXQodHJ1ZSk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBTbGljaztcblxuICAgIH0oKSk7XG5cbiAgICBTbGljay5wcm90b3R5cGUuYWN0aXZhdGVBREEgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWFjdGl2ZScpLmF0dHIoe1xuICAgICAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ2ZhbHNlJ1xuICAgICAgICB9KS5maW5kKCdhLCBpbnB1dCwgYnV0dG9uLCBzZWxlY3QnKS5hdHRyKHtcbiAgICAgICAgICAgICd0YWJpbmRleCc6ICcwJ1xuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYWRkU2xpZGUgPSBTbGljay5wcm90b3R5cGUuc2xpY2tBZGQgPSBmdW5jdGlvbihtYXJrdXAsIGluZGV4LCBhZGRCZWZvcmUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKHR5cGVvZihpbmRleCkgPT09ICdib29sZWFuJykge1xuICAgICAgICAgICAgYWRkQmVmb3JlID0gaW5kZXg7XG4gICAgICAgICAgICBpbmRleCA9IG51bGw7XG4gICAgICAgIH0gZWxzZSBpZiAoaW5kZXggPCAwIHx8IChpbmRleCA+PSBfLnNsaWRlQ291bnQpKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgIGlmICh0eXBlb2YoaW5kZXgpID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgaWYgKGluZGV4ID09PSAwICYmIF8uJHNsaWRlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGFkZEJlZm9yZSkge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5pbnNlcnRCZWZvcmUoXy4kc2xpZGVzLmVxKGluZGV4KSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5pbnNlcnRBZnRlcihfLiRzbGlkZXMuZXEoaW5kZXgpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlmIChhZGRCZWZvcmUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkucHJlcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXMgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suYXBwZW5kKF8uJHNsaWRlcyk7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVhY2goZnVuY3Rpb24oaW5kZXgsIGVsZW1lbnQpIHtcbiAgICAgICAgICAgICQoZWxlbWVudCkuYXR0cignZGF0YS1zbGljay1pbmRleCcsIGluZGV4KTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBfLiRzbGlkZXM7XG5cbiAgICAgICAgXy5yZWluaXQoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYW5pbWF0ZUhlaWdodCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAxICYmIF8ub3B0aW9ucy5hZGFwdGl2ZUhlaWdodCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB2YXIgdGFyZ2V0SGVpZ2h0ID0gXy4kc2xpZGVzLmVxKF8uY3VycmVudFNsaWRlKS5vdXRlckhlaWdodCh0cnVlKTtcbiAgICAgICAgICAgIF8uJGxpc3QuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgaGVpZ2h0OiB0YXJnZXRIZWlnaHRcbiAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCk7XG4gICAgICAgIH1cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFuaW1hdGVTbGlkZSA9IGZ1bmN0aW9uKHRhcmdldExlZnQsIGNhbGxiYWNrKSB7XG5cbiAgICAgICAgdmFyIGFuaW1Qcm9wcyA9IHt9LFxuICAgICAgICAgICAgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hbmltYXRlSGVpZ2h0KCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUgJiYgXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IC10YXJnZXRMZWZ0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLnRyYW5zZm9ybXNFbmFibGVkID09PSBmYWxzZSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICBsZWZ0OiB0YXJnZXRMZWZ0XG4gICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIHRvcDogdGFyZ2V0TGVmdFxuICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZywgY2FsbGJhY2spO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uY3VycmVudExlZnQgPSAtKF8uY3VycmVudExlZnQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAkKHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVN0YXJ0OiBfLmN1cnJlbnRMZWZ0XG4gICAgICAgICAgICAgICAgfSkuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1TdGFydDogdGFyZ2V0TGVmdFxuICAgICAgICAgICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IF8ub3B0aW9ucy5zcGVlZCxcbiAgICAgICAgICAgICAgICAgICAgZWFzaW5nOiBfLm9wdGlvbnMuZWFzaW5nLFxuICAgICAgICAgICAgICAgICAgICBzdGVwOiBmdW5jdGlvbihub3cpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vdyA9IE1hdGguY2VpbChub3cpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlKCcgK1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub3cgKyAncHgsIDBweCknO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKGFuaW1Qcm9wcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUoMHB4LCcgK1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub3cgKyAncHgpJztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhhbmltUHJvcHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZTogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYWxsYmFjay5jYWxsKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIF8uYXBwbHlUcmFuc2l0aW9uKCk7XG4gICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IE1hdGguY2VpbCh0YXJnZXRMZWZ0KTtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUzZCgnICsgdGFyZ2V0TGVmdCArICdweCwgMHB4LCAwcHgpJztcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlM2QoMHB4LCcgKyB0YXJnZXRMZWZ0ICsgJ3B4LCAwcHgpJztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoYW5pbVByb3BzKTtcblxuICAgICAgICAgICAgICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBfLmRpc2FibGVUcmFuc2l0aW9uKCk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrLmNhbGwoKTtcbiAgICAgICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE5hdlRhcmdldCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGFzTmF2Rm9yID0gXy5vcHRpb25zLmFzTmF2Rm9yO1xuXG4gICAgICAgIGlmICggYXNOYXZGb3IgJiYgYXNOYXZGb3IgIT09IG51bGwgKSB7XG4gICAgICAgICAgICBhc05hdkZvciA9ICQoYXNOYXZGb3IpLm5vdChfLiRzbGlkZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGFzTmF2Rm9yO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hc05hdkZvciA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYXNOYXZGb3IgPSBfLmdldE5hdlRhcmdldCgpO1xuXG4gICAgICAgIGlmICggYXNOYXZGb3IgIT09IG51bGwgJiYgdHlwZW9mIGFzTmF2Rm9yID09PSAnb2JqZWN0JyApIHtcbiAgICAgICAgICAgIGFzTmF2Rm9yLmVhY2goZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgdmFyIHRhcmdldCA9ICQodGhpcykuc2xpY2soJ2dldFNsaWNrJyk7XG4gICAgICAgICAgICAgICAgaWYoIXRhcmdldC51bnNsaWNrZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0LnNsaWRlSGFuZGxlcihpbmRleCwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXBwbHlUcmFuc2l0aW9uID0gZnVuY3Rpb24oc2xpZGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0cmFuc2l0aW9uID0ge307XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdHJhbnNpdGlvbltfLnRyYW5zaXRpb25UeXBlXSA9IF8udHJhbnNmb3JtVHlwZSArICcgJyArIF8ub3B0aW9ucy5zcGVlZCArICdtcyAnICsgXy5vcHRpb25zLmNzc0Vhc2U7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0cmFuc2l0aW9uW18udHJhbnNpdGlvblR5cGVdID0gJ29wYWNpdHkgJyArIF8ub3B0aW9ucy5zcGVlZCArICdtcyAnICsgXy5vcHRpb25zLmNzc0Vhc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZSkuY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmF1dG9QbGF5ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXlDbGVhcigpO1xuXG4gICAgICAgIGlmICggXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlUaW1lciA9IHNldEludGVydmFsKCBfLmF1dG9QbGF5SXRlcmF0b3IsIF8ub3B0aW9ucy5hdXRvcGxheVNwZWVkICk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXV0b1BsYXlDbGVhciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5hdXRvUGxheVRpbWVyKSB7XG4gICAgICAgICAgICBjbGVhckludGVydmFsKF8uYXV0b1BsYXlUaW1lcik7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXV0b1BsYXlJdGVyYXRvciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHNsaWRlVG8gPSBfLmN1cnJlbnRTbGlkZSArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICBpZiAoICFfLnBhdXNlZCAmJiAhXy5pbnRlcnJ1cHRlZCAmJiAhXy5mb2N1c3NlZCApIHtcblxuICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICkge1xuXG4gICAgICAgICAgICAgICAgaWYgKCBfLmRpcmVjdGlvbiA9PT0gMSAmJiAoIF8uY3VycmVudFNsaWRlICsgMSApID09PSAoIF8uc2xpZGVDb3VudCAtIDEgKSkge1xuICAgICAgICAgICAgICAgICAgICBfLmRpcmVjdGlvbiA9IDA7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgZWxzZSBpZiAoIF8uZGlyZWN0aW9uID09PSAwICkge1xuXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlVG8gPSBfLmN1cnJlbnRTbGlkZSAtIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICAgICAgICAgICAgICBpZiAoIF8uY3VycmVudFNsaWRlIC0gMSA9PT0gMCApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uZGlyZWN0aW9uID0gMTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKCBzbGlkZVRvICk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZEFycm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSApIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93ID0gJChfLm9wdGlvbnMucHJldkFycm93KS5hZGRDbGFzcygnc2xpY2stYXJyb3cnKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdyA9ICQoXy5vcHRpb25zLm5leHRBcnJvdykuYWRkQ2xhc3MoJ3NsaWNrLWFycm93Jyk7XG5cbiAgICAgICAgICAgIGlmKCBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuXG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1oaWRkZW4nKS5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiB0YWJpbmRleCcpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2staGlkZGVuJykucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gdGFiaW5kZXgnKTtcblxuICAgICAgICAgICAgICAgIGlmIChfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLnByZXZBcnJvdykpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnByZXBlbmRUbyhfLm9wdGlvbnMuYXBwZW5kQXJyb3dzKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5uZXh0QXJyb3cpKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5hcHBlbmRUbyhfLm9wdGlvbnMuYXBwZW5kQXJyb3dzKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlICE9PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvd1xuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LmFkZCggXy4kbmV4dEFycm93IClcblxuICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICdhcmlhLWRpc2FibGVkJzogJ3RydWUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGREb3RzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgaSwgZG90O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stZG90dGVkJyk7XG5cbiAgICAgICAgICAgIGRvdCA9ICQoJzx1bCAvPicpLmFkZENsYXNzKF8ub3B0aW9ucy5kb3RzQ2xhc3MpO1xuXG4gICAgICAgICAgICBmb3IgKGkgPSAwOyBpIDw9IF8uZ2V0RG90Q291bnQoKTsgaSArPSAxKSB7XG4gICAgICAgICAgICAgICAgZG90LmFwcGVuZCgkKCc8bGkgLz4nKS5hcHBlbmQoXy5vcHRpb25zLmN1c3RvbVBhZ2luZy5jYWxsKHRoaXMsIF8sIGkpKSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uJGRvdHMgPSBkb3QuYXBwZW5kVG8oXy5vcHRpb25zLmFwcGVuZERvdHMpO1xuXG4gICAgICAgICAgICBfLiRkb3RzLmZpbmQoJ2xpJykuZmlyc3QoKS5hZGRDbGFzcygnc2xpY2stYWN0aXZlJyk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZE91dCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZXMgPVxuICAgICAgICAgICAgXy4kc2xpZGVyXG4gICAgICAgICAgICAgICAgLmNoaWxkcmVuKCBfLm9wdGlvbnMuc2xpZGUgKyAnOm5vdCguc2xpY2stY2xvbmVkKScpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1zbGlkZScpO1xuXG4gICAgICAgIF8uc2xpZGVDb3VudCA9IF8uJHNsaWRlcy5sZW5ndGg7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVhY2goZnVuY3Rpb24oaW5kZXgsIGVsZW1lbnQpIHtcbiAgICAgICAgICAgICQoZWxlbWVudClcbiAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1zbGljay1pbmRleCcsIGluZGV4KVxuICAgICAgICAgICAgICAgIC5kYXRhKCdvcmlnaW5hbFN0eWxpbmcnLCAkKGVsZW1lbnQpLmF0dHIoJ3N0eWxlJykgfHwgJycpO1xuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLXNsaWRlcicpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2sgPSAoXy5zbGlkZUNvdW50ID09PSAwKSA/XG4gICAgICAgICAgICAkKCc8ZGl2IGNsYXNzPVwic2xpY2stdHJhY2tcIi8+JykuYXBwZW5kVG8oXy4kc2xpZGVyKSA6XG4gICAgICAgICAgICBfLiRzbGlkZXMud3JhcEFsbCgnPGRpdiBjbGFzcz1cInNsaWNrLXRyYWNrXCIvPicpLnBhcmVudCgpO1xuXG4gICAgICAgIF8uJGxpc3QgPSBfLiRzbGlkZVRyYWNrLndyYXAoXG4gICAgICAgICAgICAnPGRpdiBjbGFzcz1cInNsaWNrLWxpc3RcIi8+JykucGFyZW50KCk7XG4gICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKCdvcGFjaXR5JywgMCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlIHx8IF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA9IDE7XG4gICAgICAgIH1cblxuICAgICAgICAkKCdpbWdbZGF0YS1sYXp5XScsIF8uJHNsaWRlcikubm90KCdbc3JjXScpLmFkZENsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICAgICAgXy5zZXR1cEluZmluaXRlKCk7XG5cbiAgICAgICAgXy5idWlsZEFycm93cygpO1xuXG4gICAgICAgIF8uYnVpbGREb3RzKCk7XG5cbiAgICAgICAgXy51cGRhdGVEb3RzKCk7XG5cblxuICAgICAgICBfLnNldFNsaWRlQ2xhc3Nlcyh0eXBlb2YgXy5jdXJyZW50U2xpZGUgPT09ICdudW1iZXInID8gXy5jdXJyZW50U2xpZGUgOiAwKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRyYWdnYWJsZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kbGlzdC5hZGRDbGFzcygnZHJhZ2dhYmxlJyk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGRSb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBhLCBiLCBjLCBuZXdTbGlkZXMsIG51bU9mU2xpZGVzLCBvcmlnaW5hbFNsaWRlcyxzbGlkZXNQZXJTZWN0aW9uO1xuXG4gICAgICAgIG5ld1NsaWRlcyA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICAgICAgb3JpZ2luYWxTbGlkZXMgPSBfLiRzbGlkZXIuY2hpbGRyZW4oKTtcblxuICAgICAgICBpZihfLm9wdGlvbnMucm93cyA+IDApIHtcblxuICAgICAgICAgICAgc2xpZGVzUGVyU2VjdGlvbiA9IF8ub3B0aW9ucy5zbGlkZXNQZXJSb3cgKiBfLm9wdGlvbnMucm93cztcbiAgICAgICAgICAgIG51bU9mU2xpZGVzID0gTWF0aC5jZWlsKFxuICAgICAgICAgICAgICAgIG9yaWdpbmFsU2xpZGVzLmxlbmd0aCAvIHNsaWRlc1BlclNlY3Rpb25cbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGZvcihhID0gMDsgYSA8IG51bU9mU2xpZGVzOyBhKyspe1xuICAgICAgICAgICAgICAgIHZhciBzbGlkZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICAgICAgICAgIGZvcihiID0gMDsgYiA8IF8ub3B0aW9ucy5yb3dzOyBiKyspIHtcbiAgICAgICAgICAgICAgICAgICAgdmFyIHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICAgICAgICAgICAgICBmb3IoYyA9IDA7IGMgPCBfLm9wdGlvbnMuc2xpZGVzUGVyUm93OyBjKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0YXJnZXQgPSAoYSAqIHNsaWRlc1BlclNlY3Rpb24gKyAoKGIgKiBfLm9wdGlvbnMuc2xpZGVzUGVyUm93KSArIGMpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChvcmlnaW5hbFNsaWRlcy5nZXQodGFyZ2V0KSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJvdy5hcHBlbmRDaGlsZChvcmlnaW5hbFNsaWRlcy5nZXQodGFyZ2V0KSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgc2xpZGUuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbmV3U2xpZGVzLmFwcGVuZENoaWxkKHNsaWRlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy4kc2xpZGVyLmVtcHR5KCkuYXBwZW5kKG5ld1NsaWRlcyk7XG4gICAgICAgICAgICBfLiRzbGlkZXIuY2hpbGRyZW4oKS5jaGlsZHJlbigpLmNoaWxkcmVuKClcbiAgICAgICAgICAgICAgICAuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgJ3dpZHRoJzooMTAwIC8gXy5vcHRpb25zLnNsaWRlc1BlclJvdykgKyAnJScsXG4gICAgICAgICAgICAgICAgICAgICdkaXNwbGF5JzogJ2lubGluZS1ibG9jaydcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNoZWNrUmVzcG9uc2l2ZSA9IGZ1bmN0aW9uKGluaXRpYWwsIGZvcmNlVXBkYXRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYnJlYWtwb2ludCwgdGFyZ2V0QnJlYWtwb2ludCwgcmVzcG9uZFRvV2lkdGgsIHRyaWdnZXJCcmVha3BvaW50ID0gZmFsc2U7XG4gICAgICAgIHZhciBzbGlkZXJXaWR0aCA9IF8uJHNsaWRlci53aWR0aCgpO1xuICAgICAgICB2YXIgd2luZG93V2lkdGggPSB3aW5kb3cuaW5uZXJXaWR0aCB8fCAkKHdpbmRvdykud2lkdGgoKTtcblxuICAgICAgICBpZiAoXy5yZXNwb25kVG8gPT09ICd3aW5kb3cnKSB7XG4gICAgICAgICAgICByZXNwb25kVG9XaWR0aCA9IHdpbmRvd1dpZHRoO1xuICAgICAgICB9IGVsc2UgaWYgKF8ucmVzcG9uZFRvID09PSAnc2xpZGVyJykge1xuICAgICAgICAgICAgcmVzcG9uZFRvV2lkdGggPSBzbGlkZXJXaWR0aDtcbiAgICAgICAgfSBlbHNlIGlmIChfLnJlc3BvbmRUbyA9PT0gJ21pbicpIHtcbiAgICAgICAgICAgIHJlc3BvbmRUb1dpZHRoID0gTWF0aC5taW4od2luZG93V2lkdGgsIHNsaWRlcldpZHRoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLnJlc3BvbnNpdmUgJiZcbiAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlLmxlbmd0aCAmJlxuICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludCA9IG51bGw7XG5cbiAgICAgICAgICAgIGZvciAoYnJlYWtwb2ludCBpbiBfLmJyZWFrcG9pbnRzKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uYnJlYWtwb2ludHMuaGFzT3duUHJvcGVydHkoYnJlYWtwb2ludCkpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3JpZ2luYWxTZXR0aW5ncy5tb2JpbGVGaXJzdCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXNwb25kVG9XaWR0aCA8IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50ID0gXy5icmVha3BvaW50c1ticmVha3BvaW50XTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXNwb25kVG9XaWR0aCA+IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50ID0gXy5icmVha3BvaW50c1ticmVha3BvaW50XTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHRhcmdldEJyZWFrcG9pbnQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5hY3RpdmVCcmVha3BvaW50ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmICh0YXJnZXRCcmVha3BvaW50ICE9PSBfLmFjdGl2ZUJyZWFrcG9pbnQgfHwgZm9yY2VVcGRhdGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChfLmJyZWFrcG9pbnRTZXR0aW5nc1t0YXJnZXRCcmVha3BvaW50XSA9PT0gJ3Vuc2xpY2snKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy51bnNsaWNrKHRhcmdldEJyZWFrcG9pbnQpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMgPSAkLmV4dGVuZCh7fSwgXy5vcmlnaW5hbFNldHRpbmdzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5nc1tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnRdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW5pdGlhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8ucmVmcmVzaChpbml0aWFsKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIHRyaWdnZXJCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgICAgIGlmIChfLmJyZWFrcG9pbnRTZXR0aW5nc1t0YXJnZXRCcmVha3BvaW50XSA9PT0gJ3Vuc2xpY2snKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnVuc2xpY2sodGFyZ2V0QnJlYWtwb2ludCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMgPSAkLmV4dGVuZCh7fSwgXy5vcmlnaW5hbFNldHRpbmdzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50XSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW5pdGlhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucmVmcmVzaChpbml0aWFsKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB0cmlnZ2VyQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5hY3RpdmVCcmVha3BvaW50ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucyA9IF8ub3JpZ2luYWxTZXR0aW5ncztcbiAgICAgICAgICAgICAgICAgICAgaWYgKGluaXRpYWwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBfLnJlZnJlc2goaW5pdGlhbCk7XG4gICAgICAgICAgICAgICAgICAgIHRyaWdnZXJCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIG9ubHkgdHJpZ2dlciBicmVha3BvaW50cyBkdXJpbmcgYW4gYWN0dWFsIGJyZWFrLiBub3Qgb24gaW5pdGlhbGl6ZS5cbiAgICAgICAgICAgIGlmKCAhaW5pdGlhbCAmJiB0cmlnZ2VyQnJlYWtwb2ludCAhPT0gZmFsc2UgKSB7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2JyZWFrcG9pbnQnLCBbXywgdHJpZ2dlckJyZWFrcG9pbnRdKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jaGFuZ2VTbGlkZSA9IGZ1bmN0aW9uKGV2ZW50LCBkb250QW5pbWF0ZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgICR0YXJnZXQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLFxuICAgICAgICAgICAgaW5kZXhPZmZzZXQsIHNsaWRlT2Zmc2V0LCB1bmV2ZW5PZmZzZXQ7XG5cbiAgICAgICAgLy8gSWYgdGFyZ2V0IGlzIGEgbGluaywgcHJldmVudCBkZWZhdWx0IGFjdGlvbi5cbiAgICAgICAgaWYoJHRhcmdldC5pcygnYScpKSB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gSWYgdGFyZ2V0IGlzIG5vdCB0aGUgPGxpPiBlbGVtZW50IChpZTogYSBjaGlsZCksIGZpbmQgdGhlIDxsaT4uXG4gICAgICAgIGlmKCEkdGFyZ2V0LmlzKCdsaScpKSB7XG4gICAgICAgICAgICAkdGFyZ2V0ID0gJHRhcmdldC5jbG9zZXN0KCdsaScpO1xuICAgICAgICB9XG5cbiAgICAgICAgdW5ldmVuT2Zmc2V0ID0gKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCk7XG4gICAgICAgIGluZGV4T2Zmc2V0ID0gdW5ldmVuT2Zmc2V0ID8gMCA6IChfLnNsaWRlQ291bnQgLSBfLmN1cnJlbnRTbGlkZSkgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgc3dpdGNoIChldmVudC5kYXRhLm1lc3NhZ2UpIHtcblxuICAgICAgICAgICAgY2FzZSAncHJldmlvdXMnOlxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0ID0gaW5kZXhPZmZzZXQgPT09IDAgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gaW5kZXhPZmZzZXQ7XG4gICAgICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoXy5jdXJyZW50U2xpZGUgLSBzbGlkZU9mZnNldCwgZmFsc2UsIGRvbnRBbmltYXRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ25leHQnOlxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0ID0gaW5kZXhPZmZzZXQgPT09IDAgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBpbmRleE9mZnNldDtcbiAgICAgICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihfLmN1cnJlbnRTbGlkZSArIHNsaWRlT2Zmc2V0LCBmYWxzZSwgZG9udEFuaW1hdGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnaW5kZXgnOlxuICAgICAgICAgICAgICAgIHZhciBpbmRleCA9IGV2ZW50LmRhdGEuaW5kZXggPT09IDAgPyAwIDpcbiAgICAgICAgICAgICAgICAgICAgZXZlbnQuZGF0YS5pbmRleCB8fCAkdGFyZ2V0LmluZGV4KCkgKiBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihfLmNoZWNrTmF2aWdhYmxlKGluZGV4KSwgZmFsc2UsIGRvbnRBbmltYXRlKTtcbiAgICAgICAgICAgICAgICAkdGFyZ2V0LmNoaWxkcmVuKCkudHJpZ2dlcignZm9jdXMnKTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2hlY2tOYXZpZ2FibGUgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIG5hdmlnYWJsZXMsIHByZXZOYXZpZ2FibGU7XG5cbiAgICAgICAgbmF2aWdhYmxlcyA9IF8uZ2V0TmF2aWdhYmxlSW5kZXhlcygpO1xuICAgICAgICBwcmV2TmF2aWdhYmxlID0gMDtcbiAgICAgICAgaWYgKGluZGV4ID4gbmF2aWdhYmxlc1tuYXZpZ2FibGVzLmxlbmd0aCAtIDFdKSB7XG4gICAgICAgICAgICBpbmRleCA9IG5hdmlnYWJsZXNbbmF2aWdhYmxlcy5sZW5ndGggLSAxXTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGZvciAodmFyIG4gaW4gbmF2aWdhYmxlcykge1xuICAgICAgICAgICAgICAgIGlmIChpbmRleCA8IG5hdmlnYWJsZXNbbl0pIHtcbiAgICAgICAgICAgICAgICAgICAgaW5kZXggPSBwcmV2TmF2aWdhYmxlO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcHJldk5hdmlnYWJsZSA9IG5hdmlnYWJsZXNbbl07XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaW5kZXg7XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGVhblVwRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyAmJiBfLiRkb3RzICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgICQoJ2xpJywgXy4kZG90cylcbiAgICAgICAgICAgICAgICAub2ZmKCdjbGljay5zbGljaycsIF8uY2hhbmdlU2xpZGUpXG4gICAgICAgICAgICAgICAgLm9mZignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKVxuICAgICAgICAgICAgICAgIC5vZmYoJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRkb3RzLm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXIub2ZmKCdmb2N1cy5zbGljayBibHVyLnNsaWNrJyk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy4kcHJldkFycm93ICYmIF8uJHByZXZBcnJvdy5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jaGFuZ2VTbGlkZSk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cgJiYgXy4kbmV4dEFycm93Lm9mZignY2xpY2suc2xpY2snLCBfLmNoYW5nZVNsaWRlKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93ICYmIF8uJHByZXZBcnJvdy5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdyAmJiBfLiRuZXh0QXJyb3cub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaHN0YXJ0LnNsaWNrIG1vdXNlZG93bi5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNobW92ZS5zbGljayBtb3VzZW1vdmUuc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaGVuZC5zbGljayBtb3VzZXVwLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2hjYW5jZWwuc2xpY2sgbW91c2VsZWF2ZS5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcblxuICAgICAgICBfLiRsaXN0Lm9mZignY2xpY2suc2xpY2snLCBfLmNsaWNrSGFuZGxlcik7XG5cbiAgICAgICAgJChkb2N1bWVudCkub2ZmKF8udmlzaWJpbGl0eUNoYW5nZSwgXy52aXNpYmlsaXR5KTtcblxuICAgICAgICBfLmNsZWFuVXBTbGlkZUV2ZW50cygpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kbGlzdC5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uU2VsZWN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAkKF8uJHNsaWRlVHJhY2spLmNoaWxkcmVuKCkub2ZmKCdjbGljay5zbGljaycsIF8uc2VsZWN0SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICAkKHdpbmRvdykub2ZmKCdvcmllbnRhdGlvbmNoYW5nZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5vcmllbnRhdGlvbkNoYW5nZSk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9mZigncmVzaXplLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLnJlc2l6ZSk7XG5cbiAgICAgICAgJCgnW2RyYWdnYWJsZSE9dHJ1ZV0nLCBfLiRzbGlkZVRyYWNrKS5vZmYoJ2RyYWdzdGFydCcsIF8ucHJldmVudERlZmF1bHQpO1xuXG4gICAgICAgICQod2luZG93KS5vZmYoJ2xvYWQuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8uc2V0UG9zaXRpb24pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGVhblVwU2xpZGVFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kbGlzdC5vZmYoJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSk7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xlYW5VcFJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIG9yaWdpbmFsU2xpZGVzO1xuXG4gICAgICAgIGlmKF8ub3B0aW9ucy5yb3dzID4gMCkge1xuICAgICAgICAgICAgb3JpZ2luYWxTbGlkZXMgPSBfLiRzbGlkZXMuY2hpbGRyZW4oKS5jaGlsZHJlbigpO1xuICAgICAgICAgICAgb3JpZ2luYWxTbGlkZXMucmVtb3ZlQXR0cignc3R5bGUnKTtcbiAgICAgICAgICAgIF8uJHNsaWRlci5lbXB0eSgpLmFwcGVuZChvcmlnaW5hbFNsaWRlcyk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xpY2tIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uc2hvdWxkQ2xpY2sgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBldmVudC5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5kZXN0cm95ID0gZnVuY3Rpb24ocmVmcmVzaCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5Q2xlYXIoKTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG5cbiAgICAgICAgXy5jbGVhblVwRXZlbnRzKCk7XG5cbiAgICAgICAgJCgnLnNsaWNrLWNsb25lZCcsIF8uJHNsaWRlcikuZGV0YWNoKCk7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMpIHtcbiAgICAgICAgICAgIF8uJGRvdHMucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8uJHByZXZBcnJvdyAmJiBfLiRwcmV2QXJyb3cubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3dcbiAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkIHNsaWNrLWFycm93IHNsaWNrLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIGFyaWEtZGlzYWJsZWQgdGFiaW5kZXgnKVxuICAgICAgICAgICAgICAgIC5jc3MoJ2Rpc3BsYXknLCcnKTtcblxuICAgICAgICAgICAgaWYgKCBfLmh0bWxFeHByLnRlc3QoIF8ub3B0aW9ucy5wcmV2QXJyb3cgKSkge1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy4kbmV4dEFycm93ICYmIF8uJG5leHRBcnJvdy5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIF8uJG5leHRBcnJvd1xuICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQgc2xpY2stYXJyb3cgc2xpY2staGlkZGVuJylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gYXJpYS1kaXNhYmxlZCB0YWJpbmRleCcpXG4gICAgICAgICAgICAgICAgLmNzcygnZGlzcGxheScsJycpO1xuXG4gICAgICAgICAgICBpZiAoIF8uaHRtbEV4cHIudGVzdCggXy5vcHRpb25zLm5leHRBcnJvdyApKSB7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cblxuICAgICAgICBpZiAoXy4kc2xpZGVzKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stc2xpZGUgc2xpY2stYWN0aXZlIHNsaWNrLWNlbnRlciBzbGljay12aXNpYmxlIHNsaWNrLWN1cnJlbnQnKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2RhdGEtc2xpY2staW5kZXgnKVxuICAgICAgICAgICAgICAgIC5lYWNoKGZ1bmN0aW9uKCl7XG4gICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cignc3R5bGUnLCAkKHRoaXMpLmRhdGEoJ29yaWdpbmFsU3R5bGluZycpKTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRsaXN0LmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIuYXBwZW5kKF8uJHNsaWRlcyk7XG4gICAgICAgIH1cblxuICAgICAgICBfLmNsZWFuVXBSb3dzKCk7XG5cbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1zbGlkZXInKTtcbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1pbml0aWFsaXplZCcpO1xuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRvdHRlZCcpO1xuXG4gICAgICAgIF8udW5zbGlja2VkID0gdHJ1ZTtcblxuICAgICAgICBpZighcmVmcmVzaCkge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2Rlc3Ryb3knLCBbX10pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmRpc2FibGVUcmFuc2l0aW9uID0gZnVuY3Rpb24oc2xpZGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0cmFuc2l0aW9uID0ge307XG5cbiAgICAgICAgdHJhbnNpdGlvbltfLnRyYW5zaXRpb25UeXBlXSA9ICcnO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlKS5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZmFkZVNsaWRlID0gZnVuY3Rpb24oc2xpZGVJbmRleCwgY2FsbGJhY2spIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5jc3Moe1xuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleFxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAxXG4gICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrKTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBfLmFwcGx5VHJhbnNpdGlvbihzbGlkZUluZGV4KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmNzcyh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMSxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXhcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgIF8uZGlzYWJsZVRyYW5zaXRpb24oc2xpZGVJbmRleCk7XG5cbiAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2suY2FsbCgpO1xuICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5mYWRlU2xpZGVPdXQgPSBmdW5jdGlvbihzbGlkZUluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMCxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyXG4gICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcpO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIF8uYXBwbHlUcmFuc2l0aW9uKHNsaWRlSW5kZXgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuY3NzKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDJcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZmlsdGVyU2xpZGVzID0gU2xpY2sucHJvdG90eXBlLnNsaWNrRmlsdGVyID0gZnVuY3Rpb24oZmlsdGVyKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChmaWx0ZXIgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBfLiRzbGlkZXM7XG5cbiAgICAgICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUuZmlsdGVyKGZpbHRlcikuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG5cbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5mb2N1c0hhbmRsZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVyXG4gICAgICAgICAgICAub2ZmKCdmb2N1cy5zbGljayBibHVyLnNsaWNrJylcbiAgICAgICAgICAgIC5vbignZm9jdXMuc2xpY2sgYmx1ci5zbGljaycsICcqJywgZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICAgICAgZXZlbnQuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICB2YXIgJHNmID0gJCh0aGlzKTtcblxuICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMucGF1c2VPbkZvY3VzICkge1xuICAgICAgICAgICAgICAgICAgICBfLmZvY3Vzc2VkID0gJHNmLmlzKCc6Zm9jdXMnKTtcbiAgICAgICAgICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfSwgMCk7XG5cbiAgICAgICAgfSk7XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRDdXJyZW50ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrQ3VycmVudFNsaWRlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICByZXR1cm4gXy5jdXJyZW50U2xpZGU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldERvdENvdW50ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIHZhciBicmVha1BvaW50ID0gMDtcbiAgICAgICAgdmFyIGNvdW50ZXIgPSAwO1xuICAgICAgICB2YXIgcGFnZXJRdHkgPSAwO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICArK3BhZ2VyUXR5O1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB3aGlsZSAoYnJlYWtQb2ludCA8IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgICAgICArK3BhZ2VyUXR5O1xuICAgICAgICAgICAgICAgICAgICBicmVha1BvaW50ID0gY291bnRlciArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBwYWdlclF0eSA9IF8uc2xpZGVDb3VudDtcbiAgICAgICAgfSBlbHNlIGlmKCFfLm9wdGlvbnMuYXNOYXZGb3IpIHtcbiAgICAgICAgICAgIHBhZ2VyUXR5ID0gMSArIE1hdGguY2VpbCgoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgLyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpO1xuICAgICAgICB9ZWxzZSB7XG4gICAgICAgICAgICB3aGlsZSAoYnJlYWtQb2ludCA8IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgICsrcGFnZXJRdHk7XG4gICAgICAgICAgICAgICAgYnJlYWtQb2ludCA9IGNvdW50ZXIgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gcGFnZXJRdHkgLSAxO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRMZWZ0ID0gZnVuY3Rpb24oc2xpZGVJbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRhcmdldExlZnQsXG4gICAgICAgICAgICB2ZXJ0aWNhbEhlaWdodCxcbiAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gMCxcbiAgICAgICAgICAgIHRhcmdldFNsaWRlLFxuICAgICAgICAgICAgY29lZjtcblxuICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gMDtcbiAgICAgICAgdmVydGljYWxIZWlnaHQgPSBfLiRzbGlkZXMuZmlyc3QoKS5vdXRlckhlaWdodCh0cnVlKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoXy5zbGlkZVdpZHRoICogXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgKiAtMTtcbiAgICAgICAgICAgICAgICBjb2VmID0gLTFcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IHRydWUgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvZWYgPSAtMS41O1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvZWYgPSAtMlxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKHZlcnRpY2FsSGVpZ2h0ICogXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgKiBjb2VmO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCkge1xuICAgICAgICAgICAgICAgIGlmIChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsID4gXy5zbGlkZUNvdW50ICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHNsaWRlSW5kZXggPiBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSAoc2xpZGVJbmRleCAtIF8uc2xpZGVDb3VudCkpICogXy5zbGlkZVdpZHRoKSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSAoc2xpZGVJbmRleCAtIF8uc2xpZGVDb3VudCkpICogdmVydGljYWxIZWlnaHQpICogLTE7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpICogXy5zbGlkZVdpZHRoKSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkgKiB2ZXJ0aWNhbEhlaWdodCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlmIChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA+IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAtIF8uc2xpZGVDb3VudCkgKiBfLnNsaWRlV2lkdGg7XG4gICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAtIF8uc2xpZGVDb3VudCkgKiB2ZXJ0aWNhbEhlaWdodDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9IDA7XG4gICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdykpIC8gMikgLSAoKF8uc2xpZGVXaWR0aCAqIF8uc2xpZGVDb3VudCkgLyAyKTtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgKz0gXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMikgLSBfLnNsaWRlV2lkdGg7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAwO1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCArPSBfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKChzbGlkZUluZGV4ICogXy5zbGlkZVdpZHRoKSAqIC0xKSArIF8uc2xpZGVPZmZzZXQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKChzbGlkZUluZGV4ICogdmVydGljYWxIZWlnaHQpICogLTEpICsgdmVydGljYWxPZmZzZXQ7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IHRydWUpIHtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93IHx8IF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXgpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAodGFyZ2V0U2xpZGVbMF0pIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IChfLiRzbGlkZVRyYWNrLndpZHRoKCkgLSB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0IC0gdGFyZ2V0U2xpZGUud2lkdGgoKSkgKiAtMTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gIDA7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gdGFyZ2V0U2xpZGVbMF0gPyB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0ICogLTEgOiAwO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgfHwgXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXgpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyAxKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAodGFyZ2V0U2xpZGVbMF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAoXy4kc2xpZGVUcmFjay53aWR0aCgpIC0gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAtIHRhcmdldFNsaWRlLndpZHRoKCkpICogLTE7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gIDA7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gdGFyZ2V0U2xpZGVbMF0gPyB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0ICogLTEgOiAwO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIHRhcmdldExlZnQgKz0gKF8uJGxpc3Qud2lkdGgoKSAtIHRhcmdldFNsaWRlLm91dGVyV2lkdGgoKSkgLyAyO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRhcmdldExlZnQ7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE9wdGlvbiA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0dldE9wdGlvbiA9IGZ1bmN0aW9uKG9wdGlvbikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICByZXR1cm4gXy5vcHRpb25zW29wdGlvbl07XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE5hdmlnYWJsZUluZGV4ZXMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBicmVha1BvaW50ID0gMCxcbiAgICAgICAgICAgIGNvdW50ZXIgPSAwLFxuICAgICAgICAgICAgaW5kZXhlcyA9IFtdLFxuICAgICAgICAgICAgbWF4O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBtYXggPSBfLnNsaWRlQ291bnQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBicmVha1BvaW50ID0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICogLTE7XG4gICAgICAgICAgICBjb3VudGVyID0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICogLTE7XG4gICAgICAgICAgICBtYXggPSBfLnNsaWRlQ291bnQgKiAyO1xuICAgICAgICB9XG5cbiAgICAgICAgd2hpbGUgKGJyZWFrUG9pbnQgPCBtYXgpIHtcbiAgICAgICAgICAgIGluZGV4ZXMucHVzaChicmVha1BvaW50KTtcbiAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBjb3VudGVyICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaW5kZXhlcztcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0U2xpY2sgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICByZXR1cm4gdGhpcztcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0U2xpZGVDb3VudCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHNsaWRlc1RyYXZlcnNlZCwgc3dpcGVkU2xpZGUsIGNlbnRlck9mZnNldDtcblxuICAgICAgICBjZW50ZXJPZmZzZXQgPSBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSA/IF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpIDogMDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stc2xpZGUnKS5lYWNoKGZ1bmN0aW9uKGluZGV4LCBzbGlkZSkge1xuICAgICAgICAgICAgICAgIGlmIChzbGlkZS5vZmZzZXRMZWZ0IC0gY2VudGVyT2Zmc2V0ICsgKCQoc2xpZGUpLm91dGVyV2lkdGgoKSAvIDIpID4gKF8uc3dpcGVMZWZ0ICogLTEpKSB7XG4gICAgICAgICAgICAgICAgICAgIHN3aXBlZFNsaWRlID0gc2xpZGU7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgc2xpZGVzVHJhdmVyc2VkID0gTWF0aC5hYnMoJChzd2lwZWRTbGlkZSkuYXR0cignZGF0YS1zbGljay1pbmRleCcpIC0gXy5jdXJyZW50U2xpZGUpIHx8IDE7XG5cbiAgICAgICAgICAgIHJldHVybiBzbGlkZXNUcmF2ZXJzZWQ7XG5cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ29UbyA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0dvVG8gPSBmdW5jdGlvbihzbGlkZSwgZG9udEFuaW1hdGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ2luZGV4JyxcbiAgICAgICAgICAgICAgICBpbmRleDogcGFyc2VJbnQoc2xpZGUpXG4gICAgICAgICAgICB9XG4gICAgICAgIH0sIGRvbnRBbmltYXRlKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdCA9IGZ1bmN0aW9uKGNyZWF0aW9uKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICghJChfLiRzbGlkZXIpLmhhc0NsYXNzKCdzbGljay1pbml0aWFsaXplZCcpKSB7XG5cbiAgICAgICAgICAgICQoXy4kc2xpZGVyKS5hZGRDbGFzcygnc2xpY2staW5pdGlhbGl6ZWQnKTtcblxuICAgICAgICAgICAgXy5idWlsZFJvd3MoKTtcbiAgICAgICAgICAgIF8uYnVpbGRPdXQoKTtcbiAgICAgICAgICAgIF8uc2V0UHJvcHMoKTtcbiAgICAgICAgICAgIF8uc3RhcnRMb2FkKCk7XG4gICAgICAgICAgICBfLmxvYWRTbGlkZXIoKTtcbiAgICAgICAgICAgIF8uaW5pdGlhbGl6ZUV2ZW50cygpO1xuICAgICAgICAgICAgXy51cGRhdGVBcnJvd3MoKTtcbiAgICAgICAgICAgIF8udXBkYXRlRG90cygpO1xuICAgICAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUodHJ1ZSk7XG4gICAgICAgICAgICBfLmZvY3VzSGFuZGxlcigpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY3JlYXRpb24pIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdpbml0JywgW19dKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5pbml0QURBKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcblxuICAgICAgICAgICAgXy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRBREEgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgICAgIG51bURvdEdyb3VwcyA9IE1hdGguY2VpbChfLnNsaWRlQ291bnQgLyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSxcbiAgICAgICAgICAgICAgICB0YWJDb250cm9sSW5kZXhlcyA9IF8uZ2V0TmF2aWdhYmxlSW5kZXhlcygpLmZpbHRlcihmdW5jdGlvbih2YWwpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuICh2YWwgPj0gMCkgJiYgKHZhbCA8IF8uc2xpZGVDb3VudCk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVzLmFkZChfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1jbG9uZWQnKSkuYXR0cih7XG4gICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZScsXG4gICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgIH0pLmZpbmQoJ2EsIGlucHV0LCBidXR0b24sIHNlbGVjdCcpLmF0dHIoe1xuICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICB9KTtcblxuICAgICAgICBpZiAoXy4kZG90cyAhPT0gbnVsbCkge1xuICAgICAgICAgICAgXy4kc2xpZGVzLm5vdChfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1jbG9uZWQnKSkuZWFjaChmdW5jdGlvbihpKSB7XG4gICAgICAgICAgICAgICAgdmFyIHNsaWRlQ29udHJvbEluZGV4ID0gdGFiQ29udHJvbEluZGV4ZXMuaW5kZXhPZihpKTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICdyb2xlJzogJ3RhYnBhbmVsJyxcbiAgICAgICAgICAgICAgICAgICAgJ2lkJzogJ3NsaWNrLXNsaWRlJyArIF8uaW5zdGFuY2VVaWQgKyBpLFxuICAgICAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAtMVxuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgaWYgKHNsaWRlQ29udHJvbEluZGV4ICE9PSAtMSkge1xuICAgICAgICAgICAgICAgICAgIHZhciBhcmlhQnV0dG9uQ29udHJvbCA9ICdzbGljay1zbGlkZS1jb250cm9sJyArIF8uaW5zdGFuY2VVaWQgKyBzbGlkZUNvbnRyb2xJbmRleFxuICAgICAgICAgICAgICAgICAgIGlmICgkKCcjJyArIGFyaWFCdXR0b25Db250cm9sKS5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICAgICAgJ2FyaWEtZGVzY3JpYmVkYnknOiBhcmlhQnV0dG9uQ29udHJvbFxuICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBfLiRkb3RzLmF0dHIoJ3JvbGUnLCAndGFibGlzdCcpLmZpbmQoJ2xpJykuZWFjaChmdW5jdGlvbihpKSB7XG4gICAgICAgICAgICAgICAgdmFyIG1hcHBlZFNsaWRlSW5kZXggPSB0YWJDb250cm9sSW5kZXhlc1tpXTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICdyb2xlJzogJ3ByZXNlbnRhdGlvbidcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuZmluZCgnYnV0dG9uJykuZmlyc3QoKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgJ3JvbGUnOiAndGFiJyxcbiAgICAgICAgICAgICAgICAgICAgJ2lkJzogJ3NsaWNrLXNsaWRlLWNvbnRyb2wnICsgXy5pbnN0YW5jZVVpZCArIGksXG4gICAgICAgICAgICAgICAgICAgICdhcmlhLWNvbnRyb2xzJzogJ3NsaWNrLXNsaWRlJyArIF8uaW5zdGFuY2VVaWQgKyBtYXBwZWRTbGlkZUluZGV4LFxuICAgICAgICAgICAgICAgICAgICAnYXJpYS1sYWJlbCc6IChpICsgMSkgKyAnIG9mICcgKyBudW1Eb3RHcm91cHMsXG4gICAgICAgICAgICAgICAgICAgICdhcmlhLXNlbGVjdGVkJzogbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9KS5lcShfLmN1cnJlbnRTbGlkZSkuZmluZCgnYnV0dG9uJykuYXR0cih7XG4gICAgICAgICAgICAgICAgJ2FyaWEtc2VsZWN0ZWQnOiAndHJ1ZScsXG4gICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJzAnXG4gICAgICAgICAgICB9KS5lbmQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAodmFyIGk9Xy5jdXJyZW50U2xpZGUsIG1heD1pK18ub3B0aW9ucy5zbGlkZXNUb1Nob3c7IGkgPCBtYXg7IGkrKykge1xuICAgICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPbkNoYW5nZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKGkpLmF0dHIoeyd0YWJpbmRleCc6ICcwJ30pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoaSkucmVtb3ZlQXR0cigndGFiaW5kZXgnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLmFjdGl2YXRlQURBKCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRBcnJvd0V2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLiRwcmV2QXJyb3dcbiAgICAgICAgICAgICAgIC5vZmYoJ2NsaWNrLnNsaWNrJylcbiAgICAgICAgICAgICAgIC5vbignY2xpY2suc2xpY2snLCB7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdwcmV2aW91cydcbiAgICAgICAgICAgICAgIH0sIF8uY2hhbmdlU2xpZGUpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93XG4gICAgICAgICAgICAgICAub2ZmKCdjbGljay5zbGljaycpXG4gICAgICAgICAgICAgICAub24oJ2NsaWNrLnNsaWNrJywge1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiAnbmV4dCdcbiAgICAgICAgICAgICAgIH0sIF8uY2hhbmdlU2xpZGUpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdERvdEV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgJCgnbGknLCBfLiRkb3RzKS5vbignY2xpY2suc2xpY2snLCB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ2luZGV4J1xuICAgICAgICAgICAgfSwgXy5jaGFuZ2VTbGlkZSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGRvdHMub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8ub3B0aW9ucy5wYXVzZU9uRG90c0hvdmVyID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgJCgnbGknLCBfLiRkb3RzKVxuICAgICAgICAgICAgICAgIC5vbignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKVxuICAgICAgICAgICAgICAgIC5vbignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0U2xpZGVFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMucGF1c2VPbkhvdmVyICkge1xuXG4gICAgICAgICAgICBfLiRsaXN0Lm9uKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpO1xuICAgICAgICAgICAgXy4kbGlzdC5vbignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0aWFsaXplRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uaW5pdEFycm93RXZlbnRzKCk7XG5cbiAgICAgICAgXy5pbml0RG90RXZlbnRzKCk7XG4gICAgICAgIF8uaW5pdFNsaWRlRXZlbnRzKCk7XG5cbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2hzdGFydC5zbGljayBtb3VzZWRvd24uc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdzdGFydCdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaG1vdmUuc2xpY2sgbW91c2Vtb3ZlLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnbW92ZSdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaGVuZC5zbGljayBtb3VzZXVwLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnZW5kJ1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNoY2FuY2VsLnNsaWNrIG1vdXNlbGVhdmUuc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdlbmQnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcblxuICAgICAgICBfLiRsaXN0Lm9uKCdjbGljay5zbGljaycsIF8uY2xpY2tIYW5kbGVyKTtcblxuICAgICAgICAkKGRvY3VtZW50KS5vbihfLnZpc2liaWxpdHlDaGFuZ2UsICQucHJveHkoXy52aXNpYmlsaXR5LCBfKSk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRsaXN0Lm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPblNlbGVjdCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgJChfLiRzbGlkZVRyYWNrKS5jaGlsZHJlbigpLm9uKCdjbGljay5zbGljaycsIF8uc2VsZWN0SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICAkKHdpbmRvdykub24oJ29yaWVudGF0aW9uY2hhbmdlLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCAkLnByb3h5KF8ub3JpZW50YXRpb25DaGFuZ2UsIF8pKTtcblxuICAgICAgICAkKHdpbmRvdykub24oJ3Jlc2l6ZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgJC5wcm94eShfLnJlc2l6ZSwgXykpO1xuXG4gICAgICAgICQoJ1tkcmFnZ2FibGUhPXRydWVdJywgXy4kc2xpZGVUcmFjaykub24oJ2RyYWdzdGFydCcsIF8ucHJldmVudERlZmF1bHQpO1xuXG4gICAgICAgICQod2luZG93KS5vbignbG9hZC5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5zZXRQb3NpdGlvbik7XG4gICAgICAgICQoXy5zZXRQb3NpdGlvbik7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRVSSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5zaG93KCk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cuc2hvdygpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRkb3RzLnNob3coKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmtleUhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgIC8vRG9udCBzbGlkZSBpZiB0aGUgY3Vyc29yIGlzIGluc2lkZSB0aGUgZm9ybSBmaWVsZHMgYW5kIGFycm93IGtleXMgYXJlIHByZXNzZWRcbiAgICAgICAgaWYoIWV2ZW50LnRhcmdldC50YWdOYW1lLm1hdGNoKCdURVhUQVJFQXxJTlBVVHxTRUxFQ1QnKSkge1xuICAgICAgICAgICAgaWYgKGV2ZW50LmtleUNvZGUgPT09IDM3ICYmIF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6IF8ub3B0aW9ucy5ydGwgPT09IHRydWUgPyAnbmV4dCcgOiAgJ3ByZXZpb3VzJ1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IDM5ICYmIF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6IF8ub3B0aW9ucy5ydGwgPT09IHRydWUgPyAncHJldmlvdXMnIDogJ25leHQnXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5sYXp5TG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGxvYWRSYW5nZSwgY2xvbmVSYW5nZSwgcmFuZ2VTdGFydCwgcmFuZ2VFbmQ7XG5cbiAgICAgICAgZnVuY3Rpb24gbG9hZEltYWdlcyhpbWFnZXNTY29wZSkge1xuXG4gICAgICAgICAgICAkKCdpbWdbZGF0YS1sYXp5XScsIGltYWdlc1Njb3BlKS5lYWNoKGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgdmFyIGltYWdlID0gJCh0aGlzKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VTb3VyY2UgPSAkKHRoaXMpLmF0dHIoJ2RhdGEtbGF6eScpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVNyY1NldCA9ICQodGhpcykuYXR0cignZGF0YS1zcmNzZXQnKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VTaXplcyAgPSAkKHRoaXMpLmF0dHIoJ2RhdGEtc2l6ZXMnKSB8fCBfLiRzbGlkZXIuYXR0cignZGF0YS1zaXplcycpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2ltZycpO1xuXG4gICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25sb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hbmltYXRlKHsgb3BhY2l0eTogMCB9LCAxMDAsIGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGltYWdlU3JjU2V0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc3Jjc2V0JywgaW1hZ2VTcmNTZXQgKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTaXplcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc2l6ZXMnLCBpbWFnZVNpemVzICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc3JjJywgaW1hZ2VTb3VyY2UpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hbmltYXRlKHsgb3BhY2l0eTogMSB9LCAyMDAsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignZGF0YS1sYXp5IGRhdGEtc3Jjc2V0IGRhdGEtc2l6ZXMnKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stbG9hZGluZycpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRlZCcsIFtfLCBpbWFnZSwgaW1hZ2VTb3VyY2VdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9uZXJyb3IgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoICdkYXRhLWxhenknIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcyggJ3NsaWNrLWxvYWRpbmcnIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcyggJ3NsaWNrLWxhenlsb2FkLWVycm9yJyApO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZEVycm9yJywgWyBfLCBpbWFnZSwgaW1hZ2VTb3VyY2UgXSk7XG5cbiAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQuc3JjID0gaW1hZ2VTb3VyY2U7XG5cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICByYW5nZVN0YXJ0ID0gXy5jdXJyZW50U2xpZGUgKyAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIgKyAxKTtcbiAgICAgICAgICAgICAgICByYW5nZUVuZCA9IHJhbmdlU3RhcnQgKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgMjtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcmFuZ2VTdGFydCA9IE1hdGgubWF4KDAsIF8uY3VycmVudFNsaWRlIC0gKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyICsgMSkpO1xuICAgICAgICAgICAgICAgIHJhbmdlRW5kID0gMiArIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMiArIDEpICsgXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByYW5nZVN0YXJ0ID0gXy5vcHRpb25zLmluZmluaXRlID8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIF8uY3VycmVudFNsaWRlIDogXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICByYW5nZUVuZCA9IE1hdGguY2VpbChyYW5nZVN0YXJ0ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAocmFuZ2VTdGFydCA+IDApIHJhbmdlU3RhcnQtLTtcbiAgICAgICAgICAgICAgICBpZiAocmFuZ2VFbmQgPD0gXy5zbGlkZUNvdW50KSByYW5nZUVuZCsrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgbG9hZFJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1zbGlkZScpLnNsaWNlKHJhbmdlU3RhcnQsIHJhbmdlRW5kKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAnYW50aWNpcGF0ZWQnKSB7XG4gICAgICAgICAgICB2YXIgcHJldlNsaWRlID0gcmFuZ2VTdGFydCAtIDEsXG4gICAgICAgICAgICAgICAgbmV4dFNsaWRlID0gcmFuZ2VFbmQsXG4gICAgICAgICAgICAgICAgJHNsaWRlcyA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stc2xpZGUnKTtcblxuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7IGkrKykge1xuICAgICAgICAgICAgICAgIGlmIChwcmV2U2xpZGUgPCAwKSBwcmV2U2xpZGUgPSBfLnNsaWRlQ291bnQgLSAxO1xuICAgICAgICAgICAgICAgIGxvYWRSYW5nZSA9IGxvYWRSYW5nZS5hZGQoJHNsaWRlcy5lcShwcmV2U2xpZGUpKTtcbiAgICAgICAgICAgICAgICBsb2FkUmFuZ2UgPSBsb2FkUmFuZ2UuYWRkKCRzbGlkZXMuZXEobmV4dFNsaWRlKSk7XG4gICAgICAgICAgICAgICAgcHJldlNsaWRlLS07XG4gICAgICAgICAgICAgICAgbmV4dFNsaWRlKys7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsb2FkSW1hZ2VzKGxvYWRSYW5nZSk7XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBjbG9uZVJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1zbGlkZScpO1xuICAgICAgICAgICAgbG9hZEltYWdlcyhjbG9uZVJhbmdlKTtcbiAgICAgICAgfSBlbHNlXG4gICAgICAgIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBjbG9uZVJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1jbG9uZWQnKS5zbGljZSgwLCBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIGxvYWRJbWFnZXMoY2xvbmVSYW5nZSk7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5jdXJyZW50U2xpZGUgPT09IDApIHtcbiAgICAgICAgICAgIGNsb25lUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLWNsb25lZCcpLnNsaWNlKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKiAtMSk7XG4gICAgICAgICAgICBsb2FkSW1hZ2VzKGNsb25lUmFuZ2UpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmxvYWRTbGlkZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHtcbiAgICAgICAgICAgIG9wYWNpdHk6IDFcbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICAgICAgXy5pbml0VUkoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAncHJvZ3Jlc3NpdmUnKSB7XG4gICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5uZXh0ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrTmV4dCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAnbmV4dCdcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLm9yaWVudGF0aW9uQ2hhbmdlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKCk7XG4gICAgICAgIF8uc2V0UG9zaXRpb24oKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucGF1c2UgPSBTbGljay5wcm90b3R5cGUuc2xpY2tQYXVzZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5Q2xlYXIoKTtcbiAgICAgICAgXy5wYXVzZWQgPSB0cnVlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wbGF5ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUGxheSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgIF8ub3B0aW9ucy5hdXRvcGxheSA9IHRydWU7XG4gICAgICAgIF8ucGF1c2VkID0gZmFsc2U7XG4gICAgICAgIF8uZm9jdXNzZWQgPSBmYWxzZTtcbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wb3N0U2xpZGUgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiggIV8udW5zbGlja2VkICkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYWZ0ZXJDaGFuZ2UnLCBbXywgaW5kZXhdKTtcblxuICAgICAgICAgICAgXy5hbmltYXRpbmcgPSBmYWxzZTtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gbnVsbDtcblxuICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG4gICAgICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmluaXRBREEoKTtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPbkNoYW5nZSkge1xuICAgICAgICAgICAgICAgICAgICB2YXIgJGN1cnJlbnRTbGlkZSA9ICQoXy4kc2xpZGVzLmdldChfLmN1cnJlbnRTbGlkZSkpO1xuICAgICAgICAgICAgICAgICAgICAkY3VycmVudFNsaWRlLmF0dHIoJ3RhYmluZGV4JywgMCkuZm9jdXMoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wcmV2ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUHJldiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAncHJldmlvdXMnXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wcmV2ZW50RGVmYXVsdCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucHJvZ3Jlc3NpdmVMYXp5TG9hZCA9IGZ1bmN0aW9uKCB0cnlDb3VudCApIHtcblxuICAgICAgICB0cnlDb3VudCA9IHRyeUNvdW50IHx8IDE7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgJGltZ3NUb0xvYWQgPSAkKCAnaW1nW2RhdGEtbGF6eV0nLCBfLiRzbGlkZXIgKSxcbiAgICAgICAgICAgIGltYWdlLFxuICAgICAgICAgICAgaW1hZ2VTb3VyY2UsXG4gICAgICAgICAgICBpbWFnZVNyY1NldCxcbiAgICAgICAgICAgIGltYWdlU2l6ZXMsXG4gICAgICAgICAgICBpbWFnZVRvTG9hZDtcblxuICAgICAgICBpZiAoICRpbWdzVG9Mb2FkLmxlbmd0aCApIHtcblxuICAgICAgICAgICAgaW1hZ2UgPSAkaW1nc1RvTG9hZC5maXJzdCgpO1xuICAgICAgICAgICAgaW1hZ2VTb3VyY2UgPSBpbWFnZS5hdHRyKCdkYXRhLWxhenknKTtcbiAgICAgICAgICAgIGltYWdlU3JjU2V0ID0gaW1hZ2UuYXR0cignZGF0YS1zcmNzZXQnKTtcbiAgICAgICAgICAgIGltYWdlU2l6ZXMgID0gaW1hZ2UuYXR0cignZGF0YS1zaXplcycpIHx8IF8uJHNsaWRlci5hdHRyKCdkYXRhLXNpemVzJyk7XG4gICAgICAgICAgICBpbWFnZVRvTG9hZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2ltZycpO1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIGlmIChpbWFnZVNyY1NldCkge1xuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NyY3NldCcsIGltYWdlU3JjU2V0ICk7XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKGltYWdlU2l6ZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NpemVzJywgaW1hZ2VTaXplcyApO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoICdzcmMnLCBpbWFnZVNvdXJjZSApXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdkYXRhLWxhenkgZGF0YS1zcmNzZXQgZGF0YS1zaXplcycpXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuYWRhcHRpdmVIZWlnaHQgPT09IHRydWUgKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uc2V0UG9zaXRpb24oKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRlZCcsIFsgXywgaW1hZ2UsIGltYWdlU291cmNlIF0pO1xuICAgICAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCgpO1xuXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmVycm9yID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoIHRyeUNvdW50IDwgMyApIHtcblxuICAgICAgICAgICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAgICAgICAgICogdHJ5IHRvIGxvYWQgdGhlIGltYWdlIDMgdGltZXMsXG4gICAgICAgICAgICAgICAgICAgICAqIGxlYXZlIGEgc2xpZ2h0IGRlbGF5IHNvIHdlIGRvbid0IGdldFxuICAgICAgICAgICAgICAgICAgICAgKiBzZXJ2ZXJzIGJsb2NraW5nIHRoZSByZXF1ZXN0LlxuICAgICAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICAgICAgc2V0VGltZW91dCggZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoIHRyeUNvdW50ICsgMSApO1xuICAgICAgICAgICAgICAgICAgICB9LCA1MDAgKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCAnZGF0YS1sYXp5JyApXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoICdzbGljay1sb2FkaW5nJyApXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoICdzbGljay1sYXp5bG9hZC1lcnJvcicgKTtcblxuICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRFcnJvcicsIFsgXywgaW1hZ2UsIGltYWdlU291cmNlIF0pO1xuXG4gICAgICAgICAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCgpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5zcmMgPSBpbWFnZVNvdXJjZTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYWxsSW1hZ2VzTG9hZGVkJywgWyBfIF0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVmcmVzaCA9IGZ1bmN0aW9uKCBpbml0aWFsaXppbmcgKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBjdXJyZW50U2xpZGUsIGxhc3RWaXNpYmxlSW5kZXg7XG5cbiAgICAgICAgbGFzdFZpc2libGVJbmRleCA9IF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG5cbiAgICAgICAgLy8gaW4gbm9uLWluZmluaXRlIHNsaWRlcnMsIHdlIGRvbid0IHdhbnQgdG8gZ28gcGFzdCB0aGVcbiAgICAgICAgLy8gbGFzdCB2aXNpYmxlIGluZGV4LlxuICAgICAgICBpZiggIV8ub3B0aW9ucy5pbmZpbml0ZSAmJiAoIF8uY3VycmVudFNsaWRlID4gbGFzdFZpc2libGVJbmRleCApKSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IGxhc3RWaXNpYmxlSW5kZXg7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBpZiBsZXNzIHNsaWRlcyB0aGFuIHRvIHNob3csIGdvIHRvIHN0YXJ0LlxuICAgICAgICBpZiAoIF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSAwO1xuXG4gICAgICAgIH1cblxuICAgICAgICBjdXJyZW50U2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcblxuICAgICAgICBfLmRlc3Ryb3kodHJ1ZSk7XG5cbiAgICAgICAgJC5leHRlbmQoXywgXy5pbml0aWFscywgeyBjdXJyZW50U2xpZGU6IGN1cnJlbnRTbGlkZSB9KTtcblxuICAgICAgICBfLmluaXQoKTtcblxuICAgICAgICBpZiggIWluaXRpYWxpemluZyApIHtcblxuICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiAnaW5kZXgnLFxuICAgICAgICAgICAgICAgICAgICBpbmRleDogY3VycmVudFNsaWRlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSwgZmFsc2UpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVnaXN0ZXJCcmVha3BvaW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgYnJlYWtwb2ludCwgY3VycmVudEJyZWFrcG9pbnQsIGwsXG4gICAgICAgICAgICByZXNwb25zaXZlU2V0dGluZ3MgPSBfLm9wdGlvbnMucmVzcG9uc2l2ZSB8fCBudWxsO1xuXG4gICAgICAgIGlmICggJC50eXBlKHJlc3BvbnNpdmVTZXR0aW5ncykgPT09ICdhcnJheScgJiYgcmVzcG9uc2l2ZVNldHRpbmdzLmxlbmd0aCApIHtcblxuICAgICAgICAgICAgXy5yZXNwb25kVG8gPSBfLm9wdGlvbnMucmVzcG9uZFRvIHx8ICd3aW5kb3cnO1xuXG4gICAgICAgICAgICBmb3IgKCBicmVha3BvaW50IGluIHJlc3BvbnNpdmVTZXR0aW5ncyApIHtcblxuICAgICAgICAgICAgICAgIGwgPSBfLmJyZWFrcG9pbnRzLmxlbmd0aC0xO1xuXG4gICAgICAgICAgICAgICAgaWYgKHJlc3BvbnNpdmVTZXR0aW5ncy5oYXNPd25Qcm9wZXJ0eShicmVha3BvaW50KSkge1xuICAgICAgICAgICAgICAgICAgICBjdXJyZW50QnJlYWtwb2ludCA9IHJlc3BvbnNpdmVTZXR0aW5nc1ticmVha3BvaW50XS5icmVha3BvaW50O1xuXG4gICAgICAgICAgICAgICAgICAgIC8vIGxvb3AgdGhyb3VnaCB0aGUgYnJlYWtwb2ludHMgYW5kIGN1dCBvdXQgYW55IGV4aXN0aW5nXG4gICAgICAgICAgICAgICAgICAgIC8vIG9uZXMgd2l0aCB0aGUgc2FtZSBicmVha3BvaW50IG51bWJlciwgd2UgZG9uJ3Qgd2FudCBkdXBlcy5cbiAgICAgICAgICAgICAgICAgICAgd2hpbGUoIGwgPj0gMCApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKCBfLmJyZWFrcG9pbnRzW2xdICYmIF8uYnJlYWtwb2ludHNbbF0gPT09IGN1cnJlbnRCcmVha3BvaW50ICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludHMuc3BsaWNlKGwsMSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBsLS07XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRzLnB1c2goY3VycmVudEJyZWFrcG9pbnQpO1xuICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5nc1tjdXJyZW50QnJlYWtwb2ludF0gPSByZXNwb25zaXZlU2V0dGluZ3NbYnJlYWtwb2ludF0uc2V0dGluZ3M7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5icmVha3BvaW50cy5zb3J0KGZ1bmN0aW9uKGEsIGIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gKCBfLm9wdGlvbnMubW9iaWxlRmlyc3QgKSA/IGEtYiA6IGItYTtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVpbml0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlcyA9XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrXG4gICAgICAgICAgICAgICAgLmNoaWxkcmVuKF8ub3B0aW9ucy5zbGlkZSlcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgXy5zbGlkZUNvdW50ID0gXy4kc2xpZGVzLmxlbmd0aDtcblxuICAgICAgICBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50ICYmIF8uY3VycmVudFNsaWRlICE9PSAwKSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8uY3VycmVudFNsaWRlIC0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICBfLnJlZ2lzdGVyQnJlYWtwb2ludHMoKTtcblxuICAgICAgICBfLnNldFByb3BzKCk7XG4gICAgICAgIF8uc2V0dXBJbmZpbml0ZSgpO1xuICAgICAgICBfLmJ1aWxkQXJyb3dzKCk7XG4gICAgICAgIF8udXBkYXRlQXJyb3dzKCk7XG4gICAgICAgIF8uaW5pdEFycm93RXZlbnRzKCk7XG4gICAgICAgIF8uYnVpbGREb3RzKCk7XG4gICAgICAgIF8udXBkYXRlRG90cygpO1xuICAgICAgICBfLmluaXREb3RFdmVudHMoKTtcbiAgICAgICAgXy5jbGVhblVwU2xpZGVFdmVudHMoKTtcbiAgICAgICAgXy5pbml0U2xpZGVFdmVudHMoKTtcblxuICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZShmYWxzZSwgdHJ1ZSk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uU2VsZWN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAkKF8uJHNsaWRlVHJhY2spLmNoaWxkcmVuKCkub24oJ2NsaWNrLnNsaWNrJywgXy5zZWxlY3RIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uc2V0U2xpZGVDbGFzc2VzKHR5cGVvZiBfLmN1cnJlbnRTbGlkZSA9PT0gJ251bWJlcicgPyBfLmN1cnJlbnRTbGlkZSA6IDApO1xuXG4gICAgICAgIF8uc2V0UG9zaXRpb24oKTtcbiAgICAgICAgXy5mb2N1c0hhbmRsZXIoKTtcblxuICAgICAgICBfLnBhdXNlZCA9ICFfLm9wdGlvbnMuYXV0b3BsYXk7XG4gICAgICAgIF8uYXV0b1BsYXkoKTtcblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcigncmVJbml0JywgW19dKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVzaXplID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICgkKHdpbmRvdykud2lkdGgoKSAhPT0gXy53aW5kb3dXaWR0aCkge1xuICAgICAgICAgICAgY2xlYXJUaW1lb3V0KF8ud2luZG93RGVsYXkpO1xuICAgICAgICAgICAgXy53aW5kb3dEZWxheSA9IHdpbmRvdy5zZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIF8ud2luZG93V2lkdGggPSAkKHdpbmRvdykud2lkdGgoKTtcbiAgICAgICAgICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZSgpO1xuICAgICAgICAgICAgICAgIGlmKCAhXy51bnNsaWNrZWQgKSB7IF8uc2V0UG9zaXRpb24oKTsgfVxuICAgICAgICAgICAgfSwgNTApO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZW1vdmVTbGlkZSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1JlbW92ZSA9IGZ1bmN0aW9uKGluZGV4LCByZW1vdmVCZWZvcmUsIHJlbW92ZUFsbCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAodHlwZW9mKGluZGV4KSA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgICAgICByZW1vdmVCZWZvcmUgPSBpbmRleDtcbiAgICAgICAgICAgIGluZGV4ID0gcmVtb3ZlQmVmb3JlID09PSB0cnVlID8gMCA6IF8uc2xpZGVDb3VudCAtIDE7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpbmRleCA9IHJlbW92ZUJlZm9yZSA9PT0gdHJ1ZSA/IC0taW5kZXggOiBpbmRleDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPCAxIHx8IGluZGV4IDwgMCB8fCBpbmRleCA+IF8uc2xpZGVDb3VudCAtIDEpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgaWYgKHJlbW92ZUFsbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbigpLnJlbW92ZSgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmVxKGluZGV4KS5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlcyA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5hcHBlbmQoXy4kc2xpZGVzKTtcblxuICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IF8uJHNsaWRlcztcblxuICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRDU1MgPSBmdW5jdGlvbihwb3NpdGlvbikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHBvc2l0aW9uUHJvcHMgPSB7fSxcbiAgICAgICAgICAgIHgsIHk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHBvc2l0aW9uID0gLXBvc2l0aW9uO1xuICAgICAgICB9XG4gICAgICAgIHggPSBfLnBvc2l0aW9uUHJvcCA9PSAnbGVmdCcgPyBNYXRoLmNlaWwocG9zaXRpb24pICsgJ3B4JyA6ICcwcHgnO1xuICAgICAgICB5ID0gXy5wb3NpdGlvblByb3AgPT0gJ3RvcCcgPyBNYXRoLmNlaWwocG9zaXRpb24pICsgJ3B4JyA6ICcwcHgnO1xuXG4gICAgICAgIHBvc2l0aW9uUHJvcHNbXy5wb3NpdGlvblByb3BdID0gcG9zaXRpb247XG5cbiAgICAgICAgaWYgKF8udHJhbnNmb3Jtc0VuYWJsZWQgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhwb3NpdGlvblByb3BzKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHBvc2l0aW9uUHJvcHMgPSB7fTtcbiAgICAgICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHBvc2l0aW9uUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlKCcgKyB4ICsgJywgJyArIHkgKyAnKSc7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MocG9zaXRpb25Qcm9wcyk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHBvc2l0aW9uUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlM2QoJyArIHggKyAnLCAnICsgeSArICcsIDBweCknO1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHBvc2l0aW9uUHJvcHMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldERpbWVuc2lvbnMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGxpc3QuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogKCcwcHggJyArIF8ub3B0aW9ucy5jZW50ZXJQYWRkaW5nKVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kbGlzdC5oZWlnaHQoXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJIZWlnaHQodHJ1ZSkgKiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGxpc3QuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogKF8ub3B0aW9ucy5jZW50ZXJQYWRkaW5nICsgJyAwcHgnKVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy5saXN0V2lkdGggPSBfLiRsaXN0LndpZHRoKCk7XG4gICAgICAgIF8ubGlzdEhlaWdodCA9IF8uJGxpc3QuaGVpZ2h0KCk7XG5cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSAmJiBfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uc2xpZGVXaWR0aCA9IE1hdGguY2VpbChfLmxpc3RXaWR0aCAvIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay53aWR0aChNYXRoLmNlaWwoKF8uc2xpZGVXaWR0aCAqIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmxlbmd0aCkpKTtcblxuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLndpZHRoKDUwMDAgKiBfLnNsaWRlQ291bnQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5zbGlkZVdpZHRoID0gTWF0aC5jZWlsKF8ubGlzdFdpZHRoKTtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suaGVpZ2h0KE1hdGguY2VpbCgoXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJIZWlnaHQodHJ1ZSkgKiBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5sZW5ndGgpKSk7XG4gICAgICAgIH1cblxuICAgICAgICB2YXIgb2Zmc2V0ID0gXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJXaWR0aCh0cnVlKSAtIF8uJHNsaWRlcy5maXJzdCgpLndpZHRoKCk7XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gZmFsc2UpIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLndpZHRoKF8uc2xpZGVXaWR0aCAtIG9mZnNldCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldEZhZGUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0YXJnZXRMZWZ0O1xuXG4gICAgICAgIF8uJHNsaWRlcy5lYWNoKGZ1bmN0aW9uKGluZGV4LCBlbGVtZW50KSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKF8uc2xpZGVXaWR0aCAqIGluZGV4KSAqIC0xO1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAkKGVsZW1lbnQpLmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiAncmVsYXRpdmUnLFxuICAgICAgICAgICAgICAgICAgICByaWdodDogdGFyZ2V0TGVmdCxcbiAgICAgICAgICAgICAgICAgICAgdG9wOiAwLFxuICAgICAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyLFxuICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiAwXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQoZWxlbWVudCkuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246ICdyZWxhdGl2ZScsXG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IHRhcmdldExlZnQsXG4gICAgICAgICAgICAgICAgICAgIHRvcDogMCxcbiAgICAgICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMixcbiAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogMFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXMuZXEoXy5jdXJyZW50U2xpZGUpLmNzcyh7XG4gICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAxLFxuICAgICAgICAgICAgb3BhY2l0eTogMVxuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0SGVpZ2h0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAxICYmIF8ub3B0aW9ucy5hZGFwdGl2ZUhlaWdodCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB2YXIgdGFyZ2V0SGVpZ2h0ID0gXy4kc2xpZGVzLmVxKF8uY3VycmVudFNsaWRlKS5vdXRlckhlaWdodCh0cnVlKTtcbiAgICAgICAgICAgIF8uJGxpc3QuY3NzKCdoZWlnaHQnLCB0YXJnZXRIZWlnaHQpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldE9wdGlvbiA9XG4gICAgU2xpY2sucHJvdG90eXBlLnNsaWNrU2V0T3B0aW9uID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgLyoqXG4gICAgICAgICAqIGFjY2VwdHMgYXJndW1lbnRzIGluIGZvcm1hdCBvZjpcbiAgICAgICAgICpcbiAgICAgICAgICogIC0gZm9yIGNoYW5naW5nIGEgc2luZ2xlIG9wdGlvbidzIHZhbHVlOlxuICAgICAgICAgKiAgICAgLnNsaWNrKFwic2V0T3B0aW9uXCIsIG9wdGlvbiwgdmFsdWUsIHJlZnJlc2ggKVxuICAgICAgICAgKlxuICAgICAgICAgKiAgLSBmb3IgY2hhbmdpbmcgYSBzZXQgb2YgcmVzcG9uc2l2ZSBvcHRpb25zOlxuICAgICAgICAgKiAgICAgLnNsaWNrKFwic2V0T3B0aW9uXCIsICdyZXNwb25zaXZlJywgW3t9LCAuLi5dLCByZWZyZXNoIClcbiAgICAgICAgICpcbiAgICAgICAgICogIC0gZm9yIHVwZGF0aW5nIG11bHRpcGxlIHZhbHVlcyBhdCBvbmNlIChub3QgcmVzcG9uc2l2ZSlcbiAgICAgICAgICogICAgIC5zbGljayhcInNldE9wdGlvblwiLCB7ICdvcHRpb24nOiB2YWx1ZSwgLi4uIH0sIHJlZnJlc2ggKVxuICAgICAgICAgKi9cblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGwsIGl0ZW0sIG9wdGlvbiwgdmFsdWUsIHJlZnJlc2ggPSBmYWxzZSwgdHlwZTtcblxuICAgICAgICBpZiggJC50eXBlKCBhcmd1bWVudHNbMF0gKSA9PT0gJ29iamVjdCcgKSB7XG5cbiAgICAgICAgICAgIG9wdGlvbiA9ICBhcmd1bWVudHNbMF07XG4gICAgICAgICAgICByZWZyZXNoID0gYXJndW1lbnRzWzFdO1xuICAgICAgICAgICAgdHlwZSA9ICdtdWx0aXBsZSc7XG5cbiAgICAgICAgfSBlbHNlIGlmICggJC50eXBlKCBhcmd1bWVudHNbMF0gKSA9PT0gJ3N0cmluZycgKSB7XG5cbiAgICAgICAgICAgIG9wdGlvbiA9ICBhcmd1bWVudHNbMF07XG4gICAgICAgICAgICB2YWx1ZSA9IGFyZ3VtZW50c1sxXTtcbiAgICAgICAgICAgIHJlZnJlc2ggPSBhcmd1bWVudHNbMl07XG5cbiAgICAgICAgICAgIGlmICggYXJndW1lbnRzWzBdID09PSAncmVzcG9uc2l2ZScgJiYgJC50eXBlKCBhcmd1bWVudHNbMV0gKSA9PT0gJ2FycmF5JyApIHtcblxuICAgICAgICAgICAgICAgIHR5cGUgPSAncmVzcG9uc2l2ZSc7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIHR5cGVvZiBhcmd1bWVudHNbMV0gIT09ICd1bmRlZmluZWQnICkge1xuXG4gICAgICAgICAgICAgICAgdHlwZSA9ICdzaW5nbGUnO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggdHlwZSA9PT0gJ3NpbmdsZScgKSB7XG5cbiAgICAgICAgICAgIF8ub3B0aW9uc1tvcHRpb25dID0gdmFsdWU7XG5cblxuICAgICAgICB9IGVsc2UgaWYgKCB0eXBlID09PSAnbXVsdGlwbGUnICkge1xuXG4gICAgICAgICAgICAkLmVhY2goIG9wdGlvbiAsIGZ1bmN0aW9uKCBvcHQsIHZhbCApIHtcblxuICAgICAgICAgICAgICAgIF8ub3B0aW9uc1tvcHRdID0gdmFsO1xuXG4gICAgICAgICAgICB9KTtcblxuXG4gICAgICAgIH0gZWxzZSBpZiAoIHR5cGUgPT09ICdyZXNwb25zaXZlJyApIHtcblxuICAgICAgICAgICAgZm9yICggaXRlbSBpbiB2YWx1ZSApIHtcblxuICAgICAgICAgICAgICAgIGlmKCAkLnR5cGUoIF8ub3B0aW9ucy5yZXNwb25zaXZlICkgIT09ICdhcnJheScgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUgPSBbIHZhbHVlW2l0ZW1dIF07XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGwgPSBfLm9wdGlvbnMucmVzcG9uc2l2ZS5sZW5ndGgtMTtcblxuICAgICAgICAgICAgICAgICAgICAvLyBsb29wIHRocm91Z2ggdGhlIHJlc3BvbnNpdmUgb2JqZWN0IGFuZCBzcGxpY2Ugb3V0IGR1cGxpY2F0ZXMuXG4gICAgICAgICAgICAgICAgICAgIHdoaWxlKCBsID49IDAgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMucmVzcG9uc2l2ZVtsXS5icmVha3BvaW50ID09PSB2YWx1ZVtpdGVtXS5icmVha3BvaW50ICkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUuc3BsaWNlKGwsMSk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAgICAgbC0tO1xuXG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZS5wdXNoKCB2YWx1ZVtpdGVtXSApO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggcmVmcmVzaCApIHtcblxuICAgICAgICAgICAgXy51bmxvYWQoKTtcbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRQb3NpdGlvbiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLnNldERpbWVuc2lvbnMoKTtcblxuICAgICAgICBfLnNldEhlaWdodCgpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uc2V0Q1NTKF8uZ2V0TGVmdChfLmN1cnJlbnRTbGlkZSkpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5zZXRGYWRlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignc2V0UG9zaXRpb24nLCBbX10pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRQcm9wcyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGJvZHlTdHlsZSA9IGRvY3VtZW50LmJvZHkuc3R5bGU7XG5cbiAgICAgICAgXy5wb3NpdGlvblByb3AgPSBfLm9wdGlvbnMudmVydGljYWwgPT09IHRydWUgPyAndG9wJyA6ICdsZWZ0JztcblxuICAgICAgICBpZiAoXy5wb3NpdGlvblByb3AgPT09ICd0b3AnKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLXZlcnRpY2FsJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLXZlcnRpY2FsJyk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYm9keVN0eWxlLldlYmtpdFRyYW5zaXRpb24gIT09IHVuZGVmaW5lZCB8fFxuICAgICAgICAgICAgYm9keVN0eWxlLk1velRyYW5zaXRpb24gIT09IHVuZGVmaW5lZCB8fFxuICAgICAgICAgICAgYm9keVN0eWxlLm1zVHJhbnNpdGlvbiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnVzZUNTUyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uY3NzVHJhbnNpdGlvbnMgPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuZmFkZSApIHtcbiAgICAgICAgICAgIGlmICggdHlwZW9mIF8ub3B0aW9ucy56SW5kZXggPT09ICdudW1iZXInICkge1xuICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMuekluZGV4IDwgMyApIHtcbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnpJbmRleCA9IDM7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBfLm9wdGlvbnMuekluZGV4ID0gXy5kZWZhdWx0cy56SW5kZXg7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYm9keVN0eWxlLk9UcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICdPVHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctby10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICdPVHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLnBlcnNwZWN0aXZlUHJvcGVydHkgPT09IHVuZGVmaW5lZCAmJiBib2R5U3R5bGUud2Via2l0UGVyc3BlY3RpdmUgPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUuTW96VHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnTW96VHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctbW96LXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ01velRyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5wZXJzcGVjdGl2ZVByb3BlcnR5ID09PSB1bmRlZmluZWQgJiYgYm9keVN0eWxlLk1velBlcnNwZWN0aXZlID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLndlYmtpdFRyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ3dlYmtpdFRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLXdlYmtpdC10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICd3ZWJraXRUcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUucGVyc3BlY3RpdmVQcm9wZXJ0eSA9PT0gdW5kZWZpbmVkICYmIGJvZHlTdHlsZS53ZWJraXRQZXJzcGVjdGl2ZSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5tc1RyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ21zVHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctbXMtdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnbXNUcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUubXNUcmFuc2Zvcm0gPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUudHJhbnNmb3JtICE9PSB1bmRlZmluZWQgJiYgXy5hbmltVHlwZSAhPT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAndHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICd0cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICd0cmFuc2l0aW9uJztcbiAgICAgICAgfVxuICAgICAgICBfLnRyYW5zZm9ybXNFbmFibGVkID0gXy5vcHRpb25zLnVzZVRyYW5zZm9ybSAmJiAoXy5hbmltVHlwZSAhPT0gbnVsbCAmJiBfLmFuaW1UeXBlICE9PSBmYWxzZSk7XG4gICAgfTtcblxuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldFNsaWRlQ2xhc3NlcyA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgY2VudGVyT2Zmc2V0LCBhbGxTbGlkZXMsIGluZGV4T2Zmc2V0LCByZW1haW5kZXI7XG5cbiAgICAgICAgYWxsU2xpZGVzID0gXy4kc2xpZGVyXG4gICAgICAgICAgICAuZmluZCgnLnNsaWNrLXNsaWRlJylcbiAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stYWN0aXZlIHNsaWNrLWNlbnRlciBzbGljay1jdXJyZW50JylcbiAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICd0cnVlJyk7XG5cbiAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAuZXEoaW5kZXgpXG4gICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWN1cnJlbnQnKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcblxuICAgICAgICAgICAgdmFyIGV2ZW5Db2VmID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAlIDIgPT09IDAgPyAxIDogMDtcblxuICAgICAgICAgICAgY2VudGVyT2Zmc2V0ID0gTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMik7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcblxuICAgICAgICAgICAgICAgIGlmIChpbmRleCA+PSBjZW50ZXJPZmZzZXQgJiYgaW5kZXggPD0gKF8uc2xpZGVDb3VudCAtIDEpIC0gY2VudGVyT2Zmc2V0KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4IC0gY2VudGVyT2Zmc2V0ICsgZXZlbkNvZWYsIGluZGV4ICsgY2VudGVyT2Zmc2V0ICsgMSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBpbmRleE9mZnNldCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyBpbmRleDtcbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXhPZmZzZXQgLSBjZW50ZXJPZmZzZXQgKyAxICsgZXZlbkNvZWYsIGluZGV4T2Zmc2V0ICsgY2VudGVyT2Zmc2V0ICsgMilcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKGluZGV4ID09PSAwKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuZXEoYWxsU2xpZGVzLmxlbmd0aCAtIDEgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoaW5kZXggPT09IF8uc2xpZGVDb3VudCAtIDEpIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5lcShfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAuZXEoaW5kZXgpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBpZiAoaW5kZXggPj0gMCAmJiBpbmRleCA8PSAoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykpIHtcblxuICAgICAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXgsIGluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChhbGxTbGlkZXMubGVuZ3RoIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgcmVtYWluZGVyID0gXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgICAgICBpbmRleE9mZnNldCA9IF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSA/IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyBpbmRleCA6IGluZGV4O1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICYmIChfLnNsaWRlQ291bnQgLSBpbmRleCkgPCBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXhPZmZzZXQgLSAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIHJlbWFpbmRlciksIGluZGV4T2Zmc2V0ICsgcmVtYWluZGVyKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4T2Zmc2V0LCBpbmRleE9mZnNldCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAnb25kZW1hbmQnIHx8IF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ2FudGljaXBhdGVkJykge1xuICAgICAgICAgICAgXy5sYXp5TG9hZCgpO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXR1cEluZmluaXRlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgaSwgc2xpZGVJbmRleCwgaW5maW5pdGVDb3VudDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8ub3B0aW9ucy5jZW50ZXJNb2RlID0gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlICYmIF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICBzbGlkZUluZGV4ID0gbnVsbDtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZUNvdW50ID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIDE7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgaW5maW5pdGVDb3VudCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgZm9yIChpID0gXy5zbGlkZUNvdW50OyBpID4gKF8uc2xpZGVDb3VudCAtXG4gICAgICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZUNvdW50KTsgaSAtPSAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHNsaWRlSW5kZXggPSBpIC0gMTtcbiAgICAgICAgICAgICAgICAgICAgJChfLiRzbGlkZXNbc2xpZGVJbmRleF0pLmNsb25lKHRydWUpLmF0dHIoJ2lkJywgJycpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1zbGljay1pbmRleCcsIHNsaWRlSW5kZXggLSBfLnNsaWRlQ291bnQpXG4gICAgICAgICAgICAgICAgICAgICAgICAucHJlcGVuZFRvKF8uJHNsaWRlVHJhY2spLmFkZENsYXNzKCdzbGljay1jbG9uZWQnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZm9yIChpID0gMDsgaSA8IGluZmluaXRlQ291bnQgICsgXy5zbGlkZUNvdW50OyBpICs9IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgc2xpZGVJbmRleCA9IGk7XG4gICAgICAgICAgICAgICAgICAgICQoXy4kc2xpZGVzW3NsaWRlSW5kZXhdKS5jbG9uZSh0cnVlKS5hdHRyKCdpZCcsICcnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBzbGlkZUluZGV4ICsgXy5zbGlkZUNvdW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spLmFkZENsYXNzKCdzbGljay1jbG9uZWQnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stY2xvbmVkJykuZmluZCgnW2lkXScpLmVhY2goZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cignaWQnLCAnJyk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmludGVycnVwdCA9IGZ1bmN0aW9uKCB0b2dnbGUgKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmKCAhdG9nZ2xlICkge1xuICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICB9XG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSB0b2dnbGU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNlbGVjdEhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICB2YXIgdGFyZ2V0RWxlbWVudCA9XG4gICAgICAgICAgICAkKGV2ZW50LnRhcmdldCkuaXMoJy5zbGljay1zbGlkZScpID9cbiAgICAgICAgICAgICAgICAkKGV2ZW50LnRhcmdldCkgOlxuICAgICAgICAgICAgICAgICQoZXZlbnQudGFyZ2V0KS5wYXJlbnRzKCcuc2xpY2stc2xpZGUnKTtcblxuICAgICAgICB2YXIgaW5kZXggPSBwYXJzZUludCh0YXJnZXRFbGVtZW50LmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnKSk7XG5cbiAgICAgICAgaWYgKCFpbmRleCkgaW5kZXggPSAwO1xuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihpbmRleCwgZmFsc2UsIHRydWUpO1xuICAgICAgICAgICAgcmV0dXJuO1xuXG4gICAgICAgIH1cblxuICAgICAgICBfLnNsaWRlSGFuZGxlcihpbmRleCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNsaWRlSGFuZGxlciA9IGZ1bmN0aW9uKGluZGV4LCBzeW5jLCBkb250QW5pbWF0ZSkge1xuXG4gICAgICAgIHZhciB0YXJnZXRTbGlkZSwgYW5pbVNsaWRlLCBvbGRTbGlkZSwgc2xpZGVMZWZ0LCB0YXJnZXRMZWZ0ID0gbnVsbCxcbiAgICAgICAgICAgIF8gPSB0aGlzLCBuYXZUYXJnZXQ7XG5cbiAgICAgICAgc3luYyA9IHN5bmMgfHwgZmFsc2U7XG5cbiAgICAgICAgaWYgKF8uYW5pbWF0aW5nID09PSB0cnVlICYmIF8ub3B0aW9ucy53YWl0Rm9yQW5pbWF0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlICYmIF8uY3VycmVudFNsaWRlID09PSBpbmRleCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN5bmMgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLmFzTmF2Rm9yKGluZGV4KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRhcmdldFNsaWRlID0gaW5kZXg7XG4gICAgICAgIHRhcmdldExlZnQgPSBfLmdldExlZnQodGFyZ2V0U2xpZGUpO1xuICAgICAgICBzbGlkZUxlZnQgPSBfLmdldExlZnQoXy5jdXJyZW50U2xpZGUpO1xuXG4gICAgICAgIF8uY3VycmVudExlZnQgPSBfLnN3aXBlTGVmdCA9PT0gbnVsbCA/IHNsaWRlTGVmdCA6IF8uc3dpcGVMZWZ0O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSBmYWxzZSAmJiAoaW5kZXggPCAwIHx8IGluZGV4ID4gXy5nZXREb3RDb3VudCgpICogXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hbmltYXRlU2xpZGUoc2xpZGVMZWZ0LCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlICYmIChpbmRleCA8IDAgfHwgaW5kZXggPiAoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSkpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYW5pbWF0ZVNsaWRlKHNsaWRlTGVmdCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcbiAgICAgICAgICAgIGNsZWFySW50ZXJ2YWwoXy5hdXRvUGxheVRpbWVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0YXJnZXRTbGlkZSA8IDApIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSBfLnNsaWRlQ291bnQgLSAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gXy5zbGlkZUNvdW50ICsgdGFyZ2V0U2xpZGU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodGFyZ2V0U2xpZGUgPj0gXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gMDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gdGFyZ2V0U2xpZGUgLSBfLnNsaWRlQ291bnQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBhbmltU2xpZGUgPSB0YXJnZXRTbGlkZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uYW5pbWF0aW5nID0gdHJ1ZTtcblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYmVmb3JlQ2hhbmdlJywgW18sIF8uY3VycmVudFNsaWRlLCBhbmltU2xpZGVdKTtcblxuICAgICAgICBvbGRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IGFuaW1TbGlkZTtcblxuICAgICAgICBfLnNldFNsaWRlQ2xhc3NlcyhfLmN1cnJlbnRTbGlkZSk7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXNOYXZGb3IgKSB7XG5cbiAgICAgICAgICAgIG5hdlRhcmdldCA9IF8uZ2V0TmF2VGFyZ2V0KCk7XG4gICAgICAgICAgICBuYXZUYXJnZXQgPSBuYXZUYXJnZXQuc2xpY2soJ2dldFNsaWNrJyk7XG5cbiAgICAgICAgICAgIGlmICggbmF2VGFyZ2V0LnNsaWRlQ291bnQgPD0gbmF2VGFyZ2V0Lm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuICAgICAgICAgICAgICAgIG5hdlRhcmdldC5zZXRTbGlkZUNsYXNzZXMoXy5jdXJyZW50U2xpZGUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBfLnVwZGF0ZURvdHMoKTtcbiAgICAgICAgXy51cGRhdGVBcnJvd3MoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICAgICAgXy5mYWRlU2xpZGVPdXQob2xkU2xpZGUpO1xuXG4gICAgICAgICAgICAgICAgXy5mYWRlU2xpZGUoYW5pbVNsaWRlLCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgXy5hbmltYXRlSGVpZ2h0KCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5hbmltYXRlU2xpZGUodGFyZ2V0TGVmdCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zdGFydExvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cuaGlkZSgpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LmhpZGUoKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kZG90cy5oaWRlKCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZURpcmVjdGlvbiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciB4RGlzdCwgeURpc3QsIHIsIHN3aXBlQW5nbGUsIF8gPSB0aGlzO1xuXG4gICAgICAgIHhEaXN0ID0gXy50b3VjaE9iamVjdC5zdGFydFggLSBfLnRvdWNoT2JqZWN0LmN1clg7XG4gICAgICAgIHlEaXN0ID0gXy50b3VjaE9iamVjdC5zdGFydFkgLSBfLnRvdWNoT2JqZWN0LmN1clk7XG4gICAgICAgIHIgPSBNYXRoLmF0YW4yKHlEaXN0LCB4RGlzdCk7XG5cbiAgICAgICAgc3dpcGVBbmdsZSA9IE1hdGgucm91bmQociAqIDE4MCAvIE1hdGguUEkpO1xuICAgICAgICBpZiAoc3dpcGVBbmdsZSA8IDApIHtcbiAgICAgICAgICAgIHN3aXBlQW5nbGUgPSAzNjAgLSBNYXRoLmFicyhzd2lwZUFuZ2xlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICgoc3dpcGVBbmdsZSA8PSA0NSkgJiYgKHN3aXBlQW5nbGUgPj0gMCkpIHtcbiAgICAgICAgICAgIHJldHVybiAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAnbGVmdCcgOiAncmlnaHQnKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPD0gMzYwKSAmJiAoc3dpcGVBbmdsZSA+PSAzMTUpKSB7XG4gICAgICAgICAgICByZXR1cm4gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gJ2xlZnQnIDogJ3JpZ2h0Jyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKChzd2lwZUFuZ2xlID49IDEzNSkgJiYgKHN3aXBlQW5nbGUgPD0gMjI1KSkge1xuICAgICAgICAgICAgcmV0dXJuIChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/ICdyaWdodCcgOiAnbGVmdCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPj0gMzUpICYmIChzd2lwZUFuZ2xlIDw9IDEzNSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gJ2Rvd24nO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gJ3VwJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiAndmVydGljYWwnO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZUVuZCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgc2xpZGVDb3VudCxcbiAgICAgICAgICAgIGRpcmVjdGlvbjtcblxuICAgICAgICBfLmRyYWdnaW5nID0gZmFsc2U7XG4gICAgICAgIF8uc3dpcGluZyA9IGZhbHNlO1xuXG4gICAgICAgIGlmIChfLnNjcm9sbGluZykge1xuICAgICAgICAgICAgXy5zY3JvbGxpbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcbiAgICAgICAgXy5zaG91bGRDbGljayA9ICggXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA+IDEwICkgPyBmYWxzZSA6IHRydWU7XG5cbiAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LmN1clggPT09IHVuZGVmaW5lZCApIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy50b3VjaE9iamVjdC5lZGdlSGl0ID09PSB0cnVlICkge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2VkZ2UnLCBbXywgXy5zd2lwZURpcmVjdGlvbigpIF0pO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID49IF8udG91Y2hPYmplY3QubWluU3dpcGUgKSB7XG5cbiAgICAgICAgICAgIGRpcmVjdGlvbiA9IF8uc3dpcGVEaXJlY3Rpb24oKTtcblxuICAgICAgICAgICAgc3dpdGNoICggZGlyZWN0aW9uICkge1xuXG4gICAgICAgICAgICAgICAgY2FzZSAnbGVmdCc6XG4gICAgICAgICAgICAgICAgY2FzZSAnZG93bic6XG5cbiAgICAgICAgICAgICAgICAgICAgc2xpZGVDb3VudCA9XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmNoZWNrTmF2aWdhYmxlKCBfLmN1cnJlbnRTbGlkZSArIF8uZ2V0U2xpZGVDb3VudCgpICkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlICsgXy5nZXRTbGlkZUNvdW50KCk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50RGlyZWN0aW9uID0gMDtcblxuICAgICAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgICAgIGNhc2UgJ3JpZ2h0JzpcbiAgICAgICAgICAgICAgICBjYXNlICd1cCc6XG5cbiAgICAgICAgICAgICAgICAgICAgc2xpZGVDb3VudCA9XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmNoZWNrTmF2aWdhYmxlKCBfLmN1cnJlbnRTbGlkZSAtIF8uZ2V0U2xpZGVDb3VudCgpICkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlIC0gXy5nZXRTbGlkZUNvdW50KCk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50RGlyZWN0aW9uID0gMTtcblxuICAgICAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgICAgIGRlZmF1bHQ6XG5cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiggZGlyZWN0aW9uICE9ICd2ZXJ0aWNhbCcgKSB7XG5cbiAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlciggc2xpZGVDb3VudCApO1xuICAgICAgICAgICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignc3dpcGUnLCBbXywgZGlyZWN0aW9uIF0pO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LnN0YXJ0WCAhPT0gXy50b3VjaE9iamVjdC5jdXJYICkge1xuXG4gICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoIF8uY3VycmVudFNsaWRlICk7XG4gICAgICAgICAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZUhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoKF8ub3B0aW9ucy5zd2lwZSA9PT0gZmFsc2UpIHx8ICgnb250b3VjaGVuZCcgaW4gZG9jdW1lbnQgJiYgXy5vcHRpb25zLnN3aXBlID09PSBmYWxzZSkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuZHJhZ2dhYmxlID09PSBmYWxzZSAmJiBldmVudC50eXBlLmluZGV4T2YoJ21vdXNlJykgIT09IC0xKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBfLnRvdWNoT2JqZWN0LmZpbmdlckNvdW50ID0gZXZlbnQub3JpZ2luYWxFdmVudCAmJiBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMgIT09IHVuZGVmaW5lZCA/XG4gICAgICAgICAgICBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMubGVuZ3RoIDogMTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0Lm1pblN3aXBlID0gXy5saXN0V2lkdGggLyBfLm9wdGlvbnNcbiAgICAgICAgICAgIC50b3VjaFRocmVzaG9sZDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdC5taW5Td2lwZSA9IF8ubGlzdEhlaWdodCAvIF8ub3B0aW9uc1xuICAgICAgICAgICAgICAgIC50b3VjaFRocmVzaG9sZDtcbiAgICAgICAgfVxuXG4gICAgICAgIHN3aXRjaCAoZXZlbnQuZGF0YS5hY3Rpb24pIHtcblxuICAgICAgICAgICAgY2FzZSAnc3RhcnQnOlxuICAgICAgICAgICAgICAgIF8uc3dpcGVTdGFydChldmVudCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ21vdmUnOlxuICAgICAgICAgICAgICAgIF8uc3dpcGVNb3ZlKGV2ZW50KTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnZW5kJzpcbiAgICAgICAgICAgICAgICBfLnN3aXBlRW5kKGV2ZW50KTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlTW92ZSA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgZWRnZVdhc0hpdCA9IGZhbHNlLFxuICAgICAgICAgICAgY3VyTGVmdCwgc3dpcGVEaXJlY3Rpb24sIHN3aXBlTGVuZ3RoLCBwb3NpdGlvbk9mZnNldCwgdG91Y2hlcywgdmVydGljYWxTd2lwZUxlbmd0aDtcblxuICAgICAgICB0b3VjaGVzID0gZXZlbnQub3JpZ2luYWxFdmVudCAhPT0gdW5kZWZpbmVkID8gZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzIDogbnVsbDtcblxuICAgICAgICBpZiAoIV8uZHJhZ2dpbmcgfHwgXy5zY3JvbGxpbmcgfHwgdG91Y2hlcyAmJiB0b3VjaGVzLmxlbmd0aCAhPT0gMSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgY3VyTGVmdCA9IF8uZ2V0TGVmdChfLmN1cnJlbnRTbGlkZSk7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5jdXJYID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlc1swXS5wYWdlWCA6IGV2ZW50LmNsaWVudFg7XG4gICAgICAgIF8udG91Y2hPYmplY3QuY3VyWSA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXNbMF0ucGFnZVkgOiBldmVudC5jbGllbnRZO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPSBNYXRoLnJvdW5kKE1hdGguc3FydChcbiAgICAgICAgICAgIE1hdGgucG93KF8udG91Y2hPYmplY3QuY3VyWCAtIF8udG91Y2hPYmplY3Quc3RhcnRYLCAyKSkpO1xuXG4gICAgICAgIHZlcnRpY2FsU3dpcGVMZW5ndGggPSBNYXRoLnJvdW5kKE1hdGguc3FydChcbiAgICAgICAgICAgIE1hdGgucG93KF8udG91Y2hPYmplY3QuY3VyWSAtIF8udG91Y2hPYmplY3Quc3RhcnRZLCAyKSkpO1xuXG4gICAgICAgIGlmICghXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyAmJiAhXy5zd2lwaW5nICYmIHZlcnRpY2FsU3dpcGVMZW5ndGggPiA0KSB7XG4gICAgICAgICAgICBfLnNjcm9sbGluZyA9IHRydWU7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA9IHZlcnRpY2FsU3dpcGVMZW5ndGg7XG4gICAgICAgIH1cblxuICAgICAgICBzd2lwZURpcmVjdGlvbiA9IF8uc3dpcGVEaXJlY3Rpb24oKTtcblxuICAgICAgICBpZiAoZXZlbnQub3JpZ2luYWxFdmVudCAhPT0gdW5kZWZpbmVkICYmIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPiA0KSB7XG4gICAgICAgICAgICBfLnN3aXBpbmcgPSB0cnVlO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHBvc2l0aW9uT2Zmc2V0ID0gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gMSA6IC0xKSAqIChfLnRvdWNoT2JqZWN0LmN1clggPiBfLnRvdWNoT2JqZWN0LnN0YXJ0WCA/IDEgOiAtMSk7XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBwb3NpdGlvbk9mZnNldCA9IF8udG91Y2hPYmplY3QuY3VyWSA+IF8udG91Y2hPYmplY3Quc3RhcnRZID8gMSA6IC0xO1xuICAgICAgICB9XG5cblxuICAgICAgICBzd2lwZUxlbmd0aCA9IF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGg7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5lZGdlSGl0ID0gZmFsc2U7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGlmICgoXy5jdXJyZW50U2xpZGUgPT09IDAgJiYgc3dpcGVEaXJlY3Rpb24gPT09ICdyaWdodCcpIHx8IChfLmN1cnJlbnRTbGlkZSA+PSBfLmdldERvdENvdW50KCkgJiYgc3dpcGVEaXJlY3Rpb24gPT09ICdsZWZ0JykpIHtcbiAgICAgICAgICAgICAgICBzd2lwZUxlbmd0aCA9IF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggKiBfLm9wdGlvbnMuZWRnZUZyaWN0aW9uO1xuICAgICAgICAgICAgICAgIF8udG91Y2hPYmplY3QuZWRnZUhpdCA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBjdXJMZWZ0ICsgc3dpcGVMZW5ndGggKiBwb3NpdGlvbk9mZnNldDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gY3VyTGVmdCArIChzd2lwZUxlbmd0aCAqIChfLiRsaXN0LmhlaWdodCgpIC8gXy5saXN0V2lkdGgpKSAqIHBvc2l0aW9uT2Zmc2V0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IGN1ckxlZnQgKyBzd2lwZUxlbmd0aCAqIHBvc2l0aW9uT2Zmc2V0O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlIHx8IF8ub3B0aW9ucy50b3VjaE1vdmUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5hbmltYXRpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gbnVsbDtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uc2V0Q1NTKF8uc3dpcGVMZWZ0KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVTdGFydCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdG91Y2hlcztcblxuICAgICAgICBfLmludGVycnVwdGVkID0gdHJ1ZTtcblxuICAgICAgICBpZiAoXy50b3VjaE9iamVjdC5maW5nZXJDb3VudCAhPT0gMSB8fCBfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGV2ZW50Lm9yaWdpbmFsRXZlbnQgIT09IHVuZGVmaW5lZCAmJiBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdG91Y2hlcyA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlc1swXTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udG91Y2hPYmplY3Quc3RhcnRYID0gXy50b3VjaE9iamVjdC5jdXJYID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlcy5wYWdlWCA6IGV2ZW50LmNsaWVudFg7XG4gICAgICAgIF8udG91Y2hPYmplY3Quc3RhcnRZID0gXy50b3VjaE9iamVjdC5jdXJZID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlcy5wYWdlWSA6IGV2ZW50LmNsaWVudFk7XG5cbiAgICAgICAgXy5kcmFnZ2luZyA9IHRydWU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVuZmlsdGVyU2xpZGVzID0gU2xpY2sucHJvdG90eXBlLnNsaWNrVW5maWx0ZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uJHNsaWRlc0NhY2hlICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG5cbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51bmxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgJCgnLnNsaWNrLWNsb25lZCcsIF8uJHNsaWRlcikucmVtb3ZlKCk7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMpIHtcbiAgICAgICAgICAgIF8uJGRvdHMucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy4kcHJldkFycm93ICYmIF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMucHJldkFycm93KSkge1xuICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uJG5leHRBcnJvdyAmJiBfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLm5leHRBcnJvdykpIHtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1zbGlkZSBzbGljay1hY3RpdmUgc2xpY2stdmlzaWJsZSBzbGljay1jdXJyZW50JylcbiAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICd0cnVlJylcbiAgICAgICAgICAgIC5jc3MoJ3dpZHRoJywgJycpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51bnNsaWNrID0gZnVuY3Rpb24oZnJvbUJyZWFrcG9pbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCd1bnNsaWNrJywgW18sIGZyb21CcmVha3BvaW50XSk7XG4gICAgICAgIF8uZGVzdHJveSgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51cGRhdGVBcnJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBjZW50ZXJPZmZzZXQ7XG5cbiAgICAgICAgY2VudGVyT2Zmc2V0ID0gTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMik7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmXG4gICAgICAgICAgICBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICYmXG4gICAgICAgICAgICAhXy5vcHRpb25zLmluZmluaXRlICkge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgaWYgKF8uY3VycmVudFNsaWRlID09PSAwKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50IC0gMSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVwZGF0ZURvdHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgXy4kZG90c1xuICAgICAgICAgICAgICAgIC5maW5kKCdsaScpXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgLmVuZCgpO1xuXG4gICAgICAgICAgICBfLiRkb3RzXG4gICAgICAgICAgICAgICAgLmZpbmQoJ2xpJylcbiAgICAgICAgICAgICAgICAuZXEoTWF0aC5mbG9vcihfLmN1cnJlbnRTbGlkZSAvIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnZpc2liaWxpdHkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG5cbiAgICAgICAgICAgIGlmICggZG9jdW1lbnRbXy5oaWRkZW5dICkge1xuXG4gICAgICAgICAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IHRydWU7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgJC5mbi5zbGljayA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBvcHQgPSBhcmd1bWVudHNbMF0sXG4gICAgICAgICAgICBhcmdzID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJndW1lbnRzLCAxKSxcbiAgICAgICAgICAgIGwgPSBfLmxlbmd0aCxcbiAgICAgICAgICAgIGksXG4gICAgICAgICAgICByZXQ7XG4gICAgICAgIGZvciAoaSA9IDA7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgICAgIGlmICh0eXBlb2Ygb3B0ID09ICdvYmplY3QnIHx8IHR5cGVvZiBvcHQgPT0gJ3VuZGVmaW5lZCcpXG4gICAgICAgICAgICAgICAgX1tpXS5zbGljayA9IG5ldyBTbGljayhfW2ldLCBvcHQpO1xuICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgIHJldCA9IF9baV0uc2xpY2tbb3B0XS5hcHBseShfW2ldLnNsaWNrLCBhcmdzKTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgcmV0ICE9ICd1bmRlZmluZWQnKSByZXR1cm4gcmV0O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBfO1xuICAgIH07XG5cbn0pKTtcbiIsImltcG9ydCAkIGZyb20gXCJqcXVlcnlcIjtcbmltcG9ydCBcImpxdWVyeS11aS91aS93aWRnZXRzL3RhYnNcIjtcbmltcG9ydCBcInNsaWNrLWNhcm91c2VsXCI7XG5pbXBvcnQgb2JqZWN0Rml0SW1hZ2VzIGZyb20gXCJvYmplY3QtZml0LWltYWdlc1wiO1xuLy8gaW1wb3J0IHsgcG9seWZpbGwgfSBmcm9tIFwic2VhbWxlc3Mtc2Nyb2xsLXBvbHlmaWxsXCI7XG5pbXBvcnQgeyBlbGVtZW50U2Nyb2xsSW50b1ZpZXcgfSBmcm9tIFwic2VhbWxlc3Mtc2Nyb2xsLXBvbHlmaWxsXCI7XG5cbi8vICQoZG9jdW1lbnQpLm9uKFwiY2xpY2tcIiwgJ2FbaHJlZl49XCIjXCJdJywgZnVuY3Rpb24gKGV2ZW50KSB7XG4vLyAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbi8vICAgJChcImh0bWwsIGJvZHlcIikuYW5pbWF0ZShcbi8vICAgICB7XG4vLyAgICAgICBzY3JvbGxUb3A6ICQoJC5hdHRyKHRoaXMsIFwiaHJlZlwiKSkub2Zmc2V0KCkudG9wLFxuLy8gICAgIH0sXG4vLyAgICAgNTAwXG4vLyAgICk7XG4vLyB9KTtcblxuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoZnVuY3Rpb24gKCkge1xuICAgIG9iamVjdEZpdEltYWdlcygpO1xuICB9KTtcblxuICAkKFwiLmhhbWJ1cmdlclwiKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJCh0aGlzKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gICAgJChcIiNtb2JpbGUtbWVudVwiKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gIH0pO1xuXG4gICQoXCIjc2VhcmNoLWljb24tbW9iaWxlXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICAkKFwiI3NlYXJjaGJhci1tb2JpbGVcIikudG9nZ2xlQ2xhc3MoXCJvcGVuXCIpO1xuICB9KTtcbiAgJChcIi5jcm9zcy1pbWdcIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoXCIubWluaS1wb3B1cFwiKS50b2dnbGVDbGFzcyhcImNsb3NlXCIpO1xuICAgIENvb2tpZXMuc2V0KFwibWluaV9iYW5uZXJcIiwgXCJ0cnVlXCIpO1xuICB9KTtcblxuICAvLyBwb2x5ZmlsbCgpO1xuICBlbGVtZW50U2Nyb2xsSW50b1ZpZXcoZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0b3BcIiksIHtcbiAgICBiZWhhdmlvcjogXCJzbW9vdGhcIixcbiAgICBibG9jazogXCJjZW50ZXJcIixcbiAgICBpbmxpbmU6IFwiY2VudGVyXCIsXG4gIH0pO1xuXG4gICQoXCIuc2l6ZV9tb2RhbF9idG5cIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoXCIubW9kYWxcIikuYWRkQ2xhc3MoXCJiZy1hY3RpdmVcIik7XG4gIH0pO1xuICAkKFwiLnNpemVfbW9kYWxfY2xvc2VcIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoXCIubW9kYWxcIikucmVtb3ZlQ2xhc3MoXCJiZy1hY3RpdmVcIik7XG4gIH0pO1xufSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgLy9zbGlkZXJcbiAgJChcIi5zbGljay1mb3JcIikuc2xpY2soe1xuICAgIHNsaWRlc1RvU2hvdzogMSxcbiAgICBzbGlkZXNUb1Njcm9sbDogMSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICAgIGZhZGU6IHRydWUsXG4gICAgYXNOYXZGb3I6IFwiLnNsaWNrLW5hdlwiLFxuICB9KTtcbiAgJChcIi5zbGljay1uYXZcIikuc2xpY2soe1xuICAgIHNsaWRlc1RvU2hvdzogNCxcbiAgICBzbGlkZXNUb1Njcm9sbDogMSxcbiAgICBhc05hdkZvcjogXCIuc2xpY2stZm9yXCIsXG4gICAgZG90czogZmFsc2UsXG4gICAgYXJyb3dzOiBmYWxzZSxcbiAgICBmb2N1c09uU2VsZWN0OiB0cnVlLFxuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoXCIubGFuZGluZy1zbGlkZXJcIikuc2xpY2soe1xuICAgIGRvdHM6IHRydWUsXG4gICAgYXJyb3dzOiBmYWxzZSxcbiAgfSk7XG59KTtcblxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24gKCkge1xuICAkKFwiLnNlYXJjaC1idG5cIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoXCIuYXdzLXNlYXJjaC1mb3JtXCIpLnRvZ2dsZUNsYXNzKFwiYWN0aXZlXCIpO1xuICAgICQodGhpcykudG9nZ2xlQ2xhc3MoXCJvcGVuXCIpO1xuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoXCIjc2hvdy1tb3RvIC5idXR0b25cIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgIGlmICgkKFwiLm1vdG9yY3ljbGVzXCIpLmhhc0NsYXNzKFwib3BlblwiKSkge1xuICAgICAgJChcIi5tb3RvcmN5Y2xlc1wiKS5yZW1vdmVDbGFzcyhcIm9wZW5cIik7XG4gICAgICAkKFwiI3Nob3ctbW90byAuYnV0dG9uXCIpLnRleHQoXCJTaG93IGFsbFwiKTtcbiAgICB9IGVsc2Uge1xuICAgICAgJChcIi5tb3RvcmN5Y2xlc1wiKS5hZGRDbGFzcyhcIm9wZW5cIik7XG4gICAgICAkKFwiI3Nob3ctbW90byAuYnV0dG9uXCIpLnRleHQoXCJIaWRlIHNvbWVcIik7XG4gICAgfVxuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoXCIuYXJjaGl2ZSAuc2lkZWJhcl9tZW51ID4gbGkgYlwiKS5jbGljayhmdW5jdGlvbiAoZSkge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAkKFwiLnNpZGViYXJfc3VibWVudVwiKS50b2dnbGVDbGFzcyhcIm9wZW5cIik7XG4gIH0pO1xufSk7XG5cbiQoZG9jdW1lbnQpLnJlYWR5KGZ1bmN0aW9uICgpIHtcbiAgY29uc3QgbWF4ID0gJChcIi5pbnB1dC10ZXh0LnF0eVwiKS5hdHRyKFwibWF4XCIpO1xuICAkKFwiLmlucHV0LXRleHQucXR5XCIpLm9uKFwiY2hhbmdlXCIsIGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgdmFsID0gJChcIi5pbnB1dC10ZXh0LnF0eVwiKS52YWwoKTtcbiAgICAvL2NvbnNvbGUubG9nKG1heCwgdmFsKTtcbiAgICBpZiAodmFsID49IG1heCkge1xuICAgICAgY29uc29sZS5sb2coXCJsZXNzIG9yIGV2ZW5cIik7XG4gICAgICAkKFwiLmNoZWNrb3V0LWJ1dHRvblwiKS5yZW1vdmVDbGFzcyhcImRpc2FibGVkXCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zb2xlLmxvZyhcIm1vcmVcIik7XG4gICAgICAkKFwiLmNoZWNrb3V0LWJ1dHRvblwiKS5hZGRDbGFzcyhcImRpc2FibGVkXCIpO1xuICAgIH1cbiAgfSk7XG59KTtcblxuJChcIiNicmFuZHNcIikuY2hhbmdlKGZ1bmN0aW9uICgpIHtcbiAgdmFyIGJyYW5kcyA9ICQoXCIjYnJhbmRzXCIpLnZhbCgpO1xuICB2YXIgdHlwZXMgPSAkKFwiI3R5cGVzIHNlbGVjdFwiKS52YWwoKTtcbiAgdmFyIHllYXJzID0gJChcIiN5ZWFycyBzZWxlY3RcIikudmFsKCk7XG4gIC8vY29uc29sZS50YWJsZShzdWJqZWN0cywgdHlwZXMpO1xuXG4gIHZhciBkYXRhID0ge1xuICAgIGFjdGlvbjogXCJmaWx0ZXJfcGFydHNfYnJhbmRzXCIsXG4gICAgYnJhbmRzOiBicmFuZHMsXG4gICAgdHlwZXM6IHR5cGVzLFxuICAgIHllYXJzLFxuICAgIHllYXJzLFxuICB9O1xuICAkLmFqYXgoe1xuICAgIHVybDogYWpheF9vYmplY3QuYWpheF91cmwsXG4gICAgZGF0YVR5cGU6IFwianNvblwiLFxuICAgIGRhdGE6IGRhdGEsXG4gICAgdHlwZTogXCJQT1NUXCIsXG4gICAgc3VjY2VzczogZnVuY3Rpb24gKGRhdGEpIHtcbiAgICAgIC8vY29uc29sZS50YWJsZShkYXRhLnR5cGVzKTtcbiAgICAgIHZhciB0eXBlcyA9XG4gICAgICAgICc8c2VsZWN0IG5hbWU9XCJ0eXBlc1wiIGlkPVwidHlwZXNcIj48b3B0aW9uIHZhbHVlPVwiXCI+QWxsIFR5cGVzPC9vcHRpb24+JztcbiAgICAgIGZvciAobGV0IHR5cGUgaW4gZGF0YS50eXBlcykge1xuICAgICAgICB0eXBlcyArPSBgPG9wdGlvbiB2YWx1ZT1cIiR7dHlwZX1cIj4ke2RhdGEudHlwZXNbdHlwZV19PC9vcHRpb24+YDtcbiAgICAgIH1cbiAgICAgIHR5cGVzICs9IFwiPC9zZWxlY3Q+XCI7XG4gICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmZpbHRlci10eXBlc1wiKS5pbm5lckhUTUwgPSB0eXBlcztcbiAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuZmlsdGVyLXllYXJzXCIpLmlubmVySFRNTCA9IFwiXCI7XG4gICAgfSxcbiAgfSk7XG59KTtcblxuJChcIiN0eXBlc1wiKS5jaGFuZ2UoZnVuY3Rpb24gKCkge1xuICB2YXIgYnJhbmRzID0gJChcIiNicmFuZHNcIikudmFsKCk7XG4gIHZhciB0eXBlcyA9ICQoXCIjdHlwZXMgc2VsZWN0XCIpLnZhbCgpO1xuICB2YXIgeWVhcnMgPSAkKFwiI3llYXJzIHNlbGVjdFwiKS52YWwoKTtcbiAgLy9jb25zb2xlLnRhYmxlKHN1YmplY3RzLCB0eXBlcyk7XG5cbiAgdmFyIGRhdGEgPSB7XG4gICAgYWN0aW9uOiBcImZpbHRlcl9wYXJ0c190eXBlc1wiLFxuICAgIGJyYW5kczogYnJhbmRzLFxuICAgIHR5cGVzOiB0eXBlcyxcbiAgICB5ZWFycyxcbiAgICB5ZWFycyxcbiAgfTtcbiAgJC5hamF4KHtcbiAgICB1cmw6IGFqYXhfb2JqZWN0LmFqYXhfdXJsLFxuICAgIGRhdGE6IGRhdGEsXG4gICAgZGF0YVR5cGU6IFwianNvblwiLFxuICAgIHR5cGU6IFwiUE9TVFwiLFxuICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChkYXRhKSB7XG4gICAgICAvL2NvbnNvbGUudGFibGUoZGF0YS55ZWFycyk7XG4gICAgICB2YXIgeWVhcnMgPVxuICAgICAgICAnPHNlbGVjdCBuYW1lPVwieWVhcnNcIiBpZD1cInllYXJzXCI+PG9wdGlvbiB2YWx1ZT1cIlwiPkFsbCBZZWFyczwvb3B0aW9uPic7XG4gICAgICBmb3IgKGxldCB5ZWFyIGluIGRhdGEueWVhcnMpIHtcbiAgICAgICAgeWVhcnMgKz0gYDxvcHRpb24gdmFsdWU9XCIke3llYXJ9XCI+JHtkYXRhLnllYXJzW3llYXJdfTwvb3B0aW9uPmA7XG4gICAgICB9XG4gICAgICB5ZWFycyArPSBcIjwvc2VsZWN0PlwiO1xuICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5maWx0ZXIteWVhcnNcIikuaW5uZXJIVE1MID0geWVhcnM7XG4gICAgfSxcbiAgfSk7XG59KTtcblxuJChcIiN5ZWFyc1wiKS5jaGFuZ2UoZnVuY3Rpb24gKCkge1xuICB2YXIgYnJhbmRzID0gJChcIiNicmFuZHNcIikudmFsKCk7XG4gIHZhciB0eXBlcyA9ICQoXCIjdHlwZXMgc2VsZWN0XCIpLnZhbCgpO1xuICB2YXIgeWVhcnMgPSAkKFwiI3llYXJzIHNlbGVjdFwiKS52YWwoKTtcbiAgJCgnLnBhcnRzLWZpbmRlci1jb250ZW50JykuYWRkQ2xhc3MoJ2xvYWRpbmctYmFja2dyb3VuZCcpO1xuXG4gIHZhciBkYXRhID0ge1xuICAgIGFjdGlvbjogXCJmaWx0ZXJfcGFydHNfeWVhcnNcIixcbiAgICBicmFuZHM6IGJyYW5kcyxcbiAgICB0eXBlczogdHlwZXMsXG4gICAgeWVhcnMsXG4gICAgeWVhcnMsXG4gIH07XG4gICQuYWpheCh7XG4gICAgdXJsOiBhamF4X29iamVjdC5hamF4X3VybCxcbiAgICBkYXRhOiBkYXRhLFxuICAgIHR5cGU6IFwiUE9TVFwiLFxuICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChkYXRhKSB7XG4gICAgICBpZiAoZGF0YSkge1xuICAgICAgICB3aW5kb3cubG9jYXRpb24uaHJlZiA9IGRhdGE7XG4gICAgICB9XG4gICAgICBpZiAoZGF0YS5pbmRleE9mKFwiaHR0cHM6Ly9cIikgPj0gMCkge1xuICAgICAgICB3aW5kb3cubG9jYXRpb24uaHJlZiA9IGRhdGE7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhbGVydChkYXRhKTtcbiAgICAgIH1cbiAgICB9LFxuICB9KTtcbn0pO1xuXG4iLCJtb2R1bGUuZXhwb3J0cyA9IGpRdWVyeTsiXSwic291cmNlUm9vdCI6IiJ9