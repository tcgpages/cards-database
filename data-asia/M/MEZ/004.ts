import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "チョロネコ" },
	illustrator: "Hachinana",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "人の 物を 遊びで 盗む。 盗まれた 人も 愛くるしい 仕草に つい 許してしまうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ツメをたてる" },
			damage: 20,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709131 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [509],
}

export default card
