export interface Acquaintance extends RelationType {}
export interface Address {}
export interface Agent extends RelationType {}
export interface BBS extends Phone {}
export interface Car extends Phone {}
export interface Cell extends Phone {}
export interface Child extends RelationType {}
export interface Colleague extends RelationType {}
export interface Contact extends RelationType {}
export interface Coresident extends RelationType {}
export interface Coworker extends RelationType {}
export interface Crush extends RelationType {}
export interface Date extends RelationType {}
export interface Dom extends Type {}
export interface Email {}
export interface Emergency extends RelationType {}
export interface Fax extends Phone {}
export interface Female extends Gender {}
export interface Friend extends RelationType {}
export interface Gender {}
export interface Group {}
export interface Home extends Type {}
export interface Individual extends Kind {}
export interface Internet extends Type {}
export interface Intl extends Type {}
export interface ISDN extends Type {}
export interface Kin extends RelationType {}
/**
 * 
 */
export interface Kind {}
export interface Label extends Type {}
export interface Location {}
export interface Male extends Gender {}
export interface Me extends RelationType {}
export interface Met extends RelationType {}
export interface Modem extends Phone {}
export interface Msg extends Phone {}
export interface Muse extends RelationType {}
export interface Name {}
export interface Neighbor extends RelationType {}
export interface None extends Gender {}
export interface Organization {}
export interface Other extends Gender {}
export interface Pager extends Phone {}
export interface Parcel extends Type {}
export interface Parent extends RelationType {}
export interface PCS extends Phone {}
export interface Phone {}
export interface Postal extends Type {}
export interface Pref extends Type {}
export interface RelationType {}
export interface Sibling extends RelationType {}
export interface Spouse extends RelationType {}
export interface Sweetheart extends RelationType {}

/**
 * @deprecated Tel is deprecated, use phone types instead
 */
export interface Tel {}
export interface Text extends Phone {}
export interface TextPhone extends Phone {}
export interface Type {}
export interface Unknown extends Gender {}
export interface Video extends Phone {}
export interface Voice extends Phone {}
export interface Work extends Type {}
export interface X400 extends Type {}



export type VCard = Kind;