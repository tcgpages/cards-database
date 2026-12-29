import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ユレイドル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "リリーラ" },

	attacks: [
		{
			name: { ja: "ゆうわくどく" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "スパイラルドレイン" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とりのぞく。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784384,
				tcgplayer: 613542,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784384,
				tcgplayer: 613542,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [346],
}

export default card
