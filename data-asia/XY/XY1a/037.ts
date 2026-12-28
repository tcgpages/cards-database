import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ゾロア" },
	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "相手そっくりに 化けているように みせかけ だましたり 驚かして そのすきに 逃げ出すことが 多い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "わるだくみ" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564527,
				tcgplayer: 603115,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564527,
				tcgplayer: 603115,
			},
		},
	],
	rarity: "Common",
	dexId: [570],
}

export default card
