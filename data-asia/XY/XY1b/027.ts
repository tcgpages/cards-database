import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "バケッチャ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "成仏できない 魂を カボチャの 体に 入れている。 日暮れと ともに 動きはじめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564454,
				tcgplayer: 603182,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564454,
				tcgplayer: 603182,
			},
		},
	],
	rarity: "Common",
	dexId: [710],
}

export default card
