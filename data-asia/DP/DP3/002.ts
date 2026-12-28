import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "フシギソウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "せなかの つぼみが ふくらみだすと あまい においが ただよいはじめる。 たいりんの はなが さく まえぶれ。" },
	stage: "Stage1",
	evolveFrom: { ja: "フシギダネ" },
	level: 24,

	attacks: [
		{
			name: { ja: "やどりぎのタネ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698770,
				tcgplayer: 605925,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698770,
				tcgplayer: 605925,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [2],
}

export default card
