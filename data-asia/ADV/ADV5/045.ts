import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ネンドール" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤジロン" },

	attacks: [
		{
			name: { ja: "マッドアイ" },
			damage: "10×",
			cost: ["Psychic"],
			effect: { ja: "自分と相手の基本エネルギーの合計×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784052,
				tcgplayer: 612499,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784052,
				tcgplayer: 612499,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [344],
}

export default card
