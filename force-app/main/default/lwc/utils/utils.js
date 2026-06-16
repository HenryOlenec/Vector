/**
 * A utility class with methods to handle various functions
 * such as error handling, calculating the position for a popover,
 * number formatting, deeping copying an object, and handling the mouse out
 * and over events.
 * @author  Daniel Jablonski
 * @version 1.1
 * @since   2024-08-22
 */

export {
	normalizeBoolean,
	normalizeString,
	normalizeArray,
	normalizeAriaAttribute,
	normalizeVariant,
	VARIANT
} from './normalize';
export { classSet } from './classSet';

import Toast from 'lightning/toast';

/**
 * Reduces one or more LDS errors into a string[] of error messages.
 * @param {FetchResponse|FetchResponse[]} errors
 * @return {String[]} Error messages
 */
const reduceErrors = (errors) => {
	if (!Array.isArray(errors)) {
		errors = [errors];
	}

	return (
		errors
			// Remove null/undefined items
			.filter((error) => !!error)
			// Extract an error message
			.map((error) => {
				// UI API read errors
				if (error.body && error.body.duplicateResults && error.body.duplicateResults.length > 0) {
					return error.body.duplicateResults.map((e) => e.message);
				} else if (
					error.body &&
					error.body.fieldErrors &&
					error.body.fieldErrors.length > 0 &&
					Array.isArray(error.body.fieldErrors)
				) {
					return error.body.fieldErrors.map((e) => e.message);
				} else if (
					error.body &&
					error.body.pageErrors &&
					error.body.pageErrors.length > 0 &&
					Array.isArray(error.body.pageErrors)
				) {
					return error.body.pageErrors.map((e) => e.message);
				} else if (Array.isArray(error.body)) {
					return error.body.map((e) => e.message);
				}
				// UI API DML, Apex and network errors
				else if (error.body && typeof error.body.message === 'string') {
					return error.body.message;
				} else if (error.duplicateResults && error.duplicateResults.length > 0) {
					return error.duplicateResults.map((e) => e.message);
				} else if (error.fieldErrors && error.fieldErrors.length > 0 && Array.isArray(error.fieldErrors)) {
					return error.fieldErrors.map((e) => e.message);
				} else if (error.pageErrors && error.pageErrors.length > 0 && Array.isArray(error.pageErrors)) {
					return error.pageErrors.map((e) => e.message);
				}
				// JS errors
				else if (typeof error.message === 'string') {
					return error.message;
				}
				// Unknown error shape so try HTTP status text
				return error.statusText;
			})
			// Flatten
			.reduce((prev, curr) => prev.concat(curr), [])
			// Remove empty strings
			.filter((message) => !!message)
	);
};

/**
 * Performs an toast event
 * @param title - The title for the toast.
 * @param message - The message that will appear in the toast.
 * @param type - The toast type, which can be 'error','warning','success',or'info'.
 * @param context - The context of the component that the error originated from.
 */
const showToast = (title, message, type, mode = 'sticky') => {
	Toast.show({
		label: title,
		message: message,
		mode: mode,
		variant: type
	});
};

/**
 * Reduces one or more LDS errors into a string[] of error messages.
 * Then performs a toast event for each error message.
 * @param {*} error The error that is being handled.
 * @param {*} context The context of the component that the error originated from.
 */
const handleServerError = (error) => {
	let errors = [];
	let title = 'Error';
	if (error?.body?.exceptionType === 'ExceptionService.UserFriendlyException') {
		// Custom handling for user friendly exceptions
		let customError = JSON.parse(error.body.message);
		errors = [customError.message];
		title = customError.title;
	} else {
		errors = reduceErrors(error);
	}

	errors.forEach((message) => {
		showToast(title, message, 'error');
	});
};

/**
 * Handles the mouse over event to cause the popover to appear.
 * @param evt - The event of the element that the popover event is occurring on.
 * @param template - The HTML DOM
 *
 */
