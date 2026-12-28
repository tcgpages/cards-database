import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ニャース" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "元々 アローラには いなかったが 人の 手で 増えたのち 野生化。 ズル賢くて プライドが 高い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "ねこだまし" },
			damage: 20,
			cost: ["Darkness", "Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598087,
				cardmarket: 468404,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [52],
}

export default card
