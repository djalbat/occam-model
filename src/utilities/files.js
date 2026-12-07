"use strict";

import { isFilePathReadmeFilePath,
         isFilePathFurtleFilePath,
         isFilePathNominalFilePath,
         isFilePathMetaJSONFilePath,
         isFilePathCustomGrammarBNFFilePath,
         isFilePathCustomGrammarVocabularyFilePath,
         isFilePathCustomGrammarPrecedenceRelationsFilePath } from "../utilities/filePath";

export function readmeFileFromFiles(files) {
  let readmeFile = null;

  files.someFile((file) => {
    const filePath = file.getPath(),
          filePathReadmeFilePath = isFilePathReadmeFilePath(filePath);

    if (filePathReadmeFilePath) {
      readmeFile = file;  ///

      return true;
    }
  });

  return readmeFile;
}

export function furtleFilesFromFiles(files) {
  const furtleFiles = files.reduceFile((furtleFiles, file) => {
    const filePath = file.getPath(),
          filePathFurtleFilePath = isFilePathFurtleFilePath(filePath),
          fileFurtleFile = filePathFurtleFilePath;  ///

    if (fileFurtleFile) {
      const furtleFile = file;  ///

      furtleFiles.push(furtleFile);
    }

    return furtleFiles;
  }, []);

  return furtleFiles;
}

export function nominalFilesFromFiles(files) {
  const nominalFiles = files.reduceFile((nominalFiles, file) => {
    const filePath = file.getPath(),
      filePathNominalFilePath = isFilePathNominalFilePath(filePath),
      fileNominalFile = filePathNominalFilePath;  ///

    if (fileNominalFile) {
      const nominalFile = file;  ///

      nominalFiles.push(nominalFile);
    }

    return nominalFiles;
  }, []);

  return nominalFiles;
}

export function metaJSONFileFromFiles(files) {
  let metaJSONFile = null;

  files.someFile((file) => {
    const filePath = file.getPath(),
          filePathMetaJSONFilePath = isFilePathMetaJSONFilePath(filePath);

    if (filePathMetaJSONFilePath) {
      metaJSONFile = file;  ///

      return true;
    }
  });

  return metaJSONFile;
}

export function customGrammarBNFFilesFromFiles(files) {
  const customGrammarBNFFiles = files.reduceFile((customGrammarBNFFiles, file) => {
          const filePath = file.getPath(),
                filePathCustomGrammarBNFFilePath = isFilePathCustomGrammarBNFFilePath(filePath),
                fileCustomGrammarBNFFile = filePathCustomGrammarBNFFilePath;  ///

          if (fileCustomGrammarBNFFile) {
            const customGrammarBNFFile = file;  ///

            customGrammarBNFFiles.push(customGrammarBNFFile);
          }

          return customGrammarBNFFiles;
        }, []);

  return customGrammarBNFFiles;
}

export function customGrammarVocabularyFilesFromFiles(files) {
  const customGrammarVocabularyFiles = files.reduceFile((customGrammarVocabularyFiles, file) => {
          const filePath = file.getPath(),
                filePathCustomGrammarVocabularyFilePath = isFilePathCustomGrammarVocabularyFilePath(filePath),
                fileCustomGrammarVocabularyFile = filePathCustomGrammarVocabularyFilePath;  ///

          if (fileCustomGrammarVocabularyFile) {
            const customGrammarVocabularyFile = file;  ///

            customGrammarVocabularyFiles.push(customGrammarVocabularyFile);
          }

          return customGrammarVocabularyFiles;
        }, []);

  return customGrammarVocabularyFiles;
}

export function customGrammarPrecedenceRelationsFileFromFiles(files) {
  let customGrammarPrecedenceRelationsFile = null;

  files.someFile((file) => {
    const filePath = file.getPath(),
          filePathMetaJSONFilePath = isFilePathCustomGrammarPrecedenceRelationsFilePath(filePath);

    if (filePathMetaJSONFilePath) {
      customGrammarPrecedenceRelationsFile = file;  ///

      return true;
    }
  });

  return customGrammarPrecedenceRelationsFile;
}