const mouseOverEvent = (evt, template) => {
	let dataId = evt.currentTarget.getAttribute('data-id');
	if (!dataId) {
		dataId = evt.currentTarget.id.split('-')[0];
	}
	let element = template.querySelector('[data-id="' + dataId + '"]');

	if (element && element.style.display === 'none') {
		element.style.display = 'block';
	}
};

/**
 * Handles the mouse out event to cause the popover to disappear.
 * @param evt - The event of the element that the popover event is occurring on.
 * @param template - The HTML DOM
 *
 */
const mouseOutEvent = (evt, template) => {
	let dataId = evt.currentTarget.getAttribute('data-id');
	if (!dataId) {
		dataId = evt.currentTarget.id.split('-')[0];
	}
	let element = template.querySelector('[data-id="' + dataId + '"]');

	if (element) {
		element.style.display = 'none';
	}
};

/**
 * Calculates the position of the popover based on it position relative to the element
 * that it is being positioned over.
 * @param template - The HTML DOM
 * @param currentTarget - The element in which the popover is being positioned over.
 * @param leftPercentage - The factor that is being used to determine how far to the left or right of the screen the popover needs to go.
 * @param dataId - The data-id of the popover element.
 * @param topPercentage - The factor that is being used to determine how far to the top or bottom of the screen the popover needs to go.
 */
const calculatePopOverPosition = (template, currentTarget, dataId, leftPercentage, topPercentage) => {
	let parentRect = currentTarget.getBoundingClientRect();
	let popoverElement = template.querySelector('[data-id="' + dataId + '"]');
	popoverElement.style.display = 'block';
	popoverElement.style.left = '0px';
	popoverElement.style.top = '0px';

	let childRect = popoverElement.getBoundingClientRect();

	let parentWidth = (parentRect.right - parentRect.left) / leftPercentage;
	let left = parentWidth + (parentRect.x - childRect.x);
	popoverElement.style.left = left + 'px';

	let parentHeight = (parentRect.top - parentRect.bottom) / topPercentage;
	let top = parentRect.y - childRect.y + parentHeight;

	popoverElement.style.top = top + 'px';

	popoverElement.style.display = 'none';
};

const changePopoverDisplay = (template, dataId, option) => {
	let popoverElement = template.querySelector('[data-id="' + dataId + '"]');
	popoverElement.style.display = option;
};

/**
 *Does a copy copy of array or an object and it accounts for nested objects.
 *Copied from : https://medium.com/javascript-in-plain-english/how-to-deep-copy-objects-and-arrays-in-javascript-7c911359b089
 *@param inObject - The object that is being deep copied
 */
const deepCopy = (obj) => {
	if (Object(obj) !== obj) {
		return obj;
	}
	if (obj instanceof Set) {
		return new Set(obj);
	}
	if (obj instanceof Date) {
		return new Date(obj);
	}
	if (typeof obj === 'function') {
		return obj.bind({});
	}
	if (Array.isArray(obj)) {
		const obj2 = [];
		const len = obj.length;
		for (let i = 0; i < len; i++) {
			obj2.push(deepCopy(obj[i]));
		}
		return obj2;
	}
	const result = Object.create({});
	let keys = Object.keys(obj);
	if (obj instanceof Error) {
		keys = Object.getOwnPropertyNames(obj);
	}

	const len = keys.length;
	for (let i = 0; i < len; i++) {
		const key = keys[i];
		result[key] = deepCopy(obj[key]);
	}
	return result;
};

/**
 * Converts a Integer or Decimal into a properly formatted string with commas.
 * @param num - A Integer or Decimal value
 */
const formatNumberString = (num) => {
	let numStr = num ? num + '' : '0';
	let tokens = numStr.split('.');

	//https://stackoverflow.com/questions/27311714/adding-commas-to-numbers-when-typing
	//regex expression to add comma in the apporiate place.
	if (tokens.length > 1) {
		numStr = tokens[0].replace(/\d(?=(?:\d{3})+$)/g, '$&,') + '.' + tokens[1];
	} else {
		let tokenInt = parseInt(tokens[0], 10);
		numStr =
			tokenInt > 0 && tokenInt < 1
				? '0.' + tokens[0]
				: tokenInt > 0
					? tokens[0].replace(/\d(?=(?:\d{3})+$)/g, '$&,')
					: 0;
	}

	return numStr;
};

