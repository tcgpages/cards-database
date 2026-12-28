import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "メタング" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ダンバル" },

	attacks: [
		{
			name: { ja: "じりょくアップ" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから鋼エネルギーを1枚選び出し、自分につける。" },
		},
		{
			name: { ja: "メタルクロー" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784084,
				tcgplayer: 612515,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784084,
				tcgplayer: 612515,
			},
		},
	],
	rarity: "Rare",
	dexId: [375],
}

export default card
