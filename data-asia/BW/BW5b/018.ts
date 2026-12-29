import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ヌケニン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "抜け殻が 魂を 宿した。 背中の すきまから のぞき込むと 魂を 吸われてしまうらしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ぬけがら" },
			effect: { ja: "このポケモンがきぜつしても、相手はサイドをとれない。" },
		},
	],

	attacks: [
		{
			name: { ja: "のろいのしずく" },
			cost: ["Psychic"],
			effect: { ja: "ダメカン3個を、相手のポケモンに好きなようにのせる。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569092,
				tcgplayer: 601542,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569092 },
		},
	],
	rarity: "Uncommon",
	dexId: [292],
}

export default card
