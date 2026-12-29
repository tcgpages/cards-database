import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "フワライド" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "ゆうぐれ むれになって おおぞらを かぜに ながされていくが きづくと いつのまにか きえてしまっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "フワンテ" },
	level: 33,

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "かぜおこし" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678435,
				tcgplayer: 608982,
			},
		},
	],
	rarity: "None",
	dexId: [426],
}

export default card
