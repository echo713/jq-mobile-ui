/**
 *array_column(arr=[{"id":1,"name":"中国"},{"id":2,"name":"中国1"}],value="name",key="id")
 * @param r 数组
 * @param t 值
 * @param 指定key
 * @returns 返回数组中指定列
 */
function array_column(r, t) {
	var o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
	if (null !== r && ("object" === (void 0 === r ? "undefined": _typeof(r)) || Array.isArray(r))) {
		var e = [];
		if ("object" === (void 0 === r ? "undefined": _typeof(r))) {
			var n = [],
			y = !0,
			i = !1,
			a = void 0;
			try {
				for (var f, l = Object.keys(r)[Symbol.iterator](); ! (y = (f = l.next()).done); y = !0) {
					var u = f.value;
					n.push(r[u])
				}
			} catch(r) {
				i = !0,
				a = r
			} finally {
				try { ! y && l.
					return && l.
					return ()
				} finally {
					if (i) throw a
				}
			}
			r = n
		}
		if (Array.isArray(r)) {
			var c = !0,
			v = !1,
			s = void 0;
			try {
				for (var b, p = r.keys()[Symbol.iterator](); ! (c = (b = p.next()).done); c = !0) {
					var d = b.value;
					o && r[d][o] ? e[r[d][o]] = t ? r[d][t] : r[d] : t ? e.push(r[d][t]) : e.push(r[d])
				}
			} catch(r) {
				v = !0,
				s = r
			} finally {
				try { ! c && p.
					return && p.
					return ()
				} finally {
					if (v) throw s
				}
			}
		}
		return Object.assign({},
		e)
	}
}
var _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ?
function(r) {
	return typeof r
}: function(r) {
	return r && "function" == typeof Symbol && r.constructor === Symbol && r !== Symbol.prototype ? "symbol": typeof r
};

/**
 *array_keys( {firstname: 'Kevin', surname: 'van Zonneveld'} );
 * @param 数组
 * @returns 返回数组中key
 */
function array_keys(r, n, a) {
	var e = void 0 !== n,
	o = [],
	t = !!a,
	i = !0,
	y = "";
	for (y in r) r.hasOwnProperty(y) && (i = !0, e && (t && r[y] !== n ? i = !1 : r[y] !== n && (i = !1)), i && (o[o.length] = y));
	return o
}

/**
 * array_values( {firstname: 'Kevin', surname: 'van Zonneveld'} );
 * @param 数组
 * @returns 返回数组中值
 */
function array_values(r) {
	var n = [],
	a = "";
	for (a in r) n[n.length] = r[a];
	return n
}

/**
 * 取一个是字符串,多个是数组,取出的是key
 * @param 数组
 * @param 取出单元个数
 * @returns 随机取出数组单元key
 */
function array_rand(r, a) {
	var n = Object.keys(r);
	if (a = void 0 === a || null === a ? 1 : +a, isNaN(a) || a < 1 || a > n.length) return null;
	for (var l = n.length - 1; l > 0; l--) {
		var t = Math.floor(Math.random() * (l + 1)),
		e = n[t];
		n[t] = n[l],
		n[l] = e
	}
	return 1 === a ? n[0] : n.slice(0, a)
}

/**
 *array_unique({'a': 'green', 0: 'red', 'b': 'green', 1: 'blue', 2: 'red'})
 * @param 数组
 * @returns 去除数组重复
 */
function array_unique(r) {
	var n = "",
	t = {},
	u = "";
	for (n in r) r.hasOwnProperty(n) && (u = r[n], !1 ===
	function(r, n) {
		var t = "";
		for (t in n) if (n.hasOwnProperty(t) && n[t] + "" == r + "") return t;
		return ! 1
	} (u, t) && (t[n] = u));
	return t
}

/**
 * array_slice(["a", "b", "c", "d", "e"], 2, -1, true);
 * @param 数组
 * @param 开始位置
 * @param 取出个数
 * @param 是否重排
 * @returns 截取数组
 */
function array_slice(r, i, e, t) {
	var o = "";
	if ("[object Array]" !== Object.prototype.toString.call(r) || t && 0 !== i) {
		var a = 0,
		c = {};
		for (o in r) a += 1,
		c[o] = r[o];
		r = c,
		i = i < 0 ? a + i: i,
		e = void 0 === e ? a: e < 0 ? a + e - i: e;
		var n = {},
		l = !1,
		f = -1,
		s = 0,
		v = 0;
		for (o in r) {
			if (++f, s >= e) break;
			f === i && (l = !0),
			l && (++s, is_int(o) && !t ? n[v++] = r[o] : n[o] = r[o])
		}
		return n
	}
	return void 0 === e ? r.slice(i) : e >= 0 ? r.slice(i, i + e) : r.slice(i, e)
}

/**
 *array_search('e',["a", "b", "c", "d", "e"])
 * @param 要查找的值
 * @param 数组
 * @returns 数组中搜索指定值返回键
 */
function array_search(r, e, t) {
	var n = !!t,
	i = "";
	if ("object" == typeof r && r.exec) {
		if (!n) {
			var o = "i" + (r.global ? "g": "") + (r.multiline ? "m": "") + (r.sticky ? "y": "");
			r = new RegExp(r.source, o)
		}
		for (i in e) if (e.hasOwnProperty(i) && r.test(e[i])) return i;
		return ! 1
	}
	for (i in e) if (e.hasOwnProperty(i) && (n && e[i] === r || !n && e[i] == r)) return i;
	return ! 1
}

/**
 *  参数是数组
 * @returns 合并多个数组
 */
function array_merge() {
	var r, e = Array.prototype.slice.call(arguments),
	t = e.length,
	o = {},
	a = "",
	n = 0,
	c = 0,
	l = 0,
	f = 0,
	i = Object.prototype.toString,
	y = !0;
	for (l = 0; l < t; l++) if ("[object Array]" !== i.call(e[l])) {
		y = !1;
		break
	}
	if (y) {
		for (y = [], l = 0; l < t; l++) y = y.concat(e[l]);
		return y
	}
	for (l = 0, f = 0; l < t; l++) if (r = e[l], "[object Array]" === i.call(r)) for (c = 0, n = r.length; c < n; c++) o[f++] = r[c];
	else for (a in r) r.hasOwnProperty(a) && (parseInt(a, 10) + "" === a ? o[f++] = r[a] : o[a] = r[a]);
	return o
}

/**
 *
 * @param 数组
 * @param 参数1时候递归统计多维数组
 * @returns 计算数组个数
 */
function count(r, t) {
	var n, o = 0;
	if (null === r || void 0 === r) return 0;
	if (r.constructor !== Array && r.constructor !== Object) return 1;
	"COUNT_RECURSIVE" === t && (t = 1),
	1 !== t && (t = 0);
	for (n in r) r.hasOwnProperty(n) && (o++, 1 !== t || !r[n] || r[n].constructor !== Array && r[n].constructor !== Object || (o += count(r[n], 1)));
	return o
}

/**
 *
 * @param 值
 * @param 数组
 * @returns 判断元素是否在数组中bool
 */
function in_array(r, n, i) {
	var f = "";
	if (!i) {
		for (f in n) if (n[f] == r) return ! 0
	} else for (f in n) if (n[f] === r) return ! 0;
	return ! 1
}

/**
 *
 * @param 数组或数组对象
 * @returns 对象转换数组会丢掉key
 */
function obj2arr(array) {
    if(is_object(array)) {
        var arr = []
        for (var i in array) {
            arr.push(array[i]);
        }
        array=arr;
    } if(is_array(array)) {
        foreach(array,function(key,value){
         array[key] = obj2arr(value);
        })
    }
    return array;
}


/**
 *
 * @param 设置变量
 * @param 变量值,数组会被转换成字符串
 * @param 过期时间戳
 * @returns 设置cookie
 */
