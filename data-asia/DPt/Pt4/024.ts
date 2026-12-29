import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "キャモメ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],
	stage: "Basic",
	level: 5,

	attacks: [
		{
			name: { ja: "かっくう" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "次の自分の番、自分は「スラッシュダウン」を使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676157,
				tcgplayer: 607730,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676157 },
		},
	],
	rarity: "Common",
	dexId: [278],
}

export default card
