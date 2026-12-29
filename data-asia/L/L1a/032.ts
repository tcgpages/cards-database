import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "モココ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "でんきを たくわえすぎた けっか からだの ひょうめんに うぶげすら はえない ぶぶんが できてしまった。" },
	stage: "Stage1",
	evolveFrom: { ja: "メリープ" },

	attacks: [
		{
			name: { ja: "サンダーアロー" },
			cost: ["Lightning"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "でんきショック" },
			damage: 40,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669946,
				tcgplayer: 608034,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669946,
				tcgplayer: 608105,
			},
		},
	],
	rarity: "Common",
	dexId: [180],
}

export default card