function setcookie(name, value, expires, path, domain, secure) {
	if (typeof expires === 'string' && (/^\d+$/).test(expires)) {
		expires = parseInt(expires, 10);
	}
	if (expires instanceof Date) {
		expires = expires.toGMTString();
	} else if (typeof expires === 'number') {
		expires = (new Date(expires * 1e3)).toGMTString();
	}
	var r = [name + '=' + value],
	s = {},
	i = '';
	s = {
		expires: expires,
		path: path,
		domain: domain
	};
	for (i in s) {
		if (s.hasOwnProperty(i)) {
			s[i] && r.push(i + '=' + s[i]);
		}
	}
	return secure && r.push('secure'),
	this.window.document.cookie = r.join(';'),
	true;
}

/**
 *
 * @param 变量
 * @returns 转换成浮点型
 */
function floatval(a){
	return parseFloat(a)||0
}

/**
 *
 * @param 变量
 * @returns md5加密
 */
function md5mm(C) {
	var D;
	var w = function(b, a) {
		return (b << a) | (b >>> (32 - a))
	};
	var H = function(k, b) {
		var V, a, d, x, c;
		d = (k & 2147483648);
		x = (b & 2147483648);
		V = (k & 1073741824);
		a = (b & 1073741824);
		c = (k & 1073741823) + (b & 1073741823);
		if (V & a) {
			return (c ^ 2147483648 ^ d ^ x)
		}
		if (V | a) {
			if (c & 1073741824) {
				return (c ^ 3221225472 ^ d ^ x)
			} else {
				return (c ^ 1073741824 ^ d ^ x)
			}
		} else {
			return (c ^ d ^ x)
		}
	};
	var r = function(a, c, b) {
		return (a & c) | ((~a) & b)
	};
	var q = function(a, c, b) {
		return (a & b) | (c & (~b))
	};
	var p = function(a, c, b) {
		return (a ^ c ^ b)
	};
	var n = function(a, c, b) {
		return (c ^ (a | (~b)))
	};
	var u = function(W, V, aa, Z, k, X, Y) {
		W = H(W, H(H(r(V, aa, Z), k), Y));
		return H(w(W, X), V)
	};
	var f = function(W, V, aa, Z, k, X, Y) {
		W = H(W, H(H(q(V, aa, Z), k), Y));
		return H(w(W, X), V)
	};
	var F = function(W, V, aa, Z, k, X, Y) {
		W = H(W, H(H(p(V, aa, Z), k), Y));
		return H(w(W, X), V)
	};
	var t = function(W, V, aa, Z, k, X, Y) {
		W = H(W, H(H(n(V, aa, Z), k), Y));
		return H(w(W, X), V)
	};
	var e = function(V) {
		var W;
		var d = V.length;
		var c = d + 8;
		var b = (c - (c % 64)) / 64;
		var x = (b + 1) * 16;
		var X = new Array(x - 1);
		var a = 0;
		var k = 0;
		while (k < d) {
			W = (k - (k % 4)) / 4;
			a = (k % 4) * 8;
			X[W] = (X[W] | (V.charCodeAt(k) << a));
			k++
		}
		W = (k - (k % 4)) / 4;
		a = (k % 4) * 8;
		X[W] = X[W] | (128 << a);
		X[x - 2] = d << 3;
		X[x - 1] = d >>> 29;
		return X
	};
	var s = function(d) {
		var a = "",
		b = "",
		k, c;
		for (c = 0; c <= 3; c++) {
			k = (d >>> (c * 8)) & 255;
			b = "0" + k.toString(16);
			a = a + b.substr(b.length - 2, 2)
		}
		return a
	};
	var E = [],
	L,
	h,
	G,
	v,
	g,
	U,
	T,
	S,
	R,
	O = 7,
	M = 12,
	J = 17,
	I = 22,
	B = 5,
	A = 9,
	z = 14,
	y = 20,
	o = 4,
	m = 11,
	l = 16,
	j = 23,
	Q = 6,
	P = 10,
	N = 15,
	K = 21;
	C = this.utf8_encode(C);
	E = e(C);
	U = 1732584193;
	T = 4023233417;
	S = 2562383102;
	R = 271733878;
	D = E.length;
	for (L = 0; L < D; L += 16) {
		h = U;
		G = T;
		v = S;
		g = R;
		U = u(U, T, S, R, E[L + 0], O, 3614090360);
		R = u(R, U, T, S, E[L + 1], M, 3905402710);
		S = u(S, R, U, T, E[L + 2], J, 606105819);
		T = u(T, S, R, U, E[L + 3], I, 3250441966);
		U = u(U, T, S, R, E[L + 4], O, 4118548399);
		R = u(R, U, T, S, E[L + 5], M, 1200080426);
		S = u(S, R, U, T, E[L + 6], J, 2821735955);
		T = u(T, S, R, U, E[L + 7], I, 4249261313);
		U = u(U, T, S, R, E[L + 8], O, 1770035416);
		R = u(R, U, T, S, E[L + 9], M, 2336552879);
		S = u(S, R, U, T, E[L + 10], J, 4294925233);
		T = u(T, S, R, U, E[L + 11], I, 2304563134);
		U = u(U, T, S, R, E[L + 12], O, 1804603682);
		R = u(R, U, T, S, E[L + 13], M, 4254626195);
		S = u(S, R, U, T, E[L + 14], J, 2792965006);
		T = u(T, S, R, U, E[L + 15], I, 1236535329);
		U = f(U, T, S, R, E[L + 1], B, 4129170786);
		R = f(R, U, T, S, E[L + 6], A, 3225465664);
		S = f(S, R, U, T, E[L + 11], z, 643717713);
		T = f(T, S, R, U, E[L + 0], y, 3921069994);
		U = f(U, T, S, R, E[L + 5], B, 3593408605);
		R = f(R, U, T, S, E[L + 10], A, 38016083);
		S = f(S, R, U, T, E[L + 15], z, 3634488961);
		T = f(T, S, R, U, E[L + 4], y, 3889429448);
		U = f(U, T, S, R, E[L + 9], B, 568446438);
		R = f(R, U, T, S, E[L + 14], A, 3275163606);
		S = f(S, R, U, T, E[L + 3], z, 4107603335);
		T = f(T, S, R, U, E[L + 8], y, 1163531501);
		U = f(U, T, S, R, E[L + 13], B, 2850285829);
		R = f(R, U, T, S, E[L + 2], A, 4243563512);
		S = f(S, R, U, T, E[L + 7], z, 1735328473);
		T = f(T, S, R, U, E[L + 12], y, 2368359562);
		U = F(U, T, S, R, E[L + 5], o, 4294588738);
		R = F(R, U, T, S, E[L + 8], m, 2272392833);
		S = F(S, R, U, T, E[L + 11], l, 1839030562);
		T = F(T, S, R, U, E[L + 14], j, 4259657740);
		U = F(U, T, S, R, E[L + 1], o, 2763975236);
		R = F(R, U, T, S, E[L + 4], m, 1272893353);
		S = F(S, R, U, T, E[L + 7], l, 4139469664);
		T = F(T, S, R, U, E[L + 10], j, 3200236656);
		U = F(U, T, S, R, E[L + 13], o, 681279174);
		R = F(R, U, T, S, E[L + 0], m, 3936430074);
		S = F(S, R, U, T, E[L + 3], l, 3572445317);
		T = F(T, S, R, U, E[L + 6], j, 76029189);
		U = F(U, T, S, R, E[L + 9], o, 3654602809);
		R = F(R, U, T, S, E[L + 12], m, 3873151461);
		S = F(S, R, U, T, E[L + 15], l, 530742520);
		T = F(T, S, R, U, E[L + 2], j, 3299628645);
		U = t(U, T, S, R, E[L + 0], Q, 4096336452);
		R = t(R, U, T, S, E[L + 7], P, 1126891415);
		S = t(S, R, U, T, E[L + 14], N, 2878612391);
		T = t(T, S, R, U, E[L + 5], K, 4237533241);
		U = t(U, T, S, R, E[L + 12], Q, 1700485571);
		R = t(R, U, T, S, E[L + 3], P, 2399980690);
		S = t(S, R, U, T, E[L + 10], N, 4293915773);
		T = t(T, S, R, U, E[L + 1], K, 2240044497);
		U = t(U, T, S, R, E[L + 8], Q, 1873313359);
		R = t(R, U, T, S, E[L + 15], P, 4264355552);
		S = t(S, R, U, T, E[L + 6], N, 2734768916);
		T = t(T, S, R, U, E[L + 13], K, 1309151649);
		U = t(U, T, S, R, E[L + 4], Q, 4149444226);
		R = t(R, U, T, S, E[L + 11], P, 3174756917);
		S = t(S, R, U, T, E[L + 2], N, 718787259);
		T = t(T, S, R, U, E[L + 9], K, 3951481745);
		U = H(U, h);
		T = H(T, G);
		S = H(S, v);
		R = H(R, g)
	}
	var i = s(U) + s(T) + s(S) + s(R);
	return i.toLowerCase()
};

