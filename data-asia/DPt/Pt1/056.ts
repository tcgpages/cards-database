import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ラムパルド" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ずがいの化石" },
	level: 54,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "アイアンスカル" },
			effect: { ja: "このポケモンのワザは、相手のポケモンの抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	attacks: [
		{
			name: { ja: "もろはのずつき" },
			damage: 80,
			cost: ["Fighting"],
			effect: { ja: "このワザのダメージで、相手の残りHPがなくなったなら、自分にも40ダメージ。" },
		},
		{
			name: { ja: "かたやぶり" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "次の自分の番の終わりまで、自分が受けるワザのダメージは、すべて「-20」される。" },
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
				cardmarket: 678644,
				tcgplayer: 607058,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678644,
				tcgplayer: 607058,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [409],
}

export default card