/**
 * Checks if a string is empty or not.
 * @param str - The string to check.
 * @returns {boolean} - True if the string is empty, false otherwise.
 */
const isEmpty = (str) => {
	return !str || 0 === str.length;
};

/**
 * Opens a new tab to the specified Salesforce record
 * @param id - The id of the record to open.
 */
const openLink = (id) => {
	var baseURL = window.location.origin;
	window.open(baseURL + '/' + id, '_blank');
};

/**
 * Sorts a list of objects by the specified field.
 * @param {Array} list Array of objects to sort.
 * @param {String} field The field to sort by.
 * @param {String} sortOrder The sort order. Either 'asc' or 'desc'.
 */
const sortList = (list, fieldOrGetter, sortOrder = 'asc') => {
	const getter = typeof fieldOrGetter === 'function' ? fieldOrGetter : (o) => o?.[fieldOrGetter];

	list.sort((a, b) => {
		const av = getter(a);
		const bv = getter(b);

		// Nulls last
		if (av == null && bv == null) return 0;
		if (av == null) return 1;
		if (bv == null) return -1;

		// Numbers
		if (typeof av === 'number' && typeof bv === 'number') return av - bv;

		// Booleans (true before false)
		if (typeof av === 'boolean' && typeof bv === 'boolean') return av === bv ? 0 : av ? -1 : 1;

		// Strings/others – case-insensitive, numeric aware
		return String(av).localeCompare(String(bv), undefined, { sensitivity: 'base', numeric: true });
	});

	if (String(sortOrder).toLowerCase() === 'desc') list.reverse();
};

/**
 * Checks if the string is a valid Salesforce record id.
 * @param {String} string The string to check.
 * @returns True if the string is a valid record id, false otherwise.
 */
const isRecordId = (string) => {
	const re = new RegExp('[a-zA-Z0-9]{15}|[a-zA-Z0-9]{18}');
	return !!string?.match(re);
};

/**
 * Compares two arrays to see if they are equal.
 * @param {Array} a Array to compare
 * @param {Array} b Second array to compare
 * @returns True if the two arrays are equal, false otherwise.
 */
const arraysEqual = (a, b) => {
	if (!a || !b) {
		return false;
	}

	if (a.length !== b.length) {
		return false;
	}

	for (let index = 0; index < a.length; index++) {
		if (a[index] instanceof Array && b[index] instanceof Array) {
			if (!arraysEqual(a[index], b[index])) {
				return false;
			}
		} else if (a[index] !== b[index]) {
			return false;
		}
	}

	return true;
};

/**
 * Check if the two arguments have the same content, even if they are different objects.
 *
 * @param {any} first First argument to compare.
 * @param {any} second Second argument to compare.
 * @returns {boolean} True if the two arguments are equal, false otherwise.
 */
const equal = (first, second) => {
	let normalizedFirst = first;
	let normalizedSecond = second;

	if (first instanceof RegExp) {
		normalizedFirst = first.source;
	} else if (first instanceof Object) {
		normalizedFirst = JSON.stringify(first);
	}
	if (second instanceof RegExp) {
		normalizedSecond = second.source;
	} else if (second instanceof Object) {
		normalizedSecond = JSON.stringify(second);
	}

	return normalizedFirst === normalizedSecond;
};

/**
 * Generates a UUID string.
 * @returns {string} A UUID string.
 */
const generateUUID = () => {
	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
		var r = (Math.random() * 16) | 0,
			v = c === 'x' ? r : (r & 0x3) | 0x8;
		return v.toString(16);
	});
};

const getDateWithoutOffset = (date) => {
	let offset = date.getTimezoneOffset();
	return new Date(date.getTime() + offset * 60 * 1000);
};

const getFromLocalStorage = (key, defaultValue = null) => {
	const value = localStorage.getItem(key);
	if (value && typeof value !== 'string') {
		throw new Error('Value must be a string.');
	}
	return value ? JSON.parse(value) : defaultValue;
};

