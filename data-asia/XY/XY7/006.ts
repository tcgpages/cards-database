import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "アリアドス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "獲物の 体に 糸を つけて わざと 逃がす。 糸を たどれば 仲間ごと 捕まえられるからだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イトマル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "どくのす" },
			effect: { ja: "おたがいのバトルポケモン（草ポケモンはのぞく）を、それぞれどくにする。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "かこいこむ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563518,
				tcgplayer: 603904,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563518,
				tcgplayer: 603904,
			},
		},
	],
	rarity: "Common",
	dexId: [168],
}

export default card
