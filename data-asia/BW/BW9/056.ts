import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "オノンド" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "キバは 二度と 生え変わらないので 戦い終わると 川原の 岩を 使って 丹念に 磨きあげる。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバゴ" },

	attacks: [
		{
			name: { ja: "にらむ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ドラゴンクロー" },
			damage: 40,
			cost: ["Fighting", "Metal"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567568,
				tcgplayer: 602726,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567568,
				tcgplayer: 602726,
			},
		},
	],
	rarity: "Common",
	dexId: [611],
}

export default card
