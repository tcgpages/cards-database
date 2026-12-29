import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "マフォクシーBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "BREAK",
	evolveFrom: { ja: "マフォクシー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "フレアウィッチ" },
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。この特性は、自分の番に1回使える。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562954,
				tcgplayer: 602896,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562954 },
		},
	],
	rarity: "Double rare",
	dexId: [655],
}

export default card
