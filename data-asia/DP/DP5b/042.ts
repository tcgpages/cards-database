import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "アーマルド" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "しんかして ちじょうで くらすように なった。ぜんしんが がんじょうな よろいに おおわれている。" },
	stage: "Stage2",
	evolveFrom: { ja: "アノプス" },
	level: 52,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かせきのよろい" },
			effect: { ja: "このポケモンの受けるワザのダメージが「60」以下なら、このポケモンはそのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブレイククロー" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "次の自分の番、このワザを受けた相手が受けるワザのダメージは、「+40」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698405,
				tcgplayer: 606949,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698405,
				tcgplayer: 606949,
			},
		},
	],
	rarity: "Rare",
	dexId: [348],
}

export default card
