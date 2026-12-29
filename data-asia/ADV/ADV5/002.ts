import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ゴルバット" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ズバット" },

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			cost: ["Colorless"],
			effect: { ja: "相手をこんらんにする。" },
		},
		{
			name: { ja: "するどいキバ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 783910,
				tcgplayer: 612522,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 783910,
				tcgplayer: 612522,
			},
		},
	],
	rarity: "Rare",
	dexId: [42],
}

export default card
