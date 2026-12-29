import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ペロッパフ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "ふわふわハートはマシュマロ気分。 ときめきマカロン カラフルマジック。 みんな夢中のキャンディテイスト☆" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ペロペロ" },
			cost: ["Fairy"],
			effect: { ja: "このポケモンの特殊状態をすべて回復する。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563138 },
		},
	],
	rarity: "Uncommon",
	dexId: [684],
}

export default card
