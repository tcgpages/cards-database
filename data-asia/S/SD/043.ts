import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ガラル サニーゴ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "大昔 海だった 場所に よく 転がっている。 石ころと 間違えて 蹴ると たたられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "のろいのしずく" },
			cost: ["Psychic"],
			effect: { ja: "ダメカン3個を、相手のポケモンに好きなようにのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481909,
				tcgplayer: 594950,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [222],
}

export default card
