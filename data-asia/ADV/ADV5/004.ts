import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "クサイハナ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ナゾノクサ" },

	attacks: [
		{
			name: { ja: "すいつく" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとりのぞく。" },
		},
		{
			name: { ja: "ダブルはっぱカッター" },
			damage: "40×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 783912 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 783912 },
		},
	],
	rarity: "Uncommon",
	dexId: [44],
}

export default card
