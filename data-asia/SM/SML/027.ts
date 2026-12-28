import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ヒドイデ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "サニーゴの枝を 食うので 自然に 落ちた 枝を 集めて 加工する 職人たちに 憎まれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564721,
				tcgplayer: 596506,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [747],
}

export default card