const setToLocalStorage = (key, value) => {
	if (!key || (!value && typeof value !== 'boolean')) {
		throw new Error('Key and value are required.');
	}
	localStorage.setItem(key, JSON.stringify(value));
};

const removeFromLocalStorage = (key) => {
	if (!key) {
		throw new Error('Key is required.');
	}
	localStorage.removeItem(key);
};
const getFromSessionStorage = (key, defaultValue = null) => {
	const value = sessionStorage.getItem(key);
	if (value && typeof value !== 'string') {
		throw new Error('Value must be a string.');
	}
	return value ? JSON.parse(value) : defaultValue;
};

const setToSessionStorage = (key, value) => {
	if (!key || (!value && typeof value !== 'boolean')) {
		throw new Error('Key and value are required.');
	}
	sessionStorage.setItem(key, JSON.stringify(value));
};

const removeFromSessionStorage = (key) => {
	if (!key) {
		throw new Error('Key is required.');
	}
	sessionStorage.removeItem(key);
};

export function classListMutation(classList, config) {
	Object.keys(config).forEach((key) => {
		if (typeof key === 'string' && key.length) {
			if (config[key]) {
				classList.add(key);
			} else {
				classList.remove(key);
			}
		}
	});
}

export function timeout(interval) {
	return new Promise((resolve) => {
		// eslint-disable-next-line @lwc/lwc/no-async-operation
		setTimeout(resolve, interval);
	});
}

export function animationFrame() {
	return new Promise((resolve) => {
		// eslint-disable-next-line @lwc/lwc/no-async-operation
		window.requestAnimationFrame(resolve);
	});
}

export function debounce(func, delay, options) {
	const _options = options || {};
	let invokeLeading = _options.leading;
	let timer;

	return function debounced() {
		const args = Array.prototype.slice.apply(arguments);
		if (invokeLeading) {
			func.apply(this, args);
			invokeLeading = false;
		}
		clearTimeout(timer);
		// eslint-disable-next-line @lwc/lwc/no-async-operation
		timer = setTimeout(function () {
			func.apply(this, args);
			invokeLeading = _options.leading;
		}, delay);
	};
}

export function normalizeRecordId(recordId) {
	if (!recordId) {
		return null;
	}

	if (recordId.length === 15) {
		let suffix = '';
		const CASE_DECODE_STRING = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456';

		for (let set = 0; set < 3; ++set) {
			let decodeValue = 0;
			for (let bit = 0; bit < 5; bit++) {
				const c = recordId.charAt(set * 5 + bit);
				if (c >= 'A' && c <= 'Z') {
					decodeValue += 1 << bit;
				}
			}

			suffix += CASE_DECODE_STRING.charAt(decodeValue);
		}

		return recordId + suffix;
	} else if (recordId.length === 18) {
		return recordId;
	}
	return null;
}

/**
 * Flatten a UI API record (getRecord/getRelatedListRecords) into a typical
 * sObject-like JSON:
 * - Scalar fields at the root (Name, Amount, ...)
 * - Relationship pointer fields (AccountId, My_Lookup__c)
 * - Relationship nested objects (Account / Owner / My_Lookup__r) with their fields
 *
 * Display handling:
 * - For scalars, prefer field.value; if that's null/undefined, fall back to field.displayValue.
 * - For relationships, build the nested object from the embedded record;
 *   if the root field has displayValue and the nested object has no Name, set Name = displayValue.
 *
 * @param {Object} rec UI API record (has .id and .fields)
 * @param {Object} [opts]
 * @param {number} [opts.maxDepth=2] how deep to traverse relationships
 * @returns {Object}
 */
