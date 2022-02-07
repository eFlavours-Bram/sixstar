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
    slidesToShow: 3,
    slidesToScroll: 1,
    asNavFor: '.slick-for',
    dots: false,
    arrows: false // focusOnSelect: true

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
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.side-menu .sidebar_menu').click(function () {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('.sidebar_menu .sidebar_submenu').toggleClass('active');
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS9rZXljb2RlLmpzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9qcXVlcnktdWkvdWkvc2FmZS1hY3RpdmUtZWxlbWVudC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3VuaXF1ZS1pZC5qcyIsIndlYnBhY2s6Ly8vLi9ub2RlX21vZHVsZXMvanF1ZXJ5LXVpL3VpL3ZlcnNpb24uanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXQuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL2pxdWVyeS11aS91aS93aWRnZXRzL3RhYnMuanMiLCJ3ZWJwYWNrOi8vLy4vbm9kZV9tb2R1bGVzL29iamVjdC1maXQtaW1hZ2VzL2Rpc3Qvb2ZpLmNvbW1vbi1qcy5qcyIsIndlYnBhY2s6Ly8vLi4vc3JjL2NvbW1vbi50cyIsIndlYnBhY2s6Ly8vLi4vc3JjL3Njcm9sbC1zdGVwLnRzIiwid2VicGFjazovLy8uLi9zcmMvc2Nyb2xsLnRzIiwid2VicGFjazovLy8uLi9zcmMvc2Nyb2xsSW50b1ZpZXcudHMiLCJ3ZWJwYWNrOi8vLy4uL3NyYy9zY3JvbGwucG9seWZpbGwudHMiLCJ3ZWJwYWNrOi8vLy4uL3NyYy9zY3JvbGxJbnRvVmlldy5wb2x5ZmlsbC50cyIsIndlYnBhY2s6Ly8vLi4vc3JjL3BvbHlmaWxsLnRzIiwid2VicGFjazovLy8uL25vZGVfbW9kdWxlcy9zbGljay1jYXJvdXNlbC9zbGljay9zbGljay5qcyIsIndlYnBhY2s6Ly8vLi9zcmMvanMvYXBwLmpzIiwid2VicGFjazovLy9leHRlcm5hbCBcImpRdWVyeVwiIl0sIm5hbWVzIjpbImZhY3RvcnkiLCJkZWZpbmUiLCIkIiwidWkiLCJrZXlDb2RlIiwiQkFDS1NQQUNFIiwiQ09NTUEiLCJERUxFVEUiLCJET1dOIiwiRU5EIiwiRU5URVIiLCJFU0NBUEUiLCJIT01FIiwiTEVGVCIsIlBBR0VfRE9XTiIsIlBBR0VfVVAiLCJQRVJJT0QiLCJSSUdIVCIsIlNQQUNFIiwiVEFCIiwiVVAiLCJzYWZlQWN0aXZlRWxlbWVudCIsImRvY3VtZW50IiwiYWN0aXZlRWxlbWVudCIsImVycm9yIiwiYm9keSIsIm5vZGVOYW1lIiwiZm4iLCJleHRlbmQiLCJ1bmlxdWVJZCIsInV1aWQiLCJlYWNoIiwiaWQiLCJyZW1vdmVVbmlxdWVJZCIsInRlc3QiLCJyZW1vdmVBdHRyIiwidmVyc2lvbiIsIndpZGdldFV1aWQiLCJ3aWRnZXRIYXNPd25Qcm9wZXJ0eSIsIkFycmF5IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJ3aWRnZXRTbGljZSIsInNsaWNlIiwiY2xlYW5EYXRhIiwib3JpZyIsImVsZW1zIiwiZXZlbnRzIiwiZWxlbSIsImkiLCJfZGF0YSIsInJlbW92ZSIsInRyaWdnZXJIYW5kbGVyIiwid2lkZ2V0IiwibmFtZSIsImJhc2UiLCJleGlzdGluZ0NvbnN0cnVjdG9yIiwiY29uc3RydWN0b3IiLCJiYXNlUHJvdG90eXBlIiwicHJveGllZFByb3RvdHlwZSIsIm5hbWVzcGFjZSIsInNwbGl0IiwiZnVsbE5hbWUiLCJXaWRnZXQiLCJpc0FycmF5IiwiYXBwbHkiLCJjb25jYXQiLCJleHByIiwicHNldWRvcyIsInRvTG93ZXJDYXNlIiwiZGF0YSIsIm9wdGlvbnMiLCJlbGVtZW50IiwiX2NyZWF0ZVdpZGdldCIsImFyZ3VtZW50cyIsImxlbmd0aCIsIl9wcm90byIsIl9jaGlsZENvbnN0cnVjdG9ycyIsInByb3AiLCJ2YWx1ZSIsIl9zdXBlciIsIl9zdXBlckFwcGx5IiwiYXJncyIsIl9fc3VwZXIiLCJfX3N1cGVyQXBwbHkiLCJyZXR1cm5WYWx1ZSIsIndpZGdldEV2ZW50UHJlZml4Iiwid2lkZ2V0TmFtZSIsIndpZGdldEZ1bGxOYW1lIiwiY2hpbGQiLCJjaGlsZFByb3RvdHlwZSIsInB1c2giLCJicmlkZ2UiLCJ0YXJnZXQiLCJpbnB1dCIsImNhbGwiLCJpbnB1dEluZGV4IiwiaW5wdXRMZW5ndGgiLCJrZXkiLCJ1bmRlZmluZWQiLCJpc1BsYWluT2JqZWN0Iiwib2JqZWN0IiwiaXNNZXRob2RDYWxsIiwibWV0aG9kVmFsdWUiLCJpbnN0YW5jZSIsImNoYXJBdCIsImpxdWVyeSIsInB1c2hTdGFjayIsImdldCIsIm9wdGlvbiIsIl9pbml0IiwiZGVmYXVsdEVsZW1lbnQiLCJjbGFzc2VzIiwiZGlzYWJsZWQiLCJjcmVhdGUiLCJldmVudE5hbWVzcGFjZSIsImJpbmRpbmdzIiwiaG92ZXJhYmxlIiwiZm9jdXNhYmxlIiwiY2xhc3Nlc0VsZW1lbnRMb29rdXAiLCJfb24iLCJldmVudCIsImRlc3Ryb3kiLCJzdHlsZSIsIm93bmVyRG9jdW1lbnQiLCJ3aW5kb3ciLCJkZWZhdWx0VmlldyIsInBhcmVudFdpbmRvdyIsIl9nZXRDcmVhdGVPcHRpb25zIiwiX2NyZWF0ZSIsIl9zZXRPcHRpb25EaXNhYmxlZCIsIl90cmlnZ2VyIiwiX2dldENyZWF0ZUV2ZW50RGF0YSIsIm5vb3AiLCJ0aGF0IiwiX2Rlc3Ryb3kiLCJfcmVtb3ZlQ2xhc3MiLCJvZmYiLCJyZW1vdmVEYXRhIiwicGFydHMiLCJjdXJPcHRpb24iLCJzaGlmdCIsInBvcCIsIl9zZXRPcHRpb25zIiwiX3NldE9wdGlvbiIsIl9zZXRPcHRpb25DbGFzc2VzIiwiY2xhc3NLZXkiLCJlbGVtZW50cyIsImN1cnJlbnRFbGVtZW50cyIsImFkZENsYXNzIiwiX2NsYXNzZXMiLCJrZXlzIiwiYWRkIiwiX3RvZ2dsZUNsYXNzIiwiZW5hYmxlIiwiZGlzYWJsZSIsImZ1bGwiLCJiaW5kUmVtb3ZlRXZlbnQiLCJfIiwiaXNUcmFja2VkIiwibWFwIiwic29tZSIsImlzIiwicHJvY2Vzc0NsYXNzU3RyaW5nIiwiY2hlY2tPcHRpb24iLCJjdXJyZW50IiwidW5pcXVlU29ydCIsIm5vdCIsIm1hdGNoIiwiZXh0cmEiLCJqb2luIiwiX3VudHJhY2tDbGFzc2VzRWxlbWVudCIsImluQXJyYXkiLCJfb2ZmIiwiX2FkZENsYXNzIiwidG9nZ2xlQ2xhc3MiLCJzdXBwcmVzc0Rpc2FibGVkQ2hlY2siLCJoYW5kbGVycyIsImRlbGVnYXRlRWxlbWVudCIsImhhbmRsZXIiLCJoYW5kbGVyUHJveHkiLCJoYXNDbGFzcyIsImd1aWQiLCJldmVudE5hbWUiLCJzZWxlY3RvciIsIm9uIiwiX2RlbGF5IiwiZGVsYXkiLCJzZXRUaW1lb3V0IiwiX2hvdmVyYWJsZSIsIm1vdXNlZW50ZXIiLCJjdXJyZW50VGFyZ2V0IiwibW91c2VsZWF2ZSIsIl9mb2N1c2FibGUiLCJmb2N1c2luIiwiZm9jdXNvdXQiLCJ0eXBlIiwiY2FsbGJhY2siLCJFdmVudCIsIm9yaWdpbmFsRXZlbnQiLCJ0cmlnZ2VyIiwiaXNEZWZhdWx0UHJldmVudGVkIiwic2hvdyIsImhpZGUiLCJtZXRob2QiLCJkZWZhdWx0RWZmZWN0IiwiZWZmZWN0IiwiaGFzT3B0aW9ucyIsImVmZmVjdE5hbWUiLCJkdXJhdGlvbiIsImlzRW1wdHlPYmplY3QiLCJjb21wbGV0ZSIsImVmZmVjdHMiLCJlYXNpbmciLCJxdWV1ZSIsIm5leHQiLCJhY3RpdmUiLCJjb2xsYXBzaWJsZSIsImhlaWdodFN0eWxlIiwiYWN0aXZhdGUiLCJiZWZvcmVBY3RpdmF0ZSIsImJlZm9yZUxvYWQiLCJsb2FkIiwiX2lzTG9jYWwiLCJyaGFzaCIsImFuY2hvciIsImFuY2hvclVybCIsImxvY2F0aW9uVXJsIiwiaHJlZiIsInJlcGxhY2UiLCJsb2NhdGlvbiIsImRlY29kZVVSSUNvbXBvbmVudCIsImhhc2giLCJydW5uaW5nIiwiX3Byb2Nlc3NUYWJzIiwiX2luaXRpYWxBY3RpdmUiLCJ0YWJzIiwiZmlsdGVyIiwibGkiLCJpbmRleCIsInNvcnQiLCJhbmNob3JzIiwiX2ZpbmRBY3RpdmUiLCJfcmVmcmVzaCIsImxvY2F0aW9uSGFzaCIsInN1YnN0cmluZyIsInRhYiIsImF0dHIiLCJlcSIsInBhbmVsIiwiX2dldFBhbmVsRm9yVGFiIiwiX3RhYktleWRvd24iLCJmb2N1c2VkVGFiIiwiY2xvc2VzdCIsInNlbGVjdGVkSW5kZXgiLCJnb2luZ0ZvcndhcmQiLCJfaGFuZGxlUGFnZU5hdiIsInByZXZlbnREZWZhdWx0IiwiY2xlYXJUaW1lb3V0IiwiYWN0aXZhdGluZyIsIl9hY3RpdmF0ZSIsIl9mb2N1c05leHRUYWIiLCJjdHJsS2V5IiwibWV0YUtleSIsIl9wYW5lbEtleWRvd24iLCJhbHRLZXkiLCJfZmluZE5leHRUYWIiLCJsYXN0VGFiSW5kZXgiLCJjb25zdHJhaW4iLCJfc2V0dXBFdmVudHMiLCJfc2V0dXBIZWlnaHRTdHlsZSIsIl9zYW5pdGl6ZVNlbGVjdG9yIiwicmVmcmVzaCIsImxpcyIsInRhYmxpc3QiLCJjaGlsZHJlbiIsImNvbnRhaW5zIiwiTWF0aCIsIm1heCIsInRhYkluZGV4IiwicGFuZWxzIiwicHJldlRhYnMiLCJwcmV2QW5jaG9ycyIsInByZXZQYW5lbHMiLCJfZ2V0TGlzdCIsImJsdXIiLCJmaW5kIiwicm9sZSIsInBhbmVsSWQiLCJhbmNob3JJZCIsIm9yaWdpbmFsQXJpYUNvbnRyb2xzIiwiX2NyZWF0ZVBhbmVsIiwiaW5zZXJ0QWZ0ZXIiLCJjdXJyZW50SXRlbSIsImNsaWNrIiwia2V5ZG93biIsIm1heEhlaWdodCIsInBhcmVudCIsImhlaWdodCIsIm91dGVySGVpZ2h0Iiwic2libGluZ3MiLCJwb3NpdGlvbiIsImNzcyIsImlubmVySGVpZ2h0IiwiX2V2ZW50SGFuZGxlciIsImNsaWNrZWRJc0FjdGl2ZSIsImNvbGxhcHNpbmciLCJ0b1Nob3ciLCJ0b0hpZGUiLCJldmVudERhdGEiLCJvbGRUYWIiLCJvbGRQYW5lbCIsIm5ld1RhYiIsIm5ld1BhbmVsIiwieGhyIiwiYWJvcnQiLCJfdG9nZ2xlIiwiX3Nob3ciLCJfaGlkZSIsIl9nZXRJbmRleCIsImVzY2FwZVNlbGVjdG9yIiwicHJldiIsIm51bSIsIm1lcmdlIiwianFYSFIiLCJzdGF0dXMiLCJzdG9wIiwiYWpheCIsIl9hamF4U2V0dGluZ3MiLCJzdGF0dXNUZXh0IiwiZG9uZSIsInJlc3BvbnNlIiwiaHRtbCIsImZhaWwiLCJ1cmwiLCJiZWZvcmVTZW5kIiwic2V0dGluZ3MiLCJhamF4U2V0dGluZ3MiLCJ1aUJhY2tDb21wYXQiLCJPRkkiLCJwcm9wUmVnZXgiLCJ0ZXN0SW1nIiwiSW1hZ2UiLCJzdXBwb3J0c09iamVjdEZpdCIsInN1cHBvcnRzT2JqZWN0UG9zaXRpb24iLCJzdXBwb3J0c09GSSIsInN1cHBvcnRzQ3VycmVudFNyYyIsImN1cnJlbnRTcmMiLCJuYXRpdmVHZXRBdHRyaWJ1dGUiLCJnZXRBdHRyaWJ1dGUiLCJuYXRpdmVTZXRBdHRyaWJ1dGUiLCJzZXRBdHRyaWJ1dGUiLCJhdXRvTW9kZUVuYWJsZWQiLCJjcmVhdGVQbGFjZWhvbGRlciIsInciLCJoIiwicG9seWZpbGxDdXJyZW50U3JjIiwiZWwiLCJzcmNzZXQiLCJwaWN0dXJlZmlsbCIsInBmIiwibnMiLCJldmFsZWQiLCJmaWxsSW1nIiwicmVzZWxlY3QiLCJjdXJTcmMiLCJzdXBwb3J0ZWQiLCJzcmMiLCJnZXRTdHlsZSIsImdldENvbXB1dGVkU3R5bGUiLCJmb250RmFtaWx5IiwicGFyc2VkIiwicHJvcHMiLCJleGVjIiwic2V0UGxhY2Vob2xkZXIiLCJpbWciLCJ3aWR0aCIsInBsYWNlaG9sZGVyIiwib25JbWFnZVJlYWR5IiwibmF0dXJhbFdpZHRoIiwiZml4T25lIiwib2ZpIiwic2tpcFRlc3QiLCJuYXR1cmFsSGVpZ2h0Iiwia2VlcFNyY1VzYWJsZSIsImVyciIsImNvbnNvbGUiLCJ3YXJuIiwiYmFja2dyb3VuZEltYWdlIiwiYmFja2dyb3VuZFBvc2l0aW9uIiwiYmFja2dyb3VuZFJlcGVhdCIsImJhY2tncm91bmRPcmlnaW4iLCJiYWNrZ3JvdW5kU2l6ZSIsImRlc2NyaXB0b3JzIiwic2V0IiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJzcyIsImhpamFja0F0dHJpYnV0ZXMiLCJnZXRPZmlJbWFnZU1heWJlIiwiSFRNTEltYWdlRWxlbWVudCIsIlN0cmluZyIsImZpeCIsImltZ3MiLCJvcHRzIiwic3RhcnRBdXRvTW9kZSIsImdldEVsZW1lbnRzQnlUYWdOYW1lIiwicXVlcnlTZWxlY3RvckFsbCIsImFkZEV2ZW50TGlzdGVuZXIiLCJlIiwidGFnTmFtZSIsIndhdGNoTVEiLCJiaW5kIiwibW9kdWxlIiwiZXhwb3J0cyIsImNoZWNrQmVoYXZpb3IiLCJiZWhhdmlvciIsImVsZW1lbnRTY3JvbGxYWSIsIngiLCJ5IiwidGhpcyIsInNjcm9sbExlZnQiLCJzY3JvbGxUb3AiLCJmYWlsZWRFeGVjdXRlIiwicmVhc29uIiwiZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUiLCJiYWNrdXBNZXRob2QiLCJwcm90byIsImZhbGxiYWNrIiwiYmFja3VwIiwiX19pc1BvbHlmaWxsIiwiaXNPYmplY3QiLCJpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkIiwiZG9jdW1lbnRFbGVtZW50IiwibWFya1BvbHlmaWxsIiwibW9kaWZ5UHJvdG90eXBlcyIsImZ1bmMiLCJIVE1MRWxlbWVudCIsIlNWR0VsZW1lbnQiLCJFbGVtZW50IiwiZm9yRWFjaCIsInNjcm9sbGluZ0VsZW1lbnQiLCJlYXNlIiwiayIsImNvcyIsIlBJIiwibm93IiwicGVyZm9ybWFuY2UiLCJEYXRlIiwic3RlcCIsImNvbnRleHQiLCJlbGFwc2VkIiwidGltZVN0YW1wIiwidGFyZ2V0WCIsInRhcmdldFkiLCJ0aW1pbmdGdW5jIiwiY3VycmVudFgiLCJzdGFydFgiLCJjdXJyZW50WSIsInN0YXJ0WSIsInJhZklkIiwicmVxdWVzdEFuaW1hdGlvbkZyYW1lIiwibm9uRmluaXRlIiwiaXNGaW5pdGUiLCJOdW1iZXIiLCJjcmVhdGVTY3JvbGwiLCJzY3JvbGxOYW1lIiwic2Nyb2xsT3B0aW9ucyIsImNvbmZpZyIsIm9iaiIsInNjcm9sbFR5cGUiLCJUeXBlRXJyb3IiLCJsZWZ0IiwidG9wIiwibm9kZSIsImlzQ29ubmVjdGVkIiwiY29tcGFyZURvY3VtZW50UG9zaXRpb24iLCJnZXRQcm90b3R5cGVPZiIsInJlbW92ZUV2ZW50TGlzdGVuZXIiLCJjYW5jZWxTY3JvbGwiLCJjYW5jZWxBbmltYXRpb25GcmFtZSIsInBhc3NpdmUiLCJvbmNlIiwic2Nyb2xsV2l0aE9wdGlvbnMiLCJzY3JvbGwiLCJzY3JvbGxUbyIsInNjcm9sbEJ5IiwiZWxlbWVudFNjcm9sbCIsImVsZW1lbnRTY3JvbGxUbyIsImVsZW1lbnRTY3JvbGxCeSIsIndpbmRvd1Njcm9sbCIsIndpbmRvd1Njcm9sbFRvIiwid2luZG93U2Nyb2xsQnkiLCJub3JtYWxpemVXcml0aW5nTW9kZSIsIndyaXRpbmdNb2RlIiwiY2FsY1BoeXNpY2FsQXhpcyIsImlzTFRSIiwiaFBvcyIsInZQb3MiLCJsYXlvdXQiLCJfYSIsImlzWFJldmVyc2VkIiwiY29tcHV0ZWRTdHlsZSIsImRpcmVjdGlvbiIsIm1hcE5lYXJlc3QiLCJhbGlnbiIsInNjcm9sbGluZ0VkZ2VTdGFydCIsInNjcm9sbGluZ0VkZ2VFbmQiLCJzY3JvbGxpbmdTaXplIiwiZWxlbWVudEVkZ2VTdGFydCIsImVsZW1lbnRFZGdlRW5kIiwiZWxlbWVudFNpemUiLCJjYW5PdmVyZmxvdyIsIm92ZXJmbG93IiwiaXNTY3JvbGxhYmxlIiwiY2xpZW50SGVpZ2h0Iiwic2Nyb2xsSGVpZ2h0IiwiY2xpZW50V2lkdGgiLCJzY3JvbGxXaWR0aCIsIm92ZXJmbG93WSIsIm92ZXJmbG93WCIsInBhcmVudEVsZW1lbnQiLCJwTm9kZSIsInBhcmVudE5vZGUiLCJwRWxlbWVudCIsIm5vZGVUeXBlIiwiaG9zdCIsImZyYW1lRWxlbWVudCIsImdldEZyYW1lRWxlbWVudCIsImNsYW1wIiwibWluIiwiY2FsY0FsaWduRWRnZSIsInN0YXJ0IiwiZW5kIiwiZ2V0RnJhbWVWaWV3cG9ydCIsImZyYW1lIiwiZnJhbWVSZWN0IiwidmlzdWFsVmlld3BvcnQiLCJfZCIsImNsaWVudExlZnQiLCJjbGllbnRUb3AiLCJjb21wdXRlU2Nyb2xsSW50b1ZpZXciLCJhY3Rpb25zIiwib3duZXJXaW5kb3ciLCJibG9jayIsImlubGluZSIsInRvUGh5c2ljYWxBbGlnbm1lbnQiLCJnZXRQcm9wZXJ0eVZhbHVlIiwiYWxpZ25IIiwiYWxpZ25WIiwiX2IiLCJlbGVtZW50UmVjdCIsInJpZ2h0IiwiYm90dG9tIiwic2Nyb2xsUHJvcGVydHkiLCJwcm9wZXJ0eSIsInNjcm9sbE1hcmdpblZhbHVlIiwiZWRnZSIsInBhcnNlSW50IiwiZ2V0RWxlbWVudFNjcm9sbFNuYXBBcmVhIiwiZ2V0Qm91bmRpbmdDbGllbnRSZWN0IiwiZFgiLCJkWSIsImZyYW1lU3R5bGUiLCJmcmFtZVRvcCIsImZyYW1lUmlnaHQiLCJmcmFtZUJvdHRvbSIsImZyYW1lTGVmdCIsImVBbGlnbkgiLCJlQWxpZ25WIiwiZGlmZlgiLCJkaWZmWSIsIm1vdmVYIiwibW92ZVkiLCJzY3JvbGxJbnRvVmlldyIsInNjcm9sbEludG9WaWV3T3B0aW9ucyIsInNjcm9sbFRvT3B0aW9ucyIsImVsZW1lbnRTY3JvbGxJbnRvVmlldyIsImNyZWF0ZVBvbHlmaWxsIiwicGF0Y2giLCJzY3JvbGxNZXRob2QiLCJlbGVtZW50U2Nyb2xsUG9seWZpbGwiLCJlbGVtZW50U2Nyb2xsVG9Qb2x5ZmlsbCIsImVsZW1lbnRTY3JvbGxCeVBvbHlmaWxsIiwibW9kaWZ5V2luZG93Iiwid2luZG93U2Nyb2xsUG9seWZpbGwiLCJ3aW5kb3dTY3JvbGxUb1BvbHlmaWxsIiwid2luZG93U2Nyb2xsQnlQb2x5ZmlsbCIsImVsZW1lbnRTY3JvbGxJbnRvVmlld0Jvb2xlYW4iLCJhbGlnblRvVG9wIiwiZWxlbWVudFNjcm9sbEludG9WaWV3UG9seWZpbGwiLCJvcmlnaW5hbEZ1bmMiLCJTbGljayIsImluc3RhbmNlVWlkIiwiZGF0YVNldHRpbmdzIiwiZGVmYXVsdHMiLCJhY2Nlc3NpYmlsaXR5IiwiYWRhcHRpdmVIZWlnaHQiLCJhcHBlbmRBcnJvd3MiLCJhcHBlbmREb3RzIiwiYXJyb3dzIiwiYXNOYXZGb3IiLCJwcmV2QXJyb3ciLCJuZXh0QXJyb3ciLCJhdXRvcGxheSIsImF1dG9wbGF5U3BlZWQiLCJjZW50ZXJNb2RlIiwiY2VudGVyUGFkZGluZyIsImNzc0Vhc2UiLCJjdXN0b21QYWdpbmciLCJzbGlkZXIiLCJ0ZXh0IiwiZG90cyIsImRvdHNDbGFzcyIsImRyYWdnYWJsZSIsImVkZ2VGcmljdGlvbiIsImZhZGUiLCJmb2N1c09uU2VsZWN0IiwiZm9jdXNPbkNoYW5nZSIsImluZmluaXRlIiwiaW5pdGlhbFNsaWRlIiwibGF6eUxvYWQiLCJtb2JpbGVGaXJzdCIsInBhdXNlT25Ib3ZlciIsInBhdXNlT25Gb2N1cyIsInBhdXNlT25Eb3RzSG92ZXIiLCJyZXNwb25kVG8iLCJyZXNwb25zaXZlIiwicm93cyIsInJ0bCIsInNsaWRlIiwic2xpZGVzUGVyUm93Iiwic2xpZGVzVG9TaG93Iiwic2xpZGVzVG9TY3JvbGwiLCJzcGVlZCIsInN3aXBlIiwic3dpcGVUb1NsaWRlIiwidG91Y2hNb3ZlIiwidG91Y2hUaHJlc2hvbGQiLCJ1c2VDU1MiLCJ1c2VUcmFuc2Zvcm0iLCJ2YXJpYWJsZVdpZHRoIiwidmVydGljYWwiLCJ2ZXJ0aWNhbFN3aXBpbmciLCJ3YWl0Rm9yQW5pbWF0ZSIsInpJbmRleCIsImluaXRpYWxzIiwiYW5pbWF0aW5nIiwiZHJhZ2dpbmciLCJhdXRvUGxheVRpbWVyIiwiY3VycmVudERpcmVjdGlvbiIsImN1cnJlbnRMZWZ0IiwiY3VycmVudFNsaWRlIiwiJGRvdHMiLCJsaXN0V2lkdGgiLCJsaXN0SGVpZ2h0IiwibG9hZEluZGV4IiwiJG5leHRBcnJvdyIsIiRwcmV2QXJyb3ciLCJzY3JvbGxpbmciLCJzbGlkZUNvdW50Iiwic2xpZGVXaWR0aCIsIiRzbGlkZVRyYWNrIiwiJHNsaWRlcyIsInNsaWRpbmciLCJzbGlkZU9mZnNldCIsInN3aXBlTGVmdCIsInN3aXBpbmciLCIkbGlzdCIsInRvdWNoT2JqZWN0IiwidHJhbnNmb3Jtc0VuYWJsZWQiLCJ1bnNsaWNrZWQiLCJhY3RpdmVCcmVha3BvaW50IiwiYW5pbVR5cGUiLCJhbmltUHJvcCIsImJyZWFrcG9pbnRzIiwiYnJlYWtwb2ludFNldHRpbmdzIiwiY3NzVHJhbnNpdGlvbnMiLCJmb2N1c3NlZCIsImludGVycnVwdGVkIiwiaGlkZGVuIiwicGF1c2VkIiwicG9zaXRpb25Qcm9wIiwicm93Q291bnQiLCJzaG91bGRDbGljayIsIiRzbGlkZXIiLCIkc2xpZGVzQ2FjaGUiLCJ0cmFuc2Zvcm1UeXBlIiwidHJhbnNpdGlvblR5cGUiLCJ2aXNpYmlsaXR5Q2hhbmdlIiwid2luZG93V2lkdGgiLCJ3aW5kb3dUaW1lciIsIm9yaWdpbmFsU2V0dGluZ3MiLCJtb3pIaWRkZW4iLCJ3ZWJraXRIaWRkZW4iLCJhdXRvUGxheSIsInByb3h5IiwiYXV0b1BsYXlDbGVhciIsImF1dG9QbGF5SXRlcmF0b3IiLCJjaGFuZ2VTbGlkZSIsImNsaWNrSGFuZGxlciIsInNlbGVjdEhhbmRsZXIiLCJzZXRQb3NpdGlvbiIsInN3aXBlSGFuZGxlciIsImRyYWdIYW5kbGVyIiwia2V5SGFuZGxlciIsImh0bWxFeHByIiwicmVnaXN0ZXJCcmVha3BvaW50cyIsImluaXQiLCJhY3RpdmF0ZUFEQSIsImFkZFNsaWRlIiwic2xpY2tBZGQiLCJtYXJrdXAiLCJhZGRCZWZvcmUiLCJ1bmxvYWQiLCJhcHBlbmRUbyIsImluc2VydEJlZm9yZSIsInByZXBlbmRUbyIsImRldGFjaCIsImFwcGVuZCIsInJlaW5pdCIsImFuaW1hdGVIZWlnaHQiLCJ0YXJnZXRIZWlnaHQiLCJhbmltYXRlIiwiYW5pbWF0ZVNsaWRlIiwidGFyZ2V0TGVmdCIsImFuaW1Qcm9wcyIsImFuaW1TdGFydCIsImNlaWwiLCJhcHBseVRyYW5zaXRpb24iLCJkaXNhYmxlVHJhbnNpdGlvbiIsImdldE5hdlRhcmdldCIsInNsaWNrIiwic2xpZGVIYW5kbGVyIiwidHJhbnNpdGlvbiIsInNldEludGVydmFsIiwiY2xlYXJJbnRlcnZhbCIsInNsaWRlVG8iLCJidWlsZEFycm93cyIsInJlbW92ZUNsYXNzIiwiYnVpbGREb3RzIiwiZG90IiwiZ2V0RG90Q291bnQiLCJmaXJzdCIsImJ1aWxkT3V0Iiwid3JhcEFsbCIsIndyYXAiLCJzZXR1cEluZmluaXRlIiwidXBkYXRlRG90cyIsInNldFNsaWRlQ2xhc3NlcyIsImJ1aWxkUm93cyIsImEiLCJiIiwiYyIsIm5ld1NsaWRlcyIsIm51bU9mU2xpZGVzIiwib3JpZ2luYWxTbGlkZXMiLCJzbGlkZXNQZXJTZWN0aW9uIiwiY3JlYXRlRG9jdW1lbnRGcmFnbWVudCIsImNyZWF0ZUVsZW1lbnQiLCJyb3ciLCJhcHBlbmRDaGlsZCIsImVtcHR5IiwiY2hlY2tSZXNwb25zaXZlIiwiaW5pdGlhbCIsImZvcmNlVXBkYXRlIiwiYnJlYWtwb2ludCIsInRhcmdldEJyZWFrcG9pbnQiLCJyZXNwb25kVG9XaWR0aCIsInRyaWdnZXJCcmVha3BvaW50Iiwic2xpZGVyV2lkdGgiLCJpbm5lcldpZHRoIiwidW5zbGljayIsImRvbnRBbmltYXRlIiwiJHRhcmdldCIsImluZGV4T2Zmc2V0IiwidW5ldmVuT2Zmc2V0IiwibWVzc2FnZSIsImNoZWNrTmF2aWdhYmxlIiwibmF2aWdhYmxlcyIsInByZXZOYXZpZ2FibGUiLCJnZXROYXZpZ2FibGVJbmRleGVzIiwibiIsImNsZWFuVXBFdmVudHMiLCJpbnRlcnJ1cHQiLCJ2aXNpYmlsaXR5IiwiY2xlYW5VcFNsaWRlRXZlbnRzIiwib3JpZW50YXRpb25DaGFuZ2UiLCJyZXNpemUiLCJjbGVhblVwUm93cyIsInN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbiIsInN0b3BQcm9wYWdhdGlvbiIsImZhZGVTbGlkZSIsInNsaWRlSW5kZXgiLCJvcGFjaXR5IiwiZmFkZVNsaWRlT3V0IiwiZmlsdGVyU2xpZGVzIiwic2xpY2tGaWx0ZXIiLCJmb2N1c0hhbmRsZXIiLCIkc2YiLCJnZXRDdXJyZW50Iiwic2xpY2tDdXJyZW50U2xpZGUiLCJicmVha1BvaW50IiwiY291bnRlciIsInBhZ2VyUXR5IiwiZ2V0TGVmdCIsInZlcnRpY2FsSGVpZ2h0IiwidmVydGljYWxPZmZzZXQiLCJ0YXJnZXRTbGlkZSIsImNvZWYiLCJmbG9vciIsIm9mZnNldExlZnQiLCJvdXRlcldpZHRoIiwiZ2V0T3B0aW9uIiwic2xpY2tHZXRPcHRpb24iLCJpbmRleGVzIiwiZ2V0U2xpY2siLCJnZXRTbGlkZUNvdW50Iiwic2xpZGVzVHJhdmVyc2VkIiwic3dpcGVkU2xpZGUiLCJjZW50ZXJPZmZzZXQiLCJhYnMiLCJnb1RvIiwic2xpY2tHb1RvIiwiY3JlYXRpb24iLCJzZXRQcm9wcyIsInN0YXJ0TG9hZCIsImxvYWRTbGlkZXIiLCJpbml0aWFsaXplRXZlbnRzIiwidXBkYXRlQXJyb3dzIiwiaW5pdEFEQSIsIm51bURvdEdyb3VwcyIsInRhYkNvbnRyb2xJbmRleGVzIiwidmFsIiwic2xpZGVDb250cm9sSW5kZXgiLCJpbmRleE9mIiwiYXJpYUJ1dHRvbkNvbnRyb2wiLCJtYXBwZWRTbGlkZUluZGV4IiwiaW5pdEFycm93RXZlbnRzIiwiaW5pdERvdEV2ZW50cyIsImluaXRTbGlkZUV2ZW50cyIsImFjdGlvbiIsImluaXRVSSIsImxvYWRSYW5nZSIsImNsb25lUmFuZ2UiLCJyYW5nZVN0YXJ0IiwicmFuZ2VFbmQiLCJsb2FkSW1hZ2VzIiwiaW1hZ2VzU2NvcGUiLCJpbWFnZSIsImltYWdlU291cmNlIiwiaW1hZ2VTcmNTZXQiLCJpbWFnZVNpemVzIiwiaW1hZ2VUb0xvYWQiLCJvbmxvYWQiLCJvbmVycm9yIiwicHJldlNsaWRlIiwibmV4dFNsaWRlIiwicHJvZ3Jlc3NpdmVMYXp5TG9hZCIsInNsaWNrTmV4dCIsInBhdXNlIiwic2xpY2tQYXVzZSIsInBsYXkiLCJzbGlja1BsYXkiLCJwb3N0U2xpZGUiLCIkY3VycmVudFNsaWRlIiwiZm9jdXMiLCJzbGlja1ByZXYiLCJ0cnlDb3VudCIsIiRpbWdzVG9Mb2FkIiwiaW5pdGlhbGl6aW5nIiwibGFzdFZpc2libGVJbmRleCIsImN1cnJlbnRCcmVha3BvaW50IiwibCIsInJlc3BvbnNpdmVTZXR0aW5ncyIsInNwbGljZSIsIndpbmRvd0RlbGF5IiwicmVtb3ZlU2xpZGUiLCJzbGlja1JlbW92ZSIsInJlbW92ZUJlZm9yZSIsInJlbW92ZUFsbCIsInNldENTUyIsInBvc2l0aW9uUHJvcHMiLCJzZXREaW1lbnNpb25zIiwicGFkZGluZyIsIm9mZnNldCIsInNldEZhZGUiLCJzZXRIZWlnaHQiLCJzZXRPcHRpb24iLCJzbGlja1NldE9wdGlvbiIsIml0ZW0iLCJvcHQiLCJib2R5U3R5bGUiLCJXZWJraXRUcmFuc2l0aW9uIiwiTW96VHJhbnNpdGlvbiIsIm1zVHJhbnNpdGlvbiIsIk9UcmFuc2Zvcm0iLCJwZXJzcGVjdGl2ZVByb3BlcnR5Iiwid2Via2l0UGVyc3BlY3RpdmUiLCJNb3pUcmFuc2Zvcm0iLCJNb3pQZXJzcGVjdGl2ZSIsIndlYmtpdFRyYW5zZm9ybSIsIm1zVHJhbnNmb3JtIiwidHJhbnNmb3JtIiwiYWxsU2xpZGVzIiwicmVtYWluZGVyIiwiZXZlbkNvZWYiLCJpbmZpbml0ZUNvdW50IiwiY2xvbmUiLCJ0b2dnbGUiLCJ0YXJnZXRFbGVtZW50IiwicGFyZW50cyIsInN5bmMiLCJhbmltU2xpZGUiLCJvbGRTbGlkZSIsInNsaWRlTGVmdCIsIm5hdlRhcmdldCIsInN3aXBlRGlyZWN0aW9uIiwieERpc3QiLCJ5RGlzdCIsInIiLCJzd2lwZUFuZ2xlIiwiY3VyWCIsImN1clkiLCJhdGFuMiIsInJvdW5kIiwic3dpcGVFbmQiLCJzd2lwZUxlbmd0aCIsImVkZ2VIaXQiLCJtaW5Td2lwZSIsImZpbmdlckNvdW50IiwidG91Y2hlcyIsInN3aXBlU3RhcnQiLCJzd2lwZU1vdmUiLCJlZGdlV2FzSGl0IiwiY3VyTGVmdCIsInBvc2l0aW9uT2Zmc2V0IiwidmVydGljYWxTd2lwZUxlbmd0aCIsInBhZ2VYIiwiY2xpZW50WCIsInBhZ2VZIiwiY2xpZW50WSIsInNxcnQiLCJwb3ciLCJ1bmZpbHRlclNsaWRlcyIsInNsaWNrVW5maWx0ZXIiLCJmcm9tQnJlYWtwb2ludCIsInJldCIsInJlYWR5Iiwib2JqZWN0Rml0SW1hZ2VzIiwiQ29va2llcyIsInF1ZXJ5U2VsZWN0b3IiXSwibWFwcGluZ3MiOiI7UUFBQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNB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N0IsK0NBQUMsQ0FBQywwQkFBRCxDQUFELENBQThCb1MsS0FBOUIsQ0FBb0MsWUFBWTtBQUM5Q3BTLGlEQUFDLENBQUMsZ0NBQUQsQ0FBRCxDQUFvQzZLLFdBQXBDLENBQWdELFFBQWhEO0FBQ0QsR0FGRDtBQUdELENBSkQsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUN6RUEsd0IiLCJmaWxlIjoiYXBwLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IDApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgS2V5Y29kZSAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogS2V5Y29kZVxuLy8+Pmdyb3VwOiBDb3JlXG4vLz4+ZGVzY3JpcHRpb246IFByb3ZpZGUga2V5Y29kZXMgYXMga2V5bmFtZXNcbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS9qUXVlcnkudWkua2V5Q29kZS9cblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG5yZXR1cm4gJC51aS5rZXlDb2RlID0ge1xuXHRCQUNLU1BBQ0U6IDgsXG5cdENPTU1BOiAxODgsXG5cdERFTEVURTogNDYsXG5cdERPV046IDQwLFxuXHRFTkQ6IDM1LFxuXHRFTlRFUjogMTMsXG5cdEVTQ0FQRTogMjcsXG5cdEhPTUU6IDM2LFxuXHRMRUZUOiAzNyxcblx0UEFHRV9ET1dOOiAzNCxcblx0UEFHRV9VUDogMzMsXG5cdFBFUklPRDogMTkwLFxuXHRSSUdIVDogMzksXG5cdFNQQUNFOiAzMixcblx0VEFCOiA5LFxuXHRVUDogMzhcbn07XG5cbn0gKTtcbiIsIiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxucmV0dXJuICQudWkuc2FmZUFjdGl2ZUVsZW1lbnQgPSBmdW5jdGlvbiggZG9jdW1lbnQgKSB7XG5cdHZhciBhY3RpdmVFbGVtZW50O1xuXG5cdC8vIFN1cHBvcnQ6IElFIDkgb25seVxuXHQvLyBJRTkgdGhyb3dzIGFuIFwiVW5zcGVjaWZpZWQgZXJyb3JcIiBhY2Nlc3NpbmcgZG9jdW1lbnQuYWN0aXZlRWxlbWVudCBmcm9tIGFuIDxpZnJhbWU+XG5cdHRyeSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ7XG5cdH0gY2F0Y2ggKCBlcnJvciApIHtcblx0XHRhY3RpdmVFbGVtZW50ID0gZG9jdW1lbnQuYm9keTtcblx0fVxuXG5cdC8vIFN1cHBvcnQ6IElFIDkgLSAxMSBvbmx5XG5cdC8vIElFIG1heSByZXR1cm4gbnVsbCBpbnN0ZWFkIG9mIGFuIGVsZW1lbnRcblx0Ly8gSW50ZXJlc3RpbmdseSwgdGhpcyBvbmx5IHNlZW1zIHRvIG9jY3VyIHdoZW4gTk9UIGluIGFuIGlmcmFtZVxuXHRpZiAoICFhY3RpdmVFbGVtZW50ICkge1xuXHRcdGFjdGl2ZUVsZW1lbnQgPSBkb2N1bWVudC5ib2R5O1xuXHR9XG5cblx0Ly8gU3VwcG9ydDogSUUgMTEgb25seVxuXHQvLyBJRTExIHJldHVybnMgYSBzZWVtaW5nbHkgZW1wdHkgb2JqZWN0IGluIHNvbWUgY2FzZXMgd2hlbiBhY2Nlc3Npbmdcblx0Ly8gZG9jdW1lbnQuYWN0aXZlRWxlbWVudCBmcm9tIGFuIDxpZnJhbWU+XG5cdGlmICggIWFjdGl2ZUVsZW1lbnQubm9kZU5hbWUgKSB7XG5cdFx0YWN0aXZlRWxlbWVudCA9IGRvY3VtZW50LmJvZHk7XG5cdH1cblxuXHRyZXR1cm4gYWN0aXZlRWxlbWVudDtcbn07XG5cbn0gKTtcbiIsIi8qIVxuICogalF1ZXJ5IFVJIFVuaXF1ZSBJRCAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogdW5pcXVlSWRcbi8vPj5ncm91cDogQ29yZVxuLy8+PmRlc2NyaXB0aW9uOiBGdW5jdGlvbnMgdG8gZ2VuZXJhdGUgYW5kIHJlbW92ZSB1bmlxdWVJZCdzXG4vLz4+ZG9jczogaHR0cDovL2FwaS5qcXVlcnl1aS5jb20vdW5pcXVlSWQvXG5cbiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIsIFwiLi92ZXJzaW9uXCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxucmV0dXJuICQuZm4uZXh0ZW5kKCB7XG5cdHVuaXF1ZUlkOiAoIGZ1bmN0aW9uKCkge1xuXHRcdHZhciB1dWlkID0gMDtcblxuXHRcdHJldHVybiBmdW5jdGlvbigpIHtcblx0XHRcdHJldHVybiB0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRpZiAoICF0aGlzLmlkICkge1xuXHRcdFx0XHRcdHRoaXMuaWQgPSBcInVpLWlkLVwiICsgKCArK3V1aWQgKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdH07XG5cdH0gKSgpLFxuXG5cdHJlbW92ZVVuaXF1ZUlkOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdGlmICggL151aS1pZC1cXGQrJC8udGVzdCggdGhpcy5pZCApICkge1xuXHRcdFx0XHQkKCB0aGlzICkucmVtb3ZlQXR0ciggXCJpZFwiICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9XG59ICk7XG5cbn0gKTtcbiIsIiggZnVuY3Rpb24oIGZhY3RvcnkgKSB7XG5cdFwidXNlIHN0cmljdFwiO1xuXG5cdGlmICggdHlwZW9mIGRlZmluZSA9PT0gXCJmdW5jdGlvblwiICYmIGRlZmluZS5hbWQgKSB7XG5cblx0XHQvLyBBTUQuIFJlZ2lzdGVyIGFzIGFuIGFub255bW91cyBtb2R1bGUuXG5cdFx0ZGVmaW5lKCBbIFwianF1ZXJ5XCIgXSwgZmFjdG9yeSApO1xuXHR9IGVsc2Uge1xuXG5cdFx0Ly8gQnJvd3NlciBnbG9iYWxzXG5cdFx0ZmFjdG9yeSggalF1ZXJ5ICk7XG5cdH1cbn0gKSggZnVuY3Rpb24oICQgKSB7XG5cInVzZSBzdHJpY3RcIjtcblxuJC51aSA9ICQudWkgfHwge307XG5cbnJldHVybiAkLnVpLnZlcnNpb24gPSBcIjEuMTMuMFwiO1xuXG59ICk7XG4iLCIvKiFcbiAqIGpRdWVyeSBVSSBXaWRnZXQgMS4xMy4wXG4gKiBodHRwOi8vanF1ZXJ5dWkuY29tXG4gKlxuICogQ29weXJpZ2h0IGpRdWVyeSBGb3VuZGF0aW9uIGFuZCBvdGhlciBjb250cmlidXRvcnNcbiAqIFJlbGVhc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cbiAqIGh0dHA6Ly9qcXVlcnkub3JnL2xpY2Vuc2VcbiAqL1xuXG4vLz4+bGFiZWw6IFdpZGdldFxuLy8+Pmdyb3VwOiBDb3JlXG4vLz4+ZGVzY3JpcHRpb246IFByb3ZpZGVzIGEgZmFjdG9yeSBmb3IgY3JlYXRpbmcgc3RhdGVmdWwgd2lkZ2V0cyB3aXRoIGEgY29tbW9uIEFQSS5cbi8vPj5kb2NzOiBodHRwOi8vYXBpLmpxdWVyeXVpLmNvbS9qUXVlcnkud2lkZ2V0L1xuLy8+PmRlbW9zOiBodHRwOi8vanF1ZXJ5dWkuY29tL3dpZGdldC9cblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFsgXCJqcXVlcnlcIiwgXCIuL3ZlcnNpb25cIiBdLCBmYWN0b3J5ICk7XG5cdH0gZWxzZSB7XG5cblx0XHQvLyBCcm93c2VyIGdsb2JhbHNcblx0XHRmYWN0b3J5KCBqUXVlcnkgKTtcblx0fVxufSApKCBmdW5jdGlvbiggJCApIHtcblwidXNlIHN0cmljdFwiO1xuXG52YXIgd2lkZ2V0VXVpZCA9IDA7XG52YXIgd2lkZ2V0SGFzT3duUHJvcGVydHkgPSBBcnJheS5wcm90b3R5cGUuaGFzT3duUHJvcGVydHk7XG52YXIgd2lkZ2V0U2xpY2UgPSBBcnJheS5wcm90b3R5cGUuc2xpY2U7XG5cbiQuY2xlYW5EYXRhID0gKCBmdW5jdGlvbiggb3JpZyApIHtcblx0cmV0dXJuIGZ1bmN0aW9uKCBlbGVtcyApIHtcblx0XHR2YXIgZXZlbnRzLCBlbGVtLCBpO1xuXHRcdGZvciAoIGkgPSAwOyAoIGVsZW0gPSBlbGVtc1sgaSBdICkgIT0gbnVsbDsgaSsrICkge1xuXG5cdFx0XHQvLyBPbmx5IHRyaWdnZXIgcmVtb3ZlIHdoZW4gbmVjZXNzYXJ5IHRvIHNhdmUgdGltZVxuXHRcdFx0ZXZlbnRzID0gJC5fZGF0YSggZWxlbSwgXCJldmVudHNcIiApO1xuXHRcdFx0aWYgKCBldmVudHMgJiYgZXZlbnRzLnJlbW92ZSApIHtcblx0XHRcdFx0JCggZWxlbSApLnRyaWdnZXJIYW5kbGVyKCBcInJlbW92ZVwiICk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdG9yaWcoIGVsZW1zICk7XG5cdH07XG59ICkoICQuY2xlYW5EYXRhICk7XG5cbiQud2lkZ2V0ID0gZnVuY3Rpb24oIG5hbWUsIGJhc2UsIHByb3RvdHlwZSApIHtcblx0dmFyIGV4aXN0aW5nQ29uc3RydWN0b3IsIGNvbnN0cnVjdG9yLCBiYXNlUHJvdG90eXBlO1xuXG5cdC8vIFByb3hpZWRQcm90b3R5cGUgYWxsb3dzIHRoZSBwcm92aWRlZCBwcm90b3R5cGUgdG8gcmVtYWluIHVubW9kaWZpZWRcblx0Ly8gc28gdGhhdCBpdCBjYW4gYmUgdXNlZCBhcyBhIG1peGluIGZvciBtdWx0aXBsZSB3aWRnZXRzICgjODg3Nilcblx0dmFyIHByb3hpZWRQcm90b3R5cGUgPSB7fTtcblxuXHR2YXIgbmFtZXNwYWNlID0gbmFtZS5zcGxpdCggXCIuXCIgKVsgMCBdO1xuXHRuYW1lID0gbmFtZS5zcGxpdCggXCIuXCIgKVsgMSBdO1xuXHR2YXIgZnVsbE5hbWUgPSBuYW1lc3BhY2UgKyBcIi1cIiArIG5hbWU7XG5cblx0aWYgKCAhcHJvdG90eXBlICkge1xuXHRcdHByb3RvdHlwZSA9IGJhc2U7XG5cdFx0YmFzZSA9ICQuV2lkZ2V0O1xuXHR9XG5cblx0aWYgKCBBcnJheS5pc0FycmF5KCBwcm90b3R5cGUgKSApIHtcblx0XHRwcm90b3R5cGUgPSAkLmV4dGVuZC5hcHBseSggbnVsbCwgWyB7fSBdLmNvbmNhdCggcHJvdG90eXBlICkgKTtcblx0fVxuXG5cdC8vIENyZWF0ZSBzZWxlY3RvciBmb3IgcGx1Z2luXG5cdCQuZXhwci5wc2V1ZG9zWyBmdWxsTmFtZS50b0xvd2VyQ2FzZSgpIF0gPSBmdW5jdGlvbiggZWxlbSApIHtcblx0XHRyZXR1cm4gISEkLmRhdGEoIGVsZW0sIGZ1bGxOYW1lICk7XG5cdH07XG5cblx0JFsgbmFtZXNwYWNlIF0gPSAkWyBuYW1lc3BhY2UgXSB8fCB7fTtcblx0ZXhpc3RpbmdDb25zdHJ1Y3RvciA9ICRbIG5hbWVzcGFjZSBdWyBuYW1lIF07XG5cdGNvbnN0cnVjdG9yID0gJFsgbmFtZXNwYWNlIF1bIG5hbWUgXSA9IGZ1bmN0aW9uKCBvcHRpb25zLCBlbGVtZW50ICkge1xuXG5cdFx0Ly8gQWxsb3cgaW5zdGFudGlhdGlvbiB3aXRob3V0IFwibmV3XCIga2V5d29yZFxuXHRcdGlmICggIXRoaXMuX2NyZWF0ZVdpZGdldCApIHtcblx0XHRcdHJldHVybiBuZXcgY29uc3RydWN0b3IoIG9wdGlvbnMsIGVsZW1lbnQgKTtcblx0XHR9XG5cblx0XHQvLyBBbGxvdyBpbnN0YW50aWF0aW9uIHdpdGhvdXQgaW5pdGlhbGl6aW5nIGZvciBzaW1wbGUgaW5oZXJpdGFuY2Vcblx0XHQvLyBtdXN0IHVzZSBcIm5ld1wiIGtleXdvcmQgKHRoZSBjb2RlIGFib3ZlIGFsd2F5cyBwYXNzZXMgYXJncylcblx0XHRpZiAoIGFyZ3VtZW50cy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLl9jcmVhdGVXaWRnZXQoIG9wdGlvbnMsIGVsZW1lbnQgKTtcblx0XHR9XG5cdH07XG5cblx0Ly8gRXh0ZW5kIHdpdGggdGhlIGV4aXN0aW5nIGNvbnN0cnVjdG9yIHRvIGNhcnJ5IG92ZXIgYW55IHN0YXRpYyBwcm9wZXJ0aWVzXG5cdCQuZXh0ZW5kKCBjb25zdHJ1Y3RvciwgZXhpc3RpbmdDb25zdHJ1Y3Rvciwge1xuXHRcdHZlcnNpb246IHByb3RvdHlwZS52ZXJzaW9uLFxuXG5cdFx0Ly8gQ29weSB0aGUgb2JqZWN0IHVzZWQgdG8gY3JlYXRlIHRoZSBwcm90b3R5cGUgaW4gY2FzZSB3ZSBuZWVkIHRvXG5cdFx0Ly8gcmVkZWZpbmUgdGhlIHdpZGdldCBsYXRlclxuXHRcdF9wcm90bzogJC5leHRlbmQoIHt9LCBwcm90b3R5cGUgKSxcblxuXHRcdC8vIFRyYWNrIHdpZGdldHMgdGhhdCBpbmhlcml0IGZyb20gdGhpcyB3aWRnZXQgaW4gY2FzZSB0aGlzIHdpZGdldCBpc1xuXHRcdC8vIHJlZGVmaW5lZCBhZnRlciBhIHdpZGdldCBpbmhlcml0cyBmcm9tIGl0XG5cdFx0X2NoaWxkQ29uc3RydWN0b3JzOiBbXVxuXHR9ICk7XG5cblx0YmFzZVByb3RvdHlwZSA9IG5ldyBiYXNlKCk7XG5cblx0Ly8gV2UgbmVlZCB0byBtYWtlIHRoZSBvcHRpb25zIGhhc2ggYSBwcm9wZXJ0eSBkaXJlY3RseSBvbiB0aGUgbmV3IGluc3RhbmNlXG5cdC8vIG90aGVyd2lzZSB3ZSdsbCBtb2RpZnkgdGhlIG9wdGlvbnMgaGFzaCBvbiB0aGUgcHJvdG90eXBlIHRoYXQgd2UncmVcblx0Ly8gaW5oZXJpdGluZyBmcm9tXG5cdGJhc2VQcm90b3R5cGUub3B0aW9ucyA9ICQud2lkZ2V0LmV4dGVuZCgge30sIGJhc2VQcm90b3R5cGUub3B0aW9ucyApO1xuXHQkLmVhY2goIHByb3RvdHlwZSwgZnVuY3Rpb24oIHByb3AsIHZhbHVlICkge1xuXHRcdGlmICggdHlwZW9mIHZhbHVlICE9PSBcImZ1bmN0aW9uXCIgKSB7XG5cdFx0XHRwcm94aWVkUHJvdG90eXBlWyBwcm9wIF0gPSB2YWx1ZTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0cHJveGllZFByb3RvdHlwZVsgcHJvcCBdID0gKCBmdW5jdGlvbigpIHtcblx0XHRcdGZ1bmN0aW9uIF9zdXBlcigpIHtcblx0XHRcdFx0cmV0dXJuIGJhc2UucHJvdG90eXBlWyBwcm9wIF0uYXBwbHkoIHRoaXMsIGFyZ3VtZW50cyApO1xuXHRcdFx0fVxuXG5cdFx0XHRmdW5jdGlvbiBfc3VwZXJBcHBseSggYXJncyApIHtcblx0XHRcdFx0cmV0dXJuIGJhc2UucHJvdG90eXBlWyBwcm9wIF0uYXBwbHkoIHRoaXMsIGFyZ3MgKTtcblx0XHRcdH1cblxuXHRcdFx0cmV0dXJuIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHR2YXIgX19zdXBlciA9IHRoaXMuX3N1cGVyO1xuXHRcdFx0XHR2YXIgX19zdXBlckFwcGx5ID0gdGhpcy5fc3VwZXJBcHBseTtcblx0XHRcdFx0dmFyIHJldHVyblZhbHVlO1xuXG5cdFx0XHRcdHRoaXMuX3N1cGVyID0gX3N1cGVyO1xuXHRcdFx0XHR0aGlzLl9zdXBlckFwcGx5ID0gX3N1cGVyQXBwbHk7XG5cblx0XHRcdFx0cmV0dXJuVmFsdWUgPSB2YWx1ZS5hcHBseSggdGhpcywgYXJndW1lbnRzICk7XG5cblx0XHRcdFx0dGhpcy5fc3VwZXIgPSBfX3N1cGVyO1xuXHRcdFx0XHR0aGlzLl9zdXBlckFwcGx5ID0gX19zdXBlckFwcGx5O1xuXG5cdFx0XHRcdHJldHVybiByZXR1cm5WYWx1ZTtcblx0XHRcdH07XG5cdFx0fSApKCk7XG5cdH0gKTtcblx0Y29uc3RydWN0b3IucHJvdG90eXBlID0gJC53aWRnZXQuZXh0ZW5kKCBiYXNlUHJvdG90eXBlLCB7XG5cblx0XHQvLyBUT0RPOiByZW1vdmUgc3VwcG9ydCBmb3Igd2lkZ2V0RXZlbnRQcmVmaXhcblx0XHQvLyBhbHdheXMgdXNlIHRoZSBuYW1lICsgYSBjb2xvbiBhcyB0aGUgcHJlZml4LCBlLmcuLCBkcmFnZ2FibGU6c3RhcnRcblx0XHQvLyBkb24ndCBwcmVmaXggZm9yIHdpZGdldHMgdGhhdCBhcmVuJ3QgRE9NLWJhc2VkXG5cdFx0d2lkZ2V0RXZlbnRQcmVmaXg6IGV4aXN0aW5nQ29uc3RydWN0b3IgPyAoIGJhc2VQcm90b3R5cGUud2lkZ2V0RXZlbnRQcmVmaXggfHwgbmFtZSApIDogbmFtZVxuXHR9LCBwcm94aWVkUHJvdG90eXBlLCB7XG5cdFx0Y29uc3RydWN0b3I6IGNvbnN0cnVjdG9yLFxuXHRcdG5hbWVzcGFjZTogbmFtZXNwYWNlLFxuXHRcdHdpZGdldE5hbWU6IG5hbWUsXG5cdFx0d2lkZ2V0RnVsbE5hbWU6IGZ1bGxOYW1lXG5cdH0gKTtcblxuXHQvLyBJZiB0aGlzIHdpZGdldCBpcyBiZWluZyByZWRlZmluZWQgdGhlbiB3ZSBuZWVkIHRvIGZpbmQgYWxsIHdpZGdldHMgdGhhdFxuXHQvLyBhcmUgaW5oZXJpdGluZyBmcm9tIGl0IGFuZCByZWRlZmluZSBhbGwgb2YgdGhlbSBzbyB0aGF0IHRoZXkgaW5oZXJpdCBmcm9tXG5cdC8vIHRoZSBuZXcgdmVyc2lvbiBvZiB0aGlzIHdpZGdldC4gV2UncmUgZXNzZW50aWFsbHkgdHJ5aW5nIHRvIHJlcGxhY2Ugb25lXG5cdC8vIGxldmVsIGluIHRoZSBwcm90b3R5cGUgY2hhaW4uXG5cdGlmICggZXhpc3RpbmdDb25zdHJ1Y3RvciApIHtcblx0XHQkLmVhY2goIGV4aXN0aW5nQ29uc3RydWN0b3IuX2NoaWxkQ29uc3RydWN0b3JzLCBmdW5jdGlvbiggaSwgY2hpbGQgKSB7XG5cdFx0XHR2YXIgY2hpbGRQcm90b3R5cGUgPSBjaGlsZC5wcm90b3R5cGU7XG5cblx0XHRcdC8vIFJlZGVmaW5lIHRoZSBjaGlsZCB3aWRnZXQgdXNpbmcgdGhlIHNhbWUgcHJvdG90eXBlIHRoYXQgd2FzXG5cdFx0XHQvLyBvcmlnaW5hbGx5IHVzZWQsIGJ1dCBpbmhlcml0IGZyb20gdGhlIG5ldyB2ZXJzaW9uIG9mIHRoZSBiYXNlXG5cdFx0XHQkLndpZGdldCggY2hpbGRQcm90b3R5cGUubmFtZXNwYWNlICsgXCIuXCIgKyBjaGlsZFByb3RvdHlwZS53aWRnZXROYW1lLCBjb25zdHJ1Y3Rvcixcblx0XHRcdFx0Y2hpbGQuX3Byb3RvICk7XG5cdFx0fSApO1xuXG5cdFx0Ly8gUmVtb3ZlIHRoZSBsaXN0IG9mIGV4aXN0aW5nIGNoaWxkIGNvbnN0cnVjdG9ycyBmcm9tIHRoZSBvbGQgY29uc3RydWN0b3Jcblx0XHQvLyBzbyB0aGUgb2xkIGNoaWxkIGNvbnN0cnVjdG9ycyBjYW4gYmUgZ2FyYmFnZSBjb2xsZWN0ZWRcblx0XHRkZWxldGUgZXhpc3RpbmdDb25zdHJ1Y3Rvci5fY2hpbGRDb25zdHJ1Y3RvcnM7XG5cdH0gZWxzZSB7XG5cdFx0YmFzZS5fY2hpbGRDb25zdHJ1Y3RvcnMucHVzaCggY29uc3RydWN0b3IgKTtcblx0fVxuXG5cdCQud2lkZ2V0LmJyaWRnZSggbmFtZSwgY29uc3RydWN0b3IgKTtcblxuXHRyZXR1cm4gY29uc3RydWN0b3I7XG59O1xuXG4kLndpZGdldC5leHRlbmQgPSBmdW5jdGlvbiggdGFyZ2V0ICkge1xuXHR2YXIgaW5wdXQgPSB3aWRnZXRTbGljZS5jYWxsKCBhcmd1bWVudHMsIDEgKTtcblx0dmFyIGlucHV0SW5kZXggPSAwO1xuXHR2YXIgaW5wdXRMZW5ndGggPSBpbnB1dC5sZW5ndGg7XG5cdHZhciBrZXk7XG5cdHZhciB2YWx1ZTtcblxuXHRmb3IgKCA7IGlucHV0SW5kZXggPCBpbnB1dExlbmd0aDsgaW5wdXRJbmRleCsrICkge1xuXHRcdGZvciAoIGtleSBpbiBpbnB1dFsgaW5wdXRJbmRleCBdICkge1xuXHRcdFx0dmFsdWUgPSBpbnB1dFsgaW5wdXRJbmRleCBdWyBrZXkgXTtcblx0XHRcdGlmICggd2lkZ2V0SGFzT3duUHJvcGVydHkuY2FsbCggaW5wdXRbIGlucHV0SW5kZXggXSwga2V5ICkgJiYgdmFsdWUgIT09IHVuZGVmaW5lZCApIHtcblxuXHRcdFx0XHQvLyBDbG9uZSBvYmplY3RzXG5cdFx0XHRcdGlmICggJC5pc1BsYWluT2JqZWN0KCB2YWx1ZSApICkge1xuXHRcdFx0XHRcdHRhcmdldFsga2V5IF0gPSAkLmlzUGxhaW5PYmplY3QoIHRhcmdldFsga2V5IF0gKSA/XG5cdFx0XHRcdFx0XHQkLndpZGdldC5leHRlbmQoIHt9LCB0YXJnZXRbIGtleSBdLCB2YWx1ZSApIDpcblxuXHRcdFx0XHRcdFx0Ly8gRG9uJ3QgZXh0ZW5kIHN0cmluZ3MsIGFycmF5cywgZXRjLiB3aXRoIG9iamVjdHNcblx0XHRcdFx0XHRcdCQud2lkZ2V0LmV4dGVuZCgge30sIHZhbHVlICk7XG5cblx0XHRcdFx0Ly8gQ29weSBldmVyeXRoaW5nIGVsc2UgYnkgcmVmZXJlbmNlXG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0dGFyZ2V0WyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiB0YXJnZXQ7XG59O1xuXG4kLndpZGdldC5icmlkZ2UgPSBmdW5jdGlvbiggbmFtZSwgb2JqZWN0ICkge1xuXHR2YXIgZnVsbE5hbWUgPSBvYmplY3QucHJvdG90eXBlLndpZGdldEZ1bGxOYW1lIHx8IG5hbWU7XG5cdCQuZm5bIG5hbWUgXSA9IGZ1bmN0aW9uKCBvcHRpb25zICkge1xuXHRcdHZhciBpc01ldGhvZENhbGwgPSB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJzdHJpbmdcIjtcblx0XHR2YXIgYXJncyA9IHdpZGdldFNsaWNlLmNhbGwoIGFyZ3VtZW50cywgMSApO1xuXHRcdHZhciByZXR1cm5WYWx1ZSA9IHRoaXM7XG5cblx0XHRpZiAoIGlzTWV0aG9kQ2FsbCApIHtcblxuXHRcdFx0Ly8gSWYgdGhpcyBpcyBhbiBlbXB0eSBjb2xsZWN0aW9uLCB3ZSBuZWVkIHRvIGhhdmUgdGhlIGluc3RhbmNlIG1ldGhvZFxuXHRcdFx0Ly8gcmV0dXJuIHVuZGVmaW5lZCBpbnN0ZWFkIG9mIHRoZSBqUXVlcnkgaW5zdGFuY2Vcblx0XHRcdGlmICggIXRoaXMubGVuZ3RoICYmIG9wdGlvbnMgPT09IFwiaW5zdGFuY2VcIiApIHtcblx0XHRcdFx0cmV0dXJuVmFsdWUgPSB1bmRlZmluZWQ7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHR0aGlzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRcdHZhciBtZXRob2RWYWx1ZTtcblx0XHRcdFx0XHR2YXIgaW5zdGFuY2UgPSAkLmRhdGEoIHRoaXMsIGZ1bGxOYW1lICk7XG5cblx0XHRcdFx0XHRpZiAoIG9wdGlvbnMgPT09IFwiaW5zdGFuY2VcIiApIHtcblx0XHRcdFx0XHRcdHJldHVyblZhbHVlID0gaW5zdGFuY2U7XG5cdFx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0aWYgKCAhaW5zdGFuY2UgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJC5lcnJvciggXCJjYW5ub3QgY2FsbCBtZXRob2RzIG9uIFwiICsgbmFtZSArXG5cdFx0XHRcdFx0XHRcdFwiIHByaW9yIHRvIGluaXRpYWxpemF0aW9uOyBcIiArXG5cdFx0XHRcdFx0XHRcdFwiYXR0ZW1wdGVkIHRvIGNhbGwgbWV0aG9kICdcIiArIG9wdGlvbnMgKyBcIidcIiApO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdGlmICggdHlwZW9mIGluc3RhbmNlWyBvcHRpb25zIF0gIT09IFwiZnVuY3Rpb25cIiB8fFxuXHRcdFx0XHRcdFx0b3B0aW9ucy5jaGFyQXQoIDAgKSA9PT0gXCJfXCIgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm4gJC5lcnJvciggXCJubyBzdWNoIG1ldGhvZCAnXCIgKyBvcHRpb25zICsgXCInIGZvciBcIiArIG5hbWUgK1xuXHRcdFx0XHRcdFx0XHRcIiB3aWRnZXQgaW5zdGFuY2VcIiApO1xuXHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdG1ldGhvZFZhbHVlID0gaW5zdGFuY2VbIG9wdGlvbnMgXS5hcHBseSggaW5zdGFuY2UsIGFyZ3MgKTtcblxuXHRcdFx0XHRcdGlmICggbWV0aG9kVmFsdWUgIT09IGluc3RhbmNlICYmIG1ldGhvZFZhbHVlICE9PSB1bmRlZmluZWQgKSB7XG5cdFx0XHRcdFx0XHRyZXR1cm5WYWx1ZSA9IG1ldGhvZFZhbHVlICYmIG1ldGhvZFZhbHVlLmpxdWVyeSA/XG5cdFx0XHRcdFx0XHRcdHJldHVyblZhbHVlLnB1c2hTdGFjayggbWV0aG9kVmFsdWUuZ2V0KCkgKSA6XG5cdFx0XHRcdFx0XHRcdG1ldGhvZFZhbHVlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXHRcdH0gZWxzZSB7XG5cblx0XHRcdC8vIEFsbG93IG11bHRpcGxlIGhhc2hlcyB0byBiZSBwYXNzZWQgb24gaW5pdFxuXHRcdFx0aWYgKCBhcmdzLmxlbmd0aCApIHtcblx0XHRcdFx0b3B0aW9ucyA9ICQud2lkZ2V0LmV4dGVuZC5hcHBseSggbnVsbCwgWyBvcHRpb25zIF0uY29uY2F0KCBhcmdzICkgKTtcblx0XHRcdH1cblxuXHRcdFx0dGhpcy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dmFyIGluc3RhbmNlID0gJC5kYXRhKCB0aGlzLCBmdWxsTmFtZSApO1xuXHRcdFx0XHRpZiAoIGluc3RhbmNlICkge1xuXHRcdFx0XHRcdGluc3RhbmNlLm9wdGlvbiggb3B0aW9ucyB8fCB7fSApO1xuXHRcdFx0XHRcdGlmICggaW5zdGFuY2UuX2luaXQgKSB7XG5cdFx0XHRcdFx0XHRpbnN0YW5jZS5faW5pdCgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHQkLmRhdGEoIHRoaXMsIGZ1bGxOYW1lLCBuZXcgb2JqZWN0KCBvcHRpb25zLCB0aGlzICkgKTtcblx0XHRcdFx0fVxuXHRcdFx0fSApO1xuXHRcdH1cblxuXHRcdHJldHVybiByZXR1cm5WYWx1ZTtcblx0fTtcbn07XG5cbiQuV2lkZ2V0ID0gZnVuY3Rpb24oIC8qIG9wdGlvbnMsIGVsZW1lbnQgKi8gKSB7fTtcbiQuV2lkZ2V0Ll9jaGlsZENvbnN0cnVjdG9ycyA9IFtdO1xuXG4kLldpZGdldC5wcm90b3R5cGUgPSB7XG5cdHdpZGdldE5hbWU6IFwid2lkZ2V0XCIsXG5cdHdpZGdldEV2ZW50UHJlZml4OiBcIlwiLFxuXHRkZWZhdWx0RWxlbWVudDogXCI8ZGl2PlwiLFxuXG5cdG9wdGlvbnM6IHtcblx0XHRjbGFzc2VzOiB7fSxcblx0XHRkaXNhYmxlZDogZmFsc2UsXG5cblx0XHQvLyBDYWxsYmFja3Ncblx0XHRjcmVhdGU6IG51bGxcblx0fSxcblxuXHRfY3JlYXRlV2lkZ2V0OiBmdW5jdGlvbiggb3B0aW9ucywgZWxlbWVudCApIHtcblx0XHRlbGVtZW50ID0gJCggZWxlbWVudCB8fCB0aGlzLmRlZmF1bHRFbGVtZW50IHx8IHRoaXMgKVsgMCBdO1xuXHRcdHRoaXMuZWxlbWVudCA9ICQoIGVsZW1lbnQgKTtcblx0XHR0aGlzLnV1aWQgPSB3aWRnZXRVdWlkKys7XG5cdFx0dGhpcy5ldmVudE5hbWVzcGFjZSA9IFwiLlwiICsgdGhpcy53aWRnZXROYW1lICsgdGhpcy51dWlkO1xuXG5cdFx0dGhpcy5iaW5kaW5ncyA9ICQoKTtcblx0XHR0aGlzLmhvdmVyYWJsZSA9ICQoKTtcblx0XHR0aGlzLmZvY3VzYWJsZSA9ICQoKTtcblx0XHR0aGlzLmNsYXNzZXNFbGVtZW50TG9va3VwID0ge307XG5cblx0XHRpZiAoIGVsZW1lbnQgIT09IHRoaXMgKSB7XG5cdFx0XHQkLmRhdGEoIGVsZW1lbnQsIHRoaXMud2lkZ2V0RnVsbE5hbWUsIHRoaXMgKTtcblx0XHRcdHRoaXMuX29uKCB0cnVlLCB0aGlzLmVsZW1lbnQsIHtcblx0XHRcdFx0cmVtb3ZlOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0XHRcdFx0aWYgKCBldmVudC50YXJnZXQgPT09IGVsZW1lbnQgKSB7XG5cdFx0XHRcdFx0XHR0aGlzLmRlc3Ryb3koKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH0gKTtcblx0XHRcdHRoaXMuZG9jdW1lbnQgPSAkKCBlbGVtZW50LnN0eWxlID9cblxuXHRcdFx0XHQvLyBFbGVtZW50IHdpdGhpbiB0aGUgZG9jdW1lbnRcblx0XHRcdFx0ZWxlbWVudC5vd25lckRvY3VtZW50IDpcblxuXHRcdFx0XHQvLyBFbGVtZW50IGlzIHdpbmRvdyBvciBkb2N1bWVudFxuXHRcdFx0XHRlbGVtZW50LmRvY3VtZW50IHx8IGVsZW1lbnQgKTtcblx0XHRcdHRoaXMud2luZG93ID0gJCggdGhpcy5kb2N1bWVudFsgMCBdLmRlZmF1bHRWaWV3IHx8IHRoaXMuZG9jdW1lbnRbIDAgXS5wYXJlbnRXaW5kb3cgKTtcblx0XHR9XG5cblx0XHR0aGlzLm9wdGlvbnMgPSAkLndpZGdldC5leHRlbmQoIHt9LFxuXHRcdFx0dGhpcy5vcHRpb25zLFxuXHRcdFx0dGhpcy5fZ2V0Q3JlYXRlT3B0aW9ucygpLFxuXHRcdFx0b3B0aW9ucyApO1xuXG5cdFx0dGhpcy5fY3JlYXRlKCk7XG5cblx0XHRpZiAoIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApIHtcblx0XHRcdHRoaXMuX3NldE9wdGlvbkRpc2FibGVkKCB0aGlzLm9wdGlvbnMuZGlzYWJsZWQgKTtcblx0XHR9XG5cblx0XHR0aGlzLl90cmlnZ2VyKCBcImNyZWF0ZVwiLCBudWxsLCB0aGlzLl9nZXRDcmVhdGVFdmVudERhdGEoKSApO1xuXHRcdHRoaXMuX2luaXQoKTtcblx0fSxcblxuXHRfZ2V0Q3JlYXRlT3B0aW9uczogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHt9O1xuXHR9LFxuXG5cdF9nZXRDcmVhdGVFdmVudERhdGE6ICQubm9vcCxcblxuXHRfY3JlYXRlOiAkLm5vb3AsXG5cblx0X2luaXQ6ICQubm9vcCxcblxuXHRkZXN0cm95OiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGhhdCA9IHRoaXM7XG5cblx0XHR0aGlzLl9kZXN0cm95KCk7XG5cdFx0JC5lYWNoKCB0aGlzLmNsYXNzZXNFbGVtZW50TG9va3VwLCBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRcdHRoYXQuX3JlbW92ZUNsYXNzKCB2YWx1ZSwga2V5ICk7XG5cdFx0fSApO1xuXG5cdFx0Ly8gV2UgY2FuIHByb2JhYmx5IHJlbW92ZSB0aGUgdW5iaW5kIGNhbGxzIGluIDIuMFxuXHRcdC8vIGFsbCBldmVudCBiaW5kaW5ncyBzaG91bGQgZ28gdGhyb3VnaCB0aGlzLl9vbigpXG5cdFx0dGhpcy5lbGVtZW50XG5cdFx0XHQub2ZmKCB0aGlzLmV2ZW50TmFtZXNwYWNlIClcblx0XHRcdC5yZW1vdmVEYXRhKCB0aGlzLndpZGdldEZ1bGxOYW1lICk7XG5cdFx0dGhpcy53aWRnZXQoKVxuXHRcdFx0Lm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApXG5cdFx0XHQucmVtb3ZlQXR0ciggXCJhcmlhLWRpc2FibGVkXCIgKTtcblxuXHRcdC8vIENsZWFuIHVwIGV2ZW50cyBhbmQgc3RhdGVzXG5cdFx0dGhpcy5iaW5kaW5ncy5vZmYoIHRoaXMuZXZlbnROYW1lc3BhY2UgKTtcblx0fSxcblxuXHRfZGVzdHJveTogJC5ub29wLFxuXG5cdHdpZGdldDogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuZWxlbWVudDtcblx0fSxcblxuXHRvcHRpb246IGZ1bmN0aW9uKCBrZXksIHZhbHVlICkge1xuXHRcdHZhciBvcHRpb25zID0ga2V5O1xuXHRcdHZhciBwYXJ0cztcblx0XHR2YXIgY3VyT3B0aW9uO1xuXHRcdHZhciBpO1xuXG5cdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoID09PSAwICkge1xuXG5cdFx0XHQvLyBEb24ndCByZXR1cm4gYSByZWZlcmVuY2UgdG8gdGhlIGludGVybmFsIGhhc2hcblx0XHRcdHJldHVybiAkLndpZGdldC5leHRlbmQoIHt9LCB0aGlzLm9wdGlvbnMgKTtcblx0XHR9XG5cblx0XHRpZiAoIHR5cGVvZiBrZXkgPT09IFwic3RyaW5nXCIgKSB7XG5cblx0XHRcdC8vIEhhbmRsZSBuZXN0ZWQga2V5cywgZS5nLiwgXCJmb28uYmFyXCIgPT4geyBmb286IHsgYmFyOiBfX18gfSB9XG5cdFx0XHRvcHRpb25zID0ge307XG5cdFx0XHRwYXJ0cyA9IGtleS5zcGxpdCggXCIuXCIgKTtcblx0XHRcdGtleSA9IHBhcnRzLnNoaWZ0KCk7XG5cdFx0XHRpZiAoIHBhcnRzLmxlbmd0aCApIHtcblx0XHRcdFx0Y3VyT3B0aW9uID0gb3B0aW9uc1sga2V5IF0gPSAkLndpZGdldC5leHRlbmQoIHt9LCB0aGlzLm9wdGlvbnNbIGtleSBdICk7XG5cdFx0XHRcdGZvciAoIGkgPSAwOyBpIDwgcGFydHMubGVuZ3RoIC0gMTsgaSsrICkge1xuXHRcdFx0XHRcdGN1ck9wdGlvblsgcGFydHNbIGkgXSBdID0gY3VyT3B0aW9uWyBwYXJ0c1sgaSBdIF0gfHwge307XG5cdFx0XHRcdFx0Y3VyT3B0aW9uID0gY3VyT3B0aW9uWyBwYXJ0c1sgaSBdIF07XG5cdFx0XHRcdH1cblx0XHRcdFx0a2V5ID0gcGFydHMucG9wKCk7XG5cdFx0XHRcdGlmICggYXJndW1lbnRzLmxlbmd0aCA9PT0gMSApIHtcblx0XHRcdFx0XHRyZXR1cm4gY3VyT3B0aW9uWyBrZXkgXSA9PT0gdW5kZWZpbmVkID8gbnVsbCA6IGN1ck9wdGlvblsga2V5IF07XG5cdFx0XHRcdH1cblx0XHRcdFx0Y3VyT3B0aW9uWyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0aWYgKCBhcmd1bWVudHMubGVuZ3RoID09PSAxICkge1xuXHRcdFx0XHRcdHJldHVybiB0aGlzLm9wdGlvbnNbIGtleSBdID09PSB1bmRlZmluZWQgPyBudWxsIDogdGhpcy5vcHRpb25zWyBrZXkgXTtcblx0XHRcdFx0fVxuXHRcdFx0XHRvcHRpb25zWyBrZXkgXSA9IHZhbHVlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMuX3NldE9wdGlvbnMoIG9wdGlvbnMgKTtcblxuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9zZXRPcHRpb25zOiBmdW5jdGlvbiggb3B0aW9ucyApIHtcblx0XHR2YXIga2V5O1xuXG5cdFx0Zm9yICgga2V5IGluIG9wdGlvbnMgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb24oIGtleSwgb3B0aW9uc1sga2V5IF0gKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfc2V0T3B0aW9uOiBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRpZiAoIGtleSA9PT0gXCJjbGFzc2VzXCIgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb25DbGFzc2VzKCB2YWx1ZSApO1xuXHRcdH1cblxuXHRcdHRoaXMub3B0aW9uc1sga2V5IF0gPSB2YWx1ZTtcblxuXHRcdGlmICgga2V5ID09PSBcImRpc2FibGVkXCIgKSB7XG5cdFx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggdmFsdWUgKTtcblx0XHR9XG5cblx0XHRyZXR1cm4gdGhpcztcblx0fSxcblxuXHRfc2V0T3B0aW9uQ2xhc3NlczogZnVuY3Rpb24oIHZhbHVlICkge1xuXHRcdHZhciBjbGFzc0tleSwgZWxlbWVudHMsIGN1cnJlbnRFbGVtZW50cztcblxuXHRcdGZvciAoIGNsYXNzS2V5IGluIHZhbHVlICkge1xuXHRcdFx0Y3VycmVudEVsZW1lbnRzID0gdGhpcy5jbGFzc2VzRWxlbWVudExvb2t1cFsgY2xhc3NLZXkgXTtcblx0XHRcdGlmICggdmFsdWVbIGNsYXNzS2V5IF0gPT09IHRoaXMub3B0aW9ucy5jbGFzc2VzWyBjbGFzc0tleSBdIHx8XG5cdFx0XHRcdFx0IWN1cnJlbnRFbGVtZW50cyB8fFxuXHRcdFx0XHRcdCFjdXJyZW50RWxlbWVudHMubGVuZ3RoICkge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gV2UgYXJlIGRvaW5nIHRoaXMgdG8gY3JlYXRlIGEgbmV3IGpRdWVyeSBvYmplY3QgYmVjYXVzZSB0aGUgX3JlbW92ZUNsYXNzKCkgY2FsbFxuXHRcdFx0Ly8gb24gdGhlIG5leHQgbGluZSBpcyBnb2luZyB0byBkZXN0cm95IHRoZSByZWZlcmVuY2UgdG8gdGhlIGN1cnJlbnQgZWxlbWVudHMgYmVpbmdcblx0XHRcdC8vIHRyYWNrZWQuIFdlIG5lZWQgdG8gc2F2ZSBhIGNvcHkgb2YgdGhpcyBjb2xsZWN0aW9uIHNvIHRoYXQgd2UgY2FuIGFkZCB0aGUgbmV3IGNsYXNzZXNcblx0XHRcdC8vIGJlbG93LlxuXHRcdFx0ZWxlbWVudHMgPSAkKCBjdXJyZW50RWxlbWVudHMuZ2V0KCkgKTtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCBjdXJyZW50RWxlbWVudHMsIGNsYXNzS2V5ICk7XG5cblx0XHRcdC8vIFdlIGRvbid0IHVzZSBfYWRkQ2xhc3MoKSBoZXJlLCBiZWNhdXNlIHRoYXQgdXNlcyB0aGlzLm9wdGlvbnMuY2xhc3Nlc1xuXHRcdFx0Ly8gZm9yIGdlbmVyYXRpbmcgdGhlIHN0cmluZyBvZiBjbGFzc2VzLiBXZSB3YW50IHRvIHVzZSB0aGUgdmFsdWUgcGFzc2VkIGluIGZyb21cblx0XHRcdC8vIF9zZXRPcHRpb24oKSwgdGhpcyBpcyB0aGUgbmV3IHZhbHVlIG9mIHRoZSBjbGFzc2VzIG9wdGlvbiB3aGljaCB3YXMgcGFzc2VkIHRvXG5cdFx0XHQvLyBfc2V0T3B0aW9uKCkuIFdlIHBhc3MgdGhpcyB2YWx1ZSBkaXJlY3RseSB0byBfY2xhc3NlcygpLlxuXHRcdFx0ZWxlbWVudHMuYWRkQ2xhc3MoIHRoaXMuX2NsYXNzZXMoIHtcblx0XHRcdFx0ZWxlbWVudDogZWxlbWVudHMsXG5cdFx0XHRcdGtleXM6IGNsYXNzS2V5LFxuXHRcdFx0XHRjbGFzc2VzOiB2YWx1ZSxcblx0XHRcdFx0YWRkOiB0cnVlXG5cdFx0XHR9ICkgKTtcblx0XHR9XG5cdH0sXG5cblx0X3NldE9wdGlvbkRpc2FibGVkOiBmdW5jdGlvbiggdmFsdWUgKSB7XG5cdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIHRoaXMud2lkZ2V0KCksIHRoaXMud2lkZ2V0RnVsbE5hbWUgKyBcIi1kaXNhYmxlZFwiLCBudWxsLCAhIXZhbHVlICk7XG5cblx0XHQvLyBJZiB0aGUgd2lkZ2V0IGlzIGJlY29taW5nIGRpc2FibGVkLCB0aGVuIG5vdGhpbmcgaXMgaW50ZXJhY3RpdmVcblx0XHRpZiAoIHZhbHVlICkge1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIHRoaXMuaG92ZXJhYmxlLCBudWxsLCBcInVpLXN0YXRlLWhvdmVyXCIgKTtcblx0XHRcdHRoaXMuX3JlbW92ZUNsYXNzKCB0aGlzLmZvY3VzYWJsZSwgbnVsbCwgXCJ1aS1zdGF0ZS1mb2N1c1wiICk7XG5cdFx0fVxuXHR9LFxuXG5cdGVuYWJsZTogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3NldE9wdGlvbnMoIHsgZGlzYWJsZWQ6IGZhbHNlIH0gKTtcblx0fSxcblxuXHRkaXNhYmxlOiBmdW5jdGlvbigpIHtcblx0XHRyZXR1cm4gdGhpcy5fc2V0T3B0aW9ucyggeyBkaXNhYmxlZDogdHJ1ZSB9ICk7XG5cdH0sXG5cblx0X2NsYXNzZXM6IGZ1bmN0aW9uKCBvcHRpb25zICkge1xuXHRcdHZhciBmdWxsID0gW107XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXG5cdFx0b3B0aW9ucyA9ICQuZXh0ZW5kKCB7XG5cdFx0XHRlbGVtZW50OiB0aGlzLmVsZW1lbnQsXG5cdFx0XHRjbGFzc2VzOiB0aGlzLm9wdGlvbnMuY2xhc3NlcyB8fCB7fVxuXHRcdH0sIG9wdGlvbnMgKTtcblxuXHRcdGZ1bmN0aW9uIGJpbmRSZW1vdmVFdmVudCgpIHtcblx0XHRcdG9wdGlvbnMuZWxlbWVudC5lYWNoKCBmdW5jdGlvbiggXywgZWxlbWVudCApIHtcblx0XHRcdFx0dmFyIGlzVHJhY2tlZCA9ICQubWFwKCB0aGF0LmNsYXNzZXNFbGVtZW50TG9va3VwLCBmdW5jdGlvbiggZWxlbWVudHMgKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGVsZW1lbnRzO1xuXHRcdFx0XHR9IClcblx0XHRcdFx0XHQuc29tZSggZnVuY3Rpb24oIGVsZW1lbnRzICkge1xuXHRcdFx0XHRcdFx0cmV0dXJuIGVsZW1lbnRzLmlzKCBlbGVtZW50ICk7XG5cdFx0XHRcdFx0fSApO1xuXG5cdFx0XHRcdGlmICggIWlzVHJhY2tlZCApIHtcblx0XHRcdFx0XHR0aGF0Ll9vbiggJCggZWxlbWVudCApLCB7XG5cdFx0XHRcdFx0XHRyZW1vdmU6IFwiX3VudHJhY2tDbGFzc2VzRWxlbWVudFwiXG5cdFx0XHRcdFx0fSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cdFx0fVxuXG5cdFx0ZnVuY3Rpb24gcHJvY2Vzc0NsYXNzU3RyaW5nKCBjbGFzc2VzLCBjaGVja09wdGlvbiApIHtcblx0XHRcdHZhciBjdXJyZW50LCBpO1xuXHRcdFx0Zm9yICggaSA9IDA7IGkgPCBjbGFzc2VzLmxlbmd0aDsgaSsrICkge1xuXHRcdFx0XHRjdXJyZW50ID0gdGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cFsgY2xhc3Nlc1sgaSBdIF0gfHwgJCgpO1xuXHRcdFx0XHRpZiAoIG9wdGlvbnMuYWRkICkge1xuXHRcdFx0XHRcdGJpbmRSZW1vdmVFdmVudCgpO1xuXHRcdFx0XHRcdGN1cnJlbnQgPSAkKCAkLnVuaXF1ZVNvcnQoIGN1cnJlbnQuZ2V0KCkuY29uY2F0KCBvcHRpb25zLmVsZW1lbnQuZ2V0KCkgKSApICk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0Y3VycmVudCA9ICQoIGN1cnJlbnQubm90KCBvcHRpb25zLmVsZW1lbnQgKS5nZXQoKSApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHRoYXQuY2xhc3Nlc0VsZW1lbnRMb29rdXBbIGNsYXNzZXNbIGkgXSBdID0gY3VycmVudDtcblx0XHRcdFx0ZnVsbC5wdXNoKCBjbGFzc2VzWyBpIF0gKTtcblx0XHRcdFx0aWYgKCBjaGVja09wdGlvbiAmJiBvcHRpb25zLmNsYXNzZXNbIGNsYXNzZXNbIGkgXSBdICkge1xuXHRcdFx0XHRcdGZ1bGwucHVzaCggb3B0aW9ucy5jbGFzc2VzWyBjbGFzc2VzWyBpIF0gXSApO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0aWYgKCBvcHRpb25zLmtleXMgKSB7XG5cdFx0XHRwcm9jZXNzQ2xhc3NTdHJpbmcoIG9wdGlvbnMua2V5cy5tYXRjaCggL1xcUysvZyApIHx8IFtdLCB0cnVlICk7XG5cdFx0fVxuXHRcdGlmICggb3B0aW9ucy5leHRyYSApIHtcblx0XHRcdHByb2Nlc3NDbGFzc1N0cmluZyggb3B0aW9ucy5leHRyYS5tYXRjaCggL1xcUysvZyApIHx8IFtdICk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIGZ1bGwuam9pbiggXCIgXCIgKTtcblx0fSxcblxuXHRfdW50cmFja0NsYXNzZXNFbGVtZW50OiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXHRcdCQuZWFjaCggdGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cCwgZnVuY3Rpb24oIGtleSwgdmFsdWUgKSB7XG5cdFx0XHRpZiAoICQuaW5BcnJheSggZXZlbnQudGFyZ2V0LCB2YWx1ZSApICE9PSAtMSApIHtcblx0XHRcdFx0dGhhdC5jbGFzc2VzRWxlbWVudExvb2t1cFsga2V5IF0gPSAkKCB2YWx1ZS5ub3QoIGV2ZW50LnRhcmdldCApLmdldCgpICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXG5cdFx0dGhpcy5fb2ZmKCAkKCBldmVudC50YXJnZXQgKSApO1xuXHR9LFxuXG5cdF9yZW1vdmVDbGFzczogZnVuY3Rpb24oIGVsZW1lbnQsIGtleXMsIGV4dHJhICkge1xuXHRcdHJldHVybiB0aGlzLl90b2dnbGVDbGFzcyggZWxlbWVudCwga2V5cywgZXh0cmEsIGZhbHNlICk7XG5cdH0sXG5cblx0X2FkZENsYXNzOiBmdW5jdGlvbiggZWxlbWVudCwga2V5cywgZXh0cmEgKSB7XG5cdFx0cmV0dXJuIHRoaXMuX3RvZ2dsZUNsYXNzKCBlbGVtZW50LCBrZXlzLCBleHRyYSwgdHJ1ZSApO1xuXHR9LFxuXG5cdF90b2dnbGVDbGFzczogZnVuY3Rpb24oIGVsZW1lbnQsIGtleXMsIGV4dHJhLCBhZGQgKSB7XG5cdFx0YWRkID0gKCB0eXBlb2YgYWRkID09PSBcImJvb2xlYW5cIiApID8gYWRkIDogZXh0cmE7XG5cdFx0dmFyIHNoaWZ0ID0gKCB0eXBlb2YgZWxlbWVudCA9PT0gXCJzdHJpbmdcIiB8fCBlbGVtZW50ID09PSBudWxsICksXG5cdFx0XHRvcHRpb25zID0ge1xuXHRcdFx0XHRleHRyYTogc2hpZnQgPyBrZXlzIDogZXh0cmEsXG5cdFx0XHRcdGtleXM6IHNoaWZ0ID8gZWxlbWVudCA6IGtleXMsXG5cdFx0XHRcdGVsZW1lbnQ6IHNoaWZ0ID8gdGhpcy5lbGVtZW50IDogZWxlbWVudCxcblx0XHRcdFx0YWRkOiBhZGRcblx0XHRcdH07XG5cdFx0b3B0aW9ucy5lbGVtZW50LnRvZ2dsZUNsYXNzKCB0aGlzLl9jbGFzc2VzKCBvcHRpb25zICksIGFkZCApO1xuXHRcdHJldHVybiB0aGlzO1xuXHR9LFxuXG5cdF9vbjogZnVuY3Rpb24oIHN1cHByZXNzRGlzYWJsZWRDaGVjaywgZWxlbWVudCwgaGFuZGxlcnMgKSB7XG5cdFx0dmFyIGRlbGVnYXRlRWxlbWVudDtcblx0XHR2YXIgaW5zdGFuY2UgPSB0aGlzO1xuXG5cdFx0Ly8gTm8gc3VwcHJlc3NEaXNhYmxlZENoZWNrIGZsYWcsIHNodWZmbGUgYXJndW1lbnRzXG5cdFx0aWYgKCB0eXBlb2Ygc3VwcHJlc3NEaXNhYmxlZENoZWNrICE9PSBcImJvb2xlYW5cIiApIHtcblx0XHRcdGhhbmRsZXJzID0gZWxlbWVudDtcblx0XHRcdGVsZW1lbnQgPSBzdXBwcmVzc0Rpc2FibGVkQ2hlY2s7XG5cdFx0XHRzdXBwcmVzc0Rpc2FibGVkQ2hlY2sgPSBmYWxzZTtcblx0XHR9XG5cblx0XHQvLyBObyBlbGVtZW50IGFyZ3VtZW50LCBzaHVmZmxlIGFuZCB1c2UgdGhpcy5lbGVtZW50XG5cdFx0aWYgKCAhaGFuZGxlcnMgKSB7XG5cdFx0XHRoYW5kbGVycyA9IGVsZW1lbnQ7XG5cdFx0XHRlbGVtZW50ID0gdGhpcy5lbGVtZW50O1xuXHRcdFx0ZGVsZWdhdGVFbGVtZW50ID0gdGhpcy53aWRnZXQoKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0ZWxlbWVudCA9IGRlbGVnYXRlRWxlbWVudCA9ICQoIGVsZW1lbnQgKTtcblx0XHRcdHRoaXMuYmluZGluZ3MgPSB0aGlzLmJpbmRpbmdzLmFkZCggZWxlbWVudCApO1xuXHRcdH1cblxuXHRcdCQuZWFjaCggaGFuZGxlcnMsIGZ1bmN0aW9uKCBldmVudCwgaGFuZGxlciApIHtcblx0XHRcdGZ1bmN0aW9uIGhhbmRsZXJQcm94eSgpIHtcblxuXHRcdFx0XHQvLyBBbGxvdyB3aWRnZXRzIHRvIGN1c3RvbWl6ZSB0aGUgZGlzYWJsZWQgaGFuZGxpbmdcblx0XHRcdFx0Ly8gLSBkaXNhYmxlZCBhcyBhbiBhcnJheSBpbnN0ZWFkIG9mIGJvb2xlYW5cblx0XHRcdFx0Ly8gLSBkaXNhYmxlZCBjbGFzcyBhcyBtZXRob2QgZm9yIGRpc2FibGluZyBpbmRpdmlkdWFsIHBhcnRzXG5cdFx0XHRcdGlmICggIXN1cHByZXNzRGlzYWJsZWRDaGVjayAmJlxuXHRcdFx0XHRcdFx0KCBpbnN0YW5jZS5vcHRpb25zLmRpc2FibGVkID09PSB0cnVlIHx8XG5cdFx0XHRcdFx0XHQkKCB0aGlzICkuaGFzQ2xhc3MoIFwidWktc3RhdGUtZGlzYWJsZWRcIiApICkgKSB7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiAoIHR5cGVvZiBoYW5kbGVyID09PSBcInN0cmluZ1wiID8gaW5zdGFuY2VbIGhhbmRsZXIgXSA6IGhhbmRsZXIgKVxuXHRcdFx0XHRcdC5hcHBseSggaW5zdGFuY2UsIGFyZ3VtZW50cyApO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBDb3B5IHRoZSBndWlkIHNvIGRpcmVjdCB1bmJpbmRpbmcgd29ya3Ncblx0XHRcdGlmICggdHlwZW9mIGhhbmRsZXIgIT09IFwic3RyaW5nXCIgKSB7XG5cdFx0XHRcdGhhbmRsZXJQcm94eS5ndWlkID0gaGFuZGxlci5ndWlkID1cblx0XHRcdFx0XHRoYW5kbGVyLmd1aWQgfHwgaGFuZGxlclByb3h5Lmd1aWQgfHwgJC5ndWlkKys7XG5cdFx0XHR9XG5cblx0XHRcdHZhciBtYXRjaCA9IGV2ZW50Lm1hdGNoKCAvXihbXFx3Oi1dKilcXHMqKC4qKSQvICk7XG5cdFx0XHR2YXIgZXZlbnROYW1lID0gbWF0Y2hbIDEgXSArIGluc3RhbmNlLmV2ZW50TmFtZXNwYWNlO1xuXHRcdFx0dmFyIHNlbGVjdG9yID0gbWF0Y2hbIDIgXTtcblxuXHRcdFx0aWYgKCBzZWxlY3RvciApIHtcblx0XHRcdFx0ZGVsZWdhdGVFbGVtZW50Lm9uKCBldmVudE5hbWUsIHNlbGVjdG9yLCBoYW5kbGVyUHJveHkgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGVsZW1lbnQub24oIGV2ZW50TmFtZSwgaGFuZGxlclByb3h5ICk7XG5cdFx0XHR9XG5cdFx0fSApO1xuXHR9LFxuXG5cdF9vZmY6IGZ1bmN0aW9uKCBlbGVtZW50LCBldmVudE5hbWUgKSB7XG5cdFx0ZXZlbnROYW1lID0gKCBldmVudE5hbWUgfHwgXCJcIiApLnNwbGl0KCBcIiBcIiApLmpvaW4oIHRoaXMuZXZlbnROYW1lc3BhY2UgKyBcIiBcIiApICtcblx0XHRcdHRoaXMuZXZlbnROYW1lc3BhY2U7XG5cdFx0ZWxlbWVudC5vZmYoIGV2ZW50TmFtZSApO1xuXG5cdFx0Ly8gQ2xlYXIgdGhlIHN0YWNrIHRvIGF2b2lkIG1lbW9yeSBsZWFrcyAoIzEwMDU2KVxuXHRcdHRoaXMuYmluZGluZ3MgPSAkKCB0aGlzLmJpbmRpbmdzLm5vdCggZWxlbWVudCApLmdldCgpICk7XG5cdFx0dGhpcy5mb2N1c2FibGUgPSAkKCB0aGlzLmZvY3VzYWJsZS5ub3QoIGVsZW1lbnQgKS5nZXQoKSApO1xuXHRcdHRoaXMuaG92ZXJhYmxlID0gJCggdGhpcy5ob3ZlcmFibGUubm90KCBlbGVtZW50ICkuZ2V0KCkgKTtcblx0fSxcblxuXHRfZGVsYXk6IGZ1bmN0aW9uKCBoYW5kbGVyLCBkZWxheSApIHtcblx0XHRmdW5jdGlvbiBoYW5kbGVyUHJveHkoKSB7XG5cdFx0XHRyZXR1cm4gKCB0eXBlb2YgaGFuZGxlciA9PT0gXCJzdHJpbmdcIiA/IGluc3RhbmNlWyBoYW5kbGVyIF0gOiBoYW5kbGVyIClcblx0XHRcdFx0LmFwcGx5KCBpbnN0YW5jZSwgYXJndW1lbnRzICk7XG5cdFx0fVxuXHRcdHZhciBpbnN0YW5jZSA9IHRoaXM7XG5cdFx0cmV0dXJuIHNldFRpbWVvdXQoIGhhbmRsZXJQcm94eSwgZGVsYXkgfHwgMCApO1xuXHR9LFxuXG5cdF9ob3ZlcmFibGU6IGZ1bmN0aW9uKCBlbGVtZW50ICkge1xuXHRcdHRoaXMuaG92ZXJhYmxlID0gdGhpcy5ob3ZlcmFibGUuYWRkKCBlbGVtZW50ICk7XG5cdFx0dGhpcy5fb24oIGVsZW1lbnQsIHtcblx0XHRcdG1vdXNlZW50ZXI6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0dGhpcy5fYWRkQ2xhc3MoICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSwgbnVsbCwgXCJ1aS1zdGF0ZS1ob3ZlclwiICk7XG5cdFx0XHR9LFxuXHRcdFx0bW91c2VsZWF2ZTogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWhvdmVyXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH0sXG5cblx0X2ZvY3VzYWJsZTogZnVuY3Rpb24oIGVsZW1lbnQgKSB7XG5cdFx0dGhpcy5mb2N1c2FibGUgPSB0aGlzLmZvY3VzYWJsZS5hZGQoIGVsZW1lbnQgKTtcblx0XHR0aGlzLl9vbiggZWxlbWVudCwge1xuXHRcdFx0Zm9jdXNpbjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9hZGRDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWZvY3VzXCIgKTtcblx0XHRcdH0sXG5cdFx0XHRmb2N1c291dDogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggJCggZXZlbnQuY3VycmVudFRhcmdldCApLCBudWxsLCBcInVpLXN0YXRlLWZvY3VzXCIgKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdH0sXG5cblx0X3RyaWdnZXI6IGZ1bmN0aW9uKCB0eXBlLCBldmVudCwgZGF0YSApIHtcblx0XHR2YXIgcHJvcCwgb3JpZztcblx0XHR2YXIgY2FsbGJhY2sgPSB0aGlzLm9wdGlvbnNbIHR5cGUgXTtcblxuXHRcdGRhdGEgPSBkYXRhIHx8IHt9O1xuXHRcdGV2ZW50ID0gJC5FdmVudCggZXZlbnQgKTtcblx0XHRldmVudC50eXBlID0gKCB0eXBlID09PSB0aGlzLndpZGdldEV2ZW50UHJlZml4ID9cblx0XHRcdHR5cGUgOlxuXHRcdFx0dGhpcy53aWRnZXRFdmVudFByZWZpeCArIHR5cGUgKS50b0xvd2VyQ2FzZSgpO1xuXG5cdFx0Ly8gVGhlIG9yaWdpbmFsIGV2ZW50IG1heSBjb21lIGZyb20gYW55IGVsZW1lbnRcblx0XHQvLyBzbyB3ZSBuZWVkIHRvIHJlc2V0IHRoZSB0YXJnZXQgb24gdGhlIG5ldyBldmVudFxuXHRcdGV2ZW50LnRhcmdldCA9IHRoaXMuZWxlbWVudFsgMCBdO1xuXG5cdFx0Ly8gQ29weSBvcmlnaW5hbCBldmVudCBwcm9wZXJ0aWVzIG92ZXIgdG8gdGhlIG5ldyBldmVudFxuXHRcdG9yaWcgPSBldmVudC5vcmlnaW5hbEV2ZW50O1xuXHRcdGlmICggb3JpZyApIHtcblx0XHRcdGZvciAoIHByb3AgaW4gb3JpZyApIHtcblx0XHRcdFx0aWYgKCAhKCBwcm9wIGluIGV2ZW50ICkgKSB7XG5cdFx0XHRcdFx0ZXZlbnRbIHByb3AgXSA9IG9yaWdbIHByb3AgXTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMuZWxlbWVudC50cmlnZ2VyKCBldmVudCwgZGF0YSApO1xuXHRcdHJldHVybiAhKCB0eXBlb2YgY2FsbGJhY2sgPT09IFwiZnVuY3Rpb25cIiAmJlxuXHRcdFx0Y2FsbGJhY2suYXBwbHkoIHRoaXMuZWxlbWVudFsgMCBdLCBbIGV2ZW50IF0uY29uY2F0KCBkYXRhICkgKSA9PT0gZmFsc2UgfHxcblx0XHRcdGV2ZW50LmlzRGVmYXVsdFByZXZlbnRlZCgpICk7XG5cdH1cbn07XG5cbiQuZWFjaCggeyBzaG93OiBcImZhZGVJblwiLCBoaWRlOiBcImZhZGVPdXRcIiB9LCBmdW5jdGlvbiggbWV0aG9kLCBkZWZhdWx0RWZmZWN0ICkge1xuXHQkLldpZGdldC5wcm90b3R5cGVbIFwiX1wiICsgbWV0aG9kIF0gPSBmdW5jdGlvbiggZWxlbWVudCwgb3B0aW9ucywgY2FsbGJhY2sgKSB7XG5cdFx0aWYgKCB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJzdHJpbmdcIiApIHtcblx0XHRcdG9wdGlvbnMgPSB7IGVmZmVjdDogb3B0aW9ucyB9O1xuXHRcdH1cblxuXHRcdHZhciBoYXNPcHRpb25zO1xuXHRcdHZhciBlZmZlY3ROYW1lID0gIW9wdGlvbnMgP1xuXHRcdFx0bWV0aG9kIDpcblx0XHRcdG9wdGlvbnMgPT09IHRydWUgfHwgdHlwZW9mIG9wdGlvbnMgPT09IFwibnVtYmVyXCIgP1xuXHRcdFx0XHRkZWZhdWx0RWZmZWN0IDpcblx0XHRcdFx0b3B0aW9ucy5lZmZlY3QgfHwgZGVmYXVsdEVmZmVjdDtcblxuXHRcdG9wdGlvbnMgPSBvcHRpb25zIHx8IHt9O1xuXHRcdGlmICggdHlwZW9mIG9wdGlvbnMgPT09IFwibnVtYmVyXCIgKSB7XG5cdFx0XHRvcHRpb25zID0geyBkdXJhdGlvbjogb3B0aW9ucyB9O1xuXHRcdH0gZWxzZSBpZiAoIG9wdGlvbnMgPT09IHRydWUgKSB7XG5cdFx0XHRvcHRpb25zID0ge307XG5cdFx0fVxuXG5cdFx0aGFzT3B0aW9ucyA9ICEkLmlzRW1wdHlPYmplY3QoIG9wdGlvbnMgKTtcblx0XHRvcHRpb25zLmNvbXBsZXRlID0gY2FsbGJhY2s7XG5cblx0XHRpZiAoIG9wdGlvbnMuZGVsYXkgKSB7XG5cdFx0XHRlbGVtZW50LmRlbGF5KCBvcHRpb25zLmRlbGF5ICk7XG5cdFx0fVxuXG5cdFx0aWYgKCBoYXNPcHRpb25zICYmICQuZWZmZWN0cyAmJiAkLmVmZmVjdHMuZWZmZWN0WyBlZmZlY3ROYW1lIF0gKSB7XG5cdFx0XHRlbGVtZW50WyBtZXRob2QgXSggb3B0aW9ucyApO1xuXHRcdH0gZWxzZSBpZiAoIGVmZmVjdE5hbWUgIT09IG1ldGhvZCAmJiBlbGVtZW50WyBlZmZlY3ROYW1lIF0gKSB7XG5cdFx0XHRlbGVtZW50WyBlZmZlY3ROYW1lIF0oIG9wdGlvbnMuZHVyYXRpb24sIG9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayApO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRlbGVtZW50LnF1ZXVlKCBmdW5jdGlvbiggbmV4dCApIHtcblx0XHRcdFx0JCggdGhpcyApWyBtZXRob2QgXSgpO1xuXHRcdFx0XHRpZiAoIGNhbGxiYWNrICkge1xuXHRcdFx0XHRcdGNhbGxiYWNrLmNhbGwoIGVsZW1lbnRbIDAgXSApO1xuXHRcdFx0XHR9XG5cdFx0XHRcdG5leHQoKTtcblx0XHRcdH0gKTtcblx0XHR9XG5cdH07XG59ICk7XG5cbnJldHVybiAkLndpZGdldDtcblxufSApO1xuIiwiLyohXG4gKiBqUXVlcnkgVUkgVGFicyAxLjEzLjBcbiAqIGh0dHA6Ly9qcXVlcnl1aS5jb21cbiAqXG4gKiBDb3B5cmlnaHQgalF1ZXJ5IEZvdW5kYXRpb24gYW5kIG90aGVyIGNvbnRyaWJ1dG9yc1xuICogUmVsZWFzZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuICogaHR0cDovL2pxdWVyeS5vcmcvbGljZW5zZVxuICovXG5cbi8vPj5sYWJlbDogVGFic1xuLy8+Pmdyb3VwOiBXaWRnZXRzXG4vLz4+ZGVzY3JpcHRpb246IFRyYW5zZm9ybXMgYSBzZXQgb2YgY29udGFpbmVyIGVsZW1lbnRzIGludG8gYSB0YWIgc3RydWN0dXJlLlxuLy8+PmRvY3M6IGh0dHA6Ly9hcGkuanF1ZXJ5dWkuY29tL3RhYnMvXG4vLz4+ZGVtb3M6IGh0dHA6Ly9qcXVlcnl1aS5jb20vdGFicy9cbi8vPj5jc3Muc3RydWN0dXJlOiAuLi8uLi90aGVtZXMvYmFzZS9jb3JlLmNzc1xuLy8+PmNzcy5zdHJ1Y3R1cmU6IC4uLy4uL3RoZW1lcy9iYXNlL3RhYnMuY3NzXG4vLz4+Y3NzLnRoZW1lOiAuLi8uLi90aGVtZXMvYmFzZS90aGVtZS5jc3NcblxuKCBmdW5jdGlvbiggZmFjdG9yeSApIHtcblx0XCJ1c2Ugc3RyaWN0XCI7XG5cblx0aWYgKCB0eXBlb2YgZGVmaW5lID09PSBcImZ1bmN0aW9uXCIgJiYgZGVmaW5lLmFtZCApIHtcblxuXHRcdC8vIEFNRC4gUmVnaXN0ZXIgYXMgYW4gYW5vbnltb3VzIG1vZHVsZS5cblx0XHRkZWZpbmUoIFtcblx0XHRcdFwianF1ZXJ5XCIsXG5cdFx0XHRcIi4uL2tleWNvZGVcIixcblx0XHRcdFwiLi4vc2FmZS1hY3RpdmUtZWxlbWVudFwiLFxuXHRcdFx0XCIuLi91bmlxdWUtaWRcIixcblx0XHRcdFwiLi4vdmVyc2lvblwiLFxuXHRcdFx0XCIuLi93aWRnZXRcIlxuXHRcdF0sIGZhY3RvcnkgKTtcblx0fSBlbHNlIHtcblxuXHRcdC8vIEJyb3dzZXIgZ2xvYmFsc1xuXHRcdGZhY3RvcnkoIGpRdWVyeSApO1xuXHR9XG59ICkoIGZ1bmN0aW9uKCAkICkge1xuXCJ1c2Ugc3RyaWN0XCI7XG5cbiQud2lkZ2V0KCBcInVpLnRhYnNcIiwge1xuXHR2ZXJzaW9uOiBcIjEuMTMuMFwiLFxuXHRkZWxheTogMzAwLFxuXHRvcHRpb25zOiB7XG5cdFx0YWN0aXZlOiBudWxsLFxuXHRcdGNsYXNzZXM6IHtcblx0XHRcdFwidWktdGFic1wiOiBcInVpLWNvcm5lci1hbGxcIixcblx0XHRcdFwidWktdGFicy1uYXZcIjogXCJ1aS1jb3JuZXItYWxsXCIsXG5cdFx0XHRcInVpLXRhYnMtcGFuZWxcIjogXCJ1aS1jb3JuZXItYm90dG9tXCIsXG5cdFx0XHRcInVpLXRhYnMtdGFiXCI6IFwidWktY29ybmVyLXRvcFwiXG5cdFx0fSxcblx0XHRjb2xsYXBzaWJsZTogZmFsc2UsXG5cdFx0ZXZlbnQ6IFwiY2xpY2tcIixcblx0XHRoZWlnaHRTdHlsZTogXCJjb250ZW50XCIsXG5cdFx0aGlkZTogbnVsbCxcblx0XHRzaG93OiBudWxsLFxuXG5cdFx0Ly8gQ2FsbGJhY2tzXG5cdFx0YWN0aXZhdGU6IG51bGwsXG5cdFx0YmVmb3JlQWN0aXZhdGU6IG51bGwsXG5cdFx0YmVmb3JlTG9hZDogbnVsbCxcblx0XHRsb2FkOiBudWxsXG5cdH0sXG5cblx0X2lzTG9jYWw6ICggZnVuY3Rpb24oKSB7XG5cdFx0dmFyIHJoYXNoID0gLyMuKiQvO1xuXG5cdFx0cmV0dXJuIGZ1bmN0aW9uKCBhbmNob3IgKSB7XG5cdFx0XHR2YXIgYW5jaG9yVXJsLCBsb2NhdGlvblVybDtcblxuXHRcdFx0YW5jaG9yVXJsID0gYW5jaG9yLmhyZWYucmVwbGFjZSggcmhhc2gsIFwiXCIgKTtcblx0XHRcdGxvY2F0aW9uVXJsID0gbG9jYXRpb24uaHJlZi5yZXBsYWNlKCByaGFzaCwgXCJcIiApO1xuXG5cdFx0XHQvLyBEZWNvZGluZyBtYXkgdGhyb3cgYW4gZXJyb3IgaWYgdGhlIFVSTCBpc24ndCBVVEYtOCAoIzk1MTgpXG5cdFx0XHR0cnkge1xuXHRcdFx0XHRhbmNob3JVcmwgPSBkZWNvZGVVUklDb21wb25lbnQoIGFuY2hvclVybCApO1xuXHRcdFx0fSBjYXRjaCAoIGVycm9yICkge31cblx0XHRcdHRyeSB7XG5cdFx0XHRcdGxvY2F0aW9uVXJsID0gZGVjb2RlVVJJQ29tcG9uZW50KCBsb2NhdGlvblVybCApO1xuXHRcdFx0fSBjYXRjaCAoIGVycm9yICkge31cblxuXHRcdFx0cmV0dXJuIGFuY2hvci5oYXNoLmxlbmd0aCA+IDEgJiYgYW5jaG9yVXJsID09PSBsb2NhdGlvblVybDtcblx0XHR9O1xuXHR9ICkoKSxcblxuXHRfY3JlYXRlOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHRvcHRpb25zID0gdGhpcy5vcHRpb25zO1xuXG5cdFx0dGhpcy5ydW5uaW5nID0gZmFsc2U7XG5cblx0XHR0aGlzLl9hZGRDbGFzcyggXCJ1aS10YWJzXCIsIFwidWktd2lkZ2V0IHVpLXdpZGdldC1jb250ZW50XCIgKTtcblx0XHR0aGlzLl90b2dnbGVDbGFzcyggXCJ1aS10YWJzLWNvbGxhcHNpYmxlXCIsIG51bGwsIG9wdGlvbnMuY29sbGFwc2libGUgKTtcblxuXHRcdHRoaXMuX3Byb2Nlc3NUYWJzKCk7XG5cdFx0b3B0aW9ucy5hY3RpdmUgPSB0aGlzLl9pbml0aWFsQWN0aXZlKCk7XG5cblx0XHQvLyBUYWtlIGRpc2FibGluZyB0YWJzIHZpYSBjbGFzcyBhdHRyaWJ1dGUgZnJvbSBIVE1MXG5cdFx0Ly8gaW50byBhY2NvdW50IGFuZCB1cGRhdGUgb3B0aW9uIHByb3Blcmx5LlxuXHRcdGlmICggQXJyYXkuaXNBcnJheSggb3B0aW9ucy5kaXNhYmxlZCApICkge1xuXHRcdFx0b3B0aW9ucy5kaXNhYmxlZCA9ICQudW5pcXVlU29ydCggb3B0aW9ucy5kaXNhYmxlZC5jb25jYXQoXG5cdFx0XHRcdCQubWFwKCB0aGlzLnRhYnMuZmlsdGVyKCBcIi51aS1zdGF0ZS1kaXNhYmxlZFwiICksIGZ1bmN0aW9uKCBsaSApIHtcblx0XHRcdFx0XHRyZXR1cm4gdGhhdC50YWJzLmluZGV4KCBsaSApO1xuXHRcdFx0XHR9IClcblx0XHRcdCkgKS5zb3J0KCk7XG5cdFx0fVxuXG5cdFx0Ly8gQ2hlY2sgZm9yIGxlbmd0aCBhdm9pZHMgZXJyb3Igd2hlbiBpbml0aWFsaXppbmcgZW1wdHkgbGlzdFxuXHRcdGlmICggdGhpcy5vcHRpb25zLmFjdGl2ZSAhPT0gZmFsc2UgJiYgdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdHRoaXMuYWN0aXZlID0gdGhpcy5fZmluZEFjdGl2ZSggb3B0aW9ucy5hY3RpdmUgKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5hY3RpdmUgPSAkKCk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fcmVmcmVzaCgpO1xuXG5cdFx0aWYgKCB0aGlzLmFjdGl2ZS5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLmxvYWQoIG9wdGlvbnMuYWN0aXZlICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9pbml0aWFsQWN0aXZlOiBmdW5jdGlvbigpIHtcblx0XHR2YXIgYWN0aXZlID0gdGhpcy5vcHRpb25zLmFjdGl2ZSxcblx0XHRcdGNvbGxhcHNpYmxlID0gdGhpcy5vcHRpb25zLmNvbGxhcHNpYmxlLFxuXHRcdFx0bG9jYXRpb25IYXNoID0gbG9jYXRpb24uaGFzaC5zdWJzdHJpbmcoIDEgKTtcblxuXHRcdGlmICggYWN0aXZlID09PSBudWxsICkge1xuXG5cdFx0XHQvLyBjaGVjayB0aGUgZnJhZ21lbnQgaWRlbnRpZmllciBpbiB0aGUgVVJMXG5cdFx0XHRpZiAoIGxvY2F0aW9uSGFzaCApIHtcblx0XHRcdFx0dGhpcy50YWJzLmVhY2goIGZ1bmN0aW9uKCBpLCB0YWIgKSB7XG5cdFx0XHRcdFx0aWYgKCAkKCB0YWIgKS5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApID09PSBsb2NhdGlvbkhhc2ggKSB7XG5cdFx0XHRcdFx0XHRhY3RpdmUgPSBpO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXG5cdFx0XHQvLyBDaGVjayBmb3IgYSB0YWIgbWFya2VkIGFjdGl2ZSB2aWEgYSBjbGFzc1xuXHRcdFx0aWYgKCBhY3RpdmUgPT09IG51bGwgKSB7XG5cdFx0XHRcdGFjdGl2ZSA9IHRoaXMudGFicy5pbmRleCggdGhpcy50YWJzLmZpbHRlciggXCIudWktdGFicy1hY3RpdmVcIiApICk7XG5cdFx0XHR9XG5cblx0XHRcdC8vIE5vIGFjdGl2ZSB0YWIsIHNldCB0byBmYWxzZVxuXHRcdFx0aWYgKCBhY3RpdmUgPT09IG51bGwgfHwgYWN0aXZlID09PSAtMSApIHtcblx0XHRcdFx0YWN0aXZlID0gdGhpcy50YWJzLmxlbmd0aCA/IDAgOiBmYWxzZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBIYW5kbGUgbnVtYmVyczogbmVnYXRpdmUsIG91dCBvZiByYW5nZVxuXHRcdGlmICggYWN0aXZlICE9PSBmYWxzZSApIHtcblx0XHRcdGFjdGl2ZSA9IHRoaXMudGFicy5pbmRleCggdGhpcy50YWJzLmVxKCBhY3RpdmUgKSApO1xuXHRcdFx0aWYgKCBhY3RpdmUgPT09IC0xICkge1xuXHRcdFx0XHRhY3RpdmUgPSBjb2xsYXBzaWJsZSA/IGZhbHNlIDogMDtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBEb24ndCBhbGxvdyBjb2xsYXBzaWJsZTogZmFsc2UgYW5kIGFjdGl2ZTogZmFsc2Vcblx0XHRpZiAoICFjb2xsYXBzaWJsZSAmJiBhY3RpdmUgPT09IGZhbHNlICYmIHRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHRhY3RpdmUgPSAwO1xuXHRcdH1cblxuXHRcdHJldHVybiBhY3RpdmU7XG5cdH0sXG5cblx0X2dldENyZWF0ZUV2ZW50RGF0YTogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHtcblx0XHRcdHRhYjogdGhpcy5hY3RpdmUsXG5cdFx0XHRwYW5lbDogIXRoaXMuYWN0aXZlLmxlbmd0aCA/ICQoKSA6IHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0aGlzLmFjdGl2ZSApXG5cdFx0fTtcblx0fSxcblxuXHRfdGFiS2V5ZG93bjogZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdHZhciBmb2N1c2VkVGFiID0gJCggJC51aS5zYWZlQWN0aXZlRWxlbWVudCggdGhpcy5kb2N1bWVudFsgMCBdICkgKS5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdHNlbGVjdGVkSW5kZXggPSB0aGlzLnRhYnMuaW5kZXgoIGZvY3VzZWRUYWIgKSxcblx0XHRcdGdvaW5nRm9yd2FyZCA9IHRydWU7XG5cblx0XHRpZiAoIHRoaXMuX2hhbmRsZVBhZ2VOYXYoIGV2ZW50ICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0c3dpdGNoICggZXZlbnQua2V5Q29kZSApIHtcblx0XHRjYXNlICQudWkua2V5Q29kZS5SSUdIVDpcblx0XHRjYXNlICQudWkua2V5Q29kZS5ET1dOOlxuXHRcdFx0c2VsZWN0ZWRJbmRleCsrO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuVVA6XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuTEVGVDpcblx0XHRcdGdvaW5nRm9yd2FyZCA9IGZhbHNlO1xuXHRcdFx0c2VsZWN0ZWRJbmRleC0tO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuRU5EOlxuXHRcdFx0c2VsZWN0ZWRJbmRleCA9IHRoaXMuYW5jaG9ycy5sZW5ndGggLSAxO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuSE9NRTpcblx0XHRcdHNlbGVjdGVkSW5kZXggPSAwO1xuXHRcdFx0YnJlYWs7XG5cdFx0Y2FzZSAkLnVpLmtleUNvZGUuU1BBQ0U6XG5cblx0XHRcdC8vIEFjdGl2YXRlIG9ubHksIG5vIGNvbGxhcHNpbmdcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRjbGVhclRpbWVvdXQoIHRoaXMuYWN0aXZhdGluZyApO1xuXHRcdFx0dGhpcy5fYWN0aXZhdGUoIHNlbGVjdGVkSW5kZXggKTtcblx0XHRcdHJldHVybjtcblx0XHRjYXNlICQudWkua2V5Q29kZS5FTlRFUjpcblxuXHRcdFx0Ly8gVG9nZ2xlIChjYW5jZWwgZGVsYXllZCBhY3RpdmF0aW9uLCBhbGxvdyBjb2xsYXBzaW5nKVxuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdGNsZWFyVGltZW91dCggdGhpcy5hY3RpdmF0aW5nICk7XG5cblx0XHRcdC8vIERldGVybWluZSBpZiB3ZSBzaG91bGQgY29sbGFwc2Ugb3IgYWN0aXZhdGVcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCBzZWxlY3RlZEluZGV4ID09PSB0aGlzLm9wdGlvbnMuYWN0aXZlID8gZmFsc2UgOiBzZWxlY3RlZEluZGV4ICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0ZGVmYXVsdDpcblx0XHRcdHJldHVybjtcblx0XHR9XG5cblx0XHQvLyBGb2N1cyB0aGUgYXBwcm9wcmlhdGUgdGFiLCBiYXNlZCBvbiB3aGljaCBrZXkgd2FzIHByZXNzZWRcblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdGNsZWFyVGltZW91dCggdGhpcy5hY3RpdmF0aW5nICk7XG5cdFx0c2VsZWN0ZWRJbmRleCA9IHRoaXMuX2ZvY3VzTmV4dFRhYiggc2VsZWN0ZWRJbmRleCwgZ29pbmdGb3J3YXJkICk7XG5cblx0XHQvLyBOYXZpZ2F0aW5nIHdpdGggY29udHJvbC9jb21tYW5kIGtleSB3aWxsIHByZXZlbnQgYXV0b21hdGljIGFjdGl2YXRpb25cblx0XHRpZiAoICFldmVudC5jdHJsS2V5ICYmICFldmVudC5tZXRhS2V5ICkge1xuXG5cdFx0XHQvLyBVcGRhdGUgYXJpYS1zZWxlY3RlZCBpbW1lZGlhdGVseSBzbyB0aGF0IEFUIHRoaW5rIHRoZSB0YWIgaXMgYWxyZWFkeSBzZWxlY3RlZC5cblx0XHRcdC8vIE90aGVyd2lzZSBBVCBtYXkgY29uZnVzZSB0aGUgdXNlciBieSBzdGF0aW5nIHRoYXQgdGhleSBuZWVkIHRvIGFjdGl2YXRlIHRoZSB0YWIsXG5cdFx0XHQvLyBidXQgdGhlIHRhYiB3aWxsIGFscmVhZHkgYmUgYWN0aXZhdGVkIGJ5IHRoZSB0aW1lIHRoZSBhbm5vdW5jZW1lbnQgZmluaXNoZXMuXG5cdFx0XHRmb2N1c2VkVGFiLmF0dHIoIFwiYXJpYS1zZWxlY3RlZFwiLCBcImZhbHNlXCIgKTtcblx0XHRcdHRoaXMudGFicy5lcSggc2VsZWN0ZWRJbmRleCApLmF0dHIoIFwiYXJpYS1zZWxlY3RlZFwiLCBcInRydWVcIiApO1xuXG5cdFx0XHR0aGlzLmFjdGl2YXRpbmcgPSB0aGlzLl9kZWxheSggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHRoaXMub3B0aW9uKCBcImFjdGl2ZVwiLCBzZWxlY3RlZEluZGV4ICk7XG5cdFx0XHR9LCB0aGlzLmRlbGF5ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9wYW5lbEtleWRvd246IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRpZiAoIHRoaXMuX2hhbmRsZVBhZ2VOYXYoIGV2ZW50ICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gQ3RybCt1cCBtb3ZlcyBmb2N1cyB0byB0aGUgY3VycmVudCB0YWJcblx0XHRpZiAoIGV2ZW50LmN0cmxLZXkgJiYgZXZlbnQua2V5Q29kZSA9PT0gJC51aS5rZXlDb2RlLlVQICkge1xuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdHRoaXMuYWN0aXZlLnRyaWdnZXIoIFwiZm9jdXNcIiApO1xuXHRcdH1cblx0fSxcblxuXHQvLyBBbHQrcGFnZSB1cC9kb3duIG1vdmVzIGZvY3VzIHRvIHRoZSBwcmV2aW91cy9uZXh0IHRhYiAoYW5kIGFjdGl2YXRlcylcblx0X2hhbmRsZVBhZ2VOYXY6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRpZiAoIGV2ZW50LmFsdEtleSAmJiBldmVudC5rZXlDb2RlID09PSAkLnVpLmtleUNvZGUuUEFHRV9VUCApIHtcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9mb2N1c05leHRUYWIoIHRoaXMub3B0aW9ucy5hY3RpdmUgLSAxLCBmYWxzZSApICk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0aWYgKCBldmVudC5hbHRLZXkgJiYgZXZlbnQua2V5Q29kZSA9PT0gJC51aS5rZXlDb2RlLlBBR0VfRE9XTiApIHtcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9mb2N1c05leHRUYWIoIHRoaXMub3B0aW9ucy5hY3RpdmUgKyAxLCB0cnVlICkgKTtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0fSxcblxuXHRfZmluZE5leHRUYWI6IGZ1bmN0aW9uKCBpbmRleCwgZ29pbmdGb3J3YXJkICkge1xuXHRcdHZhciBsYXN0VGFiSW5kZXggPSB0aGlzLnRhYnMubGVuZ3RoIC0gMTtcblxuXHRcdGZ1bmN0aW9uIGNvbnN0cmFpbigpIHtcblx0XHRcdGlmICggaW5kZXggPiBsYXN0VGFiSW5kZXggKSB7XG5cdFx0XHRcdGluZGV4ID0gMDtcblx0XHRcdH1cblx0XHRcdGlmICggaW5kZXggPCAwICkge1xuXHRcdFx0XHRpbmRleCA9IGxhc3RUYWJJbmRleDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBpbmRleDtcblx0XHR9XG5cblx0XHR3aGlsZSAoICQuaW5BcnJheSggY29uc3RyYWluKCksIHRoaXMub3B0aW9ucy5kaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdGluZGV4ID0gZ29pbmdGb3J3YXJkID8gaW5kZXggKyAxIDogaW5kZXggLSAxO1xuXHRcdH1cblxuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfZm9jdXNOZXh0VGFiOiBmdW5jdGlvbiggaW5kZXgsIGdvaW5nRm9yd2FyZCApIHtcblx0XHRpbmRleCA9IHRoaXMuX2ZpbmROZXh0VGFiKCBpbmRleCwgZ29pbmdGb3J3YXJkICk7XG5cdFx0dGhpcy50YWJzLmVxKCBpbmRleCApLnRyaWdnZXIoIFwiZm9jdXNcIiApO1xuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfc2V0T3B0aW9uOiBmdW5jdGlvbigga2V5LCB2YWx1ZSApIHtcblx0XHRpZiAoIGtleSA9PT0gXCJhY3RpdmVcIiApIHtcblxuXHRcdFx0Ly8gX2FjdGl2YXRlKCkgd2lsbCBoYW5kbGUgaW52YWxpZCB2YWx1ZXMgYW5kIHVwZGF0ZSB0aGlzLm9wdGlvbnNcblx0XHRcdHRoaXMuX2FjdGl2YXRlKCB2YWx1ZSApO1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdHRoaXMuX3N1cGVyKCBrZXksIHZhbHVlICk7XG5cblx0XHRpZiAoIGtleSA9PT0gXCJjb2xsYXBzaWJsZVwiICkge1xuXHRcdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIFwidWktdGFicy1jb2xsYXBzaWJsZVwiLCBudWxsLCB2YWx1ZSApO1xuXG5cdFx0XHQvLyBTZXR0aW5nIGNvbGxhcHNpYmxlOiBmYWxzZSB3aGlsZSBjb2xsYXBzZWQ7IG9wZW4gZmlyc3QgcGFuZWxcblx0XHRcdGlmICggIXZhbHVlICYmIHRoaXMub3B0aW9ucy5hY3RpdmUgPT09IGZhbHNlICkge1xuXHRcdFx0XHR0aGlzLl9hY3RpdmF0ZSggMCApO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGlmICgga2V5ID09PSBcImV2ZW50XCIgKSB7XG5cdFx0XHR0aGlzLl9zZXR1cEV2ZW50cyggdmFsdWUgKTtcblx0XHR9XG5cblx0XHRpZiAoIGtleSA9PT0gXCJoZWlnaHRTdHlsZVwiICkge1xuXHRcdFx0dGhpcy5fc2V0dXBIZWlnaHRTdHlsZSggdmFsdWUgKTtcblx0XHR9XG5cdH0sXG5cblx0X3Nhbml0aXplU2VsZWN0b3I6IGZ1bmN0aW9uKCBoYXNoICkge1xuXHRcdHJldHVybiBoYXNoID8gaGFzaC5yZXBsYWNlKCAvWyFcIiQlJicoKSorLC5cXC86Ozw9Pj9AXFxbXFxdXFxeYHt8fX5dL2csIFwiXFxcXCQmXCIgKSA6IFwiXCI7XG5cdH0sXG5cblx0cmVmcmVzaDogZnVuY3Rpb24oKSB7XG5cdFx0dmFyIG9wdGlvbnMgPSB0aGlzLm9wdGlvbnMsXG5cdFx0XHRsaXMgPSB0aGlzLnRhYmxpc3QuY2hpbGRyZW4oIFwiOmhhcyhhW2hyZWZdKVwiICk7XG5cblx0XHQvLyBHZXQgZGlzYWJsZWQgdGFicyBmcm9tIGNsYXNzIGF0dHJpYnV0ZSBmcm9tIEhUTUxcblx0XHQvLyB0aGlzIHdpbGwgZ2V0IGNvbnZlcnRlZCB0byBhIGJvb2xlYW4gaWYgbmVlZGVkIGluIF9yZWZyZXNoKClcblx0XHRvcHRpb25zLmRpc2FibGVkID0gJC5tYXAoIGxpcy5maWx0ZXIoIFwiLnVpLXN0YXRlLWRpc2FibGVkXCIgKSwgZnVuY3Rpb24oIHRhYiApIHtcblx0XHRcdHJldHVybiBsaXMuaW5kZXgoIHRhYiApO1xuXHRcdH0gKTtcblxuXHRcdHRoaXMuX3Byb2Nlc3NUYWJzKCk7XG5cblx0XHQvLyBXYXMgY29sbGFwc2VkIG9yIG5vIHRhYnNcblx0XHRpZiAoIG9wdGlvbnMuYWN0aXZlID09PSBmYWxzZSB8fCAhdGhpcy5hbmNob3JzLmxlbmd0aCApIHtcblx0XHRcdG9wdGlvbnMuYWN0aXZlID0gZmFsc2U7XG5cdFx0XHR0aGlzLmFjdGl2ZSA9ICQoKTtcblxuXHRcdC8vIHdhcyBhY3RpdmUsIGJ1dCBhY3RpdmUgdGFiIGlzIGdvbmVcblx0XHR9IGVsc2UgaWYgKCB0aGlzLmFjdGl2ZS5sZW5ndGggJiYgISQuY29udGFpbnMoIHRoaXMudGFibGlzdFsgMCBdLCB0aGlzLmFjdGl2ZVsgMCBdICkgKSB7XG5cblx0XHRcdC8vIGFsbCByZW1haW5pbmcgdGFicyBhcmUgZGlzYWJsZWRcblx0XHRcdGlmICggdGhpcy50YWJzLmxlbmd0aCA9PT0gb3B0aW9ucy5kaXNhYmxlZC5sZW5ndGggKSB7XG5cdFx0XHRcdG9wdGlvbnMuYWN0aXZlID0gZmFsc2U7XG5cdFx0XHRcdHRoaXMuYWN0aXZlID0gJCgpO1xuXG5cdFx0XHQvLyBhY3RpdmF0ZSBwcmV2aW91cyB0YWJcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRoaXMuX2FjdGl2YXRlKCB0aGlzLl9maW5kTmV4dFRhYiggTWF0aC5tYXgoIDAsIG9wdGlvbnMuYWN0aXZlIC0gMSApLCBmYWxzZSApICk7XG5cdFx0XHR9XG5cblx0XHQvLyB3YXMgYWN0aXZlLCBhY3RpdmUgdGFiIHN0aWxsIGV4aXN0c1xuXHRcdH0gZWxzZSB7XG5cblx0XHRcdC8vIG1ha2Ugc3VyZSBhY3RpdmUgaW5kZXggaXMgY29ycmVjdFxuXHRcdFx0b3B0aW9ucy5hY3RpdmUgPSB0aGlzLnRhYnMuaW5kZXgoIHRoaXMuYWN0aXZlICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fcmVmcmVzaCgpO1xuXHR9LFxuXG5cdF9yZWZyZXNoOiBmdW5jdGlvbigpIHtcblx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggdGhpcy5vcHRpb25zLmRpc2FibGVkICk7XG5cdFx0dGhpcy5fc2V0dXBFdmVudHMoIHRoaXMub3B0aW9ucy5ldmVudCApO1xuXHRcdHRoaXMuX3NldHVwSGVpZ2h0U3R5bGUoIHRoaXMub3B0aW9ucy5oZWlnaHRTdHlsZSApO1xuXG5cdFx0dGhpcy50YWJzLm5vdCggdGhpcy5hY3RpdmUgKS5hdHRyKCB7XG5cdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJmYWxzZVwiLFxuXHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwiZmFsc2VcIixcblx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdH0gKTtcblx0XHR0aGlzLnBhbmVscy5ub3QoIHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0aGlzLmFjdGl2ZSApIClcblx0XHRcdC5oaWRlKClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdFwiYXJpYS1oaWRkZW5cIjogXCJ0cnVlXCJcblx0XHRcdH0gKTtcblxuXHRcdC8vIE1ha2Ugc3VyZSBvbmUgdGFiIGlzIGluIHRoZSB0YWIgb3JkZXJcblx0XHRpZiAoICF0aGlzLmFjdGl2ZS5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLnRhYnMuZXEoIDAgKS5hdHRyKCBcInRhYkluZGV4XCIsIDAgKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5hY3RpdmVcblx0XHRcdFx0LmF0dHIoIHtcblx0XHRcdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHRcdFx0XCJhcmlhLWV4cGFuZGVkXCI6IFwidHJ1ZVwiLFxuXHRcdFx0XHRcdHRhYkluZGV4OiAwXG5cdFx0XHRcdH0gKTtcblx0XHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLmFjdGl2ZSwgXCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cdFx0XHR0aGlzLl9nZXRQYW5lbEZvclRhYiggdGhpcy5hY3RpdmUgKVxuXHRcdFx0XHQuc2hvdygpXG5cdFx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdFx0XCJhcmlhLWhpZGRlblwiOiBcImZhbHNlXCJcblx0XHRcdFx0fSApO1xuXHRcdH1cblx0fSxcblxuXHRfcHJvY2Vzc1RhYnM6IGZ1bmN0aW9uKCkge1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdHByZXZUYWJzID0gdGhpcy50YWJzLFxuXHRcdFx0cHJldkFuY2hvcnMgPSB0aGlzLmFuY2hvcnMsXG5cdFx0XHRwcmV2UGFuZWxzID0gdGhpcy5wYW5lbHM7XG5cblx0XHR0aGlzLnRhYmxpc3QgPSB0aGlzLl9nZXRMaXN0KCkuYXR0ciggXCJyb2xlXCIsIFwidGFibGlzdFwiICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMudGFibGlzdCwgXCJ1aS10YWJzLW5hdlwiLFxuXHRcdFx0XCJ1aS1oZWxwZXItcmVzZXQgdWktaGVscGVyLWNsZWFyZml4IHVpLXdpZGdldC1oZWFkZXJcIiApO1xuXG5cdFx0Ly8gUHJldmVudCB1c2VycyBmcm9tIGZvY3VzaW5nIGRpc2FibGVkIHRhYnMgdmlhIGNsaWNrXG5cdFx0dGhpcy50YWJsaXN0XG5cdFx0XHQub24oIFwibW91c2Vkb3duXCIgKyB0aGlzLmV2ZW50TmFtZXNwYWNlLCBcIj4gbGlcIiwgZnVuY3Rpb24oIGV2ZW50ICkge1xuXHRcdFx0XHRpZiAoICQoIHRoaXMgKS5pcyggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApICkge1xuXHRcdFx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRcdH1cblx0XHRcdH0gKVxuXG5cdFx0XHQvLyBTdXBwb3J0OiBJRSA8OVxuXHRcdFx0Ly8gUHJldmVudGluZyB0aGUgZGVmYXVsdCBhY3Rpb24gaW4gbW91c2Vkb3duIGRvZXNuJ3QgcHJldmVudCBJRVxuXHRcdFx0Ly8gZnJvbSBmb2N1c2luZyB0aGUgZWxlbWVudCwgc28gaWYgdGhlIGFuY2hvciBnZXRzIGZvY3VzZWQsIGJsdXIuXG5cdFx0XHQvLyBXZSBkb24ndCBoYXZlIHRvIHdvcnJ5IGFib3V0IGZvY3VzaW5nIHRoZSBwcmV2aW91c2x5IGZvY3VzZWRcblx0XHRcdC8vIGVsZW1lbnQgc2luY2UgY2xpY2tpbmcgb24gYSBub24tZm9jdXNhYmxlIGVsZW1lbnQgc2hvdWxkIGZvY3VzXG5cdFx0XHQvLyB0aGUgYm9keSBhbnl3YXkuXG5cdFx0XHQub24oIFwiZm9jdXNcIiArIHRoaXMuZXZlbnROYW1lc3BhY2UsIFwiLnVpLXRhYnMtYW5jaG9yXCIsIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRpZiAoICQoIHRoaXMgKS5jbG9zZXN0KCBcImxpXCIgKS5pcyggXCIudWktc3RhdGUtZGlzYWJsZWRcIiApICkge1xuXHRcdFx0XHRcdHRoaXMuYmx1cigpO1xuXHRcdFx0XHR9XG5cdFx0XHR9ICk7XG5cblx0XHR0aGlzLnRhYnMgPSB0aGlzLnRhYmxpc3QuZmluZCggXCI+IGxpOmhhcyhhW2hyZWZdKVwiIClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdHJvbGU6IFwidGFiXCIsXG5cdFx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdFx0fSApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLnRhYnMsIFwidWktdGFicy10YWJcIiwgXCJ1aS1zdGF0ZS1kZWZhdWx0XCIgKTtcblxuXHRcdHRoaXMuYW5jaG9ycyA9IHRoaXMudGFicy5tYXAoIGZ1bmN0aW9uKCkge1xuXHRcdFx0cmV0dXJuICQoIFwiYVwiLCB0aGlzIClbIDAgXTtcblx0XHR9IClcblx0XHRcdC5hdHRyKCB7XG5cdFx0XHRcdHRhYkluZGV4OiAtMVxuXHRcdFx0fSApO1xuXHRcdHRoaXMuX2FkZENsYXNzKCB0aGlzLmFuY2hvcnMsIFwidWktdGFicy1hbmNob3JcIiApO1xuXG5cdFx0dGhpcy5wYW5lbHMgPSAkKCk7XG5cblx0XHR0aGlzLmFuY2hvcnMuZWFjaCggZnVuY3Rpb24oIGksIGFuY2hvciApIHtcblx0XHRcdHZhciBzZWxlY3RvciwgcGFuZWwsIHBhbmVsSWQsXG5cdFx0XHRcdGFuY2hvcklkID0gJCggYW5jaG9yICkudW5pcXVlSWQoKS5hdHRyKCBcImlkXCIgKSxcblx0XHRcdFx0dGFiID0gJCggYW5jaG9yICkuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdG9yaWdpbmFsQXJpYUNvbnRyb2xzID0gdGFiLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICk7XG5cblx0XHRcdC8vIElubGluZSB0YWJcblx0XHRcdGlmICggdGhhdC5faXNMb2NhbCggYW5jaG9yICkgKSB7XG5cdFx0XHRcdHNlbGVjdG9yID0gYW5jaG9yLmhhc2g7XG5cdFx0XHRcdHBhbmVsSWQgPSBzZWxlY3Rvci5zdWJzdHJpbmcoIDEgKTtcblx0XHRcdFx0cGFuZWwgPSB0aGF0LmVsZW1lbnQuZmluZCggdGhhdC5fc2FuaXRpemVTZWxlY3Rvciggc2VsZWN0b3IgKSApO1xuXG5cdFx0XHQvLyByZW1vdGUgdGFiXG5cdFx0XHR9IGVsc2Uge1xuXG5cdFx0XHRcdC8vIElmIHRoZSB0YWIgZG9lc24ndCBhbHJlYWR5IGhhdmUgYXJpYS1jb250cm9scyxcblx0XHRcdFx0Ly8gZ2VuZXJhdGUgYW4gaWQgYnkgdXNpbmcgYSB0aHJvdy1hd2F5IGVsZW1lbnRcblx0XHRcdFx0cGFuZWxJZCA9IHRhYi5hdHRyKCBcImFyaWEtY29udHJvbHNcIiApIHx8ICQoIHt9ICkudW5pcXVlSWQoKVsgMCBdLmlkO1xuXHRcdFx0XHRzZWxlY3RvciA9IFwiI1wiICsgcGFuZWxJZDtcblx0XHRcdFx0cGFuZWwgPSB0aGF0LmVsZW1lbnQuZmluZCggc2VsZWN0b3IgKTtcblx0XHRcdFx0aWYgKCAhcGFuZWwubGVuZ3RoICkge1xuXHRcdFx0XHRcdHBhbmVsID0gdGhhdC5fY3JlYXRlUGFuZWwoIHBhbmVsSWQgKTtcblx0XHRcdFx0XHRwYW5lbC5pbnNlcnRBZnRlciggdGhhdC5wYW5lbHNbIGkgLSAxIF0gfHwgdGhhdC50YWJsaXN0ICk7XG5cdFx0XHRcdH1cblx0XHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWxpdmVcIiwgXCJwb2xpdGVcIiApO1xuXHRcdFx0fVxuXG5cdFx0XHRpZiAoIHBhbmVsLmxlbmd0aCApIHtcblx0XHRcdFx0dGhhdC5wYW5lbHMgPSB0aGF0LnBhbmVscy5hZGQoIHBhbmVsICk7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIG9yaWdpbmFsQXJpYUNvbnRyb2xzICkge1xuXHRcdFx0XHR0YWIuZGF0YSggXCJ1aS10YWJzLWFyaWEtY29udHJvbHNcIiwgb3JpZ2luYWxBcmlhQ29udHJvbHMgKTtcblx0XHRcdH1cblx0XHRcdHRhYi5hdHRyKCB7XG5cdFx0XHRcdFwiYXJpYS1jb250cm9sc1wiOiBwYW5lbElkLFxuXHRcdFx0XHRcImFyaWEtbGFiZWxsZWRieVwiOiBhbmNob3JJZFxuXHRcdFx0fSApO1xuXHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWxhYmVsbGVkYnlcIiwgYW5jaG9ySWQgKTtcblx0XHR9ICk7XG5cblx0XHR0aGlzLnBhbmVscy5hdHRyKCBcInJvbGVcIiwgXCJ0YWJwYW5lbFwiICk7XG5cdFx0dGhpcy5fYWRkQ2xhc3MoIHRoaXMucGFuZWxzLCBcInVpLXRhYnMtcGFuZWxcIiwgXCJ1aS13aWRnZXQtY29udGVudFwiICk7XG5cblx0XHQvLyBBdm9pZCBtZW1vcnkgbGVha3MgKCMxMDA1Nilcblx0XHRpZiAoIHByZXZUYWJzICkge1xuXHRcdFx0dGhpcy5fb2ZmKCBwcmV2VGFicy5ub3QoIHRoaXMudGFicyApICk7XG5cdFx0XHR0aGlzLl9vZmYoIHByZXZBbmNob3JzLm5vdCggdGhpcy5hbmNob3JzICkgKTtcblx0XHRcdHRoaXMuX29mZiggcHJldlBhbmVscy5ub3QoIHRoaXMucGFuZWxzICkgKTtcblx0XHR9XG5cdH0sXG5cblx0Ly8gQWxsb3cgb3ZlcnJpZGluZyBob3cgdG8gZmluZCB0aGUgbGlzdCBmb3IgcmFyZSB1c2FnZSBzY2VuYXJpb3MgKCM3NzE1KVxuXHRfZ2V0TGlzdDogZnVuY3Rpb24oKSB7XG5cdFx0cmV0dXJuIHRoaXMudGFibGlzdCB8fCB0aGlzLmVsZW1lbnQuZmluZCggXCJvbCwgdWxcIiApLmVxKCAwICk7XG5cdH0sXG5cblx0X2NyZWF0ZVBhbmVsOiBmdW5jdGlvbiggaWQgKSB7XG5cdFx0cmV0dXJuICQoIFwiPGRpdj5cIiApXG5cdFx0XHQuYXR0ciggXCJpZFwiLCBpZCApXG5cdFx0XHQuZGF0YSggXCJ1aS10YWJzLWRlc3Ryb3lcIiwgdHJ1ZSApO1xuXHR9LFxuXG5cdF9zZXRPcHRpb25EaXNhYmxlZDogZnVuY3Rpb24oIGRpc2FibGVkICkge1xuXHRcdHZhciBjdXJyZW50SXRlbSwgbGksIGk7XG5cblx0XHRpZiAoIEFycmF5LmlzQXJyYXkoIGRpc2FibGVkICkgKSB7XG5cdFx0XHRpZiAoICFkaXNhYmxlZC5sZW5ndGggKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gZmFsc2U7XG5cdFx0XHR9IGVsc2UgaWYgKCBkaXNhYmxlZC5sZW5ndGggPT09IHRoaXMuYW5jaG9ycy5sZW5ndGggKSB7XG5cdFx0XHRcdGRpc2FibGVkID0gdHJ1ZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHQvLyBEaXNhYmxlIHRhYnNcblx0XHRmb3IgKCBpID0gMDsgKCBsaSA9IHRoaXMudGFic1sgaSBdICk7IGkrKyApIHtcblx0XHRcdGN1cnJlbnRJdGVtID0gJCggbGkgKTtcblx0XHRcdGlmICggZGlzYWJsZWQgPT09IHRydWUgfHwgJC5pbkFycmF5KCBpLCBkaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdFx0Y3VycmVudEl0ZW0uYXR0ciggXCJhcmlhLWRpc2FibGVkXCIsIFwidHJ1ZVwiICk7XG5cdFx0XHRcdHRoaXMuX2FkZENsYXNzKCBjdXJyZW50SXRlbSwgbnVsbCwgXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRjdXJyZW50SXRlbS5yZW1vdmVBdHRyKCBcImFyaWEtZGlzYWJsZWRcIiApO1xuXHRcdFx0XHR0aGlzLl9yZW1vdmVDbGFzcyggY3VycmVudEl0ZW0sIG51bGwsIFwidWktc3RhdGUtZGlzYWJsZWRcIiApO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdHRoaXMub3B0aW9ucy5kaXNhYmxlZCA9IGRpc2FibGVkO1xuXG5cdFx0dGhpcy5fdG9nZ2xlQ2xhc3MoIHRoaXMud2lkZ2V0KCksIHRoaXMud2lkZ2V0RnVsbE5hbWUgKyBcIi1kaXNhYmxlZFwiLCBudWxsLFxuXHRcdFx0ZGlzYWJsZWQgPT09IHRydWUgKTtcblx0fSxcblxuXHRfc2V0dXBFdmVudHM6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHR2YXIgZXZlbnRzID0ge307XG5cdFx0aWYgKCBldmVudCApIHtcblx0XHRcdCQuZWFjaCggZXZlbnQuc3BsaXQoIFwiIFwiICksIGZ1bmN0aW9uKCBpbmRleCwgZXZlbnROYW1lICkge1xuXHRcdFx0XHRldmVudHNbIGV2ZW50TmFtZSBdID0gXCJfZXZlbnRIYW5kbGVyXCI7XG5cdFx0XHR9ICk7XG5cdFx0fVxuXG5cdFx0dGhpcy5fb2ZmKCB0aGlzLmFuY2hvcnMuYWRkKCB0aGlzLnRhYnMgKS5hZGQoIHRoaXMucGFuZWxzICkgKTtcblxuXHRcdC8vIEFsd2F5cyBwcmV2ZW50IHRoZSBkZWZhdWx0IGFjdGlvbiwgZXZlbiB3aGVuIGRpc2FibGVkXG5cdFx0dGhpcy5fb24oIHRydWUsIHRoaXMuYW5jaG9ycywge1xuXHRcdFx0Y2xpY2s6IGZ1bmN0aW9uKCBldmVudCApIHtcblx0XHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdH1cblx0XHR9ICk7XG5cdFx0dGhpcy5fb24oIHRoaXMuYW5jaG9ycywgZXZlbnRzICk7XG5cdFx0dGhpcy5fb24oIHRoaXMudGFicywgeyBrZXlkb3duOiBcIl90YWJLZXlkb3duXCIgfSApO1xuXHRcdHRoaXMuX29uKCB0aGlzLnBhbmVscywgeyBrZXlkb3duOiBcIl9wYW5lbEtleWRvd25cIiB9ICk7XG5cblx0XHR0aGlzLl9mb2N1c2FibGUoIHRoaXMudGFicyApO1xuXHRcdHRoaXMuX2hvdmVyYWJsZSggdGhpcy50YWJzICk7XG5cdH0sXG5cblx0X3NldHVwSGVpZ2h0U3R5bGU6IGZ1bmN0aW9uKCBoZWlnaHRTdHlsZSApIHtcblx0XHR2YXIgbWF4SGVpZ2h0LFxuXHRcdFx0cGFyZW50ID0gdGhpcy5lbGVtZW50LnBhcmVudCgpO1xuXG5cdFx0aWYgKCBoZWlnaHRTdHlsZSA9PT0gXCJmaWxsXCIgKSB7XG5cdFx0XHRtYXhIZWlnaHQgPSBwYXJlbnQuaGVpZ2h0KCk7XG5cdFx0XHRtYXhIZWlnaHQgLT0gdGhpcy5lbGVtZW50Lm91dGVySGVpZ2h0KCkgLSB0aGlzLmVsZW1lbnQuaGVpZ2h0KCk7XG5cblx0XHRcdHRoaXMuZWxlbWVudC5zaWJsaW5ncyggXCI6dmlzaWJsZVwiICkuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdHZhciBlbGVtID0gJCggdGhpcyApLFxuXHRcdFx0XHRcdHBvc2l0aW9uID0gZWxlbS5jc3MoIFwicG9zaXRpb25cIiApO1xuXG5cdFx0XHRcdGlmICggcG9zaXRpb24gPT09IFwiYWJzb2x1dGVcIiB8fCBwb3NpdGlvbiA9PT0gXCJmaXhlZFwiICkge1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRtYXhIZWlnaHQgLT0gZWxlbS5vdXRlckhlaWdodCggdHJ1ZSApO1xuXHRcdFx0fSApO1xuXG5cdFx0XHR0aGlzLmVsZW1lbnQuY2hpbGRyZW4oKS5ub3QoIHRoaXMucGFuZWxzICkuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdG1heEhlaWdodCAtPSAkKCB0aGlzICkub3V0ZXJIZWlnaHQoIHRydWUgKTtcblx0XHRcdH0gKTtcblxuXHRcdFx0dGhpcy5wYW5lbHMuZWFjaCggZnVuY3Rpb24oKSB7XG5cdFx0XHRcdCQoIHRoaXMgKS5oZWlnaHQoIE1hdGgubWF4KCAwLCBtYXhIZWlnaHQgLVxuXHRcdFx0XHRcdCQoIHRoaXMgKS5pbm5lckhlaWdodCgpICsgJCggdGhpcyApLmhlaWdodCgpICkgKTtcblx0XHRcdH0gKVxuXHRcdFx0XHQuY3NzKCBcIm92ZXJmbG93XCIsIFwiYXV0b1wiICk7XG5cdFx0fSBlbHNlIGlmICggaGVpZ2h0U3R5bGUgPT09IFwiYXV0b1wiICkge1xuXHRcdFx0bWF4SGVpZ2h0ID0gMDtcblx0XHRcdHRoaXMucGFuZWxzLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRtYXhIZWlnaHQgPSBNYXRoLm1heCggbWF4SGVpZ2h0LCAkKCB0aGlzICkuaGVpZ2h0KCBcIlwiICkuaGVpZ2h0KCkgKTtcblx0XHRcdH0gKS5oZWlnaHQoIG1heEhlaWdodCApO1xuXHRcdH1cblx0fSxcblxuXHRfZXZlbnRIYW5kbGVyOiBmdW5jdGlvbiggZXZlbnQgKSB7XG5cdFx0dmFyIG9wdGlvbnMgPSB0aGlzLm9wdGlvbnMsXG5cdFx0XHRhY3RpdmUgPSB0aGlzLmFjdGl2ZSxcblx0XHRcdGFuY2hvciA9ICQoIGV2ZW50LmN1cnJlbnRUYXJnZXQgKSxcblx0XHRcdHRhYiA9IGFuY2hvci5jbG9zZXN0KCBcImxpXCIgKSxcblx0XHRcdGNsaWNrZWRJc0FjdGl2ZSA9IHRhYlsgMCBdID09PSBhY3RpdmVbIDAgXSxcblx0XHRcdGNvbGxhcHNpbmcgPSBjbGlja2VkSXNBY3RpdmUgJiYgb3B0aW9ucy5jb2xsYXBzaWJsZSxcblx0XHRcdHRvU2hvdyA9IGNvbGxhcHNpbmcgPyAkKCkgOiB0aGlzLl9nZXRQYW5lbEZvclRhYiggdGFiICksXG5cdFx0XHR0b0hpZGUgPSAhYWN0aXZlLmxlbmd0aCA/ICQoKSA6IHRoaXMuX2dldFBhbmVsRm9yVGFiKCBhY3RpdmUgKSxcblx0XHRcdGV2ZW50RGF0YSA9IHtcblx0XHRcdFx0b2xkVGFiOiBhY3RpdmUsXG5cdFx0XHRcdG9sZFBhbmVsOiB0b0hpZGUsXG5cdFx0XHRcdG5ld1RhYjogY29sbGFwc2luZyA/ICQoKSA6IHRhYixcblx0XHRcdFx0bmV3UGFuZWw6IHRvU2hvd1xuXHRcdFx0fTtcblxuXHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cblx0XHRpZiAoIHRhYi5oYXNDbGFzcyggXCJ1aS1zdGF0ZS1kaXNhYmxlZFwiICkgfHxcblxuXHRcdFx0XHQvLyB0YWIgaXMgYWxyZWFkeSBsb2FkaW5nXG5cdFx0XHRcdHRhYi5oYXNDbGFzcyggXCJ1aS10YWJzLWxvYWRpbmdcIiApIHx8XG5cblx0XHRcdFx0Ly8gY2FuJ3Qgc3dpdGNoIGR1cm5pbmcgYW4gYW5pbWF0aW9uXG5cdFx0XHRcdHRoaXMucnVubmluZyB8fFxuXG5cdFx0XHRcdC8vIGNsaWNrIG9uIGFjdGl2ZSBoZWFkZXIsIGJ1dCBub3QgY29sbGFwc2libGVcblx0XHRcdFx0KCBjbGlja2VkSXNBY3RpdmUgJiYgIW9wdGlvbnMuY29sbGFwc2libGUgKSB8fFxuXG5cdFx0XHRcdC8vIGFsbG93IGNhbmNlbGluZyBhY3RpdmF0aW9uXG5cdFx0XHRcdCggdGhpcy5fdHJpZ2dlciggXCJiZWZvcmVBY3RpdmF0ZVwiLCBldmVudCwgZXZlbnREYXRhICkgPT09IGZhbHNlICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0b3B0aW9ucy5hY3RpdmUgPSBjb2xsYXBzaW5nID8gZmFsc2UgOiB0aGlzLnRhYnMuaW5kZXgoIHRhYiApO1xuXG5cdFx0dGhpcy5hY3RpdmUgPSBjbGlja2VkSXNBY3RpdmUgPyAkKCkgOiB0YWI7XG5cdFx0aWYgKCB0aGlzLnhociApIHtcblx0XHRcdHRoaXMueGhyLmFib3J0KCk7XG5cdFx0fVxuXG5cdFx0aWYgKCAhdG9IaWRlLmxlbmd0aCAmJiAhdG9TaG93Lmxlbmd0aCApIHtcblx0XHRcdCQuZXJyb3IoIFwialF1ZXJ5IFVJIFRhYnM6IE1pc21hdGNoaW5nIGZyYWdtZW50IGlkZW50aWZpZXIuXCIgKTtcblx0XHR9XG5cblx0XHRpZiAoIHRvU2hvdy5sZW5ndGggKSB7XG5cdFx0XHR0aGlzLmxvYWQoIHRoaXMudGFicy5pbmRleCggdGFiICksIGV2ZW50ICk7XG5cdFx0fVxuXHRcdHRoaXMuX3RvZ2dsZSggZXZlbnQsIGV2ZW50RGF0YSApO1xuXHR9LFxuXG5cdC8vIEhhbmRsZXMgc2hvdy9oaWRlIGZvciBzZWxlY3RpbmcgdGFic1xuXHRfdG9nZ2xlOiBmdW5jdGlvbiggZXZlbnQsIGV2ZW50RGF0YSApIHtcblx0XHR2YXIgdGhhdCA9IHRoaXMsXG5cdFx0XHR0b1Nob3cgPSBldmVudERhdGEubmV3UGFuZWwsXG5cdFx0XHR0b0hpZGUgPSBldmVudERhdGEub2xkUGFuZWw7XG5cblx0XHR0aGlzLnJ1bm5pbmcgPSB0cnVlO1xuXG5cdFx0ZnVuY3Rpb24gY29tcGxldGUoKSB7XG5cdFx0XHR0aGF0LnJ1bm5pbmcgPSBmYWxzZTtcblx0XHRcdHRoYXQuX3RyaWdnZXIoIFwiYWN0aXZhdGVcIiwgZXZlbnQsIGV2ZW50RGF0YSApO1xuXHRcdH1cblxuXHRcdGZ1bmN0aW9uIHNob3coKSB7XG5cdFx0XHR0aGF0Ll9hZGRDbGFzcyggZXZlbnREYXRhLm5ld1RhYi5jbG9zZXN0KCBcImxpXCIgKSwgXCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cblx0XHRcdGlmICggdG9TaG93Lmxlbmd0aCAmJiB0aGF0Lm9wdGlvbnMuc2hvdyApIHtcblx0XHRcdFx0dGhhdC5fc2hvdyggdG9TaG93LCB0aGF0Lm9wdGlvbnMuc2hvdywgY29tcGxldGUgKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHRvU2hvdy5zaG93KCk7XG5cdFx0XHRcdGNvbXBsZXRlKCk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gU3RhcnQgb3V0IGJ5IGhpZGluZywgdGhlbiBzaG93aW5nLCB0aGVuIGNvbXBsZXRpbmdcblx0XHRpZiAoIHRvSGlkZS5sZW5ndGggJiYgdGhpcy5vcHRpb25zLmhpZGUgKSB7XG5cdFx0XHR0aGlzLl9oaWRlKCB0b0hpZGUsIHRoaXMub3B0aW9ucy5oaWRlLCBmdW5jdGlvbigpIHtcblx0XHRcdFx0dGhhdC5fcmVtb3ZlQ2xhc3MoIGV2ZW50RGF0YS5vbGRUYWIuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdFx0XCJ1aS10YWJzLWFjdGl2ZVwiLCBcInVpLXN0YXRlLWFjdGl2ZVwiICk7XG5cdFx0XHRcdHNob3coKTtcblx0XHRcdH0gKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0dGhpcy5fcmVtb3ZlQ2xhc3MoIGV2ZW50RGF0YS5vbGRUYWIuY2xvc2VzdCggXCJsaVwiICksXG5cdFx0XHRcdFwidWktdGFicy1hY3RpdmVcIiwgXCJ1aS1zdGF0ZS1hY3RpdmVcIiApO1xuXHRcdFx0dG9IaWRlLmhpZGUoKTtcblx0XHRcdHNob3coKTtcblx0XHR9XG5cblx0XHR0b0hpZGUuYXR0ciggXCJhcmlhLWhpZGRlblwiLCBcInRydWVcIiApO1xuXHRcdGV2ZW50RGF0YS5vbGRUYWIuYXR0cigge1xuXHRcdFx0XCJhcmlhLXNlbGVjdGVkXCI6IFwiZmFsc2VcIixcblx0XHRcdFwiYXJpYS1leHBhbmRlZFwiOiBcImZhbHNlXCJcblx0XHR9ICk7XG5cblx0XHQvLyBJZiB3ZSdyZSBzd2l0Y2hpbmcgdGFicywgcmVtb3ZlIHRoZSBvbGQgdGFiIGZyb20gdGhlIHRhYiBvcmRlci5cblx0XHQvLyBJZiB3ZSdyZSBvcGVuaW5nIGZyb20gY29sbGFwc2VkIHN0YXRlLCByZW1vdmUgdGhlIHByZXZpb3VzIHRhYiBmcm9tIHRoZSB0YWIgb3JkZXIuXG5cdFx0Ly8gSWYgd2UncmUgY29sbGFwc2luZywgdGhlbiBrZWVwIHRoZSBjb2xsYXBzaW5nIHRhYiBpbiB0aGUgdGFiIG9yZGVyLlxuXHRcdGlmICggdG9TaG93Lmxlbmd0aCAmJiB0b0hpZGUubGVuZ3RoICkge1xuXHRcdFx0ZXZlbnREYXRhLm9sZFRhYi5hdHRyKCBcInRhYkluZGV4XCIsIC0xICk7XG5cdFx0fSBlbHNlIGlmICggdG9TaG93Lmxlbmd0aCApIHtcblx0XHRcdHRoaXMudGFicy5maWx0ZXIoIGZ1bmN0aW9uKCkge1xuXHRcdFx0XHRyZXR1cm4gJCggdGhpcyApLmF0dHIoIFwidGFiSW5kZXhcIiApID09PSAwO1xuXHRcdFx0fSApXG5cdFx0XHRcdC5hdHRyKCBcInRhYkluZGV4XCIsIC0xICk7XG5cdFx0fVxuXG5cdFx0dG9TaG93LmF0dHIoIFwiYXJpYS1oaWRkZW5cIiwgXCJmYWxzZVwiICk7XG5cdFx0ZXZlbnREYXRhLm5ld1RhYi5hdHRyKCB7XG5cdFx0XHRcImFyaWEtc2VsZWN0ZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHRcImFyaWEtZXhwYW5kZWRcIjogXCJ0cnVlXCIsXG5cdFx0XHR0YWJJbmRleDogMFxuXHRcdH0gKTtcblx0fSxcblxuXHRfYWN0aXZhdGU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHR2YXIgYW5jaG9yLFxuXHRcdFx0YWN0aXZlID0gdGhpcy5fZmluZEFjdGl2ZSggaW5kZXggKTtcblxuXHRcdC8vIFRyeWluZyB0byBhY3RpdmF0ZSB0aGUgYWxyZWFkeSBhY3RpdmUgcGFuZWxcblx0XHRpZiAoIGFjdGl2ZVsgMCBdID09PSB0aGlzLmFjdGl2ZVsgMCBdICkge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblxuXHRcdC8vIFRyeWluZyB0byBjb2xsYXBzZSwgc2ltdWxhdGUgYSBjbGljayBvbiB0aGUgY3VycmVudCBhY3RpdmUgaGVhZGVyXG5cdFx0aWYgKCAhYWN0aXZlLmxlbmd0aCApIHtcblx0XHRcdGFjdGl2ZSA9IHRoaXMuYWN0aXZlO1xuXHRcdH1cblxuXHRcdGFuY2hvciA9IGFjdGl2ZS5maW5kKCBcIi51aS10YWJzLWFuY2hvclwiIClbIDAgXTtcblx0XHR0aGlzLl9ldmVudEhhbmRsZXIoIHtcblx0XHRcdHRhcmdldDogYW5jaG9yLFxuXHRcdFx0Y3VycmVudFRhcmdldDogYW5jaG9yLFxuXHRcdFx0cHJldmVudERlZmF1bHQ6ICQubm9vcFxuXHRcdH0gKTtcblx0fSxcblxuXHRfZmluZEFjdGl2ZTogZnVuY3Rpb24oIGluZGV4ICkge1xuXHRcdHJldHVybiBpbmRleCA9PT0gZmFsc2UgPyAkKCkgOiB0aGlzLnRhYnMuZXEoIGluZGV4ICk7XG5cdH0sXG5cblx0X2dldEluZGV4OiBmdW5jdGlvbiggaW5kZXggKSB7XG5cblx0XHQvLyBtZXRhLWZ1bmN0aW9uIHRvIGdpdmUgdXNlcnMgb3B0aW9uIHRvIHByb3ZpZGUgYSBocmVmIHN0cmluZyBpbnN0ZWFkIG9mIGEgbnVtZXJpY2FsIGluZGV4LlxuXHRcdGlmICggdHlwZW9mIGluZGV4ID09PSBcInN0cmluZ1wiICkge1xuXHRcdFx0aW5kZXggPSB0aGlzLmFuY2hvcnMuaW5kZXgoIHRoaXMuYW5jaG9ycy5maWx0ZXIoIFwiW2hyZWYkPSdcIiArXG5cdFx0XHRcdCQuZXNjYXBlU2VsZWN0b3IoIGluZGV4ICkgKyBcIiddXCIgKSApO1xuXHRcdH1cblxuXHRcdHJldHVybiBpbmRleDtcblx0fSxcblxuXHRfZGVzdHJveTogZnVuY3Rpb24oKSB7XG5cdFx0aWYgKCB0aGlzLnhociApIHtcblx0XHRcdHRoaXMueGhyLmFib3J0KCk7XG5cdFx0fVxuXG5cdFx0dGhpcy50YWJsaXN0XG5cdFx0XHQucmVtb3ZlQXR0ciggXCJyb2xlXCIgKVxuXHRcdFx0Lm9mZiggdGhpcy5ldmVudE5hbWVzcGFjZSApO1xuXG5cdFx0dGhpcy5hbmNob3JzXG5cdFx0XHQucmVtb3ZlQXR0ciggXCJyb2xlIHRhYkluZGV4XCIgKVxuXHRcdFx0LnJlbW92ZVVuaXF1ZUlkKCk7XG5cblx0XHR0aGlzLnRhYnMuYWRkKCB0aGlzLnBhbmVscyApLmVhY2goIGZ1bmN0aW9uKCkge1xuXHRcdFx0aWYgKCAkLmRhdGEoIHRoaXMsIFwidWktdGFicy1kZXN0cm95XCIgKSApIHtcblx0XHRcdFx0JCggdGhpcyApLnJlbW92ZSgpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0JCggdGhpcyApLnJlbW92ZUF0dHIoIFwicm9sZSB0YWJJbmRleCBcIiArXG5cdFx0XHRcdFx0XCJhcmlhLWxpdmUgYXJpYS1idXN5IGFyaWEtc2VsZWN0ZWQgYXJpYS1sYWJlbGxlZGJ5IGFyaWEtaGlkZGVuIGFyaWEtZXhwYW5kZWRcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblxuXHRcdHRoaXMudGFicy5lYWNoKCBmdW5jdGlvbigpIHtcblx0XHRcdHZhciBsaSA9ICQoIHRoaXMgKSxcblx0XHRcdFx0cHJldiA9IGxpLmRhdGEoIFwidWktdGFicy1hcmlhLWNvbnRyb2xzXCIgKTtcblx0XHRcdGlmICggcHJldiApIHtcblx0XHRcdFx0bGlcblx0XHRcdFx0XHQuYXR0ciggXCJhcmlhLWNvbnRyb2xzXCIsIHByZXYgKVxuXHRcdFx0XHRcdC5yZW1vdmVEYXRhKCBcInVpLXRhYnMtYXJpYS1jb250cm9sc1wiICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRsaS5yZW1vdmVBdHRyKCBcImFyaWEtY29udHJvbHNcIiApO1xuXHRcdFx0fVxuXHRcdH0gKTtcblxuXHRcdHRoaXMucGFuZWxzLnNob3coKTtcblxuXHRcdGlmICggdGhpcy5vcHRpb25zLmhlaWdodFN0eWxlICE9PSBcImNvbnRlbnRcIiApIHtcblx0XHRcdHRoaXMucGFuZWxzLmNzcyggXCJoZWlnaHRcIiwgXCJcIiApO1xuXHRcdH1cblx0fSxcblxuXHRlbmFibGU6IGZ1bmN0aW9uKCBpbmRleCApIHtcblx0XHR2YXIgZGlzYWJsZWQgPSB0aGlzLm9wdGlvbnMuZGlzYWJsZWQ7XG5cdFx0aWYgKCBkaXNhYmxlZCA9PT0gZmFsc2UgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0aWYgKCBpbmRleCA9PT0gdW5kZWZpbmVkICkge1xuXHRcdFx0ZGlzYWJsZWQgPSBmYWxzZTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0aW5kZXggPSB0aGlzLl9nZXRJbmRleCggaW5kZXggKTtcblx0XHRcdGlmICggQXJyYXkuaXNBcnJheSggZGlzYWJsZWQgKSApIHtcblx0XHRcdFx0ZGlzYWJsZWQgPSAkLm1hcCggZGlzYWJsZWQsIGZ1bmN0aW9uKCBudW0gKSB7XG5cdFx0XHRcdFx0cmV0dXJuIG51bSAhPT0gaW5kZXggPyBudW0gOiBudWxsO1xuXHRcdFx0XHR9ICk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRkaXNhYmxlZCA9ICQubWFwKCB0aGlzLnRhYnMsIGZ1bmN0aW9uKCBsaSwgbnVtICkge1xuXHRcdFx0XHRcdHJldHVybiBudW0gIT09IGluZGV4ID8gbnVtIDogbnVsbDtcblx0XHRcdFx0fSApO1xuXHRcdFx0fVxuXHRcdH1cblx0XHR0aGlzLl9zZXRPcHRpb25EaXNhYmxlZCggZGlzYWJsZWQgKTtcblx0fSxcblxuXHRkaXNhYmxlOiBmdW5jdGlvbiggaW5kZXggKSB7XG5cdFx0dmFyIGRpc2FibGVkID0gdGhpcy5vcHRpb25zLmRpc2FibGVkO1xuXHRcdGlmICggZGlzYWJsZWQgPT09IHRydWUgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0aWYgKCBpbmRleCA9PT0gdW5kZWZpbmVkICkge1xuXHRcdFx0ZGlzYWJsZWQgPSB0cnVlO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpbmRleCA9IHRoaXMuX2dldEluZGV4KCBpbmRleCApO1xuXHRcdFx0aWYgKCAkLmluQXJyYXkoIGluZGV4LCBkaXNhYmxlZCApICE9PSAtMSApIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBBcnJheS5pc0FycmF5KCBkaXNhYmxlZCApICkge1xuXHRcdFx0XHRkaXNhYmxlZCA9ICQubWVyZ2UoIFsgaW5kZXggXSwgZGlzYWJsZWQgKS5zb3J0KCk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRkaXNhYmxlZCA9IFsgaW5kZXggXTtcblx0XHRcdH1cblx0XHR9XG5cdFx0dGhpcy5fc2V0T3B0aW9uRGlzYWJsZWQoIGRpc2FibGVkICk7XG5cdH0sXG5cblx0bG9hZDogZnVuY3Rpb24oIGluZGV4LCBldmVudCApIHtcblx0XHRpbmRleCA9IHRoaXMuX2dldEluZGV4KCBpbmRleCApO1xuXHRcdHZhciB0aGF0ID0gdGhpcyxcblx0XHRcdHRhYiA9IHRoaXMudGFicy5lcSggaW5kZXggKSxcblx0XHRcdGFuY2hvciA9IHRhYi5maW5kKCBcIi51aS10YWJzLWFuY2hvclwiICksXG5cdFx0XHRwYW5lbCA9IHRoaXMuX2dldFBhbmVsRm9yVGFiKCB0YWIgKSxcblx0XHRcdGV2ZW50RGF0YSA9IHtcblx0XHRcdFx0dGFiOiB0YWIsXG5cdFx0XHRcdHBhbmVsOiBwYW5lbFxuXHRcdFx0fSxcblx0XHRcdGNvbXBsZXRlID0gZnVuY3Rpb24oIGpxWEhSLCBzdGF0dXMgKSB7XG5cdFx0XHRcdGlmICggc3RhdHVzID09PSBcImFib3J0XCIgKSB7XG5cdFx0XHRcdFx0dGhhdC5wYW5lbHMuc3RvcCggZmFsc2UsIHRydWUgKTtcblx0XHRcdFx0fVxuXG5cdFx0XHRcdHRoYXQuX3JlbW92ZUNsYXNzKCB0YWIsIFwidWktdGFicy1sb2FkaW5nXCIgKTtcblx0XHRcdFx0cGFuZWwucmVtb3ZlQXR0ciggXCJhcmlhLWJ1c3lcIiApO1xuXG5cdFx0XHRcdGlmICgganFYSFIgPT09IHRoYXQueGhyICkge1xuXHRcdFx0XHRcdGRlbGV0ZSB0aGF0Lnhocjtcblx0XHRcdFx0fVxuXHRcdFx0fTtcblxuXHRcdC8vIE5vdCByZW1vdGVcblx0XHRpZiAoIHRoaXMuX2lzTG9jYWwoIGFuY2hvclsgMCBdICkgKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0dGhpcy54aHIgPSAkLmFqYXgoIHRoaXMuX2FqYXhTZXR0aW5ncyggYW5jaG9yLCBldmVudCwgZXZlbnREYXRhICkgKTtcblxuXHRcdC8vIFN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0Ly8galF1ZXJ5IDwxLjggcmV0dXJucyBmYWxzZSBpZiB0aGUgcmVxdWVzdCBpcyBjYW5jZWxlZCBpbiBiZWZvcmVTZW5kLFxuXHRcdC8vIGJ1dCBhcyBvZiAxLjgsICQuYWpheCgpIGFsd2F5cyByZXR1cm5zIGEganFYSFIgb2JqZWN0LlxuXHRcdGlmICggdGhpcy54aHIgJiYgdGhpcy54aHIuc3RhdHVzVGV4dCAhPT0gXCJjYW5jZWxlZFwiICkge1xuXHRcdFx0dGhpcy5fYWRkQ2xhc3MoIHRhYiwgXCJ1aS10YWJzLWxvYWRpbmdcIiApO1xuXHRcdFx0cGFuZWwuYXR0ciggXCJhcmlhLWJ1c3lcIiwgXCJ0cnVlXCIgKTtcblxuXHRcdFx0dGhpcy54aHJcblx0XHRcdFx0LmRvbmUoIGZ1bmN0aW9uKCByZXNwb25zZSwgc3RhdHVzLCBqcVhIUiApIHtcblxuXHRcdFx0XHRcdC8vIHN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0XHRcdFx0Ly8gaHR0cDovL2J1Z3MuanF1ZXJ5LmNvbS90aWNrZXQvMTE3Nzhcblx0XHRcdFx0XHRzZXRUaW1lb3V0KCBmdW5jdGlvbigpIHtcblx0XHRcdFx0XHRcdHBhbmVsLmh0bWwoIHJlc3BvbnNlICk7XG5cdFx0XHRcdFx0XHR0aGF0Ll90cmlnZ2VyKCBcImxvYWRcIiwgZXZlbnQsIGV2ZW50RGF0YSApO1xuXG5cdFx0XHRcdFx0XHRjb21wbGV0ZSgganFYSFIsIHN0YXR1cyApO1xuXHRcdFx0XHRcdH0sIDEgKTtcblx0XHRcdFx0fSApXG5cdFx0XHRcdC5mYWlsKCBmdW5jdGlvbigganFYSFIsIHN0YXR1cyApIHtcblxuXHRcdFx0XHRcdC8vIHN1cHBvcnQ6IGpRdWVyeSA8MS44XG5cdFx0XHRcdFx0Ly8gaHR0cDovL2J1Z3MuanF1ZXJ5LmNvbS90aWNrZXQvMTE3Nzhcblx0XHRcdFx0XHRzZXRUaW1lb3V0KCBmdW5jdGlvbigpIHtcblx0XHRcdFx0XHRcdGNvbXBsZXRlKCBqcVhIUiwgc3RhdHVzICk7XG5cdFx0XHRcdFx0fSwgMSApO1xuXHRcdFx0XHR9ICk7XG5cdFx0fVxuXHR9LFxuXG5cdF9hamF4U2V0dGluZ3M6IGZ1bmN0aW9uKCBhbmNob3IsIGV2ZW50LCBldmVudERhdGEgKSB7XG5cdFx0dmFyIHRoYXQgPSB0aGlzO1xuXHRcdHJldHVybiB7XG5cblx0XHRcdC8vIFN1cHBvcnQ6IElFIDwxMSBvbmx5XG5cdFx0XHQvLyBTdHJpcCBhbnkgaGFzaCB0aGF0IGV4aXN0cyB0byBwcmV2ZW50IGVycm9ycyB3aXRoIHRoZSBBamF4IHJlcXVlc3Rcblx0XHRcdHVybDogYW5jaG9yLmF0dHIoIFwiaHJlZlwiICkucmVwbGFjZSggLyMuKiQvLCBcIlwiICksXG5cdFx0XHRiZWZvcmVTZW5kOiBmdW5jdGlvbigganFYSFIsIHNldHRpbmdzICkge1xuXHRcdFx0XHRyZXR1cm4gdGhhdC5fdHJpZ2dlciggXCJiZWZvcmVMb2FkXCIsIGV2ZW50LFxuXHRcdFx0XHRcdCQuZXh0ZW5kKCB7IGpxWEhSOiBqcVhIUiwgYWpheFNldHRpbmdzOiBzZXR0aW5ncyB9LCBldmVudERhdGEgKSApO1xuXHRcdFx0fVxuXHRcdH07XG5cdH0sXG5cblx0X2dldFBhbmVsRm9yVGFiOiBmdW5jdGlvbiggdGFiICkge1xuXHRcdHZhciBpZCA9ICQoIHRhYiApLmF0dHIoIFwiYXJpYS1jb250cm9sc1wiICk7XG5cdFx0cmV0dXJuIHRoaXMuZWxlbWVudC5maW5kKCB0aGlzLl9zYW5pdGl6ZVNlbGVjdG9yKCBcIiNcIiArIGlkICkgKTtcblx0fVxufSApO1xuXG4vLyBERVBSRUNBVEVEXG4vLyBUT0RPOiBTd2l0Y2ggcmV0dXJuIGJhY2sgdG8gd2lkZ2V0IGRlY2xhcmF0aW9uIGF0IHRvcCBvZiBmaWxlIHdoZW4gdGhpcyBpcyByZW1vdmVkXG5pZiAoICQudWlCYWNrQ29tcGF0ICE9PSBmYWxzZSApIHtcblxuXHQvLyBCYWNrY29tcGF0IGZvciB1aS10YWIgY2xhc3MgKG5vdyB1aS10YWJzLXRhYilcblx0JC53aWRnZXQoIFwidWkudGFic1wiLCAkLnVpLnRhYnMsIHtcblx0XHRfcHJvY2Vzc1RhYnM6IGZ1bmN0aW9uKCkge1xuXHRcdFx0dGhpcy5fc3VwZXJBcHBseSggYXJndW1lbnRzICk7XG5cdFx0XHR0aGlzLl9hZGRDbGFzcyggdGhpcy50YWJzLCBcInVpLXRhYlwiICk7XG5cdFx0fVxuXHR9ICk7XG59XG5cbnJldHVybiAkLnVpLnRhYnM7XG5cbn0gKTtcbiIsIi8qISBucG0uaW0vb2JqZWN0LWZpdC1pbWFnZXMgMy4yLjQgKi9cbid1c2Ugc3RyaWN0JztcblxudmFyIE9GSSA9ICdiZnJlZC1pdDpvYmplY3QtZml0LWltYWdlcyc7XG52YXIgcHJvcFJlZ2V4ID0gLyhvYmplY3QtZml0fG9iamVjdC1wb3NpdGlvbilcXHMqOlxccyooWy0uXFx3XFxzJV0rKS9nO1xudmFyIHRlc3RJbWcgPSB0eXBlb2YgSW1hZ2UgPT09ICd1bmRlZmluZWQnID8ge3N0eWxlOiB7J29iamVjdC1wb3NpdGlvbic6IDF9fSA6IG5ldyBJbWFnZSgpO1xudmFyIHN1cHBvcnRzT2JqZWN0Rml0ID0gJ29iamVjdC1maXQnIGluIHRlc3RJbWcuc3R5bGU7XG52YXIgc3VwcG9ydHNPYmplY3RQb3NpdGlvbiA9ICdvYmplY3QtcG9zaXRpb24nIGluIHRlc3RJbWcuc3R5bGU7XG52YXIgc3VwcG9ydHNPRkkgPSAnYmFja2dyb3VuZC1zaXplJyBpbiB0ZXN0SW1nLnN0eWxlO1xudmFyIHN1cHBvcnRzQ3VycmVudFNyYyA9IHR5cGVvZiB0ZXN0SW1nLmN1cnJlbnRTcmMgPT09ICdzdHJpbmcnO1xudmFyIG5hdGl2ZUdldEF0dHJpYnV0ZSA9IHRlc3RJbWcuZ2V0QXR0cmlidXRlO1xudmFyIG5hdGl2ZVNldEF0dHJpYnV0ZSA9IHRlc3RJbWcuc2V0QXR0cmlidXRlO1xudmFyIGF1dG9Nb2RlRW5hYmxlZCA9IGZhbHNlO1xuXG5mdW5jdGlvbiBjcmVhdGVQbGFjZWhvbGRlcih3LCBoKSB7XG5cdHJldHVybiAoXCJkYXRhOmltYWdlL3N2Zyt4bWwsJTNDc3ZnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zycgd2lkdGg9J1wiICsgdyArIFwiJyBoZWlnaHQ9J1wiICsgaCArIFwiJyUzRSUzQy9zdmclM0VcIik7XG59XG5cbmZ1bmN0aW9uIHBvbHlmaWxsQ3VycmVudFNyYyhlbCkge1xuXHRpZiAoZWwuc3Jjc2V0ICYmICFzdXBwb3J0c0N1cnJlbnRTcmMgJiYgd2luZG93LnBpY3R1cmVmaWxsKSB7XG5cdFx0dmFyIHBmID0gd2luZG93LnBpY3R1cmVmaWxsLl87XG5cdFx0Ly8gcGFyc2Ugc3Jjc2V0IHdpdGggcGljdHVyZWZpbGwgd2hlcmUgY3VycmVudFNyYyBpc24ndCBhdmFpbGFibGVcblx0XHRpZiAoIWVsW3BmLm5zXSB8fCAhZWxbcGYubnNdLmV2YWxlZCkge1xuXHRcdFx0Ly8gZm9yY2Ugc3luY2hyb25vdXMgc3Jjc2V0IHBhcnNpbmdcblx0XHRcdHBmLmZpbGxJbWcoZWwsIHtyZXNlbGVjdDogdHJ1ZX0pO1xuXHRcdH1cblxuXHRcdGlmICghZWxbcGYubnNdLmN1clNyYykge1xuXHRcdFx0Ly8gZm9yY2UgcGljdHVyZWZpbGwgdG8gcGFyc2Ugc3Jjc2V0XG5cdFx0XHRlbFtwZi5uc10uc3VwcG9ydGVkID0gZmFsc2U7XG5cdFx0XHRwZi5maWxsSW1nKGVsLCB7cmVzZWxlY3Q6IHRydWV9KTtcblx0XHR9XG5cblx0XHQvLyByZXRyaWV2ZSBwYXJzZWQgY3VycmVudFNyYywgaWYgYW55XG5cdFx0ZWwuY3VycmVudFNyYyA9IGVsW3BmLm5zXS5jdXJTcmMgfHwgZWwuc3JjO1xuXHR9XG59XG5cbmZ1bmN0aW9uIGdldFN0eWxlKGVsKSB7XG5cdHZhciBzdHlsZSA9IGdldENvbXB1dGVkU3R5bGUoZWwpLmZvbnRGYW1pbHk7XG5cdHZhciBwYXJzZWQ7XG5cdHZhciBwcm9wcyA9IHt9O1xuXHR3aGlsZSAoKHBhcnNlZCA9IHByb3BSZWdleC5leGVjKHN0eWxlKSkgIT09IG51bGwpIHtcblx0XHRwcm9wc1twYXJzZWRbMV1dID0gcGFyc2VkWzJdO1xuXHR9XG5cdHJldHVybiBwcm9wcztcbn1cblxuZnVuY3Rpb24gc2V0UGxhY2Vob2xkZXIoaW1nLCB3aWR0aCwgaGVpZ2h0KSB7XG5cdC8vIERlZmF1bHQ6IGZpbGwgd2lkdGgsIG5vIGhlaWdodFxuXHR2YXIgcGxhY2Vob2xkZXIgPSBjcmVhdGVQbGFjZWhvbGRlcih3aWR0aCB8fCAxLCBoZWlnaHQgfHwgMCk7XG5cblx0Ly8gT25seSBzZXQgcGxhY2Vob2xkZXIgaWYgaXQncyBkaWZmZXJlbnRcblx0aWYgKG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGltZywgJ3NyYycpICE9PSBwbGFjZWhvbGRlcikge1xuXHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGltZywgJ3NyYycsIHBsYWNlaG9sZGVyKTtcblx0fVxufVxuXG5mdW5jdGlvbiBvbkltYWdlUmVhZHkoaW1nLCBjYWxsYmFjaykge1xuXHQvLyBuYXR1cmFsV2lkdGggaXMgb25seSBhdmFpbGFibGUgd2hlbiB0aGUgaW1hZ2UgaGVhZGVycyBhcmUgbG9hZGVkLFxuXHQvLyB0aGlzIGxvb3Agd2lsbCBwb2xsIGl0IGV2ZXJ5IDEwMG1zLlxuXHRpZiAoaW1nLm5hdHVyYWxXaWR0aCkge1xuXHRcdGNhbGxiYWNrKGltZyk7XG5cdH0gZWxzZSB7XG5cdFx0c2V0VGltZW91dChvbkltYWdlUmVhZHksIDEwMCwgaW1nLCBjYWxsYmFjayk7XG5cdH1cbn1cblxuZnVuY3Rpb24gZml4T25lKGVsKSB7XG5cdHZhciBzdHlsZSA9IGdldFN0eWxlKGVsKTtcblx0dmFyIG9maSA9IGVsW09GSV07XG5cdHN0eWxlWydvYmplY3QtZml0J10gPSBzdHlsZVsnb2JqZWN0LWZpdCddIHx8ICdmaWxsJzsgLy8gZGVmYXVsdCB2YWx1ZVxuXG5cdC8vIEF2b2lkIHJ1bm5pbmcgd2hlcmUgdW5uZWNlc3NhcnksIHVubGVzcyBPRkkgaGFkIGFscmVhZHkgZG9uZSBpdHMgZGVlZFxuXHRpZiAoIW9maS5pbWcpIHtcblx0XHQvLyBmaWxsIGlzIHRoZSBkZWZhdWx0IGJlaGF2aW9yIHNvIG5vIGFjdGlvbiBpcyBuZWNlc3Nhcnlcblx0XHRpZiAoc3R5bGVbJ29iamVjdC1maXQnXSA9PT0gJ2ZpbGwnKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Ly8gV2hlcmUgb2JqZWN0LWZpdCBpcyBzdXBwb3J0ZWQgYW5kIG9iamVjdC1wb3NpdGlvbiBpc24ndCAoU2FmYXJpIDwgMTApXG5cdFx0aWYgKFxuXHRcdFx0IW9maS5za2lwVGVzdCAmJiAvLyB1bmxlc3MgdXNlciB3YW50cyB0byBhcHBseSByZWdhcmRsZXNzIG9mIGJyb3dzZXIgc3VwcG9ydFxuXHRcdFx0c3VwcG9ydHNPYmplY3RGaXQgJiYgLy8gaWYgYnJvd3NlciBhbHJlYWR5IHN1cHBvcnRzIG9iamVjdC1maXRcblx0XHRcdCFzdHlsZVsnb2JqZWN0LXBvc2l0aW9uJ10gLy8gdW5sZXNzIG9iamVjdC1wb3NpdGlvbiBpcyB1c2VkXG5cdFx0KSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9XG5cblx0Ly8ga2VlcCBhIGNsb25lIGluIG1lbW9yeSB3aGlsZSByZXNldHRpbmcgdGhlIG9yaWdpbmFsIHRvIGEgYmxhbmtcblx0aWYgKCFvZmkuaW1nKSB7XG5cdFx0b2ZpLmltZyA9IG5ldyBJbWFnZShlbC53aWR0aCwgZWwuaGVpZ2h0KTtcblx0XHRvZmkuaW1nLnNyY3NldCA9IG5hdGl2ZUdldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY3NldFwiKSB8fCBlbC5zcmNzZXQ7XG5cdFx0b2ZpLmltZy5zcmMgPSBuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChlbCwgXCJkYXRhLW9maS1zcmNcIikgfHwgZWwuc3JjO1xuXG5cdFx0Ly8gcHJlc2VydmUgZm9yIGFueSBmdXR1cmUgY2xvbmVOb2RlIGNhbGxzXG5cdFx0Ly8gaHR0cHM6Ly9naXRodWIuY29tL2JmcmVkLWl0L29iamVjdC1maXQtaW1hZ2VzL2lzc3Vlcy81M1xuXHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY1wiLCBlbC5zcmMpO1xuXHRcdGlmIChlbC5zcmNzZXQpIHtcblx0XHRcdG5hdGl2ZVNldEF0dHJpYnV0ZS5jYWxsKGVsLCBcImRhdGEtb2ZpLXNyY3NldFwiLCBlbC5zcmNzZXQpO1xuXHRcdH1cblxuXHRcdHNldFBsYWNlaG9sZGVyKGVsLCBlbC5uYXR1cmFsV2lkdGggfHwgZWwud2lkdGgsIGVsLm5hdHVyYWxIZWlnaHQgfHwgZWwuaGVpZ2h0KTtcblxuXHRcdC8vIHJlbW92ZSBzcmNzZXQgYmVjYXVzZSBpdCBvdmVycmlkZXMgc3JjXG5cdFx0aWYgKGVsLnNyY3NldCkge1xuXHRcdFx0ZWwuc3Jjc2V0ID0gJyc7XG5cdFx0fVxuXHRcdHRyeSB7XG5cdFx0XHRrZWVwU3JjVXNhYmxlKGVsKTtcblx0XHR9IGNhdGNoIChlcnIpIHtcblx0XHRcdGlmICh3aW5kb3cuY29uc29sZSkge1xuXHRcdFx0XHRjb25zb2xlLndhcm4oJ2h0dHBzOi8vYml0Lmx5L29maS1vbGQtYnJvd3NlcicpO1xuXHRcdFx0fVxuXHRcdH1cblx0fVxuXG5cdHBvbHlmaWxsQ3VycmVudFNyYyhvZmkuaW1nKTtcblxuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSBcInVybChcXFwiXCIgKyAoKG9maS5pbWcuY3VycmVudFNyYyB8fCBvZmkuaW1nLnNyYykucmVwbGFjZSgvXCIvZywgJ1xcXFxcIicpKSArIFwiXFxcIilcIjtcblx0ZWwuc3R5bGUuYmFja2dyb3VuZFBvc2l0aW9uID0gc3R5bGVbJ29iamVjdC1wb3NpdGlvbiddIHx8ICdjZW50ZXInO1xuXHRlbC5zdHlsZS5iYWNrZ3JvdW5kUmVwZWF0ID0gJ25vLXJlcGVhdCc7XG5cdGVsLnN0eWxlLmJhY2tncm91bmRPcmlnaW4gPSAnY29udGVudC1ib3gnO1xuXG5cdGlmICgvc2NhbGUtZG93bi8udGVzdChzdHlsZVsnb2JqZWN0LWZpdCddKSkge1xuXHRcdG9uSW1hZ2VSZWFkeShvZmkuaW1nLCBmdW5jdGlvbiAoKSB7XG5cdFx0XHRpZiAob2ZpLmltZy5uYXR1cmFsV2lkdGggPiBlbC53aWR0aCB8fCBvZmkuaW1nLm5hdHVyYWxIZWlnaHQgPiBlbC5oZWlnaHQpIHtcblx0XHRcdFx0ZWwuc3R5bGUuYmFja2dyb3VuZFNpemUgPSAnY29udGFpbic7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRlbC5zdHlsZS5iYWNrZ3JvdW5kU2l6ZSA9ICdhdXRvJztcblx0XHRcdH1cblx0XHR9KTtcblx0fSBlbHNlIHtcblx0XHRlbC5zdHlsZS5iYWNrZ3JvdW5kU2l6ZSA9IHN0eWxlWydvYmplY3QtZml0J10ucmVwbGFjZSgnbm9uZScsICdhdXRvJykucmVwbGFjZSgnZmlsbCcsICcxMDAlIDEwMCUnKTtcblx0fVxuXG5cdG9uSW1hZ2VSZWFkeShvZmkuaW1nLCBmdW5jdGlvbiAoaW1nKSB7XG5cdFx0c2V0UGxhY2Vob2xkZXIoZWwsIGltZy5uYXR1cmFsV2lkdGgsIGltZy5uYXR1cmFsSGVpZ2h0KTtcblx0fSk7XG59XG5cbmZ1bmN0aW9uIGtlZXBTcmNVc2FibGUoZWwpIHtcblx0dmFyIGRlc2NyaXB0b3JzID0ge1xuXHRcdGdldDogZnVuY3Rpb24gZ2V0KHByb3ApIHtcblx0XHRcdHJldHVybiBlbFtPRkldLmltZ1twcm9wID8gcHJvcCA6ICdzcmMnXTtcblx0XHR9LFxuXHRcdHNldDogZnVuY3Rpb24gc2V0KHZhbHVlLCBwcm9wKSB7XG5cdFx0XHRlbFtPRkldLmltZ1twcm9wID8gcHJvcCA6ICdzcmMnXSA9IHZhbHVlO1xuXHRcdFx0bmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZWwsIChcImRhdGEtb2ZpLVwiICsgcHJvcCksIHZhbHVlKTsgLy8gcHJlc2VydmUgZm9yIGFueSBmdXR1cmUgY2xvbmVOb2RlXG5cdFx0XHRmaXhPbmUoZWwpO1xuXHRcdFx0cmV0dXJuIHZhbHVlO1xuXHRcdH1cblx0fTtcblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGVsLCAnc3JjJywgZGVzY3JpcHRvcnMpO1xuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZWwsICdjdXJyZW50U3JjJywge1xuXHRcdGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gZGVzY3JpcHRvcnMuZ2V0KCdjdXJyZW50U3JjJyk7IH1cblx0fSk7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShlbCwgJ3NyY3NldCcsIHtcblx0XHRnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGRlc2NyaXB0b3JzLmdldCgnc3Jjc2V0Jyk7IH0sXG5cdFx0c2V0OiBmdW5jdGlvbiAoc3MpIHsgcmV0dXJuIGRlc2NyaXB0b3JzLnNldChzcywgJ3NyY3NldCcpOyB9XG5cdH0pO1xufVxuXG5mdW5jdGlvbiBoaWphY2tBdHRyaWJ1dGVzKCkge1xuXHRmdW5jdGlvbiBnZXRPZmlJbWFnZU1heWJlKGVsLCBuYW1lKSB7XG5cdFx0cmV0dXJuIGVsW09GSV0gJiYgZWxbT0ZJXS5pbWcgJiYgKG5hbWUgPT09ICdzcmMnIHx8IG5hbWUgPT09ICdzcmNzZXQnKSA/IGVsW09GSV0uaW1nIDogZWw7XG5cdH1cblx0aWYgKCFzdXBwb3J0c09iamVjdFBvc2l0aW9uKSB7XG5cdFx0SFRNTEltYWdlRWxlbWVudC5wcm90b3R5cGUuZ2V0QXR0cmlidXRlID0gZnVuY3Rpb24gKG5hbWUpIHtcblx0XHRcdHJldHVybiBuYXRpdmVHZXRBdHRyaWJ1dGUuY2FsbChnZXRPZmlJbWFnZU1heWJlKHRoaXMsIG5hbWUpLCBuYW1lKTtcblx0XHR9O1xuXG5cdFx0SFRNTEltYWdlRWxlbWVudC5wcm90b3R5cGUuc2V0QXR0cmlidXRlID0gZnVuY3Rpb24gKG5hbWUsIHZhbHVlKSB7XG5cdFx0XHRyZXR1cm4gbmF0aXZlU2V0QXR0cmlidXRlLmNhbGwoZ2V0T2ZpSW1hZ2VNYXliZSh0aGlzLCBuYW1lKSwgbmFtZSwgU3RyaW5nKHZhbHVlKSk7XG5cdFx0fTtcblx0fVxufVxuXG5mdW5jdGlvbiBmaXgoaW1ncywgb3B0cykge1xuXHR2YXIgc3RhcnRBdXRvTW9kZSA9ICFhdXRvTW9kZUVuYWJsZWQgJiYgIWltZ3M7XG5cdG9wdHMgPSBvcHRzIHx8IHt9O1xuXHRpbWdzID0gaW1ncyB8fCAnaW1nJztcblxuXHRpZiAoKHN1cHBvcnRzT2JqZWN0UG9zaXRpb24gJiYgIW9wdHMuc2tpcFRlc3QpIHx8ICFzdXBwb3J0c09GSSkge1xuXHRcdHJldHVybiBmYWxzZTtcblx0fVxuXG5cdC8vIHVzZSBpbWdzIGFzIGEgc2VsZWN0b3Igb3IganVzdCBzZWxlY3QgYWxsIGltYWdlc1xuXHRpZiAoaW1ncyA9PT0gJ2ltZycpIHtcblx0XHRpbWdzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoJ2ltZycpO1xuXHR9IGVsc2UgaWYgKHR5cGVvZiBpbWdzID09PSAnc3RyaW5nJykge1xuXHRcdGltZ3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKGltZ3MpO1xuXHR9IGVsc2UgaWYgKCEoJ2xlbmd0aCcgaW4gaW1ncykpIHtcblx0XHRpbWdzID0gW2ltZ3NdO1xuXHR9XG5cblx0Ly8gYXBwbHkgZml4IHRvIGFsbFxuXHRmb3IgKHZhciBpID0gMDsgaSA8IGltZ3MubGVuZ3RoOyBpKyspIHtcblx0XHRpbWdzW2ldW09GSV0gPSBpbWdzW2ldW09GSV0gfHwge1xuXHRcdFx0c2tpcFRlc3Q6IG9wdHMuc2tpcFRlc3Rcblx0XHR9O1xuXHRcdGZpeE9uZShpbWdzW2ldKTtcblx0fVxuXG5cdGlmIChzdGFydEF1dG9Nb2RlKSB7XG5cdFx0ZG9jdW1lbnQuYm9keS5hZGRFdmVudExpc3RlbmVyKCdsb2FkJywgZnVuY3Rpb24gKGUpIHtcblx0XHRcdGlmIChlLnRhcmdldC50YWdOYW1lID09PSAnSU1HJykge1xuXHRcdFx0XHRmaXgoZS50YXJnZXQsIHtcblx0XHRcdFx0XHRza2lwVGVzdDogb3B0cy5za2lwVGVzdFxuXHRcdFx0XHR9KTtcblx0XHRcdH1cblx0XHR9LCB0cnVlKTtcblx0XHRhdXRvTW9kZUVuYWJsZWQgPSB0cnVlO1xuXHRcdGltZ3MgPSAnaW1nJzsgLy8gcmVzZXQgdG8gYSBnZW5lcmljIHNlbGVjdG9yIGZvciB3YXRjaE1RXG5cdH1cblxuXHQvLyBpZiByZXF1ZXN0ZWQsIHdhdGNoIG1lZGlhIHF1ZXJpZXMgZm9yIG9iamVjdC1maXQgY2hhbmdlXG5cdGlmIChvcHRzLndhdGNoTVEpIHtcblx0XHR3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgZml4LmJpbmQobnVsbCwgaW1ncywge1xuXHRcdFx0c2tpcFRlc3Q6IG9wdHMuc2tpcFRlc3Rcblx0XHR9KSk7XG5cdH1cbn1cblxuZml4LnN1cHBvcnRzT2JqZWN0Rml0ID0gc3VwcG9ydHNPYmplY3RGaXQ7XG5maXguc3VwcG9ydHNPYmplY3RQb3NpdGlvbiA9IHN1cHBvcnRzT2JqZWN0UG9zaXRpb247XG5cbmhpamFja0F0dHJpYnV0ZXMoKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmaXg7XG4iLCJleHBvcnQgY29uc3QgY2hlY2tCZWhhdmlvciA9IChiZWhhdmlvcj86IHN0cmluZyk6IGJlaGF2aW9yIGlzIHVuZGVmaW5lZCB8IFNjcm9sbEJlaGF2aW9yID0+IHtcbiAgICByZXR1cm4gYmVoYXZpb3IgPT09IHVuZGVmaW5lZCB8fCBiZWhhdmlvciA9PT0gXCJhdXRvXCIgfHwgYmVoYXZpb3IgPT09IFwiaW5zdGFudFwiIHx8IGJlaGF2aW9yID09PSBcInNtb290aFwiO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGVsZW1lbnRTY3JvbGxYWSh0aGlzOiBFbGVtZW50LCB4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2Nyb2xsTGVmdCA9IHg7XG4gICAgdGhpcy5zY3JvbGxUb3AgPSB5O1xufVxuXG5leHBvcnQgY29uc3QgZmFpbGVkRXhlY3V0ZSA9IChtZXRob2Q6IHN0cmluZywgb2JqZWN0OiBzdHJpbmcsIHJlYXNvbiA9IFwiY2Fubm90IGNvbnZlcnQgdG8gZGljdGlvbmFyeS5cIik6IHN0cmluZyA9PlxuICAgIGBGYWlsZWQgdG8gZXhlY3V0ZSAnJHttZXRob2R9JyBvbiAnJHtvYmplY3R9JzogJHtyZWFzb259YDtcblxuZXhwb3J0IGNvbnN0IGZhaWxlZEV4ZWN1dGVJbnZhbGlkRW51bVZhbHVlID0gKG1ldGhvZDogc3RyaW5nLCBvYmplY3Q6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHN0cmluZyA9PlxuICAgIGZhaWxlZEV4ZWN1dGUobWV0aG9kLCBvYmplY3QsIGBUaGUgcHJvdmlkZWQgdmFsdWUgJyR7dmFsdWV9JyBpcyBub3QgYSB2YWxpZCBlbnVtIHZhbHVlIG9mIHR5cGUgU2Nyb2xsQmVoYXZpb3IuYCk7XG5cbmludGVyZmFjZSBCYWNrdXBNZXRob2Qge1xuICAgIDxLIGV4dGVuZHMga2V5b2YgRWxlbWVudD4ocHJvdG86IEVsZW1lbnQsIG1ldGhvZDogSyk6IEVsZW1lbnRbS10gfCB1bmRlZmluZWQ7XG4gICAgPEsgZXh0ZW5kcyBrZXlvZiBFbGVtZW50Pihwcm90bzogRWxlbWVudCwgbWV0aG9kOiBLLCBmYWxsYmFjazogdW5rbm93bik6IEVsZW1lbnRbS107XG4gICAgPEsgZXh0ZW5kcyBrZXlvZiBXaW5kb3c+KHByb3RvOiBXaW5kb3csIG1ldGhvZDogSyk6IFdpbmRvd1tLXSB8IHVuZGVmaW5lZDtcbiAgICA8SyBleHRlbmRzIGtleW9mIFdpbmRvdz4ocHJvdG86IFdpbmRvdywgbWV0aG9kOiBLLCBmYWxsYmFjazogdW5rbm93bik6IFdpbmRvd1tLXTtcbn1cblxuLyogZXNsaW50LWRpc2FibGUgKi9cbmV4cG9ydCBjb25zdCBiYWNrdXBNZXRob2Q6IEJhY2t1cE1ldGhvZCA9IChwcm90bzogYW55LCBtZXRob2Q6IHN0cmluZywgZmFsbGJhY2s/OiB1bmtub3duKSA9PiB7XG4gICAgY29uc3QgYmFja3VwID0gYF9fU0VBTUxFU1MuQkFDS1VQJCR7bWV0aG9kfWA7XG5cbiAgICBpZiAoIXByb3RvW2JhY2t1cF0gJiYgcHJvdG9bbWV0aG9kXSAmJiAhcHJvdG9bbWV0aG9kXT8uX19pc1BvbHlmaWxsKSB7XG4gICAgICAgIHByb3RvW2JhY2t1cF0gPSBwcm90b1ttZXRob2RdO1xuICAgIH1cblxuICAgIHJldHVybiBwcm90b1tiYWNrdXBdIHx8IGZhbGxiYWNrO1xufTtcbi8qIGVzbGludC1lbmFibGUgKi9cblxuZXhwb3J0IGNvbnN0IGlzT2JqZWN0ID0gKHZhbHVlOiB1bmtub3duKTogYm9vbGVhbiA9PiB7XG4gICAgY29uc3QgdHlwZSA9IHR5cGVvZiB2YWx1ZTtcbiAgICByZXR1cm4gdmFsdWUgIT09IG51bGwgJiYgKHR5cGUgPT09IFwib2JqZWN0XCIgfHwgdHlwZSA9PT0gXCJmdW5jdGlvblwiKTtcbn07XG5cbmV4cG9ydCBjb25zdCBpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkID0gKCk6IGJvb2xlYW4gPT4gXCJzY3JvbGxCZWhhdmlvclwiIGluIHdpbmRvdy5kb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGU7XG5cbmV4cG9ydCBjb25zdCBtYXJrUG9seWZpbGwgPSAobWV0aG9kOiAoKSA9PiB2b2lkKTogdm9pZCA9PiB7XG4gICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KG1ldGhvZCwgXCJfX2lzUG9seWZpbGxcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07XG5cbnR5cGUgUHJvdG90eXBlID0gdHlwZW9mIEhUTUxFbGVtZW50LnByb3RvdHlwZSB8IHR5cGVvZiBTVkdFbGVtZW50LnByb3RvdHlwZSB8IHR5cGVvZiBFbGVtZW50LnByb3RvdHlwZTtcblxuZXhwb3J0IGNvbnN0IG1vZGlmeVByb3RvdHlwZXMgPSA8VCBleHRlbmRzIFwic2Nyb2xsXCIgfCBcInNjcm9sbFRvXCIgfCBcInNjcm9sbEJ5XCIgfCBcInNjcm9sbEludG9WaWV3XCI+KFxuICAgIHByb3A6IFQsXG4gICAgZnVuYzogUHJvdG90eXBlW1RdLFxuKTogdm9pZCA9PiB7XG4gICAgbWFya1BvbHlmaWxsKGZ1bmMpO1xuICAgIFtIVE1MRWxlbWVudC5wcm90b3R5cGUsIFNWR0VsZW1lbnQucHJvdG90eXBlLCBFbGVtZW50LnByb3RvdHlwZV0uZm9yRWFjaCgocHJvdG90eXBlKSA9PiB7XG4gICAgICAgIGJhY2t1cE1ldGhvZChwcm90b3R5cGUsIHByb3ApO1xuICAgICAgICBwcm90b3R5cGVbcHJvcF0gPSBmdW5jO1xuICAgIH0pO1xufTtcblxuLyoqXG4gKiAtIE9uIENocm9tZSBhbmQgRmlyZWZveCwgZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCB3aWxsIHJldHVybiB0aGUgPGh0bWw+IGVsZW1lbnQuXG4gKiAtIFNhZmFyaSwgZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCB3aWxsIHJldHVybiB0aGUgPGJvZHk+IGVsZW1lbnQuXG4gKiAtIE9uIEVkZ2UsIGRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgd2lsbCByZXR1cm4gdGhlIDxib2R5PiBlbGVtZW50LlxuICogLSBJRTExIGRvZXMgbm90IHN1cHBvcnQgZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCwgYnV0IHlvdSBjYW4gYXNzdW1lIGl0cyA8aHRtbD4uXG4gKi9cbmV4cG9ydCBjb25zdCBzY3JvbGxpbmdFbGVtZW50ID0gKGVsZW1lbnQ6IEVsZW1lbnQpOiBFbGVtZW50ID0+XG4gICAgZWxlbWVudC5vd25lckRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgfHwgZWxlbWVudC5vd25lckRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcbiIsImV4cG9ydCBpbnRlcmZhY2UgSVNjcm9sbENvbmZpZyB7XG4gICAgcmVhZG9ubHkgZHVyYXRpb24/OiBudW1iZXI7XG4gICAgcmVhZG9ubHkgdGltaW5nRnVuYz86IChrOiBudW1iZXIpID0+IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBJQ29udGV4dCBleHRlbmRzIElTY3JvbGxDb25maWcge1xuICAgIHJlYWRvbmx5IHRpbWVTdGFtcDogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHN0YXJ0WDogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHN0YXJ0WTogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHRhcmdldFg6IG51bWJlcjtcbiAgICByZWFkb25seSB0YXJnZXRZOiBudW1iZXI7XG4gICAgcmVhZG9ubHkgbWV0aG9kOiAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHZvaWQ7XG4gICAgcmVhZG9ubHkgY2FsbGJhY2s6ICgpID0+IHZvaWQ7XG4gICAgcmFmSWQ6IG51bWJlcjtcbn1cblxuY29uc3QgZWFzZSA9IChrOiBudW1iZXIpID0+IHtcbiAgICByZXR1cm4gMC41ICogKDEgLSBNYXRoLmNvcyhNYXRoLlBJICogaykpO1xufTtcblxuZXhwb3J0IGNvbnN0IG5vdyA9ICgpOiBudW1iZXIgPT4gd2luZG93LnBlcmZvcm1hbmNlPy5ub3c/LigpID8/IHdpbmRvdy5EYXRlLm5vdygpO1xuXG5jb25zdCBEVVJBVElPTiA9IDUwMDtcblxuZXhwb3J0IGNvbnN0IHN0ZXAgPSAoY29udGV4dDogSUNvbnRleHQpOiB2b2lkID0+IHtcbiAgICBjb25zdCBjdXJyZW50VGltZSA9IG5vdygpO1xuXG4gICAgY29uc3QgZWxhcHNlZCA9IChjdXJyZW50VGltZSAtIGNvbnRleHQudGltZVN0YW1wKSAvIChjb250ZXh0LmR1cmF0aW9uIHx8IERVUkFUSU9OKTtcbiAgICBpZiAoZWxhcHNlZCA+IDEpIHtcbiAgICAgICAgY29udGV4dC5tZXRob2QoY29udGV4dC50YXJnZXRYLCBjb250ZXh0LnRhcmdldFkpO1xuICAgICAgICBjb250ZXh0LmNhbGxiYWNrKCk7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgdmFsdWUgPSAoY29udGV4dC50aW1pbmdGdW5jIHx8IGVhc2UpKGVsYXBzZWQpO1xuXG4gICAgY29uc3QgY3VycmVudFggPSBjb250ZXh0LnN0YXJ0WCArIChjb250ZXh0LnRhcmdldFggLSBjb250ZXh0LnN0YXJ0WCkgKiB2YWx1ZTtcbiAgICBjb25zdCBjdXJyZW50WSA9IGNvbnRleHQuc3RhcnRZICsgKGNvbnRleHQudGFyZ2V0WSAtIGNvbnRleHQuc3RhcnRZKSAqIHZhbHVlO1xuXG4gICAgY29udGV4dC5tZXRob2QoY3VycmVudFgsIGN1cnJlbnRZKTtcblxuICAgIGNvbnRleHQucmFmSWQgPSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgICAgc3RlcChjb250ZXh0KTtcbiAgICB9KTtcbn07XG4iLCJpbXBvcnQge1xuICAgIGJhY2t1cE1ldGhvZCxcbiAgICBjaGVja0JlaGF2aW9yLFxuICAgIGVsZW1lbnRTY3JvbGxYWSxcbiAgICBmYWlsZWRFeGVjdXRlLFxuICAgIGZhaWxlZEV4ZWN1dGVJbnZhbGlkRW51bVZhbHVlLFxuICAgIGlzT2JqZWN0LFxuICAgIHNjcm9sbGluZ0VsZW1lbnQsXG59IGZyb20gXCIuL2NvbW1vbi5qc1wiO1xuaW1wb3J0IHR5cGUgeyBJQ29udGV4dCwgSVNjcm9sbENvbmZpZyB9IGZyb20gXCIuL3Njcm9sbC1zdGVwXCI7XG5pbXBvcnQgeyBub3csIHN0ZXAgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcC5qc1wiO1xuXG4vLyBodHRwczovL2RyYWZ0cy5jc3N3Zy5vcmcvY3Nzb20tdmlldy8jbm9ybWFsaXplLW5vbi1maW5pdGUtdmFsdWVzXG5jb25zdCBub25GaW5pdGUgPSAodmFsdWU6IHVua25vd24pOiBudW1iZXIgPT4ge1xuICAgIGlmICghaXNGaW5pdGUodmFsdWUgYXMgbnVtYmVyKSkge1xuICAgICAgICByZXR1cm4gMDtcbiAgICB9XG4gICAgcmV0dXJuIE51bWJlcih2YWx1ZSk7XG59O1xuXG5jb25zdCBpc0Nvbm5lY3RlZCA9IChub2RlOiBOb2RlKSA9PiB7XG4gICAgcmV0dXJuIChcbiAgICAgICAgbm9kZS5pc0Nvbm5lY3RlZCA/P1xuICAgICAgICAoIW5vZGUub3duZXJEb2N1bWVudCB8fFxuICAgICAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWJpdHdpc2VcbiAgICAgICAgICAgICEobm9kZS5vd25lckRvY3VtZW50LmNvbXBhcmVEb2N1bWVudFBvc2l0aW9uKG5vZGUpICYgLyoqIERPQ1VNRU5UX1BPU0lUSU9OX0RJU0NPTk5FQ1RFRCAqLyAxKSlcbiAgICApO1xufTtcblxuY29uc3Qgc2Nyb2xsV2l0aE9wdGlvbnMgPSAoZWxlbWVudDogRWxlbWVudCwgb3B0aW9uczogUmVhZG9ubHk8U2Nyb2xsVG9PcHRpb25zPiwgY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQgPT4ge1xuICAgIGlmICghaXNDb25uZWN0ZWQoZWxlbWVudCkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHN0YXJ0WCA9IGVsZW1lbnQuc2Nyb2xsTGVmdDtcbiAgICBjb25zdCBzdGFydFkgPSBlbGVtZW50LnNjcm9sbFRvcDtcblxuICAgIGNvbnN0IHRhcmdldFggPSBub25GaW5pdGUob3B0aW9ucy5sZWZ0ID8/IHN0YXJ0WCk7XG4gICAgY29uc3QgdGFyZ2V0WSA9IG5vbkZpbml0ZShvcHRpb25zLnRvcCA/PyBzdGFydFkpO1xuXG4gICAgaWYgKHRhcmdldFggPT09IHN0YXJ0WCAmJiB0YXJnZXRZID09PSBzdGFydFkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGZhbGxiYWNrID0gYmFja3VwTWV0aG9kKEhUTUxFbGVtZW50LnByb3RvdHlwZSwgXCJzY3JvbGxcIiwgZWxlbWVudFNjcm9sbFhZKTtcbiAgICBjb25zdCBtZXRob2QgPSBiYWNrdXBNZXRob2QoT2JqZWN0LmdldFByb3RvdHlwZU9mKGVsZW1lbnQpIGFzIEVsZW1lbnQsIFwic2Nyb2xsXCIsIGZhbGxiYWNrKS5iaW5kKGVsZW1lbnQpO1xuXG4gICAgaWYgKG9wdGlvbnMuYmVoYXZpb3IgIT09IFwic21vb3RoXCIpIHtcbiAgICAgICAgbWV0aG9kKHRhcmdldFgsIHRhcmdldFkpO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcmVtb3ZlRXZlbnRMaXN0ZW5lciA9ICgpID0+IHtcbiAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJ3aGVlbFwiLCBjYW5jZWxTY3JvbGwpO1xuICAgICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInRvdWNobW92ZVwiLCBjYW5jZWxTY3JvbGwpO1xuICAgIH07XG5cbiAgICBjb25zdCBjb250ZXh0OiBJQ29udGV4dCA9IHtcbiAgICAgICAgLi4uY29uZmlnLFxuICAgICAgICB0aW1lU3RhbXA6IG5vdygpLFxuICAgICAgICBzdGFydFgsXG4gICAgICAgIHN0YXJ0WSxcbiAgICAgICAgdGFyZ2V0WCxcbiAgICAgICAgdGFyZ2V0WSxcbiAgICAgICAgcmFmSWQ6IDAsXG4gICAgICAgIG1ldGhvZCxcbiAgICAgICAgY2FsbGJhY2s6IHJlbW92ZUV2ZW50TGlzdGVuZXIsXG4gICAgfTtcblxuICAgIGNvbnN0IGNhbmNlbFNjcm9sbCA9ICgpID0+IHtcbiAgICAgICAgd2luZG93LmNhbmNlbEFuaW1hdGlvbkZyYW1lKGNvbnRleHQucmFmSWQpO1xuICAgICAgICByZW1vdmVFdmVudExpc3RlbmVyKCk7XG4gICAgfTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwid2hlZWxcIiwgY2FuY2VsU2Nyb2xsLCB7XG4gICAgICAgIHBhc3NpdmU6IHRydWUsXG4gICAgICAgIG9uY2U6IHRydWUsXG4gICAgfSk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJ0b3VjaG1vdmVcIiwgY2FuY2VsU2Nyb2xsLCB7XG4gICAgICAgIHBhc3NpdmU6IHRydWUsXG4gICAgICAgIG9uY2U6IHRydWUsXG4gICAgfSk7XG5cbiAgICBzdGVwKGNvbnRleHQpO1xufTtcblxuY29uc3QgaXNXaW5kb3cgPSAob2JqOiB1bmtub3duKTogb2JqIGlzIFdpbmRvdyA9PiAob2JqIGFzIFdpbmRvdykud2luZG93ID09PSBvYmo7XG5cbmludGVyZmFjZSBTY3JvbGxNZXRob2Q8VCBleHRlbmRzIEVsZW1lbnQgfCB0eXBlb2Ygd2luZG93PiB7XG4gICAgKHRhcmdldDogVCwgc2Nyb2xsT3B0aW9ucz86IFNjcm9sbFRvT3B0aW9ucywgY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQ7XG59XG5cbmNvbnN0IGNyZWF0ZVNjcm9sbCA9XG4gICAgPFQgZXh0ZW5kcyBFbGVtZW50IHwgdHlwZW9mIHdpbmRvdz4oc2Nyb2xsTmFtZTogXCJzY3JvbGxcIiB8IFwic2Nyb2xsVG9cIiB8IFwic2Nyb2xsQnlcIik6IFNjcm9sbE1ldGhvZDxUPiA9PlxuICAgICh0YXJnZXQsIHNjcm9sbE9wdGlvbnMsIGNvbmZpZyk6IHZvaWQgPT4ge1xuICAgICAgICBjb25zdCBbZWxlbWVudCwgc2Nyb2xsVHlwZV06IFtFbGVtZW50LCBcIldpbmRvd1wiIHwgXCJFbGVtZW50XCJdID0gaXNXaW5kb3codGFyZ2V0KVxuICAgICAgICAgICAgPyBbc2Nyb2xsaW5nRWxlbWVudCh0YXJnZXQuZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50KSwgXCJXaW5kb3dcIl1cbiAgICAgICAgICAgIDogW3RhcmdldCwgXCJFbGVtZW50XCJdO1xuXG4gICAgICAgIGNvbnN0IG9wdGlvbnMgPSBzY3JvbGxPcHRpb25zID8/IHt9O1xuXG4gICAgICAgIGlmICghaXNPYmplY3Qob3B0aW9ucykpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoZmFpbGVkRXhlY3V0ZShzY3JvbGxOYW1lLCBzY3JvbGxUeXBlKSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIWNoZWNrQmVoYXZpb3Iob3B0aW9ucy5iZWhhdmlvcikpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoZmFpbGVkRXhlY3V0ZUludmFsaWRFbnVtVmFsdWUoc2Nyb2xsTmFtZSwgc2Nyb2xsVHlwZSwgb3B0aW9ucy5iZWhhdmlvcikpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHNjcm9sbE5hbWUgPT09IFwic2Nyb2xsQnlcIikge1xuICAgICAgICAgICAgb3B0aW9ucy5sZWZ0ID0gbm9uRmluaXRlKG9wdGlvbnMubGVmdCkgKyBlbGVtZW50LnNjcm9sbExlZnQ7XG4gICAgICAgICAgICBvcHRpb25zLnRvcCA9IG5vbkZpbml0ZShvcHRpb25zLnRvcCkgKyBlbGVtZW50LnNjcm9sbFRvcDtcbiAgICAgICAgfVxuXG4gICAgICAgIHNjcm9sbFdpdGhPcHRpb25zKGVsZW1lbnQsIG9wdGlvbnMsIGNvbmZpZyk7XG4gICAgfTtcblxuZXhwb3J0IGNvbnN0IHNjcm9sbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVTY3JvbGwoXCJzY3JvbGxcIik7XG5leHBvcnQgY29uc3Qgc2Nyb2xsVG8gPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlU2Nyb2xsKFwic2Nyb2xsVG9cIik7XG5leHBvcnQgY29uc3Qgc2Nyb2xsQnkgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlU2Nyb2xsKFwic2Nyb2xsQnlcIik7XG5cbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsID0gc2Nyb2xsIGFzIFNjcm9sbE1ldGhvZDxFbGVtZW50PjtcbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsVG8gPSBzY3JvbGxUbyBhcyBTY3JvbGxNZXRob2Q8RWxlbWVudD47XG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbEJ5ID0gc2Nyb2xsQnkgYXMgU2Nyb2xsTWV0aG9kPEVsZW1lbnQ+O1xuXG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsID0gc2Nyb2xsIGFzIFNjcm9sbE1ldGhvZDx0eXBlb2Ygd2luZG93PjtcbmV4cG9ydCBjb25zdCB3aW5kb3dTY3JvbGxUbyA9IHNjcm9sbFRvIGFzIFNjcm9sbE1ldGhvZDx0eXBlb2Ygd2luZG93PjtcbmV4cG9ydCBjb25zdCB3aW5kb3dTY3JvbGxCeSA9IHNjcm9sbEJ5IGFzIFNjcm9sbE1ldGhvZDx0eXBlb2Ygd2luZG93PjtcbiIsIi8qIGVzbGludC1kaXNhYmxlIG5vLWJpdHdpc2UgKi9cbmltcG9ydCB7IGNoZWNrQmVoYXZpb3IsIGZhaWxlZEV4ZWN1dGVJbnZhbGlkRW51bVZhbHVlLCBzY3JvbGxpbmdFbGVtZW50IH0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcFwiO1xuaW1wb3J0IHsgZWxlbWVudFNjcm9sbCB9IGZyb20gXCIuL3Njcm9sbC5qc1wiO1xuXG5jb25zdCBlbnVtIFNjcm9sbEFsaWdubWVudCB7XG4gICAgVG9FZGdlSWZOZWVkZWQsXG4gICAgQ2VudGVyQWx3YXlzLFxuICAgIExlZnRPclRvcCxcbiAgICBSaWdodE9yQm90dG9tLFxufVxuXG5jb25zdCBlbnVtIFdyaXRpbmdNb2RlIHtcbiAgICBIb3Jpem9udGFsVGIsXG4gICAgVmVydGljYWxSbCxcbiAgICBWZXJ0aWNhbExyLFxuICAgIFNpZGV3YXlzUmwsXG4gICAgU2lkZXdheXNMcixcbn1cblxuLy8gaHR0cHM6Ly9kcmFmdHMuY3Nzd2cub3JnL2Nzcy13cml0aW5nLW1vZGVzLTQvI2Jsb2NrLWZsb3dcbmNvbnN0IG5vcm1hbGl6ZVdyaXRpbmdNb2RlID0gKHdyaXRpbmdNb2RlOiBzdHJpbmcpOiBXcml0aW5nTW9kZSA9PiB7XG4gICAgc3dpdGNoICh3cml0aW5nTW9kZSkge1xuICAgICAgICBjYXNlIFwiaG9yaXpvbnRhbC10YlwiOlxuICAgICAgICBjYXNlIFwibHJcIjpcbiAgICAgICAgY2FzZSBcImxyLXRiXCI6XG4gICAgICAgIGNhc2UgXCJybFwiOlxuICAgICAgICBjYXNlIFwicmwtdGJcIjpcbiAgICAgICAgICAgIHJldHVybiBXcml0aW5nTW9kZS5Ib3Jpem9udGFsVGI7XG5cbiAgICAgICAgY2FzZSBcInZlcnRpY2FsLXJsXCI6XG4gICAgICAgIGNhc2UgXCJ0YlwiOlxuICAgICAgICBjYXNlIFwidGItcmxcIjpcbiAgICAgICAgICAgIHJldHVybiBXcml0aW5nTW9kZS5WZXJ0aWNhbFJsO1xuXG4gICAgICAgIGNhc2UgXCJ2ZXJ0aWNhbC1sclwiOlxuICAgICAgICBjYXNlIFwidGItbHJcIjpcbiAgICAgICAgICAgIHJldHVybiBXcml0aW5nTW9kZS5WZXJ0aWNhbExyO1xuXG4gICAgICAgIGNhc2UgXCJzaWRld2F5cy1ybFwiOlxuICAgICAgICAgICAgcmV0dXJuIFdyaXRpbmdNb2RlLlNpZGV3YXlzUmw7XG5cbiAgICAgICAgY2FzZSBcInNpZGV3YXlzLWxyXCI6XG4gICAgICAgICAgICByZXR1cm4gV3JpdGluZ01vZGUuU2lkZXdheXNMcjtcbiAgICB9XG5cbiAgICByZXR1cm4gV3JpdGluZ01vZGUuSG9yaXpvbnRhbFRiO1xufTtcblxudHlwZSBUdXBsZTI8VD4gPSBbVCwgVF07XG5cbmNvbnN0IGNhbGNQaHlzaWNhbEF4aXMgPSA8VD4od3JpdGluZ01vZGU6IFdyaXRpbmdNb2RlLCBpc0xUUjogYm9vbGVhbiwgaFBvczogVCwgdlBvczogVCk6IFtudW1iZXIsIFQsIFRdID0+IHtcbiAgICAvKiogIDBie3ZlcnRpY2FsfXtob3Jpem9udGFsfSAgMDogbm9ybWFsLCAxOiByZXZlcnNlICovXG4gICAgbGV0IGxheW91dCA9IDBiMDA7XG5cbiAgICBjb25zdCBlbnVtIE9QIHtcbiAgICAgICAgUmV2ZXJzZUhvcml6b250YWwgPSAwYjAxLFxuICAgICAgICBSZXZlcnNlVmVydGljYWwgPSAwYjEwLFxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFdyaXRpbmdNb2RlLlZlcnRpY2FsTHI6IOKGk+KGklxuICAgICAqIHwgMSB8IDQgfCAgIHxcbiAgICAgKiB8IDIgfCA1IHwgICB8XG4gICAgICogfCAzIHwgICB8ICAgfFxuICAgICAqXG4gICAgICogUlRMOiDihpHihpJcbiAgICAgKiB8IDMgfCAgIHwgICB8XG4gICAgICogfCAyIHwgNSB8ICAgfFxuICAgICAqIHwgMSB8IDQgfCAgIHxcbiAgICAgKi9cbiAgICBpZiAoIWlzTFRSKSB7XG4gICAgICAgIGxheW91dCBePSBPUC5SZXZlcnNlVmVydGljYWw7XG4gICAgfVxuXG4gICAgc3dpdGNoICh3cml0aW5nTW9kZSkge1xuICAgICAgICAvKipcbiAgICAgICAgICog4oaT4oaSXG4gICAgICAgICAqIHwgMSB8IDIgfCAzIHxcbiAgICAgICAgICogfCA0IHwgNSB8ICAgfFxuICAgICAgICAgKiB8ICAgfCAgIHwgICB8XG4gICAgICAgICAqXG4gICAgICAgICAqIFJUTDog4oaT4oaQXG4gICAgICAgICAqIHwgMyB8IDIgfCAxIHxcbiAgICAgICAgICogfCAgIHwgNSB8IDQgfFxuICAgICAgICAgKiB8ICAgfCAgIHwgICB8XG4gICAgICAgICAqL1xuICAgICAgICBjYXNlIFdyaXRpbmdNb2RlLkhvcml6b250YWxUYjpcbiAgICAgICAgICAgIC8vIHN3YXAgaG9yaXpvbnRhbCBhbmQgdmVydGljYWxcbiAgICAgICAgICAgIGxheW91dCA9IChsYXlvdXQgPj4gMSkgfCAoKGxheW91dCAmIDEpIDw8IDEpO1xuICAgICAgICAgICAgW2hQb3MsIHZQb3NdID0gW3ZQb3MsIGhQb3NdO1xuICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgLyoqXG4gICAgICAgICAqIOKGk+KGkFxuICAgICAgICAgKiB8ICAgfCA0IHwgMSB8XG4gICAgICAgICAqIHwgICB8IDUgfCAyIHxcbiAgICAgICAgICogfCAgIHwgICB8IDMgfFxuICAgICAgICAgKlxuICAgICAgICAgKiBSVEw6IOKGkeKGkFxuICAgICAgICAgKiB8ICAgfCAgIHwgMyB8XG4gICAgICAgICAqIHwgICB8IDUgfCAyIHxcbiAgICAgICAgICogfCAgIHwgNCB8IDEgfFxuICAgICAgICAgKi9cbiAgICAgICAgY2FzZSBXcml0aW5nTW9kZS5WZXJ0aWNhbFJsOlxuICAgICAgICBjYXNlIFdyaXRpbmdNb2RlLlNpZGV3YXlzUmw6XG4gICAgICAgICAgICAvLyAgcmV2ZXJzZSBob3Jpem9udGFsXG4gICAgICAgICAgICBsYXlvdXQgXj0gT1AuUmV2ZXJzZUhvcml6b250YWw7XG4gICAgICAgICAgICBicmVhaztcblxuICAgICAgICAvKipcbiAgICAgICAgICog4oaR4oaSXG4gICAgICAgICAqIHwgMyB8ICAgfCAgIHxcbiAgICAgICAgICogfCAyIHwgNSB8ICAgfFxuICAgICAgICAgKiB8IDEgfCA0IHwgICB8XG4gICAgICAgICAqXG4gICAgICAgICAqIFJUTDog4oaT4oaSXG4gICAgICAgICAqIHwgMSB8IDQgfCAgIHxcbiAgICAgICAgICogfCAyIHwgNSB8ICAgfFxuICAgICAgICAgKiB8IDMgfCAgIHwgICB8XG4gICAgICAgICAqL1xuICAgICAgICBjYXNlIFdyaXRpbmdNb2RlLlNpZGV3YXlzTHI6XG4gICAgICAgICAgICAvLyByZXZlcnNlIHZlcnRpY2FsXG4gICAgICAgICAgICBsYXlvdXQgXj0gT1AuUmV2ZXJzZVZlcnRpY2FsO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgcmV0dXJuIFtsYXlvdXQsIGhQb3MsIHZQb3NdO1xufTtcblxuY29uc3QgaXNYUmV2ZXJzZWQgPSAoY29tcHV0ZWRTdHlsZTogUmVhZG9ubHk8Q1NTU3R5bGVEZWNsYXJhdGlvbj4pOiBib29sZWFuID0+IHtcbiAgICBjb25zdCBsYXlvdXQgPSBjYWxjUGh5c2ljYWxBeGlzKFxuICAgICAgICBub3JtYWxpemVXcml0aW5nTW9kZShjb21wdXRlZFN0eWxlLndyaXRpbmdNb2RlKSxcbiAgICAgICAgY29tcHV0ZWRTdHlsZS5kaXJlY3Rpb24gIT09IFwicnRsXCIsXG4gICAgICAgIHVuZGVmaW5lZCxcbiAgICAgICAgdW5kZWZpbmVkLFxuICAgIClbMF07XG4gICAgcmV0dXJuIChsYXlvdXQgJiAxKSA9PT0gMTtcbn07XG5cbi8vIGh0dHBzOi8vc291cmNlLmNocm9taXVtLm9yZy9jaHJvbWl1bS9jaHJvbWl1bS9zcmMvKy9tYWluOnRoaXJkX3BhcnR5L2JsaW5rL3JlbmRlcmVyL2NvcmUvZG9tL2VsZW1lbnQuY2M7bD0xMDk3LTExODk7ZHJjPTZhNzUzM2Q0YTFlOWYyMzcyMjIzYTlkOTEyYTllNTNhNmZhMzVhZTBcbmNvbnN0IHRvUGh5c2ljYWxBbGlnbm1lbnQgPSAoXG4gICAgb3B0aW9uczogUmVhZG9ubHk8U2Nyb2xsSW50b1ZpZXdPcHRpb25zPixcbiAgICB3cml0aW5nTW9kZTogV3JpdGluZ01vZGUsXG4gICAgaXNMVFI6IGJvb2xlYW4sXG4pOiBUdXBsZTI8U2Nyb2xsQWxpZ25tZW50PiA9PiB7XG4gICAgY29uc3QgW2xheW91dCwgaFBvcywgdlBvc10gPSBjYWxjUGh5c2ljYWxBeGlzKFxuICAgICAgICB3cml0aW5nTW9kZSxcbiAgICAgICAgaXNMVFIsXG4gICAgICAgIG9wdGlvbnMuYmxvY2sgfHwgXCJzdGFydFwiLFxuICAgICAgICBvcHRpb25zLmlubGluZSB8fCBcIm5lYXJlc3RcIixcbiAgICApO1xuXG4gICAgcmV0dXJuIFtoUG9zLCB2UG9zXS5tYXAoKHZhbHVlLCBpbmRleCkgPT4ge1xuICAgICAgICBzd2l0Y2ggKHZhbHVlKSB7XG4gICAgICAgICAgICBjYXNlIFwiY2VudGVyXCI6XG4gICAgICAgICAgICAgICAgcmV0dXJuIFNjcm9sbEFsaWdubWVudC5DZW50ZXJBbHdheXM7XG4gICAgICAgICAgICBjYXNlIFwibmVhcmVzdFwiOlxuICAgICAgICAgICAgICAgIHJldHVybiBTY3JvbGxBbGlnbm1lbnQuVG9FZGdlSWZOZWVkZWQ7XG5cbiAgICAgICAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgICAgICAgICBjb25zdCByZXZlcnNlID0gKGxheW91dCA+PiBpbmRleCkgJiAxO1xuICAgICAgICAgICAgICAgIHJldHVybiAodmFsdWUgPT09IFwic3RhcnRcIikgPT09ICFyZXZlcnNlID8gU2Nyb2xsQWxpZ25tZW50LkxlZnRPclRvcCA6IFNjcm9sbEFsaWdubWVudC5SaWdodE9yQm90dG9tO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSkgYXMgVHVwbGUyPFNjcm9sbEFsaWdubWVudD47XG59O1xuXG4vLyBjb2RlIGZyb20gc3RpcHNhbi9jb21wdXRlLXNjcm9sbC1pbnRvLXZpZXdcbi8vIGh0dHBzOi8vZ2l0aHViLmNvbS9zdGlwc2FuL2NvbXB1dGUtc2Nyb2xsLWludG8tdmlldy9ibG9iLzUzOTZjNmI3OGFmNWQwYmJjZTExYTdjNGU5M2NjMzE0NjU0NmZjZDMvc3JjL2luZGV4LnRzXG4vKipcbiAqIEZpbmQgb3V0IHdoaWNoIGVkZ2UgdG8gYWxpZ24gYWdhaW5zdCB3aGVuIGxvZ2ljYWwgc2Nyb2xsIHBvc2l0aW9uIGlzIFwibmVhcmVzdFwiXG4gKiBJbnRlcmVzdGluZyBmYWN0OiBcIm5lYXJlc3RcIiB3b3JrcyBzaW1pbGFyaWx5IHRvIFwiaWYtbmVlZGVkXCIsIGlmIHRoZSBlbGVtZW50IGlzIGZ1bGx5IHZpc2libGUgaXQgd2lsbCBub3Qgc2Nyb2xsIGl0XG4gKlxuICogTGVnZW5kczpcbiAqIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkCDilI8g4pSBIOKUgSDilIEg4pSTXG4gKiDilIIgdGFyZ2V0IOKUgiAgIGZyYW1lXG4gKiDilJTilIDilIDilIDilIDilIDilIDilIDilIDilJgg4pSXIOKUgSDilIEg4pSBIOKUm1xuICovXG5jb25zdCBtYXBOZWFyZXN0ID0gKFxuICAgIGFsaWduOiBTY3JvbGxBbGlnbm1lbnQsXG4gICAgc2Nyb2xsaW5nRWRnZVN0YXJ0OiBudW1iZXIsXG4gICAgc2Nyb2xsaW5nRWRnZUVuZDogbnVtYmVyLFxuICAgIHNjcm9sbGluZ1NpemU6IG51bWJlcixcbiAgICBlbGVtZW50RWRnZVN0YXJ0OiBudW1iZXIsXG4gICAgZWxlbWVudEVkZ2VFbmQ6IG51bWJlcixcbiAgICBlbGVtZW50U2l6ZTogbnVtYmVyLFxuKTogRXhjbHVkZTxTY3JvbGxBbGlnbm1lbnQsIFNjcm9sbEFsaWdubWVudC5Ub0VkZ2VJZk5lZWRlZD4gfCBudWxsID0+IHtcbiAgICBpZiAoYWxpZ24gIT09IFNjcm9sbEFsaWdubWVudC5Ub0VkZ2VJZk5lZWRlZCkge1xuICAgICAgICByZXR1cm4gYWxpZ247XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEEgYW5kIGVsZW1lbnQgZWRnZSBCIGFyZSBib3RoIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEEgYW5kIHNjcm9sbGluZyBib3ggZWRnZSBCXG4gICAgICpcbiAgICAgKiAgICAgICAgICDilIzilIDilIDilJBcbiAgICAgKiAgICAgICAg4pSP4pSB4pSC4pSB4pSB4pSC4pSB4pSTXG4gICAgICogICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAg4pSDIOKUgiAg4pSCIOKUgyAgICAgICAgZG8gbm90aGluZ1xuICAgICAqICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgIOKUl+KUgeKUguKUgeKUgeKUguKUgeKUm1xuICAgICAqICAgICAgICAgIOKUlOKUgOKUgOKUmFxuICAgICAqXG4gICAgICogIElmIGVsZW1lbnQgZWRnZSBDIGFuZCBlbGVtZW50IGVkZ2UgRCBhcmUgYm90aCBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBDIGFuZCBzY3JvbGxpbmcgYm94IGVkZ2UgRFxuICAgICAqXG4gICAgICogICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJNcbiAgICAgKiAgIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkFxuICAgICAqICAg4pSC4pSDICAgICAgICAg4pSD4pSCICAgICAgICBkbyBub3RoaW5nXG4gICAgICogICDilJTilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJhcbiAgICAgKiAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUm1xuICAgICAqL1xuICAgIGlmIChcbiAgICAgICAgKGVsZW1lbnRFZGdlU3RhcnQgPCBzY3JvbGxpbmdFZGdlU3RhcnQgJiYgZWxlbWVudEVkZ2VFbmQgPiBzY3JvbGxpbmdFZGdlRW5kKSB8fFxuICAgICAgICAoZWxlbWVudEVkZ2VTdGFydCA+IHNjcm9sbGluZ0VkZ2VTdGFydCAmJiBlbGVtZW50RWRnZUVuZCA8IHNjcm9sbGluZ0VkZ2VFbmQpXG4gICAgKSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBBIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEEgYW5kIGVsZW1lbnQgaGVpZ2h0IGlzIGxlc3MgdGhhbiBzY3JvbGxpbmcgYm94IGhlaWdodFxuICAgICAqXG4gICAgICogICAgICAgICAg4pSM4pSA4pSA4pSQXG4gICAgICogICAgICAgIOKUj+KUgeKUguKUgeKUgeKUguKUgeKUkyAgICAgICAgIOKUj+KUgeKUjOKUgeKUgeKUkOKUgeKUk1xuICAgICAqICAgICAgICAgIOKUlOKUgOKUgOKUmCAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICBmcm9tICDilIMgICAgICDilIMgICAgIHRvICDilIMg4pSU4pSA4pSA4pSYIOKUg1xuICAgICAqXG4gICAgICogICAgICAgIOKUl+KUgSDilIHilIEg4pSB4pSbICAgICAgICAg4pSX4pSBIOKUgeKUgSDilIHilJtcbiAgICAgKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBCIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEIgYW5kIGVsZW1lbnQgaGVpZ2h0IGlzIGdyZWF0ZXIgdGhhbiBzY3JvbGxpbmcgYm94IGhlaWdodFxuICAgICAqXG4gICAgICogICAgICAgIOKUj+KUgSDilIHilIEg4pSB4pSTICAgICAgICAg4pSP4pSB4pSM4pSB4pSB4pSQ4pSB4pSTXG4gICAgICogICAgICAgICAgICAgICAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICBmcm9tICDilIMg4pSM4pSA4pSA4pSQIOKUgyAgICAgdG8gIOKUgyDilIIgIOKUgiDilINcbiAgICAgKiAgICAgICAgICDilIIgIOKUgiAgICAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICDilJfilIHilILilIHilIHilILilIHilJsgICAgICAgICDilJfilIHilILilIHilIHilILilIHilJtcbiAgICAgKiAgICAgICAgICDilIIgIOKUgiAgICAgICAgICAgICDilJTilIDilIDilJhcbiAgICAgKiAgICAgICAgICDilIIgIOKUglxuICAgICAqICAgICAgICAgIOKUlOKUgOKUgOKUmFxuICAgICAqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEMgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgQyBhbmQgZWxlbWVudCB3aWR0aCBpcyBsZXNzIHRoYW4gc2Nyb2xsaW5nIGJveCB3aWR0aFxuICAgICAqXG4gICAgICogICAgICAgZnJvbSAgICAgICAgICAgICAgICAgdG9cbiAgICAgKiAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUkyAgICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTXG4gICAgICogIOKUjOKUgOKUgOKUgOKUkCAgICAgICAgICAgICAgICAg4pSM4pSA4pSA4pSA4pSQXG4gICAgICogIOKUgiDilIMg4pSCICAgICAgIOKUgyAgICAgICAgIOKUgyAgIOKUgiAgICAg4pSDXG4gICAgICogIOKUlOKUgOKUgOKUgOKUmCAgICAgICAgICAgICAgICAg4pSU4pSA4pSA4pSA4pSYXG4gICAgICogICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJsgICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUm1xuICAgICAqXG4gICAgICogSWYgZWxlbWVudCBlZGdlIEQgaXMgb3V0c2lkZSBzY3JvbGxpbmcgYm94IGVkZ2UgRCBhbmQgZWxlbWVudCB3aWR0aCBpcyBncmVhdGVyIHRoYW4gc2Nyb2xsaW5nIGJveCB3aWR0aFxuICAgICAqXG4gICAgICogICAgICAgZnJvbSAgICAgICAgICAgICAgICAgdG9cbiAgICAgKiAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUkyAgICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTXG4gICAgICogICAgICAgIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkCAgIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkFxuICAgICAqICAgIOKUgyAgIOKUgiAgICAg4pSDICAgICDilIIgICDilIMgICAgICAgICDilIMg4pSCXG4gICAgICogICAgICAgIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmCAgIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmFxuICAgICAqICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbICAgICAgICAg4pSXIOKUgSDilIEg4pSBIOKUgSDilJtcbiAgICAgKi9cbiAgICBpZiAoXG4gICAgICAgIChlbGVtZW50RWRnZVN0YXJ0IDw9IHNjcm9sbGluZ0VkZ2VTdGFydCAmJiBlbGVtZW50U2l6ZSA8PSBzY3JvbGxpbmdTaXplKSB8fFxuICAgICAgICAoZWxlbWVudEVkZ2VFbmQgPj0gc2Nyb2xsaW5nRWRnZUVuZCAmJiBlbGVtZW50U2l6ZSA+PSBzY3JvbGxpbmdTaXplKVxuICAgICkge1xuICAgICAgICByZXR1cm4gU2Nyb2xsQWxpZ25tZW50LkxlZnRPclRvcDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQiBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBCIGFuZCBlbGVtZW50IGhlaWdodCBpcyBsZXNzIHRoYW4gc2Nyb2xsaW5nIGJveCBoZWlnaHRcbiAgICAgKlxuICAgICAqICAgICAgICDilI/ilIEg4pSB4pSBIOKUgeKUkyAgICAgICAgIOKUj+KUgSDilIHilIEg4pSB4pSTXG4gICAgICpcbiAgICAgKiAgZnJvbSAg4pSDICAgICAg4pSDICAgICB0byAg4pSDIOKUjOKUgOKUgOKUkCDilINcbiAgICAgKiAgICAgICAgICDilIzilIDilIDilJAgICAgICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAg4pSX4pSB4pSC4pSB4pSB4pSC4pSB4pSbICAgICAgICAg4pSX4pSB4pSU4pSB4pSB4pSY4pSB4pSbXG4gICAgICogICAgICAgICAg4pSU4pSA4pSA4pSYXG4gICAgICpcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgQSBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBBIGFuZCBlbGVtZW50IGhlaWdodCBpcyBncmVhdGVyIHRoYW4gc2Nyb2xsaW5nIGJveCBoZWlnaHRcbiAgICAgKlxuICAgICAqICAgICAgICAgIOKUjOKUgOKUgOKUkFxuICAgICAqICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogICAgICAgICAg4pSCICDilIIgICAgICAgICAgICAg4pSM4pSA4pSA4pSQXG4gICAgICogICAgICAgIOKUj+KUgeKUguKUgeKUgeKUguKUgeKUkyAgICAgICAgIOKUj+KUgeKUguKUgeKUgeKUguKUgeKUk1xuICAgICAqICAgICAgICAgIOKUgiAg4pSCICAgICAgICAgICAgIOKUgiAg4pSCXG4gICAgICogIGZyb20gIOKUgyDilJTilIDilIDilJgg4pSDICAgICB0byAg4pSDIOKUgiAg4pSCIOKUg1xuICAgICAqICAgICAgICAgICAgICAgICAgICAgICAgICAg4pSCICDilIJcbiAgICAgKiAgICAgICAg4pSX4pSBIOKUgeKUgSDilIHilJsgICAgICAgICDilJfilIHilJTilIHilIHilJjilIHilJtcbiAgICAgKlxuICAgICAqIElmIGVsZW1lbnQgZWRnZSBDIGlzIG91dHNpZGUgc2Nyb2xsaW5nIGJveCBlZGdlIEMgYW5kIGVsZW1lbnQgd2lkdGggaXMgZ3JlYXRlciB0aGFuIHNjcm9sbGluZyBib3ggd2lkdGhcbiAgICAgKlxuICAgICAqICAgICAgICAgICBmcm9tICAgICAgICAgICAgICAgICB0b1xuICAgICAqICAgICAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUkyAgICAgICAgIOKUjyDilIEg4pSBIOKUgSDilIEg4pSTXG4gICAgICogIOKUjOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUkCAgICAgICAgICAg4pSM4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSQXG4gICAgICogIOKUgiAgICAg4pSDICAgICDilIIgICDilIMgICAgICAg4pSCIOKUgyAgICAgICAgIOKUg1xuICAgICAqICDilJTilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilJggICAgICAgICAgIOKUlOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUmFxuICAgICAqICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUmyAgICAgICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbXG4gICAgICpcbiAgICAgKiBJZiBlbGVtZW50IGVkZ2UgRCBpcyBvdXRzaWRlIHNjcm9sbGluZyBib3ggZWRnZSBEIGFuZCBlbGVtZW50IHdpZHRoIGlzIGxlc3MgdGhhbiBzY3JvbGxpbmcgYm94IHdpZHRoXG4gICAgICpcbiAgICAgKiAgICAgICAgICAgZnJvbSAgICAgICAgICAgICAgICAgdG9cbiAgICAgKiAgICAgICAg4pSPIOKUgSDilIEg4pSBIOKUgSDilJMgICAgICAgICDilI8g4pSBIOKUgSDilIEg4pSBIOKUk1xuICAgICAqICAgICAgICAgICAgICAgIOKUjOKUgOKUgOKUgOKUkCAgICAgICAgICAgICDilIzilIDilIDilIDilJBcbiAgICAgKiAgICAgICAg4pSDICAgICAgIOKUgiDilIMg4pSCICAgICAgIOKUgyAgICAg4pSCICAg4pSDXG4gICAgICogICAgICAgICAgICAgICAg4pSU4pSA4pSA4pSA4pSYICAgICAgICAgICAgIOKUlOKUgOKUgOKUgOKUmFxuICAgICAqICAgICAgICDilJcg4pSBIOKUgSDilIEg4pSBIOKUmyAgICAgICAgIOKUlyDilIEg4pSBIOKUgSDilIEg4pSbXG4gICAgICpcbiAgICAgKi9cbiAgICBpZiAoXG4gICAgICAgIChlbGVtZW50RWRnZUVuZCA+IHNjcm9sbGluZ0VkZ2VFbmQgJiYgZWxlbWVudFNpemUgPCBzY3JvbGxpbmdTaXplKSB8fFxuICAgICAgICAoZWxlbWVudEVkZ2VTdGFydCA8IHNjcm9sbGluZ0VkZ2VTdGFydCAmJiBlbGVtZW50U2l6ZSA+IHNjcm9sbGluZ1NpemUpXG4gICAgKSB7XG4gICAgICAgIHJldHVybiBTY3JvbGxBbGlnbm1lbnQuUmlnaHRPckJvdHRvbTtcbiAgICB9XG5cbiAgICByZXR1cm4gbnVsbDtcbn07XG5cbmNvbnN0IGNhbk92ZXJmbG93ID0gKG92ZXJmbG93OiBzdHJpbmcgfCBudWxsKTogYm9vbGVhbiA9PiB7XG4gICAgcmV0dXJuIG92ZXJmbG93ICE9PSBcInZpc2libGVcIiAmJiBvdmVyZmxvdyAhPT0gXCJjbGlwXCI7XG59O1xuXG5jb25zdCBnZXRGcmFtZUVsZW1lbnQgPSAoZWxlbWVudDogRWxlbWVudCk6IEVsZW1lbnQgfCBudWxsID0+IHtcbiAgICB0cnkge1xuICAgICAgICByZXR1cm4gZWxlbWVudC5vd25lckRvY3VtZW50LmRlZmF1bHRWaWV3Py5mcmFtZUVsZW1lbnQgfHwgbnVsbDtcbiAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufTtcblxuY29uc3QgaXNTY3JvbGxhYmxlID0gKGVsZW1lbnQ6IEVsZW1lbnQsIGNvbXB1dGVkU3R5bGU6IFJlYWRvbmx5PENTU1N0eWxlRGVjbGFyYXRpb24+KTogYm9vbGVhbiA9PiB7XG4gICAgaWYgKGVsZW1lbnQuY2xpZW50SGVpZ2h0IDwgZWxlbWVudC5zY3JvbGxIZWlnaHQgfHwgZWxlbWVudC5jbGllbnRXaWR0aCA8IGVsZW1lbnQuc2Nyb2xsV2lkdGgpIHtcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIGNhbk92ZXJmbG93KGNvbXB1dGVkU3R5bGUub3ZlcmZsb3dZKSB8fFxuICAgICAgICAgICAgY2FuT3ZlcmZsb3coY29tcHV0ZWRTdHlsZS5vdmVyZmxvd1gpIHx8XG4gICAgICAgICAgICBlbGVtZW50ID09PSBzY3JvbGxpbmdFbGVtZW50KGVsZW1lbnQpXG4gICAgICAgICk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xufTtcblxuY29uc3QgcGFyZW50RWxlbWVudCA9IChlbGVtZW50OiBFbGVtZW50KTogRWxlbWVudCB8IG51bGwgPT4ge1xuICAgIGNvbnN0IHBOb2RlID0gZWxlbWVudC5wYXJlbnROb2RlO1xuICAgIGNvbnN0IHBFbGVtZW50ID0gZWxlbWVudC5wYXJlbnRFbGVtZW50O1xuXG4gICAgaWYgKHBFbGVtZW50ID09PSBudWxsICYmIHBOb2RlICE9PSBudWxsKSB7XG4gICAgICAgIGlmIChwTm9kZS5ub2RlVHlwZSA9PT0gLyoqIE5vZGUuRE9DVU1FTlRfRlJBR01FTlRfTk9ERSAqLyAxMSkge1xuICAgICAgICAgICAgcmV0dXJuIChwTm9kZSBhcyBTaGFkb3dSb290KS5ob3N0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChwTm9kZS5ub2RlVHlwZSA9PT0gLyoqIE5vZGUuRE9DVU1FTlRfTk9ERSAqLyA5KSB7XG4gICAgICAgICAgICByZXR1cm4gZ2V0RnJhbWVFbGVtZW50KGVsZW1lbnQpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHBFbGVtZW50O1xufTtcblxuY29uc3QgY2xhbXAgPSAodmFsdWU6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyID0+IHtcbiAgICBpZiAodmFsdWUgPCBtaW4pIHtcbiAgICAgICAgcmV0dXJuIG1pbjtcbiAgICB9XG5cbiAgICBpZiAodmFsdWUgPiBtYXgpIHtcbiAgICAgICAgcmV0dXJuIG1heDtcbiAgICB9XG5cbiAgICByZXR1cm4gdmFsdWU7XG59O1xuXG5jb25zdCBnZXRTdXBwb3J0ZWRTY3JvbGxNYXJnaW5Qcm9wZXJ0eSA9IChcbiAgICBvd25lckRvY3VtZW50OiBEb2N1bWVudCxcbik6IFwic2Nyb2xsLW1hcmdpblwiIHwgXCJzY3JvbGwtc25hcC1tYXJnaW5cIiB8IHVuZGVmaW5lZCA9PiB7XG4gICAgLy8gV2Via2l0IHVzZXMgXCJzY3JvbGwtc25hcC1tYXJnaW5cIiBodHRwczovL2J1Z3Mud2Via2l0Lm9yZy9zaG93X2J1Zy5jZ2k/aWQ9MTg5MjY1LlxuICAgIHJldHVybiAoW1wic2Nyb2xsLW1hcmdpblwiLCBcInNjcm9sbC1zbmFwLW1hcmdpblwiXSBhcyBjb25zdCkuZmlsdGVyKFxuICAgICAgICAocHJvcGVydHkpID0+IHByb3BlcnR5IGluIG93bmVyRG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLFxuICAgIClbMF07XG59O1xuXG5jb25zdCBnZXRFbGVtZW50U2Nyb2xsU25hcEFyZWEgPSAoXG4gICAgZWxlbWVudDogRWxlbWVudCxcbiAgICBlbGVtZW50UmVjdDogUmVhZG9ubHk8RE9NUmVjdD4sXG4gICAgY29tcHV0ZWRTdHlsZTogUmVhZG9ubHk8Q1NTU3R5bGVEZWNsYXJhdGlvbj4sXG4pOiBbdG9wOiBudW1iZXIsIHJpZ2h0OiBudW1iZXIsIGJvdHRvbTogbnVtYmVyLCBsZWZ0OiBudW1iZXJdID0+IHtcbiAgICBjb25zdCB7IHRvcCwgcmlnaHQsIGJvdHRvbSwgbGVmdCB9ID0gZWxlbWVudFJlY3Q7XG4gICAgY29uc3Qgc2Nyb2xsUHJvcGVydHkgPSBnZXRTdXBwb3J0ZWRTY3JvbGxNYXJnaW5Qcm9wZXJ0eShlbGVtZW50Lm93bmVyRG9jdW1lbnQpO1xuICAgIGlmICghc2Nyb2xsUHJvcGVydHkpIHtcbiAgICAgICAgcmV0dXJuIFt0b3AsIHJpZ2h0LCBib3R0b20sIGxlZnRdO1xuICAgIH1cblxuICAgIGNvbnN0IHNjcm9sbE1hcmdpblZhbHVlID0gKGVkZ2U6IFwidG9wXCIgfCBcInJpZ2h0XCIgfCBcImJvdHRvbVwiIHwgXCJsZWZ0XCIpOiBudW1iZXIgPT4ge1xuICAgICAgICBjb25zdCB2YWx1ZSA9IGNvbXB1dGVkU3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShgJHtzY3JvbGxQcm9wZXJ0eX0tJHtlZGdlfWApO1xuICAgICAgICByZXR1cm4gcGFyc2VJbnQodmFsdWUsIDEwKSB8fCAwO1xuICAgIH07XG5cbiAgICByZXR1cm4gW1xuICAgICAgICB0b3AgLSBzY3JvbGxNYXJnaW5WYWx1ZShcInRvcFwiKSxcbiAgICAgICAgcmlnaHQgKyBzY3JvbGxNYXJnaW5WYWx1ZShcInJpZ2h0XCIpLFxuICAgICAgICBib3R0b20gKyBzY3JvbGxNYXJnaW5WYWx1ZShcImJvdHRvbVwiKSxcbiAgICAgICAgbGVmdCAtIHNjcm9sbE1hcmdpblZhbHVlKFwibGVmdFwiKSxcbiAgICBdO1xufTtcblxuY29uc3QgY2FsY0FsaWduRWRnZSA9IChhbGlnbjogU2Nyb2xsQWxpZ25tZW50LCBzdGFydDogbnVtYmVyLCBlbmQ6IG51bWJlcik6IG51bWJlciA9PiB7XG4gICAgc3dpdGNoIChhbGlnbikge1xuICAgICAgICBjYXNlIFNjcm9sbEFsaWdubWVudC5DZW50ZXJBbHdheXM6XG4gICAgICAgICAgICByZXR1cm4gKHN0YXJ0ICsgZW5kKSAvIDI7XG5cbiAgICAgICAgY2FzZSBTY3JvbGxBbGlnbm1lbnQuUmlnaHRPckJvdHRvbTpcbiAgICAgICAgICAgIHJldHVybiBlbmQ7XG5cbiAgICAgICAgY2FzZSBTY3JvbGxBbGlnbm1lbnQuTGVmdE9yVG9wOlxuICAgICAgICBjYXNlIFNjcm9sbEFsaWdubWVudC5Ub0VkZ2VJZk5lZWRlZDpcbiAgICAgICAgICAgIHJldHVybiBzdGFydDtcbiAgICB9XG59O1xuXG5jb25zdCBnZXRGcmFtZVZpZXdwb3J0ID0gKGZyYW1lOiBFbGVtZW50LCBmcmFtZVJlY3Q6IFJlYWRvbmx5PERPTVJlY3Q+KSA9PiB7XG4gICAgY29uc3QgdmlzdWFsVmlld3BvcnQgPSBmcmFtZS5vd25lckRvY3VtZW50LmRlZmF1bHRWaWV3Py52aXN1YWxWaWV3cG9ydDtcbiAgICBjb25zdCBbeCwgeSwgd2lkdGgsIGhlaWdodF0gPVxuICAgICAgICBmcmFtZSA9PT0gc2Nyb2xsaW5nRWxlbWVudChmcmFtZSlcbiAgICAgICAgICAgID8gWzAsIDAsIHZpc3VhbFZpZXdwb3J0Py53aWR0aCA/PyBmcmFtZS5jbGllbnRXaWR0aCwgdmlzdWFsVmlld3BvcnQ/LmhlaWdodCA/PyBmcmFtZS5jbGllbnRIZWlnaHRdXG4gICAgICAgICAgICA6IFtmcmFtZVJlY3QubGVmdCwgZnJhbWVSZWN0LnRvcCwgZnJhbWUuY2xpZW50V2lkdGgsIGZyYW1lLmNsaWVudEhlaWdodF07XG5cbiAgICBjb25zdCBsZWZ0ID0geCArIGZyYW1lLmNsaWVudExlZnQ7XG4gICAgY29uc3QgdG9wID0geSArIGZyYW1lLmNsaWVudFRvcDtcbiAgICBjb25zdCByaWdodCA9IGxlZnQgKyB3aWR0aDtcbiAgICBjb25zdCBib3R0b20gPSB0b3AgKyBoZWlnaHQ7XG5cbiAgICByZXR1cm4gW3RvcCwgcmlnaHQsIGJvdHRvbSwgbGVmdF0gYXMgY29uc3Q7XG59O1xuXG5jb25zdCBjb21wdXRlU2Nyb2xsSW50b1ZpZXcgPSAoZWxlbWVudDogRWxlbWVudCwgb3B0aW9uczogU2Nyb2xsSW50b1ZpZXdPcHRpb25zKTogW0VsZW1lbnQsIFNjcm9sbFRvT3B0aW9uc11bXSA9PiB7XG4gICAgLy8gQ29sbGVjdCBhbGwgdGhlIHNjcm9sbGluZyBib3hlcywgYXMgZGVmaW5lZCBpbiB0aGUgc3BlYzogaHR0cHM6Ly9kcmFmdHMuY3Nzd2cub3JnL2Nzc29tLXZpZXcvI3Njcm9sbGluZy1ib3hcbiAgICBjb25zdCBhY3Rpb25zOiBbRWxlbWVudCwgU2Nyb2xsVG9PcHRpb25zXVtdID0gW107XG5cbiAgICBsZXQgb3duZXJEb2N1bWVudCA9IGVsZW1lbnQub3duZXJEb2N1bWVudDtcbiAgICBsZXQgb3duZXJXaW5kb3cgPSBvd25lckRvY3VtZW50LmRlZmF1bHRWaWV3O1xuXG4gICAgaWYgKCFvd25lcldpbmRvdykge1xuICAgICAgICByZXR1cm4gYWN0aW9ucztcbiAgICB9XG5cbiAgICBjb25zdCBjb21wdXRlZFN0eWxlID0gd2luZG93LmdldENvbXB1dGVkU3R5bGUoZWxlbWVudCk7XG4gICAgY29uc3QgaXNMVFIgPSBjb21wdXRlZFN0eWxlLmRpcmVjdGlvbiAhPT0gXCJydGxcIjtcblxuICAgIGNvbnN0IHdyaXRpbmdNb2RlID0gbm9ybWFsaXplV3JpdGluZ01vZGUoXG4gICAgICAgIGNvbXB1dGVkU3R5bGUud3JpdGluZ01vZGUgfHxcbiAgICAgICAgICAgIGNvbXB1dGVkU3R5bGUuZ2V0UHJvcGVydHlWYWx1ZShcIi13ZWJraXQtd3JpdGluZy1tb2RlXCIpIHx8XG4gICAgICAgICAgICBjb21wdXRlZFN0eWxlLmdldFByb3BlcnR5VmFsdWUoXCItbXMtd3JpdGluZy1tb2RlXCIpLFxuICAgICk7XG5cbiAgICBjb25zdCBbYWxpZ25ILCBhbGlnblZdID0gdG9QaHlzaWNhbEFsaWdubWVudChvcHRpb25zLCB3cml0aW5nTW9kZSwgaXNMVFIpO1xuXG4gICAgbGV0IFt0b3AsIHJpZ2h0LCBib3R0b20sIGxlZnRdID0gZ2V0RWxlbWVudFNjcm9sbFNuYXBBcmVhKGVsZW1lbnQsIGVsZW1lbnQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCksIGNvbXB1dGVkU3R5bGUpO1xuXG4gICAgZm9yIChsZXQgZnJhbWUgPSBwYXJlbnRFbGVtZW50KGVsZW1lbnQpOyBmcmFtZSAhPT0gbnVsbDsgZnJhbWUgPSBwYXJlbnRFbGVtZW50KGZyYW1lKSkge1xuICAgICAgICBpZiAob3duZXJEb2N1bWVudCAhPT0gZnJhbWUub3duZXJEb2N1bWVudCkge1xuICAgICAgICAgICAgb3duZXJEb2N1bWVudCA9IGZyYW1lLm93bmVyRG9jdW1lbnQ7XG4gICAgICAgICAgICBvd25lcldpbmRvdyA9IG93bmVyRG9jdW1lbnQuZGVmYXVsdFZpZXc7XG4gICAgICAgICAgICBpZiAoIW93bmVyV2luZG93KSB7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IHsgbGVmdDogZFgsIHRvcDogZFkgfSA9IGZyYW1lLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICAgICAgdG9wICs9IGRZO1xuICAgICAgICAgICAgcmlnaHQgKz0gZFg7XG4gICAgICAgICAgICBib3R0b20gKz0gZFk7XG4gICAgICAgICAgICBsZWZ0ICs9IGRYO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZnJhbWVTdHlsZSA9IG93bmVyV2luZG93LmdldENvbXB1dGVkU3R5bGUoZnJhbWUpO1xuXG4gICAgICAgIGlmIChmcmFtZVN0eWxlLnBvc2l0aW9uID09PSBcImZpeGVkXCIpIHtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFpc1Njcm9sbGFibGUoZnJhbWUsIGZyYW1lU3R5bGUpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGZyYW1lUmVjdCA9IGZyYW1lLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuXG4gICAgICAgIGNvbnN0IFtmcmFtZVRvcCwgZnJhbWVSaWdodCwgZnJhbWVCb3R0b20sIGZyYW1lTGVmdF0gPSBnZXRGcmFtZVZpZXdwb3J0KGZyYW1lLCBmcmFtZVJlY3QpO1xuXG4gICAgICAgIGNvbnN0IGVBbGlnbkggPSBtYXBOZWFyZXN0KGFsaWduSCwgZnJhbWVMZWZ0LCBmcmFtZVJpZ2h0LCBmcmFtZS5jbGllbnRXaWR0aCwgbGVmdCwgcmlnaHQsIHJpZ2h0IC0gbGVmdCk7XG4gICAgICAgIGNvbnN0IGVBbGlnblYgPSBtYXBOZWFyZXN0KGFsaWduViwgZnJhbWVUb3AsIGZyYW1lQm90dG9tLCBmcmFtZS5jbGllbnRIZWlnaHQsIHRvcCwgYm90dG9tLCBib3R0b20gLSB0b3ApO1xuXG4gICAgICAgIGNvbnN0IGRpZmZYID1cbiAgICAgICAgICAgIGVBbGlnbkggPT09IG51bGwgPyAwIDogY2FsY0FsaWduRWRnZShlQWxpZ25ILCBsZWZ0LCByaWdodCkgLSBjYWxjQWxpZ25FZGdlKGVBbGlnbkgsIGZyYW1lTGVmdCwgZnJhbWVSaWdodCk7XG4gICAgICAgIGNvbnN0IGRpZmZZID1cbiAgICAgICAgICAgIGVBbGlnblYgPT09IG51bGwgPyAwIDogY2FsY0FsaWduRWRnZShlQWxpZ25WLCB0b3AsIGJvdHRvbSkgLSBjYWxjQWxpZ25FZGdlKGVBbGlnblYsIGZyYW1lVG9wLCBmcmFtZUJvdHRvbSk7XG5cbiAgICAgICAgY29uc3QgbW92ZVggPSBpc1hSZXZlcnNlZChmcmFtZVN0eWxlKVxuICAgICAgICAgICAgPyBjbGFtcChkaWZmWCwgLWZyYW1lLnNjcm9sbFdpZHRoICsgZnJhbWUuY2xpZW50V2lkdGggLSBmcmFtZS5zY3JvbGxMZWZ0LCAtZnJhbWUuc2Nyb2xsTGVmdClcbiAgICAgICAgICAgIDogY2xhbXAoZGlmZlgsIC1mcmFtZS5zY3JvbGxMZWZ0LCBmcmFtZS5zY3JvbGxXaWR0aCAtIGZyYW1lLmNsaWVudFdpZHRoIC0gZnJhbWUuc2Nyb2xsTGVmdCk7XG4gICAgICAgIGNvbnN0IG1vdmVZID0gY2xhbXAoZGlmZlksIC1mcmFtZS5zY3JvbGxUb3AsIGZyYW1lLnNjcm9sbEhlaWdodCAtIGZyYW1lLmNsaWVudEhlaWdodCAtIGZyYW1lLnNjcm9sbFRvcCk7XG5cbiAgICAgICAgYWN0aW9ucy5wdXNoKFtcbiAgICAgICAgICAgIGZyYW1lLFxuICAgICAgICAgICAgeyBsZWZ0OiBmcmFtZS5zY3JvbGxMZWZ0ICsgbW92ZVgsIHRvcDogZnJhbWUuc2Nyb2xsVG9wICsgbW92ZVksIGJlaGF2aW9yOiBvcHRpb25zLmJlaGF2aW9yIH0sXG4gICAgICAgIF0pO1xuXG4gICAgICAgIHRvcCA9IE1hdGgubWF4KHRvcCAtIG1vdmVZLCBmcmFtZVRvcCk7XG4gICAgICAgIHJpZ2h0ID0gTWF0aC5taW4ocmlnaHQgLSBtb3ZlWCwgZnJhbWVSaWdodCk7XG4gICAgICAgIGJvdHRvbSA9IE1hdGgubWluKGJvdHRvbSAtIG1vdmVZLCBmcmFtZUJvdHRvbSk7XG4gICAgICAgIGxlZnQgPSBNYXRoLm1heChsZWZ0IC0gbW92ZVgsIGZyYW1lTGVmdCk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGFjdGlvbnM7XG59O1xuXG5leHBvcnQgY29uc3Qgc2Nyb2xsSW50b1ZpZXcgPSAoXG4gICAgZWxlbWVudDogRWxlbWVudCxcbiAgICBzY3JvbGxJbnRvVmlld09wdGlvbnM/OiBTY3JvbGxJbnRvVmlld09wdGlvbnMsXG4gICAgY29uZmlnPzogSVNjcm9sbENvbmZpZyxcbik6IHZvaWQgPT4ge1xuICAgIGNvbnN0IG9wdGlvbnMgPSBzY3JvbGxJbnRvVmlld09wdGlvbnMgfHwge307XG5cbiAgICBpZiAoIWNoZWNrQmVoYXZpb3Iob3B0aW9ucy5iZWhhdmlvcikpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihmYWlsZWRFeGVjdXRlSW52YWxpZEVudW1WYWx1ZShcInNjcm9sbEludG9WaWV3XCIsIFwiRWxlbWVudFwiLCBvcHRpb25zLmJlaGF2aW9yKSk7XG4gICAgfVxuXG4gICAgY29uc3QgYWN0aW9ucyA9IGNvbXB1dGVTY3JvbGxJbnRvVmlldyhlbGVtZW50LCBvcHRpb25zKTtcblxuICAgIGFjdGlvbnMuZm9yRWFjaCgoW2ZyYW1lLCBzY3JvbGxUb09wdGlvbnNdKSA9PiB7XG4gICAgICAgIGVsZW1lbnRTY3JvbGwoZnJhbWUsIHNjcm9sbFRvT3B0aW9ucywgY29uZmlnKTtcbiAgICB9KTtcbn07XG5cbmV4cG9ydCBjb25zdCBlbGVtZW50U2Nyb2xsSW50b1ZpZXcgPSBzY3JvbGxJbnRvVmlldztcbiIsImltcG9ydCB7IGJhY2t1cE1ldGhvZCwgaXNTY3JvbGxCZWhhdmlvclN1cHBvcnRlZCwgbWFya1BvbHlmaWxsLCBtb2RpZnlQcm90b3R5cGVzIH0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcFwiO1xuaW1wb3J0IHsgc2Nyb2xsLCBzY3JvbGxCeSwgc2Nyb2xsVG8gfSBmcm9tIFwiLi9zY3JvbGwuanNcIjtcblxudHlwZSBTY3JvbGxOYW1lID0gXCJzY3JvbGxcIiB8IFwic2Nyb2xsVG9cIiB8IFwic2Nyb2xsQnlcIjtcblxudHlwZSBQYXRjaCA9IDxUIGV4dGVuZHMgU2Nyb2xsTmFtZT4ocHJvcDogVCwgZnVuYzogKEVsZW1lbnQgfCB0eXBlb2Ygd2luZG93KVtUXSkgPT4gdm9pZDtcblxuY29uc3QgY3JlYXRlUG9seWZpbGwgPVxuICAgIChzY3JvbGxOYW1lOiBTY3JvbGxOYW1lLCBwYXRjaDogUGF0Y2gpID0+XG4gICAgKGNvbmZpZz86IElTY3JvbGxDb25maWcpOiB2b2lkID0+IHtcbiAgICAgICAgaWYgKGlzU2Nyb2xsQmVoYXZpb3JTdXBwb3J0ZWQoKSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc2Nyb2xsTWV0aG9kID0ge1xuICAgICAgICAgICAgc2Nyb2xsLFxuICAgICAgICAgICAgc2Nyb2xsVG8sXG4gICAgICAgICAgICBzY3JvbGxCeSxcbiAgICAgICAgfVtzY3JvbGxOYW1lXTtcblxuICAgICAgICBwYXRjaChzY3JvbGxOYW1lLCBmdW5jdGlvbiAodGhpczogRWxlbWVudCB8IHR5cGVvZiB3aW5kb3cpOiB2b2lkIHtcbiAgICAgICAgICAgIGNvbnN0IGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgICAgICAgICBpZiAoYXJndW1lbnRzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgICAgICAgICAgIHNjcm9sbE1ldGhvZCh0aGlzLCBhcmdzWzBdIGFzIFNjcm9sbFRvT3B0aW9ucywgY29uZmlnKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IGxlZnQgPSBhcmdzWzBdIGFzIG51bWJlcjtcbiAgICAgICAgICAgIGNvbnN0IHRvcCA9IGFyZ3NbMV0gYXMgbnVtYmVyO1xuICAgICAgICAgICAgc2Nyb2xsTWV0aG9kKHRoaXMsIHsgbGVmdCwgdG9wIH0pO1xuICAgICAgICB9KTtcbiAgICB9O1xuXG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbFBvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsXCIsIG1vZGlmeVByb3RvdHlwZXMpO1xuZXhwb3J0IGNvbnN0IGVsZW1lbnRTY3JvbGxUb1BvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsVG9cIiwgbW9kaWZ5UHJvdG90eXBlcyk7XG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbEJ5UG9seWZpbGwgPSAvKiAjX19QVVJFX18gKi8gY3JlYXRlUG9seWZpbGwoXCJzY3JvbGxCeVwiLCBtb2RpZnlQcm90b3R5cGVzKTtcblxuZXhwb3J0IGNvbnN0IG1vZGlmeVdpbmRvdyA9IDxUIGV4dGVuZHMgXCJzY3JvbGxcIiB8IFwic2Nyb2xsVG9cIiB8IFwic2Nyb2xsQnlcIj4ocHJvcDogVCwgZnVuYzogdHlwZW9mIHdpbmRvd1tUXSk6IHZvaWQgPT4ge1xuICAgIG1hcmtQb2x5ZmlsbChmdW5jKTtcbiAgICBiYWNrdXBNZXRob2Qod2luZG93LCBwcm9wKTtcbiAgICB3aW5kb3dbcHJvcF0gPSBmdW5jO1xufTtcblxuZXhwb3J0IGNvbnN0IHdpbmRvd1Njcm9sbFBvbHlmaWxsID0gLyogI19fUFVSRV9fICovIGNyZWF0ZVBvbHlmaWxsKFwic2Nyb2xsXCIsIG1vZGlmeVdpbmRvdyk7XG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsVG9Qb2x5ZmlsbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVQb2x5ZmlsbChcInNjcm9sbFRvXCIsIG1vZGlmeVdpbmRvdyk7XG5leHBvcnQgY29uc3Qgd2luZG93U2Nyb2xsQnlQb2x5ZmlsbCA9IC8qICNfX1BVUkVfXyAqLyBjcmVhdGVQb2x5ZmlsbChcInNjcm9sbEJ5XCIsIG1vZGlmeVdpbmRvdyk7XG4iLCJpbXBvcnQgeyBiYWNrdXBNZXRob2QsIGlzT2JqZWN0LCBpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkLCBtb2RpZnlQcm90b3R5cGVzIH0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcFwiO1xuaW1wb3J0IHsgZWxlbWVudFNjcm9sbEludG9WaWV3IH0gZnJvbSBcIi4vc2Nyb2xsSW50b1ZpZXcuanNcIjtcblxuZnVuY3Rpb24gZWxlbWVudFNjcm9sbEludG9WaWV3Qm9vbGVhbih0aGlzOiBFbGVtZW50LCBhbGlnblRvVG9wPzogdW5rbm93bikge1xuICAgIGVsZW1lbnRTY3JvbGxJbnRvVmlldyh0aGlzLCB7XG4gICAgICAgIGJsb2NrOiBhbGlnblRvVG9wID8/IHRydWUgPyBcInN0YXJ0XCIgOiBcImVuZFwiLFxuICAgICAgICBpbmxpbmU6IFwibmVhcmVzdFwiLFxuICAgIH0pO1xufVxuXG5leHBvcnQgY29uc3QgZWxlbWVudFNjcm9sbEludG9WaWV3UG9seWZpbGwgPSAoY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQgPT4ge1xuICAgIGlmIChpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkKCkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9yaWdpbmFsRnVuYyA9IGJhY2t1cE1ldGhvZCh3aW5kb3cuSFRNTEVsZW1lbnQucHJvdG90eXBlLCBcInNjcm9sbEludG9WaWV3XCIsIGVsZW1lbnRTY3JvbGxJbnRvVmlld0Jvb2xlYW4pO1xuXG4gICAgbW9kaWZ5UHJvdG90eXBlcyhcInNjcm9sbEludG9WaWV3XCIsIGZ1bmN0aW9uIHNjcm9sbEludG9WaWV3KHRoaXM6IEVsZW1lbnQpOiB2b2lkIHtcbiAgICAgICAgY29uc3QgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgICAgY29uc3Qgb3B0aW9ucyA9IGFyZ3NbMF0gYXMgdW5rbm93bjtcblxuICAgICAgICBpZiAoYXJncy5sZW5ndGggPT09IDEgJiYgaXNPYmplY3Qob3B0aW9ucykpIHtcbiAgICAgICAgICAgIGVsZW1lbnRTY3JvbGxJbnRvVmlldyh0aGlzLCBvcHRpb25zIGFzIFNjcm9sbEludG9WaWV3T3B0aW9ucywgY29uZmlnKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIG9yaWdpbmFsRnVuYy5hcHBseSh0aGlzLCBhcmdzIGFzIG5ldmVyKTtcbiAgICB9KTtcbn07XG4iLCJpbXBvcnQgeyBpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkIH0gZnJvbSBcIi4vY29tbW9uLmpzXCI7XG5pbXBvcnQgdHlwZSB7IElTY3JvbGxDb25maWcgfSBmcm9tIFwiLi9zY3JvbGwtc3RlcC5qc1wiO1xuaW1wb3J0IHtcbiAgICBlbGVtZW50U2Nyb2xsQnlQb2x5ZmlsbCxcbiAgICBlbGVtZW50U2Nyb2xsUG9seWZpbGwsXG4gICAgZWxlbWVudFNjcm9sbFRvUG9seWZpbGwsXG4gICAgd2luZG93U2Nyb2xsQnlQb2x5ZmlsbCxcbiAgICB3aW5kb3dTY3JvbGxQb2x5ZmlsbCxcbiAgICB3aW5kb3dTY3JvbGxUb1BvbHlmaWxsLFxufSBmcm9tIFwiLi9zY3JvbGwucG9seWZpbGwuanNcIjtcbmltcG9ydCB7IGVsZW1lbnRTY3JvbGxJbnRvVmlld1BvbHlmaWxsIH0gZnJvbSBcIi4vc2Nyb2xsSW50b1ZpZXcucG9seWZpbGwuanNcIjtcblxuZXhwb3J0ICogZnJvbSBcIi4vc2Nyb2xsLnBvbHlmaWxsLmpzXCI7XG5leHBvcnQgKiBmcm9tIFwiLi9zY3JvbGxJbnRvVmlldy5wb2x5ZmlsbC5qc1wiO1xuXG5leHBvcnQgY29uc3QgcG9seWZpbGwgPSAoY29uZmlnPzogSVNjcm9sbENvbmZpZyk6IHZvaWQgPT4ge1xuICAgIGlmIChpc1Njcm9sbEJlaGF2aW9yU3VwcG9ydGVkKCkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGVsZW1lbnRTY3JvbGxQb2x5ZmlsbChjb25maWcpO1xuICAgIGVsZW1lbnRTY3JvbGxUb1BvbHlmaWxsKGNvbmZpZyk7XG4gICAgZWxlbWVudFNjcm9sbEJ5UG9seWZpbGwoY29uZmlnKTtcbiAgICBlbGVtZW50U2Nyb2xsSW50b1ZpZXdQb2x5ZmlsbChjb25maWcpO1xuXG4gICAgd2luZG93U2Nyb2xsUG9seWZpbGwoY29uZmlnKTtcbiAgICB3aW5kb3dTY3JvbGxUb1BvbHlmaWxsKGNvbmZpZyk7XG4gICAgd2luZG93U2Nyb2xsQnlQb2x5ZmlsbChjb25maWcpO1xufTtcbiIsIi8qXG4gICAgIF8gXyAgICAgIF8gICAgICAgX1xuIF9fX3wgKF8pIF9fX3wgfCBfXyAgKF8pX19fXG4vIF9ffCB8IHwvIF9ffCB8LyAvICB8IC8gX198XG5cXF9fIFxcIHwgfCAoX198ICAgPCBfIHwgXFxfXyBcXFxufF9fXy9ffF98XFxfX198X3xcXF8oXykvIHxfX18vXG4gICAgICAgICAgICAgICAgICAgfF9fL1xuXG4gVmVyc2lvbjogMS44LjFcbiAgQXV0aG9yOiBLZW4gV2hlZWxlclxuIFdlYnNpdGU6IGh0dHA6Ly9rZW53aGVlbGVyLmdpdGh1Yi5pb1xuICAgIERvY3M6IGh0dHA6Ly9rZW53aGVlbGVyLmdpdGh1Yi5pby9zbGlja1xuICAgIFJlcG86IGh0dHA6Ly9naXRodWIuY29tL2tlbndoZWVsZXIvc2xpY2tcbiAgSXNzdWVzOiBodHRwOi8vZ2l0aHViLmNvbS9rZW53aGVlbGVyL3NsaWNrL2lzc3Vlc1xuXG4gKi9cbi8qIGdsb2JhbCB3aW5kb3csIGRvY3VtZW50LCBkZWZpbmUsIGpRdWVyeSwgc2V0SW50ZXJ2YWwsIGNsZWFySW50ZXJ2YWwgKi9cbjsoZnVuY3Rpb24oZmFjdG9yeSkge1xuICAgICd1c2Ugc3RyaWN0JztcbiAgICBpZiAodHlwZW9mIGRlZmluZSA9PT0gJ2Z1bmN0aW9uJyAmJiBkZWZpbmUuYW1kKSB7XG4gICAgICAgIGRlZmluZShbJ2pxdWVyeSddLCBmYWN0b3J5KTtcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiBleHBvcnRzICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBtb2R1bGUuZXhwb3J0cyA9IGZhY3RvcnkocmVxdWlyZSgnanF1ZXJ5JykpO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIGZhY3RvcnkoalF1ZXJ5KTtcbiAgICB9XG5cbn0oZnVuY3Rpb24oJCkge1xuICAgICd1c2Ugc3RyaWN0JztcbiAgICB2YXIgU2xpY2sgPSB3aW5kb3cuU2xpY2sgfHwge307XG5cbiAgICBTbGljayA9IChmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgaW5zdGFuY2VVaWQgPSAwO1xuXG4gICAgICAgIGZ1bmN0aW9uIFNsaWNrKGVsZW1lbnQsIHNldHRpbmdzKSB7XG5cbiAgICAgICAgICAgIHZhciBfID0gdGhpcywgZGF0YVNldHRpbmdzO1xuXG4gICAgICAgICAgICBfLmRlZmF1bHRzID0ge1xuICAgICAgICAgICAgICAgIGFjY2Vzc2liaWxpdHk6IHRydWUsXG4gICAgICAgICAgICAgICAgYWRhcHRpdmVIZWlnaHQ6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGFwcGVuZEFycm93czogJChlbGVtZW50KSxcbiAgICAgICAgICAgICAgICBhcHBlbmREb3RzOiAkKGVsZW1lbnQpLFxuICAgICAgICAgICAgICAgIGFycm93czogdHJ1ZSxcbiAgICAgICAgICAgICAgICBhc05hdkZvcjogbnVsbCxcbiAgICAgICAgICAgICAgICBwcmV2QXJyb3c6ICc8YnV0dG9uIGNsYXNzPVwic2xpY2stcHJldlwiIGFyaWEtbGFiZWw9XCJQcmV2aW91c1wiIHR5cGU9XCJidXR0b25cIj5QcmV2aW91czwvYnV0dG9uPicsXG4gICAgICAgICAgICAgICAgbmV4dEFycm93OiAnPGJ1dHRvbiBjbGFzcz1cInNsaWNrLW5leHRcIiBhcmlhLWxhYmVsPVwiTmV4dFwiIHR5cGU9XCJidXR0b25cIj5OZXh0PC9idXR0b24+JyxcbiAgICAgICAgICAgICAgICBhdXRvcGxheTogZmFsc2UsXG4gICAgICAgICAgICAgICAgYXV0b3BsYXlTcGVlZDogMzAwMCxcbiAgICAgICAgICAgICAgICBjZW50ZXJNb2RlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBjZW50ZXJQYWRkaW5nOiAnNTBweCcsXG4gICAgICAgICAgICAgICAgY3NzRWFzZTogJ2Vhc2UnLFxuICAgICAgICAgICAgICAgIGN1c3RvbVBhZ2luZzogZnVuY3Rpb24oc2xpZGVyLCBpKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiAkKCc8YnV0dG9uIHR5cGU9XCJidXR0b25cIiAvPicpLnRleHQoaSArIDEpO1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZG90czogZmFsc2UsXG4gICAgICAgICAgICAgICAgZG90c0NsYXNzOiAnc2xpY2stZG90cycsXG4gICAgICAgICAgICAgICAgZHJhZ2dhYmxlOiB0cnVlLFxuICAgICAgICAgICAgICAgIGVhc2luZzogJ2xpbmVhcicsXG4gICAgICAgICAgICAgICAgZWRnZUZyaWN0aW9uOiAwLjM1LFxuICAgICAgICAgICAgICAgIGZhZGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGZvY3VzT25TZWxlY3Q6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGZvY3VzT25DaGFuZ2U6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGluZmluaXRlOiB0cnVlLFxuICAgICAgICAgICAgICAgIGluaXRpYWxTbGlkZTogMCxcbiAgICAgICAgICAgICAgICBsYXp5TG9hZDogJ29uZGVtYW5kJyxcbiAgICAgICAgICAgICAgICBtb2JpbGVGaXJzdDogZmFsc2UsXG4gICAgICAgICAgICAgICAgcGF1c2VPbkhvdmVyOiB0cnVlLFxuICAgICAgICAgICAgICAgIHBhdXNlT25Gb2N1czogdHJ1ZSxcbiAgICAgICAgICAgICAgICBwYXVzZU9uRG90c0hvdmVyOiBmYWxzZSxcbiAgICAgICAgICAgICAgICByZXNwb25kVG86ICd3aW5kb3cnLFxuICAgICAgICAgICAgICAgIHJlc3BvbnNpdmU6IG51bGwsXG4gICAgICAgICAgICAgICAgcm93czogMSxcbiAgICAgICAgICAgICAgICBydGw6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlOiAnJyxcbiAgICAgICAgICAgICAgICBzbGlkZXNQZXJSb3c6IDEsXG4gICAgICAgICAgICAgICAgc2xpZGVzVG9TaG93OiAxLFxuICAgICAgICAgICAgICAgIHNsaWRlc1RvU2Nyb2xsOiAxLFxuICAgICAgICAgICAgICAgIHNwZWVkOiA1MDAsXG4gICAgICAgICAgICAgICAgc3dpcGU6IHRydWUsXG4gICAgICAgICAgICAgICAgc3dpcGVUb1NsaWRlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB0b3VjaE1vdmU6IHRydWUsXG4gICAgICAgICAgICAgICAgdG91Y2hUaHJlc2hvbGQ6IDUsXG4gICAgICAgICAgICAgICAgdXNlQ1NTOiB0cnVlLFxuICAgICAgICAgICAgICAgIHVzZVRyYW5zZm9ybTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB2YXJpYWJsZVdpZHRoOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB2ZXJ0aWNhbDogZmFsc2UsXG4gICAgICAgICAgICAgICAgdmVydGljYWxTd2lwaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB3YWl0Rm9yQW5pbWF0ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IDEwMDBcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIF8uaW5pdGlhbHMgPSB7XG4gICAgICAgICAgICAgICAgYW5pbWF0aW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBkcmFnZ2luZzogZmFsc2UsXG4gICAgICAgICAgICAgICAgYXV0b1BsYXlUaW1lcjogbnVsbCxcbiAgICAgICAgICAgICAgICBjdXJyZW50RGlyZWN0aW9uOiAwLFxuICAgICAgICAgICAgICAgIGN1cnJlbnRMZWZ0OiBudWxsLFxuICAgICAgICAgICAgICAgIGN1cnJlbnRTbGlkZTogMCxcbiAgICAgICAgICAgICAgICBkaXJlY3Rpb246IDEsXG4gICAgICAgICAgICAgICAgJGRvdHM6IG51bGwsXG4gICAgICAgICAgICAgICAgbGlzdFdpZHRoOiBudWxsLFxuICAgICAgICAgICAgICAgIGxpc3RIZWlnaHQ6IG51bGwsXG4gICAgICAgICAgICAgICAgbG9hZEluZGV4OiAwLFxuICAgICAgICAgICAgICAgICRuZXh0QXJyb3c6IG51bGwsXG4gICAgICAgICAgICAgICAgJHByZXZBcnJvdzogbnVsbCxcbiAgICAgICAgICAgICAgICBzY3JvbGxpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlQ291bnQ6IG51bGwsXG4gICAgICAgICAgICAgICAgc2xpZGVXaWR0aDogbnVsbCxcbiAgICAgICAgICAgICAgICAkc2xpZGVUcmFjazogbnVsbCxcbiAgICAgICAgICAgICAgICAkc2xpZGVzOiBudWxsLFxuICAgICAgICAgICAgICAgIHNsaWRpbmc6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0OiAwLFxuICAgICAgICAgICAgICAgIHN3aXBlTGVmdDogbnVsbCxcbiAgICAgICAgICAgICAgICBzd2lwaW5nOiBmYWxzZSxcbiAgICAgICAgICAgICAgICAkbGlzdDogbnVsbCxcbiAgICAgICAgICAgICAgICB0b3VjaE9iamVjdDoge30sXG4gICAgICAgICAgICAgICAgdHJhbnNmb3Jtc0VuYWJsZWQ6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHVuc2xpY2tlZDogZmFsc2VcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICQuZXh0ZW5kKF8sIF8uaW5pdGlhbHMpO1xuXG4gICAgICAgICAgICBfLmFjdGl2ZUJyZWFrcG9pbnQgPSBudWxsO1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9IG51bGw7XG4gICAgICAgICAgICBfLmFuaW1Qcm9wID0gbnVsbDtcbiAgICAgICAgICAgIF8uYnJlYWtwb2ludHMgPSBbXTtcbiAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzID0gW107XG4gICAgICAgICAgICBfLmNzc1RyYW5zaXRpb25zID0gZmFsc2U7XG4gICAgICAgICAgICBfLmZvY3Vzc2VkID0gZmFsc2U7XG4gICAgICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG4gICAgICAgICAgICBfLmhpZGRlbiA9ICdoaWRkZW4nO1xuICAgICAgICAgICAgXy5wYXVzZWQgPSB0cnVlO1xuICAgICAgICAgICAgXy5wb3NpdGlvblByb3AgPSBudWxsO1xuICAgICAgICAgICAgXy5yZXNwb25kVG8gPSBudWxsO1xuICAgICAgICAgICAgXy5yb3dDb3VudCA9IDE7XG4gICAgICAgICAgICBfLnNob3VsZENsaWNrID0gdHJ1ZTtcbiAgICAgICAgICAgIF8uJHNsaWRlciA9ICQoZWxlbWVudCk7XG4gICAgICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IG51bGw7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSBudWxsO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9IG51bGw7XG4gICAgICAgICAgICBfLnZpc2liaWxpdHlDaGFuZ2UgPSAndmlzaWJpbGl0eWNoYW5nZSc7XG4gICAgICAgICAgICBfLndpbmRvd1dpZHRoID0gMDtcbiAgICAgICAgICAgIF8ud2luZG93VGltZXIgPSBudWxsO1xuXG4gICAgICAgICAgICBkYXRhU2V0dGluZ3MgPSAkKGVsZW1lbnQpLmRhdGEoJ3NsaWNrJykgfHwge307XG5cbiAgICAgICAgICAgIF8ub3B0aW9ucyA9ICQuZXh0ZW5kKHt9LCBfLmRlZmF1bHRzLCBzZXR0aW5ncywgZGF0YVNldHRpbmdzKTtcblxuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSBfLm9wdGlvbnMuaW5pdGlhbFNsaWRlO1xuXG4gICAgICAgICAgICBfLm9yaWdpbmFsU2V0dGluZ3MgPSBfLm9wdGlvbnM7XG5cbiAgICAgICAgICAgIGlmICh0eXBlb2YgZG9jdW1lbnQubW96SGlkZGVuICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgIF8uaGlkZGVuID0gJ21vekhpZGRlbic7XG4gICAgICAgICAgICAgICAgXy52aXNpYmlsaXR5Q2hhbmdlID0gJ21venZpc2liaWxpdHljaGFuZ2UnO1xuICAgICAgICAgICAgfSBlbHNlIGlmICh0eXBlb2YgZG9jdW1lbnQud2Via2l0SGlkZGVuICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgIF8uaGlkZGVuID0gJ3dlYmtpdEhpZGRlbic7XG4gICAgICAgICAgICAgICAgXy52aXNpYmlsaXR5Q2hhbmdlID0gJ3dlYmtpdHZpc2liaWxpdHljaGFuZ2UnO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLmF1dG9QbGF5ID0gJC5wcm94eShfLmF1dG9QbGF5LCBfKTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlDbGVhciA9ICQucHJveHkoXy5hdXRvUGxheUNsZWFyLCBfKTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlJdGVyYXRvciA9ICQucHJveHkoXy5hdXRvUGxheUl0ZXJhdG9yLCBfKTtcbiAgICAgICAgICAgIF8uY2hhbmdlU2xpZGUgPSAkLnByb3h5KF8uY2hhbmdlU2xpZGUsIF8pO1xuICAgICAgICAgICAgXy5jbGlja0hhbmRsZXIgPSAkLnByb3h5KF8uY2xpY2tIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uc2VsZWN0SGFuZGxlciA9ICQucHJveHkoXy5zZWxlY3RIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uc2V0UG9zaXRpb24gPSAkLnByb3h5KF8uc2V0UG9zaXRpb24sIF8pO1xuICAgICAgICAgICAgXy5zd2lwZUhhbmRsZXIgPSAkLnByb3h5KF8uc3dpcGVIYW5kbGVyLCBfKTtcbiAgICAgICAgICAgIF8uZHJhZ0hhbmRsZXIgPSAkLnByb3h5KF8uZHJhZ0hhbmRsZXIsIF8pO1xuICAgICAgICAgICAgXy5rZXlIYW5kbGVyID0gJC5wcm94eShfLmtleUhhbmRsZXIsIF8pO1xuXG4gICAgICAgICAgICBfLmluc3RhbmNlVWlkID0gaW5zdGFuY2VVaWQrKztcblxuICAgICAgICAgICAgLy8gQSBzaW1wbGUgd2F5IHRvIGNoZWNrIGZvciBIVE1MIHN0cmluZ3NcbiAgICAgICAgICAgIC8vIFN0cmljdCBIVE1MIHJlY29nbml0aW9uIChtdXN0IHN0YXJ0IHdpdGggPClcbiAgICAgICAgICAgIC8vIEV4dHJhY3RlZCBmcm9tIGpRdWVyeSB2MS4xMSBzb3VyY2VcbiAgICAgICAgICAgIF8uaHRtbEV4cHIgPSAvXig/OlxccyooPFtcXHdcXFddKz4pW14+XSopJC87XG5cblxuICAgICAgICAgICAgXy5yZWdpc3RlckJyZWFrcG9pbnRzKCk7XG4gICAgICAgICAgICBfLmluaXQodHJ1ZSk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBTbGljaztcblxuICAgIH0oKSk7XG5cbiAgICBTbGljay5wcm90b3R5cGUuYWN0aXZhdGVBREEgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suZmluZCgnLnNsaWNrLWFjdGl2ZScpLmF0dHIoe1xuICAgICAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ2ZhbHNlJ1xuICAgICAgICB9KS5maW5kKCdhLCBpbnB1dCwgYnV0dG9uLCBzZWxlY3QnKS5hdHRyKHtcbiAgICAgICAgICAgICd0YWJpbmRleCc6ICcwJ1xuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYWRkU2xpZGUgPSBTbGljay5wcm90b3R5cGUuc2xpY2tBZGQgPSBmdW5jdGlvbihtYXJrdXAsIGluZGV4LCBhZGRCZWZvcmUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKHR5cGVvZihpbmRleCkgPT09ICdib29sZWFuJykge1xuICAgICAgICAgICAgYWRkQmVmb3JlID0gaW5kZXg7XG4gICAgICAgICAgICBpbmRleCA9IG51bGw7XG4gICAgICAgIH0gZWxzZSBpZiAoaW5kZXggPCAwIHx8IChpbmRleCA+PSBfLnNsaWRlQ291bnQpKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBfLnVubG9hZCgpO1xuXG4gICAgICAgIGlmICh0eXBlb2YoaW5kZXgpID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgaWYgKGluZGV4ID09PSAwICYmIF8uJHNsaWRlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGFkZEJlZm9yZSkge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5pbnNlcnRCZWZvcmUoXy4kc2xpZGVzLmVxKGluZGV4KSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQobWFya3VwKS5pbnNlcnRBZnRlcihfLiRzbGlkZXMuZXEoaW5kZXgpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlmIChhZGRCZWZvcmUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkucHJlcGVuZFRvKF8uJHNsaWRlVHJhY2spO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAkKG1hcmt1cCkuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXMgPSBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suYXBwZW5kKF8uJHNsaWRlcyk7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVhY2goZnVuY3Rpb24oaW5kZXgsIGVsZW1lbnQpIHtcbiAgICAgICAgICAgICQoZWxlbWVudCkuYXR0cignZGF0YS1zbGljay1pbmRleCcsIGluZGV4KTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBfLiRzbGlkZXM7XG5cbiAgICAgICAgXy5yZWluaXQoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYW5pbWF0ZUhlaWdodCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAxICYmIF8ub3B0aW9ucy5hZGFwdGl2ZUhlaWdodCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB2YXIgdGFyZ2V0SGVpZ2h0ID0gXy4kc2xpZGVzLmVxKF8uY3VycmVudFNsaWRlKS5vdXRlckhlaWdodCh0cnVlKTtcbiAgICAgICAgICAgIF8uJGxpc3QuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgaGVpZ2h0OiB0YXJnZXRIZWlnaHRcbiAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCk7XG4gICAgICAgIH1cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmFuaW1hdGVTbGlkZSA9IGZ1bmN0aW9uKHRhcmdldExlZnQsIGNhbGxiYWNrKSB7XG5cbiAgICAgICAgdmFyIGFuaW1Qcm9wcyA9IHt9LFxuICAgICAgICAgICAgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5hbmltYXRlSGVpZ2h0KCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUgJiYgXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IC10YXJnZXRMZWZ0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLnRyYW5zZm9ybXNFbmFibGVkID09PSBmYWxzZSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmFuaW1hdGUoe1xuICAgICAgICAgICAgICAgICAgICBsZWZ0OiB0YXJnZXRMZWZ0XG4gICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkLCBfLm9wdGlvbnMuZWFzaW5nLCBjYWxsYmFjayk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIHRvcDogdGFyZ2V0TGVmdFxuICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCwgXy5vcHRpb25zLmVhc2luZywgY2FsbGJhY2spO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMucnRsID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uY3VycmVudExlZnQgPSAtKF8uY3VycmVudExlZnQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAkKHtcbiAgICAgICAgICAgICAgICAgICAgYW5pbVN0YXJ0OiBfLmN1cnJlbnRMZWZ0XG4gICAgICAgICAgICAgICAgfSkuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1TdGFydDogdGFyZ2V0TGVmdFxuICAgICAgICAgICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IF8ub3B0aW9ucy5zcGVlZCxcbiAgICAgICAgICAgICAgICAgICAgZWFzaW5nOiBfLm9wdGlvbnMuZWFzaW5nLFxuICAgICAgICAgICAgICAgICAgICBzdGVwOiBmdW5jdGlvbihub3cpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vdyA9IE1hdGguY2VpbChub3cpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlKCcgK1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub3cgKyAncHgsIDBweCknO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKGFuaW1Qcm9wcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUoMHB4LCcgK1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub3cgKyAncHgpJztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhhbmltUHJvcHMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZTogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYWxsYmFjay5jYWxsKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgIF8uYXBwbHlUcmFuc2l0aW9uKCk7XG4gICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IE1hdGguY2VpbCh0YXJnZXRMZWZ0KTtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICAgICAgICAgIGFuaW1Qcm9wc1tfLmFuaW1UeXBlXSA9ICd0cmFuc2xhdGUzZCgnICsgdGFyZ2V0TGVmdCArICdweCwgMHB4LCAwcHgpJztcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBhbmltUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlM2QoMHB4LCcgKyB0YXJnZXRMZWZ0ICsgJ3B4LCAwcHgpJztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MoYW5pbVByb3BzKTtcblxuICAgICAgICAgICAgICAgIGlmIChjYWxsYmFjaykge1xuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBfLmRpc2FibGVUcmFuc2l0aW9uKCk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrLmNhbGwoKTtcbiAgICAgICAgICAgICAgICAgICAgfSwgXy5vcHRpb25zLnNwZWVkKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE5hdlRhcmdldCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGFzTmF2Rm9yID0gXy5vcHRpb25zLmFzTmF2Rm9yO1xuXG4gICAgICAgIGlmICggYXNOYXZGb3IgJiYgYXNOYXZGb3IgIT09IG51bGwgKSB7XG4gICAgICAgICAgICBhc05hdkZvciA9ICQoYXNOYXZGb3IpLm5vdChfLiRzbGlkZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGFzTmF2Rm9yO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5hc05hdkZvciA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYXNOYXZGb3IgPSBfLmdldE5hdlRhcmdldCgpO1xuXG4gICAgICAgIGlmICggYXNOYXZGb3IgIT09IG51bGwgJiYgdHlwZW9mIGFzTmF2Rm9yID09PSAnb2JqZWN0JyApIHtcbiAgICAgICAgICAgIGFzTmF2Rm9yLmVhY2goZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgdmFyIHRhcmdldCA9ICQodGhpcykuc2xpY2soJ2dldFNsaWNrJyk7XG4gICAgICAgICAgICAgICAgaWYoIXRhcmdldC51bnNsaWNrZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0LnNsaWRlSGFuZGxlcihpbmRleCwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXBwbHlUcmFuc2l0aW9uID0gZnVuY3Rpb24oc2xpZGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0cmFuc2l0aW9uID0ge307XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgdHJhbnNpdGlvbltfLnRyYW5zaXRpb25UeXBlXSA9IF8udHJhbnNmb3JtVHlwZSArICcgJyArIF8ub3B0aW9ucy5zcGVlZCArICdtcyAnICsgXy5vcHRpb25zLmNzc0Vhc2U7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0cmFuc2l0aW9uW18udHJhbnNpdGlvblR5cGVdID0gJ29wYWNpdHkgJyArIF8ub3B0aW9ucy5zcGVlZCArICdtcyAnICsgXy5vcHRpb25zLmNzc0Vhc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyh0cmFuc2l0aW9uKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZSkuY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmF1dG9QbGF5ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uYXV0b1BsYXlDbGVhcigpO1xuXG4gICAgICAgIGlmICggXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyApIHtcbiAgICAgICAgICAgIF8uYXV0b1BsYXlUaW1lciA9IHNldEludGVydmFsKCBfLmF1dG9QbGF5SXRlcmF0b3IsIF8ub3B0aW9ucy5hdXRvcGxheVNwZWVkICk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXV0b1BsYXlDbGVhciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5hdXRvUGxheVRpbWVyKSB7XG4gICAgICAgICAgICBjbGVhckludGVydmFsKF8uYXV0b1BsYXlUaW1lcik7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYXV0b1BsYXlJdGVyYXRvciA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHNsaWRlVG8gPSBfLmN1cnJlbnRTbGlkZSArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICBpZiAoICFfLnBhdXNlZCAmJiAhXy5pbnRlcnJ1cHRlZCAmJiAhXy5mb2N1c3NlZCApIHtcblxuICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICkge1xuXG4gICAgICAgICAgICAgICAgaWYgKCBfLmRpcmVjdGlvbiA9PT0gMSAmJiAoIF8uY3VycmVudFNsaWRlICsgMSApID09PSAoIF8uc2xpZGVDb3VudCAtIDEgKSkge1xuICAgICAgICAgICAgICAgICAgICBfLmRpcmVjdGlvbiA9IDA7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgZWxzZSBpZiAoIF8uZGlyZWN0aW9uID09PSAwICkge1xuXG4gICAgICAgICAgICAgICAgICAgIHNsaWRlVG8gPSBfLmN1cnJlbnRTbGlkZSAtIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcblxuICAgICAgICAgICAgICAgICAgICBpZiAoIF8uY3VycmVudFNsaWRlIC0gMSA9PT0gMCApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uZGlyZWN0aW9uID0gMTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uc2xpZGVIYW5kbGVyKCBzbGlkZVRvICk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZEFycm93cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSApIHtcblxuICAgICAgICAgICAgXy4kcHJldkFycm93ID0gJChfLm9wdGlvbnMucHJldkFycm93KS5hZGRDbGFzcygnc2xpY2stYXJyb3cnKTtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdyA9ICQoXy5vcHRpb25zLm5leHRBcnJvdykuYWRkQ2xhc3MoJ3NsaWNrLWFycm93Jyk7XG5cbiAgICAgICAgICAgIGlmKCBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuXG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZUNsYXNzKCdzbGljay1oaWRkZW4nKS5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbiB0YWJpbmRleCcpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2staGlkZGVuJykucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gdGFiaW5kZXgnKTtcblxuICAgICAgICAgICAgICAgIGlmIChfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLnByZXZBcnJvdykpIHtcbiAgICAgICAgICAgICAgICAgICAgXy4kcHJldkFycm93LnByZXBlbmRUbyhfLm9wdGlvbnMuYXBwZW5kQXJyb3dzKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5odG1sRXhwci50ZXN0KF8ub3B0aW9ucy5uZXh0QXJyb3cpKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5hcHBlbmRUbyhfLm9wdGlvbnMuYXBwZW5kQXJyb3dzKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlICE9PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvd1xuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93LmFkZCggXy4kbmV4dEFycm93IClcblxuICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICdhcmlhLWRpc2FibGVkJzogJ3RydWUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGREb3RzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgaSwgZG90O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stZG90dGVkJyk7XG5cbiAgICAgICAgICAgIGRvdCA9ICQoJzx1bCAvPicpLmFkZENsYXNzKF8ub3B0aW9ucy5kb3RzQ2xhc3MpO1xuXG4gICAgICAgICAgICBmb3IgKGkgPSAwOyBpIDw9IF8uZ2V0RG90Q291bnQoKTsgaSArPSAxKSB7XG4gICAgICAgICAgICAgICAgZG90LmFwcGVuZCgkKCc8bGkgLz4nKS5hcHBlbmQoXy5vcHRpb25zLmN1c3RvbVBhZ2luZy5jYWxsKHRoaXMsIF8sIGkpKSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uJGRvdHMgPSBkb3QuYXBwZW5kVG8oXy5vcHRpb25zLmFwcGVuZERvdHMpO1xuXG4gICAgICAgICAgICBfLiRkb3RzLmZpbmQoJ2xpJykuZmlyc3QoKS5hZGRDbGFzcygnc2xpY2stYWN0aXZlJyk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5idWlsZE91dCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLiRzbGlkZXMgPVxuICAgICAgICAgICAgXy4kc2xpZGVyXG4gICAgICAgICAgICAgICAgLmNoaWxkcmVuKCBfLm9wdGlvbnMuc2xpZGUgKyAnOm5vdCguc2xpY2stY2xvbmVkKScpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1zbGlkZScpO1xuXG4gICAgICAgIF8uc2xpZGVDb3VudCA9IF8uJHNsaWRlcy5sZW5ndGg7XG5cbiAgICAgICAgXy4kc2xpZGVzLmVhY2goZnVuY3Rpb24oaW5kZXgsIGVsZW1lbnQpIHtcbiAgICAgICAgICAgICQoZWxlbWVudClcbiAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1zbGljay1pbmRleCcsIGluZGV4KVxuICAgICAgICAgICAgICAgIC5kYXRhKCdvcmlnaW5hbFN0eWxpbmcnLCAkKGVsZW1lbnQpLmF0dHIoJ3N0eWxlJykgfHwgJycpO1xuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLXNsaWRlcicpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2sgPSAoXy5zbGlkZUNvdW50ID09PSAwKSA/XG4gICAgICAgICAgICAkKCc8ZGl2IGNsYXNzPVwic2xpY2stdHJhY2tcIi8+JykuYXBwZW5kVG8oXy4kc2xpZGVyKSA6XG4gICAgICAgICAgICBfLiRzbGlkZXMud3JhcEFsbCgnPGRpdiBjbGFzcz1cInNsaWNrLXRyYWNrXCIvPicpLnBhcmVudCgpO1xuXG4gICAgICAgIF8uJGxpc3QgPSBfLiRzbGlkZVRyYWNrLndyYXAoXG4gICAgICAgICAgICAnPGRpdiBjbGFzcz1cInNsaWNrLWxpc3RcIi8+JykucGFyZW50KCk7XG4gICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKCdvcGFjaXR5JywgMCk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlIHx8IF8ub3B0aW9ucy5zd2lwZVRvU2xpZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA9IDE7XG4gICAgICAgIH1cblxuICAgICAgICAkKCdpbWdbZGF0YS1sYXp5XScsIF8uJHNsaWRlcikubm90KCdbc3JjXScpLmFkZENsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICAgICAgXy5zZXR1cEluZmluaXRlKCk7XG5cbiAgICAgICAgXy5idWlsZEFycm93cygpO1xuXG4gICAgICAgIF8uYnVpbGREb3RzKCk7XG5cbiAgICAgICAgXy51cGRhdGVEb3RzKCk7XG5cblxuICAgICAgICBfLnNldFNsaWRlQ2xhc3Nlcyh0eXBlb2YgXy5jdXJyZW50U2xpZGUgPT09ICdudW1iZXInID8gXy5jdXJyZW50U2xpZGUgOiAwKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRyYWdnYWJsZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kbGlzdC5hZGRDbGFzcygnZHJhZ2dhYmxlJyk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuYnVpbGRSb3dzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBhLCBiLCBjLCBuZXdTbGlkZXMsIG51bU9mU2xpZGVzLCBvcmlnaW5hbFNsaWRlcyxzbGlkZXNQZXJTZWN0aW9uO1xuXG4gICAgICAgIG5ld1NsaWRlcyA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICAgICAgb3JpZ2luYWxTbGlkZXMgPSBfLiRzbGlkZXIuY2hpbGRyZW4oKTtcblxuICAgICAgICBpZihfLm9wdGlvbnMucm93cyA+IDApIHtcblxuICAgICAgICAgICAgc2xpZGVzUGVyU2VjdGlvbiA9IF8ub3B0aW9ucy5zbGlkZXNQZXJSb3cgKiBfLm9wdGlvbnMucm93cztcbiAgICAgICAgICAgIG51bU9mU2xpZGVzID0gTWF0aC5jZWlsKFxuICAgICAgICAgICAgICAgIG9yaWdpbmFsU2xpZGVzLmxlbmd0aCAvIHNsaWRlc1BlclNlY3Rpb25cbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGZvcihhID0gMDsgYSA8IG51bU9mU2xpZGVzOyBhKyspe1xuICAgICAgICAgICAgICAgIHZhciBzbGlkZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICAgICAgICAgIGZvcihiID0gMDsgYiA8IF8ub3B0aW9ucy5yb3dzOyBiKyspIHtcbiAgICAgICAgICAgICAgICAgICAgdmFyIHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgICAgICAgICAgICAgICBmb3IoYyA9IDA7IGMgPCBfLm9wdGlvbnMuc2xpZGVzUGVyUm93OyBjKyspIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0YXJnZXQgPSAoYSAqIHNsaWRlc1BlclNlY3Rpb24gKyAoKGIgKiBfLm9wdGlvbnMuc2xpZGVzUGVyUm93KSArIGMpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChvcmlnaW5hbFNsaWRlcy5nZXQodGFyZ2V0KSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJvdy5hcHBlbmRDaGlsZChvcmlnaW5hbFNsaWRlcy5nZXQodGFyZ2V0KSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgc2xpZGUuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbmV3U2xpZGVzLmFwcGVuZENoaWxkKHNsaWRlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy4kc2xpZGVyLmVtcHR5KCkuYXBwZW5kKG5ld1NsaWRlcyk7XG4gICAgICAgICAgICBfLiRzbGlkZXIuY2hpbGRyZW4oKS5jaGlsZHJlbigpLmNoaWxkcmVuKClcbiAgICAgICAgICAgICAgICAuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgJ3dpZHRoJzooMTAwIC8gXy5vcHRpb25zLnNsaWRlc1BlclJvdykgKyAnJScsXG4gICAgICAgICAgICAgICAgICAgICdkaXNwbGF5JzogJ2lubGluZS1ibG9jaydcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmNoZWNrUmVzcG9uc2l2ZSA9IGZ1bmN0aW9uKGluaXRpYWwsIGZvcmNlVXBkYXRlKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgYnJlYWtwb2ludCwgdGFyZ2V0QnJlYWtwb2ludCwgcmVzcG9uZFRvV2lkdGgsIHRyaWdnZXJCcmVha3BvaW50ID0gZmFsc2U7XG4gICAgICAgIHZhciBzbGlkZXJXaWR0aCA9IF8uJHNsaWRlci53aWR0aCgpO1xuICAgICAgICB2YXIgd2luZG93V2lkdGggPSB3aW5kb3cuaW5uZXJXaWR0aCB8fCAkKHdpbmRvdykud2lkdGgoKTtcblxuICAgICAgICBpZiAoXy5yZXNwb25kVG8gPT09ICd3aW5kb3cnKSB7XG4gICAgICAgICAgICByZXNwb25kVG9XaWR0aCA9IHdpbmRvd1dpZHRoO1xuICAgICAgICB9IGVsc2UgaWYgKF8ucmVzcG9uZFRvID09PSAnc2xpZGVyJykge1xuICAgICAgICAgICAgcmVzcG9uZFRvV2lkdGggPSBzbGlkZXJXaWR0aDtcbiAgICAgICAgfSBlbHNlIGlmIChfLnJlc3BvbmRUbyA9PT0gJ21pbicpIHtcbiAgICAgICAgICAgIHJlc3BvbmRUb1dpZHRoID0gTWF0aC5taW4od2luZG93V2lkdGgsIHNsaWRlcldpZHRoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy5vcHRpb25zLnJlc3BvbnNpdmUgJiZcbiAgICAgICAgICAgIF8ub3B0aW9ucy5yZXNwb25zaXZlLmxlbmd0aCAmJlxuICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludCA9IG51bGw7XG5cbiAgICAgICAgICAgIGZvciAoYnJlYWtwb2ludCBpbiBfLmJyZWFrcG9pbnRzKSB7XG4gICAgICAgICAgICAgICAgaWYgKF8uYnJlYWtwb2ludHMuaGFzT3duUHJvcGVydHkoYnJlYWtwb2ludCkpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3JpZ2luYWxTZXR0aW5ncy5tb2JpbGVGaXJzdCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXNwb25kVG9XaWR0aCA8IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50ID0gXy5icmVha3BvaW50c1ticmVha3BvaW50XTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXNwb25kVG9XaWR0aCA+IF8uYnJlYWtwb2ludHNbYnJlYWtwb2ludF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50ID0gXy5icmVha3BvaW50c1ticmVha3BvaW50XTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHRhcmdldEJyZWFrcG9pbnQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5hY3RpdmVCcmVha3BvaW50ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmICh0YXJnZXRCcmVha3BvaW50ICE9PSBfLmFjdGl2ZUJyZWFrcG9pbnQgfHwgZm9yY2VVcGRhdGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChfLmJyZWFrcG9pbnRTZXR0aW5nc1t0YXJnZXRCcmVha3BvaW50XSA9PT0gJ3Vuc2xpY2snKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy51bnNsaWNrKHRhcmdldEJyZWFrcG9pbnQpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMgPSAkLmV4dGVuZCh7fSwgXy5vcmlnaW5hbFNldHRpbmdzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5nc1tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldEJyZWFrcG9pbnRdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW5pdGlhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8ub3B0aW9ucy5pbml0aWFsU2xpZGU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8ucmVmcmVzaChpbml0aWFsKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIHRyaWdnZXJCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgICAgIGlmIChfLmJyZWFrcG9pbnRTZXR0aW5nc1t0YXJnZXRCcmVha3BvaW50XSA9PT0gJ3Vuc2xpY2snKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnVuc2xpY2sodGFyZ2V0QnJlYWtwb2ludCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMgPSAkLmV4dGVuZCh7fSwgXy5vcmlnaW5hbFNldHRpbmdzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludFNldHRpbmdzW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRCcmVha3BvaW50XSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW5pdGlhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucmVmcmVzaChpbml0aWFsKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB0cmlnZ2VyQnJlYWtwb2ludCA9IHRhcmdldEJyZWFrcG9pbnQ7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5hY3RpdmVCcmVha3BvaW50ICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYWN0aXZlQnJlYWtwb2ludCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIF8ub3B0aW9ucyA9IF8ub3JpZ2luYWxTZXR0aW5ncztcbiAgICAgICAgICAgICAgICAgICAgaWYgKGluaXRpYWwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlID0gXy5vcHRpb25zLmluaXRpYWxTbGlkZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBfLnJlZnJlc2goaW5pdGlhbCk7XG4gICAgICAgICAgICAgICAgICAgIHRyaWdnZXJCcmVha3BvaW50ID0gdGFyZ2V0QnJlYWtwb2ludDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIG9ubHkgdHJpZ2dlciBicmVha3BvaW50cyBkdXJpbmcgYW4gYWN0dWFsIGJyZWFrLiBub3Qgb24gaW5pdGlhbGl6ZS5cbiAgICAgICAgICAgIGlmKCAhaW5pdGlhbCAmJiB0cmlnZ2VyQnJlYWtwb2ludCAhPT0gZmFsc2UgKSB7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2JyZWFrcG9pbnQnLCBbXywgdHJpZ2dlckJyZWFrcG9pbnRdKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jaGFuZ2VTbGlkZSA9IGZ1bmN0aW9uKGV2ZW50LCBkb250QW5pbWF0ZSkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgICR0YXJnZXQgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpLFxuICAgICAgICAgICAgaW5kZXhPZmZzZXQsIHNsaWRlT2Zmc2V0LCB1bmV2ZW5PZmZzZXQ7XG5cbiAgICAgICAgLy8gSWYgdGFyZ2V0IGlzIGEgbGluaywgcHJldmVudCBkZWZhdWx0IGFjdGlvbi5cbiAgICAgICAgaWYoJHRhcmdldC5pcygnYScpKSB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gSWYgdGFyZ2V0IGlzIG5vdCB0aGUgPGxpPiBlbGVtZW50IChpZTogYSBjaGlsZCksIGZpbmQgdGhlIDxsaT4uXG4gICAgICAgIGlmKCEkdGFyZ2V0LmlzKCdsaScpKSB7XG4gICAgICAgICAgICAkdGFyZ2V0ID0gJHRhcmdldC5jbG9zZXN0KCdsaScpO1xuICAgICAgICB9XG5cbiAgICAgICAgdW5ldmVuT2Zmc2V0ID0gKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCk7XG4gICAgICAgIGluZGV4T2Zmc2V0ID0gdW5ldmVuT2Zmc2V0ID8gMCA6IChfLnNsaWRlQ291bnQgLSBfLmN1cnJlbnRTbGlkZSkgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgc3dpdGNoIChldmVudC5kYXRhLm1lc3NhZ2UpIHtcblxuICAgICAgICAgICAgY2FzZSAncHJldmlvdXMnOlxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0ID0gaW5kZXhPZmZzZXQgPT09IDAgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC0gaW5kZXhPZmZzZXQ7XG4gICAgICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoXy5jdXJyZW50U2xpZGUgLSBzbGlkZU9mZnNldCwgZmFsc2UsIGRvbnRBbmltYXRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ25leHQnOlxuICAgICAgICAgICAgICAgIHNsaWRlT2Zmc2V0ID0gaW5kZXhPZmZzZXQgPT09IDAgPyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgOiBpbmRleE9mZnNldDtcbiAgICAgICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihfLmN1cnJlbnRTbGlkZSArIHNsaWRlT2Zmc2V0LCBmYWxzZSwgZG9udEFuaW1hdGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnaW5kZXgnOlxuICAgICAgICAgICAgICAgIHZhciBpbmRleCA9IGV2ZW50LmRhdGEuaW5kZXggPT09IDAgPyAwIDpcbiAgICAgICAgICAgICAgICAgICAgZXZlbnQuZGF0YS5pbmRleCB8fCAkdGFyZ2V0LmluZGV4KCkgKiBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG5cbiAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihfLmNoZWNrTmF2aWdhYmxlKGluZGV4KSwgZmFsc2UsIGRvbnRBbmltYXRlKTtcbiAgICAgICAgICAgICAgICAkdGFyZ2V0LmNoaWxkcmVuKCkudHJpZ2dlcignZm9jdXMnKTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2hlY2tOYXZpZ2FibGUgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIG5hdmlnYWJsZXMsIHByZXZOYXZpZ2FibGU7XG5cbiAgICAgICAgbmF2aWdhYmxlcyA9IF8uZ2V0TmF2aWdhYmxlSW5kZXhlcygpO1xuICAgICAgICBwcmV2TmF2aWdhYmxlID0gMDtcbiAgICAgICAgaWYgKGluZGV4ID4gbmF2aWdhYmxlc1tuYXZpZ2FibGVzLmxlbmd0aCAtIDFdKSB7XG4gICAgICAgICAgICBpbmRleCA9IG5hdmlnYWJsZXNbbmF2aWdhYmxlcy5sZW5ndGggLSAxXTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGZvciAodmFyIG4gaW4gbmF2aWdhYmxlcykge1xuICAgICAgICAgICAgICAgIGlmIChpbmRleCA8IG5hdmlnYWJsZXNbbl0pIHtcbiAgICAgICAgICAgICAgICAgICAgaW5kZXggPSBwcmV2TmF2aWdhYmxlO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcHJldk5hdmlnYWJsZSA9IG5hdmlnYWJsZXNbbl07XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaW5kZXg7XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGVhblVwRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZG90cyAmJiBfLiRkb3RzICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgICQoJ2xpJywgXy4kZG90cylcbiAgICAgICAgICAgICAgICAub2ZmKCdjbGljay5zbGljaycsIF8uY2hhbmdlU2xpZGUpXG4gICAgICAgICAgICAgICAgLm9mZignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKVxuICAgICAgICAgICAgICAgIC5vZmYoJ21vdXNlbGVhdmUuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCBmYWxzZSkpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRkb3RzLm9mZigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXIub2ZmKCdmb2N1cy5zbGljayBibHVyLnNsaWNrJyk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy4kcHJldkFycm93ICYmIF8uJHByZXZBcnJvdy5vZmYoJ2NsaWNrLnNsaWNrJywgXy5jaGFuZ2VTbGlkZSk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cgJiYgXy4kbmV4dEFycm93Lm9mZignY2xpY2suc2xpY2snLCBfLmNoYW5nZVNsaWRlKTtcblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy4kcHJldkFycm93ICYmIF8uJHByZXZBcnJvdy5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdyAmJiBfLiRuZXh0QXJyb3cub2ZmKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaHN0YXJ0LnNsaWNrIG1vdXNlZG93bi5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcbiAgICAgICAgXy4kbGlzdC5vZmYoJ3RvdWNobW92ZS5zbGljayBtb3VzZW1vdmUuc2xpY2snLCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCd0b3VjaGVuZC5zbGljayBtb3VzZXVwLnNsaWNrJywgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9mZigndG91Y2hjYW5jZWwuc2xpY2sgbW91c2VsZWF2ZS5zbGljaycsIF8uc3dpcGVIYW5kbGVyKTtcblxuICAgICAgICBfLiRsaXN0Lm9mZignY2xpY2suc2xpY2snLCBfLmNsaWNrSGFuZGxlcik7XG5cbiAgICAgICAgJChkb2N1bWVudCkub2ZmKF8udmlzaWJpbGl0eUNoYW5nZSwgXy52aXNpYmlsaXR5KTtcblxuICAgICAgICBfLmNsZWFuVXBTbGlkZUV2ZW50cygpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kbGlzdC5vZmYoJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uU2VsZWN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAkKF8uJHNsaWRlVHJhY2spLmNoaWxkcmVuKCkub2ZmKCdjbGljay5zbGljaycsIF8uc2VsZWN0SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICAkKHdpbmRvdykub2ZmKCdvcmllbnRhdGlvbmNoYW5nZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5vcmllbnRhdGlvbkNoYW5nZSk7XG5cbiAgICAgICAgJCh3aW5kb3cpLm9mZigncmVzaXplLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCBfLnJlc2l6ZSk7XG5cbiAgICAgICAgJCgnW2RyYWdnYWJsZSE9dHJ1ZV0nLCBfLiRzbGlkZVRyYWNrKS5vZmYoJ2RyYWdzdGFydCcsIF8ucHJldmVudERlZmF1bHQpO1xuXG4gICAgICAgICQod2luZG93KS5vZmYoJ2xvYWQuc2xpY2suc2xpY2stJyArIF8uaW5zdGFuY2VVaWQsIF8uc2V0UG9zaXRpb24pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5jbGVhblVwU2xpZGVFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kbGlzdC5vZmYoJ21vdXNlZW50ZXIuc2xpY2snLCAkLnByb3h5KF8uaW50ZXJydXB0LCBfLCB0cnVlKSk7XG4gICAgICAgIF8uJGxpc3Qub2ZmKCdtb3VzZWxlYXZlLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgZmFsc2UpKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xlYW5VcFJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsIG9yaWdpbmFsU2xpZGVzO1xuXG4gICAgICAgIGlmKF8ub3B0aW9ucy5yb3dzID4gMCkge1xuICAgICAgICAgICAgb3JpZ2luYWxTbGlkZXMgPSBfLiRzbGlkZXMuY2hpbGRyZW4oKS5jaGlsZHJlbigpO1xuICAgICAgICAgICAgb3JpZ2luYWxTbGlkZXMucmVtb3ZlQXR0cignc3R5bGUnKTtcbiAgICAgICAgICAgIF8uJHNsaWRlci5lbXB0eSgpLmFwcGVuZChvcmlnaW5hbFNsaWRlcyk7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuY2xpY2tIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uc2hvdWxkQ2xpY2sgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBldmVudC5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5kZXN0cm95ID0gZnVuY3Rpb24ocmVmcmVzaCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5Q2xlYXIoKTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0ID0ge307XG5cbiAgICAgICAgXy5jbGVhblVwRXZlbnRzKCk7XG5cbiAgICAgICAgJCgnLnNsaWNrLWNsb25lZCcsIF8uJHNsaWRlcikuZGV0YWNoKCk7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMpIHtcbiAgICAgICAgICAgIF8uJGRvdHMucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8uJHByZXZBcnJvdyAmJiBfLiRwcmV2QXJyb3cubGVuZ3RoICkge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3dcbiAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkIHNsaWNrLWFycm93IHNsaWNrLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2FyaWEtaGlkZGVuIGFyaWEtZGlzYWJsZWQgdGFiaW5kZXgnKVxuICAgICAgICAgICAgICAgIC5jc3MoJ2Rpc3BsYXknLCcnKTtcblxuICAgICAgICAgICAgaWYgKCBfLmh0bWxFeHByLnRlc3QoIF8ub3B0aW9ucy5wcmV2QXJyb3cgKSkge1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy4kbmV4dEFycm93ICYmIF8uJG5leHRBcnJvdy5sZW5ndGggKSB7XG5cbiAgICAgICAgICAgIF8uJG5leHRBcnJvd1xuICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQgc2xpY2stYXJyb3cgc2xpY2staGlkZGVuJylcbiAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignYXJpYS1oaWRkZW4gYXJpYS1kaXNhYmxlZCB0YWJpbmRleCcpXG4gICAgICAgICAgICAgICAgLmNzcygnZGlzcGxheScsJycpO1xuXG4gICAgICAgICAgICBpZiAoIF8uaHRtbEV4cHIudGVzdCggXy5vcHRpb25zLm5leHRBcnJvdyApKSB7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cblxuICAgICAgICBpZiAoXy4kc2xpZGVzKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stc2xpZGUgc2xpY2stYWN0aXZlIHNsaWNrLWNlbnRlciBzbGljay12aXNpYmxlIHNsaWNrLWN1cnJlbnQnKVxuICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdhcmlhLWhpZGRlbicpXG4gICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoJ2RhdGEtc2xpY2staW5kZXgnKVxuICAgICAgICAgICAgICAgIC5lYWNoKGZ1bmN0aW9uKCl7XG4gICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cignc3R5bGUnLCAkKHRoaXMpLmRhdGEoJ29yaWdpbmFsU3R5bGluZycpKTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRsaXN0LmRldGFjaCgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIuYXBwZW5kKF8uJHNsaWRlcyk7XG4gICAgICAgIH1cblxuICAgICAgICBfLmNsZWFuVXBSb3dzKCk7XG5cbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1zbGlkZXInKTtcbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1pbml0aWFsaXplZCcpO1xuICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRvdHRlZCcpO1xuXG4gICAgICAgIF8udW5zbGlja2VkID0gdHJ1ZTtcblxuICAgICAgICBpZighcmVmcmVzaCkge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2Rlc3Ryb3knLCBbX10pO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmRpc2FibGVUcmFuc2l0aW9uID0gZnVuY3Rpb24oc2xpZGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0cmFuc2l0aW9uID0ge307XG5cbiAgICAgICAgdHJhbnNpdGlvbltfLnRyYW5zaXRpb25UeXBlXSA9ICcnO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHRyYW5zaXRpb24pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlKS5jc3ModHJhbnNpdGlvbik7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZmFkZVNsaWRlID0gZnVuY3Rpb24oc2xpZGVJbmRleCwgY2FsbGJhY2spIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uY3NzVHJhbnNpdGlvbnMgPT09IGZhbHNlKSB7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5jc3Moe1xuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleFxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlcy5lcShzbGlkZUluZGV4KS5hbmltYXRlKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAxXG4gICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcsIGNhbGxiYWNrKTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBfLmFwcGx5VHJhbnNpdGlvbihzbGlkZUluZGV4KTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKHNsaWRlSW5kZXgpLmNzcyh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMSxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXhcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgIF8uZGlzYWJsZVRyYW5zaXRpb24oc2xpZGVJbmRleCk7XG5cbiAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2suY2FsbCgpO1xuICAgICAgICAgICAgICAgIH0sIF8ub3B0aW9ucy5zcGVlZCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5mYWRlU2xpZGVPdXQgPSBmdW5jdGlvbihzbGlkZUluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuYW5pbWF0ZSh7XG4gICAgICAgICAgICAgICAgb3BhY2l0eTogMCxcbiAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyXG4gICAgICAgICAgICB9LCBfLm9wdGlvbnMuc3BlZWQsIF8ub3B0aW9ucy5lYXNpbmcpO1xuXG4gICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgIF8uYXBwbHlUcmFuc2l0aW9uKHNsaWRlSW5kZXgpO1xuXG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoc2xpZGVJbmRleCkuY3NzKHtcbiAgICAgICAgICAgICAgICBvcGFjaXR5OiAwLFxuICAgICAgICAgICAgICAgIHpJbmRleDogXy5vcHRpb25zLnpJbmRleCAtIDJcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZmlsdGVyU2xpZGVzID0gU2xpY2sucHJvdG90eXBlLnNsaWNrRmlsdGVyID0gZnVuY3Rpb24oZmlsdGVyKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChmaWx0ZXIgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUgPSBfLiRzbGlkZXM7XG5cbiAgICAgICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUuZmlsdGVyKGZpbHRlcikuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG5cbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5mb2N1c0hhbmRsZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy4kc2xpZGVyXG4gICAgICAgICAgICAub2ZmKCdmb2N1cy5zbGljayBibHVyLnNsaWNrJylcbiAgICAgICAgICAgIC5vbignZm9jdXMuc2xpY2sgYmx1ci5zbGljaycsICcqJywgZnVuY3Rpb24oZXZlbnQpIHtcblxuICAgICAgICAgICAgZXZlbnQuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICB2YXIgJHNmID0gJCh0aGlzKTtcblxuICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMucGF1c2VPbkZvY3VzICkge1xuICAgICAgICAgICAgICAgICAgICBfLmZvY3Vzc2VkID0gJHNmLmlzKCc6Zm9jdXMnKTtcbiAgICAgICAgICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfSwgMCk7XG5cbiAgICAgICAgfSk7XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRDdXJyZW50ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrQ3VycmVudFNsaWRlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuICAgICAgICByZXR1cm4gXy5jdXJyZW50U2xpZGU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldERvdENvdW50ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIHZhciBicmVha1BvaW50ID0gMDtcbiAgICAgICAgdmFyIGNvdW50ZXIgPSAwO1xuICAgICAgICB2YXIgcGFnZXJRdHkgPSAwO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgICArK3BhZ2VyUXR5O1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB3aGlsZSAoYnJlYWtQb2ludCA8IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgICAgICArK3BhZ2VyUXR5O1xuICAgICAgICAgICAgICAgICAgICBicmVha1BvaW50ID0gY291bnRlciArIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbDtcbiAgICAgICAgICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBwYWdlclF0eSA9IF8uc2xpZGVDb3VudDtcbiAgICAgICAgfSBlbHNlIGlmKCFfLm9wdGlvbnMuYXNOYXZGb3IpIHtcbiAgICAgICAgICAgIHBhZ2VyUXR5ID0gMSArIE1hdGguY2VpbCgoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgLyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpO1xuICAgICAgICB9ZWxzZSB7XG4gICAgICAgICAgICB3aGlsZSAoYnJlYWtQb2ludCA8IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgICsrcGFnZXJRdHk7XG4gICAgICAgICAgICAgICAgYnJlYWtQb2ludCA9IGNvdW50ZXIgKyBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gcGFnZXJRdHkgLSAxO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5nZXRMZWZ0ID0gZnVuY3Rpb24oc2xpZGVJbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHRhcmdldExlZnQsXG4gICAgICAgICAgICB2ZXJ0aWNhbEhlaWdodCxcbiAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gMCxcbiAgICAgICAgICAgIHRhcmdldFNsaWRlLFxuICAgICAgICAgICAgY29lZjtcblxuICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gMDtcbiAgICAgICAgdmVydGljYWxIZWlnaHQgPSBfLiRzbGlkZXMuZmlyc3QoKS5vdXRlckhlaWdodCh0cnVlKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoXy5zbGlkZVdpZHRoICogXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgKiAtMTtcbiAgICAgICAgICAgICAgICBjb2VmID0gLTFcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IHRydWUgJiYgXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvZWYgPSAtMS41O1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT09IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvZWYgPSAtMlxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHZlcnRpY2FsT2Zmc2V0ID0gKHZlcnRpY2FsSGVpZ2h0ICogXy5vcHRpb25zLnNsaWRlc1RvU2hvdykgKiBjb2VmO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCAhPT0gMCkge1xuICAgICAgICAgICAgICAgIGlmIChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsID4gXy5zbGlkZUNvdW50ICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHNsaWRlSW5kZXggPiBfLnNsaWRlQ291bnQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSAoc2xpZGVJbmRleCAtIF8uc2xpZGVDb3VudCkpICogXy5zbGlkZVdpZHRoKSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLSAoc2xpZGVJbmRleCAtIF8uc2xpZGVDb3VudCkpICogdmVydGljYWxIZWlnaHQpICogLTE7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnNsaWRlT2Zmc2V0ID0gKChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwpICogXy5zbGlkZVdpZHRoKSAqIC0xO1xuICAgICAgICAgICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKF8uc2xpZGVDb3VudCAlIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkgKiB2ZXJ0aWNhbEhlaWdodCkgKiAtMTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlmIChzbGlkZUluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA+IF8uc2xpZGVDb3VudCkge1xuICAgICAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAtIF8uc2xpZGVDb3VudCkgKiBfLnNsaWRlV2lkdGg7XG4gICAgICAgICAgICAgICAgdmVydGljYWxPZmZzZXQgPSAoKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSAtIF8uc2xpZGVDb3VudCkgKiB2ZXJ0aWNhbEhlaWdodDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCA9IDA7XG4gICAgICAgICAgICB2ZXJ0aWNhbE9mZnNldCA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAoKF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdykpIC8gMikgLSAoKF8uc2xpZGVXaWR0aCAqIF8uc2xpZGVDb3VudCkgLyAyKTtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgKz0gXy5zbGlkZVdpZHRoICogTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMikgLSBfLnNsaWRlV2lkdGg7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc2xpZGVPZmZzZXQgPSAwO1xuICAgICAgICAgICAgXy5zbGlkZU9mZnNldCArPSBfLnNsaWRlV2lkdGggKiBNYXRoLmZsb29yKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKChzbGlkZUluZGV4ICogXy5zbGlkZVdpZHRoKSAqIC0xKSArIF8uc2xpZGVPZmZzZXQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKChzbGlkZUluZGV4ICogdmVydGljYWxIZWlnaHQpICogLTEpICsgdmVydGljYWxPZmZzZXQ7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZhcmlhYmxlV2lkdGggPT09IHRydWUpIHtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93IHx8IF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXgpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXggKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAodGFyZ2V0U2xpZGVbMF0pIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0TGVmdCA9IChfLiRzbGlkZVRyYWNrLndpZHRoKCkgLSB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0IC0gdGFyZ2V0U2xpZGUud2lkdGgoKSkgKiAtMTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gIDA7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gdGFyZ2V0U2xpZGVbMF0gPyB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0ICogLTEgOiAwO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50IDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgfHwgXy5vcHRpb25zLmluZmluaXRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmVxKHNsaWRlSW5kZXgpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy4kc2xpZGVUcmFjay5jaGlsZHJlbignLnNsaWNrLXNsaWRlJykuZXEoc2xpZGVJbmRleCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyAxKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoXy5vcHRpb25zLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAodGFyZ2V0U2xpZGVbMF0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldExlZnQgPSAoXy4kc2xpZGVUcmFjay53aWR0aCgpIC0gdGFyZ2V0U2xpZGVbMF0ub2Zmc2V0TGVmdCAtIHRhcmdldFNsaWRlLndpZHRoKCkpICogLTE7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gIDA7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRMZWZ0ID0gdGFyZ2V0U2xpZGVbMF0gPyB0YXJnZXRTbGlkZVswXS5vZmZzZXRMZWZ0ICogLTEgOiAwO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIHRhcmdldExlZnQgKz0gKF8uJGxpc3Qud2lkdGgoKSAtIHRhcmdldFNsaWRlLm91dGVyV2lkdGgoKSkgLyAyO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHRhcmdldExlZnQ7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE9wdGlvbiA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0dldE9wdGlvbiA9IGZ1bmN0aW9uKG9wdGlvbikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICByZXR1cm4gXy5vcHRpb25zW29wdGlvbl07XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmdldE5hdmlnYWJsZUluZGV4ZXMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBicmVha1BvaW50ID0gMCxcbiAgICAgICAgICAgIGNvdW50ZXIgPSAwLFxuICAgICAgICAgICAgaW5kZXhlcyA9IFtdLFxuICAgICAgICAgICAgbWF4O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBtYXggPSBfLnNsaWRlQ291bnQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBicmVha1BvaW50ID0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICogLTE7XG4gICAgICAgICAgICBjb3VudGVyID0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICogLTE7XG4gICAgICAgICAgICBtYXggPSBfLnNsaWRlQ291bnQgKiAyO1xuICAgICAgICB9XG5cbiAgICAgICAgd2hpbGUgKGJyZWFrUG9pbnQgPCBtYXgpIHtcbiAgICAgICAgICAgIGluZGV4ZXMucHVzaChicmVha1BvaW50KTtcbiAgICAgICAgICAgIGJyZWFrUG9pbnQgPSBjb3VudGVyICsgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICAgICAgY291bnRlciArPSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyA/IF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCA6IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaW5kZXhlcztcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0U2xpY2sgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICByZXR1cm4gdGhpcztcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ2V0U2xpZGVDb3VudCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHNsaWRlc1RyYXZlcnNlZCwgc3dpcGVkU2xpZGUsIGNlbnRlck9mZnNldDtcblxuICAgICAgICBjZW50ZXJPZmZzZXQgPSBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSA/IF8uc2xpZGVXaWR0aCAqIE1hdGguZmxvb3IoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIpIDogMDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnN3aXBlVG9TbGlkZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stc2xpZGUnKS5lYWNoKGZ1bmN0aW9uKGluZGV4LCBzbGlkZSkge1xuICAgICAgICAgICAgICAgIGlmIChzbGlkZS5vZmZzZXRMZWZ0IC0gY2VudGVyT2Zmc2V0ICsgKCQoc2xpZGUpLm91dGVyV2lkdGgoKSAvIDIpID4gKF8uc3dpcGVMZWZ0ICogLTEpKSB7XG4gICAgICAgICAgICAgICAgICAgIHN3aXBlZFNsaWRlID0gc2xpZGU7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgc2xpZGVzVHJhdmVyc2VkID0gTWF0aC5hYnMoJChzd2lwZWRTbGlkZSkuYXR0cignZGF0YS1zbGljay1pbmRleCcpIC0gXy5jdXJyZW50U2xpZGUpIHx8IDE7XG5cbiAgICAgICAgICAgIHJldHVybiBzbGlkZXNUcmF2ZXJzZWQ7XG5cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuZ29UbyA9IFNsaWNrLnByb3RvdHlwZS5zbGlja0dvVG8gPSBmdW5jdGlvbihzbGlkZSwgZG9udEFuaW1hdGUpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ2luZGV4JyxcbiAgICAgICAgICAgICAgICBpbmRleDogcGFyc2VJbnQoc2xpZGUpXG4gICAgICAgICAgICB9XG4gICAgICAgIH0sIGRvbnRBbmltYXRlKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdCA9IGZ1bmN0aW9uKGNyZWF0aW9uKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICghJChfLiRzbGlkZXIpLmhhc0NsYXNzKCdzbGljay1pbml0aWFsaXplZCcpKSB7XG5cbiAgICAgICAgICAgICQoXy4kc2xpZGVyKS5hZGRDbGFzcygnc2xpY2staW5pdGlhbGl6ZWQnKTtcblxuICAgICAgICAgICAgXy5idWlsZFJvd3MoKTtcbiAgICAgICAgICAgIF8uYnVpbGRPdXQoKTtcbiAgICAgICAgICAgIF8uc2V0UHJvcHMoKTtcbiAgICAgICAgICAgIF8uc3RhcnRMb2FkKCk7XG4gICAgICAgICAgICBfLmxvYWRTbGlkZXIoKTtcbiAgICAgICAgICAgIF8uaW5pdGlhbGl6ZUV2ZW50cygpO1xuICAgICAgICAgICAgXy51cGRhdGVBcnJvd3MoKTtcbiAgICAgICAgICAgIF8udXBkYXRlRG90cygpO1xuICAgICAgICAgICAgXy5jaGVja1Jlc3BvbnNpdmUodHJ1ZSk7XG4gICAgICAgICAgICBfLmZvY3VzSGFuZGxlcigpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY3JlYXRpb24pIHtcbiAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdpbml0JywgW19dKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy5pbml0QURBKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcblxuICAgICAgICAgICAgXy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIF8uYXV0b1BsYXkoKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRBREEgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgICAgIG51bURvdEdyb3VwcyA9IE1hdGguY2VpbChfLnNsaWRlQ291bnQgLyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSxcbiAgICAgICAgICAgICAgICB0YWJDb250cm9sSW5kZXhlcyA9IF8uZ2V0TmF2aWdhYmxlSW5kZXhlcygpLmZpbHRlcihmdW5jdGlvbih2YWwpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuICh2YWwgPj0gMCkgJiYgKHZhbCA8IF8uc2xpZGVDb3VudCk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVzLmFkZChfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1jbG9uZWQnKSkuYXR0cih7XG4gICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZScsXG4gICAgICAgICAgICAndGFiaW5kZXgnOiAnLTEnXG4gICAgICAgIH0pLmZpbmQoJ2EsIGlucHV0LCBidXR0b24sIHNlbGVjdCcpLmF0dHIoe1xuICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICB9KTtcblxuICAgICAgICBpZiAoXy4kZG90cyAhPT0gbnVsbCkge1xuICAgICAgICAgICAgXy4kc2xpZGVzLm5vdChfLiRzbGlkZVRyYWNrLmZpbmQoJy5zbGljay1jbG9uZWQnKSkuZWFjaChmdW5jdGlvbihpKSB7XG4gICAgICAgICAgICAgICAgdmFyIHNsaWRlQ29udHJvbEluZGV4ID0gdGFiQ29udHJvbEluZGV4ZXMuaW5kZXhPZihpKTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICdyb2xlJzogJ3RhYnBhbmVsJyxcbiAgICAgICAgICAgICAgICAgICAgJ2lkJzogJ3NsaWNrLXNsaWRlJyArIF8uaW5zdGFuY2VVaWQgKyBpLFxuICAgICAgICAgICAgICAgICAgICAndGFiaW5kZXgnOiAtMVxuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgaWYgKHNsaWRlQ29udHJvbEluZGV4ICE9PSAtMSkge1xuICAgICAgICAgICAgICAgICAgIHZhciBhcmlhQnV0dG9uQ29udHJvbCA9ICdzbGljay1zbGlkZS1jb250cm9sJyArIF8uaW5zdGFuY2VVaWQgKyBzbGlkZUNvbnRyb2xJbmRleFxuICAgICAgICAgICAgICAgICAgIGlmICgkKCcjJyArIGFyaWFCdXR0b25Db250cm9sKS5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICAgICAgJ2FyaWEtZGVzY3JpYmVkYnknOiBhcmlhQnV0dG9uQ29udHJvbFxuICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBfLiRkb3RzLmF0dHIoJ3JvbGUnLCAndGFibGlzdCcpLmZpbmQoJ2xpJykuZWFjaChmdW5jdGlvbihpKSB7XG4gICAgICAgICAgICAgICAgdmFyIG1hcHBlZFNsaWRlSW5kZXggPSB0YWJDb250cm9sSW5kZXhlc1tpXTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuYXR0cih7XG4gICAgICAgICAgICAgICAgICAgICdyb2xlJzogJ3ByZXNlbnRhdGlvbidcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgICQodGhpcykuZmluZCgnYnV0dG9uJykuZmlyc3QoKS5hdHRyKHtcbiAgICAgICAgICAgICAgICAgICAgJ3JvbGUnOiAndGFiJyxcbiAgICAgICAgICAgICAgICAgICAgJ2lkJzogJ3NsaWNrLXNsaWRlLWNvbnRyb2wnICsgXy5pbnN0YW5jZVVpZCArIGksXG4gICAgICAgICAgICAgICAgICAgICdhcmlhLWNvbnRyb2xzJzogJ3NsaWNrLXNsaWRlJyArIF8uaW5zdGFuY2VVaWQgKyBtYXBwZWRTbGlkZUluZGV4LFxuICAgICAgICAgICAgICAgICAgICAnYXJpYS1sYWJlbCc6IChpICsgMSkgKyAnIG9mICcgKyBudW1Eb3RHcm91cHMsXG4gICAgICAgICAgICAgICAgICAgICdhcmlhLXNlbGVjdGVkJzogbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJy0xJ1xuICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICB9KS5lcShfLmN1cnJlbnRTbGlkZSkuZmluZCgnYnV0dG9uJykuYXR0cih7XG4gICAgICAgICAgICAgICAgJ2FyaWEtc2VsZWN0ZWQnOiAndHJ1ZScsXG4gICAgICAgICAgICAgICAgJ3RhYmluZGV4JzogJzAnXG4gICAgICAgICAgICB9KS5lbmQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAodmFyIGk9Xy5jdXJyZW50U2xpZGUsIG1heD1pK18ub3B0aW9ucy5zbGlkZXNUb1Nob3c7IGkgPCBtYXg7IGkrKykge1xuICAgICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPbkNoYW5nZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVzLmVxKGkpLmF0dHIoeyd0YWJpbmRleCc6ICcwJ30pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXMuZXEoaSkucmVtb3ZlQXR0cigndGFiaW5kZXgnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBfLmFjdGl2YXRlQURBKCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRBcnJvd0V2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLiRwcmV2QXJyb3dcbiAgICAgICAgICAgICAgIC5vZmYoJ2NsaWNrLnNsaWNrJylcbiAgICAgICAgICAgICAgIC5vbignY2xpY2suc2xpY2snLCB7XG4gICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6ICdwcmV2aW91cydcbiAgICAgICAgICAgICAgIH0sIF8uY2hhbmdlU2xpZGUpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93XG4gICAgICAgICAgICAgICAub2ZmKCdjbGljay5zbGljaycpXG4gICAgICAgICAgICAgICAub24oJ2NsaWNrLnNsaWNrJywge1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiAnbmV4dCdcbiAgICAgICAgICAgICAgIH0sIF8uY2hhbmdlU2xpZGUpO1xuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgICAgIF8uJG5leHRBcnJvdy5vbigna2V5ZG93bi5zbGljaycsIF8ua2V5SGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuaW5pdERvdEV2ZW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgJCgnbGknLCBfLiRkb3RzKS5vbignY2xpY2suc2xpY2snLCB7XG4gICAgICAgICAgICAgICAgbWVzc2FnZTogJ2luZGV4J1xuICAgICAgICAgICAgfSwgXy5jaGFuZ2VTbGlkZSk7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuYWNjZXNzaWJpbGl0eSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGRvdHMub24oJ2tleWRvd24uc2xpY2snLCBfLmtleUhhbmRsZXIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8ub3B0aW9ucy5wYXVzZU9uRG90c0hvdmVyID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgJCgnbGknLCBfLiRkb3RzKVxuICAgICAgICAgICAgICAgIC5vbignbW91c2VlbnRlci5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIHRydWUpKVxuICAgICAgICAgICAgICAgIC5vbignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0U2xpZGVFdmVudHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMucGF1c2VPbkhvdmVyICkge1xuXG4gICAgICAgICAgICBfLiRsaXN0Lm9uKCdtb3VzZWVudGVyLnNsaWNrJywgJC5wcm94eShfLmludGVycnVwdCwgXywgdHJ1ZSkpO1xuICAgICAgICAgICAgXy4kbGlzdC5vbignbW91c2VsZWF2ZS5zbGljaycsICQucHJveHkoXy5pbnRlcnJ1cHQsIF8sIGZhbHNlKSk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5pbml0aWFsaXplRXZlbnRzID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uaW5pdEFycm93RXZlbnRzKCk7XG5cbiAgICAgICAgXy5pbml0RG90RXZlbnRzKCk7XG4gICAgICAgIF8uaW5pdFNsaWRlRXZlbnRzKCk7XG5cbiAgICAgICAgXy4kbGlzdC5vbigndG91Y2hzdGFydC5zbGljayBtb3VzZWRvd24uc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdzdGFydCdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaG1vdmUuc2xpY2sgbW91c2Vtb3ZlLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnbW92ZSdcbiAgICAgICAgfSwgXy5zd2lwZUhhbmRsZXIpO1xuICAgICAgICBfLiRsaXN0Lm9uKCd0b3VjaGVuZC5zbGljayBtb3VzZXVwLnNsaWNrJywge1xuICAgICAgICAgICAgYWN0aW9uOiAnZW5kJ1xuICAgICAgICB9LCBfLnN3aXBlSGFuZGxlcik7XG4gICAgICAgIF8uJGxpc3Qub24oJ3RvdWNoY2FuY2VsLnNsaWNrIG1vdXNlbGVhdmUuc2xpY2snLCB7XG4gICAgICAgICAgICBhY3Rpb246ICdlbmQnXG4gICAgICAgIH0sIF8uc3dpcGVIYW5kbGVyKTtcblxuICAgICAgICBfLiRsaXN0Lm9uKCdjbGljay5zbGljaycsIF8uY2xpY2tIYW5kbGVyKTtcblxuICAgICAgICAkKGRvY3VtZW50KS5vbihfLnZpc2liaWxpdHlDaGFuZ2UsICQucHJveHkoXy52aXNpYmlsaXR5LCBfKSk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRsaXN0Lm9uKCdrZXlkb3duLnNsaWNrJywgXy5rZXlIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPblNlbGVjdCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgJChfLiRzbGlkZVRyYWNrKS5jaGlsZHJlbigpLm9uKCdjbGljay5zbGljaycsIF8uc2VsZWN0SGFuZGxlcik7XG4gICAgICAgIH1cblxuICAgICAgICAkKHdpbmRvdykub24oJ29yaWVudGF0aW9uY2hhbmdlLnNsaWNrLnNsaWNrLScgKyBfLmluc3RhbmNlVWlkLCAkLnByb3h5KF8ub3JpZW50YXRpb25DaGFuZ2UsIF8pKTtcblxuICAgICAgICAkKHdpbmRvdykub24oJ3Jlc2l6ZS5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgJC5wcm94eShfLnJlc2l6ZSwgXykpO1xuXG4gICAgICAgICQoJ1tkcmFnZ2FibGUhPXRydWVdJywgXy4kc2xpZGVUcmFjaykub24oJ2RyYWdzdGFydCcsIF8ucHJldmVudERlZmF1bHQpO1xuXG4gICAgICAgICQod2luZG93KS5vbignbG9hZC5zbGljay5zbGljay0nICsgXy5pbnN0YW5jZVVpZCwgXy5zZXRQb3NpdGlvbik7XG4gICAgICAgICQoXy5zZXRQb3NpdGlvbik7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmluaXRVSSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmFycm93cyA9PT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgIF8uJHByZXZBcnJvdy5zaG93KCk7XG4gICAgICAgICAgICBfLiRuZXh0QXJyb3cuc2hvdygpO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmRvdHMgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRkb3RzLnNob3coKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmtleUhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcbiAgICAgICAgIC8vRG9udCBzbGlkZSBpZiB0aGUgY3Vyc29yIGlzIGluc2lkZSB0aGUgZm9ybSBmaWVsZHMgYW5kIGFycm93IGtleXMgYXJlIHByZXNzZWRcbiAgICAgICAgaWYoIWV2ZW50LnRhcmdldC50YWdOYW1lLm1hdGNoKCdURVhUQVJFQXxJTlBVVHxTRUxFQ1QnKSkge1xuICAgICAgICAgICAgaWYgKGV2ZW50LmtleUNvZGUgPT09IDM3ICYmIF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6IF8ub3B0aW9ucy5ydGwgPT09IHRydWUgPyAnbmV4dCcgOiAgJ3ByZXZpb3VzJ1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleUNvZGUgPT09IDM5ICYmIF8ub3B0aW9ucy5hY2Nlc3NpYmlsaXR5ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1lc3NhZ2U6IF8ub3B0aW9ucy5ydGwgPT09IHRydWUgPyAncHJldmlvdXMnIDogJ25leHQnXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5sYXp5TG9hZCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGxvYWRSYW5nZSwgY2xvbmVSYW5nZSwgcmFuZ2VTdGFydCwgcmFuZ2VFbmQ7XG5cbiAgICAgICAgZnVuY3Rpb24gbG9hZEltYWdlcyhpbWFnZXNTY29wZSkge1xuXG4gICAgICAgICAgICAkKCdpbWdbZGF0YS1sYXp5XScsIGltYWdlc1Njb3BlKS5lYWNoKGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgdmFyIGltYWdlID0gJCh0aGlzKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VTb3VyY2UgPSAkKHRoaXMpLmF0dHIoJ2RhdGEtbGF6eScpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVNyY1NldCA9ICQodGhpcykuYXR0cignZGF0YS1zcmNzZXQnKSxcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VTaXplcyAgPSAkKHRoaXMpLmF0dHIoJ2RhdGEtc2l6ZXMnKSB8fCBfLiRzbGlkZXIuYXR0cignZGF0YS1zaXplcycpLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVRvTG9hZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2ltZycpO1xuXG4gICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQub25sb2FkID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hbmltYXRlKHsgb3BhY2l0eTogMCB9LCAxMDAsIGZ1bmN0aW9uKCkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGltYWdlU3JjU2V0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc3Jjc2V0JywgaW1hZ2VTcmNTZXQgKTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW1hZ2VTaXplcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc2l6ZXMnLCBpbWFnZVNpemVzICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignc3JjJywgaW1hZ2VTb3VyY2UpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5hbmltYXRlKHsgb3BhY2l0eTogMSB9LCAyMDAsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignZGF0YS1sYXp5IGRhdGEtc3Jjc2V0IGRhdGEtc2l6ZXMnKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stbG9hZGluZycpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRlZCcsIFtfLCBpbWFnZSwgaW1hZ2VTb3VyY2VdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIGltYWdlVG9Mb2FkLm9uZXJyb3IgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlbW92ZUF0dHIoICdkYXRhLWxhenknIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcyggJ3NsaWNrLWxvYWRpbmcnIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcyggJ3NsaWNrLWxhenlsb2FkLWVycm9yJyApO1xuXG4gICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCdsYXp5TG9hZEVycm9yJywgWyBfLCBpbWFnZSwgaW1hZ2VTb3VyY2UgXSk7XG5cbiAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgaW1hZ2VUb0xvYWQuc3JjID0gaW1hZ2VTb3VyY2U7XG5cbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICByYW5nZVN0YXJ0ID0gXy5jdXJyZW50U2xpZGUgKyAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAvIDIgKyAxKTtcbiAgICAgICAgICAgICAgICByYW5nZUVuZCA9IHJhbmdlU3RhcnQgKyBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICsgMjtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgcmFuZ2VTdGFydCA9IE1hdGgubWF4KDAsIF8uY3VycmVudFNsaWRlIC0gKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgLyAyICsgMSkpO1xuICAgICAgICAgICAgICAgIHJhbmdlRW5kID0gMiArIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMiArIDEpICsgXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByYW5nZVN0YXJ0ID0gXy5vcHRpb25zLmluZmluaXRlID8gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIF8uY3VycmVudFNsaWRlIDogXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICByYW5nZUVuZCA9IE1hdGguY2VpbChyYW5nZVN0YXJ0ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdyk7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBpZiAocmFuZ2VTdGFydCA+IDApIHJhbmdlU3RhcnQtLTtcbiAgICAgICAgICAgICAgICBpZiAocmFuZ2VFbmQgPD0gXy5zbGlkZUNvdW50KSByYW5nZUVuZCsrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgbG9hZFJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1zbGlkZScpLnNsaWNlKHJhbmdlU3RhcnQsIHJhbmdlRW5kKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAnYW50aWNpcGF0ZWQnKSB7XG4gICAgICAgICAgICB2YXIgcHJldlNsaWRlID0gcmFuZ2VTdGFydCAtIDEsXG4gICAgICAgICAgICAgICAgbmV4dFNsaWRlID0gcmFuZ2VFbmQsXG4gICAgICAgICAgICAgICAgJHNsaWRlcyA9IF8uJHNsaWRlci5maW5kKCcuc2xpY2stc2xpZGUnKTtcblxuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGw7IGkrKykge1xuICAgICAgICAgICAgICAgIGlmIChwcmV2U2xpZGUgPCAwKSBwcmV2U2xpZGUgPSBfLnNsaWRlQ291bnQgLSAxO1xuICAgICAgICAgICAgICAgIGxvYWRSYW5nZSA9IGxvYWRSYW5nZS5hZGQoJHNsaWRlcy5lcShwcmV2U2xpZGUpKTtcbiAgICAgICAgICAgICAgICBsb2FkUmFuZ2UgPSBsb2FkUmFuZ2UuYWRkKCRzbGlkZXMuZXEobmV4dFNsaWRlKSk7XG4gICAgICAgICAgICAgICAgcHJldlNsaWRlLS07XG4gICAgICAgICAgICAgICAgbmV4dFNsaWRlKys7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsb2FkSW1hZ2VzKGxvYWRSYW5nZSk7XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBjbG9uZVJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1zbGlkZScpO1xuICAgICAgICAgICAgbG9hZEltYWdlcyhjbG9uZVJhbmdlKTtcbiAgICAgICAgfSBlbHNlXG4gICAgICAgIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBjbG9uZVJhbmdlID0gXy4kc2xpZGVyLmZpbmQoJy5zbGljay1jbG9uZWQnKS5zbGljZSgwLCBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIGxvYWRJbWFnZXMoY2xvbmVSYW5nZSk7XG4gICAgICAgIH0gZWxzZSBpZiAoXy5jdXJyZW50U2xpZGUgPT09IDApIHtcbiAgICAgICAgICAgIGNsb25lUmFuZ2UgPSBfLiRzbGlkZXIuZmluZCgnLnNsaWNrLWNsb25lZCcpLnNsaWNlKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKiAtMSk7XG4gICAgICAgICAgICBsb2FkSW1hZ2VzKGNsb25lUmFuZ2UpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmxvYWRTbGlkZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgXy5zZXRQb3NpdGlvbigpO1xuXG4gICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHtcbiAgICAgICAgICAgIG9wYWNpdHk6IDFcbiAgICAgICAgfSk7XG5cbiAgICAgICAgXy4kc2xpZGVyLnJlbW92ZUNsYXNzKCdzbGljay1sb2FkaW5nJyk7XG5cbiAgICAgICAgXy5pbml0VUkoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAncHJvZ3Jlc3NpdmUnKSB7XG4gICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5uZXh0ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrTmV4dCA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAnbmV4dCdcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLm9yaWVudGF0aW9uQ2hhbmdlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uY2hlY2tSZXNwb25zaXZlKCk7XG4gICAgICAgIF8uc2V0UG9zaXRpb24oKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucGF1c2UgPSBTbGljay5wcm90b3R5cGUuc2xpY2tQYXVzZSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5Q2xlYXIoKTtcbiAgICAgICAgXy5wYXVzZWQgPSB0cnVlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wbGF5ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUGxheSA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmF1dG9QbGF5KCk7XG4gICAgICAgIF8ub3B0aW9ucy5hdXRvcGxheSA9IHRydWU7XG4gICAgICAgIF8ucGF1c2VkID0gZmFsc2U7XG4gICAgICAgIF8uZm9jdXNzZWQgPSBmYWxzZTtcbiAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IGZhbHNlO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wb3N0U2xpZGUgPSBmdW5jdGlvbihpbmRleCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiggIV8udW5zbGlja2VkICkge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYWZ0ZXJDaGFuZ2UnLCBbXywgaW5kZXhdKTtcblxuICAgICAgICAgICAgXy5hbmltYXRpbmcgPSBmYWxzZTtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICBfLnNldFBvc2l0aW9uKCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gbnVsbDtcblxuICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG4gICAgICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLmFjY2Vzc2liaWxpdHkgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICBfLmluaXRBREEoKTtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZm9jdXNPbkNoYW5nZSkge1xuICAgICAgICAgICAgICAgICAgICB2YXIgJGN1cnJlbnRTbGlkZSA9ICQoXy4kc2xpZGVzLmdldChfLmN1cnJlbnRTbGlkZSkpO1xuICAgICAgICAgICAgICAgICAgICAkY3VycmVudFNsaWRlLmF0dHIoJ3RhYmluZGV4JywgMCkuZm9jdXMoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wcmV2ID0gU2xpY2sucHJvdG90eXBlLnNsaWNrUHJldiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLmNoYW5nZVNsaWRlKHtcbiAgICAgICAgICAgIGRhdGE6IHtcbiAgICAgICAgICAgICAgICBtZXNzYWdlOiAncHJldmlvdXMnXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5wcmV2ZW50RGVmYXVsdCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucHJvZ3Jlc3NpdmVMYXp5TG9hZCA9IGZ1bmN0aW9uKCB0cnlDb3VudCApIHtcblxuICAgICAgICB0cnlDb3VudCA9IHRyeUNvdW50IHx8IDE7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgJGltZ3NUb0xvYWQgPSAkKCAnaW1nW2RhdGEtbGF6eV0nLCBfLiRzbGlkZXIgKSxcbiAgICAgICAgICAgIGltYWdlLFxuICAgICAgICAgICAgaW1hZ2VTb3VyY2UsXG4gICAgICAgICAgICBpbWFnZVNyY1NldCxcbiAgICAgICAgICAgIGltYWdlU2l6ZXMsXG4gICAgICAgICAgICBpbWFnZVRvTG9hZDtcblxuICAgICAgICBpZiAoICRpbWdzVG9Mb2FkLmxlbmd0aCApIHtcblxuICAgICAgICAgICAgaW1hZ2UgPSAkaW1nc1RvTG9hZC5maXJzdCgpO1xuICAgICAgICAgICAgaW1hZ2VTb3VyY2UgPSBpbWFnZS5hdHRyKCdkYXRhLWxhenknKTtcbiAgICAgICAgICAgIGltYWdlU3JjU2V0ID0gaW1hZ2UuYXR0cignZGF0YS1zcmNzZXQnKTtcbiAgICAgICAgICAgIGltYWdlU2l6ZXMgID0gaW1hZ2UuYXR0cignZGF0YS1zaXplcycpIHx8IF8uJHNsaWRlci5hdHRyKCdkYXRhLXNpemVzJyk7XG4gICAgICAgICAgICBpbWFnZVRvTG9hZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2ltZycpO1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICAgICAgICAgIGlmIChpbWFnZVNyY1NldCkge1xuICAgICAgICAgICAgICAgICAgICBpbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NyY3NldCcsIGltYWdlU3JjU2V0ICk7XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKGltYWdlU2l6ZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ3NpemVzJywgaW1hZ2VTaXplcyApO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgLmF0dHIoICdzcmMnLCBpbWFnZVNvdXJjZSApXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdkYXRhLWxhenkgZGF0YS1zcmNzZXQgZGF0YS1zaXplcycpXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgICAgICAgICAgICAgaWYgKCBfLm9wdGlvbnMuYWRhcHRpdmVIZWlnaHQgPT09IHRydWUgKSB7XG4gICAgICAgICAgICAgICAgICAgIF8uc2V0UG9zaXRpb24oKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRlZCcsIFsgXywgaW1hZ2UsIGltYWdlU291cmNlIF0pO1xuICAgICAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCgpO1xuXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5vbmVycm9yID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgICAgICAgICBpZiAoIHRyeUNvdW50IDwgMyApIHtcblxuICAgICAgICAgICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAgICAgICAgICogdHJ5IHRvIGxvYWQgdGhlIGltYWdlIDMgdGltZXMsXG4gICAgICAgICAgICAgICAgICAgICAqIGxlYXZlIGEgc2xpZ2h0IGRlbGF5IHNvIHdlIGRvbid0IGdldFxuICAgICAgICAgICAgICAgICAgICAgKiBzZXJ2ZXJzIGJsb2NraW5nIHRoZSByZXF1ZXN0LlxuICAgICAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICAgICAgc2V0VGltZW91dCggZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnByb2dyZXNzaXZlTGF6eUxvYWQoIHRyeUNvdW50ICsgMSApO1xuICAgICAgICAgICAgICAgICAgICB9LCA1MDAgKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICAgICAgaW1hZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCAnZGF0YS1sYXp5JyApXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoICdzbGljay1sb2FkaW5nJyApXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoICdzbGljay1sYXp5bG9hZC1lcnJvcicgKTtcblxuICAgICAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignbGF6eUxvYWRFcnJvcicsIFsgXywgaW1hZ2UsIGltYWdlU291cmNlIF0pO1xuXG4gICAgICAgICAgICAgICAgICAgIF8ucHJvZ3Jlc3NpdmVMYXp5TG9hZCgpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBpbWFnZVRvTG9hZC5zcmMgPSBpbWFnZVNvdXJjZTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYWxsSW1hZ2VzTG9hZGVkJywgWyBfIF0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVmcmVzaCA9IGZ1bmN0aW9uKCBpbml0aWFsaXppbmcgKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLCBjdXJyZW50U2xpZGUsIGxhc3RWaXNpYmxlSW5kZXg7XG5cbiAgICAgICAgbGFzdFZpc2libGVJbmRleCA9IF8uc2xpZGVDb3VudCAtIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG5cbiAgICAgICAgLy8gaW4gbm9uLWluZmluaXRlIHNsaWRlcnMsIHdlIGRvbid0IHdhbnQgdG8gZ28gcGFzdCB0aGVcbiAgICAgICAgLy8gbGFzdCB2aXNpYmxlIGluZGV4LlxuICAgICAgICBpZiggIV8ub3B0aW9ucy5pbmZpbml0ZSAmJiAoIF8uY3VycmVudFNsaWRlID4gbGFzdFZpc2libGVJbmRleCApKSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IGxhc3RWaXNpYmxlSW5kZXg7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBpZiBsZXNzIHNsaWRlcyB0aGFuIHRvIHNob3csIGdvIHRvIHN0YXJ0LlxuICAgICAgICBpZiAoIF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuICAgICAgICAgICAgXy5jdXJyZW50U2xpZGUgPSAwO1xuXG4gICAgICAgIH1cblxuICAgICAgICBjdXJyZW50U2xpZGUgPSBfLmN1cnJlbnRTbGlkZTtcblxuICAgICAgICBfLmRlc3Ryb3kodHJ1ZSk7XG5cbiAgICAgICAgJC5leHRlbmQoXywgXy5pbml0aWFscywgeyBjdXJyZW50U2xpZGU6IGN1cnJlbnRTbGlkZSB9KTtcblxuICAgICAgICBfLmluaXQoKTtcblxuICAgICAgICBpZiggIWluaXRpYWxpemluZyApIHtcblxuICAgICAgICAgICAgXy5jaGFuZ2VTbGlkZSh7XG4gICAgICAgICAgICAgICAgZGF0YToge1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlOiAnaW5kZXgnLFxuICAgICAgICAgICAgICAgICAgICBpbmRleDogY3VycmVudFNsaWRlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSwgZmFsc2UpO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVnaXN0ZXJCcmVha3BvaW50cyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcywgYnJlYWtwb2ludCwgY3VycmVudEJyZWFrcG9pbnQsIGwsXG4gICAgICAgICAgICByZXNwb25zaXZlU2V0dGluZ3MgPSBfLm9wdGlvbnMucmVzcG9uc2l2ZSB8fCBudWxsO1xuXG4gICAgICAgIGlmICggJC50eXBlKHJlc3BvbnNpdmVTZXR0aW5ncykgPT09ICdhcnJheScgJiYgcmVzcG9uc2l2ZVNldHRpbmdzLmxlbmd0aCApIHtcblxuICAgICAgICAgICAgXy5yZXNwb25kVG8gPSBfLm9wdGlvbnMucmVzcG9uZFRvIHx8ICd3aW5kb3cnO1xuXG4gICAgICAgICAgICBmb3IgKCBicmVha3BvaW50IGluIHJlc3BvbnNpdmVTZXR0aW5ncyApIHtcblxuICAgICAgICAgICAgICAgIGwgPSBfLmJyZWFrcG9pbnRzLmxlbmd0aC0xO1xuXG4gICAgICAgICAgICAgICAgaWYgKHJlc3BvbnNpdmVTZXR0aW5ncy5oYXNPd25Qcm9wZXJ0eShicmVha3BvaW50KSkge1xuICAgICAgICAgICAgICAgICAgICBjdXJyZW50QnJlYWtwb2ludCA9IHJlc3BvbnNpdmVTZXR0aW5nc1ticmVha3BvaW50XS5icmVha3BvaW50O1xuXG4gICAgICAgICAgICAgICAgICAgIC8vIGxvb3AgdGhyb3VnaCB0aGUgYnJlYWtwb2ludHMgYW5kIGN1dCBvdXQgYW55IGV4aXN0aW5nXG4gICAgICAgICAgICAgICAgICAgIC8vIG9uZXMgd2l0aCB0aGUgc2FtZSBicmVha3BvaW50IG51bWJlciwgd2UgZG9uJ3Qgd2FudCBkdXBlcy5cbiAgICAgICAgICAgICAgICAgICAgd2hpbGUoIGwgPj0gMCApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKCBfLmJyZWFrcG9pbnRzW2xdICYmIF8uYnJlYWtwb2ludHNbbF0gPT09IGN1cnJlbnRCcmVha3BvaW50ICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uYnJlYWtwb2ludHMuc3BsaWNlKGwsMSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBsLS07XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRzLnB1c2goY3VycmVudEJyZWFrcG9pbnQpO1xuICAgICAgICAgICAgICAgICAgICBfLmJyZWFrcG9pbnRTZXR0aW5nc1tjdXJyZW50QnJlYWtwb2ludF0gPSByZXNwb25zaXZlU2V0dGluZ3NbYnJlYWtwb2ludF0uc2V0dGluZ3M7XG5cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgXy5icmVha3BvaW50cy5zb3J0KGZ1bmN0aW9uKGEsIGIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gKCBfLm9wdGlvbnMubW9iaWxlRmlyc3QgKSA/IGEtYiA6IGItYTtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH1cblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVpbml0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIF8uJHNsaWRlcyA9XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrXG4gICAgICAgICAgICAgICAgLmNoaWxkcmVuKF8ub3B0aW9ucy5zbGlkZSlcbiAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLXNsaWRlJyk7XG5cbiAgICAgICAgXy5zbGlkZUNvdW50ID0gXy4kc2xpZGVzLmxlbmd0aDtcblxuICAgICAgICBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50ICYmIF8uY3VycmVudFNsaWRlICE9PSAwKSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IF8uY3VycmVudFNsaWRlIC0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA8PSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICBfLnJlZ2lzdGVyQnJlYWtwb2ludHMoKTtcblxuICAgICAgICBfLnNldFByb3BzKCk7XG4gICAgICAgIF8uc2V0dXBJbmZpbml0ZSgpO1xuICAgICAgICBfLmJ1aWxkQXJyb3dzKCk7XG4gICAgICAgIF8udXBkYXRlQXJyb3dzKCk7XG4gICAgICAgIF8uaW5pdEFycm93RXZlbnRzKCk7XG4gICAgICAgIF8uYnVpbGREb3RzKCk7XG4gICAgICAgIF8udXBkYXRlRG90cygpO1xuICAgICAgICBfLmluaXREb3RFdmVudHMoKTtcbiAgICAgICAgXy5jbGVhblVwU2xpZGVFdmVudHMoKTtcbiAgICAgICAgXy5pbml0U2xpZGVFdmVudHMoKTtcblxuICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZShmYWxzZSwgdHJ1ZSk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mb2N1c09uU2VsZWN0ID09PSB0cnVlKSB7XG4gICAgICAgICAgICAkKF8uJHNsaWRlVHJhY2spLmNoaWxkcmVuKCkub24oJ2NsaWNrLnNsaWNrJywgXy5zZWxlY3RIYW5kbGVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uc2V0U2xpZGVDbGFzc2VzKHR5cGVvZiBfLmN1cnJlbnRTbGlkZSA9PT0gJ251bWJlcicgPyBfLmN1cnJlbnRTbGlkZSA6IDApO1xuXG4gICAgICAgIF8uc2V0UG9zaXRpb24oKTtcbiAgICAgICAgXy5mb2N1c0hhbmRsZXIoKTtcblxuICAgICAgICBfLnBhdXNlZCA9ICFfLm9wdGlvbnMuYXV0b3BsYXk7XG4gICAgICAgIF8uYXV0b1BsYXkoKTtcblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcigncmVJbml0JywgW19dKTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUucmVzaXplID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmICgkKHdpbmRvdykud2lkdGgoKSAhPT0gXy53aW5kb3dXaWR0aCkge1xuICAgICAgICAgICAgY2xlYXJUaW1lb3V0KF8ud2luZG93RGVsYXkpO1xuICAgICAgICAgICAgXy53aW5kb3dEZWxheSA9IHdpbmRvdy5zZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIF8ud2luZG93V2lkdGggPSAkKHdpbmRvdykud2lkdGgoKTtcbiAgICAgICAgICAgICAgICBfLmNoZWNrUmVzcG9uc2l2ZSgpO1xuICAgICAgICAgICAgICAgIGlmKCAhXy51bnNsaWNrZWQgKSB7IF8uc2V0UG9zaXRpb24oKTsgfVxuICAgICAgICAgICAgfSwgNTApO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5yZW1vdmVTbGlkZSA9IFNsaWNrLnByb3RvdHlwZS5zbGlja1JlbW92ZSA9IGZ1bmN0aW9uKGluZGV4LCByZW1vdmVCZWZvcmUsIHJlbW92ZUFsbCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAodHlwZW9mKGluZGV4KSA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgICAgICByZW1vdmVCZWZvcmUgPSBpbmRleDtcbiAgICAgICAgICAgIGluZGV4ID0gcmVtb3ZlQmVmb3JlID09PSB0cnVlID8gMCA6IF8uc2xpZGVDb3VudCAtIDE7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpbmRleCA9IHJlbW92ZUJlZm9yZSA9PT0gdHJ1ZSA/IC0taW5kZXggOiBpbmRleDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPCAxIHx8IGluZGV4IDwgMCB8fCBpbmRleCA+IF8uc2xpZGVDb3VudCAtIDEpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgaWYgKHJlbW92ZUFsbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbigpLnJlbW92ZSgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jaGlsZHJlbih0aGlzLm9wdGlvbnMuc2xpZGUpLmVxKGluZGV4KS5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlcyA9IF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKTtcblxuICAgICAgICBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKHRoaXMub3B0aW9ucy5zbGlkZSkuZGV0YWNoKCk7XG5cbiAgICAgICAgXy4kc2xpZGVUcmFjay5hcHBlbmQoXy4kc2xpZGVzKTtcblxuICAgICAgICBfLiRzbGlkZXNDYWNoZSA9IF8uJHNsaWRlcztcblxuICAgICAgICBfLnJlaW5pdCgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRDU1MgPSBmdW5jdGlvbihwb3NpdGlvbikge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIHBvc2l0aW9uUHJvcHMgPSB7fSxcbiAgICAgICAgICAgIHgsIHk7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgIHBvc2l0aW9uID0gLXBvc2l0aW9uO1xuICAgICAgICB9XG4gICAgICAgIHggPSBfLnBvc2l0aW9uUHJvcCA9PSAnbGVmdCcgPyBNYXRoLmNlaWwocG9zaXRpb24pICsgJ3B4JyA6ICcwcHgnO1xuICAgICAgICB5ID0gXy5wb3NpdGlvblByb3AgPT0gJ3RvcCcgPyBNYXRoLmNlaWwocG9zaXRpb24pICsgJ3B4JyA6ICcwcHgnO1xuXG4gICAgICAgIHBvc2l0aW9uUHJvcHNbXy5wb3NpdGlvblByb3BdID0gcG9zaXRpb247XG5cbiAgICAgICAgaWYgKF8udHJhbnNmb3Jtc0VuYWJsZWQgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLmNzcyhwb3NpdGlvblByb3BzKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHBvc2l0aW9uUHJvcHMgPSB7fTtcbiAgICAgICAgICAgIGlmIChfLmNzc1RyYW5zaXRpb25zID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHBvc2l0aW9uUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlKCcgKyB4ICsgJywgJyArIHkgKyAnKSc7XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5jc3MocG9zaXRpb25Qcm9wcyk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHBvc2l0aW9uUHJvcHNbXy5hbmltVHlwZV0gPSAndHJhbnNsYXRlM2QoJyArIHggKyAnLCAnICsgeSArICcsIDBweCknO1xuICAgICAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY3NzKHBvc2l0aW9uUHJvcHMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldERpbWVuc2lvbnMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy52ZXJ0aWNhbCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGxpc3QuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogKCcwcHggJyArIF8ub3B0aW9ucy5jZW50ZXJQYWRkaW5nKVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy4kbGlzdC5oZWlnaHQoXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJIZWlnaHQodHJ1ZSkgKiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KTtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uJGxpc3QuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogKF8ub3B0aW9ucy5jZW50ZXJQYWRkaW5nICsgJyAwcHgnKVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgXy5saXN0V2lkdGggPSBfLiRsaXN0LndpZHRoKCk7XG4gICAgICAgIF8ubGlzdEhlaWdodCA9IF8uJGxpc3QuaGVpZ2h0KCk7XG5cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSAmJiBfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uc2xpZGVXaWR0aCA9IE1hdGguY2VpbChfLmxpc3RXaWR0aCAvIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpO1xuICAgICAgICAgICAgXy4kc2xpZGVUcmFjay53aWR0aChNYXRoLmNlaWwoKF8uc2xpZGVXaWR0aCAqIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLmxlbmd0aCkpKTtcblxuICAgICAgICB9IGVsc2UgaWYgKF8ub3B0aW9ucy52YXJpYWJsZVdpZHRoID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLiRzbGlkZVRyYWNrLndpZHRoKDUwMDAgKiBfLnNsaWRlQ291bnQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5zbGlkZVdpZHRoID0gTWF0aC5jZWlsKF8ubGlzdFdpZHRoKTtcbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suaGVpZ2h0KE1hdGguY2VpbCgoXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJIZWlnaHQodHJ1ZSkgKiBfLiRzbGlkZVRyYWNrLmNoaWxkcmVuKCcuc2xpY2stc2xpZGUnKS5sZW5ndGgpKSk7XG4gICAgICAgIH1cblxuICAgICAgICB2YXIgb2Zmc2V0ID0gXy4kc2xpZGVzLmZpcnN0KCkub3V0ZXJXaWR0aCh0cnVlKSAtIF8uJHNsaWRlcy5maXJzdCgpLndpZHRoKCk7XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmFyaWFibGVXaWR0aCA9PT0gZmFsc2UpIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4oJy5zbGljay1zbGlkZScpLndpZHRoKF8uc2xpZGVXaWR0aCAtIG9mZnNldCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldEZhZGUgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICB0YXJnZXRMZWZ0O1xuXG4gICAgICAgIF8uJHNsaWRlcy5lYWNoKGZ1bmN0aW9uKGluZGV4LCBlbGVtZW50KSB7XG4gICAgICAgICAgICB0YXJnZXRMZWZ0ID0gKF8uc2xpZGVXaWR0aCAqIGluZGV4KSAqIC0xO1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5ydGwgPT09IHRydWUpIHtcbiAgICAgICAgICAgICAgICAkKGVsZW1lbnQpLmNzcyh7XG4gICAgICAgICAgICAgICAgICAgIHBvc2l0aW9uOiAncmVsYXRpdmUnLFxuICAgICAgICAgICAgICAgICAgICByaWdodDogdGFyZ2V0TGVmdCxcbiAgICAgICAgICAgICAgICAgICAgdG9wOiAwLFxuICAgICAgICAgICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAyLFxuICAgICAgICAgICAgICAgICAgICBvcGFjaXR5OiAwXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICQoZWxlbWVudCkuY3NzKHtcbiAgICAgICAgICAgICAgICAgICAgcG9zaXRpb246ICdyZWxhdGl2ZScsXG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IHRhcmdldExlZnQsXG4gICAgICAgICAgICAgICAgICAgIHRvcDogMCxcbiAgICAgICAgICAgICAgICAgICAgekluZGV4OiBfLm9wdGlvbnMuekluZGV4IC0gMixcbiAgICAgICAgICAgICAgICAgICAgb3BhY2l0eTogMFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICBfLiRzbGlkZXMuZXEoXy5jdXJyZW50U2xpZGUpLmNzcyh7XG4gICAgICAgICAgICB6SW5kZXg6IF8ub3B0aW9ucy56SW5kZXggLSAxLFxuICAgICAgICAgICAgb3BhY2l0eTogMVxuICAgICAgICB9KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc2V0SGVpZ2h0ID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuc2xpZGVzVG9TaG93ID09PSAxICYmIF8ub3B0aW9ucy5hZGFwdGl2ZUhlaWdodCA9PT0gdHJ1ZSAmJiBfLm9wdGlvbnMudmVydGljYWwgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICB2YXIgdGFyZ2V0SGVpZ2h0ID0gXy4kc2xpZGVzLmVxKF8uY3VycmVudFNsaWRlKS5vdXRlckhlaWdodCh0cnVlKTtcbiAgICAgICAgICAgIF8uJGxpc3QuY3NzKCdoZWlnaHQnLCB0YXJnZXRIZWlnaHQpO1xuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldE9wdGlvbiA9XG4gICAgU2xpY2sucHJvdG90eXBlLnNsaWNrU2V0T3B0aW9uID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgLyoqXG4gICAgICAgICAqIGFjY2VwdHMgYXJndW1lbnRzIGluIGZvcm1hdCBvZjpcbiAgICAgICAgICpcbiAgICAgICAgICogIC0gZm9yIGNoYW5naW5nIGEgc2luZ2xlIG9wdGlvbidzIHZhbHVlOlxuICAgICAgICAgKiAgICAgLnNsaWNrKFwic2V0T3B0aW9uXCIsIG9wdGlvbiwgdmFsdWUsIHJlZnJlc2ggKVxuICAgICAgICAgKlxuICAgICAgICAgKiAgLSBmb3IgY2hhbmdpbmcgYSBzZXQgb2YgcmVzcG9uc2l2ZSBvcHRpb25zOlxuICAgICAgICAgKiAgICAgLnNsaWNrKFwic2V0T3B0aW9uXCIsICdyZXNwb25zaXZlJywgW3t9LCAuLi5dLCByZWZyZXNoIClcbiAgICAgICAgICpcbiAgICAgICAgICogIC0gZm9yIHVwZGF0aW5nIG11bHRpcGxlIHZhbHVlcyBhdCBvbmNlIChub3QgcmVzcG9uc2l2ZSlcbiAgICAgICAgICogICAgIC5zbGljayhcInNldE9wdGlvblwiLCB7ICdvcHRpb24nOiB2YWx1ZSwgLi4uIH0sIHJlZnJlc2ggKVxuICAgICAgICAgKi9cblxuICAgICAgICB2YXIgXyA9IHRoaXMsIGwsIGl0ZW0sIG9wdGlvbiwgdmFsdWUsIHJlZnJlc2ggPSBmYWxzZSwgdHlwZTtcblxuICAgICAgICBpZiggJC50eXBlKCBhcmd1bWVudHNbMF0gKSA9PT0gJ29iamVjdCcgKSB7XG5cbiAgICAgICAgICAgIG9wdGlvbiA9ICBhcmd1bWVudHNbMF07XG4gICAgICAgICAgICByZWZyZXNoID0gYXJndW1lbnRzWzFdO1xuICAgICAgICAgICAgdHlwZSA9ICdtdWx0aXBsZSc7XG5cbiAgICAgICAgfSBlbHNlIGlmICggJC50eXBlKCBhcmd1bWVudHNbMF0gKSA9PT0gJ3N0cmluZycgKSB7XG5cbiAgICAgICAgICAgIG9wdGlvbiA9ICBhcmd1bWVudHNbMF07XG4gICAgICAgICAgICB2YWx1ZSA9IGFyZ3VtZW50c1sxXTtcbiAgICAgICAgICAgIHJlZnJlc2ggPSBhcmd1bWVudHNbMl07XG5cbiAgICAgICAgICAgIGlmICggYXJndW1lbnRzWzBdID09PSAncmVzcG9uc2l2ZScgJiYgJC50eXBlKCBhcmd1bWVudHNbMV0gKSA9PT0gJ2FycmF5JyApIHtcblxuICAgICAgICAgICAgICAgIHR5cGUgPSAncmVzcG9uc2l2ZSc7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIHR5cGVvZiBhcmd1bWVudHNbMV0gIT09ICd1bmRlZmluZWQnICkge1xuXG4gICAgICAgICAgICAgICAgdHlwZSA9ICdzaW5nbGUnO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggdHlwZSA9PT0gJ3NpbmdsZScgKSB7XG5cbiAgICAgICAgICAgIF8ub3B0aW9uc1tvcHRpb25dID0gdmFsdWU7XG5cblxuICAgICAgICB9IGVsc2UgaWYgKCB0eXBlID09PSAnbXVsdGlwbGUnICkge1xuXG4gICAgICAgICAgICAkLmVhY2goIG9wdGlvbiAsIGZ1bmN0aW9uKCBvcHQsIHZhbCApIHtcblxuICAgICAgICAgICAgICAgIF8ub3B0aW9uc1tvcHRdID0gdmFsO1xuXG4gICAgICAgICAgICB9KTtcblxuXG4gICAgICAgIH0gZWxzZSBpZiAoIHR5cGUgPT09ICdyZXNwb25zaXZlJyApIHtcblxuICAgICAgICAgICAgZm9yICggaXRlbSBpbiB2YWx1ZSApIHtcblxuICAgICAgICAgICAgICAgIGlmKCAkLnR5cGUoIF8ub3B0aW9ucy5yZXNwb25zaXZlICkgIT09ICdhcnJheScgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUgPSBbIHZhbHVlW2l0ZW1dIF07XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGwgPSBfLm9wdGlvbnMucmVzcG9uc2l2ZS5sZW5ndGgtMTtcblxuICAgICAgICAgICAgICAgICAgICAvLyBsb29wIHRocm91Z2ggdGhlIHJlc3BvbnNpdmUgb2JqZWN0IGFuZCBzcGxpY2Ugb3V0IGR1cGxpY2F0ZXMuXG4gICAgICAgICAgICAgICAgICAgIHdoaWxlKCBsID49IDAgKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMucmVzcG9uc2l2ZVtsXS5icmVha3BvaW50ID09PSB2YWx1ZVtpdGVtXS5icmVha3BvaW50ICkge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnJlc3BvbnNpdmUuc3BsaWNlKGwsMSk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICAgICAgbC0tO1xuXG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMucmVzcG9uc2l2ZS5wdXNoKCB2YWx1ZVtpdGVtXSApO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggcmVmcmVzaCApIHtcblxuICAgICAgICAgICAgXy51bmxvYWQoKTtcbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRQb3NpdGlvbiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBfLnNldERpbWVuc2lvbnMoKTtcblxuICAgICAgICBfLnNldEhlaWdodCgpO1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uc2V0Q1NTKF8uZ2V0TGVmdChfLmN1cnJlbnRTbGlkZSkpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5zZXRGYWRlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignc2V0UG9zaXRpb24nLCBbX10pO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXRQcm9wcyA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcyxcbiAgICAgICAgICAgIGJvZHlTdHlsZSA9IGRvY3VtZW50LmJvZHkuc3R5bGU7XG5cbiAgICAgICAgXy5wb3NpdGlvblByb3AgPSBfLm9wdGlvbnMudmVydGljYWwgPT09IHRydWUgPyAndG9wJyA6ICdsZWZ0JztcblxuICAgICAgICBpZiAoXy5wb3NpdGlvblByb3AgPT09ICd0b3AnKSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIuYWRkQ2xhc3MoJ3NsaWNrLXZlcnRpY2FsJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBfLiRzbGlkZXIucmVtb3ZlQ2xhc3MoJ3NsaWNrLXZlcnRpY2FsJyk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYm9keVN0eWxlLldlYmtpdFRyYW5zaXRpb24gIT09IHVuZGVmaW5lZCB8fFxuICAgICAgICAgICAgYm9keVN0eWxlLk1velRyYW5zaXRpb24gIT09IHVuZGVmaW5lZCB8fFxuICAgICAgICAgICAgYm9keVN0eWxlLm1zVHJhbnNpdGlvbiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBpZiAoXy5vcHRpb25zLnVzZUNTUyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgIF8uY3NzVHJhbnNpdGlvbnMgPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuZmFkZSApIHtcbiAgICAgICAgICAgIGlmICggdHlwZW9mIF8ub3B0aW9ucy56SW5kZXggPT09ICdudW1iZXInICkge1xuICAgICAgICAgICAgICAgIGlmKCBfLm9wdGlvbnMuekluZGV4IDwgMyApIHtcbiAgICAgICAgICAgICAgICAgICAgXy5vcHRpb25zLnpJbmRleCA9IDM7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBfLm9wdGlvbnMuekluZGV4ID0gXy5kZWZhdWx0cy56SW5kZXg7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYm9keVN0eWxlLk9UcmFuc2Zvcm0gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgXy5hbmltVHlwZSA9ICdPVHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctby10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICdPVHJhbnNpdGlvbic7XG4gICAgICAgICAgICBpZiAoYm9keVN0eWxlLnBlcnNwZWN0aXZlUHJvcGVydHkgPT09IHVuZGVmaW5lZCAmJiBib2R5U3R5bGUud2Via2l0UGVyc3BlY3RpdmUgPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUuTW96VHJhbnNmb3JtICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAnTW96VHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctbW96LXRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zaXRpb25UeXBlID0gJ01velRyYW5zaXRpb24nO1xuICAgICAgICAgICAgaWYgKGJvZHlTdHlsZS5wZXJzcGVjdGl2ZVByb3BlcnR5ID09PSB1bmRlZmluZWQgJiYgYm9keVN0eWxlLk1velBlcnNwZWN0aXZlID09PSB1bmRlZmluZWQpIF8uYW5pbVR5cGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYm9keVN0eWxlLndlYmtpdFRyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ3dlYmtpdFRyYW5zZm9ybSc7XG4gICAgICAgICAgICBfLnRyYW5zZm9ybVR5cGUgPSAnLXdlYmtpdC10cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICd3ZWJraXRUcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUucGVyc3BlY3RpdmVQcm9wZXJ0eSA9PT0gdW5kZWZpbmVkICYmIGJvZHlTdHlsZS53ZWJraXRQZXJzcGVjdGl2ZSA9PT0gdW5kZWZpbmVkKSBfLmFuaW1UeXBlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJvZHlTdHlsZS5tc1RyYW5zZm9ybSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICBfLmFuaW1UeXBlID0gJ21zVHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICctbXMtdHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNpdGlvblR5cGUgPSAnbXNUcmFuc2l0aW9uJztcbiAgICAgICAgICAgIGlmIChib2R5U3R5bGUubXNUcmFuc2Zvcm0gPT09IHVuZGVmaW5lZCkgXy5hbmltVHlwZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChib2R5U3R5bGUudHJhbnNmb3JtICE9PSB1bmRlZmluZWQgJiYgXy5hbmltVHlwZSAhPT0gZmFsc2UpIHtcbiAgICAgICAgICAgIF8uYW5pbVR5cGUgPSAndHJhbnNmb3JtJztcbiAgICAgICAgICAgIF8udHJhbnNmb3JtVHlwZSA9ICd0cmFuc2Zvcm0nO1xuICAgICAgICAgICAgXy50cmFuc2l0aW9uVHlwZSA9ICd0cmFuc2l0aW9uJztcbiAgICAgICAgfVxuICAgICAgICBfLnRyYW5zZm9ybXNFbmFibGVkID0gXy5vcHRpb25zLnVzZVRyYW5zZm9ybSAmJiAoXy5hbmltVHlwZSAhPT0gbnVsbCAmJiBfLmFuaW1UeXBlICE9PSBmYWxzZSk7XG4gICAgfTtcblxuXG4gICAgU2xpY2sucHJvdG90eXBlLnNldFNsaWRlQ2xhc3NlcyA9IGZ1bmN0aW9uKGluZGV4KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgY2VudGVyT2Zmc2V0LCBhbGxTbGlkZXMsIGluZGV4T2Zmc2V0LCByZW1haW5kZXI7XG5cbiAgICAgICAgYWxsU2xpZGVzID0gXy4kc2xpZGVyXG4gICAgICAgICAgICAuZmluZCgnLnNsaWNrLXNsaWRlJylcbiAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stYWN0aXZlIHNsaWNrLWNlbnRlciBzbGljay1jdXJyZW50JylcbiAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICd0cnVlJyk7XG5cbiAgICAgICAgXy4kc2xpZGVzXG4gICAgICAgICAgICAuZXEoaW5kZXgpXG4gICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWN1cnJlbnQnKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmNlbnRlck1vZGUgPT09IHRydWUpIHtcblxuICAgICAgICAgICAgdmFyIGV2ZW5Db2VmID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAlIDIgPT09IDAgPyAxIDogMDtcblxuICAgICAgICAgICAgY2VudGVyT2Zmc2V0ID0gTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMik7XG5cbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IHRydWUpIHtcblxuICAgICAgICAgICAgICAgIGlmIChpbmRleCA+PSBjZW50ZXJPZmZzZXQgJiYgaW5kZXggPD0gKF8uc2xpZGVDb3VudCAtIDEpIC0gY2VudGVyT2Zmc2V0KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4IC0gY2VudGVyT2Zmc2V0ICsgZXZlbkNvZWYsIGluZGV4ICsgY2VudGVyT2Zmc2V0ICsgMSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBpbmRleE9mZnNldCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyBpbmRleDtcbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXhPZmZzZXQgLSBjZW50ZXJPZmZzZXQgKyAxICsgZXZlbkNvZWYsIGluZGV4T2Zmc2V0ICsgY2VudGVyT2Zmc2V0ICsgMilcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKGluZGV4ID09PSAwKSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuZXEoYWxsU2xpZGVzLmxlbmd0aCAtIDEgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoaW5kZXggPT09IF8uc2xpZGVDb3VudCAtIDEpIHtcblxuICAgICAgICAgICAgICAgICAgICBhbGxTbGlkZXNcbiAgICAgICAgICAgICAgICAgICAgICAgIC5lcShfLm9wdGlvbnMuc2xpZGVzVG9TaG93KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBfLiRzbGlkZXNcbiAgICAgICAgICAgICAgICAuZXEoaW5kZXgpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1jZW50ZXInKTtcblxuICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICBpZiAoaW5kZXggPj0gMCAmJiBpbmRleCA8PSAoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykpIHtcblxuICAgICAgICAgICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXgsIGluZGV4ICsgXy5vcHRpb25zLnNsaWRlc1RvU2hvdylcbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChhbGxTbGlkZXMubGVuZ3RoIDw9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICdmYWxzZScpO1xuXG4gICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgcmVtYWluZGVyID0gXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2hvdztcbiAgICAgICAgICAgICAgICBpbmRleE9mZnNldCA9IF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gdHJ1ZSA/IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgKyBpbmRleCA6IGluZGV4O1xuXG4gICAgICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cgPT0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICYmIChfLnNsaWRlQ291bnQgLSBpbmRleCkgPCBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG5cbiAgICAgICAgICAgICAgICAgICAgYWxsU2xpZGVzXG4gICAgICAgICAgICAgICAgICAgICAgICAuc2xpY2UoaW5kZXhPZmZzZXQgLSAoXy5vcHRpb25zLnNsaWRlc1RvU2hvdyAtIHJlbWFpbmRlciksIGluZGV4T2Zmc2V0ICsgcmVtYWluZGVyKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2FyaWEtaGlkZGVuJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuXG4gICAgICAgICAgICAgICAgICAgIGFsbFNsaWRlc1xuICAgICAgICAgICAgICAgICAgICAgICAgLnNsaWNlKGluZGV4T2Zmc2V0LCBpbmRleE9mZnNldCArIF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYWRkQ2xhc3MoJ3NsaWNrLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmxhenlMb2FkID09PSAnb25kZW1hbmQnIHx8IF8ub3B0aW9ucy5sYXp5TG9hZCA9PT0gJ2FudGljaXBhdGVkJykge1xuICAgICAgICAgICAgXy5sYXp5TG9hZCgpO1xuICAgICAgICB9XG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zZXR1cEluZmluaXRlID0gZnVuY3Rpb24oKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgaSwgc2xpZGVJbmRleCwgaW5maW5pdGVDb3VudDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8ub3B0aW9ucy5jZW50ZXJNb2RlID0gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLmluZmluaXRlID09PSB0cnVlICYmIF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICBzbGlkZUluZGV4ID0gbnVsbDtcblxuICAgICAgICAgICAgaWYgKF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZUNvdW50ID0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdyArIDE7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgaW5maW5pdGVDb3VudCA9IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3c7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgZm9yIChpID0gXy5zbGlkZUNvdW50OyBpID4gKF8uc2xpZGVDb3VudCAtXG4gICAgICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZUNvdW50KTsgaSAtPSAxKSB7XG4gICAgICAgICAgICAgICAgICAgIHNsaWRlSW5kZXggPSBpIC0gMTtcbiAgICAgICAgICAgICAgICAgICAgJChfLiRzbGlkZXNbc2xpZGVJbmRleF0pLmNsb25lKHRydWUpLmF0dHIoJ2lkJywgJycpXG4gICAgICAgICAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1zbGljay1pbmRleCcsIHNsaWRlSW5kZXggLSBfLnNsaWRlQ291bnQpXG4gICAgICAgICAgICAgICAgICAgICAgICAucHJlcGVuZFRvKF8uJHNsaWRlVHJhY2spLmFkZENsYXNzKCdzbGljay1jbG9uZWQnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZm9yIChpID0gMDsgaSA8IGluZmluaXRlQ291bnQgICsgXy5zbGlkZUNvdW50OyBpICs9IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgc2xpZGVJbmRleCA9IGk7XG4gICAgICAgICAgICAgICAgICAgICQoXy4kc2xpZGVzW3NsaWRlSW5kZXhdKS5jbG9uZSh0cnVlKS5hdHRyKCdpZCcsICcnKVxuICAgICAgICAgICAgICAgICAgICAgICAgLmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnLCBzbGlkZUluZGV4ICsgXy5zbGlkZUNvdW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmFwcGVuZFRvKF8uJHNsaWRlVHJhY2spLmFkZENsYXNzKCdzbGljay1jbG9uZWQnKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgXy4kc2xpZGVUcmFjay5maW5kKCcuc2xpY2stY2xvbmVkJykuZmluZCgnW2lkXScpLmVhY2goZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICQodGhpcykuYXR0cignaWQnLCAnJyk7XG4gICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLmludGVycnVwdCA9IGZ1bmN0aW9uKCB0b2dnbGUgKSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzO1xuXG4gICAgICAgIGlmKCAhdG9nZ2xlICkge1xuICAgICAgICAgICAgXy5hdXRvUGxheSgpO1xuICAgICAgICB9XG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSB0b2dnbGU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNlbGVjdEhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICB2YXIgdGFyZ2V0RWxlbWVudCA9XG4gICAgICAgICAgICAkKGV2ZW50LnRhcmdldCkuaXMoJy5zbGljay1zbGlkZScpID9cbiAgICAgICAgICAgICAgICAkKGV2ZW50LnRhcmdldCkgOlxuICAgICAgICAgICAgICAgICQoZXZlbnQudGFyZ2V0KS5wYXJlbnRzKCcuc2xpY2stc2xpZGUnKTtcblxuICAgICAgICB2YXIgaW5kZXggPSBwYXJzZUludCh0YXJnZXRFbGVtZW50LmF0dHIoJ2RhdGEtc2xpY2staW5kZXgnKSk7XG5cbiAgICAgICAgaWYgKCFpbmRleCkgaW5kZXggPSAwO1xuXG4gICAgICAgIGlmIChfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLnNsaWRlSGFuZGxlcihpbmRleCwgZmFsc2UsIHRydWUpO1xuICAgICAgICAgICAgcmV0dXJuO1xuXG4gICAgICAgIH1cblxuICAgICAgICBfLnNsaWRlSGFuZGxlcihpbmRleCk7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnNsaWRlSGFuZGxlciA9IGZ1bmN0aW9uKGluZGV4LCBzeW5jLCBkb250QW5pbWF0ZSkge1xuXG4gICAgICAgIHZhciB0YXJnZXRTbGlkZSwgYW5pbVNsaWRlLCBvbGRTbGlkZSwgc2xpZGVMZWZ0LCB0YXJnZXRMZWZ0ID0gbnVsbCxcbiAgICAgICAgICAgIF8gPSB0aGlzLCBuYXZUYXJnZXQ7XG5cbiAgICAgICAgc3luYyA9IHN5bmMgfHwgZmFsc2U7XG5cbiAgICAgICAgaWYgKF8uYW5pbWF0aW5nID09PSB0cnVlICYmIF8ub3B0aW9ucy53YWl0Rm9yQW5pbWF0ZSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlICYmIF8uY3VycmVudFNsaWRlID09PSBpbmRleCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN5bmMgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICBfLmFzTmF2Rm9yKGluZGV4KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRhcmdldFNsaWRlID0gaW5kZXg7XG4gICAgICAgIHRhcmdldExlZnQgPSBfLmdldExlZnQodGFyZ2V0U2xpZGUpO1xuICAgICAgICBzbGlkZUxlZnQgPSBfLmdldExlZnQoXy5jdXJyZW50U2xpZGUpO1xuXG4gICAgICAgIF8uY3VycmVudExlZnQgPSBfLnN3aXBlTGVmdCA9PT0gbnVsbCA/IHNsaWRlTGVmdCA6IF8uc3dpcGVMZWZ0O1xuXG4gICAgICAgIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSBmYWxzZSAmJiAoaW5kZXggPCAwIHx8IGluZGV4ID4gXy5nZXREb3RDb3VudCgpICogXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSkge1xuICAgICAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgIHRhcmdldFNsaWRlID0gXy5jdXJyZW50U2xpZGU7XG4gICAgICAgICAgICAgICAgaWYgKGRvbnRBbmltYXRlICE9PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5hbmltYXRlU2xpZGUoc2xpZGVMZWZ0LCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUodGFyZ2V0U2xpZGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuaW5maW5pdGUgPT09IGZhbHNlICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSB0cnVlICYmIChpbmRleCA8IDAgfHwgaW5kZXggPiAoXy5zbGlkZUNvdW50IC0gXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKSkpIHtcbiAgICAgICAgICAgIGlmIChfLm9wdGlvbnMuZmFkZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgICAgICB0YXJnZXRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuICAgICAgICAgICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSAmJiBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93KSB7XG4gICAgICAgICAgICAgICAgICAgIF8uYW5pbWF0ZVNsaWRlKHNsaWRlTGVmdCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZSh0YXJnZXRTbGlkZSk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIF8ucG9zdFNsaWRlKHRhcmdldFNsaWRlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIF8ub3B0aW9ucy5hdXRvcGxheSApIHtcbiAgICAgICAgICAgIGNsZWFySW50ZXJ2YWwoXy5hdXRvUGxheVRpbWVyKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0YXJnZXRTbGlkZSA8IDApIHtcbiAgICAgICAgICAgIGlmIChfLnNsaWRlQ291bnQgJSBfLm9wdGlvbnMuc2xpZGVzVG9TY3JvbGwgIT09IDApIHtcbiAgICAgICAgICAgICAgICBhbmltU2xpZGUgPSBfLnNsaWRlQ291bnQgLSAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gXy5zbGlkZUNvdW50ICsgdGFyZ2V0U2xpZGU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodGFyZ2V0U2xpZGUgPj0gXy5zbGlkZUNvdW50KSB7XG4gICAgICAgICAgICBpZiAoXy5zbGlkZUNvdW50ICUgXy5vcHRpb25zLnNsaWRlc1RvU2Nyb2xsICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gMDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYW5pbVNsaWRlID0gdGFyZ2V0U2xpZGUgLSBfLnNsaWRlQ291bnQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBhbmltU2xpZGUgPSB0YXJnZXRTbGlkZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uYW5pbWF0aW5nID0gdHJ1ZTtcblxuICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignYmVmb3JlQ2hhbmdlJywgW18sIF8uY3VycmVudFNsaWRlLCBhbmltU2xpZGVdKTtcblxuICAgICAgICBvbGRTbGlkZSA9IF8uY3VycmVudFNsaWRlO1xuICAgICAgICBfLmN1cnJlbnRTbGlkZSA9IGFuaW1TbGlkZTtcblxuICAgICAgICBfLnNldFNsaWRlQ2xhc3NlcyhfLmN1cnJlbnRTbGlkZSk7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXNOYXZGb3IgKSB7XG5cbiAgICAgICAgICAgIG5hdlRhcmdldCA9IF8uZ2V0TmF2VGFyZ2V0KCk7XG4gICAgICAgICAgICBuYXZUYXJnZXQgPSBuYXZUYXJnZXQuc2xpY2soJ2dldFNsaWNrJyk7XG5cbiAgICAgICAgICAgIGlmICggbmF2VGFyZ2V0LnNsaWRlQ291bnQgPD0gbmF2VGFyZ2V0Lm9wdGlvbnMuc2xpZGVzVG9TaG93ICkge1xuICAgICAgICAgICAgICAgIG5hdlRhcmdldC5zZXRTbGlkZUNsYXNzZXMoXy5jdXJyZW50U2xpZGUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cblxuICAgICAgICBfLnVwZGF0ZURvdHMoKTtcbiAgICAgICAgXy51cGRhdGVBcnJvd3MoKTtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLmZhZGUgPT09IHRydWUpIHtcbiAgICAgICAgICAgIGlmIChkb250QW5pbWF0ZSAhPT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICAgICAgXy5mYWRlU2xpZGVPdXQob2xkU2xpZGUpO1xuXG4gICAgICAgICAgICAgICAgXy5mYWRlU2xpZGUoYW5pbVNsaWRlLCBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBfLnBvc3RTbGlkZShhbmltU2xpZGUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgXy5hbmltYXRlSGVpZ2h0KCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZG9udEFuaW1hdGUgIT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy5hbmltYXRlU2xpZGUodGFyZ2V0TGVmdCwgZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgXy5wb3N0U2xpZGUoYW5pbVNsaWRlKTtcbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zdGFydExvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5hcnJvd3MgPT09IHRydWUgJiYgXy5zbGlkZUNvdW50ID4gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cuaGlkZSgpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LmhpZGUoKTtcblxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5kb3RzID09PSB0cnVlICYmIF8uc2xpZGVDb3VudCA+IF8ub3B0aW9ucy5zbGlkZXNUb1Nob3cpIHtcblxuICAgICAgICAgICAgXy4kZG90cy5oaWRlKCk7XG5cbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlci5hZGRDbGFzcygnc2xpY2stbG9hZGluZycpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZURpcmVjdGlvbiA9IGZ1bmN0aW9uKCkge1xuXG4gICAgICAgIHZhciB4RGlzdCwgeURpc3QsIHIsIHN3aXBlQW5nbGUsIF8gPSB0aGlzO1xuXG4gICAgICAgIHhEaXN0ID0gXy50b3VjaE9iamVjdC5zdGFydFggLSBfLnRvdWNoT2JqZWN0LmN1clg7XG4gICAgICAgIHlEaXN0ID0gXy50b3VjaE9iamVjdC5zdGFydFkgLSBfLnRvdWNoT2JqZWN0LmN1clk7XG4gICAgICAgIHIgPSBNYXRoLmF0YW4yKHlEaXN0LCB4RGlzdCk7XG5cbiAgICAgICAgc3dpcGVBbmdsZSA9IE1hdGgucm91bmQociAqIDE4MCAvIE1hdGguUEkpO1xuICAgICAgICBpZiAoc3dpcGVBbmdsZSA8IDApIHtcbiAgICAgICAgICAgIHN3aXBlQW5nbGUgPSAzNjAgLSBNYXRoLmFicyhzd2lwZUFuZ2xlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICgoc3dpcGVBbmdsZSA8PSA0NSkgJiYgKHN3aXBlQW5nbGUgPj0gMCkpIHtcbiAgICAgICAgICAgIHJldHVybiAoXy5vcHRpb25zLnJ0bCA9PT0gZmFsc2UgPyAnbGVmdCcgOiAncmlnaHQnKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPD0gMzYwKSAmJiAoc3dpcGVBbmdsZSA+PSAzMTUpKSB7XG4gICAgICAgICAgICByZXR1cm4gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gJ2xlZnQnIDogJ3JpZ2h0Jyk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKChzd2lwZUFuZ2xlID49IDEzNSkgJiYgKHN3aXBlQW5nbGUgPD0gMjI1KSkge1xuICAgICAgICAgICAgcmV0dXJuIChfLm9wdGlvbnMucnRsID09PSBmYWxzZSA/ICdyaWdodCcgOiAnbGVmdCcpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBpZiAoKHN3aXBlQW5nbGUgPj0gMzUpICYmIChzd2lwZUFuZ2xlIDw9IDEzNSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gJ2Rvd24nO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gJ3VwJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiAndmVydGljYWwnO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZUVuZCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgc2xpZGVDb3VudCxcbiAgICAgICAgICAgIGRpcmVjdGlvbjtcblxuICAgICAgICBfLmRyYWdnaW5nID0gZmFsc2U7XG4gICAgICAgIF8uc3dpcGluZyA9IGZhbHNlO1xuXG4gICAgICAgIGlmIChfLnNjcm9sbGluZykge1xuICAgICAgICAgICAgXy5zY3JvbGxpbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uaW50ZXJydXB0ZWQgPSBmYWxzZTtcbiAgICAgICAgXy5zaG91bGRDbGljayA9ICggXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA+IDEwICkgPyBmYWxzZSA6IHRydWU7XG5cbiAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LmN1clggPT09IHVuZGVmaW5lZCApIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICggXy50b3VjaE9iamVjdC5lZGdlSGl0ID09PSB0cnVlICkge1xuICAgICAgICAgICAgXy4kc2xpZGVyLnRyaWdnZXIoJ2VkZ2UnLCBbXywgXy5zd2lwZURpcmVjdGlvbigpIF0pO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LnN3aXBlTGVuZ3RoID49IF8udG91Y2hPYmplY3QubWluU3dpcGUgKSB7XG5cbiAgICAgICAgICAgIGRpcmVjdGlvbiA9IF8uc3dpcGVEaXJlY3Rpb24oKTtcblxuICAgICAgICAgICAgc3dpdGNoICggZGlyZWN0aW9uICkge1xuXG4gICAgICAgICAgICAgICAgY2FzZSAnbGVmdCc6XG4gICAgICAgICAgICAgICAgY2FzZSAnZG93bic6XG5cbiAgICAgICAgICAgICAgICAgICAgc2xpZGVDb3VudCA9XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmNoZWNrTmF2aWdhYmxlKCBfLmN1cnJlbnRTbGlkZSArIF8uZ2V0U2xpZGVDb3VudCgpICkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlICsgXy5nZXRTbGlkZUNvdW50KCk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50RGlyZWN0aW9uID0gMDtcblxuICAgICAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgICAgIGNhc2UgJ3JpZ2h0JzpcbiAgICAgICAgICAgICAgICBjYXNlICd1cCc6XG5cbiAgICAgICAgICAgICAgICAgICAgc2xpZGVDb3VudCA9XG4gICAgICAgICAgICAgICAgICAgICAgICBfLm9wdGlvbnMuc3dpcGVUb1NsaWRlID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBfLmNoZWNrTmF2aWdhYmxlKCBfLmN1cnJlbnRTbGlkZSAtIF8uZ2V0U2xpZGVDb3VudCgpICkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF8uY3VycmVudFNsaWRlIC0gXy5nZXRTbGlkZUNvdW50KCk7XG5cbiAgICAgICAgICAgICAgICAgICAgXy5jdXJyZW50RGlyZWN0aW9uID0gMTtcblxuICAgICAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgICAgIGRlZmF1bHQ6XG5cblxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiggZGlyZWN0aW9uICE9ICd2ZXJ0aWNhbCcgKSB7XG5cbiAgICAgICAgICAgICAgICBfLnNsaWRlSGFuZGxlciggc2xpZGVDb3VudCApO1xuICAgICAgICAgICAgICAgIF8udG91Y2hPYmplY3QgPSB7fTtcbiAgICAgICAgICAgICAgICBfLiRzbGlkZXIudHJpZ2dlcignc3dpcGUnLCBbXywgZGlyZWN0aW9uIF0pO1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgaWYgKCBfLnRvdWNoT2JqZWN0LnN0YXJ0WCAhPT0gXy50b3VjaE9iamVjdC5jdXJYICkge1xuXG4gICAgICAgICAgICAgICAgXy5zbGlkZUhhbmRsZXIoIF8uY3VycmVudFNsaWRlICk7XG4gICAgICAgICAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS5zd2lwZUhhbmRsZXIgPSBmdW5jdGlvbihldmVudCkge1xuXG4gICAgICAgIHZhciBfID0gdGhpcztcblxuICAgICAgICBpZiAoKF8ub3B0aW9ucy5zd2lwZSA9PT0gZmFsc2UpIHx8ICgnb250b3VjaGVuZCcgaW4gZG9jdW1lbnQgJiYgXy5vcHRpb25zLnN3aXBlID09PSBmYWxzZSkpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfSBlbHNlIGlmIChfLm9wdGlvbnMuZHJhZ2dhYmxlID09PSBmYWxzZSAmJiBldmVudC50eXBlLmluZGV4T2YoJ21vdXNlJykgIT09IC0xKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBfLnRvdWNoT2JqZWN0LmZpbmdlckNvdW50ID0gZXZlbnQub3JpZ2luYWxFdmVudCAmJiBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMgIT09IHVuZGVmaW5lZCA/XG4gICAgICAgICAgICBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMubGVuZ3RoIDogMTtcblxuICAgICAgICBfLnRvdWNoT2JqZWN0Lm1pblN3aXBlID0gXy5saXN0V2lkdGggLyBfLm9wdGlvbnNcbiAgICAgICAgICAgIC50b3VjaFRocmVzaG9sZDtcblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdC5taW5Td2lwZSA9IF8ubGlzdEhlaWdodCAvIF8ub3B0aW9uc1xuICAgICAgICAgICAgICAgIC50b3VjaFRocmVzaG9sZDtcbiAgICAgICAgfVxuXG4gICAgICAgIHN3aXRjaCAoZXZlbnQuZGF0YS5hY3Rpb24pIHtcblxuICAgICAgICAgICAgY2FzZSAnc3RhcnQnOlxuICAgICAgICAgICAgICAgIF8uc3dpcGVTdGFydChldmVudCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGNhc2UgJ21vdmUnOlxuICAgICAgICAgICAgICAgIF8uc3dpcGVNb3ZlKGV2ZW50KTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnZW5kJzpcbiAgICAgICAgICAgICAgICBfLnN3aXBlRW5kKGV2ZW50KTtcbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnN3aXBlTW92ZSA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgZWRnZVdhc0hpdCA9IGZhbHNlLFxuICAgICAgICAgICAgY3VyTGVmdCwgc3dpcGVEaXJlY3Rpb24sIHN3aXBlTGVuZ3RoLCBwb3NpdGlvbk9mZnNldCwgdG91Y2hlcywgdmVydGljYWxTd2lwZUxlbmd0aDtcblxuICAgICAgICB0b3VjaGVzID0gZXZlbnQub3JpZ2luYWxFdmVudCAhPT0gdW5kZWZpbmVkID8gZXZlbnQub3JpZ2luYWxFdmVudC50b3VjaGVzIDogbnVsbDtcblxuICAgICAgICBpZiAoIV8uZHJhZ2dpbmcgfHwgXy5zY3JvbGxpbmcgfHwgdG91Y2hlcyAmJiB0b3VjaGVzLmxlbmd0aCAhPT0gMSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgY3VyTGVmdCA9IF8uZ2V0TGVmdChfLmN1cnJlbnRTbGlkZSk7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5jdXJYID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlc1swXS5wYWdlWCA6IGV2ZW50LmNsaWVudFg7XG4gICAgICAgIF8udG91Y2hPYmplY3QuY3VyWSA9IHRvdWNoZXMgIT09IHVuZGVmaW5lZCA/IHRvdWNoZXNbMF0ucGFnZVkgOiBldmVudC5jbGllbnRZO1xuXG4gICAgICAgIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPSBNYXRoLnJvdW5kKE1hdGguc3FydChcbiAgICAgICAgICAgIE1hdGgucG93KF8udG91Y2hPYmplY3QuY3VyWCAtIF8udG91Y2hPYmplY3Quc3RhcnRYLCAyKSkpO1xuXG4gICAgICAgIHZlcnRpY2FsU3dpcGVMZW5ndGggPSBNYXRoLnJvdW5kKE1hdGguc3FydChcbiAgICAgICAgICAgIE1hdGgucG93KF8udG91Y2hPYmplY3QuY3VyWSAtIF8udG91Y2hPYmplY3Quc3RhcnRZLCAyKSkpO1xuXG4gICAgICAgIGlmICghXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyAmJiAhXy5zd2lwaW5nICYmIHZlcnRpY2FsU3dpcGVMZW5ndGggPiA0KSB7XG4gICAgICAgICAgICBfLnNjcm9sbGluZyA9IHRydWU7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsU3dpcGluZyA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdC5zd2lwZUxlbmd0aCA9IHZlcnRpY2FsU3dpcGVMZW5ndGg7XG4gICAgICAgIH1cblxuICAgICAgICBzd2lwZURpcmVjdGlvbiA9IF8uc3dpcGVEaXJlY3Rpb24oKTtcblxuICAgICAgICBpZiAoZXZlbnQub3JpZ2luYWxFdmVudCAhPT0gdW5kZWZpbmVkICYmIF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggPiA0KSB7XG4gICAgICAgICAgICBfLnN3aXBpbmcgPSB0cnVlO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHBvc2l0aW9uT2Zmc2V0ID0gKF8ub3B0aW9ucy5ydGwgPT09IGZhbHNlID8gMSA6IC0xKSAqIChfLnRvdWNoT2JqZWN0LmN1clggPiBfLnRvdWNoT2JqZWN0LnN0YXJ0WCA/IDEgOiAtMSk7XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBwb3NpdGlvbk9mZnNldCA9IF8udG91Y2hPYmplY3QuY3VyWSA+IF8udG91Y2hPYmplY3Quc3RhcnRZID8gMSA6IC0xO1xuICAgICAgICB9XG5cblxuICAgICAgICBzd2lwZUxlbmd0aCA9IF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGg7XG5cbiAgICAgICAgXy50b3VjaE9iamVjdC5lZGdlSGl0ID0gZmFsc2U7XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5pbmZpbml0ZSA9PT0gZmFsc2UpIHtcbiAgICAgICAgICAgIGlmICgoXy5jdXJyZW50U2xpZGUgPT09IDAgJiYgc3dpcGVEaXJlY3Rpb24gPT09ICdyaWdodCcpIHx8IChfLmN1cnJlbnRTbGlkZSA+PSBfLmdldERvdENvdW50KCkgJiYgc3dpcGVEaXJlY3Rpb24gPT09ICdsZWZ0JykpIHtcbiAgICAgICAgICAgICAgICBzd2lwZUxlbmd0aCA9IF8udG91Y2hPYmplY3Quc3dpcGVMZW5ndGggKiBfLm9wdGlvbnMuZWRnZUZyaWN0aW9uO1xuICAgICAgICAgICAgICAgIF8udG91Y2hPYmplY3QuZWRnZUhpdCA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5vcHRpb25zLnZlcnRpY2FsID09PSBmYWxzZSkge1xuICAgICAgICAgICAgXy5zd2lwZUxlZnQgPSBjdXJMZWZ0ICsgc3dpcGVMZW5ndGggKiBwb3NpdGlvbk9mZnNldDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gY3VyTGVmdCArIChzd2lwZUxlbmd0aCAqIChfLiRsaXN0LmhlaWdodCgpIC8gXy5saXN0V2lkdGgpKSAqIHBvc2l0aW9uT2Zmc2V0O1xuICAgICAgICB9XG4gICAgICAgIGlmIChfLm9wdGlvbnMudmVydGljYWxTd2lwaW5nID09PSB0cnVlKSB7XG4gICAgICAgICAgICBfLnN3aXBlTGVmdCA9IGN1ckxlZnQgKyBzd2lwZUxlbmd0aCAqIHBvc2l0aW9uT2Zmc2V0O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8ub3B0aW9ucy5mYWRlID09PSB0cnVlIHx8IF8ub3B0aW9ucy50b3VjaE1vdmUgPT09IGZhbHNlKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy5hbmltYXRpbmcgPT09IHRydWUpIHtcbiAgICAgICAgICAgIF8uc3dpcGVMZWZ0ID0gbnVsbDtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uc2V0Q1NTKF8uc3dpcGVMZWZ0KTtcblxuICAgIH07XG5cbiAgICBTbGljay5wcm90b3R5cGUuc3dpcGVTdGFydCA9IGZ1bmN0aW9uKGV2ZW50KSB7XG5cbiAgICAgICAgdmFyIF8gPSB0aGlzLFxuICAgICAgICAgICAgdG91Y2hlcztcblxuICAgICAgICBfLmludGVycnVwdGVkID0gdHJ1ZTtcblxuICAgICAgICBpZiAoXy50b3VjaE9iamVjdC5maW5nZXJDb3VudCAhPT0gMSB8fCBfLnNsaWRlQ291bnQgPD0gXy5vcHRpb25zLnNsaWRlc1RvU2hvdykge1xuICAgICAgICAgICAgXy50b3VjaE9iamVjdCA9IHt9O1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGV2ZW50Lm9yaWdpbmFsRXZlbnQgIT09IHVuZGVmaW5lZCAmJiBldmVudC5vcmlnaW5hbEV2ZW50LnRvdWNoZXMgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdG91Y2hlcyA9IGV2ZW50Lm9yaWdpbmFsRXZlbnQudG91Y2hlc1swXTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8udG91Y2hPYmplY3Quc3RhcnRYID0gXy50b3VjaE9iamVjdC5jdXJYID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlcy5wYWdlWCA6IGV2ZW50LmNsaWVudFg7XG4gICAgICAgIF8udG91Y2hPYmplY3Quc3RhcnRZID0gXy50b3VjaE9iamVjdC5jdXJZID0gdG91Y2hlcyAhPT0gdW5kZWZpbmVkID8gdG91Y2hlcy5wYWdlWSA6IGV2ZW50LmNsaWVudFk7XG5cbiAgICAgICAgXy5kcmFnZ2luZyA9IHRydWU7XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVuZmlsdGVyU2xpZGVzID0gU2xpY2sucHJvdG90eXBlLnNsaWNrVW5maWx0ZXIgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uJHNsaWRlc0NhY2hlICE9PSBudWxsKSB7XG5cbiAgICAgICAgICAgIF8udW5sb2FkKCk7XG5cbiAgICAgICAgICAgIF8uJHNsaWRlVHJhY2suY2hpbGRyZW4odGhpcy5vcHRpb25zLnNsaWRlKS5kZXRhY2goKTtcblxuICAgICAgICAgICAgXy4kc2xpZGVzQ2FjaGUuYXBwZW5kVG8oXy4kc2xpZGVUcmFjayk7XG5cbiAgICAgICAgICAgIF8ucmVpbml0KCk7XG5cbiAgICAgICAgfVxuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51bmxvYWQgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgJCgnLnNsaWNrLWNsb25lZCcsIF8uJHNsaWRlcikucmVtb3ZlKCk7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMpIHtcbiAgICAgICAgICAgIF8uJGRvdHMucmVtb3ZlKCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXy4kcHJldkFycm93ICYmIF8uaHRtbEV4cHIudGVzdChfLm9wdGlvbnMucHJldkFycm93KSkge1xuICAgICAgICAgICAgXy4kcHJldkFycm93LnJlbW92ZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKF8uJG5leHRBcnJvdyAmJiBfLmh0bWxFeHByLnRlc3QoXy5vcHRpb25zLm5leHRBcnJvdykpIHtcbiAgICAgICAgICAgIF8uJG5leHRBcnJvdy5yZW1vdmUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIF8uJHNsaWRlc1xuICAgICAgICAgICAgLnJlbW92ZUNsYXNzKCdzbGljay1zbGlkZSBzbGljay1hY3RpdmUgc2xpY2stdmlzaWJsZSBzbGljay1jdXJyZW50JylcbiAgICAgICAgICAgIC5hdHRyKCdhcmlhLWhpZGRlbicsICd0cnVlJylcbiAgICAgICAgICAgIC5jc3MoJ3dpZHRoJywgJycpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51bnNsaWNrID0gZnVuY3Rpb24oZnJvbUJyZWFrcG9pbnQpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG4gICAgICAgIF8uJHNsaWRlci50cmlnZ2VyKCd1bnNsaWNrJywgW18sIGZyb21CcmVha3BvaW50XSk7XG4gICAgICAgIF8uZGVzdHJveSgpO1xuXG4gICAgfTtcblxuICAgIFNsaWNrLnByb3RvdHlwZS51cGRhdGVBcnJvd3MgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBjZW50ZXJPZmZzZXQ7XG5cbiAgICAgICAgY2VudGVyT2Zmc2V0ID0gTWF0aC5mbG9vcihfLm9wdGlvbnMuc2xpZGVzVG9TaG93IC8gMik7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXJyb3dzID09PSB0cnVlICYmXG4gICAgICAgICAgICBfLnNsaWRlQ291bnQgPiBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICYmXG4gICAgICAgICAgICAhXy5vcHRpb25zLmluZmluaXRlICkge1xuXG4gICAgICAgICAgICBfLiRwcmV2QXJyb3cucmVtb3ZlQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICdmYWxzZScpO1xuICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgaWYgKF8uY3VycmVudFNsaWRlID09PSAwKSB7XG5cbiAgICAgICAgICAgICAgICBfLiRwcmV2QXJyb3cuYWRkQ2xhc3MoJ3NsaWNrLWRpc2FibGVkJykuYXR0cignYXJpYS1kaXNhYmxlZCcsICd0cnVlJyk7XG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LnJlbW92ZUNsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAnZmFsc2UnKTtcblxuICAgICAgICAgICAgfSBlbHNlIGlmIChfLmN1cnJlbnRTbGlkZSA+PSBfLnNsaWRlQ291bnQgLSBfLm9wdGlvbnMuc2xpZGVzVG9TaG93ICYmIF8ub3B0aW9ucy5jZW50ZXJNb2RlID09PSBmYWxzZSkge1xuXG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoXy5jdXJyZW50U2xpZGUgPj0gXy5zbGlkZUNvdW50IC0gMSAmJiBfLm9wdGlvbnMuY2VudGVyTW9kZSA9PT0gdHJ1ZSkge1xuXG4gICAgICAgICAgICAgICAgXy4kbmV4dEFycm93LmFkZENsYXNzKCdzbGljay1kaXNhYmxlZCcpLmF0dHIoJ2FyaWEtZGlzYWJsZWQnLCAndHJ1ZScpO1xuICAgICAgICAgICAgICAgIF8uJHByZXZBcnJvdy5yZW1vdmVDbGFzcygnc2xpY2stZGlzYWJsZWQnKS5hdHRyKCdhcmlhLWRpc2FibGVkJywgJ2ZhbHNlJyk7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnVwZGF0ZURvdHMgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKF8uJGRvdHMgIT09IG51bGwpIHtcblxuICAgICAgICAgICAgXy4kZG90c1xuICAgICAgICAgICAgICAgIC5maW5kKCdsaScpXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVDbGFzcygnc2xpY2stYWN0aXZlJylcbiAgICAgICAgICAgICAgICAgICAgLmVuZCgpO1xuXG4gICAgICAgICAgICBfLiRkb3RzXG4gICAgICAgICAgICAgICAgLmZpbmQoJ2xpJylcbiAgICAgICAgICAgICAgICAuZXEoTWF0aC5mbG9vcihfLmN1cnJlbnRTbGlkZSAvIF8ub3B0aW9ucy5zbGlkZXNUb1Njcm9sbCkpXG4gICAgICAgICAgICAgICAgLmFkZENsYXNzKCdzbGljay1hY3RpdmUnKTtcblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgU2xpY2sucHJvdG90eXBlLnZpc2liaWxpdHkgPSBmdW5jdGlvbigpIHtcblxuICAgICAgICB2YXIgXyA9IHRoaXM7XG5cbiAgICAgICAgaWYgKCBfLm9wdGlvbnMuYXV0b3BsYXkgKSB7XG5cbiAgICAgICAgICAgIGlmICggZG9jdW1lbnRbXy5oaWRkZW5dICkge1xuXG4gICAgICAgICAgICAgICAgXy5pbnRlcnJ1cHRlZCA9IHRydWU7XG5cbiAgICAgICAgICAgIH0gZWxzZSB7XG5cbiAgICAgICAgICAgICAgICBfLmludGVycnVwdGVkID0gZmFsc2U7XG5cbiAgICAgICAgICAgIH1cblxuICAgICAgICB9XG5cbiAgICB9O1xuXG4gICAgJC5mbi5zbGljayA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgXyA9IHRoaXMsXG4gICAgICAgICAgICBvcHQgPSBhcmd1bWVudHNbMF0sXG4gICAgICAgICAgICBhcmdzID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJndW1lbnRzLCAxKSxcbiAgICAgICAgICAgIGwgPSBfLmxlbmd0aCxcbiAgICAgICAgICAgIGksXG4gICAgICAgICAgICByZXQ7XG4gICAgICAgIGZvciAoaSA9IDA7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgICAgIGlmICh0eXBlb2Ygb3B0ID09ICdvYmplY3QnIHx8IHR5cGVvZiBvcHQgPT0gJ3VuZGVmaW5lZCcpXG4gICAgICAgICAgICAgICAgX1tpXS5zbGljayA9IG5ldyBTbGljayhfW2ldLCBvcHQpO1xuICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgIHJldCA9IF9baV0uc2xpY2tbb3B0XS5hcHBseShfW2ldLnNsaWNrLCBhcmdzKTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgcmV0ICE9ICd1bmRlZmluZWQnKSByZXR1cm4gcmV0O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBfO1xuICAgIH07XG5cbn0pKTtcbiIsImltcG9ydCAkIGZyb20gXCJqcXVlcnlcIjtcbmltcG9ydCBcImpxdWVyeS11aS91aS93aWRnZXRzL3RhYnNcIjtcbmltcG9ydCBcInNsaWNrLWNhcm91c2VsXCI7XG5pbXBvcnQgb2JqZWN0Rml0SW1hZ2VzIGZyb20gXCJvYmplY3QtZml0LWltYWdlc1wiO1xuLy8gaW1wb3J0IHsgcG9seWZpbGwgfSBmcm9tIFwic2VhbWxlc3Mtc2Nyb2xsLXBvbHlmaWxsXCI7XG5pbXBvcnQgeyBlbGVtZW50U2Nyb2xsSW50b1ZpZXcgfSBmcm9tIFwic2VhbWxlc3Mtc2Nyb2xsLXBvbHlmaWxsXCI7XG5cbi8vICQoZG9jdW1lbnQpLm9uKFwiY2xpY2tcIiwgJ2FbaHJlZl49XCIjXCJdJywgZnVuY3Rpb24gKGV2ZW50KSB7XG4vLyAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbi8vICAgJChcImh0bWwsIGJvZHlcIikuYW5pbWF0ZShcbi8vICAgICB7XG4vLyAgICAgICBzY3JvbGxUb3A6ICQoJC5hdHRyKHRoaXMsIFwiaHJlZlwiKSkub2Zmc2V0KCkudG9wLFxuLy8gICAgIH0sXG4vLyAgICAgNTAwXG4vLyAgICk7XG4vLyB9KTtcblxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24gKCkge1xuICAkKGZ1bmN0aW9uICgpIHtcbiAgICBvYmplY3RGaXRJbWFnZXMoKTtcbiAgfSk7XG5cbiAgJChcIi5oYW1idXJnZXJcIikuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQodGhpcykudG9nZ2xlQ2xhc3MoXCJvcGVuXCIpO1xuICAgICQoXCIjbW9iaWxlLW1lbnVcIikudG9nZ2xlQ2xhc3MoXCJvcGVuXCIpO1xuICB9KTtcblxuICAkKFwiI3NlYXJjaC1pY29uLW1vYmlsZVwiKS5jbGljayhmdW5jdGlvbiAoKSB7XG4gICAgJChcIiNzZWFyY2hiYXItbW9iaWxlXCIpLnRvZ2dsZUNsYXNzKFwib3BlblwiKTtcbiAgfSk7XG4gICQoXCIuY3Jvc3MtaW1nXCIpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICAkKFwiLm1pbmktcG9wdXBcIikudG9nZ2xlQ2xhc3MoXCJjbG9zZVwiKTtcbiAgICBDb29raWVzLnNldCgnbWluaV9iYW5uZXInLCBcInRydWVcIik7XG4gIH0pO1xuXG4gIC8vIHBvbHlmaWxsKCk7XG4gIGVsZW1lbnRTY3JvbGxJbnRvVmlldyhkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3RvcFwiKSwgeyBiZWhhdmlvcjogXCJzbW9vdGhcIiwgYmxvY2s6IFwiY2VudGVyXCIsIGlubGluZTogXCJjZW50ZXJcIiB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gIC8vc2xpZGVyIFxuICAkKCcuc2xpY2stZm9yJykuc2xpY2soe1xuICAgIHNsaWRlc1RvU2hvdzogMSxcbiAgICBzbGlkZXNUb1Njcm9sbDogMSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICAgIGZhZGU6IHRydWUsXG4gICAgYXNOYXZGb3I6ICcuc2xpY2stbmF2J1xuICB9KTtcbiAgJCgnLnNsaWNrLW5hdicpLnNsaWNrKHtcbiAgICBzbGlkZXNUb1Nob3c6IDMsXG4gICAgc2xpZGVzVG9TY3JvbGw6IDEsXG4gICAgYXNOYXZGb3I6ICcuc2xpY2stZm9yJyxcbiAgICBkb3RzOiBmYWxzZSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICAgIC8vIGZvY3VzT25TZWxlY3Q6IHRydWVcbiAgfSk7XG59KTtcblxuJChkb2N1bWVudCkucmVhZHkoZnVuY3Rpb24gKCkge1xuICAkKCcubGFuZGluZy1zbGlkZXInKS5zbGljayh7XG4gICAgZG90czogdHJ1ZSxcbiAgICBhcnJvd3M6IGZhbHNlLFxuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoJy5zZWFyY2gtYnRuJykuY2xpY2soZnVuY3Rpb24gKCkge1xuICAgICQoJy5hd3Mtc2VhcmNoLWZvcm0nKS50b2dnbGVDbGFzcygnYWN0aXZlJyk7XG4gICAgJCh0aGlzKS50b2dnbGVDbGFzcygnb3BlbicpO1xuICB9KTtcbn0pO1xuXG4kKGRvY3VtZW50KS5yZWFkeShmdW5jdGlvbiAoKSB7XG4gICQoJy5zaWRlLW1lbnUgLnNpZGViYXJfbWVudScpLmNsaWNrKGZ1bmN0aW9uICgpIHtcbiAgICAkKCcuc2lkZWJhcl9tZW51IC5zaWRlYmFyX3N1Ym1lbnUnKS50b2dnbGVDbGFzcygnYWN0aXZlJyk7XG4gIH0pO1xufSk7XG5cbiIsIm1vZHVsZS5leHBvcnRzID0galF1ZXJ5OyJdLCJzb3VyY2VSb290IjoiIn0=