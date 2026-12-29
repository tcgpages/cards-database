import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "テラキオン" },
	illustrator: "match",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "伝説で 語られる ポケモン。 ポケモンを 守るため 自慢の パワーで 城を 壊した。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いわおとし" },
			damage: 30,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ヘビーインパクト" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567932 },
		},
	],
	rarity: "None",
	dexId: [639],
}

export default card
