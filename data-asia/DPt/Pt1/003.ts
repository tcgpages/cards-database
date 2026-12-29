import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "アゲハント" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "カラサリス" },
	level: 37,

	attacks: [
		{
			name: { ja: "カラフルパウダー" },
			damage: "20+",
			cost: ["Grass"],
			effect: {
				ja: "自分についているエネルギーが2個以下なら、相手をどくにする。3個なら相手をどくとやけどにする。4個以上なら、40ダメージを追加し、相手をどくとやけどとねむりにする。",
			},
		},
		{
			name: { ja: "ぎんのりんぷん" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手が抵抗力を持っているなら、このワザのダメージは「60」になる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678585,
				tcgplayer: 607065,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678585,
				tcgplayer: 607065,
			},
		},
	],
	rarity: "Rare",
	dexId: [267],
}

export default card
