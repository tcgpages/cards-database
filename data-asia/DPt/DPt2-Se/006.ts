import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "エーフィ四" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",
	level: 55,

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "サイコウェーブ" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のエネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608766 },
		},
	],
	rarity: "None",
	dexId: [196],
	suffix: "SP",
}

export default card