/**
 * @returns 打印变量
 */
function log(arr){
	console.log(arr);
}


/**
 *
 * @param 字符串
 * @param 要去除的字符,默认为空格
 * @returns 去除两边空格
 */
function trimall(r, n) {
	var t = [" ", "\n", "\r", "\t", "\f", "\v", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", " ", "​", "\u2028", "\u2029", "　"].join(""),
	e = 0,
	i = 0;
	for (r += "", n && (t = (n + "").replace(/([[\]().?\/*{}+$^:])/g, "$1")), e = r.length, i = 0; i < e; i++) if ( - 1 === t.indexOf(r.charAt(i))) {
		r = r.substring(i);
		break
	}
	for (e = r.length, i = e - 1; i >= 0; i--) if ( - 1 === t.indexOf(r.charAt(i))) {
		r = r.substring(0, i + 1);
		break
	}
	return - 1 === t.indexOf(r.charAt(0)) ? r: ""
}
/**
 *
 * @param 字符串
 * @param 要去除的字符
 * @returns 去除右边空格
 */
function rtrim(e, r) {
	return r = r ? (r + "").replace(/([[\]().?\/*{}+$^:])/g, "\\$1") : " \\s ",
	(e + "").replace(new RegExp("[" + r + "]+$", "g"), "")
}

/**
 *
 * @param 字符串
 * @param 要去除的字符
 * @returns 去除左边空格
 */
function ltrim(e, r) {
	return r = r ? (r + "").replace(/([[\]().?\/*{}+$^:])/g, "$1") : " \\s ",
	(e + "").replace(new RegExp("^[" + r + "]+", "g"), "")
}

/**
 *
 * @param 字符串
 * @returns 删除多个空格只保留一个
 */
function strtrim(a){
	return a.replace(/\s+/g," ");
};

/**
 *str_replace("a","我","来自于a")
 * @param 要查找的字符
 * @param 要替换的字符
 * @param 字符串
 * @returns 字符串替换
 */
function str_replace(t, o, e, c) {
	var r = 0,
	l = 0,
	n = "",
	a = "",
	i = 0,
	p = 0,
	u = [].concat(t),
	f = [].concat(o),
	g = e,
	y = "[object Array]" === Object.prototype.toString.call(f),
	b = "[object Array]" === Object.prototype.toString.call(g);
	g = [].concat(g);
	var j = "undefined" != typeof window ? window: global;
	j.$locutus = j.$locutus || {};
	var v = j.$locutus;
	if (v.php = v.php || {},
	"object" == typeof t && "string" == typeof o) {
		for (n = o, o = [], r = 0; r < t.length; r += 1) o[r] = n;
		n = "",
		f = [].concat(o),
		y = "[object Array]" === Object.prototype.toString.call(f)
	}
	for (void 0 !== c && (c.value = 0), r = 0, i = g.length; r < i; r++) if ("" !== g[r]) for (l = 0, p = u.length; l < p; l++) n = g[r] + "",
	a = y ? void 0 !== f[l] ? f[l] : "": f[0],
	g[r] = n.split(u[l]).join(a),
	void 0 !== c && (c.value += n.split(u[l]).length - 1);
	return b ? g: g[0]
}

/**
 *
 * @param 字符串
 * @param 保留的标签
 * @returns 去除html标签
 */
function strip_tags(input, allowed) {
	allowed = (((allowed || "") + "").toLowerCase().match(/<[a-z][a-z0-9]*>/g) || []).join("");
	var tags = /<\/?([a-z][a-z0-9]*)\b[^>]*>/gi,
	commentsAndPhpTags = /<!--[\s\S]*?-->|<\?(?:php)?[\s\S]*?\?>/gi;
	return input.replace(commentsAndPhpTags, "").replace(tags,
	function($0, $1) {
		return allowed.indexOf("<" + $1.toLowerCase() + ">") > -1 ? $0: ""
	})
};

/**
 *
 * @param 字符串
 * @returns 计算字符串长度
 */
function strlen(t){
	var n=t+"";return n.length
}

/**
 * @param 字符串
 * @returns 转换大写
 */
function strtolower(t){
	return(t+"").toLowerCase()
}

/**
 * @param 字符串
 * @returns 转换小写
 */
function strtoupper(t){
	return(t+"").toUpperCase()
}

/**
 * @param 字符串
 * @returns 转换首字母大写
 */

function ucfirst(t){
	return t+="",t.charAt(0).toUpperCase()+t.substr(1)
}

/**
 * var1 =1;  var2 = 'vanvs'; c=compact('var1', 'var2');必须全局变量
 * @returns 变量组成数组
 */
function compact() {
	var t = "undefined" != typeof window ? window: global,
	o = {};
	return function n(r) {
		var e = 0,
		c = r.length,
		i = "";
		for (e = 0; e < c; e++) i = r[e],
		"[object Array]" === Object.prototype.toString.call(i) ? n(i) : void 0 !== t[i] && (o[i] = t[i]);
		return ! 0
	} (arguments),
	o
}

/**
 * explode(" ","我 哎 你")
 * @param 分割符号
 * @param 字符串
 * @returns 字符串转换成数组
 */
function explode(e, t, n) {
	if (arguments.length < 2 || void 0 === e || void 0 === t) return null;
	if ("" === e || !1 === e || null === e) return ! 1;
	if ("function" == typeof e || "object" == typeof e || "function" == typeof t || "object" == typeof t) return {
		0 : ""
	}; ! 0 === e && (e = "1"),
	e += "",
	t += "";
	var o = t.split(e);
	return void 0 === n ? o: (0 === n && (n = 1), n > 0 ? n >= o.length ? o: o.slice(0, n - 1).concat([o.slice(n - 1).join(e)]) : -n >= o.length ? [] : (o.splice(o.length + n), o))
}

/**
 *implode(",",[1,2,3])
 * @param 分隔符
 * @param 数组
 * @returns 数组转换字符串
 */
function implode(t, r) {
	var e = "",
	o = "",
	n = "";
	if (1 === arguments.length && (r = t, t = ""), "object" == typeof r) {
		if ("[object Array]" === Object.prototype.toString.call(r)) return r.join(t);
		for (e in r) o += n + r[e],
		n = t;
		return o
	}
	return r
}

/**
 *str2arr('1-2-3','-') str2arr([1,2,3],'-')
 * @returns 字符串与数组相互转换
 */
function str2arr() {
	var r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [1, 2],
	e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ",";
	return is_array(r) ? implode(e, r) : explode(e, r)
}

/**
 * json2str({a:1,b:"测试"})
 * @param json对象
 * @returns json对象转换字符串
 */
function json2str(str){
	return JSON.stringify(str);
}

/**
 * str2json("{\"a\":1,\"b\":\"测试\"}")
 * @param str
 * @returns json字符串转换对象
 */
function str2json(str){
	return JSON.parse(str);
}

/**
 * @param html字符串
 * @returns html转换实体
 */
function htmlencode(sStr) {
	var htmlspecialchars = function(e, E, T, _) {
		var r = 0,
		t = 0,
		a = !1; ("undefined" == typeof E || null === E) && (E = 2),
		e = e.toString(),
		_ !== !1 && (e = e.replace(/&/g, "&amp;")),
		e = e.replace(/</g, "&lt;").replace(/>/g, "&gt;");
		var N = {
			ENT_NOQUOTES: 0,
			ENT_HTML_QUOTE_SINGLE: 1,
			ENT_HTML_QUOTE_DOUBLE: 2,
			ENT_COMPAT: 2,
			ENT_QUOTES: 3,
			ENT_IGNORE: 4
		};
		if (0 === E && (a = !0), "number" != typeof E) {
			for (E = [].concat(E), t = 0; t < E.length; t++) 0 === N[E[t]] ? a = !0 : N[E[t]] && (r |= N[E[t]]);
			E = r
		}
		return E & N.ENT_HTML_QUOTE_SINGLE && (e = e.replace(/'/g, "&#039;")),
		a || (e = e.replace(/"/g, "&quot;")),
		e
	};
	return htmlspecialchars(sStr);
}

/**
 * @param html字符串
 * @returns html实体还原
 */
function htmldecode(sStr) {
	var htmlspecialchars_decode = function(e, E) {
		var T = 0,
		_ = 0,
		r = !1;
		"undefined" == typeof E && (E = 2),
		e = e.toString().replace(/&lt;/g, "<").replace(/&gt;/g, ">");
		var t = {
			ENT_NOQUOTES: 0,
			ENT_HTML_QUOTE_SINGLE: 1,
			ENT_HTML_QUOTE_DOUBLE: 2,
			ENT_COMPAT: 2,
			ENT_QUOTES: 3,
			ENT_IGNORE: 4
		};
		if (0 === E && (r = !0), "number" != typeof E) {
			for (E = [].concat(E), _ = 0; _ < E.length; _++) 0 === t[E[_]] ? r = !0 : t[E[_]] && (T |= t[E[_]]);
			E = T
		}
		return E & t.ENT_HTML_QUOTE_SINGLE && (e = e.replace(/&#0*39;/g, "'")),
		r || (e = e.replace(/&quot;/g, '"')),
		e = e.replace(/&amp;/g, "&")
	};
	return htmlspecialchars_decode(sStr)
}

/**
 * preg_match('a','abc') true
 * @param 正则
 * @param 匹配字符
 * @returns 正则匹配是否存在
 */
function preg_match(e,t){
	return new RegExp(e).test(t)
}

/**
 * preg_replace(/N/,"32","分数是N分")
 * @param 正则
 * @param 替换的内容
 * @param 字符串
 * @param 次数
 * @returns 正则替换
 */
function preg_replace(pattern, replacement, subject, limit) {
	if (typeof limit === 'undefined') limit = -1;
	if (subject.match(eval(pattern))) {
		if (limit == -1) {
			return subject.replace(eval(pattern + 'g'), replacement);
		} else {
			for (x = 0; x < limit; x++) {
				subject = subject.replace(eval(pattern), replacement);
			}
			return subject;
		}
	} else {
		return subject;
	}
}

/**
 * @param base64编码
 * @returns base64还原
 */
function base64_decode(n) {
	var r = function(n) {
		return decodeURIComponent(n.split("").map(function(n) {
			return "%" + ("00" + n.charCodeAt(0).toString(16)).slice( - 2)
		}).join(""))
	};
	if ("undefined" == typeof window) return new Buffer(n, "base64").toString("utf-8");
	if (void 0 !== window.atob) return r(window.atob(n));
	var e, t, o, i, d, f, a, c, u = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
	h = 0,
	w = 0,
	C = "",
	g = [];
	if (!n) return n;
	n += "";
	do {
		i = u.indexOf(n.charAt(h++)), d = u.indexOf(n.charAt(h++)), f = u.indexOf(n.charAt(h++)), a = u.indexOf(n.charAt(h++)), c = i << 18 | d << 12 | f << 6 | a, e = c >> 16 & 255, t = c >> 8 & 255, o = 255 & c, g[w++] = 64 === f ? String.fromCharCode(e) : 64 === a ? String.fromCharCode(e, t) : String.fromCharCode(e, t, o)
	} while ( h < n . length );
	return C = g.join(""),
	r(C.replace(/\0+$/, ""))
}

/**
 * @param 字符串
 * @returns base64编码
 */
function base64_encode(e) {
	var r = function(e) {
		return encodeURIComponent(e).replace(/%([0-9A-F]{2})/g,
		function(e, r) {
			return String.fromCharCode("0x" + r)
		})
	};
	if ("undefined" == typeof window) return new Buffer(e).toString("base64");
	if (void 0 !== window.btoa) return window.btoa(r(e));
	var n, t, o, i, a, c, d, f, h = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
	u = 0,
	w = 0,
	A = "",
	l = [];
	if (!e) return e;
	e = r(e);
	do {
		n = e.charCodeAt(u++), t = e.charCodeAt(u++), o = e.charCodeAt(u++), f = n << 16 | t << 8 | o, i = f >> 18 & 63, a = f >> 12 & 63, c = f >> 6 & 63, d = 63 & f, l[w++] = h.charAt(i) + h.charAt(a) + h.charAt(c) + h.charAt(d)
	} while ( u < e . length );
	A = l.join("");
	var C = e.length % 3;
	return (C ? A.slice(0, C - 3) : A) + "===".slice(C || 3)
}

/**
*  @param 字符串
 * @returns URL编码
 */
function urlencode(e) {
	return e += "",
	encodeURIComponent(e).replace(/!/g, "%21").replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/\*/g, "%2A").replace(/~/g, "%7E").replace(/%20/g, "+")
}

/**
 *
 * @param 字符串
 * @returns  URL解码
 */
function urldecode(e) {
	return decodeURIComponent((e + "").replace(/%(?![\da-f]{2})/gi,
	function() {
		return "%25"
	}).replace(/\+/g, "%20"))
}

/**
 * @returns unicode解码表情中文
 */
function unicode_decode(e) {
	return e = e.replace(/\\/g, "%"),
	unescape(e)
}

/**
 * @param 字符串
 * @param 是否中文也编码
 * @returns unicode编码中文表情
 */
function unicode_encode(n) {
	if (1 == (arguments.length > 1 && void 0 !== arguments[1] && arguments[1])) {
		for (var r = [], t = 0; t < n.length; t++) r[t] = ("00" + n.charCodeAt(t).toString(16)).slice( - 4);
		return "\\u" + r.join("\\u")
	}
	var e = function(n) {
		for (var r = [], t = 0; t < n.length; t++) r[t] = ("00" + n.charCodeAt(t).toString(16)).slice( - 4);
		return "\\u" + r.join("\\u")
	},
	u = /[\ud800-\udbff][\udc00-\udfff]/g;
	return n = n.replace(u,
	function(n) {
		return 2 === n.length ? e(n) : n
	})
}

/**
 * @param 字符串 emoji_encode("😋😘我们")
 * @returns 编码emoji
 */
function emoji_encode(e) {
	var n = /[\ud800-\udbff][\udc00-\udfff]/g;
	return e = e.replace(n,
	function(e) {
		var n, r;
		return 2 === e.length ? (n = e.charCodeAt(0), r = e.charCodeAt(1), "&#" + (1024 * (n - 55296) + 65536 + r - 56320) + ";") : e
	})
}

/**
 * emoji_decode("&#128523;&#128536;我们")
 * @param 字符串
 * @returns 解码emoji仅js中需要
 */
function emoji_decode(e) {
	var n = /\&#.*?;/g;
	return e.replace(n,
	function(e) {
		var n, r, t;
		return 9 == e.length ? (t = parseInt(e.match(/[0-9]+/g)), n = Math.floor((t - 65536) / 1024) + 55296, r = (t - 65536) % 1024 + 56320, unescape("%u" + n.toString(16) + "%u" + r.toString(16))) : e
	})
}

/**
 *base_convert(1234,10,2)10进制转2进制
 * @param 数字
 * @param 原进制
 * @param 新进制
 * @returns 任意进制转换
 */
function base_convert(n, t, r) {
	return parseInt(n + "", 0 | t).toString(0 | r)
}

/**
 *number_format('150.456', 2, '.', ',')
 * @param 数字
 * @param 保留小数位数
 * @param 小数点显示符号
 * @param 千分位符号
 * @returns 格式化数字
 */
function number_format(e, n, t, i) {
	e = (e + "").replace(/[^0-9+\-Ee.]/g, "");
	var r = isFinite( + e) ? +e: 0,
	o = isFinite( + n) ? Math.abs(n) : 0,
	a = void 0 === i ? ",": i,
	d = void 0 === t ? ".": t,
	u = "";
	return u = (o ?
	function(e, n) {
		if ( - 1 === ("" + e).indexOf("e")) return + (Math.round(e + "e+" + n) + "e-" + n);
		var t = ("" + e).split("e"),
		i = "";
		return + t[1] + n > 0 && (i = "+"),
		( + (Math.round( + t[0] + "e" + i + ( + t[1] + n)) + "e-" + n)).toFixed(n)
	} (r, o).toString() : "" + Math.round(r)).split("."),
	u[0].length > 3 && (u[0] = u[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, a)),
	(u[1] || "").length < o && (u[1] = u[1] || "", u[1] += new Array(o - u[1].length + 1).join("0")),
	u.join(d)
}

/**
 * 可以不要参数
 * @param 最小
 * @param 最大
 * @returns 生成更好随机数
 */
function mt_rand(r, e) {
	var n = arguments.length;
	if (0 === n) r = 0,
	e = 2147483647;
	else {
		if (1 === n) throw new Error("Warning: mt_rand() expects exactly 2 parameters, 1 given");
		r = parseInt(r, 10),
		e = parseInt(e, 10)
	}
	return Math.floor(Math.random() * (e - r + 1)) + r
}

/**
 * 可以不要参数
 * @param 最小
 * @param 最大
 * @returns 生成随机数
 */
function rand(r, e) {
	var n = arguments.length;
	if (0 === n) r = 0,
	e = 2147483647;
	else if (1 === n) throw new Error("Warning: rand() expects exactly 2 parameters, 1 given");
	return Math.floor(Math.random() * (e - r + 1)) + r
}

/**
 *
 * @param 数字
 * @param 保留位数
 * @returns 四舍五入
 */
function round(a, r, _) {
	var e, t, o, D;
	if (r |= 0, e = Math.pow(10, r), a *= e, D = a > 0 | -(a < 0), o = a % 1 == .5 * D, t = Math.floor(a), o) switch (_) {
	case "PHP_ROUND_HALF_DOWN":
		a = t + (D < 0);
		break;
	case "PHP_ROUND_HALF_EVEN":
		a = t + t % 2 * D;
		break;
	case "PHP_ROUND_HALF_ODD":
		a = t + !(t % 2);
		break;
	default:
		a = t + (D > 0)
	}
	return (o ? a: Math.round(a)) / e
}

/**
 *strcut("我爱中国人",4,"...")
 * @param 字符串
 * @param 长度中文汉字算两个
 * @param 显示符号
 * @returns 字符串截取
 */
function strcut(str, iMaxBytes, sSuffix) {
	if (isNaN(iMaxBytes)) {
		return str
	}
	if (strlen(str) <= iMaxBytes) {
		return str
	}
	var i = 0,
	bytes = 0;
	for (; i < str.length && bytes < iMaxBytes; ++i, ++bytes) {
		if (str.charCodeAt(i) > 255) {++bytes
		}
	}
	sSuffix = sSuffix || "";
	return (bytes - iMaxBytes == 1 ? str.substr(0, i - 1) : str.substr(0, i)) + sSuffix
}

/**
 * @param 字符串
 * @param 子字符串
 * @returns 查找字符串
 */
function strfind(string, find) {
	return !(string.indexOf(find)=== -1);
}

/**
 * date_eq('2019-10-22','2019-10-21') true
 * @param 前日期
 * @param 后日期
 * @returns 判断日期是否前边大于后边
 */
function date_eq(strDate1, strDate2) {
	var date1 = new Date(strDate1.replace(/\-/g, "\/"));
	var date2 = new Date(strDate2.replace(/\-/g, "\/"));
	if ((date1 - date2) >= 0) {
		return true;
	} else {
		return false;
	}
}

/**
 * @param str1
 * @param str2
 * @returns 判断两个字符串是否相等
 */
function is_eq(str1, str2) {
	if (str1 == str2) {
		return (true)
	} else {
		return (false)
	}
}

/**
 *
 * @param num
 * @returns 判断是否数字
 */
function is_num(num) {
	var reg = new RegExp("^[0-9]*$");
	return reg.test(num)
}

/**
 *
 * @param num
 * @returns 判断是否手机号
 */
function is_phone(num) {
	var reg = /^1\d{10}$/;
	return reg.test(num)
}

/**
 *
 * @param num
 * @returns 判断是否QQ
 */
function is_qq(num) {
	var reg = /^[1-utf8_decode]{1}\d{4,11}$/;
	return reg.test(num)
}

/**
 *
 * @param num
 * @returns 判断是否邮箱
 */
function is_email(num) {
	var reg = /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;
	return reg.test(num)
}

/**
 *
 * @param num
 * @returns 判断是否身份证
 */
function is_id(num) {
	var reg = /^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{4}$/;
	return reg.test(num)
}

/**
 *
 * @param num
 * @returns 判断是否中文
 */
function is_chinese(num) {
	var reg = /[\u4e00-\u9fa5]/g;
	return reg.test(num)
}

/**
 * @param num 数字字母组成,下划钱字母开头
 * @returns 判断是否符合注册用户名
 */
function is_reg(num){
	var reg=/^([a-zA-z_]{1})([\w]*)$/g;
	return reg.test(num)
}

/**
 *
 * @param str
 * @returns 判断是否电话
 */
function is_tel(str){
	var reg=/^[+]{0,1}(\d){1,3}[ ]?([-]?((\d)|[ ]){1,12})+$/;
	return reg.test(str)
}

/**
 *
 * @param strIP
 * @returns 判断是否是IP
 */
function is_ip(strIP) {
	if (isNull(strIP)) {
		return false
	}
	var re = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/g;
	if (re.test(strIP)) {
		if (RegExp.$1 < 256 && RegExp.$2 < 256 && RegExp.$3 < 256 && RegExp.$4 < 256) {
			return true
		}
	}
	return false
}

/**
 *
 * @param str
 * @returns 判断是否邮编
 */
function is_zipcode(str){
	var reg=/^(\d){6}$/;
	return reg.test(str)
}

/**
 *
 * @param str
 * @returns 判断是否英文
 */
function is_english(str){
	var reg=/^[A-Za-z]+$/;
	return reg.test(str)
}

/**
 *
 * @param str
 * @returns 判断是否是URL
 */
function is_url(url){ 
	var strRegex =/(http|ftp|https):\/\/[\w\-_]+(\.[\w\-_]+)+([\w\-\.,@?^=%&:/~\+#]*[\w\-\@?^=%&/~\+#])?/;
	var re = new RegExp(strRegex);
	return re.test(url);
}

/**
 *
 * @param 整数
 * @param 最小
 * @param 最大
 * @returns 判断是否在两个整数内
 */
function in_int(n, iMin, iMax) {
	if (!isFinite(n)) {
		return false
	}
	if (!/^[+-]?\d+$/.test(n)) {
		return false
	}
	if (iMin != undefined && parseInt(n) < parseInt(iMin)) {
		return false
	}
	if (iMax != undefined && parseInt(n) > parseInt(iMax)) {
		return false
	}
	return true
}

/**
 *
 * @param 浮点数
 * @param 最小
 * @param 最大
 * @returns 判断是否在两个浮点数之内
 */
function in_float(n, fMin, fMax) {
	if (!isFinite(n)) {
		return false
	}
	if (fMin != undefined && parseFloat(n) < parseFloat(fMin)) {
		return false
	}
	if (fMax != undefined && parseFloat(n) > parseFloat(fMax)) {
		return false
	}
	return true
}

/**
 *
 * @param url
 * @returns 判断是否http
 */
function is_http(url) {
	if (url.indexOf("http://") === -1 && url.indexOf("https://") === -1) {
		return false
	}
	return true
}

/**
 *
 * @param 数字
 * @returns 判断是否金额
 */
function is_money(n) {
	return !! /(^[1-9]([0-9]+)?(\.[0-9]{1,2})?$)|(^(0){1}$)|(^[0-9]\.[0-9]([0-9])?$)/.test(n)
}

/**
 *
 * @param 0未知 1男 2女
 * @returns 返回性别名称
 */
function sex(sex = 0) {
	const arr = ['未知', '男', '女'];
	return arr[sex];
}

/**
 * @param 字符
 * @returns 隐藏银行号码
 */
function hidebank(s = "6217995510035399947") {
	return s.replace(/^(\d{8})\d+(\d{4})$/, "$1*******$2");
}

/**
 * @param 字符串
 * @returns 隐藏手机号中间四位
 */
function hidephone(s = "18291447788") {
	return s.replace(/^(\d{3})\d+(\d{4})$/, "$1****$2");
}

/**
 *
 * @param css代码
 * @returns 添加css代码
 */
function addcss(e) {
	var t = document.createElement("style"),
	d = document.head || document.getElementsByTagName("head")[0];
	if (t.type = "text/css", t.styleSheet) {
		var a = function() {
			try {
				t.styleSheet.cssText = e
			} catch(e) {}
		};
		t.styleSheet.disabled ? setTimeout(a, 10) : a()
	} else {
		var s = document.createTextNode(e);
		t.appendChild(s)
	}
	d.appendChild(t)
}

/**
 * @param js代码
 * @returns 添加js代码
 */
function addjs(t) {
	var e = document.createElement("script");
	e.type = "text/javascript";
	try {
		e.appendChild(document.createTextNode(t))
	} catch(d) {
		e.text = t
	}
	document.head.appendChild(e)
}

/**
 *
 * @param js文件路径
 * @param 回调函数
 * @returns 加载js支持回调
 */
function loadjs(e, a) {
	var t = document.createElement("script");
	t.src = e,
	t.onload = function() {
		var e = t.readyState && "complete" != t.readyState && "loaded" != t.readyState;
		a && a(!e)
	},
	document.head.appendChild(t)
}

/**
 *
 * @param css路径
 * @param 回调函数
 * @returns 加载css支持回调
 */
function loadcss(e, n) {
	var t = document.createElement("link");
	t.rel = "stylesheet",
	t.type = "text/css",
	t.onerror = function() {
		n(!1)
	},
	t.onload = function() {
		n(!0)
	},
	t.href = e,
	document.head.appendChild(t)
}

/**
 *
 * @returns 当前域名主机
 */
function gethost(){
	return window.location.protocol+"//"+window.location.host;
}


/* 生成select控件数据 
obj : josn对象
txt : 绑定select text值 的字段名
values ： 绑定select value 值的 字段名
*/
function Select_Bind(obj, text, values) {
    try {
        var Html = "";
        if (obj.length > 0) {

            /* 表数据绑定 */
            for (var i = 0; i < obj.length; i++) {
                //for (var keys in obj[i]) {
                    Html += " <option value ='" + obj[i][values] + "'>" + obj[i][text] + "</option> ";
                //}
            }
        }
        return Html;
    }
    catch (e) {
        alert(e);
    }
}

/* json对象转json字符串 */
function ObjJson(obj) {
    var S = [];
    for (var i in obj) {
        obj[i] = typeof obj[i] == 'string' ? '"' + obj[i] + '"' : (typeof obj[i] == 'object' ? json2str(obj[i]) : obj[i]);
        S.push('"' + i + '"' + ':' + obj[i]);
    }
    return '{' + S.join(',') + '}';
}

/* checkbox全选反选 
z:主checkbox
f:副checkbox
*/
function CheckBoxAll(z, f) {
    var checkbox = document.getElementById(z);
    var objs = document.getElementsByName(f);

    if (checkbox.checked) {
        //选中了 
        for (var i = 0; i < objs.length; i++) {
            var obj = objs[i];
            obj.checked = true;
        }
    } else {
        //没选中 
        for (var i = 0; i < objs.length; i++) {
            var obj = objs[i];
            obj.checked = false;
        }
    }
}

/* 根据 选中 CheckBox 获取表单值
ckname:需要获取的 checkbox name
name: 需要批量获取的字段
*/
function CheckData(ckname,name) {
    var text = "";
    var values = "";
    $("input[name=" + ckname + "]").each(function () {
        if ($(this).attr("checked")) {
            text += $(this).val() + ",";
        }
    });
    if (text.length > 0) {
        text = text.substring(0, text.length - 1);
        var textarry = text.split(',');

        for (var i = 0; i < textarry.length; i++) {
            values += $("#" + name + "_" + textarry[i] + "").text() + ",";
        }
    }

    if (values.length > 0) {
        values = values.substring(0, values.length - 1);
    }

    return values;
}

/* 批量获取 CheckBox  value值
ckname:需要获取的 checkbox name
*/
function CheckList(ckname) {
    var text = "";
    var objs = document.getElementsByName(ckname);
    for (var i = 0; i < objs.length; i++) {
        var obj = objs[i];
        if (obj.checked) {
            text += obj.value + ",";
        }
    }
    if (text.length > 0) {
        text = text.substring(0, text.length - 1);
    }
    return text;
}


/* string  转json数组 */
function Idjosin(name,idarry) {
    var jsonid = "[";
    var jsonarry = idarry.split(',');
    for (var i = 0; i < jsonarry.length; i++) {
        jsonid += "{";
        jsonid += "\"" + name + "\":" + "\"" + jsonarry[i] + "\"";
        jsonid += "},";
    }
    if (jsonid.length > 0) {
        jsonid = jsonid.substring(0, jsonid.length - 1);
    }

    return jsonid + "]";
}




/* 获取url 参数值 */
function GetQueryString(name) {
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
    var r = window.location.search.substr(1).match(reg);
    if (r != null) return unescape(r[2]);
    return null;
}


//转义html标签
function HtmlEncode(text) {
  return text
    .replace(/&/g, "&")
    .replace(/\"/g, '"')
    .replace(/</g, "<")
    .replace(/>/g, ">");
}

// 加入收藏夹
function addFavorite(sURL, sTitle) {
  try {
    window.external.addFavorite(sURL, sTitle);
  } catch (e) {
    try {
      window.sidebar.addPanel(sTitle, sURL, "");
    } catch (e) {
      alert("加入收藏失败，请使用Ctrl+D进行添加");
    }
  }
}

// 获取页面高度
function getPageHeight() {
  var g = document,
    a = g.body,
    f = g.documentElement,
    d = g.compatMode == "BackCompat" ? a : g.documentElement;
  return Math.max(f.scrollHeight, a.scrollHeight, d.clientHeight);
}

// 获取页面scrollLeft
function getPageScrollLeft() {
  var a = document;
  return a.documentElement.scrollLeft || a.body.scrollLeft;
}

// 获取页面scrollTop
function getPageScrollTop() {
  var a = document;
  return a.documentElement.scrollTop || a.body.scrollTop;
}




/* ==========================================================================
  封装layer
 ========================================================================== */

/**
 * layer 提示框
 * @message 内容
 * @icon -1:无; 0:警告; 1:成功; 2:错误; 3:疑问; 4:锁; 5:不笑; 6:笑
 * @time 时间
 * @func 回调函数   **()
 */
// function layerMsg(message, icon, time, func) {	
// 	layer.ready(function(){
// 		var index = layer.msg(message, {
// 			icon: icon || -1,
// 			time: time || 5000,
// 			func: func || false,		
// 		},
// 		function() {
// 			if (func != false) {
// 				var f = eval(func);
// 			}
// 		});
// 	});	
// }

// /**
//  * layer 提示框按钮
//  * @message 内容
//  * @icon -1:无; 0:警告; 1:成功; 2:错误; 3:疑问; 4:锁; 5:不笑; 6:笑
//  * @func 回调函数   **()
//  * @btn 按钮   ['**', '**']
//  * @time 时间
//  */
// function layerMsgbtn(message, icon , func, btn, time) {	
// 	var index = layer.msg(message, {
// 		icon: icon || -1,
// 		btn: btn || ['确定', '取消'],
// 		time: time || 0,
// 		func: func || false,		
// 		yes: function() {
// 			if (func != false) {
// 				var f = eval(func);
// 				layer.close(index);
// 			} else {
// 				layer.close(index);
// 			}
// 		}
// 	});
// }

// /**
//  * layer 普通信息框
//  * @title 标题
//  * @content 内容
//  * @icon -1:无; 0:警告; 1:成功; 2:错误; 3:疑问; 4:锁; 5:不笑; 6:笑
//  * @func 回调函数   **()
//  * @time 时间
//  */
// function layerAlert(content, title, icon, func, time) {	
// 	layer.ready(function(){
// 		var index = layer.alert(content, {
// 			icon: icon || -1,
// 			title: title || '信息',
// 			time: time || 0,
// 			func: func || false,
// 		},
// 		function(index) {
// 			if (func != false) {
// 				var f = eval(func);
// 				layer.close(index);
// 			} else {
// 				layer.close(index);
// 			}
// 		});
// 	});	
// }

// /**
//  * layer 询问框
//  * @title 标题
//  * @content 内容
//  * @icon -1:无; 0:警告; 1:成功; 2:错误; 3:疑问; 4:锁; 5:不笑; 6:笑
//  * @yes 回调成功函数   **()
//  * @no 回调取消函数   **()
//  * @time 时间
//  */
// function layerConfirm(content, title, icon, yes, no, time) {	
// 	layer.ready(function(){
// 		var index = layer.confirm(content, {
// 			icon: icon || -1,
// 			title: title || '信息',
// 			time: time || 0,
// 			yes: yes || false,
// 			no: no || false,
// 		},
// 		function(index) {
// 			if (yes != false) {
// 				var f = eval(yes);
// 				layer.close(index);
// 			} else {
// 				layer.close(index);
// 			}
// 		},
// 		function(index) {
// 			if (no != false) {
// 				var f = eval(no);
// 				layer.close(index);
// 			} else {
// 				layer.close(index);
// 			}
// 		});
// 	});	
// }

// /**
//  * layer 加载层
//  * @icon 1:少; 2:多; 3:横
//  * @time 时间
//  */
// function layerLoad(icon, time) {	
// 	layer.ready(function(){		
// 		var index = layer.load(icon, {
// 			time: time		
// 		});
// 	});
// }

// /**
//  * layer tips层
//  * @id 绑定id #**
//  * @content 内容
//  * @tips 1:上; 2:右; 3:下; 4:左
//  * @color 颜色 
//  * @time 时间
//  */
// function layerTips(id, content, tips, color ,time) {	
// 	layer.ready(function(){
// 		layer.tips(content, id, {
// 			color:color || '#000000',
// 			tips: [tips, color],
// 			tipsMore: true,
// 			time: time || 3000,
// 		});
// 	});	
// }

// /**
//  * layer 输入层
//  * @formType 0:文本; 1:密码; 2:多行文本
//  * @title 标题
//  * @value 输入值
//  * @func 回调函数   **()
//  * @area 大小 ['width','height']
//  */
// function layerPrompt(formType, title, value, func, area) {	
// 	layer.ready(function(){
// 		var index = layer.prompt({
// 			formType: formType || 0,
// 			value: value || '',
// 			title: title || '信息',
// 			func: func || false,			
// 			area: area,
// 		},
// 		function(value, index, elem) {
// 			console.log(value);
// 			if (func != false) {
// 				var f = eval(func);
// 				layer.close(index);
// 			} else {
// 				layer.close(index);
// 			}
// 		});
// 	});	
// }

// /**
//  * layer iframe
//  * @width 宽
//  * @height 高
//  * @title 标题
//  * @url url链接
//  */
// function layerFrame(width, height, title, url, maxmin){	
// 	layer.ready(function(){
// 	 	var index = layer.open({
// 	  	type: 2,
// 	  	title: title,
// 	  	shadeClose: true,
// 	  	shade: 0.8,
// 	  	area: [width, height],
// 	  	content:url || '信息',
// 	  	maxmin: maxmin || false,
// 	 });
//  });
// }

// /**
//  * layer 提示成功
//  * @message 内容
//  * @title 标题
//  * @time 时间
//  * @func 回调函数   **()
//  */
// function layerSuccess(message, title, time, func) {	
// 	layer.ready(function(){					
// 		if (typeof(title) == "undefined" || title == false || title.trim() == 0 || title.trim() == '') {
// 			title = '信息';
// 		}
// 		layer.open({
// 			type: 0,
// 			icon: 1,
// 			title: title,
// 			content: message,
// 			time: time || 0,
// 			func: func || false,	
// 			yes: function(index) {
// 				if (func != false) {
// 					var f = eval(func);
// 					layer.close(index);
// 				} else {
// 					layer.close(index);
// 				}
// 			},
// 			cancel: function(index, layero) {
// 				layer.close(index);
// 			},
// 		});
// 	});
// }

// /**
//  * layer 提示失败
//  * @message 内容
//  * @title 标题
//  * @time 时间
//  * @func 回调函数   **()
//  */
// function layerError(message, title, time, func) {	
// 	layer.ready(function(){					
// 		if (typeof(title) == "undefined" || title == false || title.trim() == 0 || title.trim() == '') {
// 			title = '错误提示';
// 		}
// 		layer.open({
// 			type: 0,
// 			icon: 2,
// 			title: title,
// 			content: message,
// 			time: time || 0,
// 			func: func || false,	
// 			yes: function(index) {
// 				if (func != false) {
// 					var f = eval(func);
// 					layer.close(index);
// 				} else {
// 					layer.close(index);
// 				}
// 			},
// 			cancel: function(index, layero) {
// 				layer.close(index);
// 			},
// 		});
// 	});
// }

// /**
//  * layer 疑问提示
//  * @message 内容
//  * @title 标题
//  * @time 时间
//  * @func 回调函数   **()
//  */
// function layerInfo(message, title, time, func) {	
// 	layer.ready(function(){					
// 		if (typeof(title) == "undefined" || title == false || title.trim() == 0 || title.trim() == '') {
// 			title = '信息提示';
// 		}
// 		layer.open({
// 			type: 0,
// 			icon: 0,
// 			title: title,
// 			content: message,
// 			time: time || 0,
// 			func: func || false,	
// 			yes: function(index) {
// 				if (func != false) {
// 					var f = eval(func);
// 					layer.close(index);
// 				} else {
// 					layer.close(index);
// 				}
// 			},
// 			cancel: function(index, layero) {
// 				layer.close(index);
// 			},
// 		});
// 	});
// }

// /**
//  * layer 警告提示
//  * @message 内容
//  * @title 标题
//  * @time 时间
//  * @func 回调函数   **()
//  */
// function layerWarming(message, title, time, func) {	
// 	layer.ready(function(){					
// 		if (typeof(title) == "undefined" || title == false || title.trim() == 0 || title.trim() == '') {
// 			title = '警告提示';
// 		}
// 		layer.open({
// 			type: 0,
// 			icon: 5,
// 			title: title,
// 			content: message,
// 			time: time || 0,
// 			func: func || false,	
// 			yes: function(index) {
// 				if (func != false) {
// 					var f = eval(func);
// 					layer.close(index);
// 				} else {
// 					layer.close(index);
// 				}
// 			},
// 			cancel: function(index, layero) {
// 				layer.close(index);
// 			},
// 		});
// 	});
// }

/* ==========================================================================
  封装laydate
 ========================================================================== */

//$(function() {  
//	//日历
//	//同时绑定多个
//	//年
//	lay('.laydate-year-item').each(function(){
//    laydate.render({
//      elem: this
//      ,trigger: 'click'
//	    ,type: 'year'
//     });
//  });
//	
//	//月
//	lay('.laydate-month-item').each(function(){
//    laydate.render({
//      elem: this
//      ,trigger: 'click'
//	    ,type: 'month'
//     });
//  });
//	
//	//日
//	lay('.laydate-date-item').each(function(){
//    laydate.render({
//      elem: this
//      ,trigger: 'click'
//	    ,type: 'date'
//     });
//  });
//	
//	//时间
//	lay('.laydate-time-item').each(function(){
//    laydate.render({
//      elem: this
//      ,trigger: 'click'
//	    ,type: 'time'
//     });
//  });
//	
//	//日期时间
//	lay('.laydate-datetime-item').each(function(){
//    laydate.render({
//      elem: this
//      ,trigger: 'click'
//	    ,type: 'datetime'
//		,format: 'yyyy-MM-dd HH:mm:ss'
//     });
//  });
//	//同时绑定多个end
//	
//	
//	//单个日期时间	
//  //开始年
//	laydate.render({
//	  elem: '.laydate-year'
//	  ,type: 'year'	  
//	});
//	
//	//结束年
//	laydate.render({
//	  elem: '.laydate-year2'
//	  ,type: 'year'	  
//	});
//	
//	
//	//开始月
//	laydate.render({
//	  elem: '.laydate-month'
//	  ,type: 'month'
//	});
//	
//	//结束月
//	laydate.render({
//	  elem: '.laydate-month2'
//	  ,type: 'month'
//	});
//	
//	
//	//开始日期
//	laydate.render({
//	  elem: '.laydate-date'
//	  ,type: 'date'	  
//	});
//	
//	//结束日期
//	laydate.render({
//	  elem: '.laydate-date2'
//	  ,type: 'date'
//	});
//	
//	//开始时间
//	laydate.render({
//	  elem: '.laydate-time'
//	  ,type: 'time'
//	  //,format: 'yyyy-MM-dd HH:mm:ss'
//	  ,format: 'HH'
//	});
//	
//	//结束时间
//	laydate.render({
//	  elem: '.laydate-time2'
//	  ,type: 'time'
//	  ,format: 'yyyy-MM-dd HH:mm:ss'
//	});
//	
//	
//	//开始日期时间
//	laydate.render({
//	  elem: '.laydate-datetime'
//	  ,type: 'datetime'
//	  ,format: 'yyyy-MM-dd HH:mm:ss'
//	});
//	
//	//结束日期时间
//	laydate.render({
//	  elem: '.laydate-datetime2'
//	  ,type: 'datetime'
//	  ,format: 'yyyy-MM-dd HH:mm:ss'	  
//	});
//	
//	
//	//年范围
//	laydate.render({
//    elem: '.laydate-year-range'
//    ,type: 'year'
//    ,range: true
//  });
//	
//	//年月范围
//	laydate.render({
//    elem: '.laydate-month-range'
//    ,type: 'month'
//    ,range: true
//  });
//	
//	//日期范围
//	laydate.render({
//    elem: '.laydate-date-range'
//    ,type: 'date'
//    ,range: true
//  });
//	
//	//时间范围
//	laydate.render({
//    elem: '.laydate-time-range'
//    ,type: 'time'
//    ,range: true
//  });
//	
//	//日期时间范围
//	laydate.render({
//    elem: '.laydate-datetime-range'
//    ,type: 'datetime'
//    ,range: true
//  });	
//	
//	
//	//点击触发
//	laydate.render({
//	   elem: '.laydate-date-click'
//	   ,eventElem: '.laydate-date-clicka'
//	   ,type: 'date'
//	   ,trigger: 'click'
//	   ,showBottom: false //底部不出现
//  });
//	//日历end
//	
//}); 
//


/* ==========================================================================
  判定验证
 ========================================================================== */

//判断微信游览器
function isWeiXin(){
    var wx = window.navigator.userAgent.toLowerCase();
    if(wx.match(/MicroMessenger/i) == 'micromessenger'){
        return true;
    }else{
        return false;
    }
}

//判断钉钉游览器
function isDingTalk(){
    var dd = window.navigator.userAgent.toLowerCase();
    if(dd.match(/DingTalk/i) == "dingtalk"){
        return true;
    }else{
        return false;
    }    
}

//判断QQ游览器
function isQQ(){
    var qq = window.navigator.userAgent.toLowerCase();
    if(qq.match(/QQ/i)=='qq'){
        return true;
    }else{
        return false;
    }    
}

// 判断是否安卓移动设备访问
function isAndroidMobileDevice() {
  return /android/i.test(navigator.userAgent.toLowerCase());
}

// 判断是否苹果移动设备访问
function isAppleMobileDevice() {
  return /iphone|ipod|ipad|Macintosh/i.test(navigator.userAgent.toLowerCase());
}

// 判断是否是移动设备访问
function isMobileUserAgent() {
  return /iphone|ipod|android.*mobile|windows.*phone|blackberry.*mobile/i.test(
    window.navigator.userAgent.toLowerCase()
  );
}


// 判断吗是否手机号码
function isMobileNumber(e) {
  var i =
      "134,135,136,137,138,139,150,151,152,157,158,159,187,188,147,182,183,184,178",
    n = "130,131,132,155,156,185,186,145,176",
    a = "133,153,180,181,189,177,173,170",
    o = e || "",
    r = o.substring(0, 3),
    d = o.substring(0, 4),
    s =
      !!/^1\d{10}$/.test(o) &&
      (n.indexOf(r) >= 0
        ? "联通"
        : a.indexOf(r) >= 0
        ? "电信"
        : "1349" == d
        ? "电信"
        : i.indexOf(r) >= 0
        ? "移动"
        : "未知");
  return s;
}

/*邮箱验证 */
function isEmail(str) {
    var reg = /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(.[a-zA-Z0-9_-])+/;
    return reg.test(str)
}

/*身份证验证 */
function isSfz(str) {
    var reg = /^\d{15}|\d{}18$ /;
    return reg.test(str);
}

// 校验是否为中国大陆第二代居民身份证
function isIDCard(str){
    return /^[1-9][0-9]{5}(18|19|(2[0-9]))[0-9]{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)[0-9]{3}[0-9Xx]$/.test(str);
}

/*手机验证 */
function isSj(str) {
    if (str.length != 11) {
        return false;
    }
    if (str.substring(0, 1) != "1") {
        return false;
    }
    return true;
}

/*电话验证 */
function isDh(str) {
    var reg = /^(\d{3}-)(\d{8})$|^(\d{4}-)(\d{7})$|^(\d{4}-)(\d{8})$/;
    return reg.test(str);
}

/*判断空值*/
function is_null(values) {
    if (values == "" || values == undefined || values == null || values == "null") {
        return true;
    }
    else {
        return false;
    }
}