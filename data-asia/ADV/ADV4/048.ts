import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴローン" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "マグニチュード" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Water", value: "×2" }],
	resistances: [],

	retreat: 5,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784250 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784250 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [76],
}

export default card
