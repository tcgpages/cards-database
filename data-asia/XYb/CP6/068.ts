import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "１日に いくつか タマゴを 産む。 その タマゴは 栄養 満点で ものすごく おいしい らしい。" },
	stage: "Basic",
	level: 55,

	attacks: [
		{
			name: { ja: "まるまる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562524,
				tcgplayer: 606082,
			},
		},
	],
	rarity: "Rare",
	dexId: [113],
}

export default card
