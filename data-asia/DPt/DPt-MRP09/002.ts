import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ヘラクロスM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",
	level: 43,

	attacks: [
		{
			name: { ja: "タッグビーム" },
			damage: "30+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "自分の場に「アゲハントM」がいるなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613756 },
		},
	],
	rarity: "None",
	dexId: [214],
	suffix: "SP",
}

export default card
