import { Card } from "../../../interfaces"
import Set from "../Y30"

const card: Card = {
	set: Set,
	name: { ja: "ニューラ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "住処から タマゴを かすめ取り 食べてしまう。 鋭い カギヅメが 相手の 急所を 切り裂く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こごえるかぜ" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564394,
				tcgplayer: 605447,
			},
		},
	],
	rarity: "None",
	dexId: [215],
}

export default card
