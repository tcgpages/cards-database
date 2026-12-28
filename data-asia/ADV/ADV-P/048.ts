import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ラグラージ" },
	illustrator: "Hiromichi Sugiyama",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "ヌマクロー" },

	attacks: [
		{
			name: { ja: "あわ" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "だくりゅう" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613640,
				cardmarket: 571035,
			},
		},
	],
	rarity: "Promo",
	dexId: [260],
}

export default card
