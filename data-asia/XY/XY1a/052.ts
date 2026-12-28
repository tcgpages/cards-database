import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ホルビー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "大きな 耳で 地面を 掘って 巣穴を 作る。 一晩中 休まずに 掘り続けられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あなをほる" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564542,
				tcgplayer: 603130,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564542,
				tcgplayer: 603130,
			},
		},
	],
	rarity: "Common",
	dexId: [659],
}

export default card
