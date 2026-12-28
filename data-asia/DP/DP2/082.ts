import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ラムパルド" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "きょうれつな ずつきの こうげきは どんなに がんじょうな ものでも いちげきで ふんさいする いりょく。" },
	stage: "Stage2",
	evolveFrom: { ja: "ずがいの化石" },
	level: 48,

	attacks: [
		{
			name: { ja: "ダメおし" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手の残りHPが「60」以下なら、このワザのダメージは「60」になる。" },
		},
		{
			name: { ja: "しんくうずつき" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "自分にも20ダメージ。このワザは、相手の弱点・抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699076,
				tcgplayer: 605800,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699076,
				tcgplayer: 605800,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [409],
}

export default card
