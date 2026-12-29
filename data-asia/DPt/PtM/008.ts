import { Card } from "../../../interfaces"
import Set from "../PtM"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "しなやかで きょうじんな からだ。 ３つの やまと ２つの たにを ひとばんで こえることが できる。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "せいしんりょく" },
			effect: { ja: "このポケモンはマヒにならず、このポケモンが受けているマヒは、すべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676436,
				tcgplayer: 607914,
			},
		},
	],
	rarity: "None",
	dexId: [447],
}

export default card
