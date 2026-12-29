import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "メロエッタ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "メロエッタの 奏でる 旋律は 周りの ポケモンを 喜ばせたり 悲しませるほどの パワーがある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビンタ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "サイコマジック" },
			damage: "40+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567927 },
		},
	],
	rarity: "None",
	dexId: [648],
}

export default card
