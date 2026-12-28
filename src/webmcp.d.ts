/**
 * Attributs WebMCP déclaratifs (https://github.com/webmachinelearning/webmcp) :
 * exposent les formulaires aux agents IA du navigateur.
 */
declare namespace astroHTML.JSX {
  interface FormHTMLAttributes {
    toolname?: string;
    tooldescription?: string;
  }
  interface InputHTMLAttributes {
    toolparamdescription?: string;
  }
  interface SelectHTMLAttributes {
    toolparamdescription?: string;
  }
  interface TextareaHTMLAttributes {
    toolparamdescription?: string;
  }
}
