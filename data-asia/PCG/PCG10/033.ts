import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "キルリア" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ラルトス" },

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ゆめくい" },
			damage: 50,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手がねむりでないなら、このワザは失敗する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765708 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765708 },
		},
	],
	rarity: "Uncommon",
	dexId: [281],
}

export default card
