import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "つるぎのまい" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、自分が使う「スラッシュダウン」のダメージは「60」になる。" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "次の自分の番、自分は「スラッシュダウン」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690562,
				tcgplayer: 608215,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690562,
				tcgplayer: 608215,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [123],
}

export default card
