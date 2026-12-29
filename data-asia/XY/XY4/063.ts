import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "モノズ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 50,
	types: ["Dragon"],

	description: { ja: "目が 見えないため 体当たりしたり かみついて まわりを 探る。 体中 生傷が 絶えない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじりつくす" },
			damage: "20+",
			cost: ["Psychic", "Darkness"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564021,
				tcgplayer: 603556,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564021 },
		},
	],
	rarity: "Common",
	dexId: [633],
}

export default card
