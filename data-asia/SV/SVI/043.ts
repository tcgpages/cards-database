import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ブロロローム" },
	illustrator: "GOSSAN",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: { ja: "毒素と 岩の 成分を 混ぜた ガスを ８つに 増えた シリンダーで 爆発させ エネルギーを 作る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブロロン" },

	attacks: [
		{
			name: { ja: "あらくれダッシュ" },
			damage: 100,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761063,
				tcgplayer: 593405,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [966],
}

export default card
