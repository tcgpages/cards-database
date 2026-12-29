import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ジュゴン" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "パウワウ" },
	level: 40,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "あついしぼう" },
			effect: { ja: "このポケモンが受ける、炎ポケモンまたは水ポケモンのワザのダメージは、「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "こおりのつぶて" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手が闘ポケモンなら、このワザのダメージは「80」になる。" },
		},
		{
			name: { ja: "オーロラビーム" },
			damage: 70,
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677561,
				tcgplayer: 607416,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677561 },
		},
	],
	rarity: "Rare",
	dexId: [87],
}

export default card
