import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ヒポポタス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",
	level: 31,

	attacks: [
		{
			name: { ja: "つきとばす" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "がむしゃら" },
			damage: "30+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678134,
				tcgplayer: 607148,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678134,
				tcgplayer: 607148,
			},
		},
	],
	rarity: "Common",
	dexId: [449],
}

export default card
