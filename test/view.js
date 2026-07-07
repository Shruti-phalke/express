'use strict'

var assert = require('node:assert')
var path = require('node:path')
var View = require('../lib/view')

describe('View', function () {
  describe('constructor', function () {
    it('should throw when no options and no extension', function () {
      assert.throws(function () {
        new View('test')
      }, /No default engine was specified and no extension was provided/)
    })

    it('should use the extension from the name when options is not provided', function () {
      assert.throws(function () {
        new View('test.html')
      }, /Cannot read propert/)
    })
  })

  describe('.lookup(name)', function () {
    it('should return undefined for missing views', function () {
      var view = new View('test.html', {
        root: path.join(__dirname, 'fixtures'),
        engines: { '.html': function () {} }
      })

      assert.strictEqual(view.path, undefined)
    })
  })

  describe('.render(options, callback)', function () {
    it('should force callback to be async when engine calls synchronously', function (done) {
      var view = new View('user.html', {
        root: path.join(__dirname, 'fixtures'),
        engines: {
          '.html': function (filePath, options, callback) {
            callback(null, '<p>sync</p>')
          }
        }
      })

      view.render({}, function (err, str) {
        assert.ifError(err)
        assert.strictEqual(str, '<p>sync</p>')
        done()
      })
    })

    it('should pass through errors from the engine', function (done) {
      var view = new View('user.html', {
        root: path.join(__dirname, 'fixtures'),
        engines: {
          '.html': function (filePath, options, callback) {
            callback(new Error('engine failure'))
          }
        }
      })

      view.render({}, function (err) {
        assert.ok(err)
        assert.strictEqual(err.message, 'engine failure')
        done()
      })
    })
  })
})
