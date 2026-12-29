import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "カプ・コケコex" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 200,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "サンダーコネクト" },
			damage: "60+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801274,
				tcgplayer: 630200,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [785],
}

export default card