export function flattenToSObject(rec, opts = {}) {
	const { maxDepth = 2 } = opts;
	if (!rec || typeof rec !== 'object') return {};

	const out = { Id: rec.id || rec.Id };
	const seen = new WeakSet();

	const coerceScalar = (fd) =>
		fd && fd.value !== undefined && fd.value !== null ? fd.value : fd ? (fd.displayValue ?? null) : null;

	const isRelVal = (v) => v && typeof v === 'object' && v.fields && (v.id || Object.keys(v.fields).length > 0);

	const idFieldFor = (relKey) => (relKey.endsWith('__r') ? relKey.slice(0, -3) + '__c' : relKey + 'Id');

	function walkNode(node, target, depth) {
		if (!node || typeof node !== 'object') return;
		if (seen.has(node)) return;
		seen.add(node);

		const fields = node.fields || node || {};
		for (const [apiName, fd] of Object.entries(fields)) {
			if (apiName === 'Id') {
				continue;
			}
			const val = fd?.value;

			// Relationship object? (UI API embeds child record in .value)
			if (isRelVal(val) && depth < maxDepth) {
				// 1) Build nested relationship object at the SAME key name (Account, Owner, Account__r, etc.)
				const relObj = {};
				if (val.id) relObj.Id = val.id;

				// Copy scalar subfields; recurse later for relationship subfields
				for (const [subName, subFd] of Object.entries(val.fields || {})) {
					const subVal = subFd?.value;
					if (!isRelVal(subVal)) {
						relObj[subName] = coerceScalar(subFd);
					}
				}

				// 2) If the root field has a displayValue and there's no Name yet, use it as a friendly Name
				if (fd?.displayValue != null && (relObj.Name === undefined || relObj.Name === null)) {
					relObj.Name = fd.displayValue;
				}

				// 3) Assign nested object and ensure pointer Id field
				target[apiName] = relObj;
				const idKey = idFieldFor(apiName);
				if (val.id && target[idKey] == null) {
					target[idKey] = val.id;
				}

				// 4) Recurse into the relationship (to get deeper chains, e.g., Account.Owner.Name)
				walkNode(val, relObj, depth + 1);
			} else {
				// Scalar (or null relationship) → set value with display fallback
				target[apiName] = coerceScalar(fd);
			}
		}
	}

	walkNode(rec, out, 0);
	return out;
}

function assert(condition, message) {}

const DEFAULT_MODAL_ZINDEX = 9000;
const DEFAULT_ZINDEX_OFFSET = 100;
const DEFAULT_ZINDEX_BASELINE = DEFAULT_MODAL_ZINDEX + DEFAULT_ZINDEX_OFFSET;

/**
 * Returns the zIndex baseline from slds zIndex variable --lwc-zIndexModal.
 * @returns {Number} zIndex baseline
 */
function getZIndexBaseline() {
	// When SLDS styles are present, typically on Core
	// this currently resolves to: '9000' (string)
	// If function is called in server context, use default as window and document are not available.
	const modalZindexValueLwc =
		(window.getComputedStyle(document.documentElement) || document.documentElement.style).getPropertyValue(
			'--lwc-zIndexModal'
		) || DEFAULT_MODAL_ZINDEX;
	const baseZindexModalLwc = parseInt(modalZindexValueLwc, 10);
	return isNaN(baseZindexModalLwc) ? DEFAULT_ZINDEX_BASELINE : baseZindexModalLwc + DEFAULT_ZINDEX_OFFSET;
}

function isUndefinedOrNull(value) {
	return value === null || value === undefined;
}
function isNotUndefinedOrNull(value) {
	return !isUndefinedOrNull(value);
}

export {
	reduceErrors,
	handleServerError,
	mouseOutEvent,
	mouseOverEvent,
	calculatePopOverPosition,
	changePopoverDisplay,
	deepCopy,
	showToast,
	formatNumberString,
	isEmpty,
	openLink,
	sortList,
	isRecordId,
	arraysEqual,
	equal,
	generateUUID,
	getDateWithoutOffset,
	getFromLocalStorage,
	setToLocalStorage,
	removeFromLocalStorage,
	getFromSessionStorage,
	setToSessionStorage,
	removeFromSessionStorage,
	assert,
	getZIndexBaseline,
	isUndefinedOrNull,
	isNotUndefinedOrNull
};
