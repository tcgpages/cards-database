import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ボチ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "人と 関わることなく 命を 落とした 野良の 犬ポケモンが 生まれ変わったと 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おてパンチ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "かみつく" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761047,
				tcgplayer: 593389,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [971],
}

export default card
