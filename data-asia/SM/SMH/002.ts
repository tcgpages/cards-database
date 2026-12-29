import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "レディバ" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "臆病で 常に 群れていないと 不安。 背中の模様は １匹 １匹 微妙に 違う 形。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564880,
				tcgplayer: 599216,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [165],
}

export default card
