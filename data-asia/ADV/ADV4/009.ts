import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ユレイドルex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "リリーラ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ぶきみなひかり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手をこんらんにする。" },
		},
		{
			name: { ja: "アシッドポイズン" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をどくとやけどにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }, { type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784211 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784211 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [346],
}

export default card
