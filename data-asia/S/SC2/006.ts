import { Card } from "../../../interfaces"
import Set from "../SC2"

const card: Card = {
	set: Set,
	name: { ja: "トロッゴン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "体内で 石炭を つくりだす。 昔の ガラルでは 落とした 石炭を 生活に 利用した。" },
	stage: "Stage1",
	evolveFrom: { ja: "タンドン" },

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ヒートスタンプ" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 594283 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [838],
}

export default card
