import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "モンジャラ" },
	level: 48,

	attacks: [
		{
			name: { ja: "リーフガード" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "まるのみ" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手の残りHPが、自分の残りHPより少ないなら、このワザのダメージは「120」になる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676136,
				tcgplayer: 607725,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676136 },
		},
	],
	rarity: "Holo Rare",
	dexId: [465],
}

export default card
