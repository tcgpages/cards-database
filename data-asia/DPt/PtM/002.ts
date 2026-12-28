import { Card } from "../../../interfaces"
import Set from "../PtM"

const card: Card = {
	set: Set,
	name: { ja: "ポッチャマ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "みずとばし" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、弱点・抵抗力に関係なく、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676430 },
		},
	],
	rarity: "None",
	dexId: [393],
}

export default card
