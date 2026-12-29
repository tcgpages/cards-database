import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "強い 光を 放ち 獲物の 目を 眩ませる。 隙が できたら 電撃を おみまいする。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ストロボショック" },
			damage: 90,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "相手の手札を見て、その中にエネルギーがあるなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568463 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [171],
}

export default card
