import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "コドラ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "てっこうせきが だいこうぶつ。 はがねの からだを ぶつけあって なわばり あらそいを する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ココドラ" },

	attacks: [
		{
			name: { ja: "スクラップアタック" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュの鋼エネルギーを1枚、このポケモンにつける。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669112 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669112,
				tcgplayer: 611128,
			},
		},
	],
	rarity: "None",
	dexId: [305],
}

export default card
