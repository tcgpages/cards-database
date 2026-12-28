import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "雲の 上から 巨大な 稲妻を 落としながら 現れる 伝説の とりポケモンである。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ドリルくちばし" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598356,
				cardmarket: 469954,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [145],
}

export default card
