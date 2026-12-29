import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "オノノクス" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 160,
	types: ["Dragon"],

	description: { ja: "鉄骨を 切りつけても 刃こぼれ しない 頑丈な キバを 持つ。 硬い よろいに 覆われている。" },
	stage: "Stage2",
	evolveFrom: { ja: "オノンド" },

	attacks: [
		{
			name: { ja: "りゅうのまい" },
			cost: ["Colorless"],
			effect: { ja: "この「オノノクス」が使うワザのダメージは「+100」される。この効果は、このポケモンがバトル場をはなれるまで続き、重ならない。" },
		},
		{
			name: { ja: "するどいキバ" },
			damage: 60,
			cost: ["Colorless"],
		},
		{
			name: { ja: "りゅうのはどう" },
			damage: 130,
			cost: ["Fighting", "Metal"],
			effect: { ja: "自分の山札を上から3枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563365,
				tcgplayer: 604020,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563365 },
		},
	],
	rarity: "Rare",
	dexId: [612],
}

export default card
