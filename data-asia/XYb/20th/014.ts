import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "火山の 火口近くで 見つかった。 口から 炎を 吐く。 体温は １２００度もある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563045,
				tcgplayer: 605231,
			},
		},
	],
	rarity: "None",
	dexId: [126],
}

export default card
