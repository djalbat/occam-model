"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return _default;
    }
});
const _necessary = require("necessary");
const _file = /*#__PURE__*/ _interop_require_default(require("./file"));
const _files = /*#__PURE__*/ _interop_require_default(require("./files"));
const _directory = /*#__PURE__*/ _interop_require_default(require("./directory"));
const _bnf = /*#__PURE__*/ _interop_require_default(require("./mixins/bnf"));
const _files1 = /*#__PURE__*/ _interop_require_default(require("./mixins/files"));
const _metaJSON = /*#__PURE__*/ _interop_require_default(require("./mixins/metaJSON"));
const _vocabulary = /*#__PURE__*/ _interop_require_default(require("./mixins/vocabulary"));
const _precedenceRelations = /*#__PURE__*/ _interop_require_default(require("./mixins/precedenceRelations"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const { first, filter } = _necessary.arrayUtilities, { topmostDirectoryNameFromPath } = _necessary.pathUtilities;
class Entries {
    constructor(array){
        this.array = array;
    }
    getArray() {
        return this.array;
    }
    getTopmostDirectoryName() {
        let topmostDirectoryName = null;
        const firstEntry = first(this.array); ///
        if (firstEntry) {
            const firstEntryPath = firstEntry.getPath();
            topmostDirectoryName = topmostDirectoryNameFromPath(firstEntryPath);
            if (topmostDirectoryName === null) {
                topmostDirectoryName = firstEntryPath; ///
            }
        }
        return topmostDirectoryName;
    }
    removeFileByPath(path) {
        filter(this.array, (entry)=>{
            const entryFile = entry.isFile();
            if (entryFile) {
                const file = entry, filePath = file.getPath();
                if (filePath === path) {
                    return false;
                }
            }
            return true;
        });
    }
    findFile(filePath) {
        const files = this.getFiles(), file = files.findFile((file)=>{
            const filePathMatches = file.matchFilePath(filePath);
            if (filePathMatches) {
                return true;
            }
        }) || null;
        return file;
    }
    getFiles() {
        const files = _files.default.fromNothing();
        this.mapEntry((entry)=>{
            const entryFile = entry.isFile();
            if (entryFile) {
                const file = entry; ///
                files.addFile(file);
            }
        });
        return files;
    }
    getFilePaths() {
        const filePaths = this.reduceEntry((filePaths, entry)=>{
            const entryFile = entry.isFile();
            if (entryFile) {
                const file = entry, filePath = file.getPath();
                filePaths.push(filePath);
            }
            return filePaths;
        }, []);
        return filePaths;
    }
    getDirectoryPaths() {
        const directoryPaths = this.reduceEntry((directoryPaths, entry)=>{
            const entryDirectory = entry.isDirectory();
            if (entryDirectory) {
                const directory = entry, directoryPath = directory.getPath();
                directoryPaths.push(directoryPath);
            }
            return directoryPaths;
        }, []);
        return directoryPaths;
    }
    matchShortenedVersion(shortenedVersion) {
        const version = this.getVersion(), versionMatchesShortenedVersion = version.matchShortenedVersion(shortenedVersion);
        return versionMatchesShortenedVersion;
    }
    addFile(file) {
        const entry = file; ///
        this.addEntry(entry);
    }
    addEntry(entry) {
        this.array.push(entry);
    }
    addDirectory(directory) {
        const entry = directory; ///
        this.addEntry(entry);
    }
    forEachFile(callback) {
        const files = this.getFiles();
        files.forEachFile(callback);
    }
    mapEntry(callback) {
        return this.array.map(callback);
    }
    someEntry(callback) {
        return this.array.some(callback);
    }
    everyEntry(callback) {
        return this.array.every(callback);
    }
    forEachEntry(callback) {
        this.array.forEach(callback);
    }
    reduceEntry(callback, initialValue) {
        return this.array.reduce(callback, initialValue);
    }
    toJSON() {
        const entriesJSON = this.array.map((entry)=>{
            const entryJSON = entry.toJSON();
            return entryJSON;
        }), json = entriesJSON; ///
        return json;
    }
    static fromJSON(json) {
        const array = [], entries = new Entries(array), entriesJSON = json; ///
        entriesJSON.map((entryJSON)=>{
            const json = entryJSON, file = _file.default.fromJSON(json), directory = _directory.default.fromJSON(json), entry = file || directory; ///
            entries.addEntry(entry);
        });
        return entries;
    }
    static fromEntry(entry) {
        const array = [
            entry
        ], entries = new Entries(array);
        return entries;
    }
    static fromNothing() {
        const array = [], entries = new Entries(array);
        return entries;
    }
}
Object.assign(Entries.prototype, _bnf.default);
Object.assign(Entries.prototype, _files1.default);
Object.assign(Entries.prototype, _metaJSON.default);
Object.assign(Entries.prototype, _vocabulary.default);
Object.assign(Entries.prototype, _precedenceRelations.default);
const _default = Entries;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL3NyYy9lbnRyaWVzLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBwYXRoVXRpbGl0aWVzLCBhcnJheVV0aWxpdGllcyB9IGZyb20gXCJuZWNlc3NhcnlcIjtcblxuaW1wb3J0IEZpbGUgZnJvbSBcIi4vZmlsZVwiO1xuaW1wb3J0IEZpbGVzIGZyb20gXCIuL2ZpbGVzXCI7XG5pbXBvcnQgRGlyZWN0b3J5IGZyb20gXCIuL2RpcmVjdG9yeVwiO1xuaW1wb3J0IGJuZk1peGlucyBmcm9tIFwiLi9taXhpbnMvYm5mXCI7XG5pbXBvcnQgZmlsZXNNaXhpbnMgZnJvbSBcIi4vbWl4aW5zL2ZpbGVzXCI7XG5pbXBvcnQgbWV0YUpTT05NaXhpbnMgZnJvbSBcIi4vbWl4aW5zL21ldGFKU09OXCI7XG5pbXBvcnQgdm9jYWJ1bGFyeU1peGlucyBmcm9tIFwiLi9taXhpbnMvdm9jYWJ1bGFyeVwiO1xuaW1wb3J0IHByZWNlZGVuY2VSZWxhdGlvbnNNaXhpbnMgZnJvbSBcIi4vbWl4aW5zL3ByZWNlZGVuY2VSZWxhdGlvbnNcIjtcblxuY29uc3QgeyBmaXJzdCwgZmlsdGVyIH0gPSBhcnJheVV0aWxpdGllcyxcbiAgICAgIHsgdG9wbW9zdERpcmVjdG9yeU5hbWVGcm9tUGF0aCB9ID0gcGF0aFV0aWxpdGllcztcblxuY2xhc3MgRW50cmllcyB7XG4gIGNvbnN0cnVjdG9yKGFycmF5KSB7XG4gICAgdGhpcy5hcnJheSA9IGFycmF5O1xuICB9XG5cbiAgZ2V0QXJyYXkoKSB7XG4gICAgcmV0dXJuIHRoaXMuYXJyYXk7XG4gIH1cblxuICBnZXRUb3Btb3N0RGlyZWN0b3J5TmFtZSgpIHtcbiAgICBsZXQgdG9wbW9zdERpcmVjdG9yeU5hbWUgPSBudWxsO1xuICAgIFxuICAgIGNvbnN0IGZpcnN0RW50cnkgPSBmaXJzdCh0aGlzLmFycmF5KTsgLy8vXG5cbiAgICBpZiAoZmlyc3RFbnRyeSkgeyAvLy9cbiAgICAgIGNvbnN0IGZpcnN0RW50cnlQYXRoID0gZmlyc3RFbnRyeS5nZXRQYXRoKCk7XG5cbiAgICAgIHRvcG1vc3REaXJlY3RvcnlOYW1lID0gdG9wbW9zdERpcmVjdG9yeU5hbWVGcm9tUGF0aChmaXJzdEVudHJ5UGF0aCk7XG5cbiAgICAgIGlmICh0b3Btb3N0RGlyZWN0b3J5TmFtZSA9PT0gbnVsbCkge1xuICAgICAgICB0b3Btb3N0RGlyZWN0b3J5TmFtZSA9IGZpcnN0RW50cnlQYXRoOyAgLy8vXG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHRvcG1vc3REaXJlY3RvcnlOYW1lO1xuICB9XG5cbiAgcmVtb3ZlRmlsZUJ5UGF0aChwYXRoKSB7XG4gICAgZmlsdGVyKHRoaXMuYXJyYXksIChlbnRyeSkgPT4ge1xuICAgICAgY29uc3QgZW50cnlGaWxlID0gZW50cnkuaXNGaWxlKCk7XG5cbiAgICAgIGlmIChlbnRyeUZpbGUpIHtcbiAgICAgICAgY29uc3QgZmlsZSA9IGVudHJ5LCAvLy9cbiAgICAgICAgICAgICAgZmlsZVBhdGggPSBmaWxlLmdldFBhdGgoKTtcblxuICAgICAgICBpZiAoZmlsZVBhdGggPT09IHBhdGgpIHtcbiAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSk7XG4gIH1cblxuICBmaW5kRmlsZShmaWxlUGF0aCkge1xuICAgIGNvbnN0IGZpbGVzID0gdGhpcy5nZXRGaWxlcygpLFxuICAgICAgICAgIGZpbGUgPSBmaWxlcy5maW5kRmlsZSgoZmlsZSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgZmlsZVBhdGhNYXRjaGVzID0gZmlsZS5tYXRjaEZpbGVQYXRoKGZpbGVQYXRoKTtcblxuICAgICAgICAgICAgaWYgKGZpbGVQYXRoTWF0Y2hlcykge1xuICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KSB8fCBudWxsO1xuXG4gICAgcmV0dXJuIGZpbGU7XG4gIH1cblxuICBnZXRGaWxlcygpIHtcbiAgICBjb25zdCBmaWxlcyA9IEZpbGVzLmZyb21Ob3RoaW5nKCk7XG5cbiAgICB0aGlzLm1hcEVudHJ5KChlbnRyeSkgPT4ge1xuICAgICAgY29uc3QgZW50cnlGaWxlID0gZW50cnkuaXNGaWxlKCk7XG5cbiAgICAgIGlmIChlbnRyeUZpbGUpIHtcbiAgICAgICAgY29uc3QgZmlsZSA9IGVudHJ5OyAvLy9cblxuICAgICAgICBmaWxlcy5hZGRGaWxlKGZpbGUpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgcmV0dXJuIGZpbGVzO1xuICB9XG5cbiAgZ2V0RmlsZVBhdGhzKCkge1xuICAgIGNvbnN0IGZpbGVQYXRocyA9IHRoaXMucmVkdWNlRW50cnkoKGZpbGVQYXRocywgZW50cnkpID0+IHtcbiAgICAgIGNvbnN0IGVudHJ5RmlsZSA9IGVudHJ5LmlzRmlsZSgpO1xuXG4gICAgICBpZiAoZW50cnlGaWxlKSB7XG4gICAgICAgIGNvbnN0IGZpbGUgPSBlbnRyeSwgLy8vXG4gICAgICAgICAgICAgIGZpbGVQYXRoID0gZmlsZS5nZXRQYXRoKCk7XG5cbiAgICAgICAgZmlsZVBhdGhzLnB1c2goZmlsZVBhdGgpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gZmlsZVBhdGhzO1xuICAgIH0sIFtdKTtcblxuICAgIHJldHVybiBmaWxlUGF0aHM7XG4gIH1cblxuICBnZXREaXJlY3RvcnlQYXRocygpIHtcbiAgICBjb25zdCBkaXJlY3RvcnlQYXRocyA9IHRoaXMucmVkdWNlRW50cnkoKGRpcmVjdG9yeVBhdGhzLCBlbnRyeSkgPT4ge1xuICAgICAgY29uc3QgZW50cnlEaXJlY3RvcnkgPSBlbnRyeS5pc0RpcmVjdG9yeSgpO1xuXG4gICAgICBpZiAoZW50cnlEaXJlY3RvcnkpIHtcbiAgICAgICAgY29uc3QgZGlyZWN0b3J5ID0gZW50cnksIC8vL1xuICAgICAgICAgICAgICBkaXJlY3RvcnlQYXRoID0gZGlyZWN0b3J5LmdldFBhdGgoKTtcblxuICAgICAgICBkaXJlY3RvcnlQYXRocy5wdXNoKGRpcmVjdG9yeVBhdGgpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gZGlyZWN0b3J5UGF0aHM7XG4gICAgfSwgW10pO1xuXG4gICAgcmV0dXJuIGRpcmVjdG9yeVBhdGhzO1xuICB9XG5cbiAgbWF0Y2hTaG9ydGVuZWRWZXJzaW9uKHNob3J0ZW5lZFZlcnNpb24pIHtcbiAgICBjb25zdCB2ZXJzaW9uID0gdGhpcy5nZXRWZXJzaW9uKCksXG4gICAgICAgICAgdmVyc2lvbk1hdGNoZXNTaG9ydGVuZWRWZXJzaW9uID0gdmVyc2lvbi5tYXRjaFNob3J0ZW5lZFZlcnNpb24oc2hvcnRlbmVkVmVyc2lvbik7XG5cbiAgICByZXR1cm4gdmVyc2lvbk1hdGNoZXNTaG9ydGVuZWRWZXJzaW9uO1xuICB9XG5cbiAgYWRkRmlsZShmaWxlKSB7XG4gICAgY29uc3QgZW50cnkgPSBmaWxlOyAvLy9cblxuICAgIHRoaXMuYWRkRW50cnkoZW50cnkpO1xuICB9XG5cbiAgYWRkRW50cnkoZW50cnkpIHsgdGhpcy5hcnJheS5wdXNoKGVudHJ5KTsgfVxuXG4gIGFkZERpcmVjdG9yeShkaXJlY3RvcnkpIHtcbiAgICBjb25zdCBlbnRyeSA9IGRpcmVjdG9yeTsgIC8vL1xuXG4gICAgdGhpcy5hZGRFbnRyeShlbnRyeSk7XG4gIH1cblxuICBmb3JFYWNoRmlsZShjYWxsYmFjaykge1xuICAgIGNvbnN0IGZpbGVzID0gdGhpcy5nZXRGaWxlcygpO1xuXG4gICAgZmlsZXMuZm9yRWFjaEZpbGUoY2FsbGJhY2spO1xuICB9XG5cbiAgbWFwRW50cnkoY2FsbGJhY2spIHsgcmV0dXJuIHRoaXMuYXJyYXkubWFwKGNhbGxiYWNrKTsgfVxuXG4gIHNvbWVFbnRyeShjYWxsYmFjaykgeyByZXR1cm4gdGhpcy5hcnJheS5zb21lKGNhbGxiYWNrKTsgfVxuXG4gIGV2ZXJ5RW50cnkoY2FsbGJhY2spIHsgcmV0dXJuIHRoaXMuYXJyYXkuZXZlcnkoY2FsbGJhY2spOyB9XG5cbiAgZm9yRWFjaEVudHJ5KGNhbGxiYWNrKSB7IHRoaXMuYXJyYXkuZm9yRWFjaChjYWxsYmFjayk7IH1cblxuICByZWR1Y2VFbnRyeShjYWxsYmFjaywgaW5pdGlhbFZhbHVlKSB7IHJldHVybiB0aGlzLmFycmF5LnJlZHVjZShjYWxsYmFjaywgaW5pdGlhbFZhbHVlKTsgfVxuXG4gIHRvSlNPTigpIHtcbiAgICBjb25zdCBlbnRyaWVzSlNPTiA9IHRoaXMuYXJyYXkubWFwKChlbnRyeSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgZW50cnlKU09OID0gZW50cnkudG9KU09OKCk7XG4gIFxuICAgICAgICAgICAgcmV0dXJuIGVudHJ5SlNPTjtcbiAgICAgICAgICB9KSxcbiAgICAgICAgICBqc29uID0gZW50cmllc0pTT047IC8vL1xuXG4gICAgcmV0dXJuIGpzb247XG4gIH1cblxuICBzdGF0aWMgZnJvbUpTT04oanNvbikge1xuICAgIGNvbnN0IGFycmF5ID0gW10sXG4gICAgICAgICAgZW50cmllcyA9IG5ldyBFbnRyaWVzKGFycmF5KSxcbiAgICAgICAgICBlbnRyaWVzSlNPTiA9IGpzb247IC8vL1xuXG4gICAgZW50cmllc0pTT04ubWFwKChlbnRyeUpTT04pID0+IHtcbiAgICAgIGNvbnN0IGpzb24gPSBlbnRyeUpTT04sIC8vL1xuICAgICAgICAgICAgZmlsZSA9IEZpbGUuZnJvbUpTT04oanNvbiksXG4gICAgICAgICAgICBkaXJlY3RvcnkgPSBEaXJlY3RvcnkuZnJvbUpTT04oanNvbiksXG4gICAgICAgICAgICBlbnRyeSA9IGZpbGUgfHwgZGlyZWN0b3J5OyAgLy8vXG5cbiAgICAgIGVudHJpZXMuYWRkRW50cnkoZW50cnkpO1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIGVudHJpZXM7XG4gIH1cblxuICBzdGF0aWMgZnJvbUVudHJ5KGVudHJ5KSB7XG4gICAgY29uc3QgYXJyYXkgPSBbXG4gICAgICAgICAgICBlbnRyeVxuICAgICAgICAgIF0sXG4gICAgICAgICAgZW50cmllcyA9IG5ldyBFbnRyaWVzKGFycmF5KTtcblxuICAgIHJldHVybiBlbnRyaWVzO1xuICB9XG5cbiAgc3RhdGljIGZyb21Ob3RoaW5nKCkge1xuICAgIGNvbnN0IGFycmF5ID0gW10sXG4gICAgICAgICAgZW50cmllcyA9IG5ldyBFbnRyaWVzKGFycmF5KTtcblxuICAgIHJldHVybiBlbnRyaWVzO1xuICB9XG59XG5cbk9iamVjdC5hc3NpZ24oRW50cmllcy5wcm90b3R5cGUsIGJuZk1peGlucyk7XG5PYmplY3QuYXNzaWduKEVudHJpZXMucHJvdG90eXBlLCBmaWxlc01peGlucyk7XG5PYmplY3QuYXNzaWduKEVudHJpZXMucHJvdG90eXBlLCBtZXRhSlNPTk1peGlucyk7XG5PYmplY3QuYXNzaWduKEVudHJpZXMucHJvdG90eXBlLCB2b2NhYnVsYXJ5TWl4aW5zKTtcbk9iamVjdC5hc3NpZ24oRW50cmllcy5wcm90b3R5cGUsIHByZWNlZGVuY2VSZWxhdGlvbnNNaXhpbnMpO1xuXG5leHBvcnQgZGVmYXVsdCBFbnRyaWVzO1xuIl0sIm5hbWVzIjpbImZpcnN0IiwiZmlsdGVyIiwiYXJyYXlVdGlsaXRpZXMiLCJ0b3Btb3N0RGlyZWN0b3J5TmFtZUZyb21QYXRoIiwicGF0aFV0aWxpdGllcyIsIkVudHJpZXMiLCJhcnJheSIsImdldEFycmF5IiwiZ2V0VG9wbW9zdERpcmVjdG9yeU5hbWUiLCJ0b3Btb3N0RGlyZWN0b3J5TmFtZSIsImZpcnN0RW50cnkiLCJmaXJzdEVudHJ5UGF0aCIsImdldFBhdGgiLCJyZW1vdmVGaWxlQnlQYXRoIiwicGF0aCIsImVudHJ5IiwiZW50cnlGaWxlIiwiaXNGaWxlIiwiZmlsZSIsImZpbGVQYXRoIiwiZmluZEZpbGUiLCJmaWxlcyIsImdldEZpbGVzIiwiZmlsZVBhdGhNYXRjaGVzIiwibWF0Y2hGaWxlUGF0aCIsIkZpbGVzIiwiZnJvbU5vdGhpbmciLCJtYXBFbnRyeSIsImFkZEZpbGUiLCJnZXRGaWxlUGF0aHMiLCJmaWxlUGF0aHMiLCJyZWR1Y2VFbnRyeSIsInB1c2giLCJnZXREaXJlY3RvcnlQYXRocyIsImRpcmVjdG9yeVBhdGhzIiwiZW50cnlEaXJlY3RvcnkiLCJpc0RpcmVjdG9yeSIsImRpcmVjdG9yeSIsImRpcmVjdG9yeVBhdGgiLCJtYXRjaFNob3J0ZW5lZFZlcnNpb24iLCJzaG9ydGVuZWRWZXJzaW9uIiwidmVyc2lvbiIsImdldFZlcnNpb24iLCJ2ZXJzaW9uTWF0Y2hlc1Nob3J0ZW5lZFZlcnNpb24iLCJhZGRFbnRyeSIsImFkZERpcmVjdG9yeSIsImZvckVhY2hGaWxlIiwiY2FsbGJhY2siLCJtYXAiLCJzb21lRW50cnkiLCJzb21lIiwiZXZlcnlFbnRyeSIsImV2ZXJ5IiwiZm9yRWFjaEVudHJ5IiwiZm9yRWFjaCIsImluaXRpYWxWYWx1ZSIsInJlZHVjZSIsInRvSlNPTiIsImVudHJpZXNKU09OIiwiZW50cnlKU09OIiwianNvbiIsImZyb21KU09OIiwiZW50cmllcyIsIkZpbGUiLCJEaXJlY3RvcnkiLCJmcm9tRW50cnkiLCJPYmplY3QiLCJhc3NpZ24iLCJwcm90b3R5cGUiLCJibmZNaXhpbnMiLCJmaWxlc01peGlucyIsIm1ldGFKU09OTWl4aW5zIiwidm9jYWJ1bGFyeU1peGlucyIsInByZWNlZGVuY2VSZWxhdGlvbnNNaXhpbnMiXSwibWFwcGluZ3MiOiJBQUFBOzs7OytCQW1OQTs7O2VBQUE7OzsyQkFqTjhDOzZEQUU3Qjs4REFDQztrRUFDSTs0REFDQTsrREFDRTtpRUFDRzttRUFDRTs0RUFDUzs7Ozs7O0FBRXRDLE1BQU0sRUFBRUEsS0FBSyxFQUFFQyxNQUFNLEVBQUUsR0FBR0MseUJBQWMsRUFDbEMsRUFBRUMsNEJBQTRCLEVBQUUsR0FBR0Msd0JBQWE7QUFFdEQsTUFBTUM7SUFDSixZQUFZQyxLQUFLLENBQUU7UUFDakIsSUFBSSxDQUFDQSxLQUFLLEdBQUdBO0lBQ2Y7SUFFQUMsV0FBVztRQUNULE9BQU8sSUFBSSxDQUFDRCxLQUFLO0lBQ25CO0lBRUFFLDBCQUEwQjtRQUN4QixJQUFJQyx1QkFBdUI7UUFFM0IsTUFBTUMsYUFBYVYsTUFBTSxJQUFJLENBQUNNLEtBQUssR0FBRyxHQUFHO1FBRXpDLElBQUlJLFlBQVk7WUFDZCxNQUFNQyxpQkFBaUJELFdBQVdFLE9BQU87WUFFekNILHVCQUF1Qk4sNkJBQTZCUTtZQUVwRCxJQUFJRix5QkFBeUIsTUFBTTtnQkFDakNBLHVCQUF1QkUsZ0JBQWlCLEdBQUc7WUFDN0M7UUFDRjtRQUVBLE9BQU9GO0lBQ1Q7SUFFQUksaUJBQWlCQyxJQUFJLEVBQUU7UUFDckJiLE9BQU8sSUFBSSxDQUFDSyxLQUFLLEVBQUUsQ0FBQ1M7WUFDbEIsTUFBTUMsWUFBWUQsTUFBTUUsTUFBTTtZQUU5QixJQUFJRCxXQUFXO2dCQUNiLE1BQU1FLE9BQU9ILE9BQ1BJLFdBQVdELEtBQUtOLE9BQU87Z0JBRTdCLElBQUlPLGFBQWFMLE1BQU07b0JBQ3JCLE9BQU87Z0JBQ1Q7WUFDRjtZQUVBLE9BQU87UUFDVDtJQUNGO0lBRUFNLFNBQVNELFFBQVEsRUFBRTtRQUNqQixNQUFNRSxRQUFRLElBQUksQ0FBQ0MsUUFBUSxJQUNyQkosT0FBT0csTUFBTUQsUUFBUSxDQUFDLENBQUNGO1lBQ3JCLE1BQU1LLGtCQUFrQkwsS0FBS00sYUFBYSxDQUFDTDtZQUUzQyxJQUFJSSxpQkFBaUI7Z0JBQ25CLE9BQU87WUFDVDtRQUNGLE1BQU07UUFFWixPQUFPTDtJQUNUO0lBRUFJLFdBQVc7UUFDVCxNQUFNRCxRQUFRSSxjQUFLLENBQUNDLFdBQVc7UUFFL0IsSUFBSSxDQUFDQyxRQUFRLENBQUMsQ0FBQ1o7WUFDYixNQUFNQyxZQUFZRCxNQUFNRSxNQUFNO1lBRTlCLElBQUlELFdBQVc7Z0JBQ2IsTUFBTUUsT0FBT0gsT0FBTyxHQUFHO2dCQUV2Qk0sTUFBTU8sT0FBTyxDQUFDVjtZQUNoQjtRQUNGO1FBRUEsT0FBT0c7SUFDVDtJQUVBUSxlQUFlO1FBQ2IsTUFBTUMsWUFBWSxJQUFJLENBQUNDLFdBQVcsQ0FBQyxDQUFDRCxXQUFXZjtZQUM3QyxNQUFNQyxZQUFZRCxNQUFNRSxNQUFNO1lBRTlCLElBQUlELFdBQVc7Z0JBQ2IsTUFBTUUsT0FBT0gsT0FDUEksV0FBV0QsS0FBS04sT0FBTztnQkFFN0JrQixVQUFVRSxJQUFJLENBQUNiO1lBQ2pCO1lBRUEsT0FBT1c7UUFDVCxHQUFHLEVBQUU7UUFFTCxPQUFPQTtJQUNUO0lBRUFHLG9CQUFvQjtRQUNsQixNQUFNQyxpQkFBaUIsSUFBSSxDQUFDSCxXQUFXLENBQUMsQ0FBQ0csZ0JBQWdCbkI7WUFDdkQsTUFBTW9CLGlCQUFpQnBCLE1BQU1xQixXQUFXO1lBRXhDLElBQUlELGdCQUFnQjtnQkFDbEIsTUFBTUUsWUFBWXRCLE9BQ1p1QixnQkFBZ0JELFVBQVV6QixPQUFPO2dCQUV2Q3NCLGVBQWVGLElBQUksQ0FBQ007WUFDdEI7WUFFQSxPQUFPSjtRQUNULEdBQUcsRUFBRTtRQUVMLE9BQU9BO0lBQ1Q7SUFFQUssc0JBQXNCQyxnQkFBZ0IsRUFBRTtRQUN0QyxNQUFNQyxVQUFVLElBQUksQ0FBQ0MsVUFBVSxJQUN6QkMsaUNBQWlDRixRQUFRRixxQkFBcUIsQ0FBQ0M7UUFFckUsT0FBT0c7SUFDVDtJQUVBZixRQUFRVixJQUFJLEVBQUU7UUFDWixNQUFNSCxRQUFRRyxNQUFNLEdBQUc7UUFFdkIsSUFBSSxDQUFDMEIsUUFBUSxDQUFDN0I7SUFDaEI7SUFFQTZCLFNBQVM3QixLQUFLLEVBQUU7UUFBRSxJQUFJLENBQUNULEtBQUssQ0FBQzBCLElBQUksQ0FBQ2pCO0lBQVE7SUFFMUM4QixhQUFhUixTQUFTLEVBQUU7UUFDdEIsTUFBTXRCLFFBQVFzQixXQUFZLEdBQUc7UUFFN0IsSUFBSSxDQUFDTyxRQUFRLENBQUM3QjtJQUNoQjtJQUVBK0IsWUFBWUMsUUFBUSxFQUFFO1FBQ3BCLE1BQU0xQixRQUFRLElBQUksQ0FBQ0MsUUFBUTtRQUUzQkQsTUFBTXlCLFdBQVcsQ0FBQ0M7SUFDcEI7SUFFQXBCLFNBQVNvQixRQUFRLEVBQUU7UUFBRSxPQUFPLElBQUksQ0FBQ3pDLEtBQUssQ0FBQzBDLEdBQUcsQ0FBQ0Q7SUFBVztJQUV0REUsVUFBVUYsUUFBUSxFQUFFO1FBQUUsT0FBTyxJQUFJLENBQUN6QyxLQUFLLENBQUM0QyxJQUFJLENBQUNIO0lBQVc7SUFFeERJLFdBQVdKLFFBQVEsRUFBRTtRQUFFLE9BQU8sSUFBSSxDQUFDekMsS0FBSyxDQUFDOEMsS0FBSyxDQUFDTDtJQUFXO0lBRTFETSxhQUFhTixRQUFRLEVBQUU7UUFBRSxJQUFJLENBQUN6QyxLQUFLLENBQUNnRCxPQUFPLENBQUNQO0lBQVc7SUFFdkRoQixZQUFZZ0IsUUFBUSxFQUFFUSxZQUFZLEVBQUU7UUFBRSxPQUFPLElBQUksQ0FBQ2pELEtBQUssQ0FBQ2tELE1BQU0sQ0FBQ1QsVUFBVVE7SUFBZTtJQUV4RkUsU0FBUztRQUNQLE1BQU1DLGNBQWMsSUFBSSxDQUFDcEQsS0FBSyxDQUFDMEMsR0FBRyxDQUFDLENBQUNqQztZQUM1QixNQUFNNEMsWUFBWTVDLE1BQU0wQyxNQUFNO1lBRTlCLE9BQU9FO1FBQ1QsSUFDQUMsT0FBT0YsYUFBYSxHQUFHO1FBRTdCLE9BQU9FO0lBQ1Q7SUFFQSxPQUFPQyxTQUFTRCxJQUFJLEVBQUU7UUFDcEIsTUFBTXRELFFBQVEsRUFBRSxFQUNWd0QsVUFBVSxJQUFJekQsUUFBUUMsUUFDdEJvRCxjQUFjRSxNQUFNLEdBQUc7UUFFN0JGLFlBQVlWLEdBQUcsQ0FBQyxDQUFDVztZQUNmLE1BQU1DLE9BQU9ELFdBQ1B6QyxPQUFPNkMsYUFBSSxDQUFDRixRQUFRLENBQUNELE9BQ3JCdkIsWUFBWTJCLGtCQUFTLENBQUNILFFBQVEsQ0FBQ0QsT0FDL0I3QyxRQUFRRyxRQUFRbUIsV0FBWSxHQUFHO1lBRXJDeUIsUUFBUWxCLFFBQVEsQ0FBQzdCO1FBQ25CO1FBRUEsT0FBTytDO0lBQ1Q7SUFFQSxPQUFPRyxVQUFVbEQsS0FBSyxFQUFFO1FBQ3RCLE1BQU1ULFFBQVE7WUFDTlM7U0FDRCxFQUNEK0MsVUFBVSxJQUFJekQsUUFBUUM7UUFFNUIsT0FBT3dEO0lBQ1Q7SUFFQSxPQUFPcEMsY0FBYztRQUNuQixNQUFNcEIsUUFBUSxFQUFFLEVBQ1Z3RCxVQUFVLElBQUl6RCxRQUFRQztRQUU1QixPQUFPd0Q7SUFDVDtBQUNGO0FBRUFJLE9BQU9DLE1BQU0sQ0FBQzlELFFBQVErRCxTQUFTLEVBQUVDLFlBQVM7QUFDMUNILE9BQU9DLE1BQU0sQ0FBQzlELFFBQVErRCxTQUFTLEVBQUVFLGVBQVc7QUFDNUNKLE9BQU9DLE1BQU0sQ0FBQzlELFFBQVErRCxTQUFTLEVBQUVHLGlCQUFjO0FBQy9DTCxPQUFPQyxNQUFNLENBQUM5RCxRQUFRK0QsU0FBUyxFQUFFSSxtQkFBZ0I7QUFDakROLE9BQU9DLE1BQU0sQ0FBQzlELFFBQVErRCxTQUFTLEVBQUVLLDRCQUF5QjtNQUUxRCxXQUFlcEUifQ==