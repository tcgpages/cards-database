import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ブースター" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "すいこんだ くうきの いちぶは たいないの ほのおぶくろに おくられ 1700どの ほのおに なる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669006,
				tcgplayer: 608803,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669006 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669006 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669006 },
		},
	],
	rarity: "Uncommon",
	dexId: [136],
}

export default card
