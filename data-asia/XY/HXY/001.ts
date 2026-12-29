import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ビードル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "森や 草地に 多く 生息。 頭の 先に ５センチぐらいの 小さく 鋭い 毒針を持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いとをはく" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564554,
				tcgplayer: 606220,
			},
		},
	],
	rarity: "None",
	dexId: [13],
}

export default card
