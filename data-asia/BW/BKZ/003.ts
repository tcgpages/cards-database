import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "イシズマイ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "手ごろな 石に 穴を 開けて 住処にする。 壊されると 代わりの石が 見つかるまで 落ち着かない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "いあいぎり" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604703,
				cardmarket: 569365,
			},
		},
	],
	rarity: "None",
	dexId: [557],
}

export default card
