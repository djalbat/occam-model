"use strict";

import { EMPTY_STRING } from "../constants";

function getPrecedenceRelations() {
  let precedenceRelations = EMPTY_STRING;

  const customGrammarPrecedenceRelationFile = this.getCustomGrammarPrecedenceRelationsFile();

  if (customGrammarPrecedenceRelationFile !== null) {
    const customGrammarPrecedenceRelationFileContent = customGrammarPrecedenceRelationFile.getContent();

    precedenceRelations = customGrammarPrecedenceRelationFileContent;  ///
  }

  return precedenceRelations;
}

const precedenceRelationsMixins =  {
  getPrecedenceRelations
};

export default precedenceRelationsMixins;
