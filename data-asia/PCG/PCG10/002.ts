import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "サボネア" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "だましうち" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765677 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765677 },
		},
	],
	rarity: "Common",
	dexId: [331],
}

export default card
