import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "マルノーム" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "なんでも まるのみしてしまう。 けあなから もうどくの たいえきを ぶんぴつして てきに あびせかける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴクリン" },
	level: 35,

	attacks: [
		{
			name: { ja: "まるのみ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の残りHPが、自分の残りHPより少ないなら、このワザのダメージは「80」になる。" },
		},
		{
			name: { ja: "ダストシュート" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698372,
				tcgplayer: 607005,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698372,
				tcgplayer: 607005,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [317],
}

export default card
